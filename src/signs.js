// Original monoline wayfinding alphabet. Each pair gives an (across, down)
// point in a 4 × 6 unit cell. Spaces separate pen strokes.
import { BufferGeometry, Float32BufferAttribute, Mesh } from 'three'
const paths = {
  A:'062046 1333', B:'06003041423303 3344453606', C:'4130100105163645',
  D:'06002041453606', E:'40000646 0333', F:'060040 0333',
  G:'41301001051636454323', H:'0006 4046 0343', I:'0040 2026 0646',
  J:'4045361605', K:'0006 4004 2246', L:'000646',
  n:'0206 0312324346',
  M:'0600234046', N:'06004640', O:'103041453616050110',
  P:'06003041423303', Q:'103041453616050110 2446', R:'06003041423303 2346',
  S:'413010010213334445361605', T:'0040 2026', U:'000516364540',
  V:'002640', W:'0016233640', X:'0046 4006', Y:'002340 2326', Z:'00400646',
  0:'103041453616050110', 1:'112026 0646', 2:'01103041420646',
  3:'004023334445361605', 4:'36300444', 5:'400003334445361605',
  6:'413010010516364544331303', 7:'004016', 8:'13334241301001021304051636454433',
  9:'051636454130100102133342', '<':'300336 0343', '>':'104316 0343',
}
export function lettering(parent, labels) {
  const vertices = []
  for (const [str,x,y,z,size,side=1] of labels) {
    for (let i=0;i<str.length;i++) {
      if (str[i]===' ') continue
      const origin = 6*i-str.length*3+1
      for (const stroke of paths[str[i]].split(' ')) {
        for (let j=2;j<stroke.length;j+=2) {
          const u = +stroke[j-2], v = +stroke[j-1]
          const du = stroke[j]-u, dv = stroke[j+1]-v
          const r = .46/Math.hypot(du,dv)
          function add(t,h) {
            const along = t + (2*t-1)*r*.6
            vertices.push(x,y+size*(3-v-along*dv-h*r*du),z+size*side*(origin+u+along*du-h*r*dv))
          }
          add(0,-1); add(0,1); add(1,1)
          add(0,-1); add(1,1); add(1,-1)
        }
      }
    }
  }
  const g = new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(vertices,3))
  g.computeVertexNormals()
  const mesh = new Mesh(g,null)
  mesh.userData = { c:0xeffcff, tag:'lit' }
  parent.add(mesh)
  return mesh
}
