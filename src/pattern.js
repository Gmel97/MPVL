import { checks, defaults, practiceStation, runCheck, stations } from './qa.js'
import { align, reference, slabCount } from './geometry.js'
import { transfer } from './inventory.js'
import { instrument } from './qaPlot.js'

export const patterns={
  star:{title:'Star shot',key:'view',unit:'°',views:checks.star.inputs.view.options},
  fence:{title:'Picket fence',key:'picket',unit:' mm',views:checks.fence.inputs.picket.options},
  coincidence:{title:'Field coincidence',unit:' cm',views:[10]},
}

const fieldKeys=['g','c','rot','x1','x2','y1','y2','leaves']
const field=s=>Object.fromEntries(fieldKeys.map(k=>[k,s[k]]))
const sameField=(a,b)=>JSON.stringify(field(a))===JSON.stringify(field(b))
const fmt=n=>(Math.abs(n)<.005?0:n).toFixed(2)

// The phantom locates the isocenter plane. The diagram represents the
// whole aperture on that plane, including the portions beyond the stack.
export class Pattern {
  frames=new Map()
  constructor(id,seed=0) {
    this.id=id
    this.spec=patterns[id]
    this.seed=seed
    this.params=seed?practiceStation(seed,stations.indexOf(id)).values:defaults(id)
    if (id==='fence' && seed) this.params.pair=1+(seed*17)%60
    this.pair=31
    this.view=this.spec.views[0]
  }
  prepare(s,x,y) {
    if (![x,y].every(n=>Number.isFinite(n) && Math.abs(n)<=10)) return false
    if (!s.objects.slabs && !s.carried.slabs) return false
    if (s.carried.slabs) {
      s.objects={}
      transfer(s,'slabs','place')
    }
    s.objects={slabs:{x,y,r:0,h:0,pattern:this.id}}
    Object.assign(s,{active:'slabs',beam:false,kv:false,mv:false,cut:false,light:true,rot:0})
    this.count=slabCount(s)
    this.stack=s.objects.slabs
    align(s,'slabs')
    this.frames.clear()
    this.setView(s,this.view)
    return true
  }
  result(view=this.view) {
    const q={...this.params}
    if (this.spec.key) q[this.spec.key]=view
    return runCheck(this.id,q)
  }
  positioned(s) {
    return this.stack && s.objects.slabs===this.stack && slabCount(s)===this.count &&
      Object.keys(s.objects).length===1 && !this.stack.r && !s.rot && reference(s,'slabs').length()<1e-6
  }
  setView(s,v) {
    if (!this.positioned(s) || !this.spec.views.includes(v)) return false
    this.view=v
    Object.assign(s,field(this.result().s))
    return true
  }
  mark(s) {
    if (this.id!=='coincidence' || !s.light || !this.positioned(s) || !sameField(s,this.result().s)) return false
    this.stack.marked=true
    return true
  }
  issue(s) {
    if (!this.positioned(s)) return 'Prepare and align solid water at the pendant.'
    if (!sameField(s,this.result().s)) return 'Restore the selected aperture in Control.'
    if (this.id==='coincidence' && !this.stack.marked) return 'Turn on the light and mark its edges at the pendant.'
    return ''
  }
  saved(log) {
    return this.spec.views.map(v=>this.frames.get(v)).filter(f=>f && log.includes(f.row))
  }
  next(s,log) {
    if (!s.objects.slabs && !s.carried.slabs) return ['Storage','Take solid water from bay 08.','shelf']
    if (!this.positioned(s)) return ['Setup','Use Prepare pattern at the pendant.','pendant']
    if (this.id==='coincidence' && !this.stack.marked) return ['Mark','Mark the light field at the pendant.','pendant']
    const n=this.saved(log).length, total=this.spec.views.length
    return [n+' / '+total,n===total?'Inspect the composite and save your observations.':'In Control, select each view and start a separate sample.','console']
  }
  get label() { return this.seed?'Set '+this.seed:'Baseline' }
  acquire(s,record) {
    if (this.issue(s)) return
    const {metrics,plot}=this.result()
    const v=this.view
    const frame=this.id==='star'?plot.lines.find(l=>l.angle===v):
      this.id==='fence'?plot.shots.find(p=>p.x===v):null
    const values=this.id==='star'?{'Axis offset (mm)':frame.b}:
      this.id==='fence'?{'Minimum gap (mm)':Math.min(...frame.tips.map(([a,b])=>(b-a)*10)),
        'Maximum gap (mm)':Math.max(...frame.tips.map(([a,b])=>(b-a)*10))}:metrics
    const setup=this.label+' · '+v+this.spec.unit+' · '+this.count+' plates'
    const row=record({title:this.spec.title,setup,metrics:values})
    if (!row) return
    this.frames.set(v,{v,frame,row})
    return 'Saved '+v+this.spec.unit+' · '+Object.entries(values).map(([k,n])=>k+' '+fmt(n)).join(' · ')
  }
  // The fit requires all six angles. Only captured frames enter the preview.
  inspect(log) {
    const rows=this.saved(log), full=rows.length===this.spec.views.length
    if (!rows.length) return {html:'No saved views.',full:false}
    const r=this.result(), q={...this.params}, last=rows.at(-1)
    if (this.id==='star') {
      r.plot.lines=rows.map(f=>f.frame)
      q.view=rows.some(f=>f.v===this.view)?this.view:last.v
      if (!full) r.metrics={}
    }
    if (this.id==='fence') {
      r.plot.shots=rows.map(f=>f.frame)
      q.pair=this.pair
      q.picket=rows.some(f=>f.v===this.view)?this.view:last.v
      const [a,b]=last.frame.tips[this.pair-1]
      q.bias=a*10-last.v+2
      r.metrics={'Gap (mm)':(b-a)*10,'Center error (mm)':(a+b)*5-last.v}
    }
    const summary=Object.entries(r.metrics).map(([key,val])=>key+' '+fmt(val)).join(' · ')
    const html=instrument(this.id,q,r)+'<p>'+summary+'</p>'
    return {html,full,summary}
  }
  explanation() {
    if (!this.seed) return 'Baseline · No imposed offset.'
    const {bias,pair,dx,dy}=this.params
    if (this.id==='star') return '60° axis shifted by '+bias+' mm.'
    if (this.id==='fence') return 'Bank A, pair '+pair+' shifted by '+bias+' mm.'
    return 'Radiation outline shifted by X '+dx+' mm and Y '+dy+' mm.'
  }
}
