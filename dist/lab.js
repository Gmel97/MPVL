/*!
# PolyForm Noncommercial License 1.0.0

<https://polyformproject.org/licenses/noncommercial/1.0.0>

## Acceptance

In order to get any license under these terms, you must agree
to them as both strict obligations and conditions to all
your licenses.

## Copyright License

The licensor grants you a copyright license for the
software to do everything you might do with the software
that would otherwise infringe the licensor's copyright
in it for any permitted purpose.  However, you may
only distribute the software according to [Distribution
License](#distribution-license) and make changes or new works
based on the software according to [Changes and New Works
License](#changes-and-new-works-license).

## Distribution License

The licensor grants you an additional copyright license
to distribute copies of the software.  Your license
to distribute covers distributing the software with
changes and new works permitted by [Changes and New Works
License](#changes-and-new-works-license).

## Notices

You must ensure that anyone who gets a copy of any part of
the software from you also gets a copy of these terms or the
URL for them above, as well as copies of any plain-text lines
beginning with `Required Notice:` that the licensor provided
with the software.  For example:

> Required Notice: Copyright Yoyodyne, Inc. (http://example.com)

## Changes and New Works License

The licensor grants you an additional copyright license to
make changes and new works based on the software for any
permitted purpose.

## Patent License

The licensor grants you a patent license for the software that
covers patent claims the licensor can license, or becomes able
to license, that you would infringe by using the software.

## Noncommercial Purposes

Any noncommercial purpose is a permitted purpose.

## Personal Uses

Personal use for research, experiment, and testing for
the benefit of public knowledge, personal study, private
entertainment, hobby projects, amateur pursuits, or religious
observance, without any anticipated commercial application,
is use for a permitted purpose.

## Noncommercial Organizations

Use by any charitable organization, educational institution,
public research organization, public safety or health
organization, environmental protection organization,
or government institution is use for a permitted purpose
regardless of the source of funding or obligations resulting
from the funding.

## Fair Use

You may have "fair use" rights for the software under the
law. These terms do not limit them.

## No Other Rights

These terms do not allow you to sublicense or transfer any of
your licenses to anyone else, or prevent the licensor from
granting licenses to anyone else.  These terms do not imply
any other licenses.

## Patent Defense

If you make any written claim that the software infringes or
contributes to infringement of any patent, your patent license
for the software granted under these terms ends immediately. If
your company makes such a claim, your patent license ends
immediately for work on behalf of your company.

## Violations

The first time you are notified in writing that you have
violated any of these terms, or done anything with the software
not covered by your licenses, your licenses can nonetheless
continue if you come into full compliance with these terms,
and take practical steps to correct past violations, within
32 days of receiving notice.  Otherwise, all your licenses
end immediately.

## No Liability

***As far as the law allows, the software comes as is, without
any warranty or condition, and the licensor will not be liable
to you for any damages arising out of these terms or the use
or nature of the software, under any kind of legal claim.***

## Definitions

The **licensor** is the individual or entity offering these
terms, and the **software** is the software the licensor makes
available under these terms.

**You** refers to the individual or entity agreeing to these
terms.

**Your company** is any legal entity, sole proprietorship,
or other kind of organization that you work for, plus all
organizations that have control over, are under the control of,
or are under common control with that organization.  **Control**
means ownership of substantially all the assets of an entity,
or the power to direct its management and policies by vote,
contract, or otherwise.  Control can be direct or indirect.

**Your licenses** are all the licenses granted to you for the
software under these terms.

**Use** means anything you do with the software requiring one
of your licenses.

Required Notice: Copyright 2026 Gabriel Melendez-Corres (MPVL)
*/
(()=>{var Io=0,Ju=1;var yl=1;var _l=100;var bl=204,Ml=205;var Nl=0,kl=1,Ol=2,bs=3,zl=4,Vl=5,Hl=6,Gl=7,Ku=0;var Wl=300;var Sl=1e3,vs=1001,wl=1002;var Qu=1006;var ef=1008;var tf=1009;var nf=1015;var rf=1023;var Ms=2300,Lo=2301,Ro=2302,Al=2400,Tl=2401,El=2402;var Xl="",An="srgb",Cl="srgb-linear",Rl="linear",Po="srgb";var or=7680;var Pl=519;var Il=35044,_i=35048;var ki=2e3,Do=2001;var ar=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $a=Math.PI/180,Ll=180/Math.PI;function Ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function Ce(i,e,t){return Math.max(e,Math.min(t,i))}function ph(i,e){return(i%e+e)%e}function Ya(i,e,t){return(1-t)*i+t*e}function hs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function on(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ae=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ce(this.x,e.x,t.x),this.y=Ce(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ce(this.x,e,t),this.y=Ce(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ce(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],h=s[o+0],f=s[o+1],p=s[o+2],m=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(d!==m||c!==h||l!==f||u!==p){let g=1-a,x=c*h+l*f+u*p+d*m,v=x>=0?1:-1,b=1-x*x;if(b>Number.EPSILON){let S=Math.sqrt(b),A=Math.atan2(S,x*v);g=Math.sin(g*A)/S,a=Math.sin(a*A)/S}let y=a*v;if(c=c*g+h*y,l=l*g+f*y,u=u*g+p*y,d=d*g+m*y,g===1-a){let S=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=S,l*=S,u*=S,d*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*d+c*f-l*h,e[t+1]=c*p+u*h+l*d-a*f,e[t+2]=l*p+u*f+a*h-c*d,e[t+3]=u*p-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),d=a(s/2),h=c(n/2),f=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"YZX":this._x=h*u*d+l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d-h*f*p;break;case"XZY":this._x=h*u*d-l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ce(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Iu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ce(this.x,e.x,t.x),this.y=Ce(this.y,e.y,t.y),this.z=Ce(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ce(this.x,e,t),this.y=Ce(this.y,e,t),this.z=Ce(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ja.copy(this).projectOnVector(e),this.sub(ja)}reflect(e){return this.sub(ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ce(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ja=new _,Iu=new Gn,Se=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],m=r[0],g=r[3],x=r[6],v=r[1],b=r[4],y=r[7],S=r[2],A=r[5],I=r[8];return s[0]=o*m+a*v+c*S,s[3]=o*g+a*b+c*A,s[6]=o*x+a*y+c*I,s[1]=l*m+u*v+d*S,s[4]=l*g+u*b+d*A,s[7]=l*x+u*y+d*I,s[2]=h*m+f*v+p*S,s[5]=h*g+f*b+p*A,s[8]=h*x+f*y+p*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*s,f=l*s-o*c,p=t*d+n*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=d*m,e[1]=(r*l-u*n)*m,e[2]=(a*n-r*o)*m,e[3]=h*m,e[4]=(u*t-r*c)*m,e[5]=(r*s-a*t)*m,e[6]=f*m,e[7]=(n*c-l*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Za.makeScale(e,t)),this}rotate(e){return this.premultiply(Za.makeRotation(-e)),this}translate(e,t){return this.premultiply(Za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Za=new Se;function sf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Dl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var Lu={};function Fl(i){i in Lu||(Lu[i]=!0,console.warn(i))}var Du=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mh(){let i={enabled:!0,workingColorSpace:Cl,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Po&&(r.r=yi(r.r),r.g=yi(r.g),r.b=yi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Po&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xl?Rl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Fl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Fl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cl]:{primaries:e,whitePoint:n,transfer:Rl,toXYZ:Du,fromXYZ:Fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:n,transfer:Po,toXYZ:Du,fromXYZ:Fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),i}var wn=mh();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rr,Fo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rr===void 0&&(Rr=Dl("canvas")),Rr.width=e.width,Rr.height=e.height;let r=Rr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=yi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gh=0,Uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=Ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ja(r[o].image)):s.push(Ja(r[o]))}else s=Ja(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xh=0,Ka=new _,zr=class i extends ar{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vs,r=vs,s=Qu,o=ef,a=rf,c=tf,l=i.DEFAULT_ANISOTROPY,u=Xl){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=Ds(),this.name="",this.source=new Uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ka).x}get height(){return this.source.getSize(Ka).y}get depth(){return this.source.getSize(Ka).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sl:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sl:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zr.DEFAULT_IMAGE=null;zr.DEFAULT_MAPPING=Wl;zr.DEFAULT_ANISOTROPY=1;var Vr=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],p=c[9],m=c[2],g=c[6],x=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(f+1)/2,S=(x+1)/2,A=(u+h)/4,I=(d+m)/4,C=(p+g)/4;return b>y&&b>S?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=A/n,s=I/n):y>S?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=A/r,s=C/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=I/s,r=C/s),this.set(n,r,s,t),this}let v=Math.sqrt((g-p)*(g-p)+(d-m)*(d-m)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-m)/v,this.z=(h-u)/v,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ce(this.x,e.x,t.x),this.y=Ce(this.y,e.y,t.y),this.z=Ce(this.z,e.z,t.z),this.w=Ce(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ce(this.x,e,t),this.y=Ce(this.y,e,t),this.z=Ce(this.z,e,t),this.w=Ce(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ce(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var vn=class{constructor(e=new _(1/0,1/0,1/0),t=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(s,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(e.matrixWorld),this.union(co)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),uo.subVectors(this.max,ps),Pr.subVectors(e.a,ps),Ir.subVectors(e.b,ps),Lr.subVectors(e.c,ps),Ii.subVectors(Ir,Pr),Li.subVectors(Lr,Ir),nr.subVectors(Pr,Lr);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-nr.z,nr.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,nr.z,0,-nr.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-nr.y,nr.x,0];return!Qa(t,Pr,Ir,Lr,uo)||(t=[1,0,0,0,1,0,0,0,1],!Qa(t,Pr,Ir,Lr,uo))?!1:(fo.crossVectors(Ii,Li),t=[fo.x,fo.y,fo.z],Qa(t,Pr,Ir,Lr,uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pi=[new _,new _,new _,new _,new _,new _,new _,new _],On=new _,co=new vn,Pr=new _,Ir=new _,Lr=new _,Ii=new _,Li=new _,nr=new _,ps=new _,uo=new _,fo=new _,ir=new _;function Qa(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ir.fromArray(i,s);let a=r.x*Math.abs(ir.x)+r.y*Math.abs(ir.y)+r.z*Math.abs(ir.z),c=e.dot(ir),l=t.dot(ir),u=n.dot(ir);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var vh=new vn,ms=new _,el=new _,Hr=class{constructor(e=new _,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vh.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);let t=ms.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ms,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(el.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(el)),this.expandByPoint(ms.copy(e.center).sub(el))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mi=new _,tl=new _,ho=new _,Di=new _,nl=new _,po=new _,il=new _,lr=class{constructor(e=new _,t=new _(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){tl.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(tl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ho),a=Di.dot(this.direction),c=-Di.dot(ho),l=Di.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*c-a,h=o*a-c,p=s*u,d>=0)if(h>=-p)if(h<=p){let m=1/u;d*=m,h*=m,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l):h<=p?(d=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(tl).addScaledVector(ho,h),f}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),r=mi.dot(mi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,r,s){nl.subVectors(t,e),po.subVectors(n,e),il.crossVectors(nl,po);let o=this.direction.dot(il),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,e);let c=a*this.direction.dot(po.crossVectors(Di,po));if(c<0)return null;let l=a*this.direction.dot(nl.cross(Di));if(l<0||c+l>o)return null;let u=-a*Di.dot(il);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class i{constructor(e,t,n,r,s,o,a,c,l,u,d,h,f,p,m,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,d,h,f,p,m,g)}set(e,t,n,r,s,o,a,c,l,u,d,h,f,p,m,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=s,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=d,x[14]=h,x[3]=f,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Dr.setFromMatrixColumn(e,0).length(),s=1/Dr.setFromMatrixColumn(e,1).length(),o=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,m=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+p*l,t[5]=h-m*l,t[9]=-a*c,t[2]=m-h*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,p=l*u,m=l*d;t[0]=h+m*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=m+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,p=l*u,m=l*d;t[0]=h-m*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=m-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,m=a*d;t[0]=c*u,t[4]=p*l-f,t[8]=h*l+m,t[1]=c*d,t[5]=m*l+h,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,p=a*c,m=a*l;t[0]=c*u,t[4]=m-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+p,t[10]=h-m*d}else if(e.order==="XZY"){let h=o*c,f=o*l,p=a*c,m=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+m,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=m*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yh,e,_h)}lookAt(e,t,n){let r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Fi.crossVectors(n,gn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Fi.crossVectors(n,gn)),Fi.normalize(),mo.crossVectors(gn,Fi),r[0]=Fi.x,r[4]=mo.x,r[8]=gn.x,r[1]=Fi.y,r[5]=mo.y,r[9]=gn.y,r[2]=Fi.z,r[6]=mo.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],m=n[6],g=n[10],x=n[14],v=n[3],b=n[7],y=n[11],S=n[15],A=r[0],I=r[4],C=r[8],D=r[12],k=r[1],O=r[5],X=r[9],E=r[13],T=r[2],B=r[6],j=r[10],q=r[14],P=r[3],F=r[7],ee=r[11],ne=r[15];return s[0]=o*A+a*k+c*T+l*P,s[4]=o*I+a*O+c*B+l*F,s[8]=o*C+a*X+c*j+l*ee,s[12]=o*D+a*E+c*q+l*ne,s[1]=u*A+d*k+h*T+f*P,s[5]=u*I+d*O+h*B+f*F,s[9]=u*C+d*X+h*j+f*ee,s[13]=u*D+d*E+h*q+f*ne,s[2]=p*A+m*k+g*T+x*P,s[6]=p*I+m*O+g*B+x*F,s[10]=p*C+m*X+g*j+x*ee,s[14]=p*D+m*E+g*q+x*ne,s[3]=v*A+b*k+y*T+S*P,s[7]=v*I+b*O+y*B+S*F,s[11]=v*C+b*X+y*j+S*ee,s[15]=v*D+b*E+y*q+S*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],m=e[7],g=e[11],x=e[15];return p*(+s*c*d-r*l*d-s*a*h+n*l*h+r*a*f-n*c*f)+m*(+t*c*f-t*l*h+s*o*h-r*o*f+r*l*u-s*c*u)+g*(+t*l*d-t*a*f-s*o*d+n*o*f+s*a*u-n*l*u)+x*(-r*a*u-t*c*d+t*a*h+r*o*d-n*o*h+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],m=e[13],g=e[14],x=e[15],v=d*g*l-m*h*l+m*c*f-a*g*f-d*c*x+a*h*x,b=p*h*l-u*g*l-p*c*f+o*g*f+u*c*x-o*h*x,y=u*m*l-p*d*l+p*a*f-o*m*f-u*a*x+o*d*x,S=p*d*c-u*m*c-p*a*h+o*m*h+u*a*g-o*d*g,A=t*v+n*b+r*y+s*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return e[0]=v*I,e[1]=(m*h*s-d*g*s-m*r*f+n*g*f+d*r*x-n*h*x)*I,e[2]=(a*g*s-m*c*s+m*r*l-n*g*l-a*r*x+n*c*x)*I,e[3]=(d*c*s-a*h*s-d*r*l+n*h*l+a*r*f-n*c*f)*I,e[4]=b*I,e[5]=(u*g*s-p*h*s+p*r*f-t*g*f-u*r*x+t*h*x)*I,e[6]=(p*c*s-o*g*s-p*r*l+t*g*l+o*r*x-t*c*x)*I,e[7]=(o*h*s-u*c*s+u*r*l-t*h*l-o*r*f+t*c*f)*I,e[8]=y*I,e[9]=(p*d*s-u*m*s-p*n*f+t*m*f+u*n*x-t*d*x)*I,e[10]=(o*m*s-p*a*s+p*n*l-t*m*l-o*n*x+t*a*x)*I,e[11]=(u*a*s-o*d*s-u*n*l+t*d*l+o*n*f-t*a*f)*I,e[12]=S*I,e[13]=(u*m*r-p*d*r+p*n*h-t*m*h-u*n*g+t*d*g)*I,e[14]=(p*a*r-o*m*r-p*n*c+t*m*c+o*n*g-t*a*g)*I,e[15]=(o*d*r-u*a*r+u*n*c-t*d*c-o*n*h+t*a*h)*I,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,h=s*l,f=s*u,p=s*d,m=o*u,g=o*d,x=a*d,v=c*l,b=c*u,y=c*d,S=n.x,A=n.y,I=n.z;return r[0]=(1-(m+x))*S,r[1]=(f+y)*S,r[2]=(p-b)*S,r[3]=0,r[4]=(f-y)*A,r[5]=(1-(h+x))*A,r[6]=(g+v)*A,r[7]=0,r[8]=(p+b)*I,r[9]=(g-v)*I,r[10]=(1-(h+m))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Dr.set(r[0],r[1],r[2]).length(),o=Dr.set(r[4],r[5],r[6]).length(),a=Dr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],zn.copy(this);let l=1/s,u=1/o,d=1/a;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=d,zn.elements[9]*=d,zn.elements[10]*=d,t.setFromRotationMatrix(zn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=ki,c=!1){let l=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(c)p=s/(o-s),m=o*s/(o-s);else if(a===ki)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Do)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ki,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(c)p=1/(o-s),m=o/(o-s);else if(a===ki)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===Do)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Dr=new _,zn=new Le,yh=new _(0,0,0),_h=new _(1,1,1),Fi=new _,mo=new _,gn=new _,Uu=new Le,Bu=new Gn,Oi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bh=0,Nu=new _,Fr=new Gn,gi=new Le,go=new _,gs=new _,Mh=new _,Sh=new Gn,ku=new _(1,0,0),Ou=new _(0,1,0),zu=new _(0,0,1),Vu={type:"added"},wh={type:"removed"},Ur={type:"childadded",child:null},rl={type:"childremoved",child:null},ti=class i extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new _,t=new Oi,n=new Gn,r=new _(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new Se}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(ku,e)}rotateY(e){return this.rotateOnAxis(Ou,e)}rotateZ(e){return this.rotateOnAxis(zu,e)}translateOnAxis(e,t){return Nu.copy(e).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ku,e)}translateY(e){return this.translateOnAxis(Ou,e)}translateZ(e){return this.translateOnAxis(zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?go.copy(e):go.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(gs,go,this.up):gi.lookAt(go,gs,this.up),this.quaternion.setFromRotationMatrix(gi),r&&(gi.extractRotation(r.matrixWorld),Fr.setFromRotationMatrix(gi),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vu),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wh),rl.child=e,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vu),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,Mh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Sh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};ti.DEFAULT_UP=new _(0,1,0);ti.DEFAULT_MATRIX_AUTO_UPDATE=!0;ti.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new _,xi=new _,sl=new _,vi=new _,Br=new _,Nr=new _,Hu=new _,ol=new _,al=new _,ll=new _,cl=new Vr,ul=new Vr,fl=new Vr,Ni=class i{constructor(e=new _,t=new _,n=new _){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Vn.subVectors(e,t),r.cross(Vn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Vn.subVectors(r,t),xi.subVectors(n,t),sl.subVectors(e,t);let o=Vn.dot(Vn),a=Vn.dot(xi),c=Vn.dot(sl),l=xi.dot(xi),u=xi.dot(sl),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,p=(o*u-a*c)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,vi.x),c.addScaledVector(o,vi.y),c.addScaledVector(a,vi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return cl.setScalar(0),ul.setScalar(0),fl.setScalar(0),cl.fromBufferAttribute(e,t),ul.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(cl,s.x),o.addScaledVector(ul,s.y),o.addScaledVector(fl,s.z),o}static isFrontFacing(e,t,n,r){return Vn.subVectors(n,t),xi.subVectors(e,t),Vn.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Vn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Br.subVectors(r,n),Nr.subVectors(s,n),ol.subVectors(e,n);let c=Br.dot(ol),l=Nr.dot(ol);if(c<=0&&l<=0)return t.copy(n);al.subVectors(e,r);let u=Br.dot(al),d=Nr.dot(al);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Br,o);ll.subVectors(e,s);let f=Br.dot(ll),p=Nr.dot(ll);if(p>=0&&f<=p)return t.copy(s);let m=f*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Nr,a);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return Hu.subVectors(s,r),a=(d-u)/(d-u+(f-p)),t.copy(r).addScaledVector(Hu,a);let x=1/(g+m+h);return o=m*x,a=h*x,t.copy(n).addScaledVector(Br,o).addScaledVector(Nr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},xo={h:0,s:0,l:0};function dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _t=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=wn.workingColorSpace){return this.r=e,this.g=t,this.b=n,wn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=wn.workingColorSpace){if(e=ph(e,1),t=Ce(t,0,1),n=Ce(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=dl(o,s,e+1/3),this.g=dl(o,s,e),this.b=dl(o,s,e-1/3)}return wn.colorSpaceToWorking(this,r),this}setStyle(e,t=An){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){let n=of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return wn.workingToColorSpace(Ht.copy(this),e),Math.round(Ce(Ht.r*255,0,255))*65536+Math.round(Ce(Ht.g*255,0,255))*256+Math.round(Ce(Ht.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wn.workingColorSpace){wn.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,r=Ht.g,s=Ht.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=wn.workingColorSpace){return wn.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=An){wn.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,r=Ht.b;return e!==An?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(xo);let n=Ya(Ui.h,xo.h,t),r=Ya(Ui.s,xo.s,t),s=Ya(Ui.l,xo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new _t;_t.NAMES=of;var Ah=0,Bo=class extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=yl,this.side=Io,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=Ml,this.blendEquation=_l,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yl&&(n.blending=this.blending),this.side!==Io&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ml&&(n.blendDst=this.blendDst),this.blendEquation!==_l&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(n.stencilFail=this.stencilFail),this.stencilZFail!==or&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},No=class extends Bo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var yt=new _,vo=new Ae,Th=0,$t=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Th++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Il,this.updateRanges=[],this.gpuType=nf,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vo.fromBufferAttribute(this,t),vo.applyMatrix3(e),this.setXY(t,vo.x,vo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=on(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hs(t,this.array)),t}setX(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hs(t,this.array)),t}setY(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hs(t,this.array)),t}setW(e,t){return this.normalized&&(t=on(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),r=on(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=on(t,this.array),n=on(n,this.array),r=on(r,this.array),s=on(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Il&&(e.usage=this.usage),e}};var ko=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oo=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Eh=0,Sn=new Le,hl=new ti,kr=new _,xn=new vn,xs=new vn,Et=new _,ct=class i extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sf(e)?Oo:ko)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Se().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return hl.lookAt(e),hl.updateMatrix(),this.applyMatrix4(hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(xn.min,xs.min),xn.expandByPoint(Et),Et.addVectors(xn.max,xs.max),xn.expandByPoint(Et)):(xn.expandByPoint(xs.min),xn.expandByPoint(xs.max))}xn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Et.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Et));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Et.fromBufferAttribute(a,l),c&&(kr.fromBufferAttribute(e,l),Et.add(kr)),r=Math.max(r,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new _,c[C]=new _;let l=new _,u=new _,d=new _,h=new Ae,f=new Ae,p=new Ae,m=new _,g=new _;function x(C,D,k){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,k),h.fromBufferAttribute(s,C),f.fromBufferAttribute(s,D),p.fromBufferAttribute(s,k),u.sub(l),d.sub(l),f.sub(h),p.sub(h);let O=1/(f.x*p.y-p.x*f.y);isFinite(O)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(O),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(O),a[C].add(m),a[D].add(m),a[k].add(m),c[C].add(g),c[D].add(g),c[k].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,D=v.length;C<D;++C){let k=v[C],O=k.start,X=k.count;for(let E=O,T=O+X;E<T;E+=3)x(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let b=new _,y=new _,S=new _,A=new _;function I(C){S.fromBufferAttribute(r,C),A.copy(S);let D=a[C];b.copy(D),b.sub(S.multiplyScalar(S.dot(D))).normalize(),y.crossVectors(A,D);let O=y.dot(c[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,O)}for(let C=0,D=v.length;C<D;++C){let k=v[C],O=k.start,X=k.count;for(let E=O,T=O+X;E<T;E+=3)I(e.getX(E+0)),I(e.getX(E+1)),I(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new _,s=new _,o=new _,a=new _,c=new _,l=new _,u=new _,d=new _;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),m=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,p=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?f=c[m]*a.data.stride+a.offset:f=c[m]*u;for(let x=0;x<u;x++)h[p++]=l[f++]}return new $t(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gu=new Le,rr=new lr,yo=new Hr,Wu=new _,_o=new _,bo=new _,Mo=new _,pl=new _,So=new _,Xu=new _,wo=new _,Ct=class extends ti{constructor(e=new ct,t=new No){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){So.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(pl.fromBufferAttribute(d,e),o?So.addScaledVector(pl,u):So.addScaledVector(pl.sub(t),u))}t.add(So)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),rr.copy(e.ray).recast(e.near),!(yo.containsPoint(rr.origin)===!1&&(rr.intersectSphere(yo,Wu)===null||rr.origin.distanceToSquared(Wu)>(e.far-e.near)**2))&&(Gu.copy(s).invert(),rr.copy(e.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],x=o[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,S=b;y<S;y+=3){let A=a.getX(y),I=a.getX(y+1),C=a.getX(y+2);r=Ao(this,x,e,n,l,u,d,A,I,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let v=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);r=Ao(this,o,e,n,l,u,d,v,b,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],x=o[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,S=b;y<S;y+=3){let A=y,I=y+1,C=y+2;r=Ao(this,x,e,n,l,u,d,A,I,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let v=g,b=g+1,y=g+2;r=Ao(this,o,e,n,l,u,d,v,b,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Ch(i,e,t,n,r,s,o,a){let c;if(e.side===Ju?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Io,a),c===null)return null;wo.copy(a),wo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(wo);return l<t.near||l>t.far?null:{distance:l,point:wo.clone(),object:i}}function Ao(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,_o),i.getVertexPosition(c,bo),i.getVertexPosition(l,Mo);let u=Ch(i,e,t,n,_o,bo,Mo,Xu);if(u){let d=new _;Ni.getBarycoord(Xu,_o,bo,Mo,d),r&&(u.uv=Ni.getInterpolatedAttribute(r,a,c,l,d,new Ae)),s&&(u.uv1=Ni.getInterpolatedAttribute(s,a,c,l,d,new Ae)),o&&(u.normal=Ni.getInterpolatedAttribute(o,a,c,l,d,new _),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new _,materialIndex:0};Ni.getNormal(_o,bo,Mo,h.normal),u.face=h,u.barycoord=d}return u}var cr=class i extends ct{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(d,2));function p(m,g,x,v,b,y,S,A,I,C,D){let k=y/I,O=S/C,X=y/2,E=S/2,T=A/2,B=I+1,j=C+1,q=0,P=0,F=new _;for(let ee=0;ee<j;ee++){let ne=ee*O-E;for(let Re=0;Re<B;Re++){let We=Re*k-X;F[m]=We*v,F[g]=ne*b,F[x]=T,l.push(F.x,F.y,F.z),F[m]=0,F[g]=0,F[x]=A>0?1:-1,u.push(F.x,F.y,F.z),d.push(Re/I),d.push(1-ee/C),q+=1}}for(let ee=0;ee<C;ee++)for(let ne=0;ne<I;ne++){let Re=h+ne+B*ee,We=h+ne+B*(ee+1),dt=h+(ne+1)+B*(ee+1),me=h+(ne+1)+B*ee;c.push(Re,We,me),c.push(We,dt,me),P+=6}a.addGroup(f,P,D),f+=P,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function af(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=af(i[t]);for(let r in n)e[r]=n[r]}return e}var zo=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new _,qu=new Ae,$u=new Ae,ws=class extends zo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ll*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan($a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,qu,$u),t.subVectors($u,qu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($a*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Gr=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ml=new _,Rh=new _,Ph=new Se,Hn=class{constructor(e=new _(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ml.subVectors(n,t).cross(Rh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ml),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ph.getNormalMatrix(e),r=this.coplanarPoint(ml).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new Hr,Ih=new Ae(.5,.5),To=new _,As=class{constructor(e=new Hn,t=new Hn,n=new Hn,r=new Hn,s=new Hn,o=new Hn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ki,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],m=s[9],g=s[10],x=s[11],v=s[12],b=s[13],y=s[14],S=s[15];if(r[0].setComponents(l-o,f-u,x-p,S-v).normalize(),r[1].setComponents(l+o,f+u,x+p,S+v).normalize(),r[2].setComponents(l+a,f+d,x+m,S+b).normalize(),r[3].setComponents(l-a,f-d,x-m,S-b).normalize(),n)r[4].setComponents(c,h,g,y).normalize(),r[5].setComponents(l-c,f-h,x-g,S-y).normalize();else if(r[4].setComponents(l-c,f-h,x-g,S-y).normalize(),t===ki)r[5].setComponents(l+c,f+h,x+g,S+y).normalize();else if(t===Do)r[5].setComponents(c,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){sr.center.set(0,0,0);let t=Ih.distanceTo(e.center);return sr.radius=.7071067811865476+t,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(To.x=r.normal.x>0?e.max.x:e.min.x,To.y=r.normal.y>0?e.max.y:e.min.y,To.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ts=class i extends ct{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],p=0,m=[],g=n/2,x=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2));function v(){let y=new _,S=new _,A=0,I=(t-e)/n;for(let C=0;C<=s;C++){let D=[],k=C/s,O=k*(t-e)+e;for(let X=0;X<=r;X++){let E=X/r,T=E*c+a,B=Math.sin(T),j=Math.cos(T);S.x=O*B,S.y=-k*n+g,S.z=O*j,d.push(S.x,S.y,S.z),y.set(B,I,j).normalize(),h.push(y.x,y.y,y.z),f.push(E,1-k),D.push(p++)}m.push(D)}for(let C=0;C<r;C++)for(let D=0;D<s;D++){let k=m[D][C],O=m[D+1][C],X=m[D+1][C+1],E=m[D][C+1];(e>0||D!==0)&&(u.push(k,O,E),A+=3),(t>0||D!==s-1)&&(u.push(O,X,E),A+=3)}l.addGroup(x,A,0),x+=A}function b(y){let S=p,A=new Ae,I=new _,C=0,D=y===!0?e:t,k=y===!0?1:-1;for(let X=1;X<=r;X++)d.push(0,g*k,0),h.push(0,k,0),f.push(.5,.5),p++;let O=p;for(let X=0;X<=r;X++){let T=X/r*c+a,B=Math.cos(T),j=Math.sin(T);I.x=D*j,I.y=g*k,I.z=D*B,d.push(I.x,I.y,I.z),h.push(0,k,0),A.x=B*.5+.5,A.y=j*.5*k+.5,f.push(A.x,A.y),p++}for(let X=0;X<r;X++){let E=S+X,T=O+X;y===!0?u.push(T,T+1,E):u.push(T+1,T,E),C+=3}l.addGroup(x,C,y===!0?1:2),x+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ae:new _);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new _,r=[],s=[],o=[],a=new _,c=new Le;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new _)}s[0]=new _,o[0]=new _;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ce(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Ce(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Es=class extends Tn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ae){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vo=class extends Es{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ql(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,d){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Eo=new _,gl=new ql,xl=new ql,vl=new ql,ur=class extends Tn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new _){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Eo.subVectors(r[0],r[1]).add(r[0]),l=Eo);let d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Eo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Eo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),gl.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,p,m,g),xl.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,p,m,g),vl.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,p,m,g)}else this.curveType==="catmullrom"&&(gl.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),xl.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),vl.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(gl.calc(c),xl.calc(c),vl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new _().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yu(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Lh(i,e){let t=1-i;return t*t*e}function Dh(i,e){return 2*(1-i)*i*e}function Fh(i,e){return i*i*e}function ys(i,e,t,n){return Lh(i,e)+Dh(i,t)+Fh(i,n)}function Uh(i,e){let t=1-i;return t*t*t*e}function Bh(i,e){let t=1-i;return 3*t*t*i*e}function Nh(i,e){return 3*(1-i)*i*i*e}function kh(i,e){return i*i*i*e}function _s(i,e,t,n,r){return Uh(i,e)+Bh(i,t)+Nh(i,n)+kh(i,r)}var Ho=class extends Tn{constructor(e=new Ae,t=new Ae,n=new Ae,r=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ae){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(_s(e,r.x,s.x,o.x,a.x),_s(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Go=class extends Tn{constructor(e=new _,t=new _,n=new _,r=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new _){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(_s(e,r.x,s.x,o.x,a.x),_s(e,r.y,s.y,o.y,a.y),_s(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wo=class extends Tn{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xo=class extends Tn{constructor(e=new _,t=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new _){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends Tn{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ys(e,r.x,s.x,o.x),ys(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cs=class extends Tn{constructor(e=new _,t=new _,n=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ys(e,r.x,s.x,o.x),ys(e,r.y,s.y,o.y),ys(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends Tn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Yu(a,c.x,l.x,u.x,d.x),Yu(a,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ae().fromArray(r))}return this}},Oh=Object.freeze({__proto__:null,ArcCurve:Vo,CatmullRomCurve3:ur,CubicBezierCurve:Ho,CubicBezierCurve3:Go,EllipseCurve:Es,LineCurve:Wo,LineCurve3:Xo,QuadraticBezierCurve:qo,QuadraticBezierCurve3:Cs,SplineCurve:$o});var Rs=class i extends ct{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new _,h=new _,f=[],p=[],m=[],g=[];for(let x=0;x<=n;x++){let v=[],b=x/n,y=0;x===0&&o===0?y=.5/t:x===n&&c===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let A=S/t;d.x=-e*Math.cos(r+A*s)*Math.sin(o+b*a),d.y=e*Math.cos(o+b*a),d.z=e*Math.sin(r+A*s)*Math.sin(o+b*a),p.push(d.x,d.y,d.z),h.copy(d).normalize(),m.push(h.x,h.y,h.z),g.push(A+y,1-b),v.push(l++)}u.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let b=u[x][v+1],y=u[x][v],S=u[x+1][v],A=u[x+1][v+1];(x!==0||o>0)&&f.push(b,y,A),(x!==n-1||c<Math.PI)&&f.push(y,S,A)}this.setIndex(f),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(m,3)),this.setAttribute("uv",new qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ps=class i extends ct{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new _,d=new _,h=new _;for(let f=0;f<=n;f++)for(let p=0;p<=r;p++){let m=p/r*s,g=f/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(m),d.y=(e+t*Math.cos(g))*Math.sin(m),d.z=t*Math.sin(g),a.push(d.x,d.y,d.z),u.x=e*Math.cos(m),u.y=e*Math.sin(m),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(p/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=r;p++){let m=(r+1)*f+p-1,g=(r+1)*(f-1)+p-1,x=(r+1)*(f-1)+p,v=(r+1)*f+p;o.push(m,g,v),o.push(g,x,v)}this.setIndex(o),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Wr=class i extends ct{constructor(e=new Cs(new _(-1,-1,0),new _(-1,1,0),new _(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new _,c=new _,l=new Ae,u=new _,d=[],h=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new qe(d,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(f,2));function m(){for(let b=0;b<t;b++)g(b);g(s===!1?t:0),v(),x()}function g(b){u=e.getPointAt(b/t,u);let y=o.normals[b],S=o.binormals[b];for(let A=0;A<=r;A++){let I=A/r*Math.PI*2,C=Math.sin(I),D=-Math.cos(I);c.x=D*y.x+C*S.x,c.y=D*y.y+C*S.y,c.z=D*y.z+C*S.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function x(){for(let b=1;b<=t;b++)for(let y=1;y<=r;y++){let S=(r+1)*(b-1)+(y-1),A=(r+1)*b+(y-1),I=(r+1)*b+y,C=(r+1)*(b-1)+y;p.push(S,A,C),p.push(A,I,C)}}function v(){for(let b=0;b<=t;b++)for(let y=0;y<=r;y++)l.x=b/t,l.y=y/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Oh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Co(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yo=class extends fr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tl:s=e,a=2*t-n;break;case El:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tl:o=e,c=2*n-t;break;case El:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,g=m*p,x=-h*g+2*h*m-h*p,v=(1+h)*g+(-1.5-2*h)*m+(-.5+h)*p+1,b=(-1-f)*g+(1.5+f)*m+.5*p,y=f*g-f*m;for(let S=0;S!==a;++S)s[S]=x*o[u+S]+v*o[l+S]+b*o[c+S]+y*o[d+S];return s}},jo=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*d+o[c+h]*u;return s}},Zo=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Co(t,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Co(e.times,Array),values:Co(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case Lo:t=this.InterpolantFactoryMethodLinear;break;case Ro:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return Ro}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&zh(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ro,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let m=t[d+p];if(m!==t[h+p]||m!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Lo;var zi=class extends yn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ms;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};Jo.prototype.ValueTypeName="color";var Ko=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};Ko.prototype.ValueTypeName="number";var Qo=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Gn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Is=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends yn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ms;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};ea.prototype.ValueTypeName="vector";var ta=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lf=new ta,na=class{constructor(e){this.manager=e!==void 0?e:lf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};na.DEFAULT_MATERIAL_NAME="__DEFAULT";var $l="\\[\\]\\.:\\/",Vh=new RegExp("["+$l+"]","g"),Yl="[^"+$l+"]",Hh="[^"+$l.replace("\\.","")+"]",Gh=/((?:WC+[\/:])*)/.source.replace("WC",Yl),Wh=/(WCOD+)?/.source.replace("WCOD",Hh),Xh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),qh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),$h=new RegExp("^"+Gh+Wh+Xh+qh+"$"),Yh=["material","materials","bones","map"],Ul=class{constructor(e,t,n){let r=n||Ke.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ke=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vh,"")}static parseTrackName(e){let t=$h.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Yh.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Ul;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qg=new Float32Array(1);var ju=new Le,Ls=class{constructor(e,t,n=0,r=1/0){this.ray=new lr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ju.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ju),this}intersectObject(e,t=!0,n=[]){return Bl(e,this,n,t),n.sort(Zu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Bl(e[r],this,n,t);return n.sort(Zu),n}};function Zu(i,e){return i.distance-e.distance}function Bl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Bl(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var tp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,np=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ap=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,lp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,pp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,mp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,wp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ap=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Tp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Up=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,$p=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Qp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,em=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,tm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,um=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Om=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$m=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Qm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,a0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,l0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,c0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,h0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,p0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,m0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,y0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,b0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,M0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,S0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,A0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,R0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,P0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,L0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,D0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ie={alphahash_fragment:tp,alphahash_pars_fragment:np,alphamap_fragment:ip,alphamap_pars_fragment:rp,alphatest_fragment:sp,alphatest_pars_fragment:op,aomap_fragment:ap,aomap_pars_fragment:lp,batching_pars_vertex:cp,batching_vertex:up,begin_vertex:fp,beginnormal_vertex:dp,bsdfs:hp,iridescence_fragment:pp,bumpmap_pars_fragment:mp,clipping_planes_fragment:gp,clipping_planes_pars_fragment:xp,clipping_planes_pars_vertex:vp,clipping_planes_vertex:yp,color_fragment:_p,color_pars_fragment:bp,color_pars_vertex:Mp,color_vertex:Sp,common:wp,cube_uv_reflection_fragment:Ap,defaultnormal_vertex:Tp,displacementmap_pars_vertex:Ep,displacementmap_vertex:Cp,emissivemap_fragment:Rp,emissivemap_pars_fragment:Pp,colorspace_fragment:Ip,colorspace_pars_fragment:Lp,envmap_fragment:Dp,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Up,envmap_pars_vertex:Bp,envmap_physical_pars_fragment:$p,envmap_vertex:Np,fog_vertex:kp,fog_pars_vertex:Op,fog_fragment:zp,fog_pars_fragment:Vp,gradientmap_pars_fragment:Hp,lightmap_pars_fragment:Gp,lights_lambert_fragment:Wp,lights_lambert_pars_fragment:Xp,lights_pars_begin:qp,lights_toon_fragment:Yp,lights_toon_pars_fragment:jp,lights_phong_fragment:Zp,lights_phong_pars_fragment:Jp,lights_physical_fragment:Kp,lights_physical_pars_fragment:Qp,lights_fragment_begin:em,lights_fragment_maps:tm,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:sm,logdepthbuf_vertex:om,map_fragment:am,map_pars_fragment:lm,map_particle_fragment:cm,map_particle_pars_fragment:um,metalnessmap_fragment:fm,metalnessmap_pars_fragment:dm,morphinstance_vertex:hm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:xm,normal_fragment_begin:vm,normal_fragment_maps:ym,normal_pars_fragment:_m,normal_pars_vertex:bm,normal_vertex:Mm,normalmap_pars_fragment:Sm,clearcoat_normal_fragment_begin:wm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Tm,iridescence_pars_fragment:Em,opaque_fragment:Cm,packing:Rm,premultiplied_alpha_fragment:Pm,project_vertex:Im,dithering_fragment:Lm,dithering_pars_fragment:Dm,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Um,shadowmap_pars_fragment:Bm,shadowmap_pars_vertex:Nm,shadowmap_vertex:km,shadowmask_pars_fragment:Om,skinbase_vertex:zm,skinning_pars_vertex:Vm,skinning_vertex:Hm,skinnormal_vertex:Gm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:$m,transmission_fragment:Ym,transmission_pars_fragment:jm,uv_pars_fragment:Zm,uv_pars_vertex:Jm,uv_vertex:Km,worldpos_vertex:Qm,background_vert:e0,background_frag:t0,backgroundCube_vert:n0,backgroundCube_frag:i0,cube_vert:r0,cube_frag:s0,depth_vert:o0,depth_frag:a0,distanceRGBA_vert:l0,distanceRGBA_frag:c0,equirect_vert:u0,equirect_frag:f0,linedashed_vert:d0,linedashed_frag:h0,meshbasic_vert:p0,meshbasic_frag:m0,meshlambert_vert:g0,meshlambert_frag:x0,meshmatcap_vert:v0,meshmatcap_frag:y0,meshnormal_vert:_0,meshnormal_frag:b0,meshphong_vert:M0,meshphong_frag:S0,meshphysical_vert:w0,meshphysical_frag:A0,meshtoon_vert:T0,meshtoon_frag:E0,points_vert:C0,points_frag:R0,shadow_vert:P0,shadow_frag:I0,sprite_vert:L0,sprite_frag:D0},$={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},cf={basic:{uniforms:Yt([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Yt([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new _t(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Yt([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Yt([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Yt([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new _t(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Yt([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Yt([$.points,$.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Yt([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Yt([$.common,$.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Yt([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Yt([$.sprite,$.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:Yt([$.common,$.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:Yt([$.lights,$.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};cf.physical={uniforms:Yt([cf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var dr=(1+Math.sqrt(5))/2,Xr=1/dr,Lb=[new _(-dr,Xr,0),new _(dr,Xr,0),new _(-Xr,0,dr),new _(Xr,0,dr),new _(0,dr,-Xr),new _(0,dr,Xr),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)];var Db=new Float32Array(16),Fb=new Float32Array(9),Ub=new Float32Array(4);var Bb={[Nl]:kl,[Ol]:Hl,[zl]:Gl,[bs]:Vl,[kl]:Nl,[Hl]:Ol,[Gl]:zl,[Vl]:bs};var ni=41,Dt=1,uf=400,Hi=3,ia=[-16,32.6,19],tt=i=>!!(i.objects.water?.riseX||i.objects.water?.riseY);function hr(i){let e=i.riseX/uf,t=-i.riseY/uf;return{x:e,y:Math.sqrt(1-e*e-t*t),z:t}}function ff(i){let{x:e,y:t,z:n}=hr(i),r=new Gn().setFromUnitVectors(new _(e,t,n),new _(0,1,0));return new Le().makeTranslation(0,Dt,0).multiply(new Le().makeRotationFromQuaternion(r)).multiply(new Le().makeTranslation(0,-Dt,0))}function df(i,e){let t=ni/2,n=[],r=[[-t,-t],[-t,t],[t,t],[t,-t]].map(([o,a])=>({x:o,z:a,h:(e-i.x*o-i.z*a)/i.y})),s=r.at(-1);for(let o of r){if(s.h*o.h<0){let a=s.h/(s.h-o.h);n.push({x:s.x+a*(o.x-s.x),z:s.z+a*(o.z-s.z),h:0})}o.h>=0&&n.push(o),s=o}return n}function F0(i){let e=i[0],t=0;for(let n=2;n<i.length;n++){let r=i[n-1],s=i[n],o=(r.z-e.z)*(s.x-e.x)-(r.x-e.x)*(s.z-e.z);t+=o*(e.h+r.h+s.h)/6}return t}function jl(i){if(!i.fill)return 0;let e=hr(i),t=i.fill*e.y,n=(Math.abs(e.x)+Math.abs(e.z))*ni/2;if(t>=n)return t;let r=-n,s=ni**2*i.fill;for(let o=0;o<36;o++){let a=(r+t)/2;F0(df(e,a))<s?r=a:t=a}return t}function hf(i){return i.fill?df(hr(i),jl(i)):[]}var te=Math.PI/180,je=100,ye=-129.5,Be={slabs:["Solid water",30,10,30,10],water:["Water phantom",42,32,42,31],chamber:["Farmer chamber",17,.8,.8,.4],bb:["Ball-bearing phantom",10,10,10,5],ruler:["Ruler",30,.3,3,.3]};var Qe=30,At=Array.from({length:60},(i,e)=>{let t=e<10?e-20:e<50?(e-30)/2:e-40;return[t,t+(e<10||e>=50?1:.5)]});function Gi(){return{g:0,c:0,rot:0,x:0,y:0,z:-10,x1:-5,x2:5,y1:-5,y2:5,leaves:At.map(()=>[-20,20]),pair:30,laser:!0,laserMm:{x:0,y:0,z:0},light:!0,beam:!0,markers:!1,cut:!1,mv:!1,kv:!1,carried:{},objects:{slabs:{x:0,y:0,h:0,r:0}},active:"slabs"}}var nt=(i,e,t)=>Math.min(t,Math.max(e,i));function Fs(i){return At.map(([e,t],n)=>[Math.max(i.x1,i.leaves[n][0]),Math.min(i.x2,i.leaves[n][1]),Math.max(i.y1,e),Math.min(i.y2,t)]).filter(([e,t,n,r])=>e<t&&n<r)}var _n=(...i)=>new _(...i),qr=i=>new Le().makeRotationZ(-te*i.g),Rt=i=>qr(i).multiply(new Le().makeRotationY(-te*i.c)),Wn=i=>new Le().makeRotationY(te*i.rot).multiply(new Le().makeTranslation(i.x,i.z,-i.y)),Gt=(i,e)=>{let t=i.objects[e];if(e==="chamber"&&t.mounted&&tt(i))return Gt(i,"water").multiply(new Le().makeTranslation(0,t.h-i.objects.water.h,0));let n=Wn(i).multiply(new Le().makeTranslation(t.x,t.h,-t.y)).multiply(new Le().makeRotationY(te*t.r));return e==="water"&&tt(i)?n.multiply(ff(t)):n},ot=i=>i.objects.water?.fill!=null,$e=i=>i.objects.water?i.objects.water.fill??Qe:0;function ut(i,e){let t=Gt(i,e);if(e!=="water")return _n(0,Be[e][4],0).applyMatrix4(t);let n=_n(0,Dt,0).applyMatrix4(t);return n.y+=tt(i)?jl(i.objects.water):$e(i),n}function Xn(i,e){let t=i.objects[e];if(tt(i)&&(e==="water"||e==="chamber"&&t.mounted)){let n=ut(i,e).applyMatrix4(Wn(i).invert());i.x=-n.x,i.y=n.z,i.z=-n.y;return}i.x=-t.x,i.y=-t.y,i.z=-t.h-(e==="water"?Dt+$e(i):Be[e][4])}function pr(i){return _n(0,je,0).applyMatrix4(qr(i))}function Wi(i){let e=pr(i);Math.abs(e.x)<1e-10&&(e.x=0),Math.abs(e.y)<1e-10&&(e.y=0);let t=new lr(e,e.clone().normalize().negate()),n=1/0,r="";function s(o,a,c,l,u=1/0){let d=t.clone().applyMatrix4(o.clone().invert()).intersectBox(new vn(a,c),_n());if(!d||(d.applyMatrix4(o),d.y>u&&(t.direction.y>=0||(t.at((u-e.y)/t.direction.y,d),!new vn(a,c).containsPoint(d.clone().applyMatrix4(o.clone().invert()))))))return;let h=d.distanceTo(e);h<n&&(n=h,r=l)}s(Wn(i),_n(-26,-5,-62),_n(26,0,166),"Couch");for(let o in i.objects){let[a,c,l,u]=Be[o];if(o==="water"&&(l=Dt+$e(i),tt(i))){let h=Gt(i,o),f=_n(-c/2,0,-u/2);s(h,f,_n(c/2,Dt,u/2),a),$e(i)&&s(h,f,_n(c/2,Be.water[2],u/2),a,ut(i,o).y);continue}let d=o==="chamber"?-2:-c/2;s(Gt(i,o),_n(d,0,-u/2),_n(d+c,l,u/2),a)}return{distance:n,name:r}}function mr(i,e){if(tt(i))return;let t=i.objects.water.h+Dt+$e(i);i.objects.chamber.h=t-nt(e,0,$e(i))-Be.chamber[4]}function pf(i){delete i.carried.water,i.g=0,i.objects={water:{x:0,y:0,h:0,r:0}},Xn(i,"water")}function Us(i){pf(i),delete i.carried.chamber,i.objects.chamber={x:0,y:0,h:0,r:0},i.active="chamber",mr(i,5)}function ra(i){pf(i),i.active="water",i.refDrift=0,Object.assign(i.objects.water,{fill:0,riseX:0,riseY:0}),i.z-=5}function sa(i){delete i.carried.chamber;let{x:e,y:t,h:n,r}=i.objects.water;i.objects.chamber={x:e,y:t,h:n+Be.water[4]-5-Be.chamber[4],r,mounted:!0,connected:!1}}function Bs(i,e=0){let{water:t,chamber:n}=i.objects;if(t?.fill==null||!n?.mounted)return;i.active==="water"&&Object.assign(n,{x:t.x,y:t.y,r:t.r,h:n.h+e});let r=n.h+Be.chamber[4]-t.h;(r<Dt-1e-9||r>Be.water[4]+1e-9||["x","y","r"].some(s=>n[s]!==t[s]))&&(n.mounted=n.connected=!1)}function ze(i){if(!i.objects.water||!i.objects.chamber)return null;let e=$e(i),t=ut(i,"water"),n=ut(i,"chamber"),r=Gt(i,"water").invert(),s=n.clone().applyMatrix4(r);function o(u){return Math.max(Math.abs(u.x),Math.abs(u.z))<=ni/2+1e-9}let a=i.g%360===0,c=_n(0,t.y,0).applyMatrix4(r),l=e&&o(s)?t.y-n.y:null;return{vertical:a,ssd:e&&a&&o(c)&&c.y>=Dt-1e-9?je-t.y:null,offset:a?Math.hypot(n.x,n.z):null,depth:l,submerged:l!=null&&l>=-1e-9&&s.y>=Dt-1e-9,center:n,surface:t}}function Ns(i){let{x:e,y:t,z:n}=i.laserMm;return _n(e/10,n/10,-t/10)}function bi(i){if(!i.objects.bb)return null;let e=ut(i,"bb"),t=[e.x*10,-e.z*10,e.y*10],{x:n,y:r,z:s}=i.laserMm,o=[n,r,s],a=o.map((c,l)=>c-t[l]);return{ball:t,laser:o,residual:a,distance:Math.hypot(...a)}}function gr(i,e="baseline"){delete i.carried.bb,i.objects={bb:{x:0,y:0,h:0,r:0}},i.active="bb",i.rot=0,Xn(i,"bb"),Object.assign(i,{laser:!0,beam:!1,light:!1,markers:!1,cut:!1}),i.laserMm={x:0,y:0,z:0},e==="laser"&&(i.laserMm={x:3,y:-4,z:0}),e==="couch"&&(i.x=-.3,i.y=.4)}var xr=Array.from({length:10},(i,e)=>5+10*e);function mf(i,e){return!ot(i)||e!==0&&!xr.includes(e)?!1:(i.active="water",i.objects.water.y=e?-e:0,Bs(i),!0)}var Zl=[[0,50],[.5,175],[1,225],[1.5,245],[2,250],[3,244],[5,220],[10,170],[15,130],[20,100],[25,77],[30,59]],Os=2;function $r(i){if(!Number.isFinite(i)||i<0||i>30)return null;for(let e=1;e<Zl.length;e++){let[t,n]=Zl[e];if(i<=t){let[r,s]=Zl[e-1];return s+(i-r)*(n-s)/(t-r)}}}function Jl(i,e){if(ot(i)){if(tt(i))return{error:"Level the tank using the X and Y screw pairs before recording."};if($e(i)!==Qe)return{error:"Fill the tank to 30 cm for the synthetic profile."};if(!i.objects.chamber?.mounted)return{error:"Mount the chamber on the scanning rail."};if(!i.objects.chamber.connected)return{error:"Connect the chamber cable to the meter."}}return e?.vertical?e.submerged?null:{error:"Move the cavity center into the water."}:{error:"Use the tank and chamber at gantry 0\xB0."}}function Kl(i){return i.x1!==-5||i.x2!==5||i.y1!==-5||i.y2!==5?{error:"In Field, select the 10 \xD7 10 cm jaw preset."}:i.leaves.some(([e,t])=>e!==-20||t!==20)?{error:"In Field, choose Retract all under Multileaf collimator."}:null}function jt(i,e){let t=Jl(i,e);if(t)return t;if(e.offset>1e-7)return{error:"Center the cavity on the beam axis."};if(e.ssd==null||Math.abs(e.ssd-100)>1e-7)return{error:"Align the water surface to isocenter for 100 cm SSD."};if(i.objects.ruler)return{error:"Remove the ruler for this exercise."};let n=Kl(i);if(n)return n;let r=Math.max(0,Math.round(e.depth*10)/10);return{depth:r,reading:$r(r)}}function oa(i){let e=i.get(Os);return[...i].sort(([t],[n])=>t-n).map(([t,n])=>({depth:t,reading:n,pdd:e==null?null:100*n/e}))}function gf(i){return["depth_cm,synthetic_signal_au,synthetic_pdd_percent,ssd_cm,field_width_cm,field_height_cm",...i.map(({depth:e,reading:t,pdd:n})=>[e.toFixed(1),t.toFixed(2),n?.toFixed(2)??"",100,10,10].join(","))].join(`\r
`)+`\r
`}var Ql=.2,ks=500;function xf(i,e,t){if(!Number.isInteger(t)||t<1||t>ks)return{error:"Select 1\u2013"+ks+" whole monitor units."};let n=jt(i,e);if(n.error)return n;let r=Ql*n.reading/$r(Os);return{depth:n.depth,mu:t,charge:t*r}}function Xi(i){let e=i.find(n=>n.depth===Os),t=e&&e.charge/e.mu;return i.map(({depth:n,mu:r,charge:s})=>{let o=s/r;return{depth:n,mu:r,charge:s,reading:o,pdd:t==null?null:100*(o/t)}})}function ec(i){return["exposure,depth_cm,mu,synthetic_charge_nc,synthetic_nc_per_mu,synthetic_pdd_percent,ssd_cm,field_width_cm,field_height_cm",...i.map(({depth:e,mu:t,charge:n,reading:r,pdd:s},o)=>[o+1,e.toFixed(1),t,n.toFixed(6),r.toFixed(6),s?.toFixed(2)??"",100,10,10].join(","))].join(`\r
`)+`\r
`}var Yr=[5,10,15,20];function tc(i){return Yr.find(e=>i.x1===-e/2&&i.y1===-e/2&&i.x2===e/2&&i.y2===e/2)}function vf(i,e,t){if(!i.objects.chamber||!i.objects.water)return!1;if(e==="width"&&Yr.includes(t))i.x1=i.y1=-t/2,i.x2=i.y2=t/2;else if(e==="position"&&!i.rot&&Number.isFinite(t)&&Math.abs(t)<=12){let n=t-i.objects.chamber.x;if(Math.abs(n)>30)return!1;i.x=Math.round(n*10)/10}else return!1;return!0}function jr(i,e=ze(i)){let t=Jl(i,e);if(t)return t;if(i.rot||i.c%360)return{error:"Use zero couch and collimator angles."};if(i.objects.ruler)return{error:"Remove the ruler."};if(i.leaves.some(([a,c])=>a!==-20||c!==20))return{error:"Retract all leaves in Field."};if(Math.abs(e.center.z)>1e-7)return{error:"Align the chamber in Y."};if(e.ssd==null||Math.abs(e.ssd-100)>1e-7)return{error:"Align the tank for 100 cm SSD."};if(Math.abs(e.depth-5)>1e-7)return{error:"Select a cavity depth of 5 cm."};let n=tc(i);if(!n)return{error:"Select a square field for the survey."};let r=Math.round(e.center.x*10)/10;if(Math.abs(r)>12||Math.abs(r-e.center.x)>1e-7)return{error:"Set chamber X between \u221212 and +12 cm in 0.1 cm steps."};let s=n/2*(je+5)/je,o=nt(.5+s-Math.abs(r),0,1);return{width:n,x:r,reading:$r(5)*(1+.006*(n-10))*o}}function nc(i){let e=i.find(t=>t.width===10&&t.x===0);return i.map(t=>({...t,factor:t.x===0&&e?t.reading/e.reading:null}))}function yf(i){return["square_cm,chamber_x_cm,depth_cm,ssd_cm,synthetic_signal_au,synthetic_output_factor",...nc(i).map(e=>[e.width,e.x.toFixed(1),5,100,e.reading.toFixed(3),e.factor?.toFixed(4)??""].join(","))].join(`\r
`)+`\r
`}function aa(i,e){let t=new Map(i.filter(c=>c.width===e).map(c=>[c.x,c.reading])),n=t.get(0);if(!(n>0))return null;function r(c){let l=[...t].filter(([p])=>c*p>=0).sort(([p],[m])=>c*(p-m));function u(p){let m=n*p;for(let g=1;g<l.length;g++){let[x,v]=l[g-1],[b,y]=l[g];if(y===m)return b;if(v>m&&y<m&&Math.abs(b-x)<=.500001)return x+(m-v)*(b-x)/(y-v)}return null}let d=u(.5),h=u(.8),f=u(.2);return{mid:d,inner:h,outer:f,penumbra:h==null||f==null?null:Math.abs(f-h)}}let s=r(-1),o=r(1),a=s.mid==null||o.mid==null?null:o.mid-s.mid;return{left:s,right:o,span:a}}var U0=[0,-4.9,-5.2,-5.6,4.9,5.2,5.6],ic=i=>U0.find(e=>!i.some(t=>t.width===10&&t.x===e));function la(i){let e=aa(i,10);return e?.span==null||e.left.penumbra==null||e.right.penumbra==null?"":"10 \xD7 10 cm \xB7 Width "+e.span.toFixed(2)+" cm \xB7 80\u201320% L / R "+e.left.penumbra.toFixed(2)+" / "+e.right.penumbra.toFixed(2)+" cm"}var an={x:1945,z:-1325,radius:152},Ft=[{id:"office",x:1365,z:-1615,dx:-1,dz:0,name:"Physics office",action:"Work board",sign:"04  PHYSICS",color:1410174,accent:"#6ae7cf"},{id:"simulation",x:2235,z:-1905,dx:0,dz:-1,name:"Simulation room",action:"Align phantom",sign:"05  SIMULATION",color:3174054,accent:"#8dcfff"},{id:"planning",x:1655,z:-1905,dx:0,dz:-1,name:"Planning room",action:"Compare light fields",sign:"06  PLANNING",color:8413863,accent:"#c7b6f9"},{id:"dosimetry",x:2525,z:-1325,dx:1,dz:0,name:"Dosimetry lab",action:"Review measurements",sign:"07  DOSIMETRY",color:11099960,accent:"#ffc78e"}].map((i,e)=>({...i,index:e,number:"0"+(4+e)}));function vr(i,e,t){return{x:i.x+e*i.dx-t*i.dz,z:i.z+e*i.dz+t*i.dx}}function yr(i,e,t){let n=e-i.x,r=t-i.z;return{u:n*i.dx+r*i.dz,v:r*i.dx-n*i.dz}}function qi(i,e){for(let t of Ft){let{u:n,v:r}=yr(t,i,e);if(n>=0&&n<=680&&Math.abs(r)<=580/2)return t}}var ln=Object.fromEntries(Ft.map(i=>[i.id,i]));function _f(i,e,t){for(let n of Ft){let{u:r,v:s}=yr(n,i,e);if(!(r<-28||Math.abs(s)>580/2))return r>650||Math.abs(s)>580/2-28||r<=28&&Math.abs(s)>84?"Wall":B0(n,r,s,t)}return i<705||i>2495||e<-1875||i<1395&&e<-1295||i>977&&e>-775?"Wall":Math.hypot(i-an.x,e-an.z)<an.radius+26?"Tree bench":i<1230&&e<-1210?"Lounge":i>1560&&i<2330&&e>-860?"Window seat":""}function B0(i,e,t,n){let r=n?.position(i.id)??0;return Math.hypot(e-Mi(r),t-Si(r))<52?"Staff":Math.hypot(e-607,t-218)<58?"Planter":i.id==="simulation"&&(e>282&&e<550&&Math.abs(t)<60||e>405&&e<550&&Math.abs(t)<130)?"Scanner":e>493&&Math.abs(t)<150?"Workstation":t<-202&&e>110&&e<346?"Bookcase":""}var Mi=i=>372+90*i,Si=i=>-132-48*i,ca=class{positions=new Float32Array(Ft.length);trip=null;reset(){this.positions.fill(0),this.trip=null}position(e){return this.positions[ln[e].index]}start(e){if(!ln[e])return;let t=this.position(e);this.trip={room:e,from:t,to:t<.5?1:0,phase:0}}advance(e,t,n){let r=this.trip;if(!r||r.room!==e)return!1;let s=r.last==null?0:Math.min(100,Math.max(0,n-r.last));r.last=n;let o=Math.min(1,r.phase+s/1850),a=Math.min(1,Math.max(0,(o-.2)/.6)),c=Math.fround(r.from+(r.to-r.from)*a),l=ln[e],{u,v:d}=yr(l,t.x,t.z),h=u-Mi(c),f=d-Si(c);return h*h+f*f<3025?!1:(this.positions[l.index]=c,r.phase=o,o===1&&(this.trip=null),!!this.trip)}};var rc=[["office","08:00","Investigate a laser discrepancy","Hand off the two measurements on the Work board."],["simulation","09:30","Inspect the sphere","Find its widest section and save an observation."],["planning","11:00","Compare apertures","Change field B and log the shared area. Restore the water field before leaving."],["dosimetry","13:00","Check chamber response","Finish the water assignment with two charges and a reference pair."],["meter","14:30","Investigate a meter offset","Use the instrument bench in Dosimetry. Read the dark input and three bias settings."],["profile","15:30","Measure the field edges","Collect a 10 cm square profile at 5 cm depth. Review the field survey."]],bf=i=>({profile:"console",meter:"dosimetry"})[i]??i,sc={control:["Mira","Radiation therapist","I saw a 5 mm gap between the ball and the room lasers.","What did you move?","I left the room lasers alone. Check the ball against the mechanical reference before changing anything.","Where do I record it?","Start the investigation in Physics. Record each reading at this console with the beam off."],office:["Jo","Supervising physicist","We have two possible explanations for the same gap. I need a before and after measurement.","What is fixed?","Use mechanical isocenter as the independent reference. BB to iso moves the ball with the couch.","What goes in the handoff?","Compare the signed XYZ residuals. Describe what changed when you recentered the ball."],simulation:["Lea","Simulation technologist","A sphere can look too small if you section it off center.","How do I find the middle?","Slide the section along Y without moving the phantom. Look for the largest circle, then check the slices on either side.","What moves the marker?","Phantom X and Z move the table across the crosshair. Phantom Y moves the sphere along the bore."],planning:["Eli","Dosimetrist","Try shaping one opening and watch where the two light fields overlap.","What is the gold outline?","It is the section through the geometric insert. Both counts only the area inside both apertures on this slice.","Why change slices?","An aperture can illuminate the middle and miss another section. Compare the same fields at different Y positions."],dosimetry:["Sam","Lab physicist","I need two different measurements from the water setup.","How do I compare charge?","Divide each charge by its MU first. Compare the result at 5 cm with the result at 2 cm.","How do I measure the edges?","Use Field survey at the console. Measure the center, then sample both sides near half the central signal. Review the interpolated positions."]};function Mf(i,e){let t=ln[i];if(!sc[i])return null;let n=t?e.position(i):0,{x:r,z:s}=t?vr(t,Mi(n),Si(n)):{x:1104,z:139};return{name:sc[i][0],point:new _(r,-15,s)}}var ua=class{records=new Map;note="";get time(){return rc.find(([e])=>!this.records.has(e))?.[1]??"17:00"}get minutes(){let[e,t]=this.time.split(":").map(Number);return e*60+t}save(e,t){this.records.set(e,t)}reset(){this.records.clear(),this.note=""}report(){return["MPVL \xB7 Synthetic equipment observations",...rc.map(([e,t,n])=>t+"  "+n+`
`+(this.records.get(e)??"\u2014")),`Shift notes
`+this.note].join(`

`)}},Zt=i=>document.getElementById(i);function Sf(i,e,t,n,r,s){function o(){e("Physics shift",`
      <section class="study" id="shiftSheet">
        <small>Equipment rounds \xB7 Lounge clock ${i.time}</small>
        <p>The clock shows the earliest unsaved round or 17:00 at handoff. Work in any order. Visit a room on foot or open the activity here. A closed door stops travel. Open it and choose Visit again.</p>
        ${rc.map(([c,l,u,d])=>`<article>
          <time>${l}</time><div><b>${u}</b>
          <p>${d}</p><output data-entry="${c}"></output>
          <div class="row"><button class="border" data-visit="${c}">Visit ${c==="profile"?"03":ln[bf(c)].number}</button>
          <button class="border" data-open="${c}">${c==="profile"?"Profile guide":"Open activity"}</button></div></div>
        </article>`).join("")}
        <label>Shift notes \xB7 This session<textarea id="shiftNotes" rows="3" maxlength="2000" placeholder="Equipment observations only"></textarea></label>
        <button class="action" id="saveShift">Download handoff \xB7 TXT</button>
        <p class="muted">The latest saved observation for each activity stays here until you reset or reload the lab. Times are illustrative.</p>
      </section>`),Zt("shiftNotes").value=i.note,Zt("shiftNotes").oninput=c=>{i.note=c.target.value};for(let c of Zt("shiftSheet").querySelectorAll("output"))c.textContent=i.records.get(c.dataset.entry)??"";for(let c of Zt("shiftSheet").querySelectorAll("[data-visit]"))c.onclick=()=>{Zt("dialog").close(),n(bf(c.dataset.visit))};for(let c of Zt("shiftSheet").querySelectorAll("[data-open]"))c.onclick=c.dataset.open==="profile"?s:t[c.dataset.open];Zt("saveShift").onclick=()=>{let c=document.createElement("a");c.href=URL.createObjectURL(new Blob([i.report()],{type:"text/plain;charset=utf-8"})),c.download="mpvl-shift.txt",c.click(),setTimeout(()=>URL.revokeObjectURL(c.href),1e3)}}function a(c){let[l,u,d,h,f,p,m]=sc[c],g=c==="control"?"office":c;e(l+" \xB7 "+u,`<section class="study staffChat">
      <small>Department \xB7 Staff conversation</small>
      <p>${d}</p>
      <output id="staffResult"></output>
      <details><summary>${h}</summary><p>${f}</p></details>
      <details><summary>${p}</summary><p>${m}</p></details>
      ${ln[c]?'<button class="border" id="staffMove">'+(r.position(c)<.5?"Walk over to the equipment":"Step back from the equipment")+"</button>":""}
      ${c==="dosimetry"?'<button class="border" id="staffMeter">Investigate a meter offset</button>':""}
      <div class="row"><button class="action" id="staffTask">${ln[g].action}</button>
      <button class="border" id="staffShift">Shift log</button></div>
    </section>`),Zt("staffResult").textContent=i.records.has(g)?"Your last entry \xB7 "+i.records.get(g):"",Zt("staffMove")&&(Zt("staffMove").onclick=()=>{r.start(c),Zt("dialog").close()}),Zt("staffMeter")&&(Zt("staffMeter").onclick=t.meter),Zt("staffTask").onclick=t[g],Zt("staffShift").onclick=o}return{open:o,talk:a}}function oc(){return`<div class="fieldSurvey">
    <label class="line">Square at iso (cm)<select data-survey="width">
      <option value="" disabled>Custom</option>
      ${Yr.map(i=>'<option value="'+i+'">'+i+" \xD7 "+i+"</option>").join("")}
    </select></label>
    <label class="line">Chamber X (cm)<input type="number" min="-12" max="12" step="0.1" data-survey="position" required></label>
    <p>Use 5 cm depth. Changing X moves the couch. Record each field at X = 0. Restore X = 0 and 10 \xD7 10 for depth scans.</p>
  </div>`}function wf(i,e){return`<section><details id="surveyPanel"><summary>Profiles &amp; output factors</summary>
    ${oc()}<p role="status" id="surveyHint"></p>
    ${e(i("surveySave","Record point"),i("surveyReview","Review"))}
  </details></section>`}function fa(i,e,t,n){let r=i.querySelector("[data-survey=width]"),s=i.querySelector("[data-survey=position]"),o=ze(e);r.value=tc(e)??"",s.value=o?o.center.x.toFixed(1):"",r.disabled=t||!o,s.disabled=t||!o||!!e.rot;let a=i.querySelector("[data-act=surveySave]");if(!a)return;let c=jr(e,o);i.querySelector("#surveyHint").textContent=c.error||"Synthetic signal \xB7 "+c.reading.toFixed(2)+" a.u.",a.disabled=t||!!c.error;let l=i.querySelector("[data-act=surveyReview]");l.disabled=!n,l.textContent="Review "+n}function Af(i,e,t){let n=nc(i),r=c=>30+(c+12)*10,s=c=>122-c*.4,o=["#ffca73","#5ae8d0","#9ac3ff","#edacff"],a=Yr.map((c,l)=>{let u=n.filter(f=>f.width===c).sort((f,p)=>f.x-p.x);if(!u.length)return"";let d=aa(u,c),h=d?.span==null?"":[d.left.mid,d.right.mid].map(f=>{let p=s(u.findLast(m=>m.x===0).reading/2);return'<path d="M'+r(f)+" "+p+'V122" stroke="currentColor" stroke-dasharray="2 2"/><circle cx="'+r(f)+'" cy="'+p+'" r="4" fill="none" stroke="currentColor"/>'}).join("");return`<g fill="${o[l]}" color="${o[l]}">${h}<text x="${30+64*l}" y="14">${c} cm</text>
      <polyline fill="none" stroke="${o[l]}" points="${u.map(f=>r(f.x)+","+s(f.reading)).join(" ")}"/>
      ${u.map(f=>'<circle cx="'+r(f.x)+'" cy="'+s(f.reading)+'" r="2.5"/>').join("")}</g>`}).join("");return`<p>5 cm depth \xB7 100 cm SSD. Each line joins recorded signals in a.u. for one square field. Output factor uses only central readings divided by the 10 \xD7 10 cm center.</p>
    <svg class="plot" viewBox="0 0 302 161" role="img" aria-label="Synthetic signal by chamber X and field size">
      ${[0,125,250].map(c=>'<path stroke="#384963" d="M30 '+s(c)+'h240"/><text x="26" text-anchor="end" y="'+(s(c)+3)+'">'+c+"</text>").join("")}
      ${[-12,-6,0,6,12].map(c=>'<text text-anchor="middle" x="'+r(c)+'" y="137">'+c+"</text>").join("")}
      <text text-anchor="middle" x="150" y="156">Chamber X (cm)</text>${a}
    </svg>
    ${N0(n)}
    ${t(e("surveyExport","Download CSV"),e("surveyClear","Clear survey"))}
    <table id="samples"><thead><tr><th>Side (cm)</th><th>X (cm)</th><th>a.u.</th><th>Factor</th></tr></thead><tbody>
    ${n.map(c=>"<tr><td>"+c.width+"</td><td>"+c.x.toFixed(1)+"</td><td>"+c.reading.toFixed(2)+"</td><td>"+(c.factor?.toFixed(4)??"\u2014")+"</td></tr>").join("")}
    </tbody></table>`}function N0(i){let e=n=>n==null?"\u2014":n.toFixed(2);return`<section class="gauge"><strong>Profile gauge \xB7 cm</strong>
    <table><thead><tr><th>Square</th><th>50% L / R</th><th>Width</th><th>80\u201320% L / R</th></tr></thead>
    <tbody>${Yr.filter(n=>i.some(r=>r.width===n)).map(n=>{let r=aa(i,n);return"<tr><td>"+n+"</td><td>"+e(r?.left.mid)+" / "+e(r?.right.mid)+"</td><td>"+e(r?.span)+"</td><td>"+e(r?.left.penumbra)+" / "+e(r?.right.penumbra)+"</td></tr>"}).join("")}</tbody></table>
    <p>Measure X = 0 first. Bracket 80%, 50% and 20% of the center signal on each side. Rings mark the paired 50% crossings on the plot. The gauge uses linear interpolation over gaps up to 0.5 cm and the latest reading at each X. A dash means more samples are needed.</p>
    <p>Try 10 \xD7 10 at X = 0 and \xB14.9, \xB15.2, \xB15.6 cm.</p>
    ${la(i)?'<button id="logProfile" class="border">Save 10 cm profile to shift</button>':""}
  </section>`}var Zr=35,zs={x:-3,y:2};function Vs(i){let e=i.objects.water?.detector;return e?new _(e.x,Zr,-e.y).applyMatrix4(Gt(i,"water")):null}function ac(i){let e=Vs(i);if(!e||(e.applyMatrix4(Rt(i).invert()),e.y>=je))return null;let t=je/(je-e.y),n=e.x*t,r=-e.z*t,s=Math.round(n*1e9)/1e9,o=Math.round(r*1e9)/1e9,a=At.findIndex(([u,d])=>o>=u&&o<d);if(a<0||i.y1>=i.y2||o<i.y1||o>i.y2)return{u:n,v:r,open:!1};let c=Math.max(i.x1,i.leaves[a][0]),l=Math.min(i.x2,i.leaves[a][1]);return{u:n,v:r,open:c<l&&s>=c&&s<=l}}function Jr(i){let e=i.objects.water?.detector;if(!e)return{error:"Mount the detector on the left rim."};let t=ac(i),n=i.refDrift,r=1+n/100,s=jt(i,ze(i)),o=s.error?null:s.reading*r,a={projection:t,raw:o,depth:s.depth};if(!e.connected)return{...a,error:"Connect the reference cable."};if(i.g%360!==0)return{...a,error:"Set the gantry to 0\xB0 for the reference exercise."};if(!t?.open)return{...a,error:"Move the violet point inside the open field."};let c=100*r;return s.error?{...a,reference:c,error:s.error}:{...a,x:e.x,y:e.y,drift:n,reference:c,corrected:o*100/c}}function Tf(i){return["pair,depth_cm,detector_x_cm,detector_y_cm,projected_u_cm,projected_v_cm,output_change_percent,synthetic_moving_au,synthetic_reference_au,synthetic_corrected_au",...i.map(({depth:e,x:t,y:n,projection:r,drift:s,raw:o,reference:a,corrected:c},l)=>[l+1,e,t,n,r.u.toFixed(5),r.v.toFixed(5),s,o.toFixed(5),a.toFixed(5),c.toFixed(5)].join(","))].join(`\r
`)+`\r
`}var Jt={water:{label:"Water tank",code:"02",y:43,z:-181},chamber:{label:"Farmer chamber",code:"03",y:43,z:-90},cable:{label:"Chamber cable",code:"04",y:43,z:1},detector:{label:"Reference detector",code:"05",y:-18,z:-181},bb:{label:"BB phantom",code:"01",y:-18,z:-90},ruler:{label:"Ruler",code:"06",y:-18,z:1},thermometer:{label:"Thermometer",code:"07",y:-64,z:-181},slabs:{label:"Solid water",code:"08",y:-64,z:-90},barometer:{label:"Barometer",code:"09",y:-64,z:1}},Hs=["water","chamber","cable"],_r=["water","slabs","bb"];function En(i,e){return(e==="detector"?i.objects.water?.detector:e==="cable"?i.objects.chamber?.connected:i.objects[e])?"couch":i.carried[e]?"carried":"shelf"}function lc(i,e){let t=i.objects.water;e!==$e(i)&&delete t.temperature,t.fill=e}function da(i,e){e&&delete i.carried.cable,i.objects.chamber.connected=e}function ha(i,e){let t=i.objects.water;e?(delete i.carried.detector,t.detector={...zs,connected:!1}):delete t.detector,i.refDrift=0}function cc(i,e){if(delete i.carried[e],i.active=e,i.objects[e])return;if(_r.includes(e)){ot(i)&&i.objects.chamber&&(delete i.objects.chamber.mounted,delete i.objects.chamber.connected);for(let n of _r)delete i.objects[n];i.z=-Be[e][4];for(let n of Object.values(i.objects))n.h=Be[e][4]}let t=_r.find(n=>i.objects[n]);i.objects[e]={x:0,y:0,h:t?Be[t][4]:0,r:0}}function Gs(i,e){if(e==="water"&&i.objects.chamber&&(delete i.objects.chamber.mounted,delete i.objects.chamber.connected),delete i.objects[e],_r.includes(e))for(let t of Object.values(i.objects))t.h=0;i.active===e&&(i.active=Object.keys(i.objects)[0]??null)}function Ws(i,e){let t=En(i,e);return t==="shelf"?"take":t==="carried"?"return":null}function Xs(i,e){let t=En(i,e),{water:n,chamber:r,ruler:s}=i.objects,o=ot(i);if(t==="shelf")return[];if(t==="carried")return _r.includes(e)?n||r||s?[]:["place"]:e==="chamber"?o?["mount"]:[]:e==="detector"?o?["attach"]:[]:e==="cable"?r?.mounted?["connect"]:[]:e==="thermometer"?o&&$e(i)?["read"]:[]:e==="barometer"?o?["read"]:[]:e==="ruler"?["place"]:[];if(e==="cable")return["disconnect"];if(e==="detector")return n.detector.connected?["unplug"]:["plug","detach"];if(e==="chamber")return r.connected?[]:o&&!r.mounted?["mount","collect"]:["collect"];if(e==="water"){if(!o)return["prepare"];let a=[];return $e(i)<Qe&&a.push("fill"),$e(i)?a.push("drain"):!r&&!s&&!n.detector&&a.push("collect"),$e(i)&&!tt(i)&&a.push("align"),a}return _r.includes(e)&&(r||s)?[]:["collect"]}function ma(i,e,t){if(!Object.hasOwn(Jt,e))return!1;if(t==="take"||t==="return")return t!==Ws(i,e)?!1:(t==="take"?i.carried[e]=!0:delete i.carried[e],!0);if(!Xs(i,e).includes(t))return!1;let n=i.objects.water;switch(t){case"prepare":Object.assign(n,{fill:0,riseX:0,riseY:0}),i.refDrift=0,i.active="water";break;case"place":e==="water"?ra(i):(cc(i,e),_r.includes(e)&&Xn(i,e));break;case"collect":Gs(i,e),i.carried[e]=!0;break;case"mount":sa(i),i.active="water";break;case"connect":da(i,!0);break;case"disconnect":da(i,!1),i.carried.cable=!0;break;case"attach":ha(i,!0);break;case"detach":ha(i,!1),i.carried.detector=!0;break;case"plug":case"unplug":n.detector.connected=t==="plug";break;case"fill":case"drain":lc(i,t==="fill"?Qe:0);break;case"align":Xn(i,"water");break;case"read":{let r=e==="thermometer"?"temperature":"pressure";n[r]=n.ambient?.[r]??bt[r].start;break}default:return!1}return!0}function uc(i){return ot(i)?jt(i,ze(i)).error||"":"Prepare the empty tank at the couch."}function ga(i){let e=Hs.filter(r=>En(i,r)==="shelf");if(e.length)return["Storage","Collect "+e.map(r=>Jt[r].label.toLowerCase()).join(", ")+" from the rack.","shelf"];if(!i.objects.water&&(i.objects.ruler||i.objects.chamber))return["Setup","Collect loose items before placing the tank.","pendant"];let t=uc(i),n=i.objects.chamber;return t&&n?.mounted&&n.connected&&$e(i)===Qe&&!tt(i)&&ze(i).offset>1e-7?["Setup","Use Align to move the couch and center the chamber on the beam axis.","pendant"]:t?["Setup",t,"pendant"]:null}var bt={temperature:{start:21.4,min:10,max:35},pressure:{start:99.8,min:50,max:110}};function Ef(i,e,t){if(!ot(i)||!Object.hasOwn(bt,e))return!1;let n=i.objects.water,{start:r,min:s,max:o}=bt[e];return!Number.isFinite(t)||t<s||t>o||!Number.isInteger(t*10)||(n.ambient?.[e]??r)===t?!1:(n.ambient??={},n.ambient[e]=t,delete n[e],!0)}var pa=class{past=[];future=[];clear(){this.past.length=this.future.length=0}save(e){this.past.push(structuredClone(e)),this.past.length>32&&this.past.shift(),this.future.length=0}move(e,t){let[n,r]=t?[this.future,this.past]:[this.past,this.future];if(n.length)return r.push(structuredClone(e)),n.pop()}};var xa={vault:"LINAC vault",maze:"Vault maze",hall:"Staff corridor",atrium:"Staff atrium",storage:"Equipment storage",control:"Control room"},Kt=260,ht=-330,wi=405,Mt=Kt+405,$i=1005,fc=ht+65,Kr=Kt+1243,Ye={rounds:new _(1190,44,-780),atrium:new _(1945,61,-1325),door:new _(Mt,10,ht+212.5),shelf:new _(Kr,-10,ht-90),console:new _(Kt+915,1,ht+385)},Cf={rounds:[1190,-960],atrium:[1350,-971],maze:[535,212.5],door:[553,Ye.door.z],hall:[Kt+510,ht+122],shelf:[Kr-91,Ye.shelf.z],console:[Kt+1025,ht+250]};for(let i of Ft){let{id:e,name:t}=i;xa[e]=t;let n=vr(i,440,-25),r=vr(i,206,-25);Ye[e]=new _(n.x,15,n.z),Cf[e]=[r.x,r.z]}function Qr(i,e){return i<wi?"vault":i<Mt?"maze":e<-745?qi(i,e)?.id??"atrium":i<$i?"hall":e<fc?"storage":"control"}function dc(i,e){return Math.abs(i-Mt)<=39&&Math.abs(e-Ye.door.z)<=62}function Rf({x:i,z:e}){if(i>wi&&i<Mt)return!0;let t=i<=wi,n=t?Ye.door.z:212.5,r=t?212.5:Ye.door.z,s=Math.abs(i-(t?wi:Mt))/(Mt-wi),o=r+s*(r-n);return Math.abs(e-o)<=85*(1+2*s)}function Pf(i,e,t,n){return i<=wi+30?Math.abs(e-212.5)<=62?"":"Maze wall":i<Mt-39?e<-193||e>281?"Maze wall":"":i<=Mt+39?dc(i,e)?t?"":"Vault door closed":"Wall":e<-745?_f(i,e,n):e<-714&&i>$i-28?"Wall":Math.hypot(i-Kt-844,e-ht-469)<52?"Staff":i>Kt+1270||e>ht+603?"Wall":e>ht+544&&i>$i?"Worktop":Math.hypot(i-Kt-476,e-ht-570)<56||Math.hypot(i-Kt-1243,e-ht-558)<56||Math.hypot(i-Kt-1248,e-ht+355)<56?"Planter":i>=$i-26&&i<=$i+26&&Math.abs(e-Ye.shelf.z)>74&&Math.abs(e-Ye.door.z)>74||i>$i&&Math.abs(e-fc)<26?"Wall":i>=$i&&e<fc&&(i>Kr-56&&Math.abs(e-Ye.shelf.z)<160||i<Kt+1030&&e<ht-323)?"Storage rack":i>=Kt+816&&i<=Kt+983&&e>ht+251&&e<ht+519?"Control desk":""}function qs(i,e,t){return i==="door"?i:!t&&(i==="pendant"||i==="maze")!==e<Mt?"door":i}function hc(i,e,t){let[n,r]=i==="door"&&t>=Mt?[Mt+117,Ye.door.z]:Cf[i],s=i==="hall"?new _($i,18,ht+41):i==="maze"?Ye.door:Ye[i];return{x:n,z:r,yaw:Math.atan2(s.x-n,r-s.z),pitch:Math.atan2(s.y-e,Math.hypot(s.x-n,s.z-r))}}function If(i,e,t,n){return i==="shelf"?t?["Returned","BB back in storage. Review your measurements in the QA log.","shelf"]:["1 of 5","Collect the ball-bearing (BB) phantom from bay BB 01.","shelf"]:i==="carried"?e?["5 of 5","Return the BB phantom to its marked shelf.","shelf"]:["2 of 5","Carrying BB. Use the couch pendant to place it at isocenter.","pendant"]:e?["4 of 5","Collect the BB at the pendant or repeat the measurement.","pendant"]:n?["3 of 5","Record the laser offset at the control console.","console"]:["3 of 5","Turn on the room lasers at the pendant.","pendant"]}var qn=i=>En(i,"bb");function Lf(i,e){return e==="place"&&qn(i)==="carried"&&(i.objects={}),e==="collect"&&qn(i)==="couch"?(Gs(i,"bb"),i.carried.bb=!0,!0):ma(i,"bb",e)}function Df(i){if(!i.laser||!i.objects.bb)return null;let{residual:e,distance:t,ball:n}=bi(i);return{title:"Room laser check",setup:"BB XYZ (mm) "+n.map(r=>r.toFixed(1)).join(" / "),metrics:{"\u0394X (mm)":e[0],"\u0394Y (mm)":e[1],"\u0394Z (mm)":e[2],"Distance (mm)":t}}}var Ff={A:{gain:1,reverse:.99,low:.975},B:{gain:.4,reverse:1.015,low:.94}},es=[["dark","Input off"],["positive","+200 V"],["negative","\u2212200 V"],["low","+100 V"]];function k0(i,e){return(i+273.15)/293.15*(101.325/e)}var va=class{readings={};constructor(e,t,n,r,s){if(!(e?.charge>0&&Number.isFinite(e.charge)&&Number.isInteger(e.mu)&&e.mu>0&&Number.isFinite(e.depth)&&Object.hasOwn(Ff,t)&&n>=bt.temperature.min&&n<=bt.temperature.max&&r>=bt.pressure.min&&r<=bt.pressure.max&&Number.isFinite(n)&&Number.isFinite(r)&&typeof s=="boolean"))throw new RangeError("Invalid bench setup");this.source={...e},this.model=t,this.temperature=n,this.pressure=r,this.k=k0(n,r),this.zero=s?.03:0}record(e){let{gain:t,reverse:n,low:r}=Ff[this.model],s={dark:0,positive:1,negative:-n,low:r};if(!Object.hasOwn(s,e))throw new RangeError("Unknown input");return this.readings[e]=this.zero+this.source.charge*t*s[e]/this.k}net(e){let t=this.readings[e],n=this.readings.dark;return t==null||n==null?null:(t-n)*this.k}get result(){let e=this.net("positive"),t=this.net("negative"),n=this.net("low");return e==null||t==null||n==null?null:{response:e/this.source.mu,reverse:100*(Math.abs(t)/e-1),loss:100*(1-n/e)}}csv(){let{depth:e,mu:t,charge:n}=this.source,r=["source_depth_cm,source_mu,source_nC,chamber,temperature_C,pressure_kPa,kTP,input,bias_V,raw_nC,dark_subtracted_air_corrected_nC"];for(let[s]of es)this.readings[s]!=null&&r.push([e,t,n,this.model,this.temperature,this.pressure,this.k,s,{dark:"",positive:200,negative:-200,low:100}[s],this.readings[s],this.net(s)??""].join(","));return r.join(`\r
`)+`\r
`}};var it=i=>document.getElementById(i),Ai=(i,e=4)=>i==null?"\u2014":i.toFixed(e),pc=i=>i.depth+" cm \xB7 "+i.mu+" MU \xB7 "+Ai(i.charge,3)+" nC";function Uf(i){return"Chamber "+i.model+" \xB7 "+i.temperature+" \xB0C \xB7 "+i.pressure+" kPa \xB7 kTP "+Ai(i.k,5)}function Bf(i){let{response:e,reverse:t,loss:n}=i.result;return"Positive response "+Ai(e,5)+" nC/MU \xB7 Reversed magnitude change "+Ai(t,2)+"% \xB7 Lower bias loss "+Ai(n,2)+"%"}function Nf({modal:i,water:e,shift:t,state:n,review:r}){let s=null;function o(){let a=e.logs.exposures,c=n().objects.water,l=c?.temperature!=null&&c.pressure!=null,u=t.records.get("meter"),d=(f,p)=>`<label>${p}
      <input type="number" required id="bench-${f}" min="${bt[f].min}" max="${bt[f].max}"
        step="any" value="${l?c[f]:bt[f].start}"></label>`;if(i("Dosimetry \xB7 Instrument bench",`
      <section class="study" id="meterBench">
        <small>Sam \xB7 Replay a saved charge</small>
        <p>Investigate the meter zero, polarity and bias. This offline comparison uses a copy of one reading. It never starts a beam or changes the water log.</p>
        ${a.length?`<details id="benchSetup" ${s?"":"open"}>
          <summary>${s?"Set up another run":"Choose a water reading"}</summary>
          <form id="loadMeter">
            <label>Source<select id="benchSource">${a.map((f,p)=>`<option value="${p}">#${p+1} \xB7 ${pc(f)}</option>`).reverse().join("")}</select></label>
            <label>Vented chamber<select id="benchModel"><option>A</option><option>B</option></select></label>
            <label>Electronics<select id="benchFault"><option value="offset">Offset example</option><option value="clean">Clean input</option></select></label>
            <p class="muted">Replay conditions \xB7 ${l?"Copied from the current tank instruments":"Editable example values"}</p>
            <div class="row">${d("temperature","\xB0C")}${d("pressure","kPa")}</div>
            <button type="submit" class="action" id="loadBench">${s?"Replace bench readings":"Load bench"}</button>
          </form></details>`:"<p>For a new run, save an Electrometer reading at the Department console or choose Expose &amp; log in Laboratory \u2192 Water scan.</p>"}
        ${s?`<div class="observations">
          <strong>${pc(s.source)}</strong><p>${Uf(s)}</p>
          <output id="meterScreen" aria-live="polite">Select an input and read</output>
          <div class="row"><select id="benchInput" aria-label="Bench input">${es.map(([f,p])=>`<option value="${f}">${p}</option>`).join("")}</select>
          <button class="action" id="benchRead">Read</button></div>
          <table><thead><tr><th>Input</th><th>Raw nC</th><th>Net \xD7 kTP</th></tr></thead>
          <tbody id="benchRows"></tbody></table>
          <p id="benchResult" aria-live="polite"></p>
        </div>
        <div class="row"><button class="border" id="benchCSV">Readings CSV</button>
          <button class="border" id="logBench">Save to shift</button></div>`:""}
        ${u?'<details><summary>Compare with saved shift entry</summary><p id="previousMeter"></p></details>':""}
        <details><summary>Ask Sam \xB7 What changes sign?</summary>
          <p>With input off, measure the electronics offset. Subtract it from each signed reading, then multiply by kTP. Compare the two magnitudes at opposite polarity. How much response is lost at lower positive bias?</p>
          <p>kTP = [(T + 273.15) / 293.15] \xD7 (101.325 / P), with T in \xB0C and P in kPa. Change pressure in a new run and compare raw and corrected results using the same source.</p>
        </details>
        <p class="muted">Fictional chamber gains, voltages, offset and bias response. These comparisons do not determine clinical correction factors or dose.</p>
        <button class="border" id="backWater">Water measurements</button>
      </section>`),it("backWater").onclick=r,u&&(it("previousMeter").textContent=u),s&&a.length){it("benchModel").value=s.model,it("benchFault").value=s.zero?"offset":"clean";let f=a.findLastIndex(p=>p.depth===s.source.depth&&p.mu===s.source.mu&&p.charge===s.source.charge);f>=0&&(it("benchSource").value=f)}if(a.length&&(it("loadMeter").onsubmit=f=>{f.preventDefault(),s=new va(a[+it("benchSource").value],it("benchModel").value,it("bench-temperature").valueAsNumber,it("bench-pressure").valueAsNumber,it("benchFault").value==="offset"),o(),it("benchInput").focus()}),!s)return;function h(){it("benchRows").innerHTML=es.map(([p,m])=>`<tr><td>${m}</td>
        <td>${Ai(s.readings[p])}</td><td>${Ai(s.net(p))}</td></tr>`).join("");let f=es.filter(([p])=>s.readings[p]==null);it("benchResult").textContent=s.result?Bf(s):"Still needed \xB7 "+f.map(([,p])=>p).join(" \xB7 "),it("logBench").disabled=!s.result,it("benchCSV").disabled=f.length===es.length,f.length&&(it("benchInput").value=f[0][0])}it("benchRead").onclick=()=>{let f=it("benchInput");it("meterScreen").textContent=f.selectedOptions[0].text+" \xB7 "+Ai(s.record(f.value))+" nC",h()},it("benchCSV").onclick=()=>e.exportBench(s.csv()),it("logBench").onclick=()=>{t.save("meter",[pc(s.source),Uf(s),"Input off "+Ai(s.readings.dark)+" nC",Bf(s)].join(`
`)),u&&(it("previousMeter").textContent=t.records.get("meter")),it("logBench").textContent="Saved to shift"},h()}return{open:o,reset(){s=null}}}var O0=[...Hs,"thermometer","barometer","detector"],$s=class{active=!1;points={};start(){this.active=!0,this.points={}}get ready(){return!!(this.points.peak&&this.points.deep&&this.points.pair)}get pdd(){let{peak:e,deep:t}=this.points;return e&&t?Xi([e,t])[1].pdd:null}setupHint(e){if(e.g%360||Kl(e))return["Field","Choose Restore water field in Planning to set the open 10 \xD7 10 cm field at 0\xB0.","planning"];let t=O0.filter(s=>En(e,s)==="shelf");if(t.length)return["Storage","Take "+t.map(s=>Jt[s].label).join(", ")+".","shelf"];let n=ga(e);if(n)return n;let r=e.objects.water;if(!r.detector?.connected)return["Reference","Attach the reference detector and plug it in.","pendant"];if(r.temperature==null||r.pressure==null)return["Conditions","Read the thermometer and barometer at the couch.","pendant"]}next(e){return this.ready?["Compare","Review the charge ratio and reference pair in Dosimetry.","dosimetry"]:this.setupHint(e)||["Water QA",this.points.peak?this.points.deep?"Reference pair \xB7 record at 5 cm. Try +5% output change.":"Electrometer \xB7 record a point at 5 cm.":"Electrometer \xB7 record a point at 2 cm.","console"]}observe(e,t,n){if(!this.active||this.ready||!n||!ot(e)||this.setupHint(e))return;let{temperature:r,pressure:s}=e.objects.water;t==="pair"&&n.depth===5&&Number.isFinite(n.corrected)&&(this.points.pair={...n,temperature:r,pressure:s}),t==="charge"&&[2,5].includes(n.depth)&&n.mu>0&&(this.points[n.depth===2?"peak":"deep"]={...n,temperature:r,pressure:s})}},ri=i=>document.getElementById(i),Cn=(i,e=1)=>i==null?"\u2014":i.toFixed(e);function mc(i){return"Moving "+Cn(i.raw)+" \xB7 Fixed "+Cn(i.reference)+" \xB7 Corrected "+Cn(i.corrected)+" a.u."}function z0(i,e){let t=i.getContext("2d");t.scale(2,2);let n=o=>40+o*13,r=o=>142-o*600;t.fillStyle="#091725",t.fillRect(0,0,450,172),t.font="11px Inter, sans-serif",t.fillStyle="#a9bccb",t.strokeStyle="#2e4556";for(let o=0;o<=6;o++){let a=n(o*5);t.fillText(o*5,a-4,158),t.beginPath(),t.moveTo(a,16),t.lineTo(a,142),t.stroke()}for(let o=0;o<=4;o++){let a=r(.05*o);t.fillText((.05*o).toFixed(2),6,a+3),t.beginPath(),t.moveTo(40,a),t.lineTo(430,a),t.stroke()}let s=[...e].sort((o,a)=>o.depth-a.depth);t.strokeStyle="#5addce",t.lineWidth=2,t.beginPath();for(let o of s)t.lineTo(n(o.depth),r(o.reading));t.stroke(),t.fillStyle="#fdc77c";for(let o of s)t.beginPath(),t.arc(n(o.depth),r(o.reading),3,0,Math.PI*2),t.fill()}function kf(i,e,t,n,r,s,o){let{peak:a,deep:c,pair:l}=i.points,{exposures:u,pairs:d}=n.logs,h=Xi(u),f=(p,m)=>'<div class="line">'+p+"<output>"+(m?Cn(m.charge,3)+" nC / "+m.mu+" MU":"Pending")+"</output></div>"+(m?"<small>"+Cn(m.temperature)+" \xB0C \xB7 "+Cn(m.pressure)+" kPa</small>":"");e("Dosimetry \xB7 Water measurements",`
    <section class="study">
      <small>Manual assignment \xB7 Compare two depths</small>
      <details><summary>Ask Sam \xB7 Lab physicist</summary>
        <p>Assemble the tank and chamber. Connect both detectors. Record temperature and pressure, take charge readings at 2 and 5 cm, then take a reference pair at 5 cm. Use the same open 10 \xD7 10 cm field. Why divide each charge by its MU before comparing depths?</p>
      </details>
      ${i.active||i.ready?`<div class="observations">
        ${f("2 cm",a)}${f("5 cm",c)}
        <p>${l?mc(l):"Reference pair at 5 cm pending"}</p>
        <strong>5 cm relative to 2 cm \xB7 ${Cn(i.pdd)}${i.pdd===null?"":"%"}</strong>
      </div>`:""}
      ${i.active?'<p id="waterNext">'+i.next(t)[1]+"</p>":"<p>Start with a manual kit or continue an existing setup. Only new Department samples with both instruments read and both detectors connected count toward this assignment.</p>"}
      <div class="row">${i.active&&!i.ready?'<button class="border" id="endWater">End assignment</button>':""}
        <button class="action" id="waterJob">${i.active?i.ready?"Finish review":"Resume in Department":i.ready?"Repeat in Department":"Start in Department"}</button>
      </div>
      <small>Shared session \xB7 Both modes</small>
      <button class="border" id="openMeterBench">Instrument bench \xB7 Bias and polarity</button>
      ${h.length?'<p>Chamber response (nC/MU) by depth (cm)</p><canvas id="responsePlot" width="900" height="344" aria-label="Charge per MU against water depth"></canvas>':"<p>No charge samples yet.</p>"}
      ${d.length?"<p>Last saved pair \xB7 "+Cn(d.at(-1).depth)+" cm<br>"+mc(d.at(-1))+"</p>":""}
      <div class="row">
        <button class="border" id="labCharge" ${h.length?"":"disabled"}>Charge CSV \xB7 ${h.length}</button>
        <button class="border" id="labPairs" ${d.length?"":"disabled"}>Pair log \xB7 ${d.length}</button>
      </div>
      <p class="muted">PDD = 100 \xD7 (Q\u2085 / MU\u2085) \xF7 (Q\u2082 / MU\u2082). The ideal model leaves response unchanged by temperature and pressure. Repeat with different conditions to compare. Assignment snapshots stay separate from the editable logs.</p>
    </section>`),h.length&&z0(ri("responsePlot"),h),ri("openMeterBench").onclick=s,ri("labCharge").onclick=()=>n.exportCharge(),ri("labPairs").onclick=()=>n.review("pair"),ri("endWater")&&(ri("endWater").onclick=()=>{i.active=!1,i.points={},ri("dialog").close()}),ri("waterJob").onclick=()=>{if(i.active&&i.ready){let p=m=>m.depth+" cm \xB7 "+Cn(m.charge,3)+" nC / "+m.mu+" MU \xB7 "+Cn(m.temperature)+" \xB0C \xB7 "+Cn(m.pressure)+" kPa";r.save("dosimetry",[p(a),p(c),"5 / 2 cm \xB7 "+Cn(i.pdd)+"% \xB7 "+mc(l)].join(`
`)),i.active=!1,ri("dialog").close();return}i.active||i.start(),ri("dialog").close(),o()}}var ya=()=>({x:3,z:0,rx:4,ry:4,rz:4,y:0,angle:0});function gc({x:i,z:e,rx:t,ry:n,rz:r,y:s,angle:o}){let a=Math.sqrt(Math.max(0,1-(s/n)**2)),c=Math.cos(o*te),l=Math.sin(o*te),u=t*a,d=r*a;return{x:i,z:e,w:u,h:d,angle:o,area:Math.PI*u*d,inside(h,f){let p=h-i,m=f-e;return a>0&&((p*c+m*l)/u)**2+((m*c-p*l)/d)**2<=1}}}function Of(i,e,t,n){let r=i.getContext("2d");r.setTransform(2,0,0,2,300,194),r.fillStyle="#0b1723",r.fillRect(-150,-97,300,194);let s=Math.cos(n*te),o=Math.sin(n*te),a=1,c=[];function l(p,m,g=!1){let x=p.map(({x:v,y:b,z:y})=>[4*(v*s+y*o),-3.4*b+2*(y*s-v*o)]);for(let[v,b]of x)a=Math.max(a,Math.abs(v)/140,Math.abs(b)/90);c.push({coordinates:x,color:m,closed:g})}function u({coordinates:p,color:m,closed:g}){r.strokeStyle=m,r.beginPath();for(let[x,v]of p)r.lineTo(x/a,v/a);g&&r.closePath(),r.stroke()}let d=p=>[[-15,-15],[15,-15],[15,15],[-15,15]].map(([m,g])=>new _(m,g,-p));function h(p,m,g){l(p,g,!0),l(m,g,!0);for(let x=0;x<4;x++)l([p[x],m[x]],g)}h(d(-15),d(15),"#415468"),l(d(t.y),"#e9f3ff",!0),e.forEach((p,m)=>{let g=Rt(p),x=v=>[[p.x1,p.y1],[p.x2,p.y1],[p.x2,p.y2],[p.x1,p.y2]].map(([b,y])=>{let S=(je-v)/je;return new _(b*S,v,-y*S).applyMatrix4(g)});h(x(11),x(-11),m?"#78afff":"#41d7bb")});function f(p,m){let g=gc({...t,y:p});if(!g.w)return;let x=Math.cos(t.angle*te),v=Math.sin(t.angle*te),b=Array.from({length:48},(y,S)=>{let A=Math.PI*S/24,I=g.w*Math.cos(A),C=g.h*Math.sin(A);return new _(t.x+I*x-C*v,t.z+I*v+C*x,-p)});l(b,m,!0)}for(let p of[-.9,-.6,0,.6,.9])f(t.ry*p,"#d6ac5980");f(t.y,"#ffd77d"),c.forEach(u)}function Ys({g:i,c:e,x1:t,x2:n,y1:r,y2:s,leaves:o}){return{g:i,c:e,x1:t,x2:n,y1:r,y2:s,leaves:o.map(a=>a.slice())}}function xc(){let i=Ys(Gi()),e={...Ys(i),g:90,x1:-3,x2:3};return{slots:[i,e],selected:0,insert:ya(),leaf:31,azimuth:30}}function V0(i){let e=Rt(i).invert().elements;return(t,n,r=0)=>{let s=je-(e[1]*t+e[5]*n-e[9]*r);if(s<=0)return!1;let o=(e[0]*t+e[4]*n-e[8]*r)*je/s,a=-(e[2]*t+e[6]*n-e[10]*r)*je/s;if(o<i.x1||o>=i.x2||a<i.y1||a>=i.y2)return!1;let c=Math.floor(a<-10?a+20:a<10?30+2*a:a+40),l=i.leaves[c];return!!l&&o>=l[0]&&o<l[1]}}function H0(i,e=ya()){let t=gc(e),[n,r]=i.map(V0),s=new Uint8Array(300*300),o=[0,0,0,0];for(let d=0;d<300;d++){let h=(149.5-d)/10;for(let f=0;f<300;f++){let p=(f-149.5)/10,m=+n(p,h,e.y)+2*r(p,h,e.y);s[d*300+f]=m,t.inside(p,h)&&o[m]++}}let a=o.reduce((d,h)=>d+h,0);if(!a)return{grid:s,section:t,a:null,b:null,both:null};let[c,l,u]=o.slice(1).map(d=>100*d/a);return{grid:s,section:t,a:c+u,b:l+u,both:u}}var G0=[[21,37,53],[26,135,130],[61,109,183],[165,220,222]];function W0(i,e){let t=i.getContext("2d"),n=t.createImageData(300,300);for(let l=0;l<e.grid.length;l++){let u=G0[e.grid[l]];for(let d=0;d<3;d++)n.data[l*4+d]=u[d];n.data[l*4+3]=255}t.putImageData(n,0,0),t.fillStyle="#ffffff45";for(let l=0;l<300;l+=50)t.fillRect(l,0,1,300),t.fillRect(0,l,300,1);t.beginPath();let{x:r,z:s,w:o,h:a,angle:c}=e.section;o&&t.ellipse(150+r*10,150-s*10,o*10,a*10,-c*Math.PI/180,0,Math.PI*2),t.strokeStyle="#ffd682",t.lineWidth=2,t.stroke(),t.fillStyle="white",t.fillRect(141,149,18,2),t.fillRect(149,141,2,18),t.fillText("+X",280,143),t.fillText("+Z",156,15),t.fillText("5 cm",12,292)}function zf(i,e,t,n,r){let s=f=>document.getElementById(f),o=()=>i.slots[i.selected];e("Planning room \xB7 Light fields",`
    <section class="study" id="fieldsView">
      <details><summary>Ask Eli \xB7 Dosimetrist</summary><p>Compare two light fields through a 30 cm phantom. The gold insert starts as a sphere of radius 4 cm, centered 3 cm to the right of isocenter. How does changing one jaw affect the shared region?</p></details>
      <div class="geometryStudy">
        <div>
          <canvas id="fieldSection" width="300" height="300" aria-label="XZ slice. Gold insert, 5 cm grid."></canvas>
          <p>Insert area in each field</p>
          <div class="fieldKey" id="fieldKey" role="status"></div>
          <label class="line">Slice Y (cm)<input id="fieldPlane" type="range" min="-10" max="10" step=".1"><output id="planeValue"></output></label>
          <output id="insertArea"></output>
        </div>
        <div>
          <div class="row"><button class="border" id="fieldA">A</button><button class="border" id="fieldB">B</button></div>
          ${["g","c","x1","x2","y1","y2"].map((f,p)=>`<label class="line">${p===0?"Gantry \xB0":p===1?"Collimator \xB0":f.toUpperCase()+" cm"} <input type="number" data-edge="${f}" min="${p<2?0:-20}" max="${p<2?360:20}" step="0.1" required></label>`).join("")}
          <label class="line">Leaf pair<input id="leafIndex" type="number" min="1" max="60" required></label>
          <span id="leafRange"></span>
          ${["Left","Right"].map((f,p)=>`<label class="line">${f} tip (cm)<input type="number" data-tip="${p}" min="-20" max="20" step=".1" required></label>`).join("")}
          <button class="border" id="resetLeaves">Retract leaves</button>
        </div>
      </div>
      <details id="shapeControls">
        <summary>3D geometry \xB7 Shape and move the insert</summary>
        <div class="geometryStudy">
          <div><canvas id="fieldVolume" width="600" height="388" aria-label="Oblique view of jaw boundaries and slice"></canvas>
          <label class="line">View \xB0<input type="range" id="volumeAngle" min="-180" max="180"><output id="angleLabel"></output></label>
          <p>White marks the section. Teal and blue outline the divergent jaws of A and B. Leaf clipping is shown in the section above.</p></div>
          <div>${[["x","X center",-6,6],["z","Z center",-6,6],["rx","X radius",1,8],["ry","Y radius",1,8],["rz","Z radius",1,8],["angle","Rotation",0,180]].map(([f,p,m,g])=>`<label class="line">${p} ${f==="angle"?"\xB0":"cm"}<input type="number" data-insert="${f}" min="${m}" max="${g}" step="0.1" required></label>`).join("")}
          <button class="border" id="resetInsert">Reset insert</button></div>
        </div>
      </details>
      <button id="logField" class="border">Save comparison to shift</button>
      <p id="fieldNote" class="result" role="status"></p>
      <div class="row"><button class="border" id="captureField">Read vault field</button><button class="action" id="applyField">Use in vault</button></div>
      <p>Use in vault replaces the gantry, collimator, jaws and leaves with the selected field and turns on the light. The simulated beam stays off.</p>
      <button class="border" id="restoreWaterField">Restore water field</button>
      <p>Return the vault to 0\xB0 gantry and collimator with open 10 \xD7 10 cm jaws and retracted leaves. Keep both study fields.</p>
      <small>Geometric projection \xB7 No dose or optimization</small>
    </section>`);let a=s("fieldsView"),c=a.querySelectorAll("[data-edge]"),l=a.querySelectorAll("[data-tip]"),u=a.querySelectorAll("[data-insert]");function d(){s("volumeAngle").value=i.azimuth,s("angleLabel").textContent=i.azimuth,Of(s("fieldVolume"),i.slots,i.insert,i.azimuth)}s("volumeAngle").oninput=f=>{i.azimuth=f.target.valueAsNumber,d()};function h(f=""){for(let v of c)v.value=o()[v.dataset.edge];let p=i.insert,m=o().leaves[i.leaf-1];s("leafIndex").value=i.leaf,s("leafRange").textContent="Leaf Y "+At[i.leaf-1].join(" to ")+" cm";for(let v of l)v.value=m[v.dataset.tip];for(let v of u)v.value=p[v.dataset.insert];s("fieldPlane").value=p.y,s("planeValue").textContent=p.y.toFixed(1);let g=H0(i.slots,p);d(),s("insertArea").textContent=g.section.area?"Section area "+g.section.area.toFixed(2)+" cm\xB2":"No insert area on this slice",s("logField").disabled=g.both==null,s("logField").textContent="Save comparison to shift",s("logField").onclick=()=>{let v=["A","B","Both"].map(y=>y+" "+g[y.toLowerCase()].toFixed(1)+"%"),b="Center X/Z "+p.x+"/"+p.z+" cm \xB7 Radii "+[p.rx,p.ry,p.rz].join("/")+" cm \xB7 "+p.angle+"\xB0";r.save("planning","Slice Y "+p.y+" cm \xB7 Section "+g.section.area.toFixed(2)+" cm\xB2 \xB7 "+v.join(" \xB7 ")+`
`+b),s("logField").textContent="Saved to shift"},W0(s("fieldSection"),g),s("fieldKey").innerHTML=["a","b","both"].map((v,b)=>"<span>"+["A","B","Both"][b]+" "+(g[v]==null?"\u2014":g[v].toFixed(1)+"%")+"</span>").join(""),s("fieldA").setAttribute("aria-pressed",i.selected===0),s("fieldB").setAttribute("aria-pressed",i.selected===1);let x=o().leaves.some(([v,b])=>v!==-20||b!==20);s("resetLeaves").disabled=!x,s("fieldNote").textContent=f||(x?"Leaf shaping active in this field.":"All leaf pairs retracted.")}s("fieldPlane").oninput=f=>{i.insert.y=f.target.valueAsNumber,h()},s("resetInsert").onclick=()=>{i.insert=ya(),h()};for(let f of[...l,...u,s("leafIndex")])f.onchange=()=>{if(!f.validity.valid)return h("Check the input range.");let p=f.valueAsNumber;if(f.id==="leafIndex")i.leaf=p;else if(f.dataset.insert)i.insert[f.dataset.insert]=p;else{let m=o().leaves[i.leaf-1].slice();if(m[f.dataset.tip]=p,m[0]>m[1])return h("The left tip cannot cross the right tip.");o().leaves[i.leaf-1]=m}h()};for(let f of c)f.onchange=()=>{let p={...o(),[f.dataset.edge]:f.valueAsNumber};if(!f.validity.valid||p.x1>p.x2||p.y1>p.y2)return h("Check the range and keep each lower jaw \u2264 its upper jaw.");i.slots[i.selected]=p,h()};s("fieldA").onclick=()=>{i.selected=0,h()},s("fieldB").onclick=()=>{i.selected=1,h()},s("resetLeaves").onclick=()=>{o().leaves=At.map(()=>[-20,20]),h()},s("captureField").onclick=()=>{i.slots[i.selected]=Ys(t()),h("Vault field copied.")},s("restoreWaterField").onclick=()=>{Object.assign(t(),Ys(Gi())),n(),h("Vault set for water measurements. Fields A and B are unchanged.")},s("applyField").onclick=()=>{Object.assign(t(),Ys(o()),{light:!0}),n(),h("Light field "+(i.selected?"B":"A")+" set in the vault. Inspect it in Laboratory \u2192 Field.")},h()}var js=()=>({x:12,y:-8,z:6,slice:0});function vc({x:i,y:e,z:t,slice:n}){let r=n-e,s=Math.sqrt(Math.max(0,12**2-r**2));return{x:i,z:t,inside:Math.abs(r)<=60,radius:s,diameter:2*s}}function Vf(i,{box:e,cyl:t,mesh:n,group:r,batchMarks:s}){let o=r(i),a=r(o);for(let[l,u,d,h]of[[73,30,15133677,0],[73,29,6462634,-16],[48,4,1477268,14],[48,2,6614498,19]])n(a,"torus",[l,u,12,64],d,0,0,h);e(a,4290950,0,-94,-4,161,44,71),e(a,14478064,0,-109,76,70,14,165),e(a,5469826,0,-63,87,38,79,86);for(let l of[-1,1]){e(a,1322555,l*76,0,30,23,36,5),e(a,6938833,l*76,8,33,17,7,1);for(let u=0;u<3;u++)t(a,11324640,l*76+6*(u-1),-7,33,2,2,"z")}s(a,0);let c=r(o);c.name="simulation-table",e(c,16185336,0,-15,55,54,8,186,3),e(c,4546938,0,-11,55,52,1,182),t(c,13146455,0,-10,0,4,1),t(c,16243867,0,0,0,10,12,"z"),t(c,2442587,0,0,6,1.2,.4,"z");for(let l of["x","y"])e(c,7553817,0,0,6.3,l==="x"?19:.32,l==="y"?19:.32,.1),e(o,1372589,0,0,10,l==="x"?39:.18,l==="y"?39:.18,.12,0,"lit");return o.rotation.y=-Math.PI/2,o.position.set(478,-13,0),({x:l,y:u,z:d}=js())=>{c.position.set(l/10,d/10,-u/10),c.updateMatrixWorld(!0)}}function X0(i,e){let{inside:t,radius:n,x:r,z:s}=vc(e),o=i.getContext("2d");o.setTransform(3,0,0,3,414,342),o.fillStyle="#07131e",o.fillRect(-138,-114,276,228);function a(c,l,u,d){o.fillStyle=d,o.beginPath(),o.arc(c,-l,u,0,2*Math.PI),o.fill()}if(t){a(r,s,100,"#dedfd8"),a(r,s,97,"#9fabb8");for(let c of[-1,1])a(r+c*68,s,8,"#53697c"),a(r,s+c*68,8,"#d8e6e8");n&&a(r,s,n,"#ffe88b")}o.fillStyle="#92afc333";for(let c=-100;c<=100;c+=10)o.fillRect(c,-110,.32,220),o.fillRect(-130,c,260,.32);o.fillStyle="#0afac4",o.fillRect(-130,-.32,260,.64),o.fillRect(-.32,-110,.64,220),o.fillStyle="#fff",o.font="6px Inter, sans-serif",o.fillText("+Z",4,-101),o.fillText("+X",121,-4),o.fillRect(-127,95,20,1),o.fillText("20 mm",-127,104),t||o.fillText("Outside phantom",-125,-99)}function Hf(i,e,t,n){let r=c=>document.getElementById(c);e("Simulation \xB7 Phantom alignment",`
    <div class="study" id="simulationView">
      <details><summary>Lea \xB7 Simulation technologist</summary>
        <p>Move the gold marker to the green cross. Sweep Y slices until the sphere looks widest. Its center is at that slice. Then move the phantom to center it on all three axes.</p>
      </details>
      <p>\xD8 200 mm cylinder \xB7 \xD8 24 mm central sphere \xB7 10 mm grid</p>
      <canvas width="828" height="684" id="sectionView" aria-label="Geometric XZ section"></canvas>
      <p class="result" id="sectionResult" role="status"></p>
      <label>Slice Y (mm) <input type="range" min="-90" max="90" step="1" id="sliceY"><output id="sliceLabel"></output></label>
      ${["x","y","z"].map(c=>`<label class="line">Phantom ${c.toUpperCase()} (mm)<input type="number" data-axis="${c}" min="-25" max="25" step="1" required></label>`).join("")}
      <div class="row"><button class="border" id="offsetCase">Offset example</button><button class="action" id="centerSection">Center all</button></div>
      <button id="logSection" class="border">Save section to shift</button>
      <small>Geometric section \xB7 No X-rays or HU</small>
    </div>`);let s=r("simulationView").querySelectorAll("[data-axis]");function o(){r("logSection").textContent="Save section to shift",X0(r("sectionView"),i);let{inside:c,radius:l,diameter:u}=vc(i);r("sectionResult").textContent=c?"Center X "+i.x+" \xB7 Z "+i.z+" mm \xB7 "+(l?"Sphere \xD8 "+u.toFixed(1)+" mm":"No sphere in slice"):"Outside cylinder \xB7 move the slice toward the center.",r("sliceLabel").textContent=r("sliceY").value=i.slice;for(let d of s)d.value=i[d.dataset.axis]}function a(c){Object.assign(i,c),o(),t()}for(let c of s)c.onchange=()=>{c.validity.valid?a({[c.dataset.axis]:c.valueAsNumber}):o()};r("sliceY").oninput=c=>{i.slice=+c.target.value,o()},r("logSection").onclick=()=>{let c=vc(i);n.save("simulation","XYZ "+[i.x,i.y,i.z].join(" / ")+" mm \xB7 Slice Y "+i.slice+" mm \xB7 "+(c.radius?"Sphere \xD8 "+c.diameter.toFixed(1)+" mm":c.inside?"No sphere in slice":"Outside cylinder")),r("logSection").textContent="Saved to shift"},r("offsetCase").onclick=()=>a(js()),r("centerSection").onclick=()=>a({x:0,y:0,z:0,slice:0}),o(),t()}var yc=class{constructor(e){this.example=e,this.note="",this.before=this.after=null,this.centered=!1,this.done=!1}place(e){return this.done||this.after||qn(e)!=="carried"?!1:(gr(e,this.example),e.objects.bb.morningCheck=!0,this.before=null,this.centered=!1,!0)}recenter(e){return!e.objects.bb?.morningCheck||!this.before||this.done?!1:(Xn(e,"bb"),this.centered=!0,!0)}observe(e){if(this.done||!e.objects.bb?.morningCheck||!e.laser)return;let t=bi(e);this.centered?this.after=t:this.before=t}next(e){let t=qn(e);return this.after?t==="shelf"?["Handoff","Compare both readings on the work board and leave a handoff note.","office"]:t==="couch"?["Pack up","Collect the BB at the pendant.","pendant"]:["Return","Return the BB to bay 01 in Storage.","shelf"]:t==="shelf"?["Morning QA","Open Storage and take the BB from bay 01.","shelf"]:t==="carried"?["Setup","Place the BB at the pendant to load the reported setup.","pendant"]:e.objects.bb.morningCheck?this.before&&!this.centered?["Recenter","Use BB to iso at the pendant. Leave the lasers fixed.","pendant"]:e.laser?[this.before?"Repeat":"Observe","Record the signed offset at the laser console.","console"]:["Lasers","Switch the lasers on at the pendant.","pendant"]:["Setup","Collect the BB and place it again to load this exercise.","pendant"]}finish(e){return!this.after||qn(e)!=="shelf"||this.done?!1:(this.done=!0,!0)}},si=i=>document.getElementById(i),_c=i=>i?i.residual.map(e=>(e>0?"+":"")+e.toFixed(1)).join(" / "):"\u2014";function bc(i){return'<div class="observations"><strong>Laser \u2212 BB \xB7 XYZ (mm)</strong>'+["before","after"].map(e=>'<div class="line">'+(e==="before"?"As found":"After BB to iso")+"<output>"+_c(i[e])+"</output></div>").join("")+"</div>"}function Gf({modal:i,state:e,choose:t,blocked:n,waterLab:r,shift:s}){let o,a;function c(){let l=o??a,u=o?.after&&qn(e())==="shelf",d=l?.done?l.example==="couch"?"couch displacement":"laser displacement":"",h=!n()&&qn(e())==="shelf";if(i("Physics office \xB7 Work board",`
      <section class="study">
        <small>Morning QA \xB7 Optical check</small>
        <h3>Why does the laser cross miss the ball?</h3>
        <p><b>Mira \xB7 Therapist</b> I saw a 5 mm gap. I returned the phantom to storage. Can you reproduce it and check what moves?</p>
        <details><summary>Ask Jo \xB7 Supervising physicist</summary>
          <p>The centered baseline is 0 / 0 / 0 mm. Record the signed difference, center the ball at the mechanical reference, then repeat. Which component stayed displaced?</p>
        </details>
        ${l?bc(l):""}
        ${o?"<p>"+o.next(e())[1]+"</p>":""}
        ${l?'<label for="handoff">Handoff note \xB7 local to this session</label><textarea id="handoff" maxlength="800" rows="3" placeholder="What changed after recentering?"></textarea>':""}
        ${d?'<p class="result">Handoff saved \xB7 Jo received both observations. The example used a '+d+".</p>":""}
        ${o?'<div class="row"><button id="resumeJob" class="border">Resume</button><button id="handOff" class="action" '+(u?"":"disabled")+'>Hand off</button></div><button id="endJob">End exercise</button>':"<p>Take the BB from Storage. Confirming placement at the pendant will replace the couch setup and laser offsets with the exercise. Keep existing logs.</p>"+(h?'<button id="startJob" class="action">'+(a?"Try the other setup":"Start investigation")+"</button>":"<p>Finish any temporary QA or scan and return the BB to Storage to begin.</p>")}
        <button class="border" id="openWaterLab">Dosimetry \xB7 Water assignment</button>
        <p class="muted">Beam off \xB7 Scripted exchanges \xB7 No scoring. Ending keeps your current equipment settings.</p>
      </section>`),si("openWaterLab").onclick=r,l){let f=si("handoff");f.value=l.note,f.readOnly=l.done,f.oninput=()=>{l.note=f.value}}si("startJob")&&(si("startJob").onclick=()=>{o=new yc(a?.example==="couch"?"laser":"couch"),si("dialog").close(),t()}),o&&(si("resumeJob").onclick=()=>{si("dialog").close(),t()},si("endJob").onclick=()=>{o=null,si("dialog").close()},si("handOff").onclick=()=>{o.finish(e())&&(s.save("office","Laser \u2212 BB (mm) \xB7 "+_c(o.before)+" \u2192 "+_c(o.after)+`
`+o.note),a=o,o=null,c())})}return{open:c,get job(){return o},reset(){o=a=null}}}var q0=Object.keys(Jt),_a={take:"Take",return:"Return",place:"Place",mount:"Mount",collect:"Collect",align:"Align",connect:"Connect",disconnect:"Disconnect",fill:"Fill",drain:"Drain",read:"Read",prepare:"Drain for assembly",attach:"Attach",detach:"Detach",plug:"Plug in",unplug:"Unplug"},bn=i=>document.getElementById(i),$0=(i,e)=>e.objects[i]?Gt(e,i):Wn(e);function Wf(i,e,t,n){let r=i==="rack",s=t<=740,o=s?0:366,a=s?n*.5:0,c=r?238:116,l=Math.max((r?296:100)/(t-o),(r?195:94)/(n-a)),u=r?Math.PI/2:.38,d=r?0:-.38,h=r?new _(Kr-28,16,ht-90):new _(0,e.objects.water?17:5,0).applyMatrix4($0(e.objects.water?"water":e.active,e)),f=new _(o*l/2,-a*l/2,c).applyEuler(new Oi(d,-u,0,"YXZ")).add(h);return{x:f.x,y:f.y,z:f.z,yaw:u,pitch:d,fov:2*Math.atan(n*l/(2*c))*180/Math.PI,department:!0}}function Y0(i,e){let{water:t,chamber:n}=i.objects,r=En(i,e);return e==="thermometer"&&t?.temperature!=null?t.temperature.toFixed(1)+" \xB0C":e==="barometer"&&t?.pressure!=null?t.pressure.toFixed(1)+" kPa":r!=="couch"?r==="shelf"?"In storage":"On cart":e==="water"?$e(i).toFixed(1)+" cm water":e==="chamber"&&n.mounted?"On rail":e==="detector"?t.detector.connected?"Connected":"On rim":e==="cable"?"Connected":"On couch"}function Mc(i){let e=i.objects.water;return[e?.temperature!=null&&e.temperature.toFixed(1)+" \xB0C",e?.pressure!=null&&e.pressure.toFixed(1)+" kPa"].filter(Boolean).join(" \xB7 ")}function Xf(i,e){let t=bn("kitPanel"),n=bn("kitList"),r=bn("kitPins"),s=new Map,o="",a=(f,p)=>'<button data-item="'+f+'" data-move="'+p+'" aria-label="'+_a[p]+" "+Jt[f].label+'">'+_a[p]+"</button>";function c(f){let p=f.target.closest("[data-move]");p&&i(p.dataset.item,p.dataset.move)}n.onclick=r.onclick=c;for(let f of["X","Y"]){let p=bn("screw"+f);p.min=-Hi,p.max=Hi,p.onchange=()=>{p.validity.valid&&Number.isFinite(p.valueAsNumber)?e("rise"+f,p.valueAsNumber):p.value=p.defaultValue}}let l=t.querySelectorAll("[data-condition]");for(let f of l){let p=f.dataset.condition;f.min=bt[p].min,f.max=bt[p].max,f.onchange=()=>{f.validity.valid&&f.value!==f.defaultValue?e(p,f.valueAsNumber):f.value=f.defaultValue}}let u=bn("railSlot");for(let[f,p]of xr.entries())u.add(new Option("Slot "+(f+1)+" \xB7 Y \u2212"+p+" cm",p));u.onchange=()=>e("index",Number(u.value)),bn("kitTilt").onclick=()=>{e("riseX",2.4),e("riseY",-1.8)};function d(f,p,m,g){let x=document.createElement("button");x.dataset.item=f,x.dataset.move=p,x.textContent=m,x.tabIndex=-1,x.title=_a[p]+" "+Jt[f].label,r.append(x),s.set(x,g)}function h(f,p,m){let g=p==="rack";bn("kitTitle").textContent=g?"02 \xB7 Equipment storage":"01 \xB7 Couch setup",bn("kitHint").textContent=m,bn("kitCount").textContent=Object.keys(f.carried).length+" on cart";let x=[];r.replaceChildren(),s.clear();for(let S of q0){let{label:A,code:I,y:C,z:D}=Jt[S],k=En(f,S);if(!g&&k==="shelf")continue;let O=g?[Ws(f,S)].filter(Boolean):Xs(f,S);g&&O.length&&d(S,O[0],(k==="shelf"?"+ ":"\u21A9 ")+A,new _(Kr-31,C+19,ht+D)),!g&&S==="cable"&&O.length&&d(S,O[0],_a[O[0]]+" cable",new _(18,35,22).applyMatrix4(Gt(f,"water"))),x.push('<div class="kitRow '+k+'"><span class="bayCode">'+I+"</span><div>"+A+"<small>"+(g&&k==="shelf"?Hs.includes(S)?"Water kit":"In storage":Y0(f,S))+'</small></div><div class="kitActions">'+O.map(X=>a(S,X)).join("")+"</div></div>")}let v=document.activeElement,b=x.join("")||"<p>Collect equipment in Storage.</p>";o!==b&&(o=b,n.innerHTML=b,v.dataset.item&&n.querySelector('[data-item="'+v.dataset.item+'"]')?.focus({preventScroll:!0}));let y=f.objects.water;if(bn("kitLevel").hidden=g||!ot(f),!bn("kitLevel").hidden){for(let I of l){let C=I.dataset.condition;I.value=I.defaultValue=(y.ambient?.[C]??bt[C].start).toFixed(1)}u.value=y.y===0||xr.includes(-y.y)?String(-y.y):"free";for(let I of["X","Y"]){let C=bn("screw"+I);C.defaultValue=y["rise"+I].toFixed(1),document.activeElement!==C&&(C.value=C.defaultValue)}let S=ze(f),A=I=>I==null?"\u2014":I.toFixed(1)+" cm";bn("kitDepth").textContent="SSD "+A(S?.ssd)+" \xB7 Depth "+A(S?.depth)}}return{panel:t,sync:h,show(f){t.hidden=r.hidden=!f,document.body.classList.toggle("usingKit",f)},draw(f){for(let[p,m]of s){let g=m.clone().project(f);p.hidden=Math.abs(g.z)>1||Math.abs(g.x)>1||Math.abs(g.y)>1,p.style.left=(1+g.x)*50+"%",p.style.top=(1-g.y)*50+"%"}}}}function j0({pose:i,operating:e,open:t,hidden:n,error:r}){let s=i?.department&&Qr(i.x,i.z)==="control"&&Math.hypot(i.x-Ye.console.x,i.z-Ye.console.z)<=185;return!e||!s?"Use the delivery console outside the vault.":n?"Return to the active console.":t?"Close the vault door before starting.":r||""}var ba=class{timer=null;message="";constructor(e,t,n){this.check=e,this.acquire=t,this.refresh=n}get on(){return this.timer!==null}start(){if(this.on||this.check())return;this.message="";let e=setTimeout(()=>{if(this.timer===e){if(this.check())return this.stop();this.timer=null,this.message=this.acquire()||"Setup changed. No reading saved.",this.refresh()}},2500);this.timer=e,this.refresh()}stop(){this.on&&(clearTimeout(this.timer),this.timer=null,this.message="Interrupted. No reading saved. Start again when ready.",this.refresh())}},Zs=class{staffInside=!1;cameraFault=!1;camerasReady=!1;checked=!1;enabled=!1;stops=new Set;resetRequired=!1;revoke(){this.checked=this.enabled=!1}setCameras(e){this.camerasReady=e,e||this.revoke()}changeOccupancy(e){return e?(this.staffInside=!this.staffInside,this.setCameras(!1),!0):!1}toggleCameraFault(){this.cameraFault=!this.cameraFault,this.setCameras(!1)}emergencyStop(e){this.stops.add(e),this.resetRequired=!0,this.revoke()}release(e){this.stops.delete(e)}resetStop(){return!this.resetRequired||this.stops.size?!1:(this.resetRequired=!1,this.revoke(),!0)}roomBlock(e){if(this.stops.size)return"Release the stop at the "+[...this.stops].join(" and ")+" first.";if(this.resetRequired)return"Reset the emergency stop at the console.";if(this.staffInside)return e.open?"Ask staff to exit over the intercom.":"Staff inside. Open the door and request exit.";if(this.cameraFault)return"Restore camera B and check both views.";let t=j0({...e,error:""});return t||(this.camerasReady?"":"Waiting for both vault cameras.")}confirm(e){this.checked=!this.roomBlock(e),this.enabled=!1}enableBlock(e){return this.roomBlock(e)||!this.checked&&"Inspect both views and confirm the room is clear."||e.error||""}enable(e){this.enabled=!this.enableBlock(e)}startBlock(e){return this.enableBlock(e)||!this.enabled&&"Enable the beam for one sample."||""}};var Te=i=>document.getElementById(i);function qf({station:i,operating:e,pose:t,equipmentError:n,acquire:r,refresh:s,audio:o}){let a=new Zs,c=!1,l=()=>a.startBlock(x()),u=new ba(l,r,()=>{u.on||(a.enabled=!1),s()}),d=[Te("cameraA"),Te("cameraB")],h=document.querySelectorAll("[data-emergency]"),f=Te("door"),p=()=>i()==="console",m=()=>["bench","pendant"].includes(i()),g=()=>document.hidden||Te("dialog").open||!document.hasFocus(),x=()=>({pose:t(),operating:e(),open:f.checked,hidden:g()||!Te("studio").hidden,error:n()});function v(){u.on?u.stop():s()}function b(){let C=a.camerasReady||a.checked||u.on;a.setCameras(!1),C&&v()}function y(){e()&&s()}window.addEventListener("blur",b),window.addEventListener("focus",y),window.addEventListener("pagehide",b),window.addEventListener("pageshow",y),document.addEventListener("visibilitychange",()=>document.hidden?b():y()),f.addEventListener("change",b,!0),Te("tools").addEventListener("click",b),Te("confirmClear").onclick=()=>{u.on||(a.confirm(x()),s())},Te("enableBeam").onclick=()=>{u.on||(a.enabled?a.enabled=!1:a.enable(x()),s())},Te("startBeam").onclick=()=>u.start(),Te("stopBeam").onclick=()=>u.stop(),Te("cameraFault").onclick=()=>{e()&&(c?c=!1:a.toggleCameraFault(),v())};function S(C,D){Te("request").textContent="Control \xB7 "+C,Te("reply").textContent=D,o.intercom()}Te("intercomCheck").onclick=()=>S("Radio check.",a.staffInside?"Staff \xB7 I\u2019m in the vault.":"Vault station \xB7 Signal received."),Te("staffCall").onclick=()=>{!e()||!a.changeOccupancy(f.checked)||(a.staffInside?S("Please enter the vault.","Staff \xB7 Inside, by the couch."):S("Please exit the vault.","Staff \xB7 Back in the corridor."),v())};function A(C){a.stops.has(C)||o.emergency(C),a.emergencyStop(C),v()}for(let C of h){let D=C.dataset.emergency;C.onclick=()=>{if(!(D==="console"?!p():!m())){if(!a.stops.has(D))return A(D);a.release(D),s()}}}document.addEventListener("keydown",C=>{C.key!=="F8"||C.repeat||C.ctrlKey||C.altKey||C.metaKey||Te("dialog").open||!p()&&!m()||(C.preventDefault(),A(p()?"console":"vault"))}),Te("resetStop").onclick=()=>{p()&&a.resetRequired&&a.resetStop()&&s()};function I(){let C=e();if(!i()&&Te("watch").hidden)return;document.body.classList.toggle("atDelivery",C),Te("watch").hidden=!C,C||a.setCameras(!1);for(let O of h){O.hidden=O.dataset.emergency==="vault"&&!m();let X=a.stops.has(O.dataset.emergency);O.textContent=X?"Release "+O.dataset.emergency+" stop":"Emergency stop",O.setAttribute("aria-pressed",X)}if(!p())return;let D=Te("consoleLamp");if(D.textContent=a.resetRequired?"Stop latched":u.on?"Beam on":a.enabled?"Enabled":"Beam off",D.classList.toggle("warning",a.resetRequired||u.on),D.classList.toggle("armed",a.enabled&&!u.on),Te("resetStop").hidden=!a.resetRequired,Te("resetStop").disabled=!!a.stops.size,Te("doorLabel").textContent=f.checked?"Door open":"Door closed",!C)return;let k=x();Te("cameraFault").textContent=c?"Retry cameras":a.cameraFault?"Restore camera B":"Test camera loss",Te("staffCall").disabled=!k.open,Te("staffCall").textContent=a.staffInside?"Request exit":"Call staff inside",Te("staffCall").title=k.open?"":"Open the door to move staff",Te("watch").classList.toggle("signalLost",a.cameraFault),Te("watch").classList.toggle("waiting",c||!a.camerasReady&&!a.cameraFault),Te("feedState").textContent=c?"Offline":a.cameraFault?"B offline":a.camerasReady?"Live":"Standby",Te("confirmClear").disabled=!!a.roomBlock(k)||a.checked,Te("confirmClear").textContent=a.checked?"Room checked":"Confirm room clear",Te("enableBeam").disabled=!!a.enableBlock(k)||u.on,Te("enableBeam").textContent=a.enabled?"Disarm":"Enable beam",Te("equipmentStatus").textContent=k.error||"Equipment ready",Te("equipmentStatus").classList.toggle("issue",!!k.error)}return{exposure:u,check:l,sync:I,interrupt:b,disarm(){a.enabled=!1},reset(){a=new Zs,c=!1,Te("request").textContent="Control \xB7 Standby",Te("reply").textContent="Open the door to invite staff."},get monitor(){return{staffInside:a.staffInside,enabled:a.enabled,consoleStop:a.stops.has("console"),vaultStop:a.stops.has("vault")}},get cameras(){return!e()||g()||c?null:a.cameraFault?[d[0],null]:d},cameraStatus(C){C!==a.camerasReady&&(c=C===null,a.setCameras(!!C),v())}}}function Ma({ball:i,laser:e},t,n="qaGrid"){let r=Math.max(5,...i.map(Math.abs),...e.map(Math.abs)),s=Math.ceil(r/5),o=c=>10*c/s;function a(c,l,u,d){let h=o(e[0]),f=-o(e[u]);return`<g transform="translate(${d} 80)">
      <text y="-64">${c}</text>
      <rect x="-55" y="-55" width="110" height="110" fill="url(#${n})" stroke="#344658"/>
      <path d="M-55 0H55 M0 -55V55" stroke="#8399ae"/>
      <text x="68" y="4">+X</text><text x="14" y="-42">+${l}</text>
      <circle r="3" fill="#ffca73"/>
      <circle cx="${o(i[0])}" cy="${-o(i[u])}" r="6" fill="none" stroke="white"/>
      ${t?`<path transform="translate(${h} ${f})" d="M-10 0H10 M0 -10V10" stroke="#46ff9c"/>`:""}
    </g>`}return`<svg viewBox="0 0 304 158" class="qaPlot" aria-hidden="true" text-anchor="middle">
    <defs><pattern id="${n}" width="10" height="10" patternUnits="userSpaceOnUse">
      <path d="M10 0H0V10" fill="none" stroke="#293b4a" stroke-width="1"/>
    </pattern></defs>
    ${a("Front","Z",2,68)}
    ${a("Overhead","Y",1,222)}
    <text x="152" y="151">${s} mm per square</text>
  </svg>`}var br=[-68,-12,126],Sa=[-60,30],Z0=new _(0,1,0);function Js(i){return new _(...br).applyAxisAngle(Z0,i.rot*te)}function $f(i,e){let t=Js(e),n=Math.hypot(t.x-i.x,t.z-i.z),r=i.x*Math.cos(e.rot*te)-i.z*Math.sin(e.rot*te);return{point:t,distance:n,near:n<=110&&r<=br[0]+10}}function Yf(i){let{name:e,distance:t}=Wi(i);return Number.isFinite(t)?{name:e,distance:t,x:i.x,y:i.y,z:i.z,rot:i.rot,gantry:i.g}:null}function jf(i){let e=null;for(let t of i)if(!(t.gantry%360||t.name!==Be.slabs[0])&&(Math.abs(t.distance-100)<1e-7&&(e=t),e&&Math.abs(t.distance-105)<1e-7&&Math.abs(e.z-t.z-5)<1e-7))return 2;return e?1:0}function Zf(i){return["reading,surface,gantry_deg,couch_yaw_deg,couch_x_cm,couch_y_cm,couch_z_cm,geometric_odi_cm",...i.map(({name:e,gantry:t,rot:n,x:r,y:s,z:o,distance:a},c)=>[c+1,e,t,n,r,s,o,a.toFixed(4)].join(","))].join(`\r
`)+`\r
`}var Pt=i=>i.toFixed(1),L=i=>document.getElementById(i);function J0(i,e){if(i===2)return"Compare both distances in Notes. Did SAD change?";let t=i?105:100;return Math.abs(e-t)<1e-7?i?"Record the new distance of 105.0 cm.":"Record 100.0 cm over solid water.":(e<t?"Lower":"Raise")+" the couch to reach "+Pt(t)+" cm."}function Kf(i,e,t){let n=e(t("exportODI","Download CSV"),t("clearODI","Clear notes"));return`<p>The optical distance indicator (ODI) measures from the source to the first surface on the central axis. Record a reading from the pendant or Laboratory \u2192 Couch.</p>
    <p>With the gantry overhead and solid water on the couch, record 100.0 cm. Lower the couch 5 cm and record again. Which distance stayed fixed, SAD or ODI?</p>
    ${i.length?n:"<p>No readings yet.</p>"}
    <table id="odiNotes">
      <thead><tr><th>Surface</th><th>Gantry</th><th>Z (cm)</th><th>ODI (cm)</th></tr></thead>
      <tbody>${i.map(r=>`<tr><td>${r.name}</td><td>${Pt(r.gantry)}\xB0</td>
        <td>${Pt(r.z)}</td><td>${Pt(r.distance)}</td></tr>`).join("")}</tbody>
    </table>`}var Jf={pendant:"pendant",door:"door",shelf:"storage",console:"console",hall:"corridor",atrium:"atrium",maze:"maze"},Qf={carried:"Carrying BB",shelf:"BB in storage",couch:"BB on couch"},ts=i=>L(i+"Target");function K0(i,e,t,n){let r=Object.keys(e.carried).map(o=>Jt[o].label),s=[["pendant","vault","01 \xB7 Vault","Couch pendant"],["maze","maze","Maze","Turn toward exit"],["door","access","Access door",t?"Open":"Closed"],["hall","hall","Staff corridor","Directory"],["shelf","storage","02 \xB7 Storage","Equipment rack"],["console","control","03 \xB7 Control","Delivery console"]];return`<p>${xa[i]} \xB7 ${Qf[qn(e)]} \xB7 Beam off</p>
    ${r.length?"<p>On cart \xB7 "+r.join(" \xB7 ")+"</p>":""}
    <div class="workspaceMap">
      <button data-stop="atrium" aria-current="${i==="atrium"?"location":"false"}" style="--accent:#a8e7ba"><strong>Staff atrium</strong><small>Tree bench</small></button>
      <button data-stop="rounds" style="--accent:#f3ce91"><strong>Lounge \xB7 Rounds board</strong></button>
      ${Ft.map(o=>`<button data-stop="${o.id}" aria-current="${i===o.id?"location":"false"}" style="--accent:${o.accent}"><strong>${o.number} \xB7 ${o.name}</strong><small>${o.action}</small></button>`).join("")}</div>
    <div class="floorPlan">${s.map(([o,a,c,l])=>`<button data-stop="${o}" aria-current="${i===a?"location":"false"}"><strong>${c}</strong><small>${l}</small></button>`).join("")}</div>
    <p>Select a station for assisted travel or walk there. At a closed door, click the marker or press ${n.toUpperCase()} to open it. Continue on foot or select the destination again.</p>
    <p>This fictional staff area illustrates access and sightlines. The door interlock is illustrative. No shielding calculation or clinical delivery is simulated.</p>`}function ed({shift:i,audio:e,walk:t,state:n,pause:r,refresh:s,rebuild:o,edit:a,notes:c,modal:l,transfer:u,equipment:d,restoreKit:h,record:f,log:p,review:m,water:g}){let x=L("pendant"),v=L("scene"),b=L("consolePanel"),y=L("activity"),S=L("door"),A=L("doorStatus"),I=["pendant","door","shelf","console"],C={vault:"pendant",maze:"door",hall:"door",storage:"shelf",control:"console"};for(let{id:w,name:z}of[...Ft,{id:"rounds",name:"Rounds board"}]){let Z=ts("console").cloneNode(!0);Z.id=w+"Target",ts("console").after(Z),I.push(w),C[w==="rounds"?"atrium":w]=w,Jf[w]=z}let D=L("pendantZ"),k=x.querySelectorAll("[data-jog]"),O=x.querySelectorAll("[data-guide]"),[X,E]=Sa;D.min=X,D.max=E;let T=!1,B="",j="",q="",P="pendant",F=null,ee=null,ne=!1,Re=v.getAttribute("aria-label"),We=()=>Qr(t.pose.x,t.pose.z),dt=()=>qn(n()),me=()=>y.value==="assembly",U=()=>y.value==="water"||me(),G=()=>q==="rack"||q==="bench",ge=new $s,K=Gf({shift:i,modal:l,state:n,waterLab:()=>ue.dosimetry(),blocked:()=>B,choose(){y.value="bb",F=ee=null,ne=!1,s()}}),se=js(),oe=xc(),J=Nf({modal:l,water:g,shift:i,state:n,review:()=>ue.dosimetry()}),ue={meter:J.open,office:K.open,dosimetry:()=>kf(ge,l,n(),g,i,J.open,()=>{y.value="assembly",V="",T?s():Oe(!0)}),planning:()=>zf(oe,l,n,o,i),simulation:()=>Hf(se,l,s,i)},Me=new ca,ae=Sf(i,l,ue,w=>t.approach(w),Me,()=>{l("Afternoon \xB7 Measure a field profile",`
      <section class="study"><small>Sam \xB7 Dosimetry lab</small>
      <p>Use a connected, centered chamber in a full, level tank at 100 cm SSD. Use zero couch and collimator angles and retracted leaves.</p>
      <p>In Control choose Field survey at 5 cm. Use the next X button for a 10 \xD7 10 cm square. Each move changes the couch position. Enable and start each sample separately.</p>
      <p>Review the 50% width and the 80\u201320% penumbra on each side. Save the results to your shift. Return X to 0 before a depth measurement.</p>
      <button class="action" id="profileStart">Select water exposure</button>
      <button class="border" id="profileReview" ${g.logs.survey.length?"":"disabled"}>Review survey</button></section>`),L("profileStart").onclick=()=>{y.value="water",V="survey",L("dialog").close(),s()},L("profileReview").onclick=()=>g.review("survey")});L("shiftLog").onclick=ae.open;let H=L("staffTarget");H.onclick=()=>{!B&&!q&&!H.hidden&&ae.talk(We())},L("studies").onclick=()=>{L("tools").click(),l("Phantom workstations",'<div class="study"><p>Open an experiment directly or visit its room in Department.</p>'+Ft.slice(1).map(w=>'<button class="border" data-study="'+w.id+'">'+w.name+" \xB7 "+w.action+"</button>").join("")+'<button class="border" data-study="meter">Instrument bench \xB7 Bias and polarity</button></div>');for(let w of document.querySelectorAll("[data-study]"))w.onclick=ue[w.dataset.study]},L("workBoard").onclick=()=>ge.active&&me()?ue.dosimetry():K.open(),L("recenterBB").onclick=()=>{q==="pendant"&&!B&&K.job?.recenter(n())&&o()};let xe=new pa,le=()=>({setup:n(),meter:g.meter,activity:y.value,comparison:V,returned:ne});function Fe(w){if(B||!G())return;let z=xe.move(le(),w);z&&(y.value=z.activity,V=z.comparison,ne=z.returned,ee=z.setup.objects.bb,ce.message="",h(z.setup,z.meter))}L("kitUndo").onclick=()=>Fe(!1),L("kitRedo").onclick=()=>Fe(!0);let Q=Xf(ie,(w,z)=>{q!=="bench"||B||(xe.save(le()),Object.hasOwn(bt,w)&&(ce.message=""),a(w,z))});function ie(w,z){function Z(){B||!T||!G()||q==="bench"&&!me()||(q==="rack"?Ws(n(),w)!==z:!Xs(n(),w).includes(z))||(xe.save(le()),q==="rack"&&(w==="bb"&&(ne=z==="return"&&!!F),z==="take"&&!me()&&(y.value=w==="bb"?"bb":"assembly")),w==="bb"&&["take","place"].includes(z)&&(F=ee=null),ce.message="",w==="water"&&["place","prepare"].includes(z)&&(V=""),d(w,z))}let Pe=["slabs","bb"].find(fe=>n().objects[fe]);if(z!=="place"||!Pe||w==="ruler")return Z();l("Replace the couch setup?","<p>Return "+Jt[Pe].label+" to storage and place "+Jt[w].label+' on the couch. Keep your readings.</p><div class="row"><button id="replaceBase">Replace</button><button id="keepBase">Cancel</button></div>'),L("keepBase").onclick=()=>L("dialog").close(),L("replaceBase").onclick=()=>{L("dialog").close(),Z()}}let V="";function ve(w){return me()&&!ot(w)?uc(w):V==="survey"?jr(w).error:V==="pair"?Jr(w).error:jt(w,ze(w)).error}let we=()=>T&&q==="console"&&U()&&!B,de=qf({station:()=>q,operating:we,refresh:s,audio:e,pose:()=>t.pose,equipmentError:()=>ve(n()),acquire(){let w=g.acquire(V);return w&&me()&&ge.active&&(V==="pair"?ge.observe(n(),"pair",g.logs.pairs.at(-1)):!V&&g.meter&&ge.observe(n(),"charge",g.logs.exposures.at(-1))),w}}),{exposure:ce,check:Xe,interrupt:et}=de;L("waterLog").onclick=L("consoleReview").onclick=()=>g.review(V),L("consoleSurvey").innerHTML=oc(),L("consoleSurvey").onchange=w=>{let z=w.target;if(q!=="console"||ce.on||V!=="survey"||(de.disarm(),!z.validity.valid))return s();ce.message="",a(z.dataset.survey,+z.value)},L("nextProfile").onclick=()=>{if(!we()||ce.on||V!=="survey")return;let w=ic(g.logs.survey)??0;de.disarm(),ce.message="",a("width",10),a("position",w)},L("consoleMU").max=g.maxMU,L("consoleMode").onchange=w=>{if(ce.on||q!=="console"||B)return s();de.disarm(),ce.message="",V=["pair","survey"].includes(w.target.value)?w.target.value:"",V?s():g.setMeter(w.target.value==="charge")};for(let[w,z]of[["consoleDepth","depth"],["consoleMU","mu"],["consoleDrift","refDrift"]])L(w).onchange=Z=>{let Pe=Z.target;if(q!=="console"||ce.on||(de.disarm(),!Pe.validity.valid||!Number.isFinite(Pe.valueAsNumber)))return s();ce.message="",a(z,Pe.valueAsNumber)};L("waterPreset").onclick=()=>{q!=="pendant"||B||(l("Set up water scan?",'<p>Replace the couch setup with the tank and chamber, set gantry to 0\xB0, align the surface and set the chamber to 5 cm. Keep field settings and saved readings.</p><div class="row"><button id="placeTank">Set up tank</button><button id="cancelTank">Cancel</button></div>'),L("cancelTank").onclick=()=>L("dialog").close(),L("placeTank").onclick=()=>{L("dialog").close(),ce.message=V="",g.setup()})};function Ne(){j="",H.hidden=!0;for(let w of I)ts(w).hidden=!0}function ke(w,z=!0){if(et(),xe.clear(),q=w,t.hold(w,z),Q.show(G()),x.hidden=w!=="pendant",b.hidden=w!=="console",document.body.classList.toggle("operating",!!w),Ne(),w){let Z=G()?Q.panel:w==="pendant"?x:b;Z.scrollTop=0,w==="console"&&(L("watch").scrollTop=L("desk").scrollTop=0),(w==="console"?L("leaveConsole"):Z.querySelector("button")).focus({preventScroll:!0})}else v.focus({preventScroll:!0});s()}function Oe(w){T!==w&&(w&&r(),q&&ke("",!1),T=w,Ne(),L("departmentHud").hidden=!w,document.body.classList.toggle("department",w),L("labMode").setAttribute("aria-pressed",!w),L("departmentMode").setAttribute("aria-pressed",w),v.setAttribute("aria-label",w?"Department. Walk or select a station on the map. Press "+t.interact.toUpperCase()+" to interact.":Re),t.department(w),s())}function gt(){t.inDoorway||S.click()}function kt(w){if(!(!T||q||!w||B&&w!=="door")){if(w==="staff")return H.click();if(w!==j&&!ts(w).classList.contains("near"))return t.approach(w);if(w==="door")return gt();if(w==="rounds")return ae.open();if(ue[w])return ue[w]();if(w==="shelf")return ke("rack");if(me()&&w==="pendant")return ke("bench");w==="console"&&!U()&&(y.value=ze(n())?"water":"bb"),ke(w)}}L("labMode").onclick=()=>Oe(!1),L("departmentMode").onclick=()=>Oe(!0),L("approach").onclick=()=>{j==="door"&&qs(P,t.pose.x,S.checked)==="door"?gt():t.approach(P)},L("leaveKit").onclick=L("putDown").onclick=L("leaveConsole").onclick=()=>ke(""),L("consoleDoor").onclick=gt,L("tripLog").onclick=()=>m(),y.onchange=()=>{q?ke(""):s(),v.focus({preventScroll:!0})},L("map").onclick=()=>{l("Department map",K0(We(),n(),S.checked,t.interact));for(let w of document.querySelectorAll("[data-stop]"))w.onclick=()=>{L("dialog").close(),t.approach(w.dataset.stop)}};for(let w of I)ts(w).onclick=()=>kt(w);L("bbTransfer").onclick=()=>{if(!(q!=="pendant"||B)){if(y.value="bb",dt()==="couch")u("collect");else if(dt()==="carried"){let w=K.job&&!K.job.after?K.job:null;l(w?"Load the reported setup?":"Place BB at isocenter?",(w?"<p>Replace the couch setup and laser offsets with the reported 5 mm mismatch. Start a fresh comparison and keep your QA log.</p>":"<p>Replace the current couch setup and center the BB. Keep the laser offsets and all saved readings.</p>")+'<div class="row"><button id="placeBB">Place BB</button><button id="cancelBB">Cancel</button></div>'),L("cancelBB").onclick=()=>L("dialog").close(),L("placeBB").onclick=()=>{L("dialog").close(),F=ee=null,u("place",w)}}}},L("consoleRecord").onclick=()=>{if(q!=="console"||B)return;let w=f();w&&(K.job?.observe(n()),F=w,ee=n().objects.bb,s())},document.addEventListener("keydown",w=>{!T||w.repeat||w.ctrlKey||w.metaKey||w.altKey||L("dialog").open||(w.key==="Escape"&&q&&(w.preventDefault(),ke("")),w.key.toLowerCase()===t.interact&&!w.target.matches?.("input,select,textarea")&&(q?ke(""):kt(j)))});for(let w of k)w.onclick=()=>{a("z",nt(n().z+Number(w.dataset.jog),X,E))};for(let w of O)w.onclick=()=>{let z=w.dataset.guide;a(z,!n()[z])};D.onchange=()=>{Number.isFinite(D.valueAsNumber)&&a("z",nt(D.valueAsNumber,X,E)),D.value=Pt(n().z)};function xt(w){let z=ze(w),Z=ce.on;if(L("consoleMode").value=V||(g.meter?"charge":"signal"),L("consoleMUrow").hidden=!!V||!g.meter,L("driftRow").hidden=V!=="pair",L("consoleDrift").value=Pt(w.refDrift??0),L("consoleDrift").disabled=Z||!w.objects.water?.detector,L("consoleSurvey").hidden=V!=="survey",L("nextProfile").hidden=V!=="survey",V==="survey"){fa(L("consoleSurvey"),w,Z);let st=ic(g.logs.survey);L("nextProfile").disabled=Z||!z||!!w.rot,L("nextProfile").textContent=st==null?"Return to 10 \xD7 10 \xB7 X = 0":"Set 10 \xD7 10 \xB7 Next X = "+Pt(st)+" cm"}L("consoleMU").value=g.mu,L("consoleDepth").value=z?.depth==null?"":Pt(z.depth),L("consoleDepth").disabled=Z||!z,L("consoleMode").disabled=L("consoleMU").disabled=Z;let Pe=Xe();L("startBeam").disabled=!!Pe,L("startBeam").hidden=Z,L("stopBeam").hidden=!Z,L("waterGuide").hidden=!me()||!ge.active,L("waterGuide").hidden||(L("waterGuide").textContent=ge.next(w)[1]),L("conditions").textContent=Mc(w)?"Simulated \xB7 "+Mc(w):"",L("tankMonitor").textContent=z?"Water SSD "+(z.ssd==null?"\u2014":Pt(z.ssd)+" cm")+" \xB7 Gantry "+Pt(w.g)+"\xB0":"No water setup",L("exposureStatus").textContent=Z?"Simulated beam on":Pe||"Beam off \xB7 Door closed",L("exposureResult").textContent=ce.message;let fe=g.count(V);L("consoleReview").disabled=!fe||Z,L("consoleReview").textContent="Review "+fe}function Nn(w){if(L("delivery").hidden=!U(),L("laserStation").hidden=U(),L("stationTitle").textContent=U()?"Delivery \xB7 Water phantom":"Room laser check",L("consoleDoor").textContent=S.checked?"Close door":"Open door",U())return xt(w);L("laserBrief").hidden=!K.job,K.job&&(L("jobReadings").innerHTML=bc(K.job),L("jobNext").textContent=K.job.next(w)[1]);let z=bi(w),Z=z&&w.laser&&!B;L("consoleViews").innerHTML=z?Ma(z,w.laser,"consoleGrid"):"",L("consoleDistance").textContent=Z?Pt(z.distance)+" mm":"\u2014",L("consoleVector").textContent=z?w.laser?"Laser \u2212 BB (X, Y, Z) \xB7 "+z.residual.map(Pt).join(" / ")+" mm":"Room lasers are off. Turn them on at the pendant.":"Place the BB on the couch first.",L("consoleRecord").disabled=!Z,L("consoleSaved").textContent=F?"Saved to QA log \xB7 "+Pt(F.metrics["Distance (mm)"])+" mm":"Esc to leave console"}function ei(w,z,Z){if(B=Z,L("studies").disabled=!!B||!!q,ce.on&&Xe())return et();de.sync(),document.body.classList.toggle("beamOn",ce.on),L("beamStatus").textContent=ce.on?"Simulated beam on":"Beam off",y.disabled=ce.on;let Pe=Number.isFinite(w)&&!B;for(let hi of document.querySelectorAll("[data-act=saveODI]"))hi.disabled=!Pe;for(let hi of document.querySelectorAll(".noteCount"))hi.textContent=c.length;if(!T)return;let fe=n(),st=dt();F&&(!p.includes(F)||fe.objects.bb&&fe.objects.bb!==ee)&&(F=ee=null),(st!=="shelf"||!F)&&(ne=!1);let vt=jf(c),kn=fe.g%360===0&&z===Be.slabs[0],Tt=y.value==="bb",Ue=U()&&ze(fe)?ce.on?["Beam on","Simulated exposure in progress. Stop to interrupt.","console"]:["Delivery",q==="console"?Xe()||"Start the simulated beam to log a reading.":"Leave the vault and use the delivery console in Control.","console"]:["Setup","Use the pendant to set up the water phantom and chamber.","pendant"],zt=V&&(q==="console"||!ve(fe)),us=me()&&(ge.active?ge.next(fe):!zt&&ga(fe)),qt=Tt&&K.job;L("workBoard").textContent=ge.active&&me()?"Notebook \xB7 Water QA":K.job?"Notebook \xB7 Morning QA":"Work board",L("shiftLog").hidden=L("workBoard").hidden=!!q||!!B;let[fs,Cr,ds]=qt&&qt.next(fe)||us||(U()?Ue:Tt?If(st,F,ne,fe.laser):[kn?["1 of 2","2 of 2","Recorded"][vt]:"Explore",kn?J0(vt,w):"Explore this setup or select solid water with the gantry overhead in Laboratory.","pendant"]);P=ds,L("taskStage").textContent=B?"Inspection":fs,L("taskHint").textContent=B||Cr,L("bbStatus").textContent=me()?Object.keys(fe.carried).length+" on cart":Qf[st],L("waterLog").hidden=!U()||!!B;let lo=g.count(V);if(L("waterLog").disabled=!lo||ce.on,L("waterLog").textContent="Review "+lo,L("waterPreset").hidden=y.value!=="water",L("tripLog").hidden=!Tt||!!B,L("tripLog").textContent="QA log "+p.length,L("vaultTask").querySelector("[data-act=odiBook]").hidden=Tt||U(),L("approach").hidden=!!B,G()&&(L("kitUndo").disabled=!xe.past.length,L("kitRedo").disabled=!xe.future.length),q==="rack"&&!me())return Q.sync(fe,q,B||"Select a case or use the list. Take the BB for the laser check or other equipment for manual setup.");if(G())return Q.sync(fe,q,B||(ds==="pendant"&&q==="rack"?"Kit ready. Leave the rack and go to the couch.":ds==="console"?"Ready. Leave the vault and use the control console.":Cr));if(q==="console")return Nn(fe);if(q!=="pendant")return;L("recenterBB").hidden=!(qt&&qt.before&&fe.objects.bb?.morningCheck),L("bbTransfer").hidden=st==="shelf"||U(),L("bbTransfer").textContent=st==="carried"?"Place BB on couch":"Collect BB from couch",L("pendantODI").textContent=Pe?Pt(w)+" cm":"\u2014",L("hitSurface").textContent=(z||"No surface on axis")+" \xB7 SAD "+Pt(je)+" cm",document.activeElement!==D&&(D.value=Pt(fe.z));for(let hi of k)hi.disabled=+hi.dataset.jog<0?fe.z<=X:fe.z>=E;for(let hi of O)hi.setAttribute("aria-checked",fe[hi.dataset.guide]);let Pu=c.at(-1);L("recordStatus").textContent=Pu?"Last saved \xB7 "+Pt(Pu.distance)+" cm":"Esc to put down"}function Xt(w){if(!T)return;let z=t.pose,Z=We(),Pe=n(),fe=(Ue,zt)=>{Ue.textContent!==zt&&(Ue.textContent=zt)};if(fe(L("vaultTask").querySelector(".zone"),xa[Z]),fe(A,t.inDoorway?"Clear doorway":S.checked?"Door open":"Door closed"),G())return Q.draw(w);if(q)return;j="";let st=v.clientWidth,vt=v.clientHeight,kn=1/0;for(let Ue of I){let zt=ts(Ue);if(C[Z]!==Ue||B&&Ue!=="door"||Ue==="door"&&t.inDoorway){zt.hidden=!0;continue}let us=Ue==="pendant"?$f(z,Pe):null,qt=us?.point??Ye[Ue].clone(),fs=Math.hypot(qt.x-z.x,qt.z-z.z),Cr=us?us.near:fs<=(ln[Ue]?245:Ue==="console"||Ue==="rounds"?185:135);if(Ue==="rounds"&&fs>370){zt.hidden=!0;continue}if(qt.project(w),zt.hidden=Math.abs(qt.x)>=1||Math.abs(qt.y)>=1||Math.abs(qt.z)>=1,zt.hidden)continue;Cr&&(j=Ue,kn=Math.hypot(qt.x,qt.y)),zt.style.left=nt((1+qt.x)*st/2,98,st-98)+"px",zt.style.top=nt((1-qt.y)*vt/2,60,vt-12)+"px",zt.classList.toggle("near",Cr);let ds=ln[Ue]?.action??{pendant:me()?"Set up equipment":"Use pendant",door:S.checked?"Close door":"Open door",shelf:"Open rack",console:"Use console",rounds:"Check rounds"}[Ue],lo=ln[Ue]?.name??{pendant:"Couch pendant",door:"Vault door",shelf:"Equipment rack",console:"Console",rounds:"Rounds board"}[Ue];fe(zt.lastElementChild,Cr?ds:lo+" \xB7 "+Pt(fs/100)+" m")}let Tt=!B&&Mf(Z,Me);if(H.hidden=!0,Tt&&Math.hypot(Tt.point.x-z.x,Tt.point.z-z.z)<335){let Ue=Tt.point.project(w);if(Math.abs(Ue.x)<1&&Math.abs(Ue.y)<1&&Math.abs(Ue.z)<1){let zt=Math.hypot(Ue.x,Ue.y)<kn;zt&&(j="staff"),H.hidden=!1,H.classList.toggle("near",zt),H.style.left=nt((1+Ue.x)*st/2,68,st-68)+"px",H.style.top=nt((1-Ue.y)*vt/2+36,58,vt-40)+"px",fe(H.lastElementChild,"Talk to "+Tt.name)}}L("departmentHud").classList.toggle("talkingRange",j==="staff");let tr=qs(P,z.x,S.checked);fe(L("approach"),tr==="door"&&j==="door"?"Open door":"Go to "+(me()&&tr==="pendant"?"couch":Jf[tr]))}function sn(){Oe(!1),de.reset(),Me.reset(),i.reset(),J.reset(),K.reset(),ge=new $s,Object.assign(se,js()),Object.assign(oe,xc()),ee=F=null,ne=!1,V="",y.value="odi",ce.message=""}function Ot(w){return!T||q||!Me.trip||document.hidden||L("dialog").open?!1:Me.advance(We(),t.pose,w)}return{draw:Xt,sync:ei,reset:sn,advanceStaff:Ot,interrupt:et,cameraStatus:de.cameraStatus,get cameras(){return de.cameras},get monitor(){return{...de.monitor,simulation:se,routes:Me,shiftMinutes:i.minutes,lastCharge:g.logs.exposures.at(-1)?.charge}},get beamOn(){return ce.on},get active(){return T}}}function td(i,e,t,n){return`<section><details id="detectorPanel" ${i.objects.water.detector?"open":""}>
    <summary>Reference detector <span id="refState"></span></summary>
    <p id="refHint" role="status"></p>
    ${n(t("attachRef","Mount detector"),t("plugRef","Connect cable"))}
    <div id="refControls">
      <div class="line">Beam\u2019s-eye X / Y <output id="refProjection"></output></div>
      ${n(t("inspectRef","Inspect detector"),t("homeRef","Reset position"))}
      ${e("ref.x","Reference X",-12,-1)}
      ${e("ref.y","Reference Y",-10,10)}
      ${e("refDrift","Output change",-10,10,"%")}
      <div class="refValues">
        <div class="line"><span id="refDepth"></span><output id="refMoving"></output></div>
        <div class="line">Fixed reference <output id="refFixed"></output></div>
        <div class="line">Corrected signal <output id="refCorrected"></output></div>
      </div>
      <p>Corrected = moving \xD7 100 \xF7 reference. Output changes apply only to this comparison. The main scan and meter keep their original values.</p>
    </div>
    ${n(t("savePair","Save pair"),t("reviewPairs","Pairs"))}
  </details></section>`}function nd(i,e,t){let n=document.getElementById("detectorPanel"),r=m=>document.getElementById(m),s=i.objects.water.detector,{error:o,projection:a,depth:c,raw:l,reference:u,corrected:d}=Jr(i),h=(m,g,x)=>{let v=n.querySelector('[data-act="'+m+'"]');v.disabled=g,x&&(v.textContent=x)};h("attachRef",e,s?"Remove":"Mount detector"),h("plugRef",e||!s,s?.connected?"Disconnect":"Connect cable"),h("homeRef",e),h("savePair",e||!!o),h("reviewPairs",!t,"Pairs ("+t+")"),r("refControls").hidden=!s,r("refState").textContent=s?s.connected?a?.open?"In field":"Outside field":"Unplugged":"Optional";let f=o||"Move the chamber in depth. The violet detector stays fixed above the water.";if(r("refHint").textContent!==f&&(r("refHint").textContent=f),!s)return;r("refProjection").textContent=a?a.u.toFixed(2)+" / "+a.v.toFixed(2)+" cm":"\u2014";let p=m=>m==null?"\u2014":m.toFixed(2)+" a.u.";r("refDepth").textContent=c==null?"Moving chamber":"Moving at "+c.toFixed(1)+" cm",r("refMoving").textContent=p(l),r("refFixed").textContent=p(u),r("refCorrected").textContent=p(d)}function id(i,e,t){return`<p>Each pair is a snapshot in arbitrary units. Corrected signal = moving signal \xD7 100 \xF7 fixed reference. The CSV includes detector positions in the tank and beam\u2019s-eye view.</p>
    ${t(e("exportPairs","Download CSV"),e("clearPairs","Clear pairs"))}
    <table id="samples" class="paired">
      <thead><tr><th>Depth (cm)</th><th>Change</th><th>Moving</th><th>Fixed</th><th>Corrected</th></tr></thead>
      <tbody>${i.map(n=>`<tr><td>${n.depth.toFixed(1)}</td><td>${n.drift.toFixed(1)}%</td>
        <td>${n.raw.toFixed(2)}</td><td>${n.reference.toFixed(2)}</td><td>${n.corrected.toFixed(2)}</td></tr>`).join("")}</tbody>
    </table>`}function Q0(i,e,t){return[i.g,i.c,i.rot,i.x,i.y,i.z,e*60,t*60]}function eg(i,e,t){if(!i)return null;let n=e.map((o,a)=>Math.abs(o-i[a])),r=Math.max(...n);if(r<1e-6)return null;let s=n.indexOf(r);return{name:s<2?"Head drive":s<6?"Couch drive":"Imager drive",speed:Math.min(1,r/Math.max(1,t)*7)}}function tg(i,e){if((i.z+140)*(e.z+140)>=0)return!1;let t=(-140-i.z)/(e.z-i.z);return Math.abs(i.x+(e.x-i.x)*t)<85&&i.y+(e.y-i.y)*t<90}function rd(i,e){let{x:t,y:n,z:r}=e;if(!i.positionX)return i.setPosition(t/100,n/100,r/100);i.positionX.value=t/100,i.positionY.value=n/100,i.positionZ.value=r/100}function ng(i,e,t){if(!i.forwardX||!i.upX)return i.setOrientation(e.x,e.y,e.z,t.x,t.y,t.z);for(let n of["X","Y","Z"]){let r=n.toLowerCase();i["forward"+n].value=e[r],i["up"+n].value=t[r]}}var sd={vault:{delay:.045,mix:.16,air:420},maze:{delay:.028,mix:.21,air:290},atrium:{delay:.048,mix:.15,air:430},hall:{delay:.035,mix:.12,air:360},storage:{delay:.017,mix:.07,air:240},simulation:{delay:.034,mix:.12,air:460},planning:{delay:.017,mix:.06,air:340},dosimetry:{delay:.024,mix:.08,air:380},office:{delay:.018,mix:.05,air:320},control:{delay:.021,mix:.06,air:540}};function ig(i,e,t){return!t&&e.x!==Mt&&i.x<Mt!=e.x<Mt}function od(){let i=P=>document.getElementById(P),e=i("sound"),t=i("soundStatus"),n,r,s,o,a,c,l=!1,u=!1,d="vault",h=i("airLevel"),f,p,m,g,x;function v(){let P=sd[d],F=n.currentTime;f.delayTime.setTargetAtTime(P.delay,F,.025),p.gain.setTargetAtTime(P.mix,F,.04),g?.frequency.setTargetAtTime(P.air,F,.1)}function b(){clearTimeout(c),+h.value||(c=setTimeout(()=>n.suspend().catch(()=>{}),1500))}function y(){if(!e.checked||!n||document.hidden)return;let P=+h.value/100;if(P&&!m){let F=n.createBuffer(1,32e3,16e3),ee=F.getChannelData(0);for(let ne=0;ne<ee.length;ne++)ee[ne]=Math.random()*2-1;m=n.createBufferSource(),m.buffer=F,m.loop=!0,g=n.createBiquadFilter(),g.frequency.value=sd[d].air,x=n.createGain(),x.gain.value=0,m.connect(g),g.connect(x),x.connect(r),m.start()}x?.gain.setTargetAtTime(P*.14,n.currentTime,.06),P&&n.resume().catch(E),b()}h.oninput=y;let S=new Map,A=new _,I=new _,C=new _,D=i("audioCue");function k(P){t.textContent=l?P:P+" \xB7 basic audio",D.textContent=P,D.hidden=!1,clearTimeout(a),a=setTimeout(()=>{D.hidden=!0},800)}function O(P,F,ee,ne){let Re=n.createOscillator(),We=n.createBiquadFilter(),dt=n.createGain(),me;l&&P!=="Speaker test"&&(me=n.createPanner(),me.panningModel="equalpower",me.refDistance=3,me.rolloffFactor=.4,me.connect(r)),dt.gain.value=0,We.frequency.value=850,Re.type=F,Re.frequency.value=ee,Re.connect(We),We.connect(dt),dt.connect(me??r),Re.start(),S.set(P,{osc:Re,filter:We,gain:dt,pan:me,frequency:ee,group:ne})}function X(){if(clearTimeout(c),clearTimeout(a),s=null,n){for(let{gain:P}of S.values())P.gain.cancelScheduledValues(0),P.gain.value=0;x&&(x.gain.cancelScheduledValues(0),x.gain.value=0),n.suspend().catch(()=>{})}D.hidden=!0,t.textContent=e.checked?"Suspended":"Muted"}function E(P){e.checked=!1,X(),console.warn("MPVL sound initialization failed",P),n?.close().catch(()=>{}),n=m=g=x=null,S.clear(),t.textContent=P.name==="NotAllowedError"?"Playback blocked. Allow audio in your browser and try again.":"Audio unavailable \xB7 "+P.message}function T(P,F,ee=0){if(!e.checked||!n||document.hidden)return;clearTimeout(c);let ne=n;ne.state!=="running"?(t.textContent="Starting audio\u2026",ne.resume().then(()=>{n===ne&&ne.state==="running"&&B(P,F,ee)}).catch(E)):B(P,F,ee)}function B(P,F,ee){if(!e.checked||document.hidden)return;let{osc:ne,filter:Re,gain:We,pan:dt,frequency:me,group:U}=S.get(P),G=P==="Speaker test",ge=G||P==="Check",K=+i(U).value/100,se=n.currentTime,oe=!G&&(tg(A,F)||u&&ig(A,F,i("door").checked)),J=oe?180:U==="instrumentLevel"?2500:650;if(Re.frequency.setTargetAtTime(J,se,.02),dt&&rd(dt,F),ne.frequency.setTargetAtTime(me*(1+.6*ee),se,.03),We.gain.cancelScheduledValues(se),We.gain.setTargetAtTime(K*(oe?.12:ge?.6:.34),se,.009),We.gain.setTargetAtTime(0,se+(ge?.75:.1),.035),(P==="Intercom"||P==="Emergency stop")&&(ne.frequency.setTargetAtTime(P==="Intercom"?740:290,se+.18,.01),We.gain.setTargetAtTime(K*.27,se+.22,.009),We.gain.setTargetAtTime(0,se+.38,.035)),b(),!K)return k("Raise the "+(U==="instrumentLevel"?"Instruments":"Equipment")+" slider");if(G)return k("Speaker test \xB7 direct output");k(P+" \xB7 "+(A.distanceTo(F)/100).toFixed(1)+" m"+(oe?" \xB7 muffled":""))}e.onchange=()=>{if(!e.checked)return X();try{if(!n){let P=window.AudioContext||window.webkitAudioContext;if(!P)throw new Error("Web Audio is disabled or unsupported.");n=new P;let F=n.listener;l=!!(n.createPanner&&F&&(F.positionX||F.setPosition)&&(F.forwardX&&F.upX||F.setOrientation)),r=n.createGain(),r.gain.value=.45,r.connect(n.destination),f=n.createDelay(.1),p=n.createGain(),p.gain.value=0,r.connect(f),f.connect(p),p.connect(n.destination),O("Head drive","triangle",87,"motorLevel"),O("Couch drive","triangle",66,"motorLevel"),O("Imager drive","triangle",112,"motorLevel"),O("Door","triangle",55,"motorLevel"),O("Connector","triangle",345,"instrumentLevel"),O("Pump","triangle",96,"motorLevel"),O("Placement","sine",175,"motorLevel"),O("Simulated beam on","triangle",535,"instrumentLevel"),O("Intercom","sine",610,"instrumentLevel"),O("Emergency stop","triangle",380,"instrumentLevel"),O("Reading","sine",720,"instrumentLevel"),O("Speaker test","sine",490,"instrumentLevel"),O("Check","sine",490,"instrumentLevel")}v(),y(),j(),T("Speaker test",new _)}catch(P){E(P)}},i("speakerTest").onclick=()=>{e.checked?T("Speaker test",new _):t.textContent="Enable sound to test"},i("testSound").onclick=()=>{e.checked?T("Check",new _):t.textContent="Enable sound to test"},document.addEventListener("visibilitychange",()=>{document.hidden?X():e.checked&&(t.textContent="Ready",y())});function j(){l&&(rd(n.listener,A),ng(n.listener,I,C))}function q(P,F,ee,ne,Re,We){A.copy(P.position),P.getWorldDirection(I),C.set(0,1,0).applyQuaternion(P.quaternion),u=We;let dt=u?Qr(A.x,A.z):"vault";if(dt!==d&&(d=dt,n&&v()),!e.checked||!n||document.hidden)return;j();let me=Q0(F,ee,ne),U=eg(s,me,Re-o);if(s=me,o=Re,!U)return;let G=U.name==="Head drive"?pr(F):U.name==="Couch drive"?new _(0,-10,100).applyMatrix4(Wn(F)):new _(0,0,-65);T(U.name,G,U.speed)}return{frame:q,forget(){s=null},odi:P=>T("Reading",Js(P)),reading:P=>T("Reading",ut(P,"chamber")),door:()=>T("Door",Ye.door),equipment(P,F){if(F==="take"||F==="return")return T("Placement",Ye.shelf);let ee=P.objects.water?ut(P,"water"):new _;if(["connect","disconnect","plug","unplug"].includes(F))return T("Connector",ee,F==="connect"||F==="plug"?1:0);if(F==="fill"||F==="drain")return T("Pump",ee,F==="fill"?1:0);T(F==="read"?"Reading":"Placement",ee)},transfer:P=>T("Placement",["take","return"].includes(P)?Ye.shelf:new _),intercom:()=>T("Intercom",Ye.console),emergency:P=>T("Emergency stop",P==="console"?Ye.console:new _(-68,-28,130)),beamStart:()=>T("Simulated beam on",Ye.console),consoleReading:()=>T("Reading",Ye.console),placement:P=>T("Placement",ut(P,P.active))}}function rg(i,e,t,n){let r=new Ls;r.setFromCamera(e,i);let{ray:s}=r;if(Math.abs(s.direction.y)<.035)return null;let o=new Hn(new _(0,1,0),-ut(t,n).y),a=s.intersectPlane(o,new _);if(!a)return null;let c=a.applyMatrix4(Wn(t).invert());return{x:c.x,y:-c.z}}function Sc(i,e,t,n=.1){i.x=nt(Math.round(e/n)*n,-25,25),i.y=nt(Math.round(t/n)*n,-100,50),i.x=Number(i.x.toFixed(1)),i.y=Number(i.y.toFixed(1))}function ad(i,e){let t=document.getElementById("grip"),n=document.getElementById("scene"),r,s,o=null,a=[],c=[];function l(){o=s=null,a.length=c.length=0,t.hidden=!0}function u(){for(let[v,b]of[["undo",a],["redo",c]]){let y=document.querySelector('[data-place="'+v+'"]');y&&(y.disabled=!b.length)}}function d(v){["x","y","r"].every(b=>o[b]===v[b])||(a.push(v),a.length>50&&a.shift(),c.length=0)}let h=()=>({x:o.x,y:o.y,r:o.r});function f(v){let b=i();if(v==="toggle")o?l():o=b.objects[b.active];else if(o){let y=h();if(v==="undo"||v==="redo"){let[S,A]=v==="undo"?[a,c]:[c,a];S.length&&(A.push(y),Object.assign(o,S.pop()))}else v==="snap"&&Sc(o,0,0),v==="turn"&&(o.r=(o.r+270)%360-180),d(y)}e()}function p(v){if(r=v,!o)return;let b=i(),y=ut(b,b.active).project(v);t.hidden=Math.abs(y.z)>1||Math.abs(y.x)>.98||Math.abs(y.y)>.98,t.style.left=(y.x+1)*50+"%",t.style.top=(1-y.y)*50+"%",t.textContent=Be[b.active][0]+" \xB7 "+o.x.toFixed(1)+" / "+o.y.toFixed(1)}function m(v){let b=n.getBoundingClientRect();return rg(r,{x:2*(v.clientX-b.left)/b.width-1,y:1-2*(v.clientY-b.top)/b.height},i(),i().active)}t.onpointerdown=v=>{if(!o||s)return;let b=m(v);if(!b){t.textContent="Tilt view or use arrows";return}t.setPointerCapture(v.pointerId),s={start:b,before:h(),id:v.pointerId}},t.onpointermove=v=>{if(!s||s.id!==v.pointerId)return;let b=m(v);b&&(Sc(o,s.before.x+b.x-s.start.x,s.before.y+b.y-s.start.y,v.shiftKey?1:.1),e(!0))},t.onlostpointercapture=()=>{s&&(d(s.before),s=null,e())},t.onkeydown=v=>{if(!o||!v.key.startsWith("Arrow"))return;v.preventDefault(),v.stopPropagation();let b=h(),y=v.shiftKey?1:.1;Sc(o,o.x+y*((v.key==="ArrowRight")-(v.key==="ArrowLeft")),o.y+y*((v.key==="ArrowUp")-(v.key==="ArrowDown"))),d(b),e()};function g(){return`<div id="positionTool">
      <button class="action" data-place="toggle">Position in vault</button>
      <div id="moves" hidden>
        <p>Drag the mint handle on the horizontal plane or focus it and use arrow keys. Shift steps by 1 cm. Readout is local X / Y in cm.</p>
        <div class="row"><button data-place="snap">Center</button><button data-place="turn">Turn 90\xB0</button></div>
        <div class="row"><button data-place="undo">Undo</button><button data-place="redo">Redo</button></div>
      </div>
    </div>`}function x(v){let b=document.querySelector('[data-place="toggle"]');b&&(v&&l(),b.disabled=v,b.textContent=o?"Finish positioning":"Position in vault",document.getElementById("moves").hidden=!o,u())}return{panel:g,draw:p,reset:l,sync:x,act:f}}function ld(i){let e=i.toLowerCase();if(!/^[a-z0-9]{6}$/.test(e)||new Set(e).size!==6)return null;let[t,n,r,s,o,a]=e;return{move:[t,n,r,s],crouch:o,interact:a,label:(r+t+s+n).toUpperCase()}}function cd(i){let e=o=>document.getElementById(o),t=e("layout"),n=[...e("customKeys").querySelectorAll("input")],r=ld("adwsce");function s(){i();let o=t.value==="custom";e("customKeys").hidden=!o;let a=ld(o?n.map(l=>l.value).join(""):t.value+"ce");if(e("keyStatus").textContent=a?"Changes apply for this session.":"Use six different letters or digits. Your last valid keys are still active.",!a)return;r=a,e("walkKeys").textContent=r.label;let c=r.interact.toUpperCase();for(let l of document.querySelectorAll(".stationTarget kbd, #actionKey"))l.textContent=c;e("stance").title="Toggle crouch ("+r.crouch.toUpperCase()+")",document.body.classList.contains("department")&&e("scene").setAttribute("aria-label","Department. Walk or select a station on the map. Press "+c+" to interact.")}t.onchange=s;for(let o of n)o.onfocus=()=>o.select(),o.oninput=s;return s(),()=>r}function ud(i,e,t,n,r,s,o){return{x:i,y:e,z:t,fov:o,department:!0,yaw:Math.atan2(n-i,t-s),pitch:Math.atan2(r-e,Math.hypot(n-i,s-t))}}var wa=[ud(-334,147,372,50,-22,52,54),ud(294,106,180,0,-12,25,40)],Ks=[191,124],Aa=class{key="";lastMotion=-1/0;frames=0;constructor(e){this.draw=e}update(e,t,n,r,s,o,a,c){if(!e){this.key="";return}let l=n!==+t.mv||r!==+t.kv,u=JSON.stringify([t,o,a,s.beamOn,s.staffInside,s.vaultStop,!!e[1]]),d=this.key!==u;if(!(!d&&this.m===n&&this.k===r)&&!(!d&&l&&c-this.lastMotion<125)){for(let h=0;h<wa.length;h++)e[h]&&(this.draw(e[h],wa[h],t,n,r,s,o,a),this.frames++);this.lastMotion=c,this.key=u,this.m=n,this.k=r}}};function Ta(i,e,t,n,r=!1,s){if(i>366&&n!==void 0)return Pf(i,e,n,s);if(r&&Math.hypot(i-Ks[0],e-Ks[1])<45)return"Vault staff";if(i>366||i<-426||e<-345||e>540)return"Wall";if(i<-170&&e<-295||i>170&&e>490)return"Storage";if(Math.abs(i)<138&&e>-240&&e<-50)return"Gantry";if(Math.abs(i)<(t.kv||t.mv?185:145)&&e>=-50&&e<72)return"Treatment head and arms";let o=Math.cos(t.rot*te),a=Math.sin(t.rot*te),c=i*o-e*a,l=i*a+e*o;if(Math.hypot(c-br[0],l-br[2])<24)return"Couch pendant";if(Math.abs(c)<60&&Math.abs(l-115)<60)return"Couch base";if(Math.abs(c-t.x)<48&&Math.abs(l+t.y-52)<136)return"Couch";for(let u in t.objects){let d=t.objects[u],[,h,,f]=Be[u],p=c-t.x-d.x,m=l+t.y+d.y,g=d.r*te,x=Math.cos(g),v=Math.sin(g),b=p*x-m*v-(u==="chamber"?6.5:0),y=p*v+m*x;if(Math.hypot(Math.max(0,Math.abs(b)-h/2),Math.max(0,Math.abs(y)-f/2))<22)return"Equipment"}return""}function sg(i,e,t,n,r,s=!1,o){let a=t*Math.cos(i.yaw)+n*Math.sin(i.yaw),c=t*Math.sin(i.yaw)-n*Math.cos(i.yaw),l=Math.max(1,Math.ceil(Math.hypot(a,c)/5)),u="";for(let d=0;d<l;d++){let h=Ta(i.x+a/l,i.z,e,r,s,o);h||(i.x+=a/l);let f=Ta(i.x,i.z+c/l,e,r,s,o);f||(i.z+=c/l),u=h||f}return u}function og(i,e,t=!1){let n=Js(i);for(let r of[22,45,0,65,-25,-50,80,-75]){let s=(r+i.rot)*te,o=n.x-90*Math.cos(s),a=n.z+90*Math.sin(s);if(!Ta(o,a,i,void 0,t))return{x:o,z:a,yaw:Math.atan2(n.x-o,a-n.z),pitch:Math.atan2(n.y-e,90)}}return null}var fd=()=>({x:-205,z:240,yaw:.707,pitch:-.12}),dd=()=>({x:-279,z:315,yaw:.79,pitch:-.19,department:!0});function hd(i,e,t,n={}){let r=P=>document.getElementById(P),s=new Set,o={...hc("console",35.5),y:35.5,yaw:-1.51,pitch:0,fov:66,department:!0},a=()=>h?r("door").checked:void 0,c=()=>h&&n.staffInside,l=fd(),u=dd(),d=!1,h=!1,f=!1,p=!1,m=0,g=()=>{s.clear(),m=0},x=(P,F)=>{l.yaw+=P,l.pitch=nt(l.pitch-F,-1.42,1.42),t(!0)};function v(){l.height=+r("eyeHeight").value,l.y=ye+(l.crouch?98:l.height),l.fov=+r("walkFov").value,r("stance").textContent=l.crouch?"Stand":"Crouch",r("walkInfo").textContent=Math.round(l.y-ye)+" cm \xB7 "+l.fov+"\xB0",t()}let b=!1,y=!1;function S(){if(!(!d||p||r("dialog").open||document.hidden||!document.hasFocus()))try{i.requestPointerLock()?.catch(A)}catch{A()}}function A(){r("lock").textContent="Lock mouse",r("walkInfo").textContent=y?"Move to resume mouse lock":"Mouse unlocked \xB7 drag to look"}function I(P,F=!0){P&&C(),p=P,!P&&F&&D()}function C(){b||=document.pointerLockElement===i||y,y=!1,k()}function D(){!b||p||r("dialog").open||(b=!1,y=!0,navigator.userActivation?.isActive===!1?A():S())}function k(){g(),document.pointerLockElement===i&&document.exitPointerLock()}function O(P){if(P===h)return;P&&(f=d),b=y=!1,k(),p=!1,h=P;let F=l;l=u,u=F,r("eyeHeight").value=l.height??F.height??r("eyeHeight").value,r("walkFov").value=l.fov??F.fov??r("walkFov").value,X(P||f)}function X(P){d=P,g(),P||(b=y=!1,k()),r("walkBar").hidden=!P,r("walk").textContent=P?"Exit walk":"Walk",r("walk").setAttribute("aria-pressed",P),r("view").closest("label").hidden=P,r("fit").hidden=P,r("viewport").classList.toggle("walking",P),P&&i.focus({preventScroll:!0}),v()}v(),r("layout").onchange=g,r("walk").onclick=()=>{h||X(!d)},r("stance").onclick=()=>{l.crouch=!l.crouch,v()},r("eyeHeight").oninput=r("walkFov").oninput=v,r("lock").onclick=S,document.addEventListener("pointerlockerror",A),document.addEventListener("pointerlockchange",()=>{let P=document.pointerLockElement===i;if(r("lock").textContent=P?"Esc to unlock":"Lock mouse",!P)return g();if(!d||p||r("dialog").open||document.hidden||!document.hasFocus())return k();y=!1,r("walkInfo").textContent=Math.round(l.y-ye)+" cm \xB7 "+l.fov+"\xB0"}),document.addEventListener("mousemove",P=>{d&&!p&&document.pointerLockElement===i&&x(P.movementX*.003,P.movementY*.003)});let E=cd(g),T=()=>[...E().move,"arrowleft","arrowright","arrowup","arrowdown"];document.addEventListener("keydown",P=>{if(!d||p||P.ctrlKey||P.metaKey||P.altKey||document.querySelector("dialog[open]"))return;if(P.key==="Escape"&&(y=!1),!h&&P.key==="Escape"&&!document.pointerLockElement)return X(!1);if(P.target.matches?.("input,select,textarea"))return;let F=P.key.toLowerCase();F===E().crouch&&!P.repeat&&r("stance").click(),T().includes(F)&&(P.preventDefault(),y&&!P.repeat&&(y=!1,S()),s.add(F),t(!0))}),document.addEventListener("keyup",P=>s.delete(P.key.toLowerCase()));function B(){b=y=!1,g()}window.addEventListener("blur",B),window.addEventListener("pagehide",B),document.addEventListener("visibilitychange",B),document.addEventListener("focusin",P=>{P.target.matches?.("input,select")&&g()});function j(P,F){let ee=sg(l,e(),P,F,a(),c(),n.routes);r("walkInfo").textContent=ee||Math.round(l.y-ye)+" cm \xB7 "+l.fov+"\xB0"}for(let P of document.querySelectorAll("[data-step]"))P.onclick=()=>{let[F,ee]=P.dataset.step.split(",").map(Number);j(F*15,ee*15),t()};function q(P){if(!d)return!1;if(Ta(l.x,l.z,e(),a(),c(),n.routes)&&(l.x=-205,l.z=240,r("walkInfo").textContent="Repositioned"),p||!s.size||document.hidden||document.querySelector("dialog[open]"))return g(),!1;let F=m?Math.min(.1,(P-m)/1e3):1/60;m=P;let[ee,ne,Re,We,dt,me,U,G]=T().map(K=>Number(s.has(K))),ge=F*+r("walkSpeed").value/Math.max(1,Math.hypot(ne-ee,Re-We));return j((ne-ee)*ge,(Re-We)*ge),l.yaw+=(me-dt)*F*1.6,l.pitch=nt(l.pitch+(U-G)*F*1.2,-1.42,1.42),!0}return{get interact(){return E().interact},get pose(){return d?l:null},get view(){if(h&&r("simulationView")&&i.clientWidth>760){let P=i.clientWidth/i.clientHeight;return{...vr(ln.simulation,270,0),y:16,yaw:.34,pitch:-.14,fov:Math.min(61,76/P),department:!0}}return p==="rack"||p==="bench"?Wf(p,e(),i.clientWidth,i.clientHeight):p==="console"?o:d?l:null},advance:q,stop:g,suspend:C,resume:D,department:O,get inDoorway(){let P=h?l:u;return dc(P.x,P.z)},get held(){return!!p},hold:I,approach(P="pendant"){P=qs(P,l.x,a());let F=P==="pendant"?og(e(),l.y,c()):hc(P,l.y,l.x);F&&(g(),Object.assign(l,F),i.focus({preventScroll:!0}),t())},exit(){d&&X(!1)},drag(P,F){!p&&!document.pointerLockElement&&x(P*.004,F*.004)},reset(){O(!1),l=fd(),u=dd(),X(!1)}}}function ag(i){if(!i.length)return"Move camera to sample";let e=[...i].sort((r,s)=>r-s),t=i.reduce((r,s)=>r+s,0)/i.length,n=r=>e[Math.ceil(r*e.length)-1].toFixed(1);return(1e3/t).toFixed(1)+" FPS \xB7 "+t.toFixed(1)+` ms avg
P95 / P99  `+n(.95)+" / "+n(.99)+" ms"}function pd(i,e,t){let n=h=>document.getElementById(h),r=n("studio"),s=n("stats"),o,a,c=0,l=0,u=[];function d(){u.length=c=l=0,o=void 0,clearTimeout(a),e.enabled=n("diagnostics").checked&&!r.hidden,s.hidden=!e.enabled,t()}return n("tools").onclick=()=>{r.hidden=!r.hidden,n("tools").setAttribute("aria-expanded",!r.hidden),d()},n("profile").onchange=h=>{e.profile=h.target.value,d()},n("diagnostics").onchange=d,n("rendererMode").addEventListener("change",d),(h,f)=>{if(!e.enabled)return;c++,h>o&&h-o<500&&u.push(h-o),u.length>120&&u.shift(),o=h;function p(m){let g=e.textures;s.textContent=[i.dataset.renderer+" \xB7 "+e.profile+" \xB7 "+i.width+"\xD7"+i.height,m+" \xB7 "+c+" frames",ag(u),"CPU draw  "+f.toFixed(1)+" ms","GPU       "+(e.gpu==null?"\u2014":e.gpu.toFixed(1)+" ms"),e.calls+(g?" calls":" batches")+" \xB7 "+e.triangles+" triangles",e.visible+" meshes \xB7 "+e.geometries+" geometries",e.textures+" textures"+(g?" \xB7 ~"+(e.bytes/1048576).toFixed(1)+" MiB GPU*":""),...e.feedFrames?["Vault cameras \xB7 "+e.feedFrames+" views drawn (CPU)"]:[],...g?["* Mesh buffers + depth mask"]:[]].join(`
`)}(!l||h-l>200)&&(p("Active"),l=h),clearTimeout(a),a=setTimeout(()=>p("Idle"),500)}}var W={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var wc=["svg",W,[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]]];var Ac=["svg",W,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];var Tc=["svg",W,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];var Ec=["svg",W,[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]]];var Cc=["svg",W,[["path",{d:"m6 9 6 6 6-6"}]]];var Ea=["svg",W,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]]];var Rc=["svg",W,[["path",{d:"m20.9 18.55-8-15.98a1 1 0 0 0-1.8 0l-8 15.98"}],["ellipse",{cx:"12",cy:"19",rx:"9",ry:"3"}]]];var Pc=["svg",W,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]]];var Ic=["svg",W,[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]]];var Lc=["svg",W,[["path",{d:"m21 21-6-6m6 6v-4.8m0 4.8h-4.8"}],["path",{d:"M3 16.2V21m0 0h4.8M3 21l6-6"}],["path",{d:"M21 7.8V3m0 0h-4.8M21 3l-6 6"}],["path",{d:"M3 7.8V3m0 0h4.8M3 3l6 6"}]]];var Dc=["svg",W,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Fc=["svg",W,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Uc=["svg",W,[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]]];var Ca=["svg",W,[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]]];var Qs=["svg",W,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];var Bc=["svg",W,[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Nc=["svg",W,[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]];var kc=["svg",W,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var Oc=["svg",W,[["path",{d:"M5 12h14"}]]];var zc=["svg",W,[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]]];var Vc=["svg",W,[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]]];var Hc=["svg",W,[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]]];var Gc=["svg",W,[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"}],["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]]];var Wc=["svg",W,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];var Xc=["svg",W,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}]]];var qc=["svg",W,[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"}],["path",{d:"m2.3 2.3 7.286 7.286"}],["circle",{cx:"11",cy:"11",r:"2"}]]];var $c=["svg",W,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var Ra=["svg",W,[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"}]]];var Yc=["svg",W,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var jc=["svg",W,[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]]];var Zc=["svg",W,[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]]];var Jc=["svg",W,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 9h.01"}]]];var Kc=["svg",W,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 12h10"}]]];var Qc=["svg",W,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var eu=["svg",W,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var tu=["svg",W,[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]]];var Pa=["svg",W,[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]]];var nu=["svg",W,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];var iu=["svg",W,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];function md(i,e,t){if(![i,e,t].every(a=>Number.isFinite(a)&&Number.isInteger(a*10)))return{error:"Enter all three settings in increments of 0.1 cm."};if(Math.min(i,e)<0||Math.max(i,e)>Qe)return{error:"Choose depths from 0 to "+Qe+" cm."};if(t<=0||t>Qe)return{error:"Choose a step from 0.1 to "+Qe+" cm."};if(i===e)return{error:"Choose different start and end depths."};let n=Math.sign(e-i),r=Math.abs(e*10-i*10),s=t*10,o=[];for(let a=0;a<r;a+=s)o.push((i*10+n*a)/10);return o.push(e),{depths:o,shortLastStep:r%s!==0}}var Ia=class{status="idle";depths=[];count=0;timer=null;constructor(e,t){this.acquire=e,this.refresh=t}get active(){return this.status==="running"||this.status==="paused"}start(e){this.active||!e?.length||(this.depths=e,this.count=0,this.status="running",this.tick())}tick(){this.status==="running"&&(this.acquire(this.depths[this.count])?++this.count===this.depths.length?this.status="complete":this.timer=setTimeout(()=>this.tick(),350):this.status="stopped",this.refresh())}pause(){this.status==="running"&&(clearTimeout(this.timer),this.status="paused",this.refresh())}resume(){this.status==="paused"&&(this.status="running",this.tick())}stop(){clearTimeout(this.timer),this.status="stopped",this.refresh()}reset(){clearTimeout(this.timer),this.status="idle",this.depths=[],this.count=0}};var cn=(i,e,t,n,r,s,o=.1)=>({label:i,unit:e,min:t,max:n,start:r,fault:s,step:o}),eo=(i,e,t=e[0])=>({label:i,options:e,start:t}),Yi=(i,e)=>cn(i,"mm",-5,5,0,e),ru=cn("Square field","cm",5,20,10),lg=cn("Gantry","\xB0",0,360,0),xd=[0,30,60,90,120,150],vd=[-80,-40,0,40,80],$n={odi:{title:"ODI accuracy",task:"Move the solid water surface. Compare its geometric distance with the optical distance indicator.",inputs:{ssd:cn("Surface distance","cm",90,110,100),bias:Yi("ODI bias",3)}},jaws:{title:"Jaw positions & field size",task:"Select a jaw. Compare its edge and the opening at isocenter with the requested square.",inputs:{size:ru,edge:eo("Test jaw",["X1","X2","Y1","Y2"],"X2"),bias:Yi("Jaw shift",3)}},angles:{title:"Gantry & collimator angles",task:"Rotate one axis. Compare the dial with the orientation of the source or aperture. Try crossing 0\xB0.",inputs:{axis:eo("Axis",["Gantry","Collimator"]),dial:cn("Dial","\xB0",0,360,90),bias:cn("Rotation error","\xB0",-5,5,0,2)}},couch:{title:"Couch travel",task:"Track the ball from isocenter. Reverse the travel and compare the signed displacement error.",inputs:{axis:eo("Room axis",["X","Y","Z"]),travel:cn("Command","cm",-10,10,5),gain:cn("Travel scale error","%",-10,10,0,4)}},coincidence:{title:"Light & radiation fields",task:"Compare the geometric light field with a synthetic radiation outline on the isocenter plane.",inputs:{size:ru,dx:Yi("Radiation X shift",3),dy:Yi("Radiation Y shift",-2)}},star:{title:"Star shot \xB7 collimator",task:"Inspect six collimator slit axes. Shift the 60\xB0 slit and compare its miss with the fitted center.",inputs:{view:eo("Slit angle (\xB0)",xd,60),bias:Yi("60\xB0 slit shift",3)}},fence:{title:"MLC picket fence",task:"Inspect five slit exposures. Shift one bank A tip across all five and compare the gap with 4 mm.",inputs:{pair:cn("Leaf pair","",1,60,31,void 0,1),picket:eo("Picket X (mm)",vd,0),bias:cn("Bank A shift","mm",-3,3,0,2)}},wl:{title:"Winston\u2013Lutz",task:"Project the ball into a 2 \xD7 2 cm field. Rotate the gantry and compare the current miss with four cardinal views.",inputs:{angle:lg,dx:Yi("Ball X",3),dy:Yi("Ball Y",1),dz:Yi("Ball Z",-2)}},output:{title:"Output constancy",task:"Compare the chamber signal with the stored 5 cm reference. Return to 5 cm to separate depth error from output drift.",inputs:{depth:cn("Cavity depth","cm",0,30,5),drift:cn("Signal drift","%",-10,10,0,-3)}},profile:{title:"Flatness & symmetry",task:"Scan the synthetic lateral profile. Compare opposite points across the central 80% of the field.",inputs:{size:ru,horns:cn("Edge curvature","%",-10,10,0,5),tilt:cn("Linear tilt","%",-10,10,0,3)}}};function ou(i){return Object.fromEntries(Object.entries($n[i].inputs).map(([e,t])=>[e,t.start]))}function au(i,e,t){for(let[n,r]of Object.entries($n[i].inputs))r.fault!=null&&(e[n]=t?r.fault:r.start)}function lu(i,e,t=Math.random){au(i,e,!1);let n=Object.entries($n[i].inputs).filter(([,a])=>a.fault!=null),[r,s]=n[Math.floor(t()*n.length)],o=1+Math.floor(t()*s.max);e[r]=t()<.5?-o:o}var su=i=>(i%360+360)%360;function gd(i){let e=ut(i,"bb").applyMatrix4(Rt(i).invert()),t=10*je/(je-e.y),n=e.x*t,r=-e.z*t;return{u:n,v:r,distance:Math.hypot(n,r)}}function cg(i,e){let t=xd.map(a=>({angle:a,nx:Math.cos(a*te),ny:-Math.sin(a*te),b:a===60?e.bias:0}));i.c=e.view;let n=t.find(a=>a.angle===e.view).b/10;i.x1=n-.1,i.x2=n+.1;let r=2*t.reduce((a,c)=>a+c.nx*c.b,0)/t.length,s=2*t.reduce((a,c)=>a+c.ny*c.b,0)/t.length,o=Math.max(...t.map(a=>Math.abs(r*a.nx+s*a.ny-a.b)));return{metrics:{"Fit X (mm)":r,"Fit Y (mm)":s,"Largest miss from fit (mm)":o},plot:{lines:t,x:r,y:s}}}function ug(i,e){i.x1=-10,i.x2=10,i.y1=-20,i.y2=20;let t=vd.map(s=>({x:s,tips:At.map((o,a)=>[(s-2+(a+1===e.pair?e.bias:0))/10,(s+2)/10])}));i.leaves=t.find(s=>s.x===e.picket).tips;let[n,r]=i.leaves[e.pair-1];return{metrics:{"Gap (mm)":(r-n)*10,"Center error (mm)":(n+r)*5-e.picket,"A tip error (mm)":n*10-(e.picket-2)},plot:{shots:t}}}function fg(i){let e=a=>100+i.horns*a*a+i.tilt*a,t=Array.from({length:81},(a,c)=>{let l=(c-40)/50;return[l*i.size/2,e(l)]}),n=t.map(a=>a[1]),r=Math.max(...n),s=Math.min(...n),o=Math.max(...n.map((a,c)=>Math.abs(a-n[80-c])));return{metrics:{"Central signal (%)":e(0),"Flatness (%)":100*(r-s)/(r+s),"Symmetry difference (%)":100*o/e(0)},plot:{points:t}}}function yd(i,e){let t=Gi();switch(t.laser=!1,e.size&&(t.x1=t.y1=-e.size/2,t.x2=t.y2=e.size/2),i){case"odi":{t.z+=je-e.ssd;let n=Wi(t).distance,r=n+e.bias/10;return{s:t,indicated:r,metrics:{"Geometry (cm)":n,"ODI (cm)":r,"ODI \u2212 geometry (mm)":10*(r-n)}}}case"jaws":{let n=e.edge.toLowerCase(),r=t[n];return t[n]+=e.bias/10,{s:t,metrics:{"Edge (cm)":t[n],"Width (cm)":t.x2-t.x1,"Height (cm)":t.y2-t.y1,"Edge error (mm)":10*(t[n]-r)}}}case"angles":{let n=e.axis==="Gantry";t[n?"g":"c"]=su(e.dial+e.bias),t.x1=-2,t.x2=7;let r=pr(t),s=qr(t).invert().multiply(Rt(t)).elements,o=su((n?Math.atan2(r.x,r.y):Math.atan2(s[2],s[0]))/te);return{s:t,metrics:{"Dial (\xB0)":e.dial,"Orientation (\xB0)":o,"Shortest error (\xB0)":su(o-e.dial+180)-180},plot:{actual:o}}}case"couch":{gr(t);let n=e.axis.toLowerCase();t[n]+=e.travel*(1+e.gain/100);let r=ut(t,"bb"),s={X:r.x,Y:-r.z,Z:r.y}[e.axis];return{s:t,metrics:{"Command (cm)":e.travel,"BB travel (cm)":s,"Travel error (mm)":10*(s-e.travel)}}}case"coincidence":return{s:t,metrics:{"\u0394X (mm)":e.dx,"\u0394Y (mm)":e.dy,"Center distance (mm)":Math.hypot(e.dx,e.dy)}};case"star":return{s:t,...cg(t,e)};case"fence":return{s:t,...ug(t,e)};case"wl":{gr(t),t.laser=!1,t.mv=t.beam=!0,t.x1=t.y1=-1,t.x2=t.y2=1,t.g=e.angle,t.x=e.dx/10,t.y=e.dy/10,t.z+=e.dz/10;let n=gd(t),r=[0,90,180,270].map(s=>gd({...t,g:s}));return{s:t,metrics:{"Ball U (mm)":n.u,"Ball V (mm)":n.v,"Current miss (mm)":n.distance,"Max of 4 views (mm)":Math.max(...r.map(s=>s.distance))},plot:{...n,views:r}}}case"output":{Us(t),mr(t,e.depth);let n=jt(t,ze(t)).reading*(1+e.drift/100),r=$r(5);return{s:t,metrics:{"Reference (a.u.)":r,"Signal (a.u.)":n,"Change (%)":100*(n/r-1)}}}case"profile":return{s:t,...fg(e)};default:throw new Error("Unknown QA procedure")}}var Mr=Object.keys($n);function _d(i,e){if(!Number.isInteger(i)||i<1||i>999999||!Number.isInteger(e)||!Mr[e])throw new RangeError("Invalid practice station");let t=Mr[e],n=ou(t),r=i+1e6*e;function s(){return r=r*48271%2147483647,r/2147483647}return s(),lu(t,n,s),{id:t,values:n,hidden:!0,seed:i,index:e}}var oi="#55e6d1",Ti="#ffcb77",bd="#42556c",It=(i,e,t,n="#baccdf")=>`<text x="${i}" y="${e}" fill="${n}">${t}</text>`,Yn=(i,e,t,n,r=bd,s=1)=>`<line x1="${i}" y1="${e}" x2="${t}" y2="${n}" stroke="${r}" stroke-width="${s}"/>`,La=(i,e,t,n,r)=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" stroke="${r}" fill="none" stroke-width="2"/>`,cu=(i,e,t)=>`<circle cx="${i}" cy="${e}" r="3" fill="${t}"/>`,ns=(i,e=150)=>`<svg class="instrument" aria-hidden="true" viewBox="0 0 300 ${e}" text-anchor="middle">${i}</svg>`;function Md(i,e,t){let{plot:n,metrics:r,s}=t;if(i==="jaws"||i==="coincidence"){let u=104/e.size,d=i==="jaws"?s.x1:-e.size/2+e.dx/10,h=i==="jaws"?s.y2:e.size/2+e.dy/10;return ns(Yn(150,5,150,124)+Yn(75,65,225,65)+La(150+u*d,65-u*h,u*(s.x2-s.x1),u*(s.y2-s.y1),oi)+'<g stroke-dasharray="4 4">'+La(98,13,104,104,Ti)+"</g>"+It(85,142,i==="jaws"?"Target":"Light",Ti)+It(215,142,i==="jaws"?"Jaw edges":"Radiation",oi))}if(i==="star"){let u=n.lines.map(({nx:d,ny:h,b:f,angle:p})=>{let m=150+d*f*7,g=65-h*f*7;return Yn(m-h*61,g-d*61,m+h*61,g+d*61,p===e.view?oi:"#8199b6",p===e.view?2:1)});return ns(u.join("")+cu(150+n.x*7,65-n.y*7,Ti)+It(76,143,"Selected axis",oi)+It(216,143,"Fitted center",Ti))}if(i==="fence"){let u=n.shots.map(f=>f.tips.map(([p,m],g)=>{let[x,v]=At[g];return`<rect x="${150+p*13}" y="${72-v*3.3}" width="${(m-p)*13}"
        height="${(v-x)*3.3}" fill="${g+1===e.pair?Ti:f.x===e.picket?oi:"#9fb2c6"}"/>`}).join("")).join(""),[d,h]=At[e.pair-1];return ns(u+It(17,76-(d+h)*1.65,e.pair,Ti)+It(150,155,"Five pickets \xB7 selected pair enlarged below")+La(90,165,120,13,bd)+Yn(90+e.bias*30,171,210,171,Ti,7)+It(150,195,"Gold gap vs 4 mm reference"),203)}if(i==="wl")return ns(La(17,15,120,120,Ti)+`<circle cx="${77+n.u*6}" cy="${75-n.v*6}" r="27" fill="#536d85" stroke="white"/>`+Yn(77,13,77,137)+Yn(15,75,139,75)+cu(77+n.u*6,75-n.v*6,oi)+It(219,22,"Miss (mm)")+n.views.map((u,d)=>It(185,48+24*d,d*90+"\xB0")+It(248,48+24*d,u.distance.toFixed(2),oi)).join(""));if(i==="profile"){let u=n.points.map(([d,h])=>[150+300*d/e.size,64-(h-100)*4]);return ns(Yn(30,64,270,64)+Yn(150,6,150,122)+`<polyline points="${u.map(d=>d.join(",")).join(" ")}" stroke="${oi}" stroke-width="2" fill="none"/>`+It(15,58,"100")+It(150,142,"Lateral (cm)")+It(30,142,(-e.size*.4).toFixed(1))+It(270,142,(e.size*.4).toFixed(1)))}let[o,a]=Object.entries(r).at(-1),c={output:100,odi:5,angles:5,couch:10}[i],l=150+125*a/c;return ns(It(150,16,o)+Yn(25,42,275,42)+Yn(150,26,150,55,Ti)+Yn(150,42,l,42,oi,4)+cu(l,42,oi)+It(25,68,-c)+It(150,68,0)+It(275,68,"+"+c),78)}var fu=i=>(Math.abs(i)<.005?0:i).toFixed(2),uu=(i,e,t)=>`<option value="${i}" ${i===t?"selected":""}>${e}</option>`;function Sd(i,e){return`<div class="qaMenu"><select id="procedure" aria-label="QA procedure">
    ${uu("laser","Room laser check",i)}
    ${Object.entries($n).map(([t,n])=>uu(t,n.title,i)).join("")}
    </select><button class="border" data-act="logQA">Log (${e})</button></div>`}function wd({id:i,values:e,hidden:t,seed:n},r,s,o){let{inputs:a,task:c}=$n[i];function l([d,h]){return h.options?`<label class="line setting">${h.label}<select data-setting="${d}">${h.options.map(f=>uu(f,f,e[d])).join("")}</select></label>`:r("test."+d,h.label,h.min,h.max,h.unit,!1,h.step)}let u=Object.entries(a);return`<section class="bench">
    <p class="qaNote">Practice setup \xB7 Leave QA to restore your vault.</p>
    <p>${c}</p>
    <div id="instrument"></div>
    ${o(s("saveQA","Record"),t?s("revealQA","Reveal"):n?"":s("faultQA","Add fault"),n?"":s("resetQA","Reset test"))}
    ${t?"<p>One error is hidden. Change the setup to investigate, then reveal the setting.</p>":""}
    ${u.filter(([,d])=>d.fault==null).map(l).join("")}
    ${t?"":(n?"":s("hiddenQA","Try a hidden error","action"))+"<h3>Simulated errors</h3>"+u.filter(([,d])=>d.fault!=null).map(l).join("")}
  </section>`}function Ad({id:i,values:e,result:t}){return`<div class="qaNote">Synthetic QA \xB7 Training only</div>
    ${Md(i,e,t)}
    ${Object.entries(t.metrics).map(([n,r])=>`<div class="line">${n}<output>${fu(r)}</output></div>`).join("")}`}function Td({id:i,values:e,result:t,hidden:n,seed:r,index:s}){let{title:o,inputs:a}=$n[i],c=Object.entries(e).filter(([u])=>!n||a[u].fault==null).map(([u,d])=>[a[u].label,d,a[u].unit].filter(h=>h!==void 0).join(" "));r&&c.unshift("Set "+r+" station "+(s+1)),n&&c.push("Hidden error");let l=c.join(" \xB7 ");return{title:o,setup:l,metrics:{...t.metrics}}}function Ed(i,e,t){return i.length?t(e("csvQA","Download CSV"),e("clearQA","Clear log"))+i.map(({title:n,setup:r,metrics:s},o)=>`<article><h3>${o+1}. ${n}</h3><p>${r}</p>${Object.entries(s).map(([a,c])=>`<div class="line">${a}<output>${fu(c)}</output></div>`).join("")}</article>`).reverse().join(""):"<p>Record a reading in a QA exercise to compare setups here.</p>"}function Cd(i){let e=["record,synthetic_procedure,setup,metric,value"];return i.forEach(({title:t,setup:n,metrics:r},s)=>{for(let[o,a]of Object.entries(r))e.push([s+1,t,n,o,fu(a)].map(c=>'"'+String(c).replaceAll('"','""')+'"').join(","))}),e.join(`\r
`)+`\r
`}function du(i,e=null){let t=i[0]?.pdd!=null,n=i[0]?.mu!=null,r=t?"PDD (%)":n?"Charge (nC/MU)":"Signal (a.u.)",s=t?100:n?Ql:250,o=u=>32+8.5*u,a=u=>129-100*u/s,l=(n?[...new Map(i.map(u=>[u.depth,u])).values()].sort((u,d)=>u.depth-d.depth):i).map(({depth:u,reading:d,pdd:h})=>{let f=h??d;return{x:o(u),y:a(f),title:u.toFixed(1)+" cm \xB7 "+f.toFixed(n&&!t?5:1)}});return`<svg class="plot" viewBox="0 0 302 168" role="img" aria-label="Synthetic ${r} by depth, ${l.length} recorded depths">
    <text x="10" y="16">${r}</text>
    <text x="159" y="162" text-anchor="middle">Depth (cm)</text>
    ${[0,.5,1].map(u=>`
      <path d="M32 ${a(u*s)}h255" stroke="#35485b"/>
      <text x="26" y="${a(u*s)+4}" text-anchor="end">${u*s}</text>`).join("")}
    ${[0,5,10,15,20,25,30].map(u=>`
      <text x="${o(u)}" y="144" text-anchor="middle">${u}</text>`).join("")}
    ${e==null?"":`<path d="M${o(e)} 23v106" stroke="#ffca73" stroke-dasharray="4 3"/>`}
    <polyline points="${l.map(u=>u.x+","+u.y).join(" ")}" fill="none" stroke="currentColor" stroke-width="2"/>
    ${l.map(u=>`<circle cx="${u.x}" cy="${u.y}" r="3.3" fill="currentColor" stroke="#0c1722"><title>${u.title}</title></circle>`).join("")}
  </svg>`}function Rn(i,e,t,n){let r=i*i/(t*t)+e*e/(n*n);return 1/(1+r*r)}function Rd(i,e,t){let n=i-Math.round(i/180)*180,r=e-Math.round(e/195)*195,s=.94+.115*Rn(n,r,74,85);if(e>=-745&&i<1005)return s;if(e>=-745)return s-.34*Rn(i-1155,e-55,80,135)-.38*Rn(i-1510,e+420,78,164)-.29*Rn(i-1104,e-139,40,34);let o=qi(i,e);if(!o)return s-.44*Rn(i-an.x,e-an.z,175,175)-.32*Rn(i-1945,e+802,320,55)-.32*Rn(i-991,e+1276,200,55);let{u:a,v:c}=yr(o,i,e),l=o.id==="simulation",u=t?.[o.index]??0;return s-.36*Rn(a-Mi(u),c-Si(u),41,36)-.29*Rn(a-607,c-218,39,36)-.36*Rn(a-225,c+258,106,56)-(l?.39*Rn(a-443,c,132,99):.35*Rn(a-578,c,94,160))}var Pd=`
uniform vec4 staffSteps;
float pool(vec2 delta, vec2 size) {
  vec2 uv = delta/size;
  float a = dot(uv,uv);
  return 1./(1.+a*a);
}
float roomLightAt(float light, vec2 q, float t, bool sim) {
  return light-.36*pool(q-mix(vec2(372.,-132.),vec2(462.,-180.),t),vec2(41.,36.))-.29*pool(q-vec2(607.,218.),vec2(39.,36.))
    -.36*pool(q-vec2(225.,-258.),vec2(106.,56.))
    -(sim ? .39*pool(q-vec2(443.,0.),vec2(132.,99.)) : .35*pool(q-vec2(578.,0.),vec2(94.,160.)));
}
float interiorLight(vec2 p) {
  float light = .94+.115*pool(p-round(p/vec2(180.,195.))*vec2(180.,195.),vec2(74.,85.));
  if (p.y >= ${-745}. && p.x < ${1005}.) return light;
  if (p.y >= ${-745}.) return light-.34*pool(p-vec2(1155.,55.),vec2(80.,135.))
    -.38*pool(p-vec2(1510.,-420.),vec2(78.,164.))-.29*pool(p-vec2(1104.,139.),vec2(40.,34.));
  vec2 q;
  ${Ft.map(({x:i,z:e,dx:t,dz:n,index:r,id:s})=>`
  q = mat2(${t}.,${-n}.,${n}.,${t}.)*(p-vec2(${i}.,${e}.));
  if (q.x>=0. && q.x<=680. && abs(q.y)<=${580/2}.)
    return roomLightAt(light,q,staffSteps[${r}],${s==="simulation"});`).join("")}
  return light-.44*pool(p-vec2(${an.x}.,${an.z}.),vec2(175.))
    -.32*pool(p-vec2(1945.,-802.),vec2(320.,55.))-.32*pool(p-vec2(991.,-1276.),vec2(200.,55.));
}`;function Fa(i,e){return i.geometry.attributes.position.usage===_i||e.intersectsObject(i)}function Id(i,e,t,n,r,s="standard"){let o=s==="low"?921600:s==="high"?3686400:18e5,a=r?o:n?3e5:s==="low"?o:23e5,l=Math.min(r?1.5:n?.78:2,t*1.3,Math.sqrt(a/Math.max(1,i*e)));return{width:Math.max(1,Math.round(i*l)),height:Math.max(1,Math.round(e*l)),scale:l}}function Ld(i){return JSON.stringify([i.g,i.c,i.x,i.y,i.z,i.rot,i.objects])}function Dd(i,e){for(let t of e){if(!i.length)break;let n=[],r=i.at(-1),s=t.distanceToPoint(r);for(let o of i){let a=t.distanceToPoint(o);s<0!=a<0&&n.push(r.clone().lerp(o,s/(s-a))),a>=0&&n.push(o),r=o,s=a}i=n}return i}function Fd(i,e,t){let n=0,r=1;for(let s of t){let o=s.distanceToPoint(i),a=s.distanceToPoint(e);if(o<0&&a<0||(o<0&&(n=Math.max(n,o/(o-a))),a<0&&(r=Math.min(r,o/(o-a))),n>=r))return null}return[n?i.clone().lerp(e,n):i,r<1?i.clone().lerp(e,r):e]}var Ud=`#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
uniform mat4 model, projectionView;
out vec3 world;
out float shade;
void main() {
  vec4 p = model * vec4(position, 1.);
  gl_Position = projectionView * p;
  world = p.xyz;
  vec3 n = normalize(mat3(model) * normal);
  float key = max(0., dot(n, vec3(-.45,.81,.37)));
  float rim = max(0., dot(n, vec3(.7,.44,-.55)));
  float spec = max(0., dot(n, vec3(-.65,.62,.44)));
  shade = .70 + .115*n.y + .35*key + .27*rim + .26*pow(spec,20.);
}`,dg=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec3 world;
in float shade;
uniform vec4 material;
uniform vec3 laser;
uniform bool lasersOn, lightOn;
uniform mat4 inverseBeam;
uniform vec4 jaws;
uniform vec2 tips[60];
uniform sampler2D entry;
uniform vec2 viewport, yaw;
uniform float focal, sad, floorY, roomLight;
out vec4 pixel;

${Pd}
bool illuminated(vec2 uv, float depth) {
  if (uv.x < jaws.x || uv.x > jaws.y || uv.y < jaws.z || uv.y > jaws.w) return false;
  float v = uv.y;
  int i = clamp(int(floor(v < -10. ? v+20. : v < 10. ? 30.+2.*v : v+40.)), 0, 59);
  if (uv.x < tips[i].x || uv.x > tips[i].y || tips[i].x >= tips[i].y) return false;
  // Same projection and near/far planes as the source pass, with a 0.23 cm bias.
  float z = (2400./2399.) * (1. - 1./(depth - .23));
  return z <= texture(entry, vec2(.5) + uv/42.).r;
}

void main() {
  float d = 1./gl_FragCoord.w;
  float unit = d/focal;
  float tag = material.w;
  vec2 screen = (gl_FragCoord.xy - viewport*.5)/focal;
  float light = roomLight * shade * (1. - min(.13,.065*dot(screen,screen)));
  vec2 xz = world.xz;
  if (world.y < floorY + 2.) {
    vec2 local = mat2(yaw.x,yaw.y,-yaw.y,yaw.x)*xz - vec2(0.,114.);
    vec2 base = xz + vec2(0.,119.);
    float b = dot(base*base,vec2(.00006,.0001));
    float c = dot(local,local)*.00026;
    light *= 1. - .54/(1.+b*b) - .56/(1.+c*c) - .14/(1.+dot(local*local,vec2(1.,.1))*.00032);
    light *= 1. - .10*min(1.,dot(xz,xz)/120000.);
    if (tag == 1.) {
      light *= interiorLight(xz);
      vec2 grid = abs(xz - round(xz/60.)*60.);
      light *= 1. - .095*max(0.,1.-min(grid.x,grid.y)/(.25+.9*unit));
    }
  }
  if (tag == 6.) light = roomLight;
  else if (world.y > 148. && world.y < 212.) light += .21*roomLight*smoothstep(148.,185.,world.y);
  vec3 rgb = material.rgb * (tag == 2. ? 1. : light);
  if (tag == 3. || tag == 4.) rgb += vec3(74.,36.,42.)*(tag == 3. ? .56 : .65);
  if (lightOn) {
    vec3 b = (inverseBeam * vec4(world,1.)).xyz;
    float depth = sad - b.y;
    if (depth > 54. && depth < 220.) {
      vec2 uv = vec2(b.x,-b.z)*sad/depth;
      if (illuminated(uv,depth)) {
        float crosshair = min(abs(uv.x),abs(uv.y)) < max(.05,.48*unit) ? .52 : 1.;
        rgb = (rgb*vec3(.35,.32,.23)+vec3(210.,128.,10.))*crosshair;
      }
    }
  }
  vec3 face = abs(cross(dFdx(world),dFdy(world)));
  if (lasersOn && world.x <= 405. && world.y > floorY + 2. && tag != 2.) {
    vec3 gap = abs(world - laser);
    if (face.x > 100.*(face.y+face.z)) gap.x = 1000.;
    if (face.y > 100.*(face.x+face.z)) gap.y = 1000.;
    if (face.z > 100.*(face.x+face.y)) gap.z = 1000.;
    float r = min(gap.x,min(gap.y,gap.z))/max(.055,unit);
    if (r < 5.) {
      float a = clamp(1.22-r,0.,1.);
      float glow = .55/(1.+2.*r*r);
      rgb = rgb*(1.-a*vec3(.86,0.,.45)) + vec3(12.*a,200.*(a+glow),88.*(a+glow));
    }
  }
  pixel = vec4(rgb/255.,1.);
}`,hg=`#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec4 tint;
layout(location=2) in float distanceAlong;
out vec4 color;
out float offset;
void main() {
  gl_Position = vec4(point,1.);
  color = tint;
  offset = distanceAlong;
}`,pg=`#version 300 es
precision highp float;
in vec4 color;
in float offset;
out vec4 pixel;
void main() {
  if (mod(offset,10.) >= 5.) discard;
  pixel = color;
}`;function hu(i,e,t){let n=i.createProgram();for(let[s,o]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,t]]){let a=i.createShader(s);i.shaderSource(a,o),i.compileShader(a),i.attachShader(n,a),i.deleteShader(a)}if(i.linkProgram(n),!i.getProgramParameter(n,i.LINK_STATUS)){let s=i.getAttachedShaders(n).map(o=>i.getShaderInfoLog(o));throw new Error(i.getProgramInfoLog(n)+s.join(`
`))}let r={};for(let s=0;s<i.getProgramParameter(n,i.ACTIVE_UNIFORMS);s++){let{name:o}=i.getActiveUniform(n,s);r[o.split("[")[0]]=i.getUniformLocation(n,o)}return{handle:n,uniforms:r}}function Ua(i,e,t,n=0,r=0){i.enableVertexAttribArray(e),i.vertexAttribPointer(e,t,i.FLOAT,!1,n,r)}function mg(i,e){let t=i.createVertexArray();i.bindVertexArray(t);let{position:n,normal:r}=e.attributes,s=[];for(let[a,c]of[n,r].entries()){let l=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,l),i.bufferData(i.ARRAY_BUFFER,c.array,c.usage),c.usage===_i&&s.push({data:c,buffer:l,version:c.version}),Ua(i,a,3)}let o=e.index;return o?(i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ELEMENT_ARRAY_BUFFER,o.array,i.STATIC_DRAW),{vao:t,dynamic:s,count:o.count,type:o.array instanceof Uint32Array?i.UNSIGNED_INT:i.UNSIGNED_SHORT}):{vao:t,dynamic:s,count:n.count}}function gg(i,e){let{handle:t}=hu(i,hg,pg),n=i.createVertexArray(),r=i.createBuffer();i.bindVertexArray(n),i.bindBuffer(i.ARRAY_BUFFER,r),Ua(i,0,3,32),Ua(i,1,4,32,12),Ua(i,2,1,32,28);let s=[];function o(c,l,u,d,h,f,p,m,g){let x=Math.hypot(d-c,h-l);if(!x)return;let v=Math.max(1,m)/2,b=(h-l)*v/x,y=(c-d)*v/x,S=(p.length===7?p+"ff":p).slice(1).match(/../g).map(A=>parseInt(A,16)/255);for(let A of[1,-1,2,2,-1,-2]){let I=Math.abs(A)===2,C=(I?d:c)+Math.sign(A)*b,D=(I?h:l)+Math.sign(A)*y,k=2400/2399*(1-1.002/(I?f:u));s.push(2*C/i.canvas.width-1,1-2*D/i.canvas.height,2*k-1,...S,g&&I?x:0)}}function a(){s.length&&(i.useProgram(t),i.bindVertexArray(n),i.bindBuffer(i.ARRAY_BUFFER,r),i.bufferData(i.ARRAY_BUFFER,new Float32Array(s),i.STREAM_DRAW),i.disable(i.CULL_FACE),i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.depthMask(!1),e.calls++,e.triangles+=s.length/24,i.drawArrays(i.TRIANGLES,0,s.length/8),i.depthMask(!0),i.disable(i.BLEND),i.enable(i.CULL_FACE),s.length=0)}return{line:o,flush:a}}function Bd(i,e,t,n){let r=hu(i,Ud,dg),s=hu(i,Ud,`#version 300 es
void main() {}`),o=gg(i,n),a=i.getExtension("EXT_disjoint_timer_query_webgl2"),c=null,l=!1;function u(){if(!(!a||!n.enabled)){if(c){let A=i.getParameter(a.GPU_DISJOINT_EXT);if(!A&&!i.getQueryParameter(c,i.QUERY_RESULT_AVAILABLE))return;n.gpu=A?null:i.getQueryParameter(c,i.QUERY_RESULT)/1e6,i.deleteQuery(c)}c=i.createQuery(),i.beginQuery(a.TIME_ELAPSED_EXT,c),l=!0}}let d=0,h=new Map,f=new Le,p=new Float32Array(120),m=768,g=i.createFramebuffer(),x=i.createTexture();if(i.bindTexture(i.TEXTURE_2D,x),i.texStorage2D(i.TEXTURE_2D,1,i.DEPTH_COMPONENT24,m,m),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST),i.bindFramebuffer(i.FRAMEBUFFER,g),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,x,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw new Error("Optical depth buffer unavailable");i.enable(i.DEPTH_TEST),i.enable(i.CULL_FACE),i.clearColor(38/255,51/255,69/255,1);function v(A,I,C){A.traverseVisible(D=>{if(!D.isMesh||C&&!Fa(D,C))return;let{geometry:k,userData:O}=D;h.has(k)||(h.set(k,mg(i,k)),d+=k.attributes.position.array.byteLength+k.attributes.normal.array.byteLength+(k.index?.array.byteLength??0));let X=h.get(k);for(let E of X.dynamic)E.version!==E.data.version&&(i.bindBuffer(i.ARRAY_BUFFER,E.buffer),i.bufferSubData(i.ARRAY_BUFFER,0,E.data.array),E.version=E.data.version);if(n.calls++,n.triangles+=X.count/3,I.material&&n.visible++,i.bindVertexArray(X.vao),i.uniformMatrix4fv(I.model,!1,D.matrixWorld.elements),I.material){let E=O.c;i.uniform4f(I.material,E>>16,E>>8&255,E&255,t[O.tag]||0)}X.type?i.drawElements(i.TRIANGLES,X.count,X.type,0):i.drawArrays(i.TRIANGLES,0,X.count)})}let b;function y(A,I,C,D,k,O){u();let{width:X,height:E}=i.canvas;A.light&&b!==D&&(i.bindFramebuffer(i.FRAMEBUFFER,g),i.viewport(0,0,m,m),i.clear(i.DEPTH_BUFFER_BIT),i.useProgram(s.handle),f.makePerspective(-.21,.21,.21,-.21,1,2400).multiply(k),i.uniformMatrix4fv(s.uniforms.projectionView,!1,f.elements),v(e.setup,s.uniforms),b=D),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,X,E),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.useProgram(r.handle);let T=r.uniforms;f.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),i.uniformMatrix4fv(T.projectionView,!1,f.elements),i.uniformMatrix4fv(T.inverseBeam,!1,Rt(A).invert().elements),i.uniform2f(T.viewport,X,E),i.uniform2f(T.yaw,Math.cos(A.rot*te),Math.sin(A.rot*te)),i.uniform1f(T.focal,C),i.uniform1f(T.sad,je),i.uniform1f(T.floorY,ye),i.uniform1f(T.roomLight,n.lighting),n.steps&&i.uniform4fv(T.staffSteps,n.steps),i.uniform3fv(T.laser,Ns(A).toArray()),i.uniform1i(T.lasersOn,A.laser),i.uniform1i(T.lightOn,A.light),i.uniform4f(T.jaws,A.x1,A.x2,A.y1,A.y2),A.leaves.forEach((B,j)=>p.set(B,j*2)),i.uniform2fv(T.tips,p),v(e.root,T,O)}function S(){o.flush(),n.bytes=d+m*m*4,l&&i.endQuery(a.TIME_ELAPSED_EXT),l=!1}return{render:y,line:o.line,flush:S}}var xg={A:"062046 1333",B:"06003041423303 3344453606",C:"4130100105163645",D:"06002041453606",E:"40000646 0333",F:"060040 0333",G:"41301001051636454323",H:"0006 4046 0343",I:"0040 2026 0646",J:"4045361605",K:"0006 4004 2246",L:"000646",n:"0206 0312324346",M:"0600234046",N:"06004640",O:"103041453616050110",P:"06003041423303",Q:"103041453616050110 2446",R:"06003041423303 2346",S:"413010010213334445361605",T:"0040 2026",U:"000516364540",V:"002640",W:"0016233640",X:"0046 4006",Y:"002340 2326",Z:"00400646",0:"103041453616050110",1:"112026 0646",2:"01103041420646",3:"004023334445361605",4:"36300444",5:"400003334445361605",6:"413010010516364544331303",7:"004016",8:"13334241301001021304051636454433",9:"051636454130100102133342","<":"300336 0343",">":"104316 0343"};function at(i,e){let t=[];for(let[s,o,a,c,l,u=1]of e)for(let d=0;d<s.length;d++){if(s[d]===" ")continue;let h=6*d-s.length*3+1;for(let f of xg[s[d]].split(" "))for(let p=2;p<f.length;p+=2){let y=function(S,A){let I=S+(2*S-1)*b*.6;t.push(o,a+l*(3-g-I*v-A*b*x),c+l*u*(h+m+I*x-A*b*v))},m=+f[p-2],g=+f[p-1],x=f[p]-m,v=f[p+1]-g,b=.46/Math.hypot(x,v);y(0,-1),y(0,1),y(1,1),y(0,-1),y(1,1),y(1,-1)}}let n=new ct;n.setAttribute("position",new qe(t,3)),n.computeVertexNormals();let r=new Ct(n,null);return r.userData={c:15727871,tag:"lit"},i.add(r),r}function ai(i,{box:e,cyl:t,group:n,batchMarks:r},s,o,a,c,l=240){let u=n(i),d=n(u);e(d,5662568,0,0,0,248,114,5),e(d,14265978,0,0,2,246,112,4),e(d,11985649,0,0,4,238,104,1),t(d,16768154,53,21,5,19,1,"z");for(let f=-1;f<=1;f++)e(d,16773851,-62+23*f,28-f*6,5,38-f*10,2,1),e(d,14727046,f*81,0,10,2,108,2);r(d,0);let h=[[8367296,[9,17,7,12,30,20,10,4,9,-2,1,11,19]],[5409688,[17,7,2,-5,3,11,2,-5,-10,1,3,8,2]],[2975090,[-4,-2,-7,-12,-15,-14,-8,-11,-14,-9,-6,3,7]],[7716798,Array(13).fill(-17)],[2578272,[-22,-24,-28,-34,-37,-42,-46,-43,-33,-28,-23,-16,-8]]];for(let[f,[p,m]]of h.entries()){let g=[];for(let b=0;b<12;b++){let y=-119+238*b/12,S=y+238/12,A=6+f*.5;g.push(y,-52,A,S,-52,A,y,m[b],A,S,-52,A,S,m[b+1],A,y,m[b],A)}let x=new ct;x.setAttribute("position",new qe(g,3)),x.computeVertexNormals();let v=new Ct(x,null);v.userData.c=p,u.add(v)}u.scale.setScalar(l/240),u.rotation.y=c,u.position.set(s,o,a)}function is(i,{group:e,cyl:t,mesh:n,batchMarks:r},s,o){let a=e(i);t(a,14537920,0,24,0,17,48,"y",23),t(a,5067072,0,48,0,21,1);for(let c=0;c<15;c++){let l=c%3,u=c*2.4,d=9+l*5,h=n(a,"sphere",[1,6,4],[4621176,6658401,3503464][l],d*Math.cos(u),85-l*6,d*Math.sin(u));h.scale.set(2,43-l*5,10),h.rotation.set(0,-u,-.24-l*.22,"YXZ")}r(a,0),a.position.set(s,ye,o)}function Ba(i,e,t,n,r,s=320){e(i,9203288,t,30,n,4,s,r);for(let o=5;o<r;o+=10)e(i,14727562,t-3,30,n+o-r/2,4,s,7)}function pu(i,e,t){let n=[],r=[];for(let[c,l,u,d=0,h=0]of t)for(let f=0;f<16;f++){let p=f*2*Math.PI/16,m=n.length/3;if(n.push(d+l*Math.sin(p),c,h+u*Math.cos(p)),m<16)continue;let g=f===15?m-f:m+1;r.push(m-16,g-16,m,m,g-16,g)}let o=new ct;o.setAttribute("position",new qe(n,3)),o.setIndex(r),o.computeVertexNormals();let a=new Ct(o,null);a.userData={c:e},i.add(a)}var Na=16120057,Nd=2111048,to=1057841;function ka(i,{group:e,box:t,cyl:n,mesh:r,batchMarks:s},o,a,c,l=-.91,u){let d=e(i),h=e(d),f=e(d),p=u==="office"?Nd:3167334,m={planning:9526853,office:14196599,dosimetry:15580048}[u]??12222297,g={office:7432548,dosimetry:7882539}[u]??3548714;function x(A,I,C,D,k,O,X,E){let T=r(A,"sphere",[1,12,8],I,C,D,k);return T.scale.set(O,X,E),T}function v(A,I,C,D){let k=new _(...I).sub(new _(...A)),O=new _(...A).addScaledVector(k,.5);n(h,m,...O.toArray(),C,k.length(),"y",D).quaternion.setFromUnitVectors(new _(0,1,0),k.normalize())}let b=[],y=u==="office"||u==="planning";pu(h,c,[[78,1,1],[79,21,14],[86,21,14],[106,17,12],[122,21,14],[130,22,12],[135,21,11],[140,7,7],[141,1,1]]),n(h,m,0,141,0,6,11);for(let A of[-1,1]){let I=e(d);b.push(I);let C=A*12,D=A*3;t(I,9216426,C,2.5-83,4+D,13,4,26,1.8),x(I,Na,C,-77,4+D,7,6,13),pu(I,p,[[-75,7,8,C,D],[-70,8,9,C,D],[-39,7,9,A*10,1],[-34,8,10,A*10,1],[0,10,12,A*10]]),s(I,0),I.position.y=83;let k=[A*24,105,y?5:0],O=y?[A*15,106,26]:[A*22,83,5];v([A*21,128,0],k,6,5),x(h,m,...k,5.1,5.1,5.1),v(k,O,5,3.6),x(h,m,O[0],O[1]-(y?0:5),O[2],3.6,6,4),pu(h,c,[[115,7,8,A*23,2],[129,8,9,A*21],[135,6,7,A*20],[137,1,1,A*18]]),t(h,Nd,A*4,132,11.8,2,15,2).rotation.z=-A*.6,t(h,c,A*10,94,11,12,13,2,1).rotation.y=A*.35,t(h,p,A*10,100,12,12,1,1).rotation.y=A*.35,x(f,m,A*9,1,0,2,3,2),x(f,to,A*3.95,3.2,9.25,1,.99,.78),t(f,g,A*4,5.6,9,4.6,.68,.8).rotation.z=-A*.1,t(f,Na,A*8,-1,6,1,1.4,11).rotation.y=-A*.31}if(y){let A=e(h,0,111,27);A.rotation.x=.42,t(A,to,0,0,0,29,19,2,1),t(A,5203577,0,0,1,27,17,1),t(A,Na,0,0,2,5,3,.2)}if(t(h,Na,-10,120,13,7,10,1,.4).rotation.y=-.32,t(h,15313994,-10,123,13.6,7,2,1).rotation.y=-.32,x(f,m,0,0,0,10,13,10.6),x(f,g,0,6,-2,10.7,9,11),x(f,g,-4,10,4,6.5,4.2,6).rotation.z=.25,(u==="simulation"||u==="dosimetry")&&x(f,g,0,12,-9,7,7,7),y){t(f,to,0,5,10.6,18,.7,.74);for(let A of[-1,1]){for(let I of[1,9])t(f,to,A*I,3,10.6,.7,4,.74);t(f,to,A*5,1,10.6,8,.7,.74)}}x(f,13362413,0,-4,7,9,6,5.4);for(let A of[-3,-5])t(f,10076110,0,A,12.2,10,.45,.3);s(h,0),s(f,0),f.position.y=157,d.position.set(o,ye,a),d.rotation.y=l;let S=new _;return d.userData.lookAtVisitor=(A,I)=>{let C=I?.phase??0,D=Math.min(1,5*C,5*(1-C)),k=Math.max(0,Math.min(1,(C-.2)/.6)),O=.29*Math.sin(2*Math.PI*k);b[0].rotation.x=O,b[1].rotation.x=-O;let X=I&&I.to>I.from?2.06:-1.08;d.rotation.y=l+D*(X-l),d.position.y=ye-83*(1-Math.cos(O)),S.copy(A).sub(d.position);let E=Math.atan2(S.x,S.z)-d.rotation.y,T=Math.atan2(Math.sin(E),Math.cos(E)),B=S.length(),j=(1-D)*Math.min(1,Math.max(0,(420-B)/160))*Math.min(1,Math.max(0,2.3-Math.abs(T)));f.rotation.y=Math.max(-.75,Math.min(.75,T))*j,f.rotation.x=(y?.34:0)*(1-j)+j*Math.atan2(157-S.y,Math.max(100,Math.hypot(S.x,S.z))),d.updateMatrixWorld()},d}var Pn=15134703,Ei=2176587,In=14858635,Od=7967128,Sr=2262655;function vg(i,{group:e,cyl:t,mesh:n,batchMarks:r}){let s=e(i),o=an.radius;t(s,Ei,0,17,0,o-16,34),t(s,In,0,38,0,o,10),t(s,Pn,0,57,0,94,32,"y",101),t(s,5457468,0,74,0,94,3),t(s,7885884,0,149,0,14,156,"y",8);for(let a=0;a<9;a++){let c=a*2.4,l=232+a%3*31,u=e(s,0,l-82,0);u.rotation.y=c;let d=t(u,7885884,40,32,0,6,111,"y",3);d.rotation.z=-.9;for(let h=0;h<4;h++){let f=n(u,"sphere",[1,9,6],[3307874,5149799,8632675,6465897][h],65+24*Math.cos(a+h*2),65+11*h,35*Math.sin(h*2));f.scale.set(61-h*4,35,45),f.rotation.z=.28}}for(let a=0;a<26;a++){let c=a*2.4,l=n(s,"sphere",[1,6,4],a%2?3703664:8827998,65*Math.cos(c),87,65*Math.sin(c));l.scale.set(11,25+a%4*4,18),l.rotation.set(0,-c,-.64,"YXZ")}r(s,0),s.position.set(an.x,ye,an.z)}function kd(i,{box:e,group:t},n,r,s,o){let a=t(i,n,ye,r);a.rotation.y=o,e(a,Ei,0,15,0,s*64,30,59),e(a,In,0,31,0,s*64+4,7,65);for(let c=0;c<s;c++){let l=64*(c-(s-1)/2);e(a,Sr,l,42,4,63,16,58,3),e(a,5285528,l,67,-24,63,65,15,3)}for(let c of[-1,1])e(a,In,c*(s*32+3),46,0,6,33,65)}function zd(i,e,t,n){let{group:r,box:s,batchMarks:o}=n,a=r(e);s(i,13885146,1940,ye-.9,-1665,2530,2,1840,0,"floor"),s(a,Pn,1020,202,-1035,690,8,580),s(a,Pn,675,35,-1035,10,330,580),s(a,Pn,1020,35,-1318,690,330,4),s(a,Pn,1765,35,-751,1520,330,10),s(a,Sr,1765,-86,-758,1520,86,6),s(a,In,1765,-42,-763,1520,6,12);let c=r(t);for(let h of[-1760,-890]){s(c,Pn,2525,35,h,10,330,290),s(c,Sr,2518,-86,h,6,86,290),s(c,In,2513,-42,h,9,6,290);for(let f=-11;f<=11;f++)s(c,In,2517,76,h+f*11,8,229,6)}kd(a,n,991,-1276,6,0),ai(e,n,1123,37,-1316,0,288),kd(c,n,1945,-802,10,Math.PI);for(let h=-3;h<=3;h++){let f=1945+145*h;s(c,Od,f,57,-758,145,194,6),s(c,12051707,f,57,-763,137,186,5,0,"fixture"),s(c,14742779,f,30,-766,137,124,3,0,"fixture");for(let p=0;p<6;p++){let m=22+(p*29+h*37+125)%52;s(c,p%2?10206674:12113119,f+p*22.5-56,-35+m/2,-769,22.5,m,3,0,"fixture")}s(c,Pn,f,88,-772,141,5,4),s(c,In,f,-36,-775,145,5,17)}let l=r(c,an.x,0,an.z);s(l,13036281,0,328,0,1160,8,1160,0,"fixture");for(let h of[-1,1]){s(l,Pn,h*580,261,0,10,130,1160),s(l,Pn,0,261,h*580,1160,130,10),s(l,Ei,h*565,201,0,32,15,1160),s(l,Ei,0,201,h*565,1160,15,32),s(l,16772296,h*548,201,0,5,6,1100,0,"fixture"),s(l,16772296,0,201,h*548,1100,6,5,0,"fixture");for(let f=-10;f<=10;f++)s(l,In,h*570,266,f*54,14,115,12),s(l,In,f*54,266,h*570,12,115,14)}for(let h=-4;h<=4;h++)s(l,In,136*h,306,0,18,38,1160),s(l,Pn,0,319,136*h,1160,8,8),s(l,16774363,136*h,286,0,7,3,1070,0,"fixture");for(let h=0;h<8;h++)s(a,In,712+h*86,187,-1035,13,22,580),s(a,16774363,712+h*86,174,-1035,8,4,548,0,"fixture");let u=(h,f,p,m)=>s(a,Sr,h,ye+.26,f,p,.18,m);u(813,-870,6,250),u(1524,-995,1428,6),u(1945,-1615,1160,6);for(let h of[1655,2235])u(h,-1450,6,904);u(2380,-1325,290,6);let d=r(a,844,44,-1312);return d.rotation.y=Math.PI/2,s(d,Ei,0,0,0,9,112,228),s(d,Sr,-6,48,0,3,8,228),at(d,[["ATRIUM  >",-6,15,0,3.3],["04 TO 07",-6,-24,0,2.1]]),s(a,Ei,1359,128,-1035,9,52,261),at(a,[["< 01 TO 03",1365,128,-1035,3.2,-1]]),o(a,0),o(c,0),vg(t,n),yg(e,n)}function yg(i,{group:e,box:t,cyl:n,batchMarks:r}){let s=e(i,1190,44,-769);s.rotation.y=Math.PI;let o=e(s);t(o,Ei,0,0,0,253,148,7),t(o,In,-48,-13,5,138,98,4);for(let h=0;h<3;h++){let f=-92+h*44;t(o,Pn,f,-13,9,38,74,2),t(o,Sr,f,12,11,29,8,2);for(let p=0;p<5;p++)t(o,Od,f,-1-p*8,11,29,2,2)}let a=e(o,-48,53,5);a.rotation.y=Math.PI/2,at(a,[["ROUNDS",0,0,0,3]]),n(o,Pn,72,0,7,45,6,"z");for(let h=0;h<12;h++){let f=e(o,72,0,11);f.rotation.z=h*Math.PI/6,t(f,Ei,0,38,0,2,7,1)}r(o,0);function c(h,f,p){let m=e(s,72,0,p);return t(m,f,0,h/2,0,4,h,2),m}let l=c(23,Ei,13),u=c(34,Sr,16);l.name="round-hour",u.name="round-minute";let d;return(h=480)=>{h!==d&&(d=h,l.rotation.z=-h*Math.PI/360,u.rotation.z=-h*Math.PI/30,l.updateMatrixWorld(!0),u.updateMatrixWorld(!0))}}var Lt=15134703,en=2176587,Ci=14858635,tn=7967128,Oa=927287;function _g(i,{box:e,cyl:t,group:n,batchMarks:r,display:s},{id:o,color:a}){let c,l=n(i);e(l,en,585,-87,0,96,84,256),e(l,o==="planning"?tn:o==="dosimetry"?Lt:Ci,579,-50,0,110,7,266);for(let u of[-89,89]){for(let h=0;h<3;h++)e(l,Lt,536,-68-h*24,u,4,22,66),e(l,tn,533,-62-h*24,u,3,3,22);e(l,tn,578,-45,u,30,3,45),e(l,en,584,-31,u,5,28,10);let d=o==="planning";if(e(l,en,576,-3,u,7,d?69:49,d?114:78),e(l,Oa,572,-3,u,2,d?64:44,d?108:72),o==="planning"){for(let f=-3;f<=3;f++)e(l,en,571,-3+8*f,u,1,.75,102),e(l,en,571,-3,u+12*f,1,58,.75);t(l,tn,570,-4,u+4,15,1,"x"),t(l,Oa,569,-4,u+4,13,1,"x");let h=n(l,568,-4,u);h.rotation.x=u>0?Math.PI/3:0;for(let f of[-1,1])e(h,8451547,0,12*f,0,1,1,28),e(h,8451547,0,0,14*f,1,25,1);e(l,Ci,567,-4,u,1,1,50),e(l,Ci,567,-4,u,1,34,1)}else if(o==="dosimetry"&&u<0){at(i,[["CHARGE",570,10,u,1.15],["nC",570,-18,u,1]]);let h=n(i,570,-20,u);h.rotation.y=-Math.PI/2,h.scale.setScalar(3);let f=s(h);c=p=>f(p.lastCharge)}else if(e(l,a,570,14,u,2,4,68),o==="office")for(let h=0;h<4;h++)e(l,h===0?Ci:6540481,570,6-8*h,u-28,1,5,5),e(l,tn,570,6-8*h,u-1-3*h,1,3,40-6*h);else for(let h=0;h<11;h++){let f=6+20*Math.sin((h+1)*.25);e(l,h===4?Ci:6540481,570,-21+f*.5,u-29+5.8*h,1,f,4)}}e(l,en,544,-45,0,19,3,55);for(let u=-2;u<=2;u++)e(l,tn,544+u*3,-43,0,2,1,51);e(l,tn,605,-39,0,42,15,53),e(l,Oa,583,-39,-6,3,10,33);for(let u=0;u<3;u++)e(l,a,581,-39,14+u*4,2,4,2);if(o==="office")for(let u of[-1,1]){let d=n(l,548,-43,50*u);d.rotation.y=u*.12,e(d,en,0,0,0,27,6,32),e(d,Lt,0,3,0,24,2,29),e(d,a,8,4,0,3,1,26);for(let h=0;h<4;h++)e(d,tn,4-h*3,4,0,1,1,23)}if(e(l,en,609,7,-125,4,108,4),e(l,Lt,579,60,-125,65,6,12),e(l,16774868,579,56,-125,60,2,10,0,"fixture"),o==="dosimetry")for(let u=0;u<2;u++){let d=-22+20*u;e(l,Lt,604,d,0,42,19,58),e(l,en,582,d,-7,2,12,34),t(l,tn,580,d,18,6,8,"x");for(let h=0;h<4;h++)t(l,h%2?Oa:a,580,d,-19+h*8,2,5,"x")}return r(l,0),c}function bg(i,e,t,n){let{group:r,box:s,batchMarks:o}=e,a=r(i,t.x,0,t.z);a.rotation.y=Math.atan2(-t.dz,t.dx),a.name=t.id;let c=r(a),l=r(c),u=r(a),d=new vn().setFromCenterAndSize(new _(t.x,-10,t.z),new _(t.dx?26:232,250,t.dz?26:232)),{color:h,sign:f}=t;s(l,Lt,340,35,-290,680,330,8),s(l,Lt,340,35,284,680,330,2),s(l,10337727,340,-90,282,680,80,2),s(l,Lt,680,35,0,8,330,580);for(let x of[-1,1])s(l,Ci,340,-48,x*279,680,6,5),s(l,en,340,-122,x*279,680,12,6),s(l,tn,340,174,x*279,680,9,6),s(l,16774111,340,176,x*275,680,5,3,0,"fixture");s(l,10337727,340,-90,-284,680,80,6),s(l,Lt,340,202,0,680,8,580);for(let x of[-1,1])s(u,Lt,0,35,x*201,10,330,180),s(u,10074810,0,-90,x*201,13,80,180),s(u,en,0,-122,x*201,14,14,180),s(u,h,0,-9,x*111,19,241,9);s(u,Lt,0,154,0,10,91,222),s(u,en,0,107,0,19,10,231),s(u,h,0,132,0,15,33,230),o(u,0);for(let x of[110,340,570])for(let v of[-175,0,175])s(l,tn,x,196,v,115,4,58),s(l,16776694,x,193,v,110,3,54,0,"fixture");for(let x=-2;x<=2;x++)s(l,12898512,340,197,116*x,680,2,1),s(l,12898512,340+136*x,197,0,1,2,580);if(t.id!=="simulation")for(let x of[-1,1]){let v=x*223;s(l,tn,673,44,v,7,196,89),s(l,13429498,668,44,v,4,188,82,0,"fixture"),s(l,15398647,666,2,v,2,104,82,0,"fixture");for(let b=0;b<7;b++){let y=19+(b*19+x*7+17)%46;s(l,b%2?11389916:12704226,664,-49+y/2,v-34+b*11,2,y,11,0,"fixture")}s(l,Lt,662,53,v,3,4,83),s(l,Lt,661,42,v,4,185,3);for(let b=0;b<5;b++)s(l,Lt,662,136-b*9,v,7,5,82);s(l,Ci,661,-53,v,25,6,94)}let p=t.id==="simulation"||t.id==="dosimetry"?154:107;if(t.id==="planning"){s(l,en,672,30,0,6,320,350);for(let x=-7;x<=7;x++)s(l,tn,668,30,x*22,2,320,1);s(l,15071743,664,74,0,4,4,308,0,"fixture")}else if(t.id==="dosimetry"){s(l,tn,672,30,0,6,320,350);for(let x=0;x<2;x++){s(l,Lt,640,12+x*49,0,62,5,315);for(let v=0;v<7;v++){let b=v*44-132,y=29+x*49;s(l,en,643,y,b,53,30,41),s(l,Lt,616,y,b,2,9,25),s(l,h,615,y,b-9,2,9,7)}}}else Ba(l,s,674,0,350);s(l,h,665,p,0,6,40,308),s(l,Ci,225,-32,-258,176,194,46);for(let x=0;x<4;x++){let v=-102+x*46;s(l,en,225,v,-234,167,40,3);for(let b=0;b<15;b++){let y=22+(x*3+b*7)%16;b%6!==5&&(s(l,[tn,Lt,h,Ci][(x+b)%4],149+b*11,v-20+y/2,-229,10,y,11),s(l,Lt,149+b*11,v-10,-223,6,3,2))}}o(l,0),at(a,[[f,-8,132,0,2.6]]),at(c,[[f,661,p,0,3.2]]);let m=r(c);m.name=t.id+"-contents",is(m,e,607,218),ai(m,e,494,38,-281,0,265);let g=n(m,e,Mi(0),Si(0),h,-.91,t.id);if(t.id==="simulation"){let x=Vf(m,e);return{room:a,inside:c,doorway:d,contents:m,colleague:g,update:v=>x(v.simulation)}}return{room:a,inside:c,doorway:d,contents:m,colleague:g,update:_g(m,e,t)}}function Vd(i,e,t){let n=e.group(i),r=e.group(n),s=e.group(n);s.name="atrium-court";let o=zd(n,r,s,e),a=Ft.map(l=>bg(n,e,l,t)),c=new _;return(l,u,d)=>{let h=l.z<-265?-520:-225;if(n.visible=l.z<-745||l.x<1005||(l.x-1005)*(h- -745)<=(l.z-h)*330,!n.visible)return;let f=qi(l.x,l.z),p=f&&d&&!d.intersectsBox(a[f.index].doorway);r.visible=!p,r.visible&&o(u.shiftMinutes),s.visible=!p&&(l.z<-745||(1005-l.x)*580>=(l.z- -745)*360);for(let m=0;m<a.length;m++){let{u:g,v:x}=yr(Ft[m],l.x,l.z),{room:v,inside:b,doorway:y,contents:S,colleague:A,update:I}=a[m];if(v.visible=s.visible||f===Ft[m],!v.visible||(b.visible=f===Ft[m]||!d||d.intersectsBox(y),!b.visible))continue;let C=116+(116+580/2)*Math.max(0,-g)/250;if(S.visible=Math.abs(x)<=(g>=0?580/2:C),S.visible){let D=u.routes?.position(v.name)??0,k=u.routes?.trip;A.position.set(Mi(D),ye,Si(D)),A.userData.lookAtVisitor(c.set(g,l.y,x),k?.room===v.name?k:null),I?.(u)}}return p}}var He=1584192,Mn=793643,un=5203577,Ri=8625069,Ln=14872306,ci=14871528,nn=1215894,ss=5435343,li=14721098,rs=4423343,jn=-90,Ve=215,mu=65,no=745;function Hd(i,e){let{group:t,box:n,batchMarks:r,phantom:s,display:o,cyl:a}=e,c=t(i,Kt,0,ht);n(c,13162197,855,ye-.9,110.5,900,2,1051,0,"floor");let l=t(c);n(l,15069167,855,202,110.5,900,8,1051);let u=Vd(i,e,ka),d=ka(c,e,844,469,5729702,-2.85),h=new _;n(l,ci,1085,35,-415,680,330,8),n(l,9812154,1085,-89,-415,680,81,12);for(let E of[636])n(l,ci,855,35,E,900,330,8),n(l,9812154,855,-89,E,900,81,12),n(l,nn,855,-49,E,900,5,13),n(l,He,855,ye+6,E,900,12,14);n(l,ci,1305,35,110.5,8,330,1051),n(l,ci,1025,35,mu,560,330,9),n(l,10534080,1025,-90,mu,560,80,14),n(l,Ln,1025,-48,mu,560,4,15);function f(E,T,B){let j=(T+B)/2,q=B-T;n(l,ci,E,35,j,8,330,q),n(l,9156025,E,-89,j,10,81,q),n(l,Ln,E,-48,j,13,5,q),n(l,He,E,-124,j,14,11,q),n(l,un,E,174,j,10,11,q)}f(416,-415,127.5),f(416,297.5,636),f(no,-415,-190),f(no,10,115),f(no,315,636);for(let[E,T,B,j]of[[416,212.5,170,nn],[no,jn,200,li],[no,Ve,200,rs]]){n(l,ci,E,147,T,8,106,B),n(l,He,E,96,T,14,10,B+14),n(l,j,E,116,T,14,25,B+14);for(let q of[-1,1])n(l,He,E,-18,T+q*B/2,14,222,9),n(l,j,E,-18,T+q*B/2,15,222,3)}n(l,He,738,24,61,7,93,99),n(l,He,738,90,61,7,31,99),n(l,1410174,734,90,19,2,18,6),n(l,1410174,553,ye+.22,-254,6,.18,322);for(let[E,T]of[[52,li],[24,rs],[-4,nn]])n(l,T,734,E,19,2,18,6);for(let[E,T,B]of[[547,jn,li],[580,Ve,rs]])n(l,B,E,ye+.22,(T+164)/2,6,.18,Math.abs(T-164)+6),n(l,B,(E+928)/2,ye+.22,T,928-E,.18,6),n(l,B,925,ye+.22,T,5,.18,38);n(l,nn,492,ye+.22,187,174,.18,6);for(let E=0;E<8;E++){let T=-350+E*133;n(l,Ri,855,197,T,900,2,1.2);for(let B of[575,882,1163])n(l,Ri,B,196,T,67,4,84),n(l,16777215,B,193,T,62,3,78,0,"fixture")}for(let E of[450,705,982,1240])n(l,Ri,E,197,110,1.2,2,1051);Ba(l,n,1295,477,260);for(let E=0;E<4;E++){let T=840+E*115;n(l,14861988,T,-86,603,114,83,52),n(l,Ln,T,-43,602,115,4,56);for(let B of[-1,1])n(l,13015150,T+B*28,-86,576,55,79,2),n(l,He,T+B*7,-68,574,2,15,3)}r(l,0),ai(c,e,1010,49,626,Math.PI,335);let p=t(c);n(p,He,751,42,459,4,97,178),n(p,12094564,754,42,459,3,91,172);for(let[E,T]of[Ln,16772538,13430258,Ln].entries()){let B=399+E*40,j=E%2?49:36;n(p,T,756,j,B,1,48,33),n(p,nn,757,j+17,B,1,4,27);for(let q=0;q<5;q++)n(p,Ri,757,j+9-q*5,B+q%2*3,1,1,26-q%2*6);n(p,He,758,j+24,B,3,5,7)}r(p,0),ai(c,e,1138,54,-404,0,195),ai(c,e,570,27,624,Math.PI,236),is(c,e,1243,558),is(c,e,476,570),is(c,e,1248,-355),at(c,[["< 04 TO 07",733,90,66,1.28],["02  STORAGE",737,116,jn,1.86],["03  CONTROL",737,116,Ve,1.86],["< STORAGE",733,52,67,1.35],["CONTROL >",733,24,67,1.35],["01 VAULT",733,-4,67,1.35]]);let m=t(c,260,0,0),g=t(m);for(let E of[-181,jn,1]){n(g,3690594,1031,2,E,12,259,89);for(let T of[-109,-64,-18,43,99])if(n(g,Ri,997,T,E,77,4,88),n(g,He,957,T,E,3,5,88),T===-109)for(let B of[-20,20])n(g,T===43?4217193:un,995,T+18,E+B,55,31,37),n(g,He,967,T+23,E+B,2,3,37),n(g,Ln,966,T+11,E+B,1,7,18),n(g,T===43?li:nn,965,T+11,E+B-5,1,7,6),n(g,Mn,966,T+22,E+B,2,5,12);for(let T of[-1,1])n(g,He,958,-13,E+T*43,5,232,4)}n(g,He,1011,11,jn,6,56,80),n(g,nn,1007,14,jn,3,2,77),n(g,li,957,-18,jn,4,9,82),n(g,Mn,983,-15.5,jn,31,2,36),n(g,li,983,-14.4,jn,17,.5,17),n(g,Ln,972,40,jn,26,2,69);for(let E of[550,631,712]){n(g,Ri,E,-9,-378,78,240,66);for(let T of[-345,-342])n(g,T===-345?He:un,E,-10,T,76,232,4);n(g,Ln,E,59,-339,49,12,2),n(g,Mn,E+26,-14,-338,4,30,4);for(let T=0;T<4;T++)n(g,He,E,-73-T*6,-339,45,2,2)}let x=[["BB  01",1005,26,jn,1.63]],v={};for(let[E,{y:T,z:B,code:j}]of Object.entries(Jt)){let q=v[E]=t(m,983,T+4,B);q.name="bay-"+E;let P=T===43?nn:T===-18?li:rs;if(n(g,P,955,T,B,3,9,80),E==="bb"){s(q);continue}let F=E==="water"?39:T===43?25:22,ee=E==="slabs"||E==="water"?60:48;n(q,un,10,F/2-2,0,51,F,ee),n(q,He,-16,F*.62,0,2,3,ee),n(q,Mn,-17,F*.62,0,2,6,14);for(let ne of[-1,1])n(q,Ln,-17,F*.62,ne*(ee/2-6),2,7,4);n(q,P,-16,F*.24,0,2,4,ee-8),r(q,0),x.push([j,953,T,B,.97])}r(g,0),at(m,x);let b=t(c,260,0,0);n(b,3298917,1036,12,Ve,10,285,280);for(let E=-6;E<=6;E++)n(b,6194834,1030,12,Ve+E*21,2,282,1);n(b,rs,1028,85,Ve,3,21,279),r(b,0);let y=t(c,1880,0,600);y.rotation.y=Math.PI;let S=t(y);n(S,He,980,-57,Ve,105,8,218),n(S,Ln,978,-52,Ve,106,4,220);for(let E of[-1,1]){let T=Ve+E*84;n(S,un,985,-95,T,86,68,48);for(let B=0;B<3;B++)n(S,Ri,941,-73-B*22,T,2,20,46),n(S,Mn,939,-67-B*22,T,2,3,22)}for(let[E,T]of[[Ve,102],[Ve-88,65]])n(S,He,985,-34,E,6,34,9),n(S,He,980,-48,E,27,3,42),n(S,Mn,973,0,E,9,66,T),n(S,1323841,968,0,E,2,59,T-6),n(S,nn,966,17,E,2,2,T-7);for(let E=0;E<5;E++)n(S,un,966,6-E*6,Ve-89,2,2,44),n(S,rs,964,6-E*6,Ve-97+E*2,2,2,28+E*4);n(S,He,945,-48,Ve,21,3,60);for(let E=0;E<5;E++)for(let T=0;T<13;T++)n(S,E===4?Ri:un,937+E*3.7,-46,Ve-25+T*4.1,3,1.5,3.5);n(S,un,945,-48,Ve+47,22,2,21),n(S,Ln,945,-45,Ve+47,11,4,7),n(S,He,957,-42,Ve+82,38,16,34),n(S,un,957,-32,Ve+82,37,4,32),n(S,Mn,954,-29,Ve+82,23,3,19),r(S,0),at(b,[["03  CONTROL",1026,85,Ve,2]]),at(y,[["DOOR",964,23,Ve-88,1.15]]);let A=at(y,[["LASER   MM",964,23,Ve,1.1]]),I=at(y,[["DEPTH   CM",964,23,Ve,1.1]]),C=n(y,un,954,-26,Ve+82,17,4,13,0,"lit");a(y,16761937,957,-29,Ve+70,5,1);let D=a(y,16201539,957,-26,Ve+70,3.6,4,"y",4,"lit"),k=n(y,ss,964,10,Ve-88,2,5,43,0,"lit"),O=t(y,964,-20,Ve);O.rotation.y=-Math.PI/2,O.scale.setScalar(3);let X=o(O);return(E,T,B,j,q)=>{let P=u(j,B,q);if(c.visible=!P&&qi(j.x,j.z)?.id!=="office"&&(j.x<=1365||(j.x-675)*580>=(-745-j.z)*690),!!c.visible){d.userData.lookAtVisitor(h.copy(j).sub(c.position));for(let F in v)v[F].visible=En(E,F)==="shelf";k.userData.c=T?li:ss,C.userData.c=B.beamOn?16730169:B.enabled?li:un,D.position.y=B.consoleStop?-28:-26,D.updateMatrixWorld(),A.visible=!B.water,I.visible=!!B.water,X(B.reading)}}}function Gd(i,{group:e,box:t,batchMarks:n}){let r=e(i),s=e(i);t(r,12768469,537,ye-.9,45,270,2,548,0,"floor");let o=e(r);t(o,15003631,537,202,45,270,8,548);for(let x of[-227,316])t(o,ci,536,35,x,267,330,6),t(o,9746875,536,-91,x,267,80,9),t(o,nn,536,-48,x,267,6,10),t(o,He,536,-124,x,267,11,11);for(let[x,v,b]of[[411,-227,127.5],[411,297.5,316],[660,-227,-202.5],[660,-32.5,316]]){let y=(v+b)/2,S=b-v;t(o,ci,x,35,y,9,330,S),t(o,9746875,x,-91,y,11,80,S),t(o,nn,x,-48,y,12,6,S),t(o,He,x,-124,y,13,11,S)}t(o,ci,411,150,212.5,9,98,170),t(o,He,410,105,212.5,18,10,183);for(let x of[128,297])t(o,He,410,-13,x,18,232,9);for(let x of[-159,-27,105,237])t(o,un,536,196,x,104,4,49),t(o,14219007,536,193,x,98,3,43,0,"fixture");t(o,nn,535,ye+.22,47,7,.2,335),t(o,nn,468,ye+.22,212.5,135,.2,7),t(o,nn,601,ye+.22,-117.5,129,.2,7),t(o,He,651,34,212,6,39,132),t(o,He,420,34,-117,7,39,134),n(o,0),at(r,[["< EXIT",647,34,212,2.65],["< VAULT",425,34,-117,2.5,-1]]);let a=e(s),c=e(s),l=Ye.door.x,u=Ye.door.z;t(a,ci,l,150,u,12,99,174),t(a,He,l,102,u,19,10,182);for(let x of[-1,1])t(a,He,l,-14,u+x*85,21,234,8),t(a,Mn,l+x*21,116,u,4,23,158),t(c,16499532,l+x*16,32,u+49,4,38,36),t(c,Mn,l+x*16,32,u-19,4,38,99);n(a,0);let d=[],h=[];for(let x of[-1,1]){let v=l-19*x;h.push(["01 BEAM OFF",l-24*x,116,u,1.85,x]),d.push(["RADIATION",v,40,u-19,1.37,x],["RESTRICTED",v,24,u-19,1.37,x]);let b=[],y=(I,C)=>[v,32+C*Math.sin(I),u+49+x*C*Math.cos(I)];for(let I=0;I<48;I++){let C=I*Math.PI/24,D=(I+1)*Math.PI/24;b.push(...y(C,0),...y(C,2.5),...y(D,2.5)),!(I%16>=8)&&b.push(...y(C,4),...y(C,15),...y(D,15),...y(C,4),...y(D,15),...y(D,4))}let S=new ct;S.setAttribute("position",new qe(b,3)),S.computeVertexNormals();let A=new Ct(S,null);A.userData={c:Mn},c.add(A)}let f=e(s,l,-14,u);t(f,Ri,0,0,0,14,232,170),t(f,nn,0,-41,0,15,38,170),t(f,un,0,-94,0,15,44,170);let p=at(s,h),m=at(s,h.map(([,...x])=>["01 BEAM ON",...x]));m.userData.c=16737886,at(c,d);let g=t(s,ss,l,100,u,49,5,56,0,"lit");return(x,v,b)=>{r.visible=v||x,m.visible=!!b,p.visible=!b,g.userData.c=b?16730169:x?li:ss,f.position.z=u+(x?172:0),c.position.z=x?172:0}}function Wd(i,{group:e,box:t,cyl:n,mesh:r,batchMarks:s}){let o=e(i),a=e(o);for(let{x:h,y:f,z:p,pitch:m,yaw:g}of wa){let x=e(a,h,f,p);x.rotation.set(m,-g,0,"YXZ"),t(x,Ln,0,0,15,15,13,19,2),n(x,Mn,0,0,4,5,8,"z"),n(x,un,0,0,1,3,1,"z");let v=x.localToWorld(new _(0,0,15));n(a,Mn,v.x,(209+v.y)/2,v.z,2,209-v.y)}s(a,0);let c=ka(o,{group:e,box:t,cyl:n,mesh:r,batchMarks:s},...Ks,1551528,-.65);c.name="vault-assistant";let l=[];for(let h of[-1,1]){let f=e(o,h<0?-455:395,68,4);h<0&&(f.rotation.y=Math.PI),t(f,Mn,0,0,0,6,28,104);let p=t(f,ss,-3.2,10,0,1,3,98,0,"lit"),m=at(f,[["BEAM ON",-3.5,-2,0,1.9]]),g=at(f,[["BEAM OFF",-3.5,-2,0,1.9]]);m.name="vault-warning",m.userData.c=16741208,l.push({light:p,on:m,off:g})}let u=e(o);n(u,16761937,-68,-28,128,5.2,2,"z");let d=n(u,16201539,-68,-28,130,3.5,3,"z",4,"lit");return(h,f,p)=>{o.visible=f,c.visible=!!p.staffInside,u.rotation.y=h.rot*Math.PI/180,d.position.z=p.vaultStop?129:130;for(let{light:m,on:g,off:x}of l)g.visible=!!p.beamOn,x.visible=!g.visible,m.userData.c=g.visible?16730169:ss}}function qd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new ct,l=0;for(let u=0;u<i.length;++u){let d=i[u],h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(let u in s){let d=Xd(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let m=0;m<o[u].length;++m)f.push(o[u][m][h]);let p=Xd(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Xd(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new $t(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let m=u.getComponent(h,p);a.setComponent(h+d,p,m)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var io=new _;function Dn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;io.copy(e),io[n]=0,io.normalize();let l=.5*o/(o+a),u=1-io.angleTo(i)/c;return Math.sign(io[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Va=class i extends cr{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new _,l=new _,u=new _(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,m=new _,g=.5/o;for(let x=0,v=0;x<d.length;x+=3,v+=2)switch(c.fromArray(d,x),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[x+0]=u.x*Math.sign(c.x)+l.x*s,d[x+1]=u.y*Math.sign(c.y)+l.y*s,d[x+2]=u.z*Math.sign(c.z)+l.z*s,h[x+0]=l.x,h[x+1]=l.y,h[x+2]=l.z,Math.floor(x/p)){case 0:m.set(1,0,0),f[v+0]=Dn(m,l,"z","y",s,n),f[v+1]=1-Dn(m,l,"y","z",s,t);break;case 1:m.set(-1,0,0),f[v+0]=1-Dn(m,l,"z","y",s,n),f[v+1]=1-Dn(m,l,"y","z",s,t);break;case 2:m.set(0,1,0),f[v+0]=1-Dn(m,l,"x","z",s,e),f[v+1]=Dn(m,l,"z","x",s,n);break;case 3:m.set(0,-1,0),f[v+0]=1-Dn(m,l,"x","z",s,e),f[v+1]=1-Dn(m,l,"z","x",s,n);break;case 4:m.set(0,0,1),f[v+0]=1-Dn(m,l,"x","y",s,e),f[v+1]=1-Dn(m,l,"y","x",s,t);break;case 5:m.set(0,0,-1),f[v+0]=Dn(m,l,"x","y",s,e),f[v+1]=1-Dn(m,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var lt=15068402,Ge=10202811,pt=6583682,_e=2635847,mt=1055526,Wt=1478299,wr=5373935,Ha=Math.PI,ji=Ha/2,gu=new Map;function Ee(i,e=0,t=0,n=0){let r=new Gr;return i.add(r),r.position.set(e,t,n),r}function Pi(i,e,t,n,r,s,o,a){let c=e+":"+t;gu.has(c)||gu.set(c,e==="cyl"?new Ts(...t):e==="round"?new Va(...t):e==="box"?new cr(...t):e==="sphere"?new Rs(...t):new Ps(...t));let l=new Ct(gu.get(c),null);return l.userData={c:n,tag:a},i.add(l),l.position.set(r,s,o),l}function R(i,e,t,n,r,s,o,a,c=0,l){return Pi(i,c?"round":"box",c?[s,o,a,c>=5?3:1,c]:[s,o,a],e,t,n,r,l)}function he(i,e,t,n,r,s,o,a="y",c=s,l){let u=Pi(i,"cyl",[c,s,o,s>18?64:24],e,t,n,r,l);return a==="z"&&(u.rotation.x=ji),a==="x"&&(u.rotation.z=-ji),u}function vu(i,e,t,n,r,s,o,a="z"){let c=Pi(i,"torus",[s,o,8,80],e,t,n,r);return a==="y"&&(c.rotation.x=ji),c}var ro=(i,e)=>{i.matrixAutoUpdate=!1,i.matrix.copy(e),i.matrixWorldNeedsUpdate=!0};function Zn(i,e){let t=new Map;for(let n of i.children.slice(e))n.updateMatrixWorld(!0),n.traverse(r=>{if(!r.isMesh)return;let{c:s,tag:o}=r.userData,a=s+(o??"")+(r.geometry.index?"i":"v");t.has(a)||t.set(a,{c:s,tag:o,parts:[]}),t.get(a).parts.push(r.geometry.clone().deleteAttribute("uv").applyMatrix4(r.matrixWorld))}),n.removeFromParent();for(let{c:n,tag:r,parts:s}of t.values()){let o=new Ct(qd(s),null);o.userData={c:n,tag:r},i.add(o)}}function Mg(i){R(i,10072250,-30,ye-1,97,880,2,975,0,"floor");let e=Ee(i);R(e,15134708,-30,212,97,872,8,968);for(let a=-4;a<=3;a++){R(e,pt,a*108,207,97,1,2,968),R(e,pt,-30,207,97+a*108,872,2,1);for(let c of[-224,-10,204,418])R(e,Ge,a*108+45,206,c,42,3,95),R(e,16777215,a*108+45,204,c,38,2,91,0,"fixture")}Zn(e,0);let t,n,r,s=[];for(let a=0;a<4;a++){let c=Ee(i);c.rotation.y=a*ji;let l=[385,465,580,405][a];s.push([c,l]),a===3?(R(c,2569800,-186.25,55,-l-3,627.5,420,5),R(c,2569800,448.75,55,-l-3,302.5,420,5)):R(c,2569800,0,55,-l-3,1250,420,5);for(let u=-7;u<=7;u++){let d=u*85;if(a===3&&(u===2||u===3)){R(c,11584978,d,166,-l,85,120,1);continue}R(c,12767962,d,53,-l,84.4,350,1),R(c,8232365,d,-70,-l+1,84.5,99,2),R(c,_e,d,-124,-l+2,85,11,3),R(c,11255499,d,151,-l+1,85,2,2),R(c,Ge,d,-19,-l+2,85,3,2),R(c,Wt,d,105,-l+1,85,5,1),Math.abs(u)%3===2&&(R(c,_e,d,55,-l+1,6,142,2),R(c,14744319,d,56,-l+2.1,2.8,136,.4,0,"lit"))}R(c,_e,0,184,-l+5,1160,10,8),R(c,16774105,0,181,-l+10,1160,4,3,0,"fixture");for(let u of[-85,85]){R(c,_e,u,125,-l+2,57,16,2);for(let d=-2;d<=2;d++)R(c,pt,u,125+d*3,-l+3,55,1,1);R(c,lt,u,-48,-l+3,26,10,2);for(let d=-1;d<=1;d++)R(c,_e,u+8*d,-48,-l+4,5,6,2)}if(a===0||a===2){for(let u of[-310,-255,-200]){R(c,2570054,u,-83,-l+29,55,92,54);for(let d of[-106,-72,-48])R(c,d===-48?Ge:7440797,u,d,-l+57,54,d===-106?42:22,2),R(c,mt,u,d+6,-l+59,23,2,3);R(c,lt,u,-35,-l+31,55,4,60),R(c,_e,u,40,-l+4,53,80,6),R(c,6785681,u,40,-l+9,52,78,5),R(c,Ge,u,8,-l+13,24,2,3)}for(let u=0;u<6;u++){let d=-302+u*6;R(c,Ge,d,-28,-l+36,5,12,19),R(c,u%2?Wt:_e,d,-26,-l+46,4,5,2)}R(c,16774105,-255,-2,-l+11,162,2,7,0,"fixture"),R(c,mt,-238,-31,-l+24,9,8,16),R(c,_e,-238,-8,-l+19,42,29,4),R(c,1520963,-238,-8,-l+22,39,26,2);for(let u=0;u<4;u++)R(c,Wt,-248+u*2,-2-u*4,-l+24,12+u*4,1,1)}Zn(c,0),a===3&&ai(c,{box:R,cyl:he,group:Ee,batchMarks:Zn},-233,41,-l+10,0,212),a===3&&(r=Ee(c),R(r,mt,212.5,-12,-l+1,172,236,2),R(r,Ge,212.5,108,-l+5,185,9,12),t=Ee(r,0,0,-l+9),R(t,_e,212.5,-12,0,170,232,8),R(t,9151925,212.5,-10,5,165,220,2),R(t,Wt,212.5,42,7,165,10,2),R(t,pt,212.5,-97,7,165,46,2),R(t,mt,145,-13,9,5,42,5,1),R(r,_e,212.5,123,-l+4,48,14,8),n=R(r,wr,212.5,123,-l+9,40,7,2,0,"lit")),R(c,mt,0,0,-l+3,12,23,5,1),R(c,4784025,0,0,-l+6,6,1.2,1,0,"lit"),R(c,4784025,0,0,-l+6,1.2,6,1,0,"lit")}he(i,2635847,0,ye+.2,0,178,.6),he(i,6781320,0,ye+.55,0,176,.4),he(i,5333362,0,ye+.8,0,173,.3);for(let a of[132,133,164,170])vu(i,a===133?Ge:_e,0,ye+1,0,a,.26,"y");let o=i.children.length;for(let a=0;a<120;a++){let c=Ee(i);c.rotation.y=a*Ha/60,R(c,a%5?pt:Ge,0,ye+1.1,167,.45,.1,a%5?1.7:4)}return Zn(i,o),(a,c,l)=>{r.visible=!l,e.visible=a.y<203&&(l||a.x>-465&&a.x<405&&a.z>-385&&a.z<580);for(let[u,d]of s)u.visible=a.x*Math.sin(u.rotation.y)+a.z*Math.cos(u.rotation.y)>-d;t.position.x=c?172:0,n.userData.c=c?16759908:wr}}function Sg(i){let e=Ee(i);R(e,_e,0,-119,-156,171,20,118,6),R(e,Ge,0,-45,-162,164,142,98,16),R(e,lt,0,0,-175,155,194,81,24);for(let p of[-1,1]){R(e,pt,p*80,-62,-162,5,70,69,2);for(let m=0;m<12;m++)R(e,_e,p*83,-90+m*3,-160,1,1.2,49)}he(e,_e,0,0,-132,105,31,"z");let t=Ee(i);he(t,pt,0,0,-111,112,30,"z",115),he(t,lt,0,0,-93,115,9,"z",114),he(t,Ge,0,0,-87,114,4,"z",111),he(t,lt,0,0,-83,111,5,"z",106),he(t,_e,0,0,-80,93,2,"z"),vu(t,3658959,0,0,-78.6,92,1),he(t,5532025,0,0,-78,89,3,"z",87),he(t,3557720,0,0,-76,79,3,"z"),he(t,2176067,0,0,-74,60,3,"z"),vu(t,pt,0,0,-72,53,.6);let n=t.children.length;for(let p=0;p<72;p++){let m=Ee(t);m.rotation.z=p*Ha/36,R(m,p%3?Ge:_e,0,100,-80.1,p%3?.43:1,.5+(p%3?2:5),1)}Zn(t,n),R(t,Ge,0,-86,-75,74,38,27,10),R(t,lt,0,-84,-70,67,35,28,8),R(t,pt,0,-85,-55,45,12,3,1);for(let p=-1;p<=1;p++)R(t,mt,0,-85+p*3,-53,39,1,1);R(t,Ge,0,73,-60,78,81,52,15),R(t,lt,0,93,-38,80,53,130,15),R(t,12109777,0,83,-22,81,39,100,12),R(t,_e,0,79,-23,79,36,96,10),R(t,lt,0,98,-13,82,42,102,14),R(t,lt,0,90,1,82,52,78,14),R(t,Ge,0,83,1,83,40,79,12),R(t,lt,0,85,2,83.4,38,79,12),R(t,_e,0,89,40.8,49,20,3,1.4),R(t,1187626,0,89,42.4,45,17,.7),R(t,wr,0,76.7,41.7,33,.9,.6,0,"lit");for(let p of[-1,1]){R(t,_e,p*41.6,87,1,1.5,17,34,.7),R(t,Wt,p*42.45,87,1,.4,14,31);for(let m=0;m<7;m++)R(t,Ge,p*42.7,87,-10+m*3.3,.4,9,.65);for(let m=0;m<10;m++)R(t,pt,p*40,96,-47+m*2,.7,11,.85);he(t,_e,p*30,84,40,2,2,"z")}let r=[-10.4,10.4].map(p=>{let m=Ee(t,p,80,41);return m.scale.setScalar(1.72),yu(m)}),s=Ee(t,0,0,43.2);s.rotation.y=ji,at(s,[["G",0,95,-15,.67],["C",0,95,5,.67]]),R(t,pt,0,89,43,.6,12,.5);for(let p of[-19,2])R(t,Wt,p+10,95,43,6,1,.5,0,"lit"),he(t,wr,p+16,92,43,.8,.3,"z",.8,"lit");he(t,_e,0,67,0,34,8,"y",38),he(t,Ge,0,63,0,33,4);let o=t.children.slice(t.children.findIndex(p=>p.position.y===73)),a=Ee(i);he(a,lt,0,58,0,30,8,"y",33),he(a,pt,0,53,0,28,3),he(a,mt,0,50,0,26,4),he(a,9149604,0,48,0,22,1),R(a,mt,0,47.3,0,21,.8,21);let c=a.children.length;for(let p=0;p<36;p++){let m=Ee(a);m.rotation.y=p*Ha/18,R(m,p===0?Wt:pt,0,57,31.5,p===0?2.7:.65,p%3?2:5,1)}Zn(a,c);let l=R(a,16772527,0,46.8,0,5,.2,5,0,"lit"),u=Ee(i),d=["y1","y2","x1","x2"].map((p,m)=>{let g=m>1,x=g?36:29,v=m%2?1:-1,b=R(u,g?7639464:11848413,0,100-x,0,g?12:32,5,g?32:12,.3);return y=>{b.position[g?"x":"z"]=(g?1:-1)*(y[p]*x/100+v*6)}}),h=At.flatMap(([p,m],g)=>[0,1].map(x=>{let v=R(u,x?6998978:13940862,0,57,-(p+m)*.215,12,5,(m-p)*.43-.015);return b=>{v.position.x=b.leaves[g][x]*.43+(x?6:-6)}}));function f(p){r[0](p.g),r[1](p.c),a.visible=!p.cut;for(let m of o)m.visible=!p.cut;if(u.visible=!!p.cut,p.cut){ro(u,Rt(p));for(let m of[...d,...h])m(p)}}return{g:t,col:a,lamp:l,cut:f}}function xu(i,e){let t=e==="tube",n=e==="mv",r=Ee(i);r.rotation.z=n?0:t?-ji:ji;let s=t?100:50;R(r,pt,0,-75,-71,28,31,18,5);let o=Ee(r);R(o,_e,0,-78,-46,13,15,54,4),R(o,Ge,0,-78,-49,15,16,42,3);let a=Ee(r);return R(a,lt,0,-78,-22,12,12,49,3),he(a,pt,0,-78,-4,9,15,"x"),he(a,_e,0,-78,-4,6,16,"x"),R(a,Ge,0,(-78-s)/2,-4,11,Math.abs(78-s),11,3),t?(R(a,lt,0,-107,0,34,24,37,7),R(a,_e,0,-95,0,26,6,24,2),he(a,pt,0,-91,0,9,5),R(a,mt,0,-88,0,12,2,12)):(R(a,pt,0,-57,0,51,9,47,4),R(a,lt,0,-53.5,0,55,7,51,3),R(a,mt,0,-50,0,47,.5,43),R(a,3754844,0,-49.7,0,44,.3,40),R(a,Wt,0,-53,25.5,26,1.4,.5)),c=>{a.position.z=-49*(1-c),o.position.z=-21*(1-c),a.position.y=(t?9:-14)*(1-c)}}function yu(i){let e=new ct,t=new $t(new Float32Array(522),3).setUsage(_i),n=new $t(new Float32Array(t.array.length),3);for(let a=0;a<n.count;a++)n.setZ(a,1);e.setAttribute("position",t),e.setAttribute("normal",n);let r=new Ct(e,null);r.userData={c:wr,tag:"lit"},r.position.set(0,5,2.72),i.add(r);let s=[[0,2,1.8,.36],[.86,1,.36,1.9],[.86,-1,.36,1.9],[0,-2,1.8,.36],[-.86,-1,.36,1.9],[-.86,1,.36,1.9],[0,0,1.8,.36]],o=[63,6,91,79,102,109,125,7,127,111];return a=>{let c=Number.isFinite(a)?a.toFixed(a>=999.95?0:1):"";if(r.name===c)return;r.name=c,t.array.fill(0);let l=0;function u(d,h,f,p){for(let[m,g]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])t.setXYZ(l++,d+m*f/2,h+g*p/2,0)}if(c){let d=c.replace(".","").padStart(4);for(let h=0;h<4;h++){let f=[-4.2,-1.6,1,4.2][h];s.forEach(([p,m,g,x],v)=>{o[d[h]]&1<<v&&u(f+p,m,g,x)})}c.includes(".")&&u(2.6,-2,.53,.53)}t.needsUpdate=!0}}function wg(i){let[e,t,n]=br;R(i,_e,(e-25)/2,-99,n,-25-e,5,7),he(i,Ge,e,-60,n,1.9,82),he(i,_e,e,-26,n,2.7,14);let r=Ee(i);R(r,_e,0,0,0,15,24,4,1.5),R(r,4413803,0,0,1.85,13.8,22.5,1,.45),R(r,mt,0,5,2.4,11.8,8,.4);for(let s of[-1,1])R(r,Wt,s*3,-3,2.6,5,4.2,.8),R(r,lt,s*3,-3,3.05,2.5,.45,.12);return R(r,lt,3,-3,3.05,.45,2.5,.12),R(r,wr,0,-8,2.6,10.5,2,.6),Zn(r,2),r.position.set(e,t,n),r.rotation.set(-.55,-1.05,0,"YXZ"),yu(r)}function Ag(i){let e=Ee(i),t=Ee(e),n=Ee(i),r=wg(e);he(e,_e,0,-126,115,40,6),R(e,Ge,0,-119,115,64,13,71,6),R(e,lt,0,-99,115,54,38,57,8),R(e,pt,0,-80,115,51,5,54,2);let s=R(e,8821417,0,0,115,43,1,47);R(t,_e,0,-25,115,47,24,56,4),R(t,lt,0,-18,115,56,21,68,6),R(t,pt,0,-8,115,51,6,65,2);for(let l of[-1,1]){R(t,_e,l*28,-17,115,2,10,41,.9),R(t,Wt,l*29,-17,115,.8,7,19);for(let u=0;u<4;u++)R(t,Ge,l*29.2,-17,126+u*2,.85,3,.8)}R(n,1121319,0,-2.6,52,52,4.8,228,1.7),R(n,3294034,0,-.45,52,51.8,.9,227,.4);let o=Ee(n),a=Ee(n);for(let l of[-1,1]){for(let u of xr)R(o,Ge,l*24,.06,u,2.7,.08,.5);R(a,16758094,l*24,.25,0,4.2,.4,1.8)}Zn(o,0),Zn(a,0);for(let l of[-1,1]){R(n,Ge,l*26,-2,77,.25,1.4,170);for(let u=0;u<16;u++)R(n,mt,l*26.2,-2,5+u*10,.3,1,2.8);R(n,Wt,l*24,.01,58,.3,.05,204)}function c(l){e.rotation.y=l.rot*te,t.position.y=l.z,s.scale.y=l.z+65,s.position.y=-80+s.scale.y/2,a.visible=ot(l)&&xr.includes(-l.objects.water.y),a.visible&&(a.position.z=-l.objects.water.y),ro(n,Wn(l))}return{updateTable:c,indicate:r}}function Tg(i){let e=Ee(i);R(e,Ge,15,33,0,2.5,2,43),R(e,_e,15,17,0,1,32,1),R(e,pt,15,17,21.5,1.2,34,.7);let t=Ee(e,15);R(t,Wt,0,0,0,3,1.3,2),R(t,Ge,-3.5,0,0,7,.6,.7),he(t,Wt,-7.4,0,0,.7,1,"x"),R(t,16763507,1,0,22,3.4,.5,.6),R(e,_e,15,35,19,9,5,5,.45),R(e,mt,14,35,21.54,5,2.6,.12);let n=R(e,pt,14,35,21.64,4,.65,.12);he(e,Ge,18,35,21.6,.75,.4,"z");let r=Ee(e),s=he(r,mt,16,0,0,.25,1),o=new ur([[16,34,0],[16,36,3],[16,36,10],[17,39,17],[18,39,23],[18,35.5,24.5],[18,35,22.5]].map(c=>new _(...c))),a=new Ct(new Wr(o,24,.25,6),null);return a.userData={c:mt},r.add(a),he(r,Wt,18,35,22.3,.45,1.6,"z"),c=>{let{water:l,chamber:u}=c.objects;if(e.visible=ot(c),!e.visible||(t.visible=!!u?.mounted,r.visible=t.visible&&u.connected,n.userData.c=r.visible?wr:16756307,!t.visible))return;let d=u.h+Be.chamber[4]-l.h;t.position.y=d,s.position.y=(34+d)/2,s.scale.y=34-d}}function Eg(i){let e=new ct,t=new $t(new Float32Array(144),3).setUsage(_i);e.setAttribute("position",t);let n=new Ct(e,null);n.userData={c:4375779,tag:"water"},i.add(n);let r;return s=>{if(n.visible=tt(s)&&$e(s)>0,!n.visible)return;let o=s.objects.water,a=[o.fill,o.riseX,o.riseY].join();if(a===r)return;r=a;let c=hf(o),l=c.map(f=>[f.x,Dt+f.h,f.z]),u=c.map(f=>[f.x,Dt,f.z]),d=0,h=(f,p,m)=>{t.setXYZ(d++,...f),t.setXYZ(d++,...p),t.setXYZ(d++,...m)};for(let f=0;f<c.length;f++){let p=(f+1)%c.length;f>=2&&(h(l[0],l[f-1],l[f]),h(u[0],u[f],u[f-1])),h(u[f],u[p],l[p]),h(u[f],l[p],l[f])}for(;d<t.count;)t.setXYZ(d++,...u[0]);t.needsUpdate=!0,e.computeVertexNormals(),e.attributes.normal.setUsage(_i)}}function Cg(i){let e=Ee(i),t=Ee(e,...ia);Pi(t,"cyl",[3.7,3.7,1,48],_e,0,-.6,0),Pi(t,"cyl",[3.2,3.2,.15,48],10145651,0,-.05,0),he(t,mt,0,.04,0,1,.06),he(t,10145651,0,.075,0,.89,.025);for(let s of[-1,1])R(t,_e,s*2.5,.05,0,1.4,.04,.065),R(t,_e,0,.05,s*2.5,.065,.04,1.4);let n=Pi(t,"sphere",[.7,24,12],16318418,0,.11,0);n.scale.y=.32;let r=[];for(let s of[-20,20])for(let o of[-20,20]){let a=he(e,_e,s,0,o,.95,1);r.push(a)}return s=>{if(e.visible=ot(s),!e.visible)return;let o=s.objects.water;n.position.x=.55*o.riseX,n.position.z=-.55*o.riseY;let a=hr(o);for(let c of r){let{x:l,z:u}=c.position,d=Dt-(Dt+l*a.x+u*a.z)/a.y;c.scale.y=.45-d,c.position.y=d+c.scale.y/2}}}function Rg(i){let e=Ee(i),t=12355071;R(e,_e,-20.7,32,0,2.6,1.9,2.8),R(e,Ge,-20.7,33.7,0,1.3,3.6,1.6);let n=he(e,_e,0,Zr,0,.26,1,"x"),r=Ee(e,0,Zr);he(r,lt,-1.35,0,0,.43,1.8,"x"),he(r,t,-2.25,0,0,.48,.4,"x"),Pi(r,"sphere",[.65,16,10],t,0,0,0,"lit"),he(e,mt,-21.55,Zr,0,.42,.6,"x");let s=Ee(e);he(s,t,-22.4,Zr,0,.52,1.4,"x");let o=new ur([[-23,35,0],[-25,34,0],[-25,29,0],[-23,29,0],[-22,32,0]].map(c=>new _(...c))),a=new Ct(new Wr(o,16,.21,6),null);return a.userData={c:mt},s.add(a),c=>{let l=c.objects.water?.detector;e.visible=!!l,l&&(e.position.z=-l.y,r.position.x=l.x,n.scale.y=l.x+20.7,n.position.x=(l.x-20.7)/2,s.visible=l.connected)}}function $d(i){R(i,9284284,0,5,0,10,10,10,.4,"glass"),Pi(i,"sphere",[.45,16,12],11582148,0,5,0);for(let e=0;e<2;e++){let t=Ee(i,0,5,0);t.rotation.y=e*ji,R(t,_e,0,0,5,.07,9,.05),R(t,_e,0,0,5,9,.07,.05)}}function Pg(i){let e={};for(let f in Be)e[f]=Ee(i);let{slabs:t,bb:n,chamber:r,water:s,ruler:o}=e;for(let f=0;f<5;f++)R(t,f%2?13031906:15265521,0,1+f*2,0,30,1.99,30,.19,"target"),R(t,Wt,0,1+f*2,15,.3,1.8,.08);$d(n);let a=R(s,lt,0,.5,0,42,1,42),c=Cg(s),l=Eg(s),u=Tg(s),d=Rg(s),h=R(s,4375779,0,Be.water[4]-Qe/2,0,ni,Qe,ni,0,"water");for(let f of[-1,1]){R(s,Ge,f*20.8,16.3,f*20.8,.6,31.4,.6),R(s,Ge,f*20.8,16.3,-f*20.8,.6,31.4,.6),R(s,lt,f*20.8,31.7,0,.6,.6,42),R(s,lt,0,31.7,f*20.8,42,.6,.6);for(let p=0;p<30;p++)R(s,mt,18,1+p,f*20.55,p%5?.7:1.5,.12,.1)}he(r,mt,0,.4,0,.32,4,"x"),he(r,lt,5,.4,0,.4,6,"x"),he(r,Wt,2,.4,0,.42,.5,"x"),he(r,_e,11.5,.4,0,.16,7,"x"),R(o,16764513,0,.15,0,30,.3,3,0,"target");for(let f=0;f<301;f++)R(o,mt,-15+f*.1,.31,-1,.034,.025,f%10?f%5?.5:.8:1.5);return Zn(o,1),f=>{let p=$e(f);a.scale.y=ot(f)?.55:1,a.position.y=Dt-a.scale.y/2,c(f),l(f),h.visible=p>0&&!tt(f),h.scale.y=p/Qe,h.position.y=1+p/2,u(f),d(f);for(let m in e)e[m].visible=!!f.objects[m],f.objects[m]&&ro(e[m],Gt(f,m))}}function Yd(){let i=new Gr,e=Ee(i),t={group:Ee,box:R,cyl:he,mesh:Pi,batchMarks:Zn,phantom:$d,display:yu},n=Ee(i),r=Wd(e,t),s=Gd(n,t),o=Ee(i),a=Hd(o,t);o.updateMatrixWorld(!0);let c=Mg(e),{g:l,col:u,lamp:d,cut:h}=Sg(e),f=xu(l,"mv"),p=xu(l,"tube"),m=xu(l,"panel"),g=Ee(e),{updateTable:x,indicate:v}=Ag(g),b=Pg(g);return{root:i,setup:g,indicate:v,update(y,S,A,I,C=!1,D=!1,k={},O){let X=S.x<Mt,E=D&&C&&Rf(S);e.visible=!D||X||E,n.visible=D,o.visible=D&&(!X||E),D&&(s(C,X,k.beamOn),o.visible&&a(k.inventory??y,C,k,S,O),n.updateMatrixWorld()),e.visible&&(c(S,C,D),r(y,D,k),h(y),ro(l,qr(y)),ro(u,Rt(y)),d.visible=y.light,d.scale.set((y.x2-y.x1)*.532/5,1,(y.y2-y.y1)*.532/5),d.position.set((y.x2+y.x1)*.266,46.8,-(y.y2+y.y1)*.266),f(A),p(I),m(I),x(y),b(y),e.updateMatrixWorld(!0))}}}var ui=(...i)=>new _(...i),jd={floor:1,lit:2,water:3,glass:4,target:5,fixture:6},Ga=i=>Math.max(0,Math.min(1,i));function _u(i,e,t){let n=i.getContext("2d"),r=t??Yd(),s=new ws(33,1,1,2400),o=document.createElement("canvas");t||(o.id="vaultGL",o.setAttribute("aria-hidden","true"),i.before(o));let a=new Set;r.root.traverse(U=>{U.isMesh&&a.add(U.geometry)});let c={lighting:1,geometries:a.size,profile:"standard",enabled:!1},l=null,u=!1;function d(){u=!0,l=null,h("cpu"),e()}function h(U){c.gpu=null;let G=U==="smooth";if(U!=="cpu"&&!u&&l?.smooth!==G){let ge=o.cloneNode(!1),K;try{if(K=ge.getContext("webgl2",{alpha:!1,antialias:G,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0}),!K)throw new Error("WebGL 2 unavailable");let se=Bd(K,r,jd,c),oe=K.getContextAttributes().antialias;o.removeEventListener("webglcontextlost",d),o.replaceWith(ge),o=ge,o.addEventListener("webglcontextlost",d),l?.gl.getExtension("WEBGL_lose_context")?.loseContext(),l={...se,gl:K,smooth:G,aa:oe}}catch(se){K?.getExtension("WEBGL_lose_context")?.loseContext(),u=!l,console.warn("Unable to initialize requested WebGL mode.",se)}}o.hidden=U==="cpu"||!l,i.dataset.renderer=o.hidden?"CPU":l.aa?"WebGL 2 + AA":"WebGL 2"}h(t?"cpu":"auto");let f,p,m,g,x,v,b,y,S,A,I=new Float32Array(3e4),C=new Le,D,k=s.position;function O(U,G){if(!(U===p&&G===m&&(o.hidden?A:!A))){if(p=i.width=U,m=i.height=G,!o.hidden){o.width=U,o.height=G,A=S=f=x=b=y=v=null;return}A=n.createImageData(U,G),S=A.data,f=new Uint8Array(U*G),x=new Float32Array(U*G),b=new Uint32Array(U*G),y=new Uint8Array(U*G),v=new Float32Array(U*G)}}let X=s.matrixWorldInverse;function E(U){let{position:G,normal:ge}=U.geometry.attributes,K=U.geometry.index?.array;c.calls++,c.triangles+=(K?.length??G.count)/3,I.length<G.count*4+8&&(I=new Float32Array(G.count*4+8));let se=G.array,oe=ge.array,J=U.matrixWorld.elements,ue=C.multiplyMatrices(X,U.matrixWorld).elements,Me=U.userData.c,ae=jd[U.userData.tag]||0,H=I;for(let Q=0,ie=0;Q<se.length;Q+=3,ie+=4){let V=se[Q],ve=se[Q+1],we=se[Q+2],de=-(ue[2]*V+ue[6]*ve+ue[10]*we+ue[14]);Math.abs(de)<1e-5&&(de=-1e-5),H[ie]=p/2+g*(ue[0]*V+ue[4]*ve+ue[8]*we+ue[12])/de,H[ie+1]=m/2-g*(ue[1]*V+ue[5]*ve+ue[9]*we+ue[13])/de,H[ie+2]=1/de,V=oe[Q],ve=oe[Q+1],we=oe[Q+2];let ce=J[0]*V+J[4]*ve+J[8]*we,Xe=J[1]*V+J[5]*ve+J[9]*we,et=J[2]*V+J[6]*ve+J[10]*we,Ne=1/(Math.sqrt(ce*ce+Xe*Xe+et*et)||1);ce*=Ne,Xe*=Ne,et*=Ne;let ke=Math.max(0,-.45*ce+.81*Xe+.37*et),Oe=Math.max(0,.7*ce+.44*Xe-.55*et),gt=Math.max(0,-.65*ce+.62*Xe+.44*et);H[ie+3]=ae===2?1:.7+.115*Xe+.35*ke+.27*Oe+.26*gt**20}let xe=K?K.length:G.count;for(let Q=0;Q<xe;Q+=3){let ie=K?K[Q]*4:Q*4,V=K?K[Q+1]*4:ie+4,ve=K?K[Q+2]*4:V+4;if(le(ie)&&le(V)&&le(ve))continue;let we=ie/4*3,de=V/4*3,ce=ve/4*3,Xe=se[de]-se[we],et=se[de+1]-se[we+1],Ne=se[de+2]-se[we+2],ke=se[ce]-se[we],Oe=se[ce+1]-se[we+1],gt=se[ce+2]-se[we+2],kt=et*gt-Ne*Oe,xt=Ne*ke-Xe*gt,Nn=Xe*Oe-et*ke,ei=Math.abs(J[0]*kt+J[4]*xt+J[8]*Nn),Xt=Math.abs(J[1]*kt+J[5]*xt+J[9]*Nn),sn=Math.abs(J[2]*kt+J[6]*xt+J[10]*Nn),Ot=ei>100*(Xt+sn)?1:Xt>100*(ei+sn)?2:sn>100*(ei+Xt)?3:0;if(!le(ie)&&!le(V)&&!le(ve)){Fe(ie,V,ve,Ot);continue}let w=[],z=G.count*4;for(let[Z,Pe]of[[ie,V],[V,ve],[ve,ie]]){if(le(Z)||w.push(Z),le(Z)===le(Pe))continue;let fe=1/H[Z+2],st=1/H[Pe+2],vt=(1-fe)/(st-fe);H[z]=H[Z]*fe*(1-vt)+H[Pe]*st*vt,H[z+1]=H[Z+1]*fe*(1-vt)+H[Pe+1]*st*vt,H[z+2]=1,H[z+3]=H[Z+3]*(1-vt)+H[Pe+3]*vt,w.push(z),z+=4}for(let Z=2;Z<w.length;Z++)Fe(w[0],w[Z-1],w[Z],Ot)}function le(Q){return H[Q+2]<0||H[Q+2]>1}function Fe(Q,ie,V,ve){let we=H[Q],de=H[Q+1],ce=H[ie],Xe=H[ie+1],et=H[V],Ne=H[V+1],ke=(et-we)*(Xe-de)-(Ne-de)*(ce-we);if(ke<=1e-5)return;let Oe=Math.max(0,Math.ceil(Math.min(we,ce,et))),gt=Math.min(p-1,Math.max(we,ce,et)),kt=Math.max(0,Math.ceil(Math.min(de,Xe,Ne))),xt=Math.min(m-1,Math.max(de,Xe,Ne));if(Oe>gt||kt>xt)return;let Nn=(de-Ne)/ke,ei=(Xe-de)/ke,Xt=(et-we)/ke,sn=(we-ce)/ke,Ot=H[Q+2],w=H[ie+2]-Ot,z=H[V+2]-Ot,Z=H[Q+3],Pe=H[ie+3]-Z,fe=H[V+3]-Z;for(let st=kt;st<=xt;st++){let vt=Nn*(Oe-we)+Xt*(st-de),kn=ei*(Oe-we)+sn*(st-de),Tt=st*p+Oe;for(let tr=Oe;tr<=gt;tr++,Tt++,vt+=Nn,kn+=ei){if(vt<-1e-5||kn<-1e-5||vt+kn>1.00001)continue;let Ue=Ot+w*vt+z*kn;Ue<=x[Tt]||(x[Tt]=Ue,x!==j&&(f[Tt]=ve,y[Tt]=ae,v[Tt]=Z+Pe*vt+fe*kn,b[Tt]=Me))}}}}let T=t?192:768,B,j;function q(U,G){if(B===U)return;B=U,j??=new Float32Array(T*T);let ge=[p,m,g,x,X];p=m=T,g=T/.42,x=j,j.fill(0),X=G,r.setup.traverseVisible(K=>{K.isMesh&&E(K)}),[p,m,g,x,X]=ge}function P(U,G){let ge=Ns(U),{x:K,y:se,z:oe}=k,J=D,ue=Rt(U).invert().elements,Me=Fs(U),ae=Math.min(1.5,p/1e3),H=Math.max(1,Math.round(3*ae)),xe=Math.round(11*ae)||2,le=[H,-H,H*p,-H*p,xe,-xe,xe*p,-xe*p],Fe=Math.cos(U.rot*te),Q=Math.sin(U.rot*te);for(let ie=0,V=0;ie<m;ie++){let ve=(m/2-ie)/g;for(let we=0;we<p;we++,V++){let de=V*4,ce=x[V];if(S[de+3]=255,!ce){S[de]=38,S[de+1]=51,S[de+2]=69;continue}let Xe=1/ce,et=(we-p/2)/g,Ne=K+Xe*(J[0]*et+J[4]*ve-J[8]),ke=se+Xe*(J[1]*et+J[5]*ve-J[9]),Oe=oe+Xe*(J[2]*et+J[6]*ve-J[10]),gt=y[V],kt=b[V],xt=v[V]*c.lighting,Nn=0;if(!G&&gt!==2){for(let w=0;w<8;w++){let z=(x[V+le[w]]-ce)*Xe*Xe;z>0&&z<60&&(Nn+=Math.min(1,z/(w<4?4:12))*(1-z/60))}xt*=1-Nn*.087}if(ke<ye+2){let w=Ne*Fe-Oe*Q,z=Ne*Q+Oe*Fe-114,Z=Ne*Ne*6e-5+(Oe+119)*(Oe+119)*1e-4,Pe=(w*w+z*z)*26e-5;if(xt*=1-.54/(1+Z*Z)-.56/(1+Pe*Pe)-.14/(1+(w*w+z*z*.1)*32e-5),xt*=1-.1*Ga((Ne*Ne+Oe*Oe)/12e4),gt===1){xt*=Rd(Ne,Oe,me.monitor.routes?.positions);let fe=Math.min(Math.abs(Ne-Math.round(Ne/60)*60),Math.abs(Oe-Math.round(Oe/60)*60));xt*=1-.095*Ga(1-fe/(.25+.9*Xe/g))}}let ei=et*et+ve*ve;if(xt*=1-Math.min(.13,.065*ei),gt===6)xt=c.lighting;else if(ke>148&&ke<212){let w=Ga((ke-148)/37);xt+=.21*c.lighting*w*w*(3-2*w)}let Xt=(kt>>16)*xt,sn=(kt>>8&255)*xt,Ot=(kt&255)*xt;if(gt===2&&(Xt=kt>>16,sn=kt>>8&255,Ot=kt&255),gt===3||gt===4){let w=gt===3?.56:.65;Xt+=w*74,sn+=w*36,Ot+=w*42}if(U.light){let w=je-(ue[1]*Ne+ue[5]*ke+ue[9]*Oe);if(w>54&&w<220){let z=(ue[0]*Ne+ue[4]*ke+ue[8]*Oe)*100/w,Z=-(ue[2]*Ne+ue[6]*ke+ue[10]*Oe)*100/w;if(z>=U.x1&&z<=U.x2&&Z>=U.y1&&Z<=U.y2&&j[Math.round(T*(.5-Z/42))*T+Math.round(T*(.5+z/42))]*(w-.23)<=1){let Pe=Math.min(59,Math.floor(Z<-10?Z+20:Z<10?30+Z*2:Z+40));if(Pe>=0&&z>=U.leaves[Pe][0]&&z<=U.leaves[Pe][1]){let fe=Math.min(Math.abs(z),Math.abs(Z))<Math.max(.05,.48*Xe/g)?.52:1;Xt=(Xt*.35+210)*fe,sn=(sn*.32+128)*fe,Ot=(Ot*.23+10)*fe}}}}if(U.laser&&Ne<=wi&&ke>ye+2&&gt!==2){let w=f[V],z=Math.min(w===1?1e3:Math.abs(Ne-ge.x),w===2?1e3:Math.abs(ke-ge.y),w===3?1e3:Math.abs(Oe-ge.z)),Z=Math.max(.055,Xe/g);if(z<Z*5){let Pe=Ga(1.22-z/Z),fe=.55/(1+2*(z/Z)**2);Xt=Xt*(1-.86*Pe)+12*Pe,sn+=200*(Pe+fe),Ot=Ot*(1-.45*Pe)+88*(Pe+fe)}}S[de]=Xt,S[de+1]=sn,S[de+2]=Ot}}n.putImageData(A,0,0)}let F=new As,ee=new Le;function ne(U){let G=U.clone().applyMatrix4(s.matrixWorldInverse);return[p/2-g*G.x/G.z,m/2+g*G.y/G.z,-G.z]}function Re(U,G,ge,K=1,se=!1,oe=!1){let J=Fd(U,G,F.planes);if(!J)return;let[ue,Me,ae]=ne(J[0]),[H,xe,le]=ne(J[1]);if(!o.hidden&&!oe)return l.line(ue,Me,ae,H,xe,le,ge,K,se);let Fe=Math.min(2500,Math.ceil(Math.hypot(H-ue,xe-Me)/2))||1;n.beginPath(),n.lineWidth=K,n.strokeStyle=ge;let Q=!1;for(let ie=0;ie<=Fe;ie++){let V=ie/Fe,ve=ue+(H-ue)*V,we=Me+(xe-Me)*V,de=(1-V)/ae+V/le,ce=oe||de*1.002>=x[Math.round(we)*p+Math.round(ve)];ce&&Q?n.lineTo(ve,we):n.moveTo(ve,we),Q=ce}se&&n.setLineDash([5,5]),n.stroke(),n.setLineDash([])}function We(U,G,ge,K){n.strokeStyle="#182631",n.lineWidth=2*ge,n.beginPath(),n.arc(U,G,6*ge,0,Math.PI*2),n.stroke(),n.fillStyle=K,n.beginPath(),n.arc(U,G,4.5*ge,0,Math.PI*2),n.fill()}function dt(U,G){if(U.laser){let{x:Me,y:ae,z:H}=Ns(U);for(let[xe,le]of[[ui(-405,ae,H),ui(405,ae,H)],[ui(Me,ae,495),ui(Me,ae,-300)],[ui(Me,250,H),ui(Me,ae,H)]])Re(xe,le,"#39ff9320",4*G),Re(xe,le,"#46ff9caa",1.15*G)}let ge=Rt(U),K=pr(U),{distance:se}=Wi(U),oe=Math.min(155,se),J=(Me,ae,H)=>ui(Me*H/100,100-H,-ae*H/100).applyMatrix4(ge);if(U.beam){let Me=Fs(U),ae=[];for(let xe=0;xe<Me.length;xe++){let[le,Fe,Q,ie]=Me[xe],V=Me[xe-1],ve=Me[xe+1];for(let[we,de]of[[0,le],[1,Fe]])(!V||V[3]!==Q||V[we]!==de)&&ae.push([de,Q]),(!ve||ve[2]!==ie||ve[we]!==de)&&ae.push([de,ie]);Re(J(le,Q,oe),J(le,ie,oe),"#ffe29a",1.2*G),Re(J(Fe,Q,oe),J(Fe,ie,oe),"#ffe29a",1.2*G),(!V||V[3]!==Q)&&Re(J(le,Q,oe),J(Fe,Q,oe),"#ffe29a",1.2*G),(!ve||ve[2]!==ie)&&Re(J(le,ie,oe),J(Fe,ie,oe),"#ffe29a",1.2*G)}let H=ae;if(ae.length>8){H=[];for(let xe=0;xe<8;xe++){let le=xe*Math.PI/4,Fe=([ie,V])=>ie*Math.cos(le)+V*Math.sin(le),Q=ae.reduce((ie,V)=>Fe(ie)>Fe(V)?ie:V);H.includes(Q)||H.push(Q)}}for(let[xe,le]of H)Re(J(xe,le,U.cut?0:53.3),J(xe,le,oe),"#ffcf69aa",G);if(ae.length===4&&oe>53.3&&!U.cut){let xe=[ae[0],ae[1],ae[3],ae[2]];n.fillStyle="#ffcb5620";for(let le=0;le<4;le++){let Fe=xe[le],Q=xe[(le+1)%4],ie=Dd([J(...Fe,53.3),J(...Q,53.3),J(...Q,oe),J(...Fe,oe)],F.planes);if(!(ie.length<3)){n.beginPath();for(let V of ie){let[ve,we]=ne(V);n.lineTo(ve,we)}n.fill()}}}Re(K,J(0,0,164),"#ffda85",1.35*G,!0)}if(U.objects.chamber){let Me=ze(U),ae=Me?.center??ut(U,"chamber"),H=Me?.submerged;if(H){let Q=ae.clone().setY(Me.surface.y);Re(Q,ae,"#132839",3*G,!1,!0),Re(Q,ae,"#f7faff",1.5*G,!0,!0);let ie=ui(1,0,0).transformDirection(Gt(U,"chamber")),V=ve=>ae.clone().addScaledVector(ie,ve);Re(V(-2),V(15),"#182631",4*G,!1,!0),Re(V(2),V(8),"#edf3fb",2.5*G,!1,!0)}let[xe,le,Fe]=ne(ae);Fe>0&&(H||!o.hidden||Fe*x[Math.round(le)*p+Math.round(xe)]>1.01)&&We(xe,le,G,"#ffca73")}let ue=Vs(U);if(ue&&F.containsPoint(ue)){let[Me,ae]=ne(ue);We(Me,ae,G,"#ce97ff")}if(U.objects.bb){let[Me,ae,H]=ne(ut(U,"bb"));H>0&&(n.fillStyle="#253344",n.strokeStyle="#f8fafa",n.lineWidth=G,n.beginPath(),n.arc(Me,ae,Math.max(2,g*.45/H),0,Math.PI*2),n.fill(),n.stroke())}if(U.markers||U.cut){Re(K,ui(),"#ffce71",1.4*G,!0,!0);for(let[Me,ae,H]of[[K,"MV source","#ffd580"],[ui(),"Isocenter","#7dfbe9"]]){let[xe,le,Fe]=ne(Me);Fe<1||(n.save(),n.translate(xe,le),n.scale(G,G),n.strokeStyle=H,n.lineWidth=1.5,n.beginPath(),n.arc(0,0,6,0,Math.PI*2),n.stroke(),n.fillStyle=H,n.beginPath(),n.arc(0,0,2,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(5,-5),n.lineTo(32,-28),n.lineTo(42,-28),n.stroke(),n.fillStyle="#0a1727e6",n.fillRect(42,-41,87,26),n.fillStyle=H,n.font="600 13px Inter, sans-serif",n.fillText(ae,50,-23),n.restore())}}}function me(U,G,ge,K,se,oe){let{clientWidth:J,clientHeight:ue}=i;c.calls=c.triangles=c.visible=0,c.textures=o.hidden?0:1;let{width:Me,height:ae,scale:H}=t?i:Id(J,ue,devicePixelRatio,se,!o.hidden,c.profile);if(O(Me,ae),s.fov=oe?.fov??33,s.aspect=p/m,s.far=oe?.department&&oe.x>=Mt?4200:2400,s.updateProjectionMatrix(),g=m/(2*Math.tan(s.fov*te*.5)),oe)k.set(oe.x,oe.y,oe.z),s.rotation.set(oe.pitch,-oe.yaw,0,"YXZ");else{let{az:Q,el:ie,dist:V,target:ve}=G;k.set(Math.sin(Q)*Math.cos(ie),Math.sin(ie),Math.cos(Q)*Math.cos(ie)).multiplyScalar(V).add(ve),s.lookAt(ve)}s.updateMatrixWorld(),F.setFromProjectionMatrix(ee.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),D=s.matrixWorld.elements,c.steps=me.monitor.routes?.positions,r.update(U,k,ge,K,c.door,oe?.department,me.monitor,F),oe?.department&&k.x>=Mt&&(U={...U,light:!1,laser:!1});let le=U.light&&Ld(U),Fe=U.light&&Rt(U).multiply(new Le().makeTranslation(0,je,0)).multiply(new Le().makeRotationX(-Math.PI/2)).invert();if(o.hidden?(U.light&&q(le,Fe),x.fill(0),r.root.traverseVisible(Q=>{Q.isMesh&&Fa(Q,F)&&(c.visible++,E(Q))}),P(U,se)):(n.clearRect(0,0,p,m),l.render(U,s,g,le,Fe,F)),!t)return oe?.department?k.x<wi&&dt({...U,beam:!1},H):dt(U,H),o.hidden||l.flush(),s}if(!t){let U,G,ge=new Aa((K,se,oe,J,ue,Me,ae,H)=>{U||(G=document.createElement("canvas"),G.width=K.width,G.height=K.height,U=_u(G,null,r)),Object.assign(U.stats,{lighting:ae,door:H}),U.monitor=Me,U(oe,null,J,ue,!0,se),K.getContext("2d").drawImage(G,0,0)});me.capture=(K,se,oe,J,ue)=>{ge.update(K,se,oe,J,me.monitor,c.lighting,c.door,ue),c.feedFrames=ge.frames}}return me.monitor={},me.indicate=r.indicate,me.stats=c,me.setMode=h,me}var Ig={cut:Qs,box:Tc,book:Ac,walk:Uc,notebook:Gc,reset:Yc,down:Cc,focus:Qc,expand:Lc,plus:$c,minus:Oc,wide:kc,orbit:Wc,move:Hc,mouse:Vc,info:Ea,Machine:Ra,Field:Kc,Couch:wc,Equipment:Ec,QA:Pa,rotation:jc,imaging:zc,eye:Dc,mv:Xc,kv:Jc,laser:Pc,light:tu,beam:Rc,markers:Nc,slabs:Qs,water:Ic,chamber:qc,bb:Pa,ruler:Zc,close:iu,slider:eu,mlc:Ca,iso:Fc,locate:Bc,remove:nu},N=i=>document.querySelector(i),Xa=i=>[...document.querySelectorAll(i)],Ji=i=>'<b data-icon="'+i+'"></b>';function Qd(){for(let i of Xa("b[data-icon]:empty")){let[e,t,n]=Ig[i.dataset.icon];i.innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+n.map(([r,s])=>"<"+r+" "+Object.entries(s).map(([o,a])=>o+'="'+a+'"').join(" ")+"/>").join("")+"</svg>"}}var Ze=N("#scene"),Ut=_u(Ze,()=>{Tu(),mn()}),Jn=N("#panel"),Fn=N("dialog"),Qn=new Map,Bn=[],di=[],Kn=[],ls=[],Ki=[],De=!1,Tr=100,dn=null,eh={start:0,end:Qe,step:1},cs={...eh},pe=new Ia(i=>fi!=="Equipment"||jt(M,ze(M)).error?!1:(mr(M,i),Cu()),()=>Nt()),M=Gi(),fi="Machine",ft=null,be={},qa=0,th=0,os=0,as=0,bu=0,Mu=!1,Su=i=>+i.toFixed(2),wt=i=>i.toFixed(1),hn=od(),Er=ad(()=>M,i=>{pe.reset(),Bs(M),Nt(i),i&&hn.placement(M)}),pn=hd(Ze,()=>M,mn,Ut.monitor),nh=new ua,Bt=ed({shift:nh,audio:hn,walk:pn,state:()=>er?.state??M,pause:()=>pe.pause(),refresh:Nt,rebuild:St,notes:ls,modal:rn,log:Ki,review:()=>so("logQA"),water:{logs:{exposures:Bn,pairs:di,survey:Kn},exportBench(i){Qi("mpvl-instrument-bench.csv",i)},exportCharge(){Qi("mpvl-synthetic-charge.csv",ec(Xi(Bn)))},get meter(){return De},get mu(){return Tr},count(i){return i==="survey"?Kn.length:i==="pair"?di.length:De?Bn.length:Qn.size},maxMU:ks,review(i){if(i==="survey")return so("surveyReview");if(i==="pair")return so("reviewPairs");wu()},setup(){re||ft||pe.active||(Us(M),De=!0,St())},setMeter(i){De=i,Nt()},acquire(i){if(!Bt.active||pe.active||re||ft)return;if(i==="survey")return ah();if(i==="pair"){let t=oh();return t?"Saved pair \xB7 Moving "+wt(t.raw)+" \xB7 Fixed "+wt(t.reference)+" \xB7 Corrected "+wt(t.corrected)+" a.u.":void 0}if(!Cu())return;let e=jt(M,ze(M)).depth;return"Saved at "+wt(e)+" cm \xB7 "+(De?dn.charge.toFixed(3)+" nC":wt(Qn.get(e))+" a.u.")}},transfer(i,e){re||ft||pe.active||(e?!e.place(M):!Lf(M,i))||(hn.transfer(i),St())},restoreKit(i,e){M=i,De=e,St()},equipment(i,e){re||ft||pe.active||!ma(M,i,e)||(i==="water"&&["place","prepare"].includes(e)&&(De=!0),hn.equipment(M,e),St())},record(){if(re||ft||pe.active)return;let i=fh();return i&&hn.consoleReading(),i},edit(i,e){if(!(re||pe.active||!pn.held)){if(i==="width"||i==="position")return lh(i,e);if(Object.hasOwn(bt,i))return Ef(M,i,e),Nt();if(i==="index")return mf(M,e)?(hn.placement(M),St()):void 0;["z","depth","mu","riseX","riseY","refDrift"].includes(i)?ao(i,e):M[i]=e,Nt()}}}),Lg=pd(Ze,Ut.stats,mn);N("#lighting").onchange=i=>{Ut.stats.lighting=+i.target.value,mn()};N("#door").onchange=i=>{if(!i.target.checked&&pn.inDoorway){i.target.checked=!0;return}Ut.stats.door=i.target.checked,Nt(),hn.door()};function Tu(){N("#rendererStatus").textContent=Ze.dataset.renderer}N("#rendererMode").onchange=i=>{Ut.setMode(i.target.value),Tu(),mn()};Tu();function Un(i="Perspective"){let e=Ze.clientWidth/Ze.clientHeight,[t,n,r,s]={Perspective:[-48,18,635,7],Front:[0,5,640,0],Side:[-90,4,608,0],Overhead:[0,89.99,655,0],Isocenter:[-35,25,145,0],Head:[-25,-19,125,0]}[i]||[-48,18,635,7];be={az:t*te,el:n*te,dist:r*Math.max(1,1.19/e),target:new _(0,i==="Perspective"?-9:i==="Head"?65:0,s)},N("#view").value=i,mn()}function mn(i=!1){Mu=i,clearTimeout(th),qa||(qa=requestAnimationFrame(ih))}function ih(i){if(i-bu<15){qa=requestAnimationFrame(ih);return}N("#view").value==="Head"&&(be.target.set(65*Math.sin(M.g*te),65*Math.cos(M.g*te),0),be.az=Math.atan2(-.41*Math.cos(M.g*te)-.33*Math.sin(M.g*te),.85),be.el=Math.asin(.41*Math.sin(M.g*te)-.33*Math.cos(M.g*te))),qa=0;let e=Math.min(.18,(i-bu)/470);bu=i,os+=nt(+M.mv-os,-e,e),as+=nt(+M.kv-as,-e,e);let t=os!==+M.mv||as!==+M.kv,n=pn.advance(i),r=Bt.advanceStaff(i);t||=r;let s=performance.now(),o=Bt.cameras,a=!!o?.[1];try{Ut.capture(o,M,os,as,i)}catch(l){console.warn("Vault camera unavailable",l),Ut.capture(null),a=null}o&&Bt.cameraStatus(a);let c=Ut(M,be,os,as,Mu||t,pn.view);hn.frame(c,M,os,as,i,Bt.active),Bt.active?Bt.draw(c):(Er.draw(c),Dg(c)),Lg(i,performance.now()-s),n?mn(!0):t?mn():Mu&&Ze.dataset.renderer==="CPU"&&(th=setTimeout(()=>mn(),240))}function Dg(i){let e=N("#axis").getContext("2d");e.clearRect(0,0,210,210),e.save(),e.translate(105,105);let t=[[1,0,0,"X","#ff797c"],[0,0,-1,"Y","#61e2a8"],[0,1,0,"Z","#75b5ff"]];for(let[n,r,s,o,a]of t){let c=new _(n,r,s).transformDirection(i.matrixWorldInverse),l=c.x*64,u=-c.y*64;e.beginPath(),e.moveTo(-l*.6,-u*.6),e.lineTo(0,0),e.lineWidth=4,e.strokeStyle=a+"66",e.stroke(),e.beginPath(),e.moveTo(0,0),e.lineTo(l,u),e.strokeStyle=a,e.stroke(),e.fillStyle=a,e.beginPath(),e.arc(l,u,18,0,Math.PI*2),e.fill(),e.fillStyle="#112130",e.font="bold 23px Inter, sans-serif",e.textAlign="center",e.fillText(o,l,u+8)}e.restore()}function Zd(i,e=!1){let t=i.getContext("2d"),n=i.width,r=n/46;t.save(),t.fillStyle="#0a1320",t.fillRect(0,0,n,n),t.translate(n/2,n/2),t.scale(r,-r),e||t.rotate(M.c*te),!e&&M.c%90!==0&&t.scale(.76,.76);let s=(a,c,l,u,d)=>{t.fillStyle=d,t.fillRect(a,c,l,u)};e&&At.forEach(([a,c],l)=>{let[u,d]=M.leaves[l],h=l===M.pair;s(-20,a,u+20,c-a-.04,h?"#21978b":"#355564"),s(d,a,20-d,c-a-.04,h?"#21978b":"#46556b"),h&&s(-20,a,40,c-a,"#5eeeda44")});for(let[a,c,l,u]of Fs(M))s(a,l,c-a,u-l,"#f4c96799");for(let a=-20;a<=20;a+=e?1:5){let c=a===0?"#b3d5e8aa":a%5?"#7499ba1a":"#7499ba40";s(a,-20,1.5/r,40,c),s(-20,a,40,1.5/r,c)}t.strokeStyle="#ffda83",t.lineWidth=e?.105:.31,t.strokeRect(M.x1,M.y1,M.x2-M.x1,M.y2-M.y1),t.fillStyle="#f9fbff",t.beginPath(),t.arc(0,0,e?.14:.46,0,Math.PI*2),t.fill();let o=ac(M);o&&(t.beginPath(),t.arc(o.u,o.v,e?.42:.93,0,Math.PI*2),t.fillStyle="#ce97ff",t.fill(),t.lineWidth=e?.12:.3,t.strokeStyle="#241434",t.stroke()),t.scale(1,-1),t.font="600 "+(e?1.05:3.1)+"px Inter, sans-serif",t.textAlign="center",t.fillStyle="#adbfce";for(let[a,c,l]of[["Y",0,-20.2],["X",21,1]])t.fillText(a,c,l);if(e)for(let a=-20;a<=20;a+=5)t.fillText(a,a,21.6),t.fillText(a,-21.5,-a+.3);t.restore()}function Nt(i=!1){let{distance:e,name:t}=Wi(M),n=re?.id==="odi";Ut.indicate(re?null:e),n&&(e=re.result.indicated),re&&(N("#instrument").innerHTML=Ad(re)),N("#bev").disabled=!!re,N("#bev").title=re?"Field controlled by QA setup":"Expand beam\u2019s-eye view",N("#odi").innerHTML=Number.isFinite(e)?e.toFixed(n?2:1)+" <em>cm</em>":"\u2014",N("#odiRow").title=t?"Optical distance to "+t:"Central axis misses all setup surfaces",N("#dims").innerHTML=Su(M.x2-M.x1)+" \xD7 "+Su(M.y2-M.y1)+" <em>cm</em>",Bt.active||Zd(N("#field")),N("#editor")&&Zd(N("#editor"),!0);for(let r of Xa("[data-key]")){let s=r.dataset.key,o=rh(s);s==="depth"&&(r.max=$e(M)||Qe),r.type==="range"?(r.value=o,r.style.setProperty("--val",(o-r.min)/(r.max-r.min)*100+"%")):r.type==="number"&&document.activeElement!==r?r.value=r.step==="1"?o:wt(o):r.getAttribute("role")==="switch"&&r.setAttribute("aria-checked",o)}if(N("#laserWarning").hidden=fi==="QA"||!Object.values(M.laserMm).some(Boolean),N("#qaReadout")&&Xg(),N("#scan")&&Hg(),N("#tankSetup")&&(Bg(),nd(M,pe.active,di.length)),N("#surveyPanel")&&fa(N("#surveyPanel"),M,pe.active,Kn.length),N("#tankReference")&&(N("#tankReference").textContent=$e(M)?"water surface":"tank floor"),Bt.beamOn&&!Ut.monitor.beamOn&&hn.beamStart(),Ut.monitor.beamOn=Bt.beamOn,Object.assign(Ut.monitor,Bt.monitor),Ut.monitor.inventory=er?.state??M,Ut.monitor.water=!!M.objects.water,Ut.monitor.reading=re||ft||pe.active?null:M.objects.water?ze(M)?.depth:M.laser?bi(M)?.distance:null,Bt.sync(e,t,ft?"Finish the unknown shift in Laboratory to use the equipment.":re?"Temporary QA station. Return to Laboratory to operate it.":pe.active?"Scan paused. Return to Laboratory to resume or stop it.":""),Er.sync(pe.active),N("#offset")){let r=ut(M,M.active);N("#offset").textContent=[r.x,-r.z,r.y].map(wt).join(" / ")+" cm"}for(let r of Xa(".rowInfo"))r.textContent="Y from "+At[M.pair].join(" to ")+" cm";mn(i)}function rh(i){return i.startsWith("ref.")?(M.objects.water.detector??zs)[i.slice(4)]:i==="riseX"||i==="riseY"?M.objects.water[i]:i==="fill"?$e(M):i==="mu"?Tr:i.startsWith("test.")?re.values[i.slice(5)]:i.startsWith("laser.")?M.laserMm[i.slice(6)]:i==="depth"?Su(ze(M).depth??0):i==="pair"?M.pair+1:i==="A"||i==="B"?M.leaves[M.pair][+(i==="B")]:i.startsWith("o.")?M.objects[M.active][i.slice(2)]:M[i]}function ao(i,e){if(pe.reset(),e=Math.round(e*10)/10,i.startsWith("o.")&&Er.reset(),i==="mu")Tr=Math.round(e);else if(i.startsWith("test.")){let t=i.slice(5);re.values[t]=$n[re.id].inputs[t].step===1?Math.round(e):e,oo()}else if(i.startsWith("laser."))M.laserMm[i.slice(6)]=e;else if(i==="riseX"||i==="riseY")M.objects.water[i]=e;else if(i.startsWith("ref."))M.objects.water.detector[i.slice(4)]=e;else if(i==="fill")lc(M,e);else if(i==="depth")mr(M,e);else if(i==="pair")M.pair=Math.round(e)-1;else if(i==="A"||i==="B"){let t=M.leaves[M.pair];i==="A"?t[0]=Math.min(t[1],e):t[1]=Math.max(t[0],e)}else if(i.startsWith("o.")){let t=M.objects[M.active],n=i==="o.h"?e-t.h:0;t[i.slice(2)]=e,Bs(M,n)}else/^[xy][12]$/.test(i)?M[i]=i[1]==="1"?Math.min(e,M[i[0]+"2"]):Math.max(e,M[i[0]+"1"]):M[i]=e}function rt(i,e,t,n,r="cm",s=!1,o=.1){let a=' data-key="'+i+'" aria-label="'+e+'" min="'+t+'" max="'+n+'" step="'+(i==="pair"?1:o)+'"';return'<div class="control"><div class="line">'+e+'<div class="numbers"><input type="number"'+a+"><em>"+r+'</em></div></div><input type="range"'+a+">"+(s?'<div class="ticks">'+[0,90,180,270,360].map(c=>"<span>"+c+"\xB0</span>").join("")+"</div>":"")+"</div>"}var Zi=(i,e)=>'<button class="switch" role="switch" data-key="'+i+'">'+Ji(i)+e+"</button>",fn=(i,e,t)=>"<section><h2>"+Ji(i)+e+"</h2>"+t+"</section>",Y=(i,e,t="")=>'<button class="'+t+'" data-act="'+i+'">'+e+"</button>",Je=(...i)=>'<div class="row">'+i.join("")+"</div>";function sh(){return rt("pair","Leaf pair",1,60,"/ 60")+'<p class="rowInfo"></p>'+rt("A","Bank A tip",-20,20)+rt("B","Bank B tip",-20,20)+Je(Y("open","Retract all"),Y("round","Circle"),Y("close","Close all"))}function Fg(){return fn("water","Chamber depth in water","<p>Replace the couch setup. Start with an empty tank or jump to a full tank at 5 cm depth and 100 cm water SSD.</p>"+Y("buildTank","Build water setup","action")+Y("scan","Set up water scan","action"))}function Ug(){return`<section><details id="tankSetup" open>
    <summary>Tank setup <span id="volume"></span></summary>
    <p id="tankHint" role="status"></p>
    <details id="tankLevel"${tt(M)?" open":""}>
      <summary>Leveling <span id="levelStatus"></span></summary>
      <div class="vialPanel">
        <svg viewBox="-50 -50 100 100" aria-hidden="true">
          <circle r="45" fill="#173837" stroke="#5b9287"/>
          <path d="M0 -44V44M-44 0H44" stroke="#4a776f"/>
          <circle r="11" fill="none" stroke="#96cebc"/>
          <circle id="bubble" r="7" fill="#daff9c"/>
          <text y="-33">+Y</text><text x="36" y="-4">+X</text>
        </svg>
        <div>High side<br><strong id="highSide"></strong><br><span id="levelOffset"></span></div>
      </div>
      ${Je(Y("inspectLevel","Inspect vial"),Y("tank","Tank view"))}
      <p>Center the bubble. Each screw pair sets the height difference across 40 cm in the tank\u2019s own axes.</p>
      ${rt("riseX","X screw pair",-Hi,Hi,"mm")}
      ${rt("riseY","Y screw pair",-Hi,Hi,"mm")}
      ${Je(Y("tiltTank","Add tilt"),Y("levelTank","Auto level"))}
    </details>
    ${rt("fill","Water column",0,Qe)}
    ${Je(Y("drain","Drain"),Y("fillTank","Fill to 30 cm"))}
    ${Je(Y("mount","Mount chamber"),Y("plug","Connect cable"))}
    ${Y("alignTank","Align surface to iso","action")}
    ${M.objects.chamber?"":Je(Y("tank","Inspect tank"),Y("scan","Quick setup"))}
  </details></section>`}function Bg(){let i=$e(M),e=M.objects.chamber,t=e?.mounted,n=t&&e.connected;N("#volume").textContent=wt(ni**2*i/1e3)+" L";let r=(f,p,m)=>{let g=N('#tankSetup [data-act="'+f+'"]');g.disabled=pe.active||!!p,m&&(g.textContent=m)},{riseX:s,riseY:o}=M.objects.water,a=Math.acos(hr(M.objects.water).y)/te;N("#levelStatus").textContent=tt(M)?a.toFixed(3)+"\xB0 tilt":"Level",N("#levelStatus").classList.toggle("warning",tt(M)),N("#bubble").setAttribute("cx",8*s),N("#bubble").setAttribute("cy",-8*o);let c=(f,p)=>f?(f>0?"+":"\u2212")+p:"";N("#highSide").textContent=[c(s,"X"),c(o,"Y")].filter(Boolean).join(" and ")||"None";let l=ze(M);N("#levelOffset").textContent=l?.offset!=null?"Axis offset "+(Math.round(l.offset*1e3+1e-8)/100).toFixed(2)+" mm":"Bubble moves uphill",r("tiltTank",!1),r("levelTank",!tt(M)),r("drain",!i),r("fillTank",i===Qe),r("mount",!1,t?"Unmount":"Mount chamber"),r("plug",!t,n?"Disconnect":"Connect cable"),r("alignTank",!i||tt(M));let{error:u}=jt(M,l),d=N("#tankHint"),h=u||"Ready to measure. Adjust cavity depth below.";d.textContent!==h&&(d.textContent=h)}function Eu(){Bt.active?hn.consoleReading():hn.reading(M)}function oh(){let i=Jr(M);if(!i.error)return di.push(i),Eu(),i}function ah(){let i=jr(M);if(!i.error)return Kn.push(i),Eu(),"Saved "+i.width+" \xD7 "+i.width+" cm \xB7 X "+wt(i.x)+" cm \xB7 "+i.reading.toFixed(2)+" a.u."}function lh(i,e){!pe.active&&!re&&!ft&&vf(M,i,e)&&pe.reset(),Nt()}function Cu(){let i=ze(M),e=De?xf(M,i,Tr):jt(M,i);return e.error?!1:(De?(dn=e,Bn.push(e)):Qn.set(e.depth,e.reading),Eu(),!0)}function Ng(){let i=(e,t)=>`
    <label>${t} (cm)
      <input type="number" data-scan="${e}" min="${e==="step"?.1:0}"
        max="${Qe}" step="0.1" value="${cs[e]??""}" required>
    </label>`;return`<details id="autoScan">
    <summary>Auto scan <span id="runState"></span></summary>
    <div class="scanInputs">
      ${i("start","Start")}${i("end","End")}${i("step","Step")}
    </div>
    <p id="planHint"></p>
    <progress id="scanProgress" aria-label="Depths sampled" hidden></progress>
    ${Je(Y("runScan","Start scan"),Y("stopScan","Stop"))}
  </details>`}function ch(){return md(cs.start,cs.end,cs.step)}function kg(i,e){let{depths:t,shortLastStep:n,error:r}=ch(),{active:s,status:o,count:a}=pe;for(let f of Xa("#autoScan input, #panel [data-key]"))f.disabled=s;let c=N('[data-act="runScan"]');c.disabled=!!(r||i),c.textContent=o==="running"?"Pause":o==="paused"?"Resume":"Start scan",N('[data-act="stopScan"]').hidden=!s;let l=N("#scanProgress");l.hidden=o==="idle",l.max=t?.length||1,l.value=a;let u={running:"Running",paused:"Paused",complete:"Complete",stopped:"Stopped"};N("#runState").textContent=o==="idle"?"":u[o]+" \xB7 "+a+" / "+pe.depths.length;let d=N("#planHint");if(d.classList.toggle("warning",!!(r||i)),r||i){d.textContent=r||i;return}if(a){let f=pe.depths[a-1],p=De?e.at(-1):e.find(g=>g.depth===f),m=[wt(f)+" cm"];p.pdd!=null?m.push(wt(p.pdd)+"% PDD"):m.push(De?p.charge.toFixed(3)+" nC":wt(p.reading)+" a.u."),De&&m.push(a*Tr+" MU logged"),d.textContent=m.join(" \xB7 ");return}let h=[t.length+" depths"];De&&h.push(t.length*Tr+" MU total"),n&&h.push("shorter final step"),e[0]?.pdd==null&&!t.includes(Os)&&h.push("no 2 cm point for PDD"),d.textContent=h.join(" \xB7 ")}function Og(){return`<div id="meter">
    <div class="row" role="group" aria-label="Measurement mode">
      <button data-act="signalMode">Signal</button>
      <button data-act="chargeMode">Electrometer</button>
    </div>
    <div id="liveSignal" class="line"><strong>Synthetic signal</strong><output id="signal"></output></div>
    <div id="electrometer" hidden>
      ${rt("mu","Monitor units",1,ks,"MU",!1,1)}
      <div class="chargeDisplay" aria-live="polite">
        <div class="line"><strong>Simulated charge</strong><output id="charge"></output></div>
        <div id="held"></div>
      </div>
      ${Je(Y("expose","Expose & log"),Y("zeroMeter","Zero display"))}
    </div>
    ${Je(Y("record","Record point"),Y("review","Review"))}
    <p id="recordHint"></p>
    ${Ng()}
    <div id="trace"></div>
  </div>`}function uh(i){let{error:e,depth:t,reading:n}=jt(M,i),r=De?Xi(Bn):oa(Qn);for(let[l,u]of[["chargeMode",De],["signalMode",!De]]){let d=N('[data-act="'+l+'"]');d.disabled=pe.active,d.classList.toggle("on",u),d.setAttribute("aria-pressed",u)}N("#electrometer").hidden=!De,N("#liveSignal").hidden=De;let s=N('[data-act="record"]');s.hidden=De;let o=r[0]?.pdd!=null,a;if(De)N("#charge").textContent=(dn?.charge??0).toFixed(3)+" nC",N("#held").textContent=dn?"Held \xB7 "+wt(dn.depth)+" cm \xB7 "+dn.mu+" MU \xB7 "+(dn.charge/dn.mu).toFixed(5)+" nC/MU":"Each exposure starts at zero.",N('[data-act="expose"]').disabled=pe.active||!!e,N('[data-act="zeroMeter"]').disabled=pe.active||!dn,a=o?"PDD uses charge per MU. Try doubling the monitor units at the same depth.":"Expose at 2 cm to normalize charge per MU to 100%.";else{N("#signal").textContent=e?"\u2014":wt(n)+" a.u.";let l=Qn.has(t);s.disabled=pe.active||!!e||l,s.textContent=l?"Recorded \u2713":"Record point",a=o?"PDD normalized at 2 cm. Try depths of 0, 1, 5, 10, 20 and 30 cm.":"Record the peak at 2 cm to normalize your readings to 100%."}let c=N('[data-act="review"]');c.disabled=!r.length,c.textContent="Review ("+r.length+")",N("#recordHint").textContent=e||a,N("#recordHint").hidden=pe.active,kg(e,r),N("#trace").innerHTML=r.length?du(r,t):""}function wu(){let i=De?Xi(Bn):oa(Qn);rn(De?"Simulated electrometer log":"Synthetic depth scan",`<p>100 cm water SSD \xB7 10 \xD7 10 cm field \xB7 On axis<br>
      ${De?"Each row is a separate exposure. The plot combines repeats at the same depth. PDD uses charge per MU relative to 2 cm.":"PDD (%) = 100 \xD7 signal at depth / signal at 2 cm."}
      ${i[0]?.pdd==null?"Record the peak at 2 cm to calculate PDD.":""}</p>
    ${du(i)}
    ${Je(Y("export","Download CSV"),Y("clear","Clear readings"))}
    <table id="samples">
      <thead><tr><th>Depth (cm)</th>
        ${De?"<th>MU</th><th>nC</th><th>nC/MU</th>":"<th>Signal (a.u.)</th>"}
        <th>PDD (%)</th><th></th></tr></thead>
      <tbody>${i.map(({depth:t,reading:n,pdd:r,mu:s,charge:o},a)=>`
        <tr><td>${wt(t)}</td>
          ${De?`<td>${s}</td><td>${o.toFixed(3)}</td><td>${n.toFixed(5)}</td>`:`<td>${wt(n)}</td>`}
          <td>${r==null?"\u2014":wt(r)}</td>
          <td><button data-act="drop-${De?a:t}" aria-label="Delete reading ${a+1} at ${t} cm">${Ji("remove")}</button></td></tr>`).join("")}
      </tbody>
    </table>`)}function zg(){if(De)return Qi("mpvl-synthetic-charge.csv",ec(Xi(Bn)));Qi("mpvl-synthetic-depth-scan.csv",gf(oa(Qn)))}function Qi(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([e],{type:"text/csv"})),t.download=i,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)}function Vg(){return fn("water","Chamber depth in water",`<div id="scan">
      <div class="line">Water SSD <output id="ssd"></output></div>
      <div class="line">Central axis offset <output id="axisOffset"></output></div>
      <p id="scanStatus"></p>
      <div id="depthControl">${rt("depth","Cavity depth",0,Qe)}</div>
      ${Y("immerse","Move cavity to 5 cm depth","action")}
      ${Og()}
      ${Je(Y("tank","Inspect tank"),Y("scan","Reset scan"))}
    </div>`)}function Hg(){let i=ze(M);uh(i);let{vertical:e,ssd:t,offset:n,depth:r,submerged:s}=i,o=u=>u==null?"\u2014":wt(u)+" cm";N("#ssd").textContent=o(t),N("#axisOffset").textContent=o(n),N("#depthControl").hidden=!s||tt(M);let a=$e(M),c=N('[data-act="immerse"]');if(c.hidden=s||r==null||tt(M),c.hidden||(c.textContent="Move cavity to "+Math.min(5,a)+" cm depth"),!a){N("#scanStatus").textContent="Tank empty. The chamber stays at its current height during filling.";return}if(tt(M)){N("#scanStatus").textContent="Water stays horizontal. Vertical depth = "+o(r)+". Level the tank to use the depth control.";return}let l=[];e?t==null&&l.push("The central axis misses the water surface."):l.push("Set gantry to 0\xB0 for the fixed-SSD exercise. Depth is vertical."),r==null?l.push("Cavity outside the tank footprint. Adjust X or Y."):s?n>1e-7?l.push("Cavity off axis. Check the chamber and couch offsets."):e&&t!=null&&l.push("On axis. Source to cavity = water SSD + depth = "+o(t+r)+"."):l.push(r<0?o(-r)+" above water.":o(r-a)+" below the water volume."),N("#scanStatus").textContent=l.join(" ")}var re=null,er=null;function oo(){re.result=yd(re.id,re.values),M=re.result.s}function Au(){re&&(M=er.state,be=er.camera,N("#view").value=er.view,re=er=null)}function Wa(i,e){ft=null,i==="laser"?Au():(er||(er={state:M,camera:be,view:N("#view").value}),re=e??{id:i,values:ou(i)},oo(),Un(["angles","wl"].includes(i)?"Perspective":"Isocenter"),i==="output"&&(be.target.y=-15,be.el=12*te)),St(),Jn.scrollTop=0}function Gg(){return re?.seed?`<div id="practice">Set ${re.seed} \xB7 Station ${re.index+1} / ${Mr.length}
    ${Je(Y("retrySet","Retry"),Y("endSet","End set"),!re.hidden&&re.index+1<Mr.length?Y("nextSet","Next \u2192","on"):"")}
    ${re.hidden?"Investigate the reading, then reveal the error.":"Record the result before leaving this station."}
  </div>`:`<details id="practice">
    <summary>Repeatable QA practice</summary>
    <p>Investigate one hidden fault at each of ${Mr.length} stations. Share the set number to repeat the same sequence.</p>
    <label class="line">Set number <span class="numbers"><input id="setNumber" type="number" min="1" max="999999" step="1" required value="${1+Math.floor(Math.random()*999999)}"></span></label>
    ${Y("startSet","Start practice","action")}
  </details>`}function fh(){let i=re?Td(re):Df(M);if(!i)return;Ki.push(i);let e=N('[data-act="logQA"]');return e&&(e.textContent="Log ("+Ki.length+")"),i}function Wg(){let i=Je(Y("qa-couch","Couch shift"),Y("qa-laser","Laser shift"))+Y("qa-unknown","Try an unknown shift","action");return M.objects.bb?fn("QA","Room laser check",`<div id="qaReadout">
      <div class="line">Laser to BB distance <output id="qaDistance"></output></div>
      <div id="qaViews"></div>
      <div class="qaLegend"><span>\uFF0B Lasers</span><span>\u25CB BB center</span><span>\u25CF Iso</span></div>
      <table id="qaVectors">
        <thead><tr><th>Room (mm)</th><th>X</th><th>Y</th><th>Z</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>
    <p id="qaHint"></p>
    ${ft?"":Y("saveQA","Record laser check","action")}
    ${Je(Y("bbIso","BB to iso"),Y("inspectBB","Inspect BB"))}
    ${ft?Je(Y("guess-couch","Couch moved"),Y("guess-laser","Lasers moved")):'<p class="qaNote">Each example replaces the couch setup and resets the lasers.</p>'+i}`)+(ft?"":Jd()):fn("QA","Room laser check","<p>Compare the room lasers with the center of a ball-bearing (BB) phantom at mechanical isocenter.</p><p>Replace the couch setup with the BB phantom. Start centered or choose a 5 mm mismatch to investigate.</p>"+Y("qa-baseline","Set up laser check","action")+i)+Jd()}function Jd(){return fn("laser","Laser offsets from iso",Zi("laser","Room lasers")+"<p>Shift the simulated laser planes in room coordinates. Offsets stay active across tabs.</p>"+rt("laser.x","Lateral \xB7 X",-5,5,"mm")+rt("laser.y","Longitudinal \xB7 Y",-5,5,"mm")+rt("laser.z","Vertical \xB7 Z",-5,5,"mm")+Y("zeroLasers","Zero laser offsets","action"))}function Xg(){let i=bi(M);ft||(N('[data-act="saveQA"]').disabled=!M.laser);let{ball:e,laser:t,residual:n,distance:r}=i;N("#qaViews").innerHTML=Ma(i,M.laser),N("#qaDistance").textContent=M.laser?wt(r)+" mm":"\u2014";let s=(c,l)=>{let u=l.map(d=>{let h=Math.round(d*10)/10;return"<td>"+(h>0?"+":"")+wt(h)+"</td>"});return"<tr><th>"+c+"</th>"+u.join("")+"</tr>"};if(ft){N("#qaVectors tbody").innerHTML=s("Laser \u2212 BB",n),N("#qaHint").textContent="What shifted at the start? Choose BB to iso to test whether recentering removes the mismatch.";return}N("#qaVectors tbody").innerHTML=s("BB \u2212 iso",e)+(M.laser?s("Laser \u2212 iso",t)+s("Laser \u2212 BB",n):"");let o=Math.hypot(...e)>1e-8,a="All three centers coincide. Compare the two 5 mm examples below.";M.laser?o&&r<1e-8?a="The lasers meet the ball away from isocenter. Choose BB to iso to expose the offset.":o?a="The ball is off isocenter. Choose BB to iso and check whether the mismatch remains.":r>1e-8&&(a="The ball is at isocenter. The remaining difference comes from the lasers. Try zeroing their offsets below."):a="Turn on Room lasers below to compare the centers.",N("#qaHint").textContent=a}var dh=["Machine","Field","Couch","Equipment","QA"];function St(){if(hn.forget(),Er.reset(),pe.reset(),N("nav").innerHTML=dh.map(e=>Y(e,Ji(e)+e,fi===e?"on":"")).join(""),fi==="QA"&&(Jn.innerHTML=Sd(re?.id??"laser",Ki.length)+Gg()+(re?wd(re,rt,Y,Je):Wg()),N("#procedure").onchange=e=>Wa(e.target.value)),fi==="Machine"&&(Jn.innerHTML=fn("rotation","Rotation",rt("g","Gantry",0,360,"\xB0",!0)+rt("c","Collimator",0,360,"\xB0",!0))+fn("imaging","Imaging",Zi("mv","MV EPID")+Zi("kv","kV source & detector"))+fn("eye","Visualization",Zi("laser","Room lasers")+Zi("light","Light field")+Zi("beam","Beam path")+Zi("markers","Source & isocenter"))),fi==="Field"&&(Jn.innerHTML=fn("slider","Jaw positions",Zi("cut","Head cutaway")+Je(...[5,10,20,40].map(e=>Y("jaw"+e,e+" \xD7 "+e)))+["x1","x2","y1","y2"].map(e=>rt(e,e.toUpperCase(),-20,20)).join("")+"<p>Signed edges at isocenter in cm.</p>")+fn("mlc","Multileaf collimator",Y("edit",Ji("expand")+"Open leaf editor","action")+sh())),fi==="Couch"&&(Jn.innerHTML=fn("move","Couch position",rt("x","Lateral \xB7 X",-30,30)+rt("y","Longitudinal \xB7 Y",-100,100)+rt("z","Vertical \xB7 Z",...Sa)+rt("rot","Rotation",-90,90,"\xB0")+Je(Y("home","Home couch"),Y("surface","Top to iso"))+Je(Y("saveODI","Record ODI"),Y("odiBook",'Notes <span class="noteCount"></span>'))+"<p>Z is the tabletop height relative to isocenter. Positive Y moves toward the gantry at 0\xB0.</p>")+fn("locate","Alignment","<p>"+(M.active?Be[M.active][0]+' \xB7 X / Y / Z<br><span id="offset"></span>':"Place equipment to track a reference point.")+"</p>"+(M.active?Y("align","Align with isocenter","action"):"")+Y("iso","Inspect isocenter","action"))),fi==="Equipment"){let e=M.active,t=M.objects[e],n=ot(M),r=M.objects.water&&M.objects.chamber;Jn.innerHTML=(e?Er.panel():"")+(n?Ug()+td(M,rt,Y,Je):di.length?Y("reviewPairs","Reference pairs ("+di.length+")","action"):"")+(r?Vg()+wf(Y,Je):Kn.length?Y("surveyReview","Field survey ("+Kn.length+")","action"):"")+fn("Equipment","Equipment tray",Object.entries(Be).map(([s,[o]])=>Y("add-"+s,Ji(s)+o+"<span>"+(M.carried[s]?"Carried \xB7 place":s===e?"Selected":M.objects[s]?"On couch":["slabs","bb","water"].includes(s)&&["slabs","bb","water"].some(a=>M.objects[a])?"Replace":"+ Add")+"</span>","equip "+(e===s?"on":""))).join(""))+(n?"":r?Y("buildTank","Build water setup","action"):Fg())+(t?fn("move",Be[e][0],"<p>Room X / Y / Z at "+{water:'<span id="tankReference"></span>',slabs:"top center",bb:"ball center",chamber:"cavity center",ruler:"top center"}[e]+'<br><span id="offset"></span></p>'+Je(Y("align","Align to iso"),Y("center","Center"),Y("remove",Ji("remove")+"Remove"))+rt("o.x","Lateral offset",-25,25)+rt("o.y","Longitudinal offset",-100,50)+rt("o.h","Base above couch",0,60-Be[e][4])+rt("o.r","Rotation",-180,180,"\xB0")+Y("iso","Inspect isocenter","action")):"")}let i=N("#autoScan");i&&(i.ontoggle=()=>{!i.open&&i.isConnected&&pe.pause()}),Qd(),Nt()}function rn(i,e){Bt.interrupt(),pe.pause(),pn.suspend(),N("#content").innerHTML="<h2>"+i+'<div class="push"></div><button id="dismiss" aria-label="Close">'+Ji("close")+"</button></h2>"+e,N("#dismiss").onclick=()=>Fn.close(),Qd(),Fn.showModal(),Fn.scrollTop=0}Fn.onclose=()=>{N("#content").innerHTML="",pn.resume(),Nt()};function hh(){rn("Beam\u2019s eye view",'<canvas width="1024" height="1024" id="editor"></canvas><p>Collimator coordinates at isocenter (cm). Click a row to select it. Drag from the left or right half to move that bank\u2019s tip. Gold outlines the jaws.</p>'+sh());let i=N("#editor"),e=null;function t(n){let r=i.getBoundingClientRect(),s=Math.min(r.height,r.width),o=(n.clientX-r.left-r.width/2)*46/s,a=(r.top+r.height/2-n.clientY)*46/s;if(n.type==="pointerdown"){let c=At.findIndex(([l,u])=>a>=l&&a<u);if(c<0)return;M.pair=c,e={x:o,key:o<0?"A":"B"},i.setPointerCapture(n.pointerId)}else if(e&&Math.abs(e.x-o)>.06)ao(e.key,nt(o,-20,20));else return;Nt(!0)}i.onpointerdown=i.onpointermove=t,i.onlostpointercapture=()=>e=null,Nt()}function so(i){if(i==="saveODI"){if(re||pe.active)return;let e=Yf(M);e&&(ls.push(e),hn.odi(M))}if(i==="odiBook")return rn("Optical distance notes",Kf(ls,Je,Y));if(i==="exportODI")return Qi("mpvl-optical-distance.csv",Zf(ls));if(i==="clearODI")return rn("Clear optical distance notes?","<p>Keep the current couch position and all other records.</p>"+Y("confirmODI","Clear notes","action"));if(i==="confirmODI"&&(ls.length=0,Fn.close()),i==="endSet")return Wa("laser");if(["startSet","retrySet","nextSet"].includes(i)){let e=N("#setNumber");if(e&&!e.reportValidity())return;let t=e?e.valueAsNumber:re.seed,n=e?0:re.index+ +(i==="nextSet");return Wa(Mr[n],_d(t,n))}if(i==="saveQA")return fh();if(i==="logQA")return rn("Synthetic QA log",Ed(Ki,Y,Je));if(i==="csvQA")return Qi("mpvl-synthetic-qa.csv",Cd(Ki));if(i==="clearQA")return rn("Clear all QA records?",Y("confirmClearQA","Clear records","action"));if(i==="confirmClearQA"){Ki.length=0,Fn.close(),St();return}if(i==="resetQA")return Wa(re.id);if(i==="hiddenQA"||i==="revealQA"){re.hidden=i==="hiddenQA",re.hidden&&lu(re.id,re.values),oo(),St(),Jn.scrollTop=0;return}if(i==="faultQA"&&(au(re.id,re.values,!0),oo()),dh.includes(i)){i!=="QA"&&(Au(),ft=null),fi=i,St(),Jn.scrollTop=0;return}if(i.startsWith("qa-")&&(ft=i==="qa-unknown"?Math.random()<.5?"couch":"laser":null,gr(M,ft??i.slice(3)),St(),Jn.scrollTop=0),i.startsWith("guess-")&&ft){let e=i.slice(6)===ft,t=ft==="couch"?"The couch moved the ball \u22123 mm in X and +4 mm in Y. Returning the ball to isocenter removes the full 5 mm mismatch.":"The lasers moved +3 mm in X and \u22124 mm in Y. The ball started at isocenter, so recentering leaves the 5 mm mismatch unchanged.";ft=null,St(),rn(e?"Correct diagnosis":"Review the shift","<p>"+t+"</p>");return}if(i==="bbIso"&&Xn(M,"bb"),i==="zeroLasers"&&(M.laserMm={x:0,y:0,z:0}),(i==="inspectBB"||i.startsWith("qa-"))&&(Un("Custom"),be.target=ut(M,"bb"),be.az=33*te,be.el=21*te,be.dist=34*Math.max(1,Ze.clientHeight/Ze.clientWidth)),i.startsWith("jaw")){let e=+i.slice(3)/2;M.x1=M.y1=-e,M.x2=M.y2=e}if(i==="edit"){hh();return}if(i==="runScan"){pe.status==="running"?pe.pause():pe.status==="paused"?pe.resume():(pe.start(ch().depths),N("#autoScan").scrollIntoView({block:"center"}));return}if(i==="stopScan")return pe.stop();if((["chargeMode","signalMode","align","center","immerse","clearConfirmed"].includes(i)||i.startsWith("drop-"))&&pe.reset(),(i==="chargeMode"||i==="signalMode")&&(De=i==="chargeMode"),i==="zeroMeter"&&(dn=null),(i==="expose"||i==="record")&&(pe.reset(),Cu()),i==="surveySave"&&!pe.active&&ah(),i==="surveyReview"){rn("Profiles &amp; output factors",Af(Kn,Y,Je));let e=N("#logProfile");e&&(e.onclick=()=>{nh.save("profile",la(Kn)),e.textContent="Saved to shift"});return}if(i==="surveyExport")return Qi("mpvl-synthetic-survey.csv",yf(Kn));if(i==="surveyClear")return rn("Clear the field survey?",Y("clearSurveyConfirmed","Clear survey","action"));if(i==="clearSurveyConfirmed"&&(Kn.length=0,Fn.close(),N("#surveyPanel")||St()),i==="reviewPairs")return rn("Reference detector pairs",id(di,Y,Je));if(i==="exportPairs")return Qi("mpvl-synthetic-reference.csv",Tf(di));if(i==="clearPairs")return rn("Clear reference pairs?","<p>The signal and exposure logs will stay unchanged.</p>"+Y("confirmPairs","Clear pairs","action"));if(i==="confirmPairs"&&(di.length=0,Fn.close(),ot(M)||St()),i==="review")return wu();if(i==="export")return zg();if(i.startsWith("drop-")){let e=Number(i.slice(5));if(De?(Bn[e]===dn&&(dn=null),Bn.splice(e,1)):Qn.delete(e),De?Bn.length:Qn.size)return wu();Fn.close()}if(i==="clear"){rn(De?"Clear electrometer log?":"Clear signal readings?","<p>The other measurement mode and tank setup will stay unchanged.</p>"+Y("clearConfirmed","Clear readings","action"));return}if(i==="clearConfirmed"&&(De?(Bn.length=0,dn=null):Qn.clear(),Fn.close()),["attachRef","plugRef","homeRef","savePair"].includes(i)){if(pe.active)return;let e=M.objects.water;i==="attachRef"&&ha(M,!e.detector),i==="plugRef"&&(e.detector.connected=!e.detector.connected),i==="homeRef"&&Object.assign(e.detector,zs),i==="savePair"&&oh()}if(["drain","fillTank","mount","plug","alignTank","tiltTank","levelTank"].includes(i)){if(pe.active)return;if(pe.reset(),(i==="drain"||i==="fillTank")&&ao("fill",i==="drain"?0:Qe),i==="tiltTank"||i==="levelTank"){let e=i==="tiltTank";Object.assign(M.objects.water,{riseX:e?2.4:0,riseY:e?-1.8:0})}i==="alignTank"&&Xn(M,"water"),i==="plug"&&da(M,!M.objects.chamber.connected),i==="mount"&&(M.objects.chamber?.mounted?delete M.objects.chamber:sa(M),M.active="water",St())}(i==="scan"||i==="buildTank")&&(i==="scan"?Us(M):ra(M),St(),Jn.scrollTop=0),(i==="inspectRef"||i==="inspectLevel"||i==="tank")&&pn.exit(),i==="inspectRef"&&(Un("Custom"),be.target=Vs(M),be.az=(M.rot+M.objects.water.r-20)*te,be.el=29*te,be.dist=72*Math.max(1,Ze.clientHeight/Ze.clientWidth)),i==="inspectLevel"&&(Un("Custom"),be.target=new _(...ia).applyMatrix4(Gt(M,"water")),be.az=(M.rot+M.objects.water.r)*te,be.el=85*te,be.dist=24*Math.max(1,Ze.clientHeight/Ze.clientWidth)),(i==="scan"||i==="buildTank"||i==="tank")&&(Un("Custom"),be.target=ut(M,"water"),be.target.y+=Qe/2-$e(M),be.az=-18*te,be.el=12*te,be.dist=(ot(M)?138:118)*Math.max(1,Ze.clientHeight/Ze.clientWidth)),i==="immerse"&&mr(M,5),i==="iso"&&Un("Isocenter"),i==="home"&&Object.assign(M,{x:0,y:0,z:-10,rot:0}),i==="surface"&&(M.z=0),i==="align"&&Xn(M,M.active),i==="center"&&(Er.reset(),Object.assign(M.objects[M.active],{x:0,y:0,r:0}),Bs(M)),i==="remove"&&(Gs(M,M.active),St()),i.startsWith("add-")&&(cc(M,i.slice(4)),St()),["round","open","close"].includes(i)&&(M.leaves=At.map(([e,t])=>{let n=i==="open"?20:i==="close"?0:Math.round(10*Math.sqrt(Math.max(0,25-((e+t)/2)**2)))/10;return[-n,n]})),i==="confirm"&&(Fn.close(),Qn.clear(),Bn.length=0,Kn.length=0,di.length=0,dn=null,Tr=100,cs={...eh},De=!1,Ki.length=0,ls.length=0,Bt.reset(),Au(),ft=null,N("#door").checked=Ut.stats.door=!1,N("#lighting").value=Ut.stats.lighting=1,pn.reset(),M=Gi(),fi="Machine",St(),Un(),Jn.scrollTop=0),Nt()}document.addEventListener("click",i=>{let e=i.target.closest("button");if(e){if(e.dataset.place){Er.act(e.dataset.place),e.dataset.place!=="toggle"&&hn.placement(M);return}e.dataset.act&&so(e.dataset.act),e.dataset.key&&(M[e.dataset.key]=!M[e.dataset.key],e.dataset.key==="cut"&&Un(M.cut?"Head":"Perspective"),Nt())}});document.addEventListener("input",i=>{let e=i.target;if(e.dataset.scan){pe.reset(),cs[e.dataset.scan]=Number.isFinite(e.valueAsNumber)?e.valueAsNumber:null,uh(ze(M));return}e.type!=="range"||!e.dataset.key||(ao(e.dataset.key,+e.value),Nt(!0))});document.addEventListener("change",i=>{let e=i.target;if(e.dataset.survey&&e.closest("#surveyPanel"))return lh(e.dataset.survey,e.value===""?NaN:+e.value);if(e.dataset.setting){let t=e.dataset.setting;re.values[t]=$n[re.id].inputs[t].options[e.selectedIndex],oo(),Nt();return}e.type!=="number"||!e.dataset.key||(e.value!==""&&ao(e.dataset.key,nt(+e.value,+e.min,+e.max)),e.value=rh(e.dataset.key),Nt())});document.addEventListener("keydown",i=>{i.key==="Enter"&&i.target.type==="number"&&i.target.blur(),!Bt.active&&i.key==="Escape"&&!Fn.open&&document.body.classList.remove("wide")});N("#laserWarning").onclick=()=>so("QA");N("#help").onclick=()=>rn("Lab guide",`
<h3>Educational and clinical disclaimer</h3>
<p>MPVL is an independent educational and research project. It is not affiliated with, endorsed by, or sponsored by any medical equipment manufacturer or commercial simulation provider.</p>
<p>All equipment representations are illustrative.</p>
<p>The software is not intended for clinical treatment, patient-specific decision-making, clinical commissioning, clinical quality assurance, or any other activity requiring a validated medical device.</p>
<p>Simulation results may contain approximations and must not be relied upon for patient care.</p>
<p>Explore a generic C-arm LINAC. Drag to orbit, right-drag or Shift-drag to pan, and scroll to zoom. Use the camera menu for a close view. Type a value and press Enter for precise motion.</p>
<p><a href="LINAC-Vault.html" download="LINAC-Vault.html" class="offline">Download offline lab</a></p>
<h3>Try the couch pendant</h3>
<p>Laboratory opens with the camera menu and full controls. Choose Department for a first-person view of the same experiment. Walk up to the couch pendant or select Go to pendant. Click Use pendant or press E. Record the initial optical distance (ODI), then lower the couch 5 cm with the buttons or enter \u221215 cm for Couch Z. Record again. How does ODI compare with the source-to-axis distance (SAD)?</p>
<p>Click the close button or press E again to put the pendant down. If the mouse was locked, it locks again when you leave. After Escape, a movement key may be needed to resume mouse look. Open Notes here or under Laboratory \u2192 Couch to compare readings and download a CSV. Switching modes keeps your setup and notes. A running scan pauses until you resume it in Laboratory. Temporary QA stations are view-only in Department.</p>
<h3>Explore the department</h3>
<p>Choose BB phantom round trip in the activity list. Follow the maze to the door. Click its prompt or press E to open it, then follow the signs to Storage. Map and Go to offer assisted travel. If stopped at a closed door, open it and choose your destination again.</p>
<p>Take the BB from its shelf and place it using the couch pendant. Compare the ball center with the room lasers at the control console and record the difference in the QA log. The beam stays off. Collect the phantom at the pendant and return it to storage.</p>
<h3>Follow a physics shift</h3>
<p>Open Department \u2192 Shift log or use the lounge board for six optional rounds. Its clock points to the first unsaved round. Click Talk to or face a colleague and use the indicated interaction key. In workrooms you can ask staff to step over to the equipment. Give them room to walk.</p>
<p>Hand off the laser comparison, save a section in Simulation and save the field comparison in Planning. Finish the water review, investigate a meter offset and save a profile from Field survey \u2192 Review. Download the shift notes before reset or reload.</p>
<h3>Visit the staff wing</h3>
<p>Walk past Storage and turn right into the atrium or select a room on the Map. At 04 \xB7 Physics office, choose Start investigation on the Work board. Record the laser mismatch, use BB to iso at the pendant and repeat the measurement. Return the BB and compare the signed offsets before handing off.</p>
<p>At 05 \xB7 Simulation, move the slice to Y = \u22128 mm to see the full 24 mm sphere in a geometric section. At 06 \xB7 Planning, narrow one jaw of field B and compare the overlap. Use in vault copies the selected light field. Restore water field returns the vault to an open 10 \xD7 10 cm field at 0\xB0.</p>
<p>At 07 \xB7 Dosimetry, start a manual water assignment. Record charge at 2 and 5 cm and a reference pair at 5 cm, then return to compare the response per MU. Studio \u2192 Phantom workstations also opens the simulation, planning and dosimetry activities.</p>
<h3>Assemble water kit</h3>
<p>Open the storage rack and take the water tank, chamber and cable. Leave with Esc. At the couch, place and fill the tank, mount the chamber, connect the cable and align the surface. Try Tilt and zero both screw rises. Use Undo and Redo while at the rack or bench. For the assignment, attach and plug in the reference detector. Adjust Simulated conditions and use Read on the thermometer and barometer. The synthetic response stays fixed. Leave the vault to take a sample in Control. Disconnect the cable and collect the chamber before packing up the drained tank.</p>
<h3>Compare water readings</h3>
<p>Readout \u2192 Reference pair needs the optional rim detector and cable. Vary Output change and compare the two channels. Field survey uses 5 cm depth and 100 cm SSD. Record X = 0 at 10 \xD7 10 cm first. Change the square size and sample both sides of the field. Review plots each width separately. Restore X = 0 and 10 \xD7 10 cm for a depth scan.</p>
<p>Try Set 10 \xD7 10 \xB7 Next X to position the couch. Enable and start each sample separately. At X = 0 and \xB14.9, \xB15.2 and \xB15.6 cm, Review gives a 10.50 cm width and a 0.60 cm penumbra on each side.</p>
<h3>Make a simulated exposure</h3>
<p>Choose Water exposure. Use the pendant to set up the water scan or keep an existing tank and chamber. Leave the vault and operate the console in Control. With the default field, select Electrometer, 5 cm depth and 100 MU.</p>
<p>Close the door, inspect both camera views and select Confirm room clear. Choose Enable beam, then Start simulated beam. Review the completed 17.600 nC reading here or in Laboratory. Enable each new point separately.</p>
<h3>Try the simulated interlocks</h3>
<p>With the door open, call staff inside. Find the staff member on camera A. Try closing the door. To continue, reopen the door and request exit. The intercom shows both sides of each exchange. Sound adds optional cues.</p>
<p>Try Test camera loss or Emergency stop during a sample. Restore camera B or release each stop where it was pressed. After releasing all stops, reset at the console. F8 presses the local stop at the console, pendant or couch bench. Check the room again before enabling.</p>
<p>Opening the door, pressing Stop beam, leaving the console or losing focus interrupts the reading. Nothing restarts automatically. These controls are fictional. MPVL does not model shielding or establish safe clinical procedures.</p>
<h3>Walk through the vault</h3>
<p>Choose Walk and use WASD or the step buttons. Drag or use the arrows to look. C toggles crouching. Mouse lock is optional. Press Escape to unlock. Exit walk returns to your orbit view. Studio adjusts eye height, speed, keyboard layout, field of view, illumination, display budget, sound and diagnostics. Movement \u2192 Custom accepts six unique letters or digits. The station markers show the current interaction key. Navigation limits are approximate.</p>
<p>In Equipment choose Position in vault. Drag the handle or focus it and press the arrows. Shift steps by 1 cm. Center, rotate and undo changes within the positioning session. Use the numeric controls for height. The vault door and procedural sounds are illustrative.</p>
<h3>Try a surface setup</h3>
<p>Reset the lab. The 10 cm stack starts with its top at isocenter. Lower the couch from \u221210 to \u221215 cm. ODI should change from 100 to 105 cm. The 10 cm jaw opening projects to 10.5 cm there. Turn off room lasers to inspect the light field.</p>
<h3>Move a chamber at fixed water SSD</h3>
<p>In Equipment choose Set up water scan. The preset replaces the couch setup, sets gantry to 0\xB0 and centers the water surface at isocenter. Reset scan repeats this setup. Change cavity depth from 5 to 15 cm. The gold marker moves down 10 cm while water SSD stays at 100 cm. Depth is measured vertically from the water surface to the nominal cavity center.</p>
<p>Try a 2 cm lateral chamber offset. The central axis offset should become 2 cm. Center the chamber, then lower couch Z to \u221236 cm. Water SSD increases to 105 cm while depth stays fixed. ODI can differ if another object is above the water. </p>
<h3>Build a synthetic depth curve</h3>
<p>Use 100 cm water SSD, the 10 \xD7 10 cm jaw preset and fully retracted leaves. Remove the ruler. Record a point at 5 cm, then at 2 cm. The plot switches from arbitrary signal units to percentage depth dose (PDD) when you record the 2 cm peak. The gold line tracks current depth. Only recorded points form the curve.</p>
<p>Try 0, 1, 10, 20 and 30 cm. Choose Review to inspect or delete points, clear the series or download CSV. Reset scan restores positioning and keeps the readings. Reset lab clears them. These invented values teach normalization and represent no particular beam or detector.</p>
<h3>Compare charge at different monitor units</h3>
<p>In the water scan select Electrometer. At 5 cm, choose Expose &amp; log for 100 MU, then 50 MU. The simulated charge halves from 17.600 to 8.800 nanocoulombs (nC). The response stays at 0.176 nC/MU. The display holds the last exposure as you move. Zero display keeps the log. Each new exposure starts at zero.</p>
<p>Expose at 2 cm to normalize the plot. Review both 5 cm readings at 88% PDD. Signal and Electrometer have separate logs and CSV exports. The ideal chamber response of 0.200 nC/MU at the peak is invented for this exercise. No clinical calibration is implied.</p>
<h3>Check a meter on the bench</h3>
<p>After logging a charge, open Studio \u2192 Phantom workstations \u2192 Instrument bench or visit Dosimetry. Choose a chamber and load the reading. Measure the input with the signal off, then replay the same signal at each bias. Which reading changes sign? Compare raw and air-corrected charges after changing pressure in a second run. Save the readings before replacing the run.</p>
<h3>Run an automated depth scan</h3>
<p>In either measurement mode, open Auto scan. Try 0 to 30 cm in 1 cm steps and choose Start scan. Watch the chamber and the plot. Each step uses the same setup checks as a manual reading. Electrometer uses the selected MU at every depth. For a reverse scan, enter a larger start than end. The final step shortens if needed to reach the end.</p>
<p>Pause and Resume continue from the next depth. Stop keeps acquired readings. Changing tabs or the setup ends the run. Signal keeps one value per depth and Electrometer logs every exposure. Review and export include earlier readings too. Clear the current log first for an isolated run.</p>
<h3>Run a QA exercise</h3>
<p>Choose Repeatable QA practice and enter a set number to investigate ten hidden faults. Record observations, reveal the fault and retry or advance. Share a set number with another learner using the same version to reproduce the faults.</p>
<p>Open QA and choose a procedure at the top. The laser check uses your vault. Other tests load a temporary setup and restore your vault when you leave. Use the controls inside QA to change the apparatus.</p>
<p>Record a baseline, choose Add fault and record again. Or try a hidden error and vary the controls before selecting Reveal. The log keeps earlier readings when you reset a test. Export CSV before reloading or resetting the lab.</p>
<p>For star shots and pickets, the vault shows one exposure and the diagram combines all exposures. Winston\u2013Lutz uses four cardinal projections plus the selected gantry angle. These are geometric teaching diagrams. Signals are synthetic. No clinical tolerances are applied.</p>
<h3>Investigate a laser mismatch</h3>
<p>Open QA and choose Couch shift. Compare the green laser cross with the white ball-bearing (BB) ring in the two projections. The gold dot marks mechanical isocenter. Choose BB to iso, then repeat with Laser shift. Both cases start 5 mm apart. Which mismatch survives recentering? Choose Try an unknown shift to identify a random case. Leaving QA ends the question and keeps the physical setup.</p>
<p>Laser \u2212 BB gives the signed displacement from the ball center to the laser intersection in room millimeters. The distance combines all three axes. The dark disk marks the internal ball. The green traces fall on the phantom faces, so use the two projections to compare centers. The examples are synthetic and carry no clinical tolerance. Zero laser offsets before returning to other exercises.</p>
<h3>Shape the opening</h3>
<p>Choose Field and try Head cutaway to see the jaw and leaf banks. Set 10 \xD7 10 cm. Use Circle for a 10 cm diameter MLC aperture, then select a leaf pair and adjust either bank. The inset follows collimator rotation. Click the inset for a larger editor with fixed leaf axes.</p>
<h3>Coordinate conventions</h3>
<p>Viewed from the foot at zero, +X points right, +Y toward the gantry and +Z up. Gantry 90\xB0 places the source on +X. Collimator angles increase clockwise looking from the source. Positive couch rotation is counterclockwise viewed from above. Offsets use the rotated tabletop axes.</p>
<h3>Build a water setup</h3>
<p>In Equipment, choose Build water setup. Fill to 30 cm, mount the chamber and connect its cable. Check the 105 cm water SSD before aligning the surface to isocenter. Move the cavity with the depth control. Try draining 2 cm and observe the change in depth without moving the chamber. Restore a full tank before recording.</p>
<p>With the chamber mounted, open Leveling and choose Add tilt. The bubble points uphill. The water stays horizontal while the rail and chamber tilt. Compare the axis offset before and after centering the bubble with both screw pairs. Auto level sets both differences to zero.</p>
<h3>Compare the two detectors</h3>
<p>After building and aligning the tank, open Reference detector and choose Mount detector, then Connect cable. The violet dot in the beam\u2019s-eye view marks the fixed point above the water. Try moving it outside the jaws. Choose Reset position, change output by +5% and save a pair. Compare the moving and fixed readings as you change depth. Output variation affects only the paired exercise. Open Pairs for its separate CSV.</p>
<h3>Equipment and readouts</h3>
<p>Selecting a new phantom replaces the previous phantom and sets the couch height for its reference. Add a chamber or ruler afterward. Offsets and base height are independent. A gold dot marks the chamber cavity when hidden. Align to iso moves the couch to put the selected reference at room zero.</p>
<p>SAD stays fixed. ODI reports the first central-axis intersection with the idealized couch or equipment, including the entry side at oblique angles. A dash means no intersection. The yellow field dimensions are jaw widths at isocenter.</p>
<h3>Model limits</h3>
<p>Training only. No dose calculation, image acquisition, mechanical interlocks or collision testing. Equipment can overlap. Laser traces and beam guides are illustrative. The light field is a geometric projection onto the setup. Internal device positions and travel limits are illustrative. ODI uses rectangular envelopes. A full tank has a 30 cm column above a 1 cm floor.</p>
<h3>License and third-party notices</h3>
<p class="offline"><a href="LICENSE.txt">Project license</a> \xB7 <a href="THIRD_PARTY_NOTICES.txt">Component notices</a> \xB7 <a href="three.txt">Three.js</a> \xB7 <a href="lucide.txt">Lucide</a> \xB7 <a href="feather.txt">Feather</a> \xB7 <a href="inter.txt">Inter</a></p>
<p>The standalone HTML includes the project license and third-party notices in its source.</p>
<p>Required Notice: Copyright 2026 Gabriel Melendez-Corres (MPVL)</p>
<p>MPVL is available under the <a href="https://polyformproject.org/licenses/noncommercial/1.0.0" target="_blank" rel="noopener">PolyForm Noncommercial License 1.0.0</a>. Free for noncommercial learning and use. Three.js, Lucide, Feather and Inter retain their own licenses.</p>
<h3>Geometry references</h3>
<p><a target="_blank" rel="noopener" href="https://building-files.com/bf-projects/NH%20-%20File%20Share/LX%20Replacement/Design%20RFP/3.%20Varian%20DDR.pdf">Varian Designers\u2019 Desk Reference</a> \xB7 layout and 129.5 cm isocenter height<br>
<a target="_blank" rel="noopener" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9559520/">Combined kV/MV imaging</a> \xB7 100 cm SAD and 150 cm deployed SID<br>
<a target="_blank" rel="noopener" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5651554/">Millennium 120 leaf geometry</a> \xB7 40 inner 5 mm pairs and 20 outer 10 mm pairs at isocenter</p>`);N("#reset").onclick=()=>rn("Reset lab?","<p>Clear all readings, optical distance notes and QA records and restore the initial machine, field, camera and solid water setup.</p>"+Y("confirm","Reset lab","action"));N("#bev").onclick=hh;N("#fit").onclick=()=>Un();N("#view").onchange=i=>Un(i.target.value);N("#full").onclick=()=>{document.body.classList.toggle("wide")&&pe.pause()};document.addEventListener("visibilitychange",()=>{document.hidden&&pe.pause()});function Ru(i){if(!pn.held){if(pn.pose){N("#walkFov").value=Math.round(pn.pose.fov*i),N("#walkFov").oninput();return}be.dist=nt(be.dist*i,24,1480),mn(!0)}}N("#plus").onclick=()=>Ru(.8);N("#minus").onclick=()=>Ru(1.25);Ze.onwheel=i=>{i.preventDefault(),Ru(Math.exp(nt(i.deltaY,-180,180)*.0014))};Ze.oncontextmenu=i=>i.preventDefault();var Ar;Ze.onpointerdown=i=>{document.pointerLockElement||(Ze.setPointerCapture(i.pointerId),Ar=i)};Ze.onlostpointercapture=()=>Ar=null;Ze.onpointermove=i=>{if(!Ar||!(i.buttons&3))return;let e=i.clientX-Ar.clientX,t=i.clientY-Ar.clientY;if(pn.pose)return Ar=i,pn.drag(e,t);if(i.buttons===2||i.shiftKey){let n=be.dist*.59/Ze.clientHeight;be.target.addScaledVector(new _(Math.cos(be.az),0,-Math.sin(be.az)),-e*n),be.target.addScaledVector(new _(-Math.sin(be.el)*Math.sin(be.az),Math.cos(be.el),-Math.sin(be.el)*Math.cos(be.az)),t*n)}else be.az-=e*.008,be.el=nt(be.el+t*.008,-.23,1.569);Ar=i,N("#view").value="Custom",mn(!0)};var Kd=Ze.clientWidth/Ze.clientHeight;new ResizeObserver(()=>{if(Bt.active)return mn();let i=Ze.clientWidth/Ze.clientHeight;i!==Kd&&N("#view").value!=="Custom"?Un(N("#view").value):mn(),Kd=i}).observe(Ze);Un();St();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/defaultAttributes.js:
lucide/dist/esm/icons/bed.js:
lucide/dist/esm/icons/book-open.js:
lucide/dist/esm/icons/box.js:
lucide/dist/esm/icons/boxes.js:
lucide/dist/esm/icons/chevron-down.js:
lucide/dist/esm/icons/circle-alert.js:
lucide/dist/esm/icons/cone.js:
lucide/dist/esm/icons/crosshair.js:
lucide/dist/esm/icons/droplets.js:
lucide/dist/esm/icons/expand.js:
lucide/dist/esm/icons/eye.js:
lucide/dist/esm/icons/focus.js:
lucide/dist/esm/icons/footprints.js:
lucide/dist/esm/icons/grid-2x2.js:
lucide/dist/esm/icons/layers.js:
lucide/dist/esm/icons/locate-fixed.js:
lucide/dist/esm/icons/map-pin.js:
lucide/dist/esm/icons/maximize.js:
lucide/dist/esm/icons/minus.js:
lucide/dist/esm/icons/monitor.js:
lucide/dist/esm/icons/mouse.js:
lucide/dist/esm/icons/move.js:
lucide/dist/esm/icons/notebook-pen.js:
lucide/dist/esm/icons/orbit.js:
lucide/dist/esm/icons/panel-top.js:
lucide/dist/esm/icons/pen-tool.js:
lucide/dist/esm/icons/plus.js:
lucide/dist/esm/icons/rotate-3d.js:
lucide/dist/esm/icons/rotate-ccw.js:
lucide/dist/esm/icons/rotate-cw.js:
lucide/dist/esm/icons/ruler.js:
lucide/dist/esm/icons/scan-face.js:
lucide/dist/esm/icons/scan-line.js:
lucide/dist/esm/icons/scan.js:
lucide/dist/esm/icons/sliders-horizontal.js:
lucide/dist/esm/icons/sun.js:
lucide/dist/esm/icons/target.js:
lucide/dist/esm/icons/trash-2.js:
lucide/dist/esm/icons/x.js:
lucide/dist/esm/lucide.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
