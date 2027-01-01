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
(()=>{var la=0,zf=1;var rc=1;var sc=100;var oc=204,ac=205;var Mc=0,Sc=1,wc=2,qs=3,Ac=4,Tc=5,Cc=6,Ec=7,Vf=0;var Rc=300;var lc=1e3,Gs=1001,cc=1002;var Hf=1006;var Gf=1008;var Wf=1009;var Xf=1015;var qf=1023;var $s=2300,ca=2301,oa=2302,uc=2400,fc=2401,dc=2402;var Pc="",Vn="srgb",hc="srgb-linear",pc="linear",aa="srgb";var Rr=7680;var mc=519;var gc=35044,Hi=35048;var sr=2e3,ua=2001;var Pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ll=Math.PI/180,xc=180/Math.PI;function ro(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Le(i,e,t){return Math.max(e,Math.min(t,i))}function vp(i,e){return(i%e+e)%e}function Dl(i,e,t){return(1-t)*i+t*e}function Ns(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Le(this.x,e.x,t.x),this.y=Le(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Le(this.x,e,t),this.y=Le(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Le(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},li=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],h=s[o+0],f=s[o+1],p=s[o+2],m=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(d!==m||c!==h||l!==f||u!==p){let g=1-a,x=c*h+l*f+u*p+d*m,v=x>=0?1:-1,_=1-x*x;if(_>Number.EPSILON){let b=Math.sqrt(_),S=Math.atan2(b,x*v);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b}let y=a*v;if(c=c*g+h*y,l=l*g+f*y,u=u*g+p*y,d=d*g+m*y,g===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=b,l*=b,u*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*d+c*f-l*h,e[t+1]=c*p+u*h+l*d-a*f,e[t+2]=l*p+u*f+a*h-c*d,e[t+3]=u*p-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),d=a(s/2),h=c(n/2),f=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"YZX":this._x=h*u*d+l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d-h*f*p;break;case"XZY":this._x=h*u*d-l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Le(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Le(this.x,e.x,t.x),this.y=Le(this.y,e.y,t.y),this.z=Le(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Le(this.x,e,t),this.y=Le(this.y,e,t),this.z=Le(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fl.copy(this).projectOnVector(e),this.sub(Fl)}reflect(e){return this.sub(Fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Le(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new M,bf=new li,Ae=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],m=r[0],g=r[3],x=r[6],v=r[1],_=r[4],y=r[7],b=r[2],S=r[5],T=r[8];return s[0]=o*m+a*v+c*b,s[3]=o*g+a*_+c*S,s[6]=o*x+a*y+c*T,s[1]=l*m+u*v+d*b,s[4]=l*g+u*_+d*S,s[7]=l*x+u*y+d*T,s[2]=h*m+f*v+p*b,s[5]=h*g+f*_+p*S,s[8]=h*x+f*y+p*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*s,f=l*s-o*c,p=t*d+n*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=d*m,e[1]=(r*l-u*n)*m,e[2]=(a*n-r*o)*m,e[3]=h*m,e[4]=(u*t-r*c)*m,e[5]=(r*s-a*t)*m,e[6]=f*m,e[7]=(n*c-l*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ul.makeScale(e,t)),this}rotate(e){return this.premultiply(Ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new Ae;function $f(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var _f={};function yc(i){i in _f||(_f[i]=!0,console.warn(i))}var Mf=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sf=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){let i={enabled:!0,workingColorSpace:hc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===aa&&(r.r=Vi(r.r),r.g=Vi(r.g),r.b=Vi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===aa&&(r.r=fs(r.r),r.g=fs(r.g),r.b=fs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pc?pc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return yc("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return yc("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hc]:{primaries:e,whitePoint:n,transfer:pc,toXYZ:Mf,fromXYZ:Sf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vn},outputColorSpaceConfig:{drawingBufferColorSpace:Vn}},[Vn]:{primaries:e,whitePoint:n,transfer:aa,toXYZ:Mf,fromXYZ:Sf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vn}}}),i}var zn=yp();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=vc("canvas")),ts.width=e.width,ts.height=e.height;let r=ts.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Vi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bp=0,da=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ro(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(kl(r[o].image)):s.push(kl(r[o]))}else s=kl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _p=0,Bl=new M,ds=class i extends Pr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gs,r=Gs,s=Hf,o=Gf,a=qf,c=Wf,l=i.DEFAULT_ANISOTROPY,u=Pc){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ro(),this.name="",this.source=new da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lc:e.x=e.x-Math.floor(e.x);break;case Gs:e.x=e.x<0?0:1;break;case cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lc:e.y=e.y-Math.floor(e.y);break;case Gs:e.y=e.y<0?0:1;break;case cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ds.DEFAULT_IMAGE=null;ds.DEFAULT_MAPPING=Rc;ds.DEFAULT_ANISOTROPY=1;var hs=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],p=c[9],m=c[2],g=c[6],x=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(f+1)/2,b=(x+1)/2,S=(u+h)/4,T=(d+m)/4,E=(p+g)/4;return _>y&&_>b?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=S/n,s=T/n):y>b?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=S/r,s=E/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=T/s,r=E/s),this.set(n,r,s,t),this}let v=Math.sqrt((g-p)*(g-p)+(d-m)*(d-m)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-m)/v,this.z=(h-u)/v,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Le(this.x,e.x,t.x),this.y=Le(this.y,e.y,t.y),this.z=Le(this.z,e.z,t.z),this.w=Le(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Le(this.x,e,t),this.y=Le(this.y,e,t),this.z=Le(this.z,e,t),this.w=Le(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var In=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(s,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vo.copy(n.boundingBox)),Vo.applyMatrix4(e.matrixWorld),this.union(Vo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Os),Ho.subVectors(this.max,Os),ns.subVectors(e.a,Os),is.subVectors(e.b,Os),rs.subVectors(e.c,Os),Ki.subVectors(is,ns),Qi.subVectors(rs,is),Ar.subVectors(ns,rs);let t=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-Ar.z,Ar.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,Ar.z,0,-Ar.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-Ar.y,Ar.x,0];return!Nl(t,ns,is,rs,Ho)||(t=[1,0,0,0,1,0,0,0,1],!Nl(t,ns,is,rs,Ho))?!1:(Go.crossVectors(Ki,Qi),t=[Go.x,Go.y,Go.z],Nl(t,ns,is,rs,Ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new M,new M,new M,new M,new M,new M,new M,new M],ri=new M,Vo=new In,ns=new M,is=new M,rs=new M,Ki=new M,Qi=new M,Ar=new M,Os=new M,Ho=new M,Go=new M,Tr=new M;function Nl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Tr.fromArray(i,s);let a=r.x*Math.abs(Tr.x)+r.y*Math.abs(Tr.y)+r.z*Math.abs(Tr.z),c=e.dot(Tr),l=t.dot(Tr),u=n.dot(Tr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Mp=new In,zs=new M,Ol=new M,ps=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);let t=zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(zs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(Ol)),this.expandByPoint(zs.copy(e.center).sub(Ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bi=new M,zl=new M,Wo=new M,er=new M,Vl=new M,Xo=new M,Hl=new M,Ir=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){zl.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),er.copy(this.origin).sub(zl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Wo),a=er.dot(this.direction),c=-er.dot(Wo),l=er.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*c-a,h=o*a-c,p=s*u,d>=0)if(h>=-p)if(h<=p){let m=1/u;d*=m,h*=m,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l):h<=p?(d=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(zl).addScaledVector(Wo,h),f}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),r=Bi.dot(Bi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,r,s){Vl.subVectors(t,e),Xo.subVectors(n,e),Hl.crossVectors(Vl,Xo);let o=this.direction.dot(Hl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;er.subVectors(this.origin,e);let c=a*this.direction.dot(Xo.crossVectors(er,Xo));if(c<0)return null;let l=a*this.direction.dot(Vl.cross(er));if(l<0||c+l>o)return null;let u=-a*er.dot(Hl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class i{constructor(e,t,n,r,s,o,a,c,l,u,d,h,f,p,m,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,d,h,f,p,m,g)}set(e,t,n,r,s,o,a,c,l,u,d,h,f,p,m,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=s,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=d,x[14]=h,x[3]=f,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ss.setFromMatrixColumn(e,0).length(),s=1/ss.setFromMatrixColumn(e,1).length(),o=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,m=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+p*l,t[5]=h-m*l,t[9]=-a*c,t[2]=m-h*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,p=l*u,m=l*d;t[0]=h+m*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=m+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,p=l*u,m=l*d;t[0]=h-m*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=m-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,m=a*d;t[0]=c*u,t[4]=p*l-f,t[8]=h*l+m,t[1]=c*d,t[5]=m*l+h,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,p=a*c,m=a*l;t[0]=c*u,t[4]=m-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+p,t[10]=h-m*d}else if(e.order==="XZY"){let h=o*c,f=o*l,p=a*c,m=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+m,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=m*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sp,e,wp)}lookAt(e,t,n){let r=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),tr.crossVectors(n,Rn),tr.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),tr.crossVectors(n,Rn)),tr.normalize(),qo.crossVectors(Rn,tr),r[0]=tr.x,r[4]=qo.x,r[8]=Rn.x,r[1]=tr.y,r[5]=qo.y,r[9]=Rn.y,r[2]=tr.z,r[6]=qo.z,r[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],m=n[6],g=n[10],x=n[14],v=n[3],_=n[7],y=n[11],b=n[15],S=r[0],T=r[4],E=r[8],L=r[12],U=r[1],N=r[5],G=r[9],C=r[13],R=r[2],D=r[6],$=r[10],V=r[14],st=r[3],F=r[7],j=r[11],k=r[15];return s[0]=o*S+a*U+c*R+l*st,s[4]=o*T+a*N+c*D+l*F,s[8]=o*E+a*G+c*$+l*j,s[12]=o*L+a*C+c*V+l*k,s[1]=u*S+d*U+h*R+f*st,s[5]=u*T+d*N+h*D+f*F,s[9]=u*E+d*G+h*$+f*j,s[13]=u*L+d*C+h*V+f*k,s[2]=p*S+m*U+g*R+x*st,s[6]=p*T+m*N+g*D+x*F,s[10]=p*E+m*G+g*$+x*j,s[14]=p*L+m*C+g*V+x*k,s[3]=v*S+_*U+y*R+b*st,s[7]=v*T+_*N+y*D+b*F,s[11]=v*E+_*G+y*$+b*j,s[15]=v*L+_*C+y*V+b*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],m=e[7],g=e[11],x=e[15];return p*(+s*c*d-r*l*d-s*a*h+n*l*h+r*a*f-n*c*f)+m*(+t*c*f-t*l*h+s*o*h-r*o*f+r*l*u-s*c*u)+g*(+t*l*d-t*a*f-s*o*d+n*o*f+s*a*u-n*l*u)+x*(-r*a*u-t*c*d+t*a*h+r*o*d-n*o*h+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],m=e[13],g=e[14],x=e[15],v=d*g*l-m*h*l+m*c*f-a*g*f-d*c*x+a*h*x,_=p*h*l-u*g*l-p*c*f+o*g*f+u*c*x-o*h*x,y=u*m*l-p*d*l+p*a*f-o*m*f-u*a*x+o*d*x,b=p*d*c-u*m*c-p*a*h+o*m*h+u*a*g-o*d*g,S=t*v+n*_+r*y+s*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=v*T,e[1]=(m*h*s-d*g*s-m*r*f+n*g*f+d*r*x-n*h*x)*T,e[2]=(a*g*s-m*c*s+m*r*l-n*g*l-a*r*x+n*c*x)*T,e[3]=(d*c*s-a*h*s-d*r*l+n*h*l+a*r*f-n*c*f)*T,e[4]=_*T,e[5]=(u*g*s-p*h*s+p*r*f-t*g*f-u*r*x+t*h*x)*T,e[6]=(p*c*s-o*g*s-p*r*l+t*g*l+o*r*x-t*c*x)*T,e[7]=(o*h*s-u*c*s+u*r*l-t*h*l-o*r*f+t*c*f)*T,e[8]=y*T,e[9]=(p*d*s-u*m*s-p*n*f+t*m*f+u*n*x-t*d*x)*T,e[10]=(o*m*s-p*a*s+p*n*l-t*m*l-o*n*x+t*a*x)*T,e[11]=(u*a*s-o*d*s-u*n*l+t*d*l+o*n*f-t*a*f)*T,e[12]=b*T,e[13]=(u*m*r-p*d*r+p*n*h-t*m*h-u*n*g+t*d*g)*T,e[14]=(p*a*r-o*m*r-p*n*c+t*m*c+o*n*g-t*a*g)*T,e[15]=(o*d*r-u*a*r+u*n*c-t*d*c-o*n*h+t*a*h)*T,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,h=s*l,f=s*u,p=s*d,m=o*u,g=o*d,x=a*d,v=c*l,_=c*u,y=c*d,b=n.x,S=n.y,T=n.z;return r[0]=(1-(m+x))*b,r[1]=(f+y)*b,r[2]=(p-_)*b,r[3]=0,r[4]=(f-y)*S,r[5]=(1-(h+x))*S,r[6]=(g+v)*S,r[7]=0,r[8]=(p+_)*T,r[9]=(g-v)*T,r[10]=(1-(h+m))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ss.set(r[0],r[1],r[2]).length(),o=ss.set(r[4],r[5],r[6]).length(),a=ss.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],si.copy(this);let l=1/s,u=1/o,d=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,t.setFromRotationMatrix(si),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=sr,c=!1){let l=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(c)p=s/(o-s),m=o*s/(o-s);else if(a===sr)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===ua)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=sr,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(c)p=1/(o-s),m=o/(o-s);else if(a===sr)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===ua)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ss=new M,si=new Ue,Sp=new M(0,0,0),wp=new M(1,1,1),tr=new M,qo=new M,Rn=new M,wf=new Ue,Af=new li,or=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Le(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Af.setFromEuler(this),this.setFromQuaternion(Af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};or.DEFAULT_ORDER="XYZ";var js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ap=0,Tf=new M,os=new li,Ni=new Ue,$o=new M,Vs=new M,Tp=new M,Cp=new li,Cf=new M(1,0,0),Ef=new M(0,1,0),Rf=new M(0,0,1),Pf={type:"added"},Ep={type:"removed"},as={type:"childadded",child:null},Gl={type:"childremoved",child:null},yi=class i extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ro(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new M,t=new or,n=new li,r=new M(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Ae}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(Cf,e)}rotateY(e){return this.rotateOnAxis(Ef,e)}rotateZ(e){return this.rotateOnAxis(Rf,e)}translateOnAxis(e,t){return Tf.copy(e).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cf,e)}translateY(e){return this.translateOnAxis(Ef,e)}translateZ(e){return this.translateOnAxis(Rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$o.copy(e):$o.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Vs,$o,this.up):Ni.lookAt($o,Vs,this.up),this.quaternion.setFromRotationMatrix(Ni),r&&(Ni.extractRotation(r.matrixWorld),os.setFromRotationMatrix(Ni),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pf),as.child=e,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ep),Gl.child=e,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pf),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,Tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};yi.DEFAULT_UP=new M(0,1,0);yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new M,Oi=new M,Wl=new M,zi=new M,ls=new M,cs=new M,If=new M,Xl=new M,ql=new M,$l=new M,jl=new hs,Yl=new hs,Zl=new hs,rr=class i{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),oi.subVectors(e,t),r.cross(oi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){oi.subVectors(r,t),Oi.subVectors(n,t),Wl.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Oi),c=oi.dot(Wl),l=Oi.dot(Oi),u=Oi.dot(Wl),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,p=(o*u-a*c)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,zi.x),c.addScaledVector(o,zi.y),c.addScaledVector(a,zi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return jl.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),jl.fromBufferAttribute(e,t),Yl.fromBufferAttribute(e,n),Zl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(jl,s.x),o.addScaledVector(Yl,s.y),o.addScaledVector(Zl,s.z),o}static isFrontFacing(e,t,n,r){return oi.subVectors(n,t),Oi.subVectors(e,t),oi.cross(Oi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),oi.cross(Oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;ls.subVectors(r,n),cs.subVectors(s,n),Xl.subVectors(e,n);let c=ls.dot(Xl),l=cs.dot(Xl);if(c<=0&&l<=0)return t.copy(n);ql.subVectors(e,r);let u=ls.dot(ql),d=cs.dot(ql);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(ls,o);$l.subVectors(e,s);let f=ls.dot($l),p=cs.dot($l);if(p>=0&&f<=p)return t.copy(s);let m=f*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(cs,a);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return If.subVectors(s,r),a=(d-u)/(d-u+(f-p)),t.copy(r).addScaledVector(If,a);let x=1/(g+m+h);return o=m*x,a=h*x,t.copy(n).addScaledVector(ls,o).addScaledVector(cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},jo={h:0,s:0,l:0};function Jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var kt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=zn.workingColorSpace){return this.r=e,this.g=t,this.b=n,zn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=zn.workingColorSpace){if(e=vp(e,1),t=Le(t,0,1),n=Le(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Jl(o,s,e+1/3),this.g=Jl(o,s,e),this.b=Jl(o,s,e-1/3)}return zn.colorSpaceToWorking(this,r),this}setStyle(e,t=Vn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vn){let n=jf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vn){return zn.workingToColorSpace(rn.copy(this),e),Math.round(Le(rn.r*255,0,255))*65536+Math.round(Le(rn.g*255,0,255))*256+Math.round(Le(rn.b*255,0,255))}getHexString(e=Vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zn.workingColorSpace){zn.workingToColorSpace(rn.copy(this),t);let n=rn.r,r=rn.g,s=rn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=zn.workingColorSpace){return zn.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Vn){zn.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,r=rn.b;return e!==Vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+t,nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(nr),e.getHSL(jo);let n=Dl(nr.h,jo.h,t),r=Dl(nr.s,jo.s,t),s=Dl(nr.l,jo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new kt;kt.NAMES=jf;var Rp=0,ha=class extends Pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ro(),this.name="",this.type="Material",this.blending=rc,this.side=la,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=ac,this.blendEquation=sc,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rc&&(n.blending=this.blending),this.side!==la&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oc&&(n.blendSrc=this.blendSrc),this.blendDst!==ac&&(n.blendDst=this.blendDst),this.blendEquation!==sc&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pa=class extends ha{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new or,this.combine=Vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new M,Yo=new Ee,Pp=0,un=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=Xf,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ns(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_n(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ns(t,this.array)),t}setX(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ns(t,this.array)),t}setY(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ns(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ns(t,this.array)),t}setW(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array),r=_n(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array),r=_n(r,this.array),s=_n(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gc&&(e.usage=this.usage),e}};var ma=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ga=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ip=0,On=new Ue,Kl=new yi,us=new M,Pn=new In,Hs=new In,Wt=new M,Ct=class i extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ro(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($f(e)?ga:ma)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ae().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Kl.lookAt(e),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(Pn.min,Hs.min),Pn.expandByPoint(Wt),Wt.addVectors(Pn.max,Hs.max),Pn.expandByPoint(Wt)):(Pn.expandByPoint(Hs.min),Pn.expandByPoint(Hs.max))}Pn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Wt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Wt.fromBufferAttribute(a,l),c&&(us.fromBufferAttribute(e,l),Wt.add(us)),r=Math.max(r,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new M,c[E]=new M;let l=new M,u=new M,d=new M,h=new Ee,f=new Ee,p=new Ee,m=new M,g=new M;function x(E,L,U){l.fromBufferAttribute(n,E),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,U),h.fromBufferAttribute(s,E),f.fromBufferAttribute(s,L),p.fromBufferAttribute(s,U),u.sub(l),d.sub(l),f.sub(h),p.sub(h);let N=1/(f.x*p.y-p.x*f.y);isFinite(N)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(N),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(N),a[E].add(m),a[L].add(m),a[U].add(m),c[E].add(g),c[L].add(g),c[U].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,L=v.length;E<L;++E){let U=v[E],N=U.start,G=U.count;for(let C=N,R=N+G;C<R;C+=3)x(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new M,y=new M,b=new M,S=new M;function T(E){b.fromBufferAttribute(r,E),S.copy(b);let L=a[E];_.copy(L),_.sub(b.multiplyScalar(b.dot(L))).normalize(),y.crossVectors(S,L);let N=y.dot(c[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,N)}for(let E=0,L=v.length;E<L;++E){let U=v[E],N=U.start,G=U.count;for(let C=N,R=N+G;C<R;C+=3)T(e.getX(C+0)),T(e.getX(C+1)),T(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new M,s=new M,o=new M,a=new M,c=new M,l=new M,u=new M,d=new M;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),m=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,p=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?f=c[m]*a.data.stride+a.offset:f=c[m]*u;for(let x=0;x<u;x++)h[p++]=l[f++]}return new un(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lf=new Ue,Cr=new Ir,Zo=new ps,Df=new M,Jo=new M,Ko=new M,Qo=new M,Ql=new M,ea=new M,Ff=new M,ta=new M,Vt=class extends yi{constructor(e=new Ct,t=new pa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ea.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(Ql.fromBufferAttribute(d,e),o?ea.addScaledVector(Ql,u):ea.addScaledVector(Ql.sub(t),u))}t.add(ea)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Cr.copy(e.ray).recast(e.near),!(Zo.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Zo,Df)===null||Cr.origin.distanceToSquared(Df)>(e.far-e.near)**2))&&(Lf.copy(s).invert(),Cr.copy(e.ray).applyMatrix4(Lf),!(n.boundingBox!==null&&Cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],x=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,b=_;y<b;y+=3){let S=a.getX(y),T=a.getX(y+1),E=a.getX(y+2);r=na(this,x,e,n,l,u,d,S,T,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let v=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);r=na(this,o,e,n,l,u,d,v,_,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],x=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,b=_;y<b;y+=3){let S=y,T=y+1,E=y+2;r=na(this,x,e,n,l,u,d,S,T,E),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let v=g,_=g+1,y=g+2;r=na(this,o,e,n,l,u,d,v,_,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Lp(i,e,t,n,r,s,o,a){let c;if(e.side===zf?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===la,a),c===null)return null;ta.copy(a),ta.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ta);return l<t.near||l>t.far?null:{distance:l,point:ta.clone(),object:i}}function na(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Jo),i.getVertexPosition(c,Ko),i.getVertexPosition(l,Qo);let u=Lp(i,e,t,n,Jo,Ko,Qo,Ff);if(u){let d=new M;rr.getBarycoord(Ff,Jo,Ko,Qo,d),r&&(u.uv=rr.getInterpolatedAttribute(r,a,c,l,d,new Ee)),s&&(u.uv1=rr.getInterpolatedAttribute(s,a,c,l,d,new Ee)),o&&(u.normal=rr.getInterpolatedAttribute(o,a,c,l,d,new M),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new M,materialIndex:0};rr.getNormal(Jo,Ko,Qo,h.normal),u.face=h,u.barycoord=d}return u}var Lr=class i extends Ct{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(d,2));function p(m,g,x,v,_,y,b,S,T,E,L){let U=y/T,N=b/E,G=y/2,C=b/2,R=S/2,D=T+1,$=E+1,V=0,st=0,F=new M;for(let j=0;j<$;j++){let k=j*N-C;for(let J=0;J<D;J++){let Se=J*U-G;F[m]=Se*v,F[g]=k*_,F[x]=R,l.push(F.x,F.y,F.z),F[m]=0,F[g]=0,F[x]=S>0?1:-1,u.push(F.x,F.y,F.z),d.push(J/T),d.push(1-j/E),V+=1}}for(let j=0;j<E;j++)for(let k=0;k<T;k++){let J=h+k+D*j,Se=h+k+D*(j+1),He=h+(k+1)+D*(j+1),de=h+(k+1)+D*j;c.push(J,Se,de),c.push(Se,He,de),st+=6}a.addGroup(f,st,L),f+=st,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yf(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=Yf(i[t]);for(let r in n)e[r]=n[r]}return e}var xa=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=sr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ir=new M,Uf=new Ee,kf=new Ee,Ys=class extends xa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xc*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,Uf,kf),t.subVectors(kf,Uf)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ll*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ms=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ec=new M,Dp=new M,Fp=new Ae,ai=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ec.subVectors(n,t).cross(Dp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ec),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fp.getNormalMatrix(e),r=this.coplanarPoint(ec).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Er=new ps,Up=new Ee(.5,.5),ia=new M,Zs=class{constructor(e=new ai,t=new ai,n=new ai,r=new ai,s=new ai,o=new ai){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sr,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],m=s[9],g=s[10],x=s[11],v=s[12],_=s[13],y=s[14],b=s[15];if(r[0].setComponents(l-o,f-u,x-p,b-v).normalize(),r[1].setComponents(l+o,f+u,x+p,b+v).normalize(),r[2].setComponents(l+a,f+d,x+m,b+_).normalize(),r[3].setComponents(l-a,f-d,x-m,b-_).normalize(),n)r[4].setComponents(c,h,g,y).normalize(),r[5].setComponents(l-c,f-h,x-g,b-y).normalize();else if(r[4].setComponents(l-c,f-h,x-g,b-y).normalize(),t===sr)r[5].setComponents(l+c,f+h,x+g,b+y).normalize();else if(t===ua)r[5].setComponents(c,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(e){Er.center.set(0,0,0);let t=Up.distanceTo(e.center);return Er.radius=.7071067811865476+t,Er.applyMatrix4(e.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ia.x=r.normal.x>0?e.max.x:e.min.x,ia.y=r.normal.y>0?e.max.y:e.min.y,ia.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Js=class i extends Ct{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],p=0,m=[],g=n/2,x=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2));function v(){let y=new M,b=new M,S=0,T=(t-e)/n;for(let E=0;E<=s;E++){let L=[],U=E/s,N=U*(t-e)+e;for(let G=0;G<=r;G++){let C=G/r,R=C*c+a,D=Math.sin(R),$=Math.cos(R);b.x=N*D,b.y=-U*n+g,b.z=N*$,d.push(b.x,b.y,b.z),y.set(D,T,$).normalize(),h.push(y.x,y.y,y.z),f.push(C,1-U),L.push(p++)}m.push(L)}for(let E=0;E<r;E++)for(let L=0;L<s;L++){let U=m[L][E],N=m[L+1][E],G=m[L+1][E+1],C=m[L][E+1];(e>0||L!==0)&&(u.push(U,N,C),S+=3),(t>0||L!==s-1)&&(u.push(N,G,C),S+=3)}l.addGroup(x,S,0),x+=S}function _(y){let b=p,S=new Ee,T=new M,E=0,L=y===!0?e:t,U=y===!0?1:-1;for(let G=1;G<=r;G++)d.push(0,g*U,0),h.push(0,U,0),f.push(.5,.5),p++;let N=p;for(let G=0;G<=r;G++){let R=G/r*c+a,D=Math.cos(R),$=Math.sin(R);T.x=L*$,T.y=g*U,T.z=L*D,d.push(T.x,T.y,T.z),h.push(0,U,0),S.x=D*.5+.5,S.y=$*.5*U+.5,f.push(S.x,S.y),p++}for(let G=0;G<r;G++){let C=b+G,R=N+G;y===!0?u.push(R,R+1,C):u.push(R+1,R,C),E+=3}l.addGroup(x,E,y===!0?1:2),x+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ee:new M);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new M,r=[],s=[],o=[],a=new M,c=new Ue;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new M)}s[0]=new M,o[0]=new M;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Le(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Le(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ks=class extends Hn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ee){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},va=class extends Ks{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ic(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,d){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var ra=new M,tc=new Ic,nc=new Ic,ic=new Ic,ar=class extends Hn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new M){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(ra.subVectors(r[0],r[1]).add(r[0]),l=ra);let d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ra.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),tc.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,p,m,g),nc.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,p,m,g),ic.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,p,m,g)}else this.curveType==="catmullrom"&&(tc.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),nc.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),ic.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(tc.calc(c),nc.calc(c),ic.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new M().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bf(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function kp(i,e){let t=1-i;return t*t*e}function Bp(i,e){return 2*(1-i)*i*e}function Np(i,e){return i*i*e}function Ws(i,e,t,n){return kp(i,e)+Bp(i,t)+Np(i,n)}function Op(i,e){let t=1-i;return t*t*t*e}function zp(i,e){let t=1-i;return 3*t*t*i*e}function Vp(i,e){return 3*(1-i)*i*i*e}function Hp(i,e){return i*i*i*e}function Xs(i,e,t,n,r){return Op(i,e)+zp(i,t)+Vp(i,n)+Hp(i,r)}var ya=class extends Hn{constructor(e=new Ee,t=new Ee,n=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ee){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Xs(e,r.x,s.x,o.x,a.x),Xs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends Hn{constructor(e=new M,t=new M,n=new M,r=new M){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new M){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Xs(e,r.x,s.x,o.x,a.x),Xs(e,r.y,s.y,o.y,a.y),Xs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends Hn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Hn{constructor(e=new M,t=new M){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new M){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new M){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Hn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ws(e,r.x,s.x,o.x),Ws(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends Hn{constructor(e=new M,t=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new M){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ws(e,r.x,s.x,o.x),Ws(e,r.y,s.y,o.y),Ws(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Bf(a,c.x,l.x,u.x,d.x),Bf(a,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}},Gp=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:ar,CubicBezierCurve:ya,CubicBezierCurve3:ba,EllipseCurve:Ks,LineCurve:_a,LineCurve3:Ma,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:Qs,SplineCurve:wa});var eo=class i extends Ct{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new M,h=new M,f=[],p=[],m=[],g=[];for(let x=0;x<=n;x++){let v=[],_=x/n,y=0;x===0&&o===0?y=.5/t:x===n&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let S=b/t;d.x=-e*Math.cos(r+S*s)*Math.sin(o+_*a),d.y=e*Math.cos(o+_*a),d.z=e*Math.sin(r+S*s)*Math.sin(o+_*a),p.push(d.x,d.y,d.z),h.copy(d).normalize(),m.push(h.x,h.y,h.z),g.push(S+y,1-_),v.push(l++)}u.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let _=u[x][v+1],y=u[x][v],b=u[x+1][v],S=u[x+1][v+1];(x!==0||o>0)&&f.push(_,y,S),(x!==n-1||c<Math.PI)&&f.push(y,b,S)}this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(m,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var to=class i extends Ct{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new M,d=new M,h=new M;for(let f=0;f<=n;f++)for(let p=0;p<=r;p++){let m=p/r*s,g=f/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(m),d.y=(e+t*Math.cos(g))*Math.sin(m),d.z=t*Math.sin(g),a.push(d.x,d.y,d.z),u.x=e*Math.cos(m),u.y=e*Math.sin(m),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(p/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=r;p++){let m=(r+1)*f+p-1,g=(r+1)*(f-1)+p-1,x=(r+1)*(f-1)+p,v=(r+1)*f+p;o.push(m,g,v),o.push(g,x,v)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Dr=class i extends Ct{constructor(e=new Qs(new M(-1,-1,0),new M(-1,1,0),new M(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new M,c=new M,l=new Ee,u=new M,d=[],h=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2));function m(){for(let _=0;_<t;_++)g(_);g(s===!1?t:0),v(),x()}function g(_){u=e.getPointAt(_/t,u);let y=o.normals[_],b=o.binormals[_];for(let S=0;S<=r;S++){let T=S/r*Math.PI*2,E=Math.sin(T),L=-Math.cos(T);c.x=L*y.x+E*b.x,c.y=L*y.y+E*b.y,c.z=L*y.z+E*b.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function x(){for(let _=1;_<=t;_++)for(let y=1;y<=r;y++){let b=(r+1)*(_-1)+(y-1),S=(r+1)*_+(y-1),T=(r+1)*_+y,E=(r+1)*(_-1)+y;p.push(b,S,E),p.push(S,T,E)}}function v(){for(let _=0;_<=t;_++)for(let y=0;y<=r;y++)l.x=_/t,l.y=y/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Gp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function sa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Aa=class extends Fr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uc,endingEnd:uc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case fc:s=e,a=2*t-n;break;case dc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fc:o=e,c=2*n-t;break;case dc:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,g=m*p,x=-h*g+2*h*m-h*p,v=(1+h)*g+(-1.5-2*h)*m+(-.5+h)*p+1,_=(-1-f)*g+(1.5+f)*m+.5*p,y=f*g-f*m;for(let b=0;b!==a;++b)s[b]=x*o[u+b]+v*o[l+b]+_*o[c+b]+y*o[d+b];return s}},Ta=class extends Fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*d+o[c+h]*u;return s}},Ca=class extends Fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Aa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case ca:t=this.InterpolantFactoryMethodLinear;break;case oa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Wp(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===oa,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let m=t[d+p];if(m!==t[h+p]||m!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=ca;var lr=class extends Ln{constructor(e,t,n){super(e,t,n)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=$s;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}};Ea.prototype.ValueTypeName="color";var Ra=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}};Ra.prototype.ValueTypeName="number";var Pa=class extends Fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)li.slerpFlat(s,0,o,l-a,o,l,c);return s}},no=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends Ln{constructor(e,t,n){super(e,t,n)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=$s;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}};Ia.prototype.ValueTypeName="vector";var La=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zf=new La,Da=class{constructor(e){this.manager=e!==void 0?e:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Da.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lc="\\[\\]\\.:\\/",Xp=new RegExp("["+Lc+"]","g"),Dc="[^"+Lc+"]",qp="[^"+Lc.replace("\\.","")+"]",$p=/((?:WC+[\/:])*)/.source.replace("WC",Dc),jp=/(WCOD+)?/.source.replace("WCOD",qp),Yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dc),Zp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dc),Jp=new RegExp("^"+$p+jp+Yp+Zp+"$"),Kp=["material","materials","bones","map"],bc=class{constructor(e,t,n){let r=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(e){let t=Jp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Kp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=bc;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var Nf=new Ue,io=class{constructor(e,t,n=0,r=1/0){this.ray=new Ir(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nf),this}intersectObject(e,t=!0,n=[]){return _c(e,this,n,t),n.sort(Of),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)_c(e[r],this,n,t);return n.sort(Of),n}};function Of(i,e){return i.distance-e.distance}function _c(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)_c(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fm=`#ifdef USE_AOMAP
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
#endif`,dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,ym=`#ifdef USE_BUMPMAP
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Em=`#define PI 3.141592653589793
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
} // validated`,Rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Um="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,$m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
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
#endif`,i0=`struct PhysicalMaterial {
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
}`,r0=`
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`#ifdef USE_MORPHTARGETS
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
#endif`,_0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,C0=`#ifdef USE_NORMALMAP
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
#endif`,E0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,j0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,yg=`uniform vec3 diffuse;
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
}`,bg=`#define LAMBERT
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
}`,_g=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Ag=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Eg=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Pg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,kg=`uniform float rotation;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:sm,alphahash_pars_fragment:om,alphamap_fragment:am,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:um,aomap_fragment:fm,aomap_pars_fragment:dm,batching_pars_vertex:hm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:xm,iridescence_fragment:vm,bumpmap_pars_fragment:ym,clipping_planes_fragment:bm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:Mm,clipping_planes_vertex:Sm,color_fragment:wm,color_pars_fragment:Am,color_pars_vertex:Tm,color_vertex:Cm,common:Em,cube_uv_reflection_fragment:Rm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Im,displacementmap_vertex:Lm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Fm,colorspace_fragment:Um,colorspace_pars_fragment:km,envmap_fragment:Bm,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Om,envmap_pars_vertex:zm,envmap_physical_pars_fragment:Jm,envmap_vertex:Vm,fog_vertex:Hm,fog_pars_vertex:Gm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:$m,lights_lambert_fragment:jm,lights_lambert_pars_fragment:Ym,lights_pars_begin:Zm,lights_toon_fragment:Km,lights_toon_pars_fragment:Qm,lights_phong_fragment:e0,lights_phong_pars_fragment:t0,lights_physical_fragment:n0,lights_physical_pars_fragment:i0,lights_fragment_begin:r0,lights_fragment_maps:s0,lights_fragment_end:o0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:l0,logdepthbuf_pars_vertex:c0,logdepthbuf_vertex:u0,map_fragment:f0,map_pars_fragment:d0,map_particle_fragment:h0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:g0,morphinstance_vertex:x0,morphcolor_vertex:v0,morphnormal_vertex:y0,morphtarget_pars_vertex:b0,morphtarget_vertex:_0,normal_fragment_begin:M0,normal_fragment_maps:S0,normal_pars_fragment:w0,normal_pars_vertex:A0,normal_vertex:T0,normalmap_pars_fragment:C0,clearcoat_normal_fragment_begin:E0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:P0,iridescence_pars_fragment:I0,opaque_fragment:L0,packing:D0,premultiplied_alpha_fragment:F0,project_vertex:U0,dithering_fragment:k0,dithering_pars_fragment:B0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:V0,shadowmap_vertex:H0,shadowmask_pars_fragment:G0,skinbase_vertex:W0,skinning_pars_vertex:X0,skinning_vertex:q0,skinnormal_vertex:$0,specularmap_fragment:j0,specularmap_pars_fragment:Y0,tonemapping_fragment:Z0,tonemapping_pars_fragment:J0,transmission_fragment:K0,transmission_pars_fragment:Q0,uv_pars_fragment:eg,uv_pars_vertex:tg,uv_vertex:ng,worldpos_vertex:ig,background_vert:rg,background_frag:sg,backgroundCube_vert:og,backgroundCube_frag:ag,cube_vert:lg,cube_frag:cg,depth_vert:ug,depth_frag:fg,distanceRGBA_vert:dg,distanceRGBA_frag:hg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:xg,meshbasic_vert:vg,meshbasic_frag:yg,meshlambert_vert:bg,meshlambert_frag:_g,meshmatcap_vert:Mg,meshmatcap_frag:Sg,meshnormal_vert:wg,meshnormal_frag:Ag,meshphong_vert:Tg,meshphong_frag:Cg,meshphysical_vert:Eg,meshphysical_frag:Rg,meshtoon_vert:Pg,meshtoon_frag:Ig,points_vert:Lg,points_frag:Dg,shadow_vert:Fg,shadow_frag:Ug,sprite_vert:kg,sprite_frag:Bg},Y={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},Jf={basic:{uniforms:fn([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:fn([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new kt(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:fn([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:fn([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:fn([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new kt(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:fn([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:fn([Y.points,Y.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:fn([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:fn([Y.common,Y.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:fn([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:fn([Y.sprite,Y.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:fn([Y.common,Y.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:fn([Y.lights,Y.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Jf.physical={uniforms:fn([Jf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Ur=(1+Math.sqrt(5))/2,gs=1/Ur,HM=[new M(-Ur,gs,0),new M(Ur,gs,0),new M(-gs,0,Ur),new M(gs,0,Ur),new M(0,Ur,-gs),new M(0,Ur,gs),new M(-1,1,-1),new M(1,1,-1),new M(-1,1,1),new M(1,1,1)];var GM=new Float32Array(16),WM=new Float32Array(9),XM=new Float32Array(4);var qM={[Mc]:Sc,[wc]:Cc,[Ac]:Ec,[qs]:Tc,[Sc]:Mc,[Cc]:wc,[Ec]:Ac,[Tc]:qs};var bi=41,Kt=1,Kf=400,ur=3,Fa=[-16,32.6,19],mt=i=>!!(i.objects.water?.riseX||i.objects.water?.riseY);function kr(i){let e=i.riseX/Kf,t=-i.riseY/Kf;return{x:e,y:Math.sqrt(1-e*e-t*t),z:t}}function Qf(i){let{x:e,y:t,z:n}=kr(i),r=new li().setFromUnitVectors(new M(e,t,n),new M(0,1,0));return new Ue().makeTranslation(0,Kt,0).multiply(new Ue().makeRotationFromQuaternion(r)).multiply(new Ue().makeTranslation(0,-Kt,0))}function ed(i,e){let t=bi/2,n=[],r=[[-t,-t],[-t,t],[t,t],[t,-t]].map(([o,a])=>({x:o,z:a,h:(e-i.x*o-i.z*a)/i.y})),s=r.at(-1);for(let o of r){if(s.h*o.h<0){let a=s.h/(s.h-o.h);n.push({x:s.x+a*(o.x-s.x),z:s.z+a*(o.z-s.z),h:0})}o.h>=0&&n.push(o),s=o}return n}function Ng(i){let e=i[0],t=0;for(let n=2;n<i.length;n++){let r=i[n-1],s=i[n],o=(r.z-e.z)*(s.x-e.x)-(r.x-e.x)*(s.z-e.z);t+=o*(e.h+r.h+s.h)/6}return t}function Fc(i){if(!i.fill)return 0;let e=kr(i),t=i.fill*e.y,n=(Math.abs(e.x)+Math.abs(e.z))*bi/2;if(t>=n)return t;let r=-n,s=bi**2*i.fill;for(let o=0;o<36;o++){let a=(r+t)/2;Ng(ed(e,a))<s?r=a:t=a}return t}function td(i){return i.fill?ed(kr(i),Fc(i)):[]}var ae=Math.PI/180,it=100,ge=-129.5,ot={slabs:["Solid water",30,10,30,10],water:["Water phantom",42,32,42,31],chamber:["Farmer chamber",17,.8,.8,.4],bb:["Ball-bearing phantom",10,10,10,5],ruler:["Ruler",30,.3,3,.3]},on=i=>i.slabCount??5,Gn=(i,e)=>e==="slabs"?2*on(i):ot[e][4];function xs(i){let e=i.objects.slabs?.h??0,t=e+Gn(i,"slabs"),n=["ruler","chamber"].some(r=>i.objects[r]?.h===t);return Math.min(10,Math.floor(((n?59:60)-e)/2))}function Uc(i,e){if(!i.objects.slabs||!Number.isInteger(e)||e<1||e>xs(i))return!1;let t=i.objects.slabs.h+Gn(i,"slabs");for(let n of["ruler","chamber"]){let r=i.objects[n];r?.h===t&&(r.h=i.objects.slabs.h+e*2)}return i.slabCount=e,!0}var dt=30,Ht=Array.from({length:60},(i,e)=>{let t=e<10?e-20:e<50?(e-30)/2:e-40;return[t,t+(e<10||e>=50?1:.5)]});function fr(){return{g:0,c:0,rot:0,x:0,y:0,z:-10,x1:-5,x2:5,y1:-5,y2:5,leaves:Ht.map(()=>[-20,20]),pair:30,laser:!0,laserMm:{x:0,y:0,z:0},light:!0,beam:!0,markers:!1,cut:!1,mv:!1,kv:!1,carried:{},objects:{slabs:{x:0,y:0,h:0,r:0}},active:"slabs"}}var et=(i,e,t)=>Math.min(t,Math.max(e,i));function so(i){return Ht.map(([e,t],n)=>[Math.max(i.x1,i.leaves[n][0]),Math.min(i.x2,i.leaves[n][1]),Math.max(i.y1,e),Math.min(i.y2,t)]).filter(([e,t,n,r])=>e<t&&n<r)}var Dn=(...i)=>new M(...i),vs=i=>new Ue().makeRotationZ(-ae*i.g),Xt=i=>vs(i).multiply(new Ue().makeRotationY(-ae*i.c)),ci=i=>new Ue().makeRotationY(ae*i.rot).multiply(new Ue().makeTranslation(i.x,i.z,-i.y)),sn=(i,e)=>{let t=i.objects[e];if(e==="chamber"&&t.mounted&&mt(i))return sn(i,"water").multiply(new Ue().makeTranslation(0,t.h-i.objects.water.h,0));let n=ci(i).multiply(new Ue().makeTranslation(t.x,t.h,-t.y)).multiply(new Ue().makeRotationY(ae*t.r));return e==="water"&&mt(i)?n.multiply(Qf(t)):n},Mt=i=>i.objects.water?.fill!=null,Qe=i=>i.objects.water?i.objects.water.fill??dt:0;function gt(i,e){let t=sn(i,e);if(e!=="water")return Dn(0,Gn(i,e),0).applyMatrix4(t);let n=Dn(0,Kt,0).applyMatrix4(t);return n.y+=mt(i)?Fc(i.objects.water):Qe(i),n}function dn(i,e){let t=i.objects[e];if(mt(i)&&(e==="water"||e==="chamber"&&t.mounted)){let n=gt(i,e).applyMatrix4(ci(i).invert());i.x=-n.x,i.y=n.z,i.z=-n.y;return}i.x=-t.x,i.y=-t.y,i.z=-t.h-(e==="water"?Kt+Qe(i):Gn(i,e))}function Br(i){return Dn(0,it,0).applyMatrix4(vs(i))}function dr(i){let e=Br(i);Math.abs(e.x)<1e-10&&(e.x=0),Math.abs(e.y)<1e-10&&(e.y=0);let t=new Ir(e,e.clone().normalize().negate()),n=1/0,r="";function s(o,a,c,l,u=1/0){let d=t.clone().applyMatrix4(o.clone().invert()).intersectBox(new In(a,c),Dn());if(!d||(d.applyMatrix4(o),d.y>u&&(t.direction.y>=0||(t.at((u-e.y)/t.direction.y,d),!new In(a,c).containsPoint(d.clone().applyMatrix4(o.clone().invert()))))))return;let h=d.distanceTo(e);h<n&&(n=h,r=l)}s(ci(i),Dn(-26,-5,-62),Dn(26,0,166),"Couch");for(let o in i.objects){let[a,c,l,u]=ot[o];if(o==="slabs"&&(l=Gn(i,o)),o==="water"&&(l=Kt+Qe(i),mt(i))){let h=sn(i,o),f=Dn(-c/2,0,-u/2);s(h,f,Dn(c/2,Kt,u/2),a),Qe(i)&&s(h,f,Dn(c/2,ot.water[2],u/2),a,gt(i,o).y);continue}let d=o==="chamber"?-2:-c/2;s(sn(i,o),Dn(d,0,-u/2),Dn(d+c,l,u/2),a)}return{distance:n,name:r}}function Nr(i,e){if(mt(i))return;let t=i.objects.water.h+Kt+Qe(i);i.objects.chamber.h=t-et(e,0,Qe(i))-ot.chamber[4]}function nd(i){delete i.carried.water,i.g=0,i.objects={water:{x:0,y:0,h:0,r:0}},dn(i,"water")}function oo(i){nd(i),delete i.carried.chamber,i.objects.chamber={x:0,y:0,h:0,r:0},i.active="chamber",Nr(i,5)}function Ua(i){nd(i),i.active="water",i.refDrift=0,Object.assign(i.objects.water,{fill:0,riseX:0,riseY:0}),i.z-=5}function ka(i){delete i.carried.chamber;let{x:e,y:t,h:n,r}=i.objects.water;i.objects.chamber={x:e,y:t,h:n+ot.water[4]-5-ot.chamber[4],r,mounted:!0,connected:!1}}function Or(i,e=0){let{water:t,chamber:n}=i.objects;if(t?.fill==null||!n?.mounted)return;i.active==="water"&&Object.assign(n,{x:t.x,y:t.y,r:t.r,h:n.h+e});let r=n.h+ot.chamber[4]-t.h;(r<Kt-1e-9||r>ot.water[4]+1e-9||["x","y","r"].some(s=>n[s]!==t[s]))&&(n.mounted=n.connected=!1)}function Xe(i){if(!i.objects.water||!i.objects.chamber)return null;let e=Qe(i),t=gt(i,"water"),n=gt(i,"chamber"),r=sn(i,"water").invert(),s=n.clone().applyMatrix4(r);function o(u){return Math.max(Math.abs(u.x),Math.abs(u.z))<=bi/2+1e-9}let a=i.g%360===0,c=Dn(0,t.y,0).applyMatrix4(r),l=e&&o(s)?t.y-n.y:null;return{vertical:a,ssd:e&&a&&o(c)&&c.y>=Kt-1e-9?it-t.y:null,offset:a?Math.hypot(n.x,n.z):null,depth:l,submerged:l!=null&&l>=-1e-9&&s.y>=Kt-1e-9,center:n,surface:t}}function ao(i){let{x:e,y:t,z:n}=i.laserMm;return Dn(e/10,n/10,-t/10)}function Wn(i){if(!i.objects.bb)return null;let e=gt(i,"bb"),t=[e.x*10,-e.z*10,e.y*10],{x:n,y:r,z:s}=i.laserMm,o=[n,r,s],a=o.map((c,l)=>c-t[l]);return{ball:t,laser:o,residual:a,distance:Math.hypot(...a)}}function zr(i,e="baseline"){delete i.carried.bb,i.objects={bb:{x:0,y:0,h:0,r:0}},i.active="bb",i.rot=0,dn(i,"bb"),Object.assign(i,{laser:!0,beam:!1,light:!1,markers:!1,cut:!1}),i.laserMm={x:0,y:0,z:0},e==="laser"&&(i.laserMm={x:3,y:-4,z:0}),e==="couch"&&(i.x=-.3,i.y=.4)}var Vr=Array.from({length:10},(i,e)=>5+10*e);function id(i,e){return!Mt(i)||e!==0&&!Vr.includes(e)?!1:(i.active="water",i.objects.water.y=e?-e:0,Or(i),!0)}var kc=[[0,50],[.5,175],[1,225],[1.5,245],[2,250],[3,244],[5,220],[10,170],[15,130],[20,100],[25,77],[30,59]],co=2;function ys(i){if(!Number.isFinite(i)||i<0||i>30)return null;for(let e=1;e<kc.length;e++){let[t,n]=kc[e];if(i<=t){let[r,s]=kc[e-1];return s+(i-r)*(n-s)/(t-r)}}}function Bc(i,e){if(Mt(i)){if(mt(i))return{error:"Level the tank using the X and Y screw pairs before recording."};if(Qe(i)!==dt)return{error:"Fill the tank to 30 cm for the synthetic profile."};if(!i.objects.chamber?.mounted)return{error:"Mount the chamber on the scanning rail."};if(!i.objects.chamber.connected)return{error:"Connect the chamber cable to the meter."}}return e?.vertical?e.submerged?null:{error:"Move the cavity center into the water."}:{error:"Use the tank and chamber at gantry 0\xB0."}}function Nc(i){return i.x1!==-5||i.x2!==5||i.y1!==-5||i.y2!==5?{error:"In Field, select the 10 \xD7 10 cm jaw preset."}:i.leaves.some(([e,t])=>e!==-20||t!==20)?{error:"In Field, choose Retract all under Multileaf collimator."}:null}function hn(i,e){let t=Bc(i,e);if(t)return t;if(e.offset>1e-7)return{error:"Center the cavity on the beam axis."};if(e.ssd==null||Math.abs(e.ssd-100)>1e-7)return{error:"Align the water surface to isocenter for 100 cm SSD."};if(i.objects.ruler)return{error:"Remove the ruler for this exercise."};let n=Nc(i);if(n)return n;let r=Math.max(0,Math.round(e.depth*10)/10);return{depth:r,reading:ys(r)}}function Ba(i){let e=i.get(co);return[...i].sort(([t],[n])=>t-n).map(([t,n])=>({depth:t,reading:n,pdd:e==null?null:100*n/e}))}function rd(i){return["depth_cm,synthetic_signal_au,synthetic_pdd_percent,ssd_cm,field_width_cm,field_height_cm",...i.map(({depth:e,reading:t,pdd:n})=>[e.toFixed(1),t.toFixed(2),n?.toFixed(2)??"",100,10,10].join(","))].join(`\r
`)+`\r
`}var Oc=.2,lo=500;function sd(i,e,t){if(!Number.isInteger(t)||t<1||t>lo)return{error:"Select 1\u2013"+lo+" whole monitor units."};let n=hn(i,e);if(n.error)return n;let r=Oc*n.reading/ys(co);return{depth:n.depth,mu:t,charge:t*r}}function hr(i){let e=i.find(n=>n.depth===co),t=e&&e.charge/e.mu;return i.map(({depth:n,mu:r,charge:s})=>{let o=s/r;return{depth:n,mu:r,charge:s,reading:o,pdd:t==null?null:100*(o/t)}})}function zc(i){return["exposure,depth_cm,mu,synthetic_charge_nc,synthetic_nc_per_mu,synthetic_pdd_percent,ssd_cm,field_width_cm,field_height_cm",...i.map(({depth:e,mu:t,charge:n,reading:r,pdd:s},o)=>[o+1,e.toFixed(1),t,n.toFixed(6),r.toFixed(6),s?.toFixed(2)??"",100,10,10].join(","))].join(`\r
`)+`\r
`}var Gi=[5,10,15,20];function Vc(i){return Gi.find(e=>i.x1===-e/2&&i.y1===-e/2&&i.x2===e/2&&i.y2===e/2)}function od(i,e,t){if(!i.objects.chamber||!i.objects.water)return!1;if(e==="width"&&Gi.includes(t))i.x1=i.y1=-t/2,i.x2=i.y2=t/2;else if(e==="position"&&!i.rot&&Number.isFinite(t)&&Math.abs(t)<=12){let n=t-i.objects.chamber.x;if(Math.abs(n)>30)return!1;i.x=Math.round(n*10)/10}else return!1;return!0}function Hr(i,e=Xe(i)){let t=Bc(i,e);if(t)return t;if(i.rot||i.c%360)return{error:"Use zero couch and collimator angles."};if(i.objects.ruler)return{error:"Remove the ruler."};if(i.leaves.some(([a,c])=>a!==-20||c!==20))return{error:"Retract all leaves in Field."};if(Math.abs(e.center.z)>1e-7)return{error:"Align the chamber in Y."};if(e.ssd==null||Math.abs(e.ssd-100)>1e-7)return{error:"Align the tank for 100 cm SSD."};if(Math.abs(e.depth-5)>1e-7)return{error:"Select a cavity depth of 5 cm."};let n=Vc(i);if(!n)return{error:"Select a square field for the survey."};let r=Math.round(e.center.x*10)/10;if(Math.abs(r)>12||Math.abs(r-e.center.x)>1e-7)return{error:"Set chamber X between \u221212 and +12 cm in 0.1 cm steps."};let s=n/2*(it+5)/it,o=et(.5+s-Math.abs(r),0,1);return{width:n,x:r,reading:ys(5)*(1+.006*(n-10))*o}}function uo(i){let e=i.find(t=>t.width===10&&t.x===0);return i.map(t=>({...t,factor:t.x===0&&e?t.reading/e.reading:null}))}function ad(i){return["square_cm,chamber_x_cm,depth_cm,ssd_cm,synthetic_signal_au,synthetic_output_factor",...uo(i).map(e=>[e.width,e.x.toFixed(1),5,100,e.reading.toFixed(3),e.factor?.toFixed(4)??""].join(","))].join(`\r
`)+`\r
`}function Na(i,e){let t=new Map(i.filter(c=>c.width===e).map(c=>[c.x,c.reading])),n=t.get(0);if(!(n>0))return null;function r(c){let l=[...t].filter(([p])=>c*p>=0).sort(([p],[m])=>c*(p-m));function u(p){let m=n*p;for(let g=1;g<l.length;g++){let[x,v]=l[g-1],[_,y]=l[g];if(y===m)return _;if(v>m&&y<m&&Math.abs(_-x)<=.500001)return x+(m-v)*(_-x)/(y-v)}return null}let d=u(.5),h=u(.8),f=u(.2);return{mid:d,inner:h,outer:f,penumbra:h==null||f==null?null:Math.abs(f-h)}}let s=r(-1),o=r(1),a=s.mid==null||o.mid==null?null:o.mid-s.mid;return{left:s,right:o,span:a}}var Og=[0,-4.9,-5.2,-5.6,4.9,5.2,5.6],Hc=i=>Og.find(e=>!i.some(t=>t.width===10&&t.x===e));function Oa(i){let e=Na(i,10);return e?.span==null||e.left.penumbra==null||e.right.penumbra==null?"":"10 \xD7 10 cm \xB7 Width "+e.span.toFixed(2)+" cm \xB7 80\u201320% L / R "+e.left.penumbra.toFixed(2)+" / "+e.right.penumbra.toFixed(2)+" cm"}var Mn=(i,e,t,n,r,s,o=.1)=>({label:i,unit:e,min:t,max:n,start:r,fault:s,step:o}),fo=(i,e,t=e[0])=>({label:i,options:e,start:t}),pr=(i,e)=>Mn(i,"mm",-5,5,0,e),Gc=Mn("Square field","cm",5,20,10),zg=Mn("Gantry","\xB0",0,360,0),ld=[0,30,60,90,120,150],cd=[-80,-40,0,40,80],Sn={odi:{title:"ODI accuracy",task:"Move the solid water surface. Compare its geometric distance with the optical distance indicator.",inputs:{ssd:Mn("Surface distance","cm",90,110,100),bias:pr("ODI bias",3)}},jaws:{title:"Jaw positions & field size",task:"Select a jaw. Compare its edge and the opening at isocenter with the requested square.",inputs:{size:Gc,edge:fo("Test jaw",["X1","X2","Y1","Y2"],"X2"),bias:pr("Jaw shift",3)}},angles:{title:"Gantry & collimator angles",task:"Rotate one axis. Compare the dial with the orientation of the source or aperture. Try crossing 0\xB0.",inputs:{axis:fo("Axis",["Gantry","Collimator"]),dial:Mn("Dial","\xB0",0,360,90),bias:Mn("Rotation error","\xB0",-5,5,0,2)}},couch:{title:"Couch travel",task:"Track the ball from isocenter. Reverse the travel and compare the signed displacement error.",inputs:{axis:fo("Room axis",["X","Y","Z"]),travel:Mn("Command","cm",-10,10,5),gain:Mn("Travel scale error","%",-10,10,0,4)}},coincidence:{title:"Light & radiation fields",task:"Compare the geometric light field with a synthetic radiation outline on the isocenter plane.",inputs:{size:Gc,dx:pr("Radiation X shift",3),dy:pr("Radiation Y shift",-2)}},star:{title:"Star shot \xB7 collimator",task:"Inspect six collimator slit axes. Shift the 60\xB0 slit and compare its miss with the fitted center.",inputs:{view:fo("Slit angle (\xB0)",ld,60),bias:pr("60\xB0 slit shift",3)}},fence:{title:"MLC picket fence",task:"Inspect five slit exposures. Shift one bank A tip across all five and compare the gap with 4 mm.",inputs:{pair:Mn("Leaf pair","",1,60,31,void 0,1),picket:fo("Picket X (mm)",cd,0),bias:Mn("Bank A shift","mm",-3,3,0,2)}},wl:{title:"Winston\u2013Lutz",task:"Project the ball into a 2 \xD7 2 cm field. Rotate the gantry and compare the current miss with four cardinal views.",inputs:{angle:zg,dx:pr("Ball X",3),dy:pr("Ball Y",1),dz:pr("Ball Z",-2)}},output:{title:"Output constancy",task:"Compare the chamber signal with the stored 5 cm reference. Return to 5 cm to separate depth error from output drift.",inputs:{depth:Mn("Cavity depth","cm",0,30,5),drift:Mn("Signal drift","%",-10,10,0,-3)}},profile:{title:"Flatness & symmetry",task:"Scan the synthetic lateral profile. Compare opposite points across the central 80% of the field.",inputs:{size:Gc,horns:Mn("Edge curvature","%",-10,10,0,5),tilt:Mn("Linear tilt","%",-10,10,0,3)}}};function ho(i){return Object.fromEntries(Object.entries(Sn[i].inputs).map(([e,t])=>[e,t.start]))}function Xc(i,e,t){for(let[n,r]of Object.entries(Sn[i].inputs))r.fault!=null&&(e[n]=t?r.fault:r.start)}function qc(i,e,t=Math.random){Xc(i,e,!1);let n=Object.entries(Sn[i].inputs).filter(([,a])=>a.fault!=null),[r,s]=n[Math.floor(t()*n.length)],o=1+Math.floor(t()*s.max);e[r]=t()<.5?-o:o}var Wc=i=>(i%360+360)%360;function za(i){let e=gt(i,"bb").applyMatrix4(Xt(i).invert()),t=10*it/(it-e.y),n=e.x*t,r=-e.z*t;return{u:n,v:r,distance:Math.hypot(n,r)}}function Vg(i,e){let t=ld.map(a=>({angle:a,nx:Math.cos(a*ae),ny:-Math.sin(a*ae),b:a===60?e.bias:0}));i.c=e.view;let n=t.find(a=>a.angle===e.view).b/10;i.x1=n-.1,i.x2=n+.1;let r=2*t.reduce((a,c)=>a+c.nx*c.b,0)/t.length,s=2*t.reduce((a,c)=>a+c.ny*c.b,0)/t.length,o=Math.max(...t.map(a=>Math.abs(r*a.nx+s*a.ny-a.b)));return{metrics:{"Fit X (mm)":r,"Fit Y (mm)":s,"Largest miss from fit (mm)":o},plot:{lines:t,x:r,y:s}}}function Hg(i,e){i.x1=-10,i.x2=10,i.y1=-20,i.y2=20;let t=cd.map(s=>({x:s,tips:Ht.map((o,a)=>[(s-2+(a+1===e.pair?e.bias:0))/10,(s+2)/10])}));i.leaves=t.find(s=>s.x===e.picket).tips;let[n,r]=i.leaves[e.pair-1];return{metrics:{"Gap (mm)":(r-n)*10,"Center error (mm)":(n+r)*5-e.picket,"A tip error (mm)":n*10-(e.picket-2)},plot:{shots:t}}}function Gg(i){let e=a=>100+i.horns*a*a+i.tilt*a,t=Array.from({length:81},(a,c)=>{let l=(c-40)/50;return[l*i.size/2,e(l)]}),n=t.map(a=>a[1]),r=Math.max(...n),s=Math.min(...n),o=Math.max(...n.map((a,c)=>Math.abs(a-n[80-c])));return{metrics:{"Central signal (%)":e(0),"Flatness (%)":100*(r-s)/(r+s),"Symmetry difference (%)":100*o/e(0)},plot:{points:t}}}function Va(i,e){let t=fr();switch(t.laser=!1,e.size&&(t.x1=t.y1=-e.size/2,t.x2=t.y2=e.size/2),i){case"odi":{t.z+=it-e.ssd;let n=dr(t).distance,r=n+e.bias/10;return{s:t,indicated:r,metrics:{"Geometry (cm)":n,"ODI (cm)":r,"ODI \u2212 geometry (mm)":10*(r-n)}}}case"jaws":{let n=e.edge.toLowerCase(),r=t[n];return t[n]+=e.bias/10,{s:t,metrics:{"Edge (cm)":t[n],"Width (cm)":t.x2-t.x1,"Height (cm)":t.y2-t.y1,"Edge error (mm)":10*(t[n]-r)}}}case"angles":{let n=e.axis==="Gantry";t[n?"g":"c"]=Wc(e.dial+e.bias),t.x1=-2,t.x2=7;let r=Br(t),s=vs(t).invert().multiply(Xt(t)).elements,o=Wc((n?Math.atan2(r.x,r.y):Math.atan2(s[2],s[0]))/ae);return{s:t,metrics:{"Dial (\xB0)":e.dial,"Orientation (\xB0)":o,"Shortest error (\xB0)":Wc(o-e.dial+180)-180},plot:{actual:o}}}case"couch":{zr(t);let n=e.axis.toLowerCase();t[n]+=e.travel*(1+e.gain/100);let r=gt(t,"bb"),s={X:r.x,Y:-r.z,Z:r.y}[e.axis];return{s:t,metrics:{"Command (cm)":e.travel,"BB travel (cm)":s,"Travel error (mm)":10*(s-e.travel)}}}case"coincidence":return{s:t,metrics:{"\u0394X (mm)":e.dx,"\u0394Y (mm)":e.dy,"Center distance (mm)":Math.hypot(e.dx,e.dy)}};case"star":return{s:t,...Vg(t,e)};case"fence":return{s:t,...Hg(t,e)};case"wl":{zr(t),t.laser=!1,t.mv=t.beam=!0,t.x1=t.y1=-1,t.x2=t.y2=1,t.g=e.angle,t.x=e.dx/10,t.y=e.dy/10,t.z+=e.dz/10;let n=za(t),r=[0,90,180,270].map(s=>za({...t,g:s}));return{s:t,metrics:{"Ball U (mm)":n.u,"Ball V (mm)":n.v,"Current miss (mm)":n.distance,"Max of 4 views (mm)":Math.max(...r.map(s=>s.distance))},plot:{...n,views:r}}}case"output":{oo(t),Nr(t,e.depth);let n=hn(t,Xe(t)).reading*(1+e.drift/100),r=ys(5);return{s:t,metrics:{"Reference (a.u.)":r,"Signal (a.u.)":n,"Change (%)":100*(n/r-1)}}}case"profile":return{s:t,...Gg(e)};default:throw new Error("Unknown QA procedure")}}var Wi=Object.keys(Sn);function Ha(i,e){if(!Number.isInteger(i)||i<1||i>999999||!Number.isInteger(e)||!Wi[e])throw new RangeError("Invalid practice station");let t=Wi[e],n=ho(t),r=i+1e6*e;function s(){return r=r*48271%2147483647,r/2147483647}return s(),qc(t,n,s),{id:t,values:n,hidden:!0,seed:i,index:e}}var bs=35,po={x:-3,y:2};function mo(i){let e=i.objects.water?.detector;return e?new M(e.x,bs,-e.y).applyMatrix4(sn(i,"water")):null}function $c(i){let e=mo(i);if(!e||(e.applyMatrix4(Xt(i).invert()),e.y>=it))return null;let t=it/(it-e.y),n=e.x*t,r=-e.z*t,s=Math.round(n*1e9)/1e9,o=Math.round(r*1e9)/1e9,a=Ht.findIndex(([u,d])=>o>=u&&o<d);if(a<0||i.y1>=i.y2||o<i.y1||o>i.y2)return{u:n,v:r,open:!1};let c=Math.max(i.x1,i.leaves[a][0]),l=Math.min(i.x2,i.leaves[a][1]);return{u:n,v:r,open:c<l&&s>=c&&s<=l}}function _s(i){let e=i.objects.water?.detector;if(!e)return{error:"Mount the detector on the left rim."};let t=$c(i),n=i.refDrift,r=1+n/100,s=hn(i,Xe(i)),o=s.error?null:s.reading*r,a={projection:t,raw:o,depth:s.depth};if(!e.connected)return{...a,error:"Connect the reference cable."};if(i.g%360!==0)return{...a,error:"Set the gantry to 0\xB0 for the reference exercise."};if(!t?.open)return{...a,error:"Move the violet point inside the open field."};let c=100*r;return s.error?{...a,reference:c,error:s.error}:{...a,x:e.x,y:e.y,drift:n,reference:c,corrected:o*100/c}}function ud(i){return["pair,depth_cm,detector_x_cm,detector_y_cm,projected_u_cm,projected_v_cm,output_change_percent,synthetic_moving_au,synthetic_reference_au,synthetic_corrected_au",...i.map(({depth:e,x:t,y:n,projection:r,drift:s,raw:o,reference:a,corrected:c},l)=>[l+1,e,t,n,r.u.toFixed(5),r.v.toFixed(5),s,o.toFixed(5),a.toFixed(5),c.toFixed(5)].join(","))].join(`\r
`)+`\r
`}var Pt={water:{label:"Water tank",code:"02",y:43,z:-181},chamber:{label:"Farmer chamber",code:"03",y:43,z:-90},cable:{label:"Chamber cable",code:"04",y:43,z:1},detector:{label:"Reference detector",code:"05",y:-18,z:-181},bb:{label:"BB phantom",code:"01",y:-18,z:-90},ruler:{label:"Ruler",code:"06",y:-18,z:1},thermometer:{label:"Thermometer",code:"07",y:-64,z:-181},slabs:{label:"Solid water",code:"08",y:-64,z:-90},barometer:{label:"Barometer",code:"09",y:-64,z:1}},go=["water","chamber","cable"],_i=["water","slabs","bb"];function Xn(i,e){return(e==="detector"?i.objects.water?.detector:e==="cable"?i.objects.chamber?.connected:i.objects[e])?"couch":i.carried[e]?"carried":"shelf"}function jc(i,e){let t=i.objects.water;e!==Qe(i)&&delete t.temperature,t.fill=e}function Ga(i,e){e&&delete i.carried.cable,i.objects.chamber.connected=e}function Wa(i,e){let t=i.objects.water;e?(delete i.carried.detector,t.detector={...po,connected:!1}):delete t.detector,i.refDrift=0}function Yc(i,e){if(delete i.carried[e],i.active=e,i.objects[e])return;if(_i.includes(e)){Mt(i)&&i.objects.chamber&&(delete i.objects.chamber.mounted,delete i.objects.chamber.connected);for(let n of _i)delete i.objects[n];i.z=-Gn(i,e);for(let n of Object.values(i.objects))n.h=Gn(i,e)}let t=_i.find(n=>i.objects[n]);i.objects[e]={x:0,y:0,h:t&&t!==e?i.objects[t].h+Gn(i,t):0,r:0}}function xo(i,e){if(e==="water"&&i.objects.chamber&&(delete i.objects.chamber.mounted,delete i.objects.chamber.connected),delete i.objects[e],_i.includes(e))for(let t of Object.values(i.objects))t.h=0;i.active===e&&(i.active=Object.keys(i.objects)[0]??null)}function vo(i,e){let t=Xn(i,e);return t==="shelf"?"take":t==="carried"?"return":null}function yo(i,e){let t=Xn(i,e),{water:n,chamber:r,ruler:s}=i.objects,o=Mt(i);if(t==="shelf")return[];if(t==="carried")return _i.includes(e)?n||r||s?[]:["place"]:e==="chamber"?o?["mount"]:[]:e==="detector"?o?["attach"]:[]:e==="cable"?r?.mounted?["connect"]:[]:e==="thermometer"?o&&Qe(i)?["read"]:[]:e==="barometer"?o?["read"]:[]:e==="ruler"?["place"]:[];if(e==="cable")return["disconnect"];if(e==="detector")return n.detector.connected?["unplug"]:["plug","detach"];if(e==="chamber")return r.connected?[]:o&&!r.mounted?["mount","collect"]:["collect"];if(e==="water"){if(!o)return["prepare"];let a=[];return Qe(i)<dt&&a.push("fill"),Qe(i)?a.push("drain"):!r&&!s&&!n.detector&&a.push("collect"),Qe(i)&&!mt(i)&&a.push("align"),a}return _i.includes(e)&&(r||s)?[]:["collect"]}function Ms(i,e,t){if(!Object.hasOwn(Pt,e))return!1;if(t==="take"||t==="return")return t!==vo(i,e)?!1:(t==="take"?i.carried[e]=!0:delete i.carried[e],!0);if(!yo(i,e).includes(t))return!1;let n=i.objects.water;switch(t){case"prepare":Object.assign(n,{fill:0,riseX:0,riseY:0}),i.refDrift=0,i.active="water";break;case"place":e==="water"?Ua(i):(Yc(i,e),_i.includes(e)&&dn(i,e));break;case"collect":xo(i,e),i.carried[e]=!0;break;case"mount":ka(i),i.active="water";break;case"connect":Ga(i,!0);break;case"disconnect":Ga(i,!1),i.carried.cable=!0;break;case"attach":Wa(i,!0);break;case"detach":Wa(i,!1),i.carried.detector=!0;break;case"plug":case"unplug":n.detector.connected=t==="plug";break;case"fill":case"drain":jc(i,t==="fill"?dt:0);break;case"align":dn(i,"water");break;case"read":{let r=e==="thermometer"?"temperature":"pressure";n[r]=n.ambient?.[r]??Bt[r].start;break}default:return!1}return!0}function Zc(i){return Mt(i)?hn(i,Xe(i)).error||"":"Prepare the empty tank at the couch."}function qa(i){let e=go.filter(r=>Xn(i,r)==="shelf");if(e.length)return["Storage","Collect "+e.map(r=>Pt[r].label.toLowerCase()).join(", ")+" from the rack.","shelf"];if(!i.objects.water&&(i.objects.ruler||i.objects.chamber))return["Setup","Collect loose items before placing the tank.","pendant"];let t=Zc(i),n=i.objects.chamber;return t&&n?.mounted&&n.connected&&Qe(i)===dt&&!mt(i)&&Xe(i).offset>1e-7?["Setup","Use Align to move the couch and center the chamber on the beam axis.","pendant"]:t?["Setup",t,"pendant"]:null}var Bt={temperature:{start:21.4,min:10,max:35},pressure:{start:99.8,min:50,max:110}};function fd(i,e,t){if(!Mt(i)||!Object.hasOwn(Bt,e))return!1;let n=i.objects.water,{start:r,min:s,max:o}=Bt[e];return!Number.isFinite(t)||t<s||t>o||!Number.isInteger(t*10)||(n.ambient?.[e]??r)===t?!1:(n.ambient??={},n.ambient[e]=t,delete n[e],!0)}var Xa=class{past=[];future=[];clear(){this.past.length=this.future.length=0}save(e){this.past.push(structuredClone(e)),this.past.length>32&&this.past.shift(),this.future.length=0}move(e,t){let[n,r]=t?[this.future,this.past]:[this.past,this.future];if(n.length)return r.push(structuredClone(e)),n.pop()}};function dd(i,e,t){let n=_i.find(a=>i.objects[a]);if(!n||!Number.isFinite(t))return!1;let r=i.objects[n];if(e==="lead")return!i.objects.chamber?.connected||![0,1].includes(t)?!1:(i.objects.chamber.sideLoop=!!t,!0);if(e!=="x"&&e!=="y")return!1;let[s,o]=Jc(n,e);return t<s||t>o||r.r?!1:(r[e]=t,i.active=n,Or(i),!0)}function Jc(i,e){let t=ot[i][e==="x"?1:3]/2;return e==="x"?[t-26,26-t]:[Math.max(-100,t-166),Math.min(50,62-t)]}var Mi="#55e6d1",Xi="#ffcb77",hd="#42556c",qt=(i,e,t,n="#baccdf")=>`<text x="${i}" y="${e}" fill="${n}">${t}</text>`,ui=(i,e,t,n,r=hd,s=1)=>`<line x1="${i}" y1="${e}" x2="${t}" y2="${n}" stroke="${r}" stroke-width="${s}"/>`,$a=(i,e,t,n,r)=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" stroke="${r}" fill="none" stroke-width="2"/>`,Kc=(i,e,t)=>`<circle cx="${i}" cy="${e}" r="3" fill="${t}"/>`,Ss=(i,e=150)=>`<svg class="instrument" aria-hidden="true" viewBox="0 0 300 ${e}" text-anchor="middle">${i}</svg>`;function ja(i,e,t){let{plot:n,metrics:r,s}=t;if(i==="jaws"||i==="coincidence"){let u=104/e.size,d=i==="jaws"?s.x1:-e.size/2+e.dx/10,h=i==="jaws"?s.y2:e.size/2+e.dy/10;return Ss(ui(150,5,150,124)+ui(75,65,225,65)+$a(150+u*d,65-u*h,u*(s.x2-s.x1),u*(s.y2-s.y1),Mi)+'<g stroke-dasharray="4 4">'+$a(98,13,104,104,Xi)+"</g>"+qt(85,142,i==="jaws"?"Target":"Light",Xi)+qt(215,142,i==="jaws"?"Jaw edges":"Radiation",Mi))}if(i==="star"){let u=n.lines.map(({nx:d,ny:h,b:f,angle:p})=>{let m=150+d*f*7,g=65-h*f*7;return ui(m-h*61,g-d*61,m+h*61,g+d*61,p===e.view?Mi:"#8199b6",p===e.view?2:1)});return Ss(u.join("")+(n.lines.length===6?Kc(150+n.x*7,65-n.y*7,Xi):"")+qt(76,143,"Selected axis",Mi)+qt(216,143,n.lines.length===6?"Fitted center":"Fit after 6",Xi))}if(i==="fence"){let u=n.shots.map(f=>f.tips.map(([p,m],g)=>{let[x,v]=Ht[g];return`<rect x="${150+p*13}" y="${72-v*3.3}" width="${(m-p)*13}"
        height="${(v-x)*3.3}" fill="${g+1===e.pair?Xi:f.x===e.picket?Mi:"#9fb2c6"}"/>`}).join("")).join(""),[d,h]=Ht[e.pair-1];return Ss(u+qt(17,76-(d+h)*1.65,e.pair,Xi)+qt(150,155,n.shots.length+" / 5 pickets \xB7 selected pair below")+$a(90,165,120,13,hd)+ui(90+e.bias*30,171,210,171,Xi,7)+qt(150,195,"Gold gap vs 4 mm reference"),203)}if(i==="wl")return Ss($a(17,15,120,120,Xi)+`<circle cx="${77+n.u*6}" cy="${75-n.v*6}" r="27" fill="#536d85" stroke="white"/>`+ui(77,13,77,137)+ui(15,75,139,75)+Kc(77+n.u*6,75-n.v*6,Mi)+qt(219,22,"Miss (mm)")+n.views.map((u,d)=>qt(185,48+24*d,d*90+"\xB0")+qt(248,48+24*d,u.distance.toFixed(2),Mi)).join(""));if(i==="profile"){let u=n.points.map(([d,h])=>[150+300*d/e.size,64-(h-100)*4]);return Ss(ui(30,64,270,64)+ui(150,6,150,122)+`<polyline points="${u.map(d=>d.join(",")).join(" ")}" stroke="${Mi}" stroke-width="2" fill="none"/>`+qt(15,58,"100")+qt(150,142,"Lateral (cm)")+qt(30,142,(-e.size*.4).toFixed(1))+qt(270,142,(e.size*.4).toFixed(1)))}let[o,a]=Object.entries(r).at(-1),c={output:100,odi:5,angles:5,couch:10}[i],l=150+125*a/c;return Ss(qt(150,16,o)+ui(25,42,275,42)+ui(150,26,150,55,Xi)+ui(150,42,l,42,Mi,4)+Kc(l,42,Mi)+qt(25,68,-c)+qt(150,68,0)+qt(275,68,"+"+c),78)}var eu={star:{title:"Star shot",key:"view",unit:"\xB0",views:Sn.star.inputs.view.options},fence:{title:"Picket fence",key:"picket",unit:" mm",views:Sn.fence.inputs.picket.options},coincidence:{title:"Field coincidence",unit:" cm",views:[10]}},Wg=["g","c","rot","x1","x2","y1","y2","leaves"],Qc=i=>Object.fromEntries(Wg.map(e=>[e,i[e]])),pd=(i,e)=>JSON.stringify(Qc(i))===JSON.stringify(Qc(e)),md=i=>(Math.abs(i)<.005?0:i).toFixed(2),bo=class{frames=new Map;constructor(e,t=0){this.id=e,this.spec=eu[e],this.seed=t,this.params=t?Ha(t,Wi.indexOf(e)).values:ho(e),e==="fence"&&t&&(this.params.pair=1+t*17%60),this.pair=31,this.view=this.spec.views[0]}prepare(e,t,n){return![t,n].every(r=>Number.isFinite(r)&&Math.abs(r)<=10)||!e.objects.slabs&&!e.carried.slabs?!1:(e.carried.slabs&&(e.objects={},Ms(e,"slabs","place")),e.objects={slabs:{x:t,y:n,r:0,h:0,pattern:this.id}},Object.assign(e,{active:"slabs",beam:!1,kv:!1,mv:!1,cut:!1,light:!0,rot:0}),this.count=on(e),this.stack=e.objects.slabs,dn(e,"slabs"),this.frames.clear(),this.setView(e,this.view),!0)}result(e=this.view){let t={...this.params};return this.spec.key&&(t[this.spec.key]=e),Va(this.id,t)}positioned(e){return this.stack&&e.objects.slabs===this.stack&&on(e)===this.count&&Object.keys(e.objects).length===1&&!this.stack.r&&!e.rot&&gt(e,"slabs").length()<1e-6}setView(e,t){return!this.positioned(e)||!this.spec.views.includes(t)?!1:(this.view=t,Object.assign(e,Qc(this.result().s)),!0)}mark(e){return this.id!=="coincidence"||!e.light||!this.positioned(e)||!pd(e,this.result().s)?!1:(this.stack.marked=!0,!0)}issue(e){return this.positioned(e)?pd(e,this.result().s)?this.id==="coincidence"&&!this.stack.marked?"Turn on the light and mark its edges at the pendant.":"":"Restore the selected aperture in Control.":"Prepare and align solid water at the pendant."}saved(e){return this.spec.views.map(t=>this.frames.get(t)).filter(t=>t&&e.includes(t.row))}next(e,t){if(!e.objects.slabs&&!e.carried.slabs)return["Storage","Take solid water from bay 08.","shelf"];if(!this.positioned(e))return["Setup","Use Prepare pattern at the pendant.","pendant"];if(this.id==="coincidence"&&!this.stack.marked)return["Mark","Mark the light field at the pendant.","pendant"];let n=this.saved(t).length,r=this.spec.views.length;return[n+" / "+r,n===r?"Inspect the composite and save your observations.":"In Control, select each view and start a separate sample.","console"]}get label(){return this.seed?"Set "+this.seed:"Baseline"}acquire(e,t){if(this.issue(e))return;let{metrics:n,plot:r}=this.result(),s=this.view,o=this.id==="star"?r.lines.find(u=>u.angle===s):this.id==="fence"?r.shots.find(u=>u.x===s):null,a=this.id==="star"?{"Axis offset (mm)":o.b}:this.id==="fence"?{"Minimum gap (mm)":Math.min(...o.tips.map(([u,d])=>(d-u)*10)),"Maximum gap (mm)":Math.max(...o.tips.map(([u,d])=>(d-u)*10))}:n,c=this.label+" \xB7 "+s+this.spec.unit+" \xB7 "+this.count+" plates",l=t({title:this.spec.title,setup:c,metrics:a});if(l)return this.frames.set(s,{v:s,frame:o,row:l}),"Saved "+s+this.spec.unit+" \xB7 "+Object.entries(a).map(([u,d])=>u+" "+md(d)).join(" \xB7 ")}inspect(e){let t=this.saved(e),n=t.length===this.spec.views.length;if(!t.length)return{html:"No saved views.",full:!1};let r=this.result(),s={...this.params},o=t.at(-1);if(this.id==="star"&&(r.plot.lines=t.map(l=>l.frame),s.view=t.some(l=>l.v===this.view)?this.view:o.v,n||(r.metrics={})),this.id==="fence"){r.plot.shots=t.map(d=>d.frame),s.pair=this.pair,s.picket=t.some(d=>d.v===this.view)?this.view:o.v;let[l,u]=o.frame.tips[this.pair-1];s.bias=l*10-o.v+2,r.metrics={"Gap (mm)":(u-l)*10,"Center error (mm)":(l+u)*5-o.v}}let a=Object.entries(r.metrics).map(([l,u])=>l+" "+md(u)).join(" \xB7 ");return{html:ja(this.id,s,r)+"<p>"+a+"</p>",full:n,summary:a}}explanation(){if(!this.seed)return"Baseline \xB7 No imposed offset.";let{bias:e,pair:t,dx:n,dy:r}=this.params;return this.id==="star"?"60\xB0 axis shifted by "+e+" mm.":this.id==="fence"?"Bank A, pair "+t+" shifted by "+e+" mm.":"Radiation outline shifted by X "+n+" mm and Y "+r+" mm."}};var at=i=>document.getElementById(i),Gr=[["star","Star shot","Collect six slit axes and inspect their common center."],["fence","Picket fence","Capture five pickets. Inspect individual leaf pairs for an uneven gap."],["coincidence","Field coincidence","Mark the light field, then compare it with a synthetic radiation outline."],["factors","Output factors","Use water at 5 cm depth. Sample the central axis at four field sizes."]];function Ya(i){let e=uo(i),t=Gi.map(s=>e.findLast(o=>o.x===0&&o.width===s)),n=[10,5,15,20].find(s=>!t.some(o=>o?.width===s)),r=Gi.map((s,o)=>s+" cm \xB7 "+(t[o]?.factor?.toFixed(3)??"\u2014")).join(" / ");return{next:n,text:r}}function gd({modal:i,shift:e,state:t,refresh:n,rebuild:r,log:s,activity:o,ready:a,disarm:c}){let l=new Map,u=()=>{let f=o.value;return Object.hasOwn(eu,f)?(l.has(f)||l.set(f,new bo(f)),l.get(f)):null};at("preparePattern").onclick=()=>{let f=u();if(!f||!a("pendant"))return;i(f.spec.title+" \xB7 Setup",`<section class="study">
      <small>01 \xB7 Solid water</small>
      <p>Place the stack, align its top at isocenter and reset the field. This replaces the couch setup and starts this pattern again. Previous QA log entries stay available.</p>
      <form id="patternSetup">
      ${["X","Y"].map(v=>`<label class="line">Stack ${v} on couch (cm)<input type="number" required min="-10" max="10" step=".1" value="0"></label>`).join("")}
      <label class="line">Exercise<select id="patternMode"><option value="baseline">Baseline</option><option value="fault">Hidden fault</option></select></label>
      <label class="line">Fault set<input type="number" required min="1" max="999999" step="1" value="${f.seed||1}" disabled></label>
      <p>Use the same set number to repeat a fault. Inspect the pattern before revealing the setting.</p>
      <button class="action">Place and align</button></form></section>`);let p=at("patternSetup"),[m,g,x]=p.querySelectorAll("input");at("patternMode").onchange=v=>{x.disabled=v.target.value==="baseline"},p.onsubmit=v=>{if(v.preventDefault(),!a("pendant")||f!==u())return;let _=new bo(f.id,x.disabled?0:x.valueAsNumber);_.prepare(t(),m.valueAsNumber,g.valueAsNumber)&&(l.set(f.id,_),at("dialog").close(),c(),r())}},at("markField").onclick=()=>{a("pendant")&&u()?.mark(t())&&n()};function d(f){!a("console")||!u()?.setView(t(),f)||(c(),r())}at("patternView").onchange=f=>d(+f.target.value),at("restoreView").onclick=()=>d(u().view),at("inspectPattern").onclick=()=>{let f=u();if(!f||!a("console"))return;let p=f.saved(s),m=f.inspect(s).full;i(f.spec.title+" \xB7 Composite",`<section class="study" id="patternSheet">
      <small>${f.label} \xB7 ${p.length} / ${f.spec.views.length} \xB7 Isocenter plane</small>
      <p>${Gr.find(([v])=>v===f.id)[2]}</p>
      <div id="composite"></div>
      ${f.id==="fence"?'<label class="line">Inspect leaf pair<input id="inspectPair" type="number" min="1" max="60" step="1" required value="'+f.pair+'"></label>':""}
      <p>${p.map(v=>v.v+f.spec.unit).join(" \xB7 ")}</p>
      <p>Geometric projection across the full plane. No film response or dose calculation.</p>
      ${m?`<label>What did you observe?<textarea id="patternNote" maxlength="400"></textarea></label>
        <div class="row"><button id="savePattern" class="action">Save to shift</button>
        ${f.seed?'<button id="revealPattern" class="border">Reveal setting</button>':""}</div>
        <output id="patternAnswer"></output>`:"<p>Collect all views to save this assignment.</p>"}
    </section>`);let g=()=>{at("composite").innerHTML=f.inspect(s).html};if(g(),at("inspectPair")&&(at("inspectPair").oninput=v=>{v.target.validity.valid&&(f.pair=v.target.valueAsNumber,g())}),!m)return;let x=at("patternNote");x.value=f.note??"",x.oninput=()=>{f.note=x.value},f.seed&&(at("revealPattern").onclick=()=>{at("patternAnswer").textContent=f.explanation()}),at("savePattern").onclick=()=>{e.save(f.id,[f.label,f.id==="fence"?"Pair "+f.pair:"",f.inspect(s).summary,x.value].filter(Boolean).join(" \xB7 ")),at("savePattern").textContent="Saved to shift"}};function h(f,p){let m=u();if(at("patternControls").hidden=!m,at("preparePattern").hidden=!m,at("markField").hidden=m?.id!=="coincidence",!m)return;at("preparePattern").disabled=!f.objects.slabs&&!f.carried.slabs,at("markField").disabled=!m.positioned(f)||!f.light||!!f.objects.slabs?.marked||m.issue(f).startsWith("Restore"),at("markField").textContent=f.objects.slabs?.marked?"Light field marked":"Mark light field";let g=at("patternView"),x=m.saved(s),v=m.spec.views.map(_=>'<option value="'+_+'">'+_+m.spec.unit+(x.some(y=>y.v===_)?" \xB7 saved":"")+"</option>").join("");g.innerHTML!==v&&(g.innerHTML=v),g.value=m.view,g.disabled=p||!m.positioned(f),at("restoreView").hidden=!m.issue(f).startsWith("Restore"),at("inspectPattern").disabled=p||!x.length,at("inspectPattern").textContent="Inspect composite \xB7 "+x.length+" / "+m.spec.views.length}return{current:u,sync:h,reset:()=>l.clear()}}var wn={x:1945,z:-1325,radius:152},xt=[{id:"office",x:1365,z:-1615,dx:-1,dz:0,name:"Physics office",action:"Work board",sign:"04  PHYSICS",color:1410174,accent:"#6ae7cf"},{id:"simulation",x:2235,z:-1905,dx:0,dz:-1,name:"Simulation room",action:"Align phantom",sign:"05  SIMULATION",color:3174054,accent:"#8dcfff"},{id:"planning",x:1655,z:-1905,dx:0,dz:-1,name:"Planning room",action:"Compare light fields",sign:"06  PLANNING",color:8413863,accent:"#c7b6f9"},{id:"dosimetry",x:2525,z:-1325,dx:1,dz:0,name:"Dosimetry lab",action:"Review measurements",sign:"07  DOSIMETRY",color:11099960,accent:"#ffc78e"}].map((i,e)=>({...i,index:e,number:"0"+(4+e)}));function It(i,e,t){return{x:i.x+e*i.dx-t*i.dz,z:i.z+e*i.dz+t*i.dx}}function fi(i,e,t){let n=e-i.x,r=t-i.z;return{u:n*i.dx+r*i.dz,v:r*i.dx-n*i.dz}}function di(i,e){for(let t of xt){let{u:n,v:r}=fi(t,i,e);if(n>=0&&n<=680&&Math.abs(r)<=580/2)return t}}var Re=Object.fromEntries(xt.map(i=>[i.id,i]));function xd(i,e,t){let n=t?.visit;if(n&&Math.hypot(i-n.x,e-n.z)<52)return"Staff";for(let r of xt){let{u:s,v:o}=fi(r,i,e);if(!(s<-32||Math.abs(o)>580/2))return s>650||Math.abs(o)>580/2-28||s<=28&&Math.abs(o)>84?"Wall":s<=28&&(t?.closed.has(r.id)||t?.sliding?.has(r.id))?"Workroom door closed":Xg(r,s,o,t)}return i<705||i>2495||e<-1875||i<1395&&e<-1295||i>977&&e>-775?"Wall":Math.hypot(i-wn.x,e-wn.z)<wn.radius+26?"Tree bench":i<1230&&e<-1210?"Lounge":i>1560&&i<2330&&e>-860?"Window seat":""}function Xg(i,e,t,n){let r=n?.position(i.id)??0;return n?.visit?.home!==i.id&&Math.hypot(e-Si(r),t-wi(r))<52?"Staff":Math.hypot(e-607,t-218)<58?"Planter":i.id==="simulation"&&(e>282&&e<550&&Math.abs(t)<60||e>405&&e<550&&Math.abs(t)<130)?"Scanner":i.id!=="simulation"&&e>460&&Math.abs(t+45)<49?"Desk chair":e>493&&Math.abs(t)<150?"Workstation":t<-202&&e>110&&e<346?"Bookcase":""}var Si=i=>372+90*i,wi=i=>-132-48*i,Wr={office:"simulation",simulation:"planning",planning:"dosimetry",dosimetry:"office"};function qg(i,e){let t=Re[i],n=Re[Wr[i]],r=It(t,-130,-70),s=It(n,-130,65);return[It(t,Si(e),wi(e)),It(t,222,-140),It(t,148,-80),It(t,0,-70),r,{x:t.dx===1?2250:r.x,z:-1615},{x:n.dx===1?2250:s.x,z:-1615},s,It(n,0,65),It(n,180,100),It(n,376,95)]}var Za=class{parked=null;closed=new Set;dim=new Set;drawers=new Set;cabinets=new Set;visit=null;queue=[];sliding=new Map;slide(e,t){let n=this.doorFraction(e);return this.toggleDoor(e,t)?(this.sliding.set(e,{fraction:n}),!0):!1}doorFraction(e){return this.sliding.get(e)?.fraction??(this.closed.has(e)?0:1)}advanceDoors(e){for(let[t,n]of this.sliding){let r=Math.max(0,e-(n.last??e));n.last=e,n.fraction+=(this.closed.has(t)?-1:1)*r/520,r&&(n.fraction<=0||n.fraction>=1)&&this.sliding.delete(t)}return!!this.sliding.size}toggleDoor(e,t){if(this.closed.delete(e))return!0;for(let n of[t,this.visit]){if(!n)continue;let{u:r,v:s}=fi(Re[e],n.x,n.z);if(Math.abs(r)<42&&Math.abs(s)<140)return!1}return this.closed.add(e),!0}send(e){if(!Wr[e])return;if(this.visit){this.queue.includes(e)||this.queue.push(e),this.visit.arrived&&this.recall();return}this.trip=null;let t=qg(e,this.position(e));this.visit={home:e,path:t,...t[0],index:1,heading:0,travel:0}}recall(){let e=this.visit;!e||e.returning||(e.returning=!0,e.arrived=!1,e.index=Math.min(e.index-1,e.path.length-2),e.last=null)}advanceVisit(e,t){let n=this.visit;if(!n||n.arrived)return!1;let r=n.last==null?0:Math.max(0,Math.min(100,t-n.last));n.last=t;let s=n.path[n.index],o=s.x-n.x,a=s.z-n.z,c=Math.hypot(o,a),l=Math.min(c,r*.115),u=n.x+o*(l/(c||1)),d=n.z+a*(l/(c||1));n.blocked="",Math.hypot(u-e.x,d-e.z)<55&&(n.blocked="Waiting for you to step aside");for(let{id:h}of xt){if(!this.closed.has(h)&&!this.sliding.has(h))continue;let f=fi(Re[h],u,d);Math.abs(f.u)<40&&Math.abs(f.v)<120&&(n.blocked="Waiting at "+Re[h].name)}if(n.blocked)return!1;if(c&&(n.heading=Math.atan2(o,a)),n.x=u,n.z=d,n.travel+=l,l<c)return!0;if(n.index+=n.returning?-1:1,n.index<0)return this.visit=null,this.queue.length&&this.send(this.queue.shift()),!!this.visit;if(n.index===n.path.length){n.arrived=!0;let h=Re[Wr[n.home]];n.heading=Math.atan2(-h.dx+.6*h.dz,-h.dz-.6*h.dx),this.queue.length&&this.recall()}return!n.arrived}routines=!1;elapsed=0;nextErrand=15e3;worker=0;advanceRoutine(e){if(!this.routines){this.lastTick=null;return}let t=e-(this.lastTick??e);this.lastTick=e,t>0&&t<500&&(this.elapsed+=t);let n=this.visit;n?.routine&&n.arrived&&(n.arrival??=this.elapsed,this.elapsed-n.arrival>=12e3&&this.recall()),!(this.elapsed<this.nextErrand||this.visit||this.trip)&&(this.send(xt[this.worker].id),this.visit.routine=!0,this.worker=(this.worker+1)%xt.length,this.nextErrand=this.elapsed+6e4)}positions=new Float32Array(xt.length);trip=null;reset(){this.sliding.clear(),this.routines=!1,this.elapsed=this.worker=0,this.lastTick=null,this.nextErrand=15e3,this.parked=null,this.closed.clear(),this.dim.clear(),this.drawers.clear(),this.cabinets.clear(),this.visit=null,this.queue.length=0,this.positions.fill(0),this.trip=null}position(e){return this.positions[Re[e].index]}start(e){if(!Re[e]||this.visit?.home===e)return;let t=this.position(e);this.trip={room:e,from:t,to:t<.5?1:0,phase:0}}advance(e,t,n){let r=this.trip;if(!r||r.room!==e)return!1;let s=r.last==null?0:Math.min(100,Math.max(0,n-r.last));r.last=n;let o=Math.min(1,r.phase+s/1850),a=Math.min(1,Math.max(0,(o-.2)/.6)),c=Math.fround(r.from+(r.to-r.from)*a),l=Re[e],{u,v:d}=fi(l,t.x,t.z),h=u-Si(c),f=d-wi(c);return h*h+f*f<3025?!1:(this.positions[l.index]=c,r.phase=o,o===1&&(this.trip=null),!!this.trip)}};var _o=[["office","08:00","Investigate a laser discrepancy","Hand off the two measurements on the Work board."],["simulation","09:30","Inspect the sphere","Find its widest section and save an observation."],["planning","11:00","Compare apertures","Change field B and log the shared area. Restore the water field before leaving."],["dosimetry","13:00","Check chamber response","Finish the water assignment with two charges and a reference pair."],["meter","14:30","Investigate a meter offset","Use the instrument bench in Dosimetry. Read the dark input and three bias settings."],["profile","15:30","Measure the field edges","Collect a 10 cm square profile at 5 cm depth. Review the field survey."]],tu=i=>({profile:"console",meter:"dosimetry"})[i]??i,Xr={control:["Mira","Radiation therapist","I saw a 5 mm gap between the ball and the room lasers.","What did you move?","I left the room lasers alone. Check the ball against the mechanical reference before changing anything.","Where do I record it?","Start the investigation in Physics. Record each reading at this console with the beam off."],office:["Jo","Supervising physicist","We have two possible explanations for the same gap. I need a before and after measurement.","What is fixed?","Use mechanical isocenter as the independent reference. BB to iso moves the ball with the couch.","What goes in the handoff?","Compare the signed XYZ residuals. Describe what changed when you recentered the ball."],simulation:["Lea","Simulation technologist","A sphere can look too small if you section it off center.","How do I find the middle?","Slide the section along Y without moving the phantom. Look for the largest circle, then check the slices on either side.","What moves the marker?","Phantom X and Z move the table across the crosshair. Phantom Y moves the sphere along the bore."],planning:["Eli","Dosimetrist","Try shaping one opening and watch where the two light fields overlap.","What is the gold outline?","It is the section through the geometric insert. Both counts only the area inside both apertures on this slice.","Why change slices?","An aperture can illuminate the middle and miss another section. Compare the same fields at different Y positions."],dosimetry:["Sam","Lab physicist","I need two different measurements from the water setup.","How do I compare charge?","Divide each charge by its MU first. Compare the result at 5 cm with the result at 2 cm.","How do I measure the edges?","Use Field survey at the console. Measure the center, then sample both sides near half the central signal. Review the interpolated positions."]};function vd(i,e){let t=Re[i];if(!Xr[i]||e.visit?.home===i)return null;let n=t?e.position(i):0,{x:r,z:s}=t?It(t,Si(n),wi(n)):{x:1104,z:139};return{name:Xr[i][0],point:new M(r,-15,s)}}var Ja=class{records=new Map;note="";get nextRound(){return _o.find(([e])=>!this.records.has(e))}get time(){return this.nextRound?.[1]??"17:00"}get minutes(){let[e,t]=this.time.split(":").map(Number);return e*60+t}save(e,t){let n=!this.records.has(e);this.records.set(e,t),n&&Wr[e]&&this.onHandoff?.(e)}reset(){this.records.clear(),this.note=""}report(){return["MPVL \xB7 Synthetic equipment observations",..._o.map(([e,t,n])=>t+"  "+n+`
`+(this.records.get(e)??"\u2014")),...Gr.filter(([e])=>this.records.has(e)).map(([e,t])=>t+`
`+this.records.get(e)),`Shift notes
`+this.note].join(`

`)}},lt=i=>document.getElementById(i);function yd(i,e,t,n,r,s){function o(c=!1){let l=i.nextRound?.[0],u=_o.filter(([f])=>i.records.has(f)).length,d=f=>f==="profile"?"Control":Re[tu(f)].name,h=r.visit;e(c?"Today\u2019s rounds":"Physics shift",`
      <section class="study" id="shiftSheet">
        <small>Equipment rounds \xB7 Lounge clock ${i.time}</small>
        ${c?`<p role="status">${u} of ${_o.length} saved \xB7 ${l?"Next up \xB7 "+d(l):"Ready for handoff"}</p>
        ${l&&!i.onHandoff?`<button class="action" id="beginRounds">${u?"Resume":"Start"} shift</button>
          <p>Stay at the board and enable staff visits. Walk to your first task or choose Visit below.</p>`:""}`:"<p>The clock shows the earliest unsaved round or 17:00 at handoff. Work in any order. Visit a room on foot or open the activity here. At a closed vault door, open it and choose Visit again. Assisted travel opens workroom doors.</p>"}
        <label><input type="checkbox" id="autoVisits" ${i.onHandoff?"checked":""}> Send staff to the next workroom after a first saved room observation</label>
        <label><input type="checkbox" id="staffRoutines" ${r.routines?"checked":""}> Independent staff rounds while exploring</label>
        <p>${r.routines?"Next departure \xB7 "+Xr[xt[r.worker].id][0]+" \xB7 "+Math.ceil(Math.max(0,r.nextErrand-r.elapsed)/1e3)+" s of active exploration, once the route is free.":"Optional visits run independently of saved observations."}</p>
        ${h?`<p>${Xr[h.home][0]} \xB7 ${h.blocked||(h.returning?"Returning to "+Re[h.home].name:(h.arrived?"Visiting ":"Walking to ")+Re[Wr[h.home]].name)}</p>
          ${h.returning?"":'<button class="border" id="recallStaff">Return to home room</button>'}`:""}
        ${_o.map(([f,p,m,g])=>`<article>
          <time>${p}</time><div><small>${d(f)} \xB7 ${i.records.has(f)?"Saved":f===l?"Next up":"Pending"}</small><br><b>${m}</b>
          <p>${g}</p><output data-entry="${f}"></output>
          <div class="row"><button class="border" data-visit="${f}">Visit ${f==="profile"?"03":Re[tu(f)].number}</button>
          <button class="border" data-open="${f}">${f==="profile"?"Profile guide":"Open activity"}</button></div></div>
        </article>`).join("")}
        <h3>Equipment QA \xB7 Optional</h3>
        <p>Prepare each setup at the vault pendant. Take individual readings at Control. Choose Hidden fault during pattern setup for troubleshooting.</p>
        ${Gr.map(([f,p,m])=>`<div class="extraRound"><b>${p}</b>
          <p>${m}</p><output data-entry="${f}"></output>
          <button class="border" data-open="${f}">${i.records.has(f)?"Repeat":"Select"} \xB7 ${p}</button></div>`).join("")}
        <label>Shift notes \xB7 This session<textarea id="shiftNotes" rows="3" maxlength="2000" placeholder="Equipment observations only"></textarea></label>
        <button class="action" id="saveShift">Download handoff \xB7 TXT</button>
        <p class="muted">The latest saved observation for each activity stays here until you reset or reload the lab. Times are illustrative.</p>
      </section>`),lt("beginRounds")&&(lt("beginRounds").onclick=()=>{i.onHandoff=f=>r.send(f),o(!0)}),lt("staffRoutines").onchange=f=>{r.routines=f.target.checked,r.lastTick=null,!r.routines&&r.visit?.routine&&r.recall(),o(c)},lt("autoVisits").onchange=f=>{i.onHandoff=f.target.checked?p=>r.send(p):null,i.onHandoff||(r.queue.length=0),c&&o(!0)},lt("recallStaff")&&(lt("recallStaff").onclick=()=>{r.recall(),lt("dialog").close()}),lt("shiftNotes").value=i.note,lt("shiftNotes").oninput=f=>{i.note=f.target.value};for(let f of lt("shiftSheet").querySelectorAll("output"))f.textContent=i.records.get(f.dataset.entry)??"";for(let f of lt("shiftSheet").querySelectorAll("[data-visit]"))f.onclick=()=>{lt("dialog").close(),n(tu(f.dataset.visit))};for(let f of lt("shiftSheet").querySelectorAll("[data-open]"))f.onclick=f.dataset.open==="profile"?s:t[f.dataset.open];lt("saveShift").onclick=()=>{let f=document.createElement("a");f.href=URL.createObjectURL(new Blob([i.report()],{type:"text/plain;charset=utf-8"})),f.download="mpvl-shift.txt",f.click(),setTimeout(()=>URL.revokeObjectURL(f.href),1e3)}}function a(c){let[l,u,d,h,f,p,m]=Xr[c],g=c==="control"?"office":c,[x,v]={office:["star","One slit alone cannot locate the common center. Look for the axis that misses the others."],simulation:["coincidence","Record the light edges before leaving the room. Compare each direction separately."],planning:["fence","Compare the gold gap across pairs. Does the same leaf stand out in every picket?"],dosimetry:["factors","Use the same chamber position for each square. The 10 cm reading supplies the denominator."],control:["coincidence","Inspect the marked outline and the projected edges together. You can repeat a fault with its set number."]}[c];e(l+" \xB7 "+u,`<section class="study staffChat">
      <small>Department \xB7 Staff conversation</small>
      <p>${d}</p>
      <details><summary>What equipment QA can I try?</summary><p>${v}</p>
        <button class="border" id="staffPattern">Select ${Gr.find(([_])=>_===x)[1]}</button></details>
      <output id="staffResult"></output>
      <details><summary>${h}</summary><p>${f}</p></details>
      <details><summary>${p}</summary><p>${m}</p></details>
      ${Re[c]&&!r.visit?'<button class="border" id="sendStaff">Walk to '+Re[Wr[c]].name+"</button>":""}
      ${Re[c]&&r.visit?.home!==c?'<button class="border" id="staffMove">'+(r.position(c)<.5?"Walk over to the equipment":"Step back from the equipment")+"</button>":""}
      ${c==="dosimetry"?'<button class="border" id="staffMeter">Investigate a meter offset</button>':""}
      <div class="row"><button class="action" id="staffTask">${Re[g].action}</button>
      <button class="border" id="staffShift">Shift log</button></div>
    </section>`),lt("staffResult").textContent=i.records.has(g)?"Your last entry \xB7 "+i.records.get(g):"",lt("sendStaff")&&(lt("sendStaff").onclick=()=>{r.send(c),lt("dialog").close()}),lt("staffMove")&&(lt("staffMove").onclick=()=>{r.start(c),lt("dialog").close()}),lt("staffMeter")&&(lt("staffMeter").onclick=t.meter),lt("staffPattern").onclick=t[x],lt("staffTask").onclick=t[g],lt("staffShift").onclick=()=>o()}return{open:()=>o(),board:()=>o(!0),talk:a}}function nu(){return`<div class="fieldSurvey">
    <label class="line">Square at iso (cm)<select data-survey="width">
      <option value="" disabled>Custom</option>
      ${Gi.map(i=>'<option value="'+i+'">'+i+" \xD7 "+i+"</option>").join("")}
    </select></label>
    <label class="line">Chamber X (cm)<input type="number" min="-12" max="12" step="0.1" data-survey="position" required></label>
    <p>Use 5 cm depth. Changing X moves the couch. Record each field at X = 0. Restore X = 0 and 10 \xD7 10 for depth scans.</p>
  </div>`}function bd(i,e){return`<section><details id="surveyPanel"><summary>Profiles &amp; output factors</summary>
    ${nu()}<p role="status" id="surveyHint"></p>
    ${e(i("surveySave","Record point"),i("surveyReview","Review"))}
  </details></section>`}function Ka(i,e,t,n){let r=i.querySelector("[data-survey=width]"),s=i.querySelector("[data-survey=position]"),o=Xe(e);r.value=Vc(e)??"",s.value=o?o.center.x.toFixed(1):"",r.disabled=t||!o,s.disabled=t||!o||!!e.rot;let a=i.querySelector("[data-act=surveySave]");if(!a)return;let c=Hr(e,o);i.querySelector("#surveyHint").textContent=c.error||"Synthetic signal \xB7 "+c.reading.toFixed(2)+" a.u.",a.disabled=t||!!c.error;let l=i.querySelector("[data-act=surveyReview]");l.disabled=!n,l.textContent="Review "+n}function _d(i,e,t){let n=uo(i),r=c=>30+(c+12)*10,s=c=>122-c*.4,o=["#ffca73","#5ae8d0","#9ac3ff","#edacff"],a=Gi.map((c,l)=>{let u=n.filter(f=>f.width===c).sort((f,p)=>f.x-p.x);if(!u.length)return"";let d=Na(u,c),h=d?.span==null?"":[d.left.mid,d.right.mid].map(f=>{let p=s(u.findLast(m=>m.x===0).reading/2);return'<path d="M'+r(f)+" "+p+'V122" stroke="currentColor" stroke-dasharray="2 2"/><circle cx="'+r(f)+'" cy="'+p+'" r="4" fill="none" stroke="currentColor"/>'}).join("");return`<g fill="${o[l]}" color="${o[l]}">${h}<text x="${30+64*l}" y="14">${c} cm</text>
      <polyline fill="none" stroke="${o[l]}" points="${u.map(f=>r(f.x)+","+s(f.reading)).join(" ")}"/>
      ${u.map(f=>'<circle cx="'+r(f.x)+'" cy="'+s(f.reading)+'" r="2.5"/>').join("")}</g>`}).join("");return`<p>5 cm depth \xB7 100 cm SSD. Each line joins recorded signals in a.u. for one square field. Output factor uses only central readings divided by the 10 \xD7 10 cm center.</p>
    <svg class="plot" viewBox="0 0 302 161" role="img" aria-label="Synthetic signal by chamber X and field size">
      ${[0,125,250].map(c=>'<path stroke="#384963" d="M30 '+s(c)+'h240"/><text x="26" text-anchor="end" y="'+(s(c)+3)+'">'+c+"</text>").join("")}
      ${[-12,-6,0,6,12].map(c=>'<text text-anchor="middle" x="'+r(c)+'" y="137">'+c+"</text>").join("")}
      <text text-anchor="middle" x="150" y="156">Chamber X (cm)</text>${a}
    </svg>
    ${$g(n)}
    ${t(e("surveyExport","Download CSV"),e("surveyClear","Clear survey"))}
    <table id="samples"><thead><tr><th>Side (cm)</th><th>X (cm)</th><th>a.u.</th><th>Factor</th></tr></thead><tbody>
    ${n.map(c=>"<tr><td>"+c.width+"</td><td>"+c.x.toFixed(1)+"</td><td>"+c.reading.toFixed(2)+"</td><td>"+(c.factor?.toFixed(4)??"\u2014")+"</td></tr>").join("")}
    </tbody></table>`}function $g(i){let e=n=>n==null?"\u2014":n.toFixed(2);return`<section class="gauge"><strong>Profile gauge \xB7 cm</strong>
    <table><thead><tr><th>Square</th><th>50% L / R</th><th>Width</th><th>80\u201320% L / R</th></tr></thead>
    <tbody>${Gi.filter(n=>i.some(r=>r.width===n)).map(n=>{let r=Na(i,n);return"<tr><td>"+n+"</td><td>"+e(r?.left.mid)+" / "+e(r?.right.mid)+"</td><td>"+e(r?.span)+"</td><td>"+e(r?.left.penumbra)+" / "+e(r?.right.penumbra)+"</td></tr>"}).join("")}</tbody></table>
    <p>Measure X = 0 first. Bracket 80%, 50% and 20% of the center signal on each side. Rings mark the paired 50% crossings on the plot. The gauge uses linear interpolation over gaps up to 0.5 cm and the latest reading at each X. A dash means more samples are needed.</p>
    <p>Try 10 \xD7 10 at X = 0 and \xB14.9, \xB15.2, \xB15.6 cm.</p>
    ${Oa(i)?'<button id="logProfile" class="border">Save 10 cm profile to shift</button>':""}
  </section>`}var Qa={vault:"LINAC vault",maze:"Vault maze",hall:"Staff corridor",atrium:"Staff atrium",storage:"Equipment storage",control:"Control room"},pn=260,Lt=-330,qi=405,St=pn+405,mr=1005,iu=Lt+65,ws=pn+1243,tt={rounds:new M(1190,44,-780),atrium:new M(1945,61,-1325),door:new M(St,10,Lt+212.5),shelf:new M(ws,-10,Lt-90),console:new M(pn+915,1,Lt+385)},Md={rounds:[1190,-960],atrium:[1350,-971],maze:[535,212.5],door:[553,tt.door.z],hall:[pn+510,Lt+122],shelf:[ws-91,tt.shelf.z],console:[pn+1025,Lt+250]};for(let i of xt){let{id:e,name:t}=i;Qa[e]=t;let n=It(i,440,-25),r=It(i,206,-25);tt[e]=new M(n.x,15,n.z),Md[e]=[r.x,r.z]}function qr(i,e){return i<qi?"vault":i<St?"maze":e<-745?di(i,e)?.id??"atrium":i<mr?"hall":e<iu?"storage":"control"}function ru(i,e){return Math.abs(i-St)<=39&&Math.abs(e-tt.door.z)<=62}function Sd({x:i,z:e}){if(i>qi&&i<St)return!0;let t=i<=qi,n=t?tt.door.z:212.5,r=t?212.5:tt.door.z,s=Math.abs(i-(t?qi:St))/(St-qi),o=r+s*(r-n);return Math.abs(e-o)<=85*(1+2*s)}function wd(i,e,t,n){return i<=qi+30?Math.abs(e-212.5)<=62?"":"Maze wall":i<St-39?e<-193||e>281?"Maze wall":"":i<=St+39?ru(i,e)?t?"":"Vault door closed":"Wall":e<-745?xd(i,e,n):e<-714&&i>mr-28?"Wall":Math.hypot(i-pn-844,e-Lt-469)<52?"Staff":i>pn+1270||e>Lt+603?"Wall":e>Lt+544&&i>mr?"Worktop":Math.hypot(i-pn-476,e-Lt-570)<56||Math.hypot(i-pn-1243,e-Lt-558)<56||Math.hypot(i-pn-1248,e-Lt+355)<56?"Planter":i>=mr-26&&i<=mr+26&&Math.abs(e-tt.shelf.z)>74&&Math.abs(e-tt.door.z)>74||i>mr&&Math.abs(e-iu)<26?"Wall":i>=mr&&e<iu&&(i>ws-56&&Math.abs(e-tt.shelf.z)<160||i<pn+1030&&e<Lt-323)?"Storage rack":i>=pn+816&&i<=pn+983&&e>Lt+251&&e<Lt+519?"Control desk":""}function As(i,e,t){return i==="door"?i:!t&&(i==="pendant"||i==="maze")!==e<St?"door":i}function el(i,e,t){let[n,r]=i==="door"&&t>=St?[St+117,tt.door.z]:Md[i],s=i==="hall"?new M(mr,18,Lt+41):i==="maze"?tt.door:tt[i];return{x:n,z:r,yaw:Math.atan2(s.x-n,r-s.z),pitch:Math.atan2(s.y-e,Math.hypot(s.x-n,s.z-r))}}function Ad(i,e,t,n){return i==="shelf"?t?["Returned","BB back in storage. Review your measurements in the QA log.","shelf"]:["1 of 5","Collect the ball-bearing (BB) phantom from bay BB 01.","shelf"]:i==="carried"?e?["5 of 5","Return the BB phantom to its marked shelf.","shelf"]:["2 of 5","Carrying BB. Use the couch pendant to place it at isocenter.","pendant"]:e?["4 of 5","Collect the BB at the pendant or repeat the measurement.","pendant"]:n?["3 of 5","Record the laser offset at the control console.","console"]:["3 of 5","Turn on the room lasers at the pendant.","pendant"]}var gn=i=>Xn(i,"bb");function tl(i,e){return e==="place"&&gn(i)==="carried"&&(i.objects={}),e==="collect"&&gn(i)==="couch"?(xo(i,"bb"),i.carried.bb=!0,!0):Ms(i,"bb",e)}function Td(i){if(!i.laser||!i.objects.bb)return null;let{residual:e,distance:t,ball:n}=Wn(i);return{title:"Room laser check",setup:"BB XYZ (mm) "+n.map(r=>r.toFixed(1)).join(" / "),metrics:{"\u0394X (mm)":e[0],"\u0394Y (mm)":e[1],"\u0394Z (mm)":e[2],"Distance (mm)":t}}}function Cd(i,e){for(let t of[0,.65,-.65,1.3,-1.3,Math.PI]){let n=i.yaw+t,r=Math.sin(n),s=Math.cos(n),o=!0;for(let a of[28,55,86,116,144]){let c=i.x+r*a,l=i.z-s*a;if(e(c,l)||e(c+s*19,l+r*19)||e(c-s*19,l-r*19)){o=!1;break}}if(o)return{x:i.x+116*r,z:i.z-116*s,yaw:n}}return null}function Ed(i,{group:e,box:t,cyl:n,mesh:r,batchMarks:s,phantom:o}){let a=e(i),c=e(a);a.name="kit-cart";let l=12045781,u=1848391,d=1677198,h=15791860,f=16760937;for(let m of[-1,1]){for(let g of[-1,1]){let x=m*30,v=g*25;n(c,u,x,6,v,6,5,"x"),n(c,l,x,6,v,3,6,"x"),n(c,l,x,46,v,1.8,74)}n(c,l,m*30,95,25,1.7,28),t(c,d,m*32,81,0,2,6,57)}for(let m of[17,52,78])t(c,u,0,m,0,66,4,58,1),t(c,l,0,m+2,0,60,1,53),t(c,d,0,m,29,57,2,1);n(c,u,0,109,25,2.4,63,"x"),n(c,d,0,109,25,2.6,46,"x"),s(c,0);let p={};for(let m of Object.keys(Pt)){let g=p[m]=e(a);if(g.name="cart-"+m,m==="bb")o(g),g.position.set(21,81,-14);else if(m==="cable"){for(let x=0;x<3;x++)r(g,"torus",[8,.85,6,24],u,-16,82+x*1.6,9).rotation.x=Math.PI/2;t(g,f,-7,82,14,3,3,6)}else if(m==="ruler"){t(g,f,9,81,20,34,1,3);for(let x=0;x<16;x++)t(g,u,-6+2*x,81.6,20,.3,.3,1.7)}else{let[x,v,_,y,b,S,T]={water:[0,20,0,54,29,48,4489635],slabs:[0,55,0,37,20,37,h],chamber:[-11,81,-15,33,8,10,u],detector:[-11,81,-4,33,7,9,d],thermometer:[13,81,4,27,6,6,3700646],barometer:[13,81,12,27,6,7,u]}[m];t(g,T,x,v+b/2,_,y,b,S,1),t(g,l,x,v+b*.72,_,y+.5,1,S+.5),t(g,f,x-y*.33,v+b+.2,_,4,.5,S*.7),t(g,h,x+2,v+b+.2,_,y*.36,.5,S*.5),v<80&&(t(g,u,x,v+b*.52,_+S/2,17,5,2),t(g,l,x,v+b*.52,_+S/2+2,11,2,2))}s(g,0)}return(m,g)=>{if(a.visible=!!m,!!m){a.position.set(m.x,ge,m.z),a.rotation.y=-m.yaw;for(let x in p)p[x].visible=!!g.carried[x];a.updateMatrixWorld(!0)}}}var nl={storage:{x:1340,z:-605,yaw:0,label:"02 \xB7 Storage"},vault:{x:-315,z:68,yaw:Math.PI/2,label:"01 \xB7 Vault"}};function Rd(i,e){let t=nl[i];return t&&Math.hypot(t.x-e.x,t.z-e.z)>80?t:null}var Pd={A:{gain:1,reverse:.99,low:.975},B:{gain:.4,reverse:1.015,low:.94}},Ts=[["dark","Input off"],["positive","+200 V"],["negative","\u2212200 V"],["low","+100 V"]];function jg(i,e){return(i+273.15)/293.15*(101.325/e)}var il=class{readings={};constructor(e,t,n,r,s){if(!(e?.charge>0&&Number.isFinite(e.charge)&&Number.isInteger(e.mu)&&e.mu>0&&Number.isFinite(e.depth)&&Object.hasOwn(Pd,t)&&n>=Bt.temperature.min&&n<=Bt.temperature.max&&r>=Bt.pressure.min&&r<=Bt.pressure.max&&Number.isFinite(n)&&Number.isFinite(r)&&typeof s=="boolean"))throw new RangeError("Invalid bench setup");this.source={...e},this.model=t,this.temperature=n,this.pressure=r,this.k=jg(n,r),this.zero=s?.03:0}record(e){let{gain:t,reverse:n,low:r}=Pd[this.model],s={dark:0,positive:1,negative:-n,low:r};if(!Object.hasOwn(s,e))throw new RangeError("Unknown input");return this.readings[e]=this.zero+this.source.charge*t*s[e]/this.k}net(e){let t=this.readings[e],n=this.readings.dark;return t==null||n==null?null:(t-n)*this.k}get result(){let e=this.net("positive"),t=this.net("negative"),n=this.net("low");return e==null||t==null||n==null?null:{response:e/this.source.mu,reverse:100*(Math.abs(t)/e-1),loss:100*(1-n/e)}}csv(){let{depth:e,mu:t,charge:n}=this.source,r=["source_depth_cm,source_mu,source_nC,chamber,temperature_C,pressure_kPa,kTP,input,bias_V,raw_nC,dark_subtracted_air_corrected_nC"];for(let[s]of Ts)this.readings[s]!=null&&r.push([e,t,n,this.model,this.temperature,this.pressure,this.k,s,{dark:"",positive:200,negative:-200,low:100}[s],this.readings[s],this.net(s)??""].join(","));return r.join(`\r
`)+`\r
`}};var vt=i=>document.getElementById(i),$i=(i,e=4)=>i==null?"\u2014":i.toFixed(e),su=i=>i.depth+" cm \xB7 "+i.mu+" MU \xB7 "+$i(i.charge,3)+" nC";function Id(i){return"Chamber "+i.model+" \xB7 "+i.temperature+" \xB0C \xB7 "+i.pressure+" kPa \xB7 kTP "+$i(i.k,5)}function Ld(i){let{response:e,reverse:t,loss:n}=i.result;return"Positive response "+$i(e,5)+" nC/MU \xB7 Reversed magnitude change "+$i(t,2)+"% \xB7 Lower bias loss "+$i(n,2)+"%"}function Dd({modal:i,water:e,shift:t,state:n,review:r}){let s=null;function o(){let a=e.logs.exposures,c=n().objects.water,l=c?.temperature!=null&&c.pressure!=null,u=t.records.get("meter"),d=(f,p)=>`<label>${p}
      <input type="number" required id="bench-${f}" min="${Bt[f].min}" max="${Bt[f].max}"
        step="any" value="${l?c[f]:Bt[f].start}"></label>`;if(i("Dosimetry \xB7 Instrument bench",`
      <section class="study" id="meterBench">
        <small>Sam \xB7 Replay a saved charge</small>
        <p>Investigate the meter zero, polarity and bias. This offline comparison uses a copy of one reading. It never starts a beam or changes the water log.</p>
        ${a.length?`<details id="benchSetup" ${s?"":"open"}>
          <summary>${s?"Set up another run":"Choose a water reading"}</summary>
          <form id="loadMeter">
            <label>Source<select id="benchSource">${a.map((f,p)=>`<option value="${p}">#${p+1} \xB7 ${su(f)}</option>`).reverse().join("")}</select></label>
            <label>Vented chamber<select id="benchModel"><option>A</option><option>B</option></select></label>
            <label>Electronics<select id="benchFault"><option value="offset">Offset example</option><option value="clean">Clean input</option></select></label>
            <p class="muted">Replay conditions \xB7 ${l?"Copied from the current tank instruments":"Editable example values"}</p>
            <div class="row">${d("temperature","\xB0C")}${d("pressure","kPa")}</div>
            <button type="submit" class="action" id="loadBench">${s?"Replace bench readings":"Load bench"}</button>
          </form></details>`:"<p>For a new run, save an Electrometer reading at the Department console or choose Expose &amp; log in Laboratory \u2192 Water scan.</p>"}
        ${s?`<div class="observations">
          <strong>${su(s.source)}</strong><p>${Id(s)}</p>
          <output id="meterScreen" aria-live="polite">Select an input and read</output>
          <div class="row"><select id="benchInput" aria-label="Bench input">${Ts.map(([f,p])=>`<option value="${f}">${p}</option>`).join("")}</select>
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
      </section>`),vt("backWater").onclick=r,u&&(vt("previousMeter").textContent=u),s&&a.length){vt("benchModel").value=s.model,vt("benchFault").value=s.zero?"offset":"clean";let f=a.findLastIndex(p=>p.depth===s.source.depth&&p.mu===s.source.mu&&p.charge===s.source.charge);f>=0&&(vt("benchSource").value=f)}if(a.length&&(vt("loadMeter").onsubmit=f=>{f.preventDefault(),s=new il(a[+vt("benchSource").value],vt("benchModel").value,vt("bench-temperature").valueAsNumber,vt("bench-pressure").valueAsNumber,vt("benchFault").value==="offset"),o(),vt("benchInput").focus()}),!s)return;function h(){vt("benchRows").innerHTML=Ts.map(([p,m])=>`<tr><td>${m}</td>
        <td>${$i(s.readings[p])}</td><td>${$i(s.net(p))}</td></tr>`).join("");let f=Ts.filter(([p])=>s.readings[p]==null);vt("benchResult").textContent=s.result?Ld(s):"Still needed \xB7 "+f.map(([,p])=>p).join(" \xB7 "),vt("logBench").disabled=!s.result,vt("benchCSV").disabled=f.length===Ts.length,f.length&&(vt("benchInput").value=f[0][0])}vt("benchRead").onclick=()=>{let f=vt("benchInput");vt("meterScreen").textContent=f.selectedOptions[0].text+" \xB7 "+$i(s.record(f.value))+" nC",h()},vt("benchCSV").onclick=()=>e.exportBench(s.csv()),vt("logBench").onclick=()=>{t.save("meter",[su(s.source),Id(s),"Input off "+$i(s.readings.dark)+" nC",Ld(s)].join(`
`)),u&&(vt("previousMeter").textContent=t.records.get("meter")),vt("logBench").textContent="Saved to shift"},h()}return{open:o,reset(){s=null}}}var Cs=[0,90,180,270];function Ud(i,e){return!Array.isArray(e)||e.length!==3||e.some(t=>!Number.isFinite(t)||Math.abs(t)>5)||gn(i)==="shelf"||gn(i)==="carried"&&!tl(i,"place")?!1:(i.objects={bb:{x:0,y:0,h:0,r:0,cardinal:!0}},Object.assign(i,{active:"bb",rot:0,c:0,g:0,x1:-1,x2:1,y1:-1,y2:1,kv:!1,mv:!0,beam:!1,light:!1,cut:!1}),i.leaves=i.leaves.map(()=>[-20,20]),dn(i,"bb"),i.x+=e[0]/10,i.y+=e[1]/10,i.z+=e[2]/10,!0)}function kd(i){return!(!i.objects.bb?.cardinal||Object.keys(i.objects).length!==1||!i.mv||i.kv||i.rot||i.c||i.x1!==-1||i.x2!==1||i.y1!==-1||i.y2!==1||i.leaves.some(([e,t])=>e!==-20||t!==20)||Wn(i).ball.some(e=>Math.abs(e)>5.000001))}function ou(i){return kd(i)?Cs.includes(i.g)?"":"Select a cardinal gantry angle.":"Prepare the four-view setup at the pendant."}var Fd=i=>Wn(i).ball.map(e=>e.toFixed(4)).join(" / "),$r=i=>(Math.abs(i)<.005?0:i).toFixed(2),rl=class{points=new Map;reset(){this.points.clear()}current(e,t){if(!e.objects.bb?.cardinal)return[];let n=Fd(e);return Cs.map(r=>this.points.get(r)).filter(r=>r?.key===n&&t.includes(r.record))}acquire(e,t){if(ou(e))return;let n=Fd(e),r=e.g,{u:s,v:o,distance:a}=za(e),c=t({title:"Winston\u2013Lutz \xB7 Single view",setup:"Gantry "+r+"\xB0 \xB7 BB XYZ (mm) "+n,metrics:{"Ball U (mm)":s,"Ball V (mm)":o,"Miss (mm)":a}});if(c)return[...this.points.values()].some(l=>l.key!==n)&&this.reset(),this.points.set(r,{key:n,g:r,u:s,v:o,distance:a,record:c}),r+"\xB0 \xB7 U "+$r(s)+" \xB7 V "+$r(o)+" \xB7 Miss "+$r(a)+" mm"}next(e,t){let n=gn(e);if(n==="shelf")return["Storage","Take the BB phantom from bay 01.","shelf"];if(n==="carried"||!kd(e))return["Setup","Prepare Winston\u2013Lutz at the pendant. Choose a ball offset.","pendant"];let r=this.current(e,t),s=Cs.find(o=>!r.some(a=>a.g===o));return s==null?["4 of 4","Compare the four projections in Control or review the QA log.","console"]:[r.length+" of 4","At Control, select "+s+"\xB0 and request a separate sample for each view.","console"]}table(e,t){let n=this.current(e,t);if(!n.length)return"No projections saved for this setup.";let r=Math.max(...n.map(s=>s.distance));return`<table><thead><tr><th>Gantry</th><th>U</th><th>V</th><th>Miss</th></tr></thead>
      <tbody>${n.map(s=>`<tr><td>${s.g}\xB0</td><td>${$r(s.u)}</td><td>${$r(s.v)}</td><td>${$r(s.distance)}</td></tr>`).join("")}</tbody></table>
      ${n.length===4?"Maximum of four \xB7 "+$r(r)+" mm":n.length+" / 4 views \xB7 mm"}`}};function Bd(i,e){i("Winston\u2013Lutz \xB7 Prepare BB",`<section class="study">
    <small>Four geometric projections</small>
    <p>Replace the couch setup with the BB, set a 2 \xD7 2 cm field, retract leaves, deploy the MV panel and reset angles. Keep existing QA records. Start a fresh series.</p>
    <form id="ballSetup">
    ${["X","Y","Z"].map((n,r)=>`<label class="line">Ball ${n} (mm)<input type="number" value="${[3,1,-2][r]}" min="-5" max="5" step="1" required></label>`).join("")}
    <button class="action">Prepare four views</button></form>
    <p>Use zero offsets for a centered example. Each reading requires a new simulated exposure in Control. No image acquisition or dose calculation.</p>
  </section>`);let t=document.getElementById("ballSetup");t.onsubmit=n=>{n.preventDefault(),e([...t.querySelectorAll("input")].map(r=>r.valueAsNumber))}}function lu(i){return xt.find(e=>{let{u:t,v:n}=fi(e,i.x,i.z);return t<=0&&t>=-185&&Math.abs(n)<125})}function Od(i,e){let t=Re[i],[n,r,s,o,a,c]={cabinet:[218,-25,22,225,-221,-20],drawer:[383,120,13,520,87,-65],door:[235,0,28,0,0,-8],light:[55,12,20,565,0,58]}[e],l=It(t,n,r),u=It(t,o,a);return{...l,y:s,yaw:Math.atan2(u.x-l.x,l.z-u.z),pitch:Math.atan2(c-s,Math.hypot(o-n,a-r)),fov:70,department:!0}}var sl=1783369,Nd=11716045,ol=15068399,Yg=14661255;function zd(i,e,{box:t,group:n,batchMarks:r},s){let o=n(i);o.name=s.id+"-door";let a=[];for(let g of[-1,1]){let x=n(o);a.push(x);let v=g*55;t(x,Yg,0,-13,v,8,232,110);for(let _ of[-5,5])t(x,sl,_,36,v,3,82,75),t(x,9155780,_*1.45,36,v,3,74,68),t(x,s.color,_,-76,v,3,12,110),t(x,sl,_*1.55,-22,g*14,5,48,4);r(x,0)}let c=n(e);c.name=s.id+"-cabinet";for(let g of[-1,1])t(c,ol,225+g*43,-32,-219,86,189,4),t(c,sl,225+g*8,-19,-215,3,30,5),t(c,s.color,225+g*43,36,-216,63,7,2);r(c,0);let l=n(e);if(l.name=s.id+"-drawer",s.id!=="simulation"){t(l,ol,536,-68,89,4,22,66),t(l,Nd,533,-62,89,3,3,22),t(l,sl,552,-77,89,31,2,62);for(let g of[-1,1])t(l,Nd,552,-70,89+30*g,30,13,2);for(let g=0;g<3;g++)t(l,ol,552,-74+g*2,87+g*2,22,1.8,39),t(l,s.color,552,-73+g*2,69+g*2,21,1,4);r(l,0)}let u=t(i,ol,8,0,143,7,20,14),d=t(u,s.color,5,0,0,5,10,6),h=[];e.traverse(g=>{g.isMesh&&g.userData.tag!=="lit"&&h.push([g.userData,g.userData.c])});let f=!1,p=!1,m;return g=>{let x=g?.doorFraction(s.id)??1;if(x!==m){m=x;let y=116*x*x*(3-2*x);a.forEach((b,S)=>{b.position.set(-13,0,S?y:-y),b.updateMatrixWorld(!0)})}c.visible=!g?.cabinets.has(s.id);let v=!!g?.drawers.has(s.id);p!==v&&(p=v,l.position.x=p?-29:0,l.updateMatrixWorld(!0));let _=!!g?.dim.has(s.id);if(f!==_){f=_,d.rotation.z=f?-.38:.38,d.updateMatrixWorld(!0);for(let[y,b]of h){let S=y.tag==="fixture"?.22:.57;y.c=f?Math.floor((b>>16)*S)<<16|Math.floor((b>>8&255)*S)<<8|Math.floor((b&255)*S):b}}}}var au=i=>document.getElementById(i);function Vd(i,e,t,n,r){let s=Re[i];n(s.name,`<section class="study" id="roomPanel" data-room="${i}" data-view="light">
    <small>Workroom controls</small>
    <button class="border" data-fitting="light"></button>
    <button class="border" data-fitting="door"></button>
    <button class="border" data-fitting="cabinet"></button>
    ${i==="simulation"?"":'<button class="border" data-fitting="drawer"></button>'}
    <p role="status" id="roomMessage"></p>
    <p class="muted">Choose a control to inspect the change. Closing this panel restores your walking view. Map travel opens workroom doors.</p>
  </section>`);let o=au("roomPanel"),a={light:[e.dim,"Dim lights","Brighten lights"],door:[e.closed,"Close door","Open door"],cabinet:[e.cabinets,"Open cabinet","Close cabinet"],drawer:[e.drawers,"Open drawer","Close drawer"]};function c(){for(let l of o.querySelectorAll("button")){let[u,d,h]=a[l.dataset.fitting];l.textContent=u.has(i)?h:d}r()}o.onclick=l=>{let u=l.target.dataset.fitting;if(!u)return;let[d]=a[u];o.dataset.view=u,au("roomMessage").textContent="",u==="door"?e.slide(i,t)||(au("roomMessage").textContent="Clear the doorway first."):d.delete(i)||d.add(i),c()},c()}var Zg=[...go,"thermometer","barometer","detector"],Mo=class{active=!1;points={};start(){this.active=!0,this.points={}}get ready(){return!!(this.points.peak&&this.points.deep&&this.points.pair)}get pdd(){let{peak:e,deep:t}=this.points;return e&&t?hr([e,t])[1].pdd:null}setupHint(e){if(e.g%360||Nc(e))return["Field","Choose Restore water field in Planning to set the open 10 \xD7 10 cm field at 0\xB0.","planning"];let t=Zg.filter(s=>Xn(e,s)==="shelf");if(t.length)return["Storage","Take "+t.map(s=>Pt[s].label).join(", ")+".","shelf"];let n=qa(e);if(n)return n;let r=e.objects.water;if(!r.detector?.connected)return["Reference","Attach the reference detector and plug it in.","pendant"];if(r.temperature==null||r.pressure==null)return["Conditions","Read the thermometer and barometer at the couch.","pendant"]}next(e){return this.ready?["Compare","Review the charge ratio and reference pair in Dosimetry.","dosimetry"]:this.setupHint(e)||["Water QA",this.points.peak?this.points.deep?"Reference pair \xB7 record at 5 cm. Try +5% output change.":"Electrometer \xB7 record a point at 5 cm.":"Electrometer \xB7 record a point at 2 cm.","console"]}observe(e,t,n){if(!this.active||this.ready||!n||!Mt(e)||this.setupHint(e))return;let{temperature:r,pressure:s}=e.objects.water;t==="pair"&&n.depth===5&&Number.isFinite(n.corrected)&&(this.points.pair={...n,temperature:r,pressure:s}),t==="charge"&&[2,5].includes(n.depth)&&n.mu>0&&(this.points[n.depth===2?"peak":"deep"]={...n,temperature:r,pressure:s})}},Ti=i=>document.getElementById(i),qn=(i,e=1)=>i==null?"\u2014":i.toFixed(e);function cu(i){return"Moving "+qn(i.raw)+" \xB7 Fixed "+qn(i.reference)+" \xB7 Corrected "+qn(i.corrected)+" a.u."}function Jg(i,e){let t=i.getContext("2d");t.scale(2,2);let n=o=>40+o*13,r=o=>142-o*600;t.fillStyle="#091725",t.fillRect(0,0,450,172),t.font="11px Inter, sans-serif",t.fillStyle="#a9bccb",t.strokeStyle="#2e4556";for(let o=0;o<=6;o++){let a=n(o*5);t.fillText(o*5,a-4,158),t.beginPath(),t.moveTo(a,16),t.lineTo(a,142),t.stroke()}for(let o=0;o<=4;o++){let a=r(.05*o);t.fillText((.05*o).toFixed(2),6,a+3),t.beginPath(),t.moveTo(40,a),t.lineTo(430,a),t.stroke()}let s=[...e].sort((o,a)=>o.depth-a.depth);t.strokeStyle="#5addce",t.lineWidth=2,t.beginPath();for(let o of s)t.lineTo(n(o.depth),r(o.reading));t.stroke(),t.fillStyle="#fdc77c";for(let o of s)t.beginPath(),t.arc(n(o.depth),r(o.reading),3,0,Math.PI*2),t.fill()}function Hd(i,e,t,n,r,s,o){let{peak:a,deep:c,pair:l}=i.points,{exposures:u,pairs:d}=n.logs,h=hr(u),f=(p,m)=>'<div class="line">'+p+"<output>"+(m?qn(m.charge,3)+" nC / "+m.mu+" MU":"Pending")+"</output></div>"+(m?"<small>"+qn(m.temperature)+" \xB0C \xB7 "+qn(m.pressure)+" kPa</small>":"");e("Dosimetry \xB7 Water measurements",`
    <section class="study">
      <small>Manual assignment \xB7 Compare two depths</small>
      <details><summary>Ask Sam \xB7 Lab physicist</summary>
        <p>Assemble the tank and chamber. Connect both detectors. Record temperature and pressure, take charge readings at 2 and 5 cm, then take a reference pair at 5 cm. Use the same open 10 \xD7 10 cm field. Why divide each charge by its MU before comparing depths?</p>
      </details>
      ${i.active||i.ready?`<div class="observations">
        ${f("2 cm",a)}${f("5 cm",c)}
        <p>${l?cu(l):"Reference pair at 5 cm pending"}</p>
        <strong>5 cm relative to 2 cm \xB7 ${qn(i.pdd)}${i.pdd===null?"":"%"}</strong>
      </div>`:""}
      ${i.active?'<p id="waterNext">'+i.next(t)[1]+"</p>":"<p>Start with a manual kit or continue an existing setup. Only new Department samples with both instruments read and both detectors connected count toward this assignment.</p>"}
      <div class="row">${i.active&&!i.ready?'<button class="border" id="endWater">End assignment</button>':""}
        <button class="action" id="waterJob">${i.active?i.ready?"Finish review":"Resume in Department":i.ready?"Repeat in Department":"Start in Department"}</button>
      </div>
      <small>Shared session \xB7 Both modes</small>
      <button class="border" id="openMeterBench">Instrument bench \xB7 Bias and polarity</button>
      ${h.length?'<p>Chamber response (nC/MU) by depth (cm)</p><canvas id="responsePlot" width="900" height="344" aria-label="Charge per MU against water depth"></canvas>':"<p>No charge samples yet.</p>"}
      ${d.length?"<p>Last saved pair \xB7 "+qn(d.at(-1).depth)+" cm<br>"+cu(d.at(-1))+"</p>":""}
      <div class="row">
        <button class="border" id="labCharge" ${h.length?"":"disabled"}>Charge CSV \xB7 ${h.length}</button>
        <button class="border" id="labPairs" ${d.length?"":"disabled"}>Pair log \xB7 ${d.length}</button>
      </div>
      <p class="muted">PDD = 100 \xD7 (Q\u2085 / MU\u2085) \xF7 (Q\u2082 / MU\u2082). The ideal model leaves response unchanged by temperature and pressure. Repeat with different conditions to compare. Assignment snapshots stay separate from the editable logs.</p>
    </section>`),h.length&&Jg(Ti("responsePlot"),h),Ti("openMeterBench").onclick=s,Ti("labCharge").onclick=()=>n.exportCharge(),Ti("labPairs").onclick=()=>n.review("pair"),Ti("endWater")&&(Ti("endWater").onclick=()=>{i.active=!1,i.points={},Ti("dialog").close()}),Ti("waterJob").onclick=()=>{if(i.active&&i.ready){let p=m=>m.depth+" cm \xB7 "+qn(m.charge,3)+" nC / "+m.mu+" MU \xB7 "+qn(m.temperature)+" \xB0C \xB7 "+qn(m.pressure)+" kPa";r.save("dosimetry",[p(a),p(c),"5 / 2 cm \xB7 "+qn(i.pdd)+"% \xB7 "+cu(l)].join(`
`)),i.active=!1,Ti("dialog").close();return}i.active||i.start(),Ti("dialog").close(),o()}}var al=()=>({x:3,z:0,rx:4,ry:4,rz:4,y:0,angle:0});function uu({x:i,z:e,rx:t,ry:n,rz:r,y:s,angle:o}){let a=Math.sqrt(Math.max(0,1-(s/n)**2)),c=Math.cos(o*ae),l=Math.sin(o*ae),u=t*a,d=r*a;return{x:i,z:e,w:u,h:d,angle:o,area:Math.PI*u*d,inside(h,f){let p=h-i,m=f-e;return a>0&&((p*c+m*l)/u)**2+((m*c-p*l)/d)**2<=1}}}function Gd(i,e,t,n){let r=i.getContext("2d");r.setTransform(2,0,0,2,300,194),r.fillStyle="#0b1723",r.fillRect(-150,-97,300,194);let s=Math.cos(n*ae),o=Math.sin(n*ae),a=1,c=[];function l(p,m,g=!1){let x=p.map(({x:v,y:_,z:y})=>[4*(v*s+y*o),-3.4*_+2*(y*s-v*o)]);for(let[v,_]of x)a=Math.max(a,Math.abs(v)/140,Math.abs(_)/90);c.push({coordinates:x,color:m,closed:g})}function u({coordinates:p,color:m,closed:g}){r.strokeStyle=m,r.beginPath();for(let[x,v]of p)r.lineTo(x/a,v/a);g&&r.closePath(),r.stroke()}let d=p=>[[-15,-15],[15,-15],[15,15],[-15,15]].map(([m,g])=>new M(m,g,-p));function h(p,m,g){l(p,g,!0),l(m,g,!0);for(let x=0;x<4;x++)l([p[x],m[x]],g)}h(d(-15),d(15),"#415468"),l(d(t.y),"#e9f3ff",!0),e.forEach((p,m)=>{let g=Xt(p),x=v=>[[p.x1,p.y1],[p.x2,p.y1],[p.x2,p.y2],[p.x1,p.y2]].map(([_,y])=>{let b=(it-v)/it;return new M(_*b,v,-y*b).applyMatrix4(g)});h(x(11),x(-11),m?"#78afff":"#41d7bb")});function f(p,m){let g=uu({...t,y:p});if(!g.w)return;let x=Math.cos(t.angle*ae),v=Math.sin(t.angle*ae),_=Array.from({length:48},(y,b)=>{let S=Math.PI*b/24,T=g.w*Math.cos(S),E=g.h*Math.sin(S);return new M(t.x+T*x-E*v,t.z+T*v+E*x,-p)});l(_,m,!0)}for(let p of[-.9,-.6,0,.6,.9])f(t.ry*p,"#d6ac5980");f(t.y,"#ffd77d"),c.forEach(u)}function So({g:i,c:e,x1:t,x2:n,y1:r,y2:s,leaves:o}){return{g:i,c:e,x1:t,x2:n,y1:r,y2:s,leaves:o.map(a=>a.slice())}}function fu(){let i=So(fr()),e={...So(i),g:90,x1:-3,x2:3};return{slots:[i,e],selected:0,insert:al(),leaf:31,azimuth:30}}function Kg(i){let e=Xt(i).invert().elements;return(t,n,r=0)=>{let s=it-(e[1]*t+e[5]*n-e[9]*r);if(s<=0)return!1;let o=(e[0]*t+e[4]*n-e[8]*r)*it/s,a=-(e[2]*t+e[6]*n-e[10]*r)*it/s;if(o<i.x1||o>=i.x2||a<i.y1||a>=i.y2)return!1;let c=Math.floor(a<-10?a+20:a<10?30+2*a:a+40),l=i.leaves[c];return!!l&&o>=l[0]&&o<l[1]}}function Qg(i,e=al()){let t=uu(e),[n,r]=i.map(Kg),s=new Uint8Array(300*300),o=[0,0,0,0];for(let d=0;d<300;d++){let h=(149.5-d)/10;for(let f=0;f<300;f++){let p=(f-149.5)/10,m=+n(p,h,e.y)+2*r(p,h,e.y);s[d*300+f]=m,t.inside(p,h)&&o[m]++}}let a=o.reduce((d,h)=>d+h,0);if(!a)return{grid:s,section:t,a:null,b:null,both:null};let[c,l,u]=o.slice(1).map(d=>100*d/a);return{grid:s,section:t,a:c+u,b:l+u,both:u}}var ex=[[21,37,53],[26,135,130],[61,109,183],[165,220,222]];function tx(i,e){let t=i.getContext("2d"),n=t.createImageData(300,300);for(let l=0;l<e.grid.length;l++){let u=ex[e.grid[l]];for(let d=0;d<3;d++)n.data[l*4+d]=u[d];n.data[l*4+3]=255}t.putImageData(n,0,0),t.fillStyle="#ffffff45";for(let l=0;l<300;l+=50)t.fillRect(l,0,1,300),t.fillRect(0,l,300,1);t.beginPath();let{x:r,z:s,w:o,h:a,angle:c}=e.section;o&&t.ellipse(150+r*10,150-s*10,o*10,a*10,-c*Math.PI/180,0,Math.PI*2),t.strokeStyle="#ffd682",t.lineWidth=2,t.stroke(),t.fillStyle="white",t.fillRect(141,149,18,2),t.fillRect(149,141,2,18),t.fillText("+X",280,143),t.fillText("+Z",156,15),t.fillText("5 cm",12,292)}function Wd(i,e,t,n,r){let s=f=>document.getElementById(f),o=()=>i.slots[i.selected];e("Planning room \xB7 Light fields",`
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
    </section>`);let a=s("fieldsView"),c=a.querySelectorAll("[data-edge]"),l=a.querySelectorAll("[data-tip]"),u=a.querySelectorAll("[data-insert]");function d(){s("volumeAngle").value=i.azimuth,s("angleLabel").textContent=i.azimuth,Gd(s("fieldVolume"),i.slots,i.insert,i.azimuth)}s("volumeAngle").oninput=f=>{i.azimuth=f.target.valueAsNumber,d()};function h(f=""){for(let v of c)v.value=o()[v.dataset.edge];let p=i.insert,m=o().leaves[i.leaf-1];s("leafIndex").value=i.leaf,s("leafRange").textContent="Leaf Y "+Ht[i.leaf-1].join(" to ")+" cm";for(let v of l)v.value=m[v.dataset.tip];for(let v of u)v.value=p[v.dataset.insert];s("fieldPlane").value=p.y,s("planeValue").textContent=p.y.toFixed(1);let g=Qg(i.slots,p);d(),s("insertArea").textContent=g.section.area?"Section area "+g.section.area.toFixed(2)+" cm\xB2":"No insert area on this slice",s("logField").disabled=g.both==null,s("logField").textContent="Save comparison to shift",s("logField").onclick=()=>{let v=["A","B","Both"].map(y=>y+" "+g[y.toLowerCase()].toFixed(1)+"%"),_="Center X/Z "+p.x+"/"+p.z+" cm \xB7 Radii "+[p.rx,p.ry,p.rz].join("/")+" cm \xB7 "+p.angle+"\xB0";r.save("planning","Slice Y "+p.y+" cm \xB7 Section "+g.section.area.toFixed(2)+" cm\xB2 \xB7 "+v.join(" \xB7 ")+`
`+_),s("logField").textContent="Saved to shift"},tx(s("fieldSection"),g),s("fieldKey").innerHTML=["a","b","both"].map((v,_)=>"<span>"+["A","B","Both"][_]+" "+(g[v]==null?"\u2014":g[v].toFixed(1)+"%")+"</span>").join(""),s("fieldA").setAttribute("aria-pressed",i.selected===0),s("fieldB").setAttribute("aria-pressed",i.selected===1);let x=o().leaves.some(([v,_])=>v!==-20||_!==20);s("resetLeaves").disabled=!x,s("fieldNote").textContent=f||(x?"Leaf shaping active in this field.":"All leaf pairs retracted.")}s("fieldPlane").oninput=f=>{i.insert.y=f.target.valueAsNumber,h()},s("resetInsert").onclick=()=>{i.insert=al(),h()};for(let f of[...l,...u,s("leafIndex")])f.onchange=()=>{if(!f.validity.valid)return h("Check the input range.");let p=f.valueAsNumber;if(f.id==="leafIndex")i.leaf=p;else if(f.dataset.insert)i.insert[f.dataset.insert]=p;else{let m=o().leaves[i.leaf-1].slice();if(m[f.dataset.tip]=p,m[0]>m[1])return h("The left tip cannot cross the right tip.");o().leaves[i.leaf-1]=m}h()};for(let f of c)f.onchange=()=>{let p={...o(),[f.dataset.edge]:f.valueAsNumber};if(!f.validity.valid||p.x1>p.x2||p.y1>p.y2)return h("Check the range and keep each lower jaw \u2264 its upper jaw.");i.slots[i.selected]=p,h()};s("fieldA").onclick=()=>{i.selected=0,h()},s("fieldB").onclick=()=>{i.selected=1,h()},s("resetLeaves").onclick=()=>{o().leaves=Ht.map(()=>[-20,20]),h()},s("captureField").onclick=()=>{i.slots[i.selected]=So(t()),h("Vault field copied.")},s("restoreWaterField").onclick=()=>{Object.assign(t(),So(fr())),n(),h("Vault set for water measurements. Fields A and B are unchanged.")},s("applyField").onclick=()=>{Object.assign(t(),So(o()),{light:!0}),n(),h("Light field "+(i.selected?"B":"A")+" set in the vault. Inspect it in Laboratory \u2192 Field.")},h()}var wo=()=>({x:12,y:-8,z:6,slice:0});function du({x:i,y:e,z:t,slice:n}){let r=n-e,s=Math.sqrt(Math.max(0,12**2-r**2));return{x:i,z:t,inside:Math.abs(r)<=60,radius:s,diameter:2*s}}function Xd(i,{box:e,cyl:t,mesh:n,group:r,batchMarks:s}){let o=r(i),a=r(o);for(let[l,u,d,h]of[[73,30,15133677,0],[73,29,6462634,-16],[48,4,1477268,14],[48,2,6614498,19]])n(a,"torus",[l,u,12,64],d,0,0,h);e(a,4290950,0,-94,-4,161,44,71),e(a,14478064,0,-109,76,70,14,165),e(a,5469826,0,-63,87,38,79,86);for(let l of[-1,1]){e(a,1322555,l*76,0,30,23,36,5),e(a,6938833,l*76,8,33,17,7,1);for(let u=0;u<3;u++)t(a,11324640,l*76+6*(u-1),-7,33,2,2,"z")}s(a,0);let c=r(o);c.name="simulation-table",e(c,16185336,0,-15,55,54,8,186,3),e(c,4546938,0,-11,55,52,1,182),t(c,13146455,0,-10,0,4,1),t(c,16243867,0,0,0,10,12,"z"),t(c,2442587,0,0,6,1.2,.4,"z");for(let l of["x","y"])e(c,7553817,0,0,6.3,l==="x"?19:.32,l==="y"?19:.32,.1),e(o,1372589,0,0,10,l==="x"?39:.18,l==="y"?39:.18,.12,0,"lit");return o.rotation.y=-Math.PI/2,o.position.set(478,-13,0),({x:l,y:u,z:d}=wo())=>{c.position.set(l/10,d/10,-u/10),c.updateMatrixWorld(!0)}}function nx(i,e){let{inside:t,radius:n,x:r,z:s}=du(e),o=i.getContext("2d");o.setTransform(3,0,0,3,414,342),o.fillStyle="#07131e",o.fillRect(-138,-114,276,228);function a(c,l,u,d){o.fillStyle=d,o.beginPath(),o.arc(c,-l,u,0,2*Math.PI),o.fill()}if(t){a(r,s,100,"#dedfd8"),a(r,s,97,"#9fabb8");for(let c of[-1,1])a(r+c*68,s,8,"#53697c"),a(r,s+c*68,8,"#d8e6e8");n&&a(r,s,n,"#ffe88b")}o.fillStyle="#92afc333";for(let c=-100;c<=100;c+=10)o.fillRect(c,-110,.32,220),o.fillRect(-130,c,260,.32);o.fillStyle="#0afac4",o.fillRect(-130,-.32,260,.64),o.fillRect(-.32,-110,.64,220),o.fillStyle="#fff",o.font="6px Inter, sans-serif",o.fillText("+Z",4,-101),o.fillText("+X",121,-4),o.fillRect(-127,95,20,1),o.fillText("20 mm",-127,104),t||o.fillText("Outside phantom",-125,-99)}function qd(i,e,t,n){let r=c=>document.getElementById(c);e("Simulation \xB7 Phantom alignment",`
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
    </div>`);let s=r("simulationView").querySelectorAll("[data-axis]");function o(){r("logSection").textContent="Save section to shift",nx(r("sectionView"),i);let{inside:c,radius:l,diameter:u}=du(i);r("sectionResult").textContent=c?"Center X "+i.x+" \xB7 Z "+i.z+" mm \xB7 "+(l?"Sphere \xD8 "+u.toFixed(1)+" mm":"No sphere in slice"):"Outside cylinder \xB7 move the slice toward the center.",r("sliceLabel").textContent=r("sliceY").value=i.slice;for(let d of s)d.value=i[d.dataset.axis]}function a(c){Object.assign(i,c),o(),t()}for(let c of s)c.onchange=()=>{c.validity.valid?a({[c.dataset.axis]:c.valueAsNumber}):o()};r("sliceY").oninput=c=>{i.slice=+c.target.value,o()},r("logSection").onclick=()=>{let c=du(i);n.save("simulation","XYZ "+[i.x,i.y,i.z].join(" / ")+" mm \xB7 Slice Y "+i.slice+" mm \xB7 "+(c.radius?"Sphere \xD8 "+c.diameter.toFixed(1)+" mm":c.inside?"No sphere in slice":"Outside cylinder")),r("logSection").textContent="Saved to shift"},r("offsetCase").onclick=()=>a(wo()),r("centerSection").onclick=()=>a({x:0,y:0,z:0,slice:0}),o(),t()}var hu=class{constructor(e){this.example=e,this.note="",this.before=this.after=null,this.centered=!1,this.done=!1}place(e){return this.done||this.after||gn(e)!=="carried"?!1:(zr(e,this.example),e.objects.bb.morningCheck=!0,this.before=null,this.centered=!1,!0)}recenter(e){return!e.objects.bb?.morningCheck||!this.before||this.done?!1:(dn(e,"bb"),this.centered=!0,!0)}observe(e){if(this.done||!e.objects.bb?.morningCheck||!e.laser)return;let t=Wn(e);this.centered?this.after=t:this.before=t}next(e){let t=gn(e);return this.after?t==="shelf"?["Handoff","Compare both readings on the work board and leave a handoff note.","office"]:t==="couch"?["Pack up","Collect the BB at the pendant.","pendant"]:["Return","Return the BB to bay 01 in Storage.","shelf"]:t==="shelf"?["Morning QA","Open Storage and take the BB from bay 01.","shelf"]:t==="carried"?["Setup","Place the BB at the pendant to load the reported setup.","pendant"]:e.objects.bb.morningCheck?this.before&&!this.centered?["Recenter","Use BB to iso at the pendant. Leave the lasers fixed.","pendant"]:e.laser?[this.before?"Repeat":"Observe","Record the signed offset at the laser console.","console"]:["Lasers","Switch the lasers on at the pendant.","pendant"]:["Setup","Collect the BB and place it again to load this exercise.","pendant"]}finish(e){return!this.after||gn(e)!=="shelf"||this.done?!1:(this.done=!0,!0)}},Ci=i=>document.getElementById(i),pu=i=>i?i.residual.map(e=>(e>0?"+":"")+e.toFixed(1)).join(" / "):"\u2014";function mu(i){return'<div class="observations"><strong>Laser \u2212 BB \xB7 XYZ (mm)</strong>'+["before","after"].map(e=>'<div class="line">'+(e==="before"?"As found":"After BB to iso")+"<output>"+pu(i[e])+"</output></div>").join("")+"</div>"}function $d({modal:i,state:e,choose:t,blocked:n,waterLab:r,shift:s}){let o,a;function c(){let l=o??a,u=o?.after&&gn(e())==="shelf",d=l?.done?l.example==="couch"?"couch displacement":"laser displacement":"",h=!n()&&gn(e())==="shelf";if(i("Physics office \xB7 Work board",`
      <section class="study">
        <small>Morning QA \xB7 Optical check</small>
        <h3>Why does the laser cross miss the ball?</h3>
        <p><b>Mira \xB7 Therapist</b> I saw a 5 mm gap. I returned the phantom to storage. Can you reproduce it and check what moves?</p>
        <details><summary>Ask Jo \xB7 Supervising physicist</summary>
          <p>The centered baseline is 0 / 0 / 0 mm. Record the signed difference, center the ball at the mechanical reference, then repeat. Which component stayed displaced?</p>
        </details>
        ${l?mu(l):""}
        ${o?"<p>"+o.next(e())[1]+"</p>":""}
        ${l?'<label for="handoff">Handoff note \xB7 local to this session</label><textarea id="handoff" maxlength="800" rows="3" placeholder="What changed after recentering?"></textarea>':""}
        ${d?'<p class="result">Handoff saved \xB7 Jo received both observations. The example used a '+d+".</p>":""}
        ${o?'<div class="row"><button id="resumeJob" class="border">Resume</button><button id="handOff" class="action" '+(u?"":"disabled")+'>Hand off</button></div><button id="endJob">End exercise</button>':"<p>Take the BB from Storage. Confirming placement at the pendant will replace the couch setup and laser offsets with the exercise. Keep existing logs.</p>"+(h?'<button id="startJob" class="action">'+(a?"Try the other setup":"Start investigation")+"</button>":"<p>Finish any temporary QA or scan and return the BB to Storage to begin.</p>")}
        <button class="border" id="openWaterLab">Dosimetry \xB7 Water assignment</button>
        <p class="muted">Beam off \xB7 Scripted exchanges \xB7 No scoring. Ending keeps your current equipment settings.</p>
      </section>`),Ci("openWaterLab").onclick=r,l){let f=Ci("handoff");f.value=l.note,f.readOnly=l.done,f.oninput=()=>{l.note=f.value}}Ci("startJob")&&(Ci("startJob").onclick=()=>{o=new hu(a?.example==="couch"?"laser":"couch"),Ci("dialog").close(),t()}),o&&(Ci("resumeJob").onclick=()=>{Ci("dialog").close(),t()},Ci("endJob").onclick=()=>{o=null,Ci("dialog").close()},Ci("handOff").onclick=()=>{o.finish(e())&&(s.save("office","Laser \u2212 BB (mm) \xB7 "+pu(o.before)+" \u2192 "+pu(o.after)+`
`+o.note),a=o,o=null,c())})}return{open:c,get job(){return o},reset(){o=a=null}}}var ix=Object.keys(Pt),ll={take:"Take",return:"Return",place:"Place",mount:"Mount",collect:"Collect",align:"Align",connect:"Connect",disconnect:"Disconnect",fill:"Fill",drain:"Drain",read:"Read",prepare:"Drain for assembly",attach:"Attach",detach:"Detach",plug:"Plug in",unplug:"Unplug"},Qt=i=>document.getElementById(i),rx=(i,e)=>e.objects[i]?sn(e,i):ci(e);function jd(i,e,t,n){let r=i==="rack",s=t<=740,o=s?0:366,a=s?n*.5:0,c=r?238:116,l=Math.max((r?296:100)/(t-o),(r?195:94)/(n-a)),u=r?Math.PI/2:.38,d=r?0:-.38,h=r?new M(ws-28,16,Lt-90):new M(0,e.objects.water?17:5,0).applyMatrix4(rx(e.objects.water?"water":e.active,e)),f=new M(o*l/2,-a*l/2,c).applyEuler(new or(d,-u,0,"YXZ")).add(h);return{x:f.x,y:f.y,z:f.z,yaw:u,pitch:d,fov:2*Math.atan(n*l/(2*c))*180/Math.PI,department:!0}}function sx(i,e){let{water:t,chamber:n}=i.objects,r=Xn(i,e);return e==="thermometer"&&t?.temperature!=null?t.temperature.toFixed(1)+" \xB0C":e==="barometer"&&t?.pressure!=null?t.pressure.toFixed(1)+" kPa":r!=="couch"?r==="shelf"?"In storage":"On cart":e==="water"?Qe(i).toFixed(1)+" cm water":e==="chamber"&&n.mounted?"On rail":e==="detector"?t.detector.connected?"Connected":"On rim":e==="cable"?"Connected":"On couch"}function gu(i){let e=i.objects.water;return[e?.temperature!=null&&e.temperature.toFixed(1)+" \xB0C",e?.pressure!=null&&e.pressure.toFixed(1)+" kPa"].filter(Boolean).join(" \xB7 ")}function Yd(i,e){let t=Qt("kitPanel"),n=Qt("kitList"),r=Qt("kitPins"),s=new Map,o="",a=(p,m)=>'<button data-item="'+p+'" data-move="'+m+'" aria-label="'+ll[m]+" "+Pt[p].label+'">'+ll[m]+"</button>";function c(p){let m=p.target.closest("[data-move]");m&&i(m.dataset.item,m.dataset.move)}n.onclick=r.onclick=c;for(let p of["X","Y"]){let m=Qt("screw"+p);m.min=-ur,m.max=ur,m.onchange=()=>{m.validity.valid&&Number.isFinite(m.valueAsNumber)?e("rise"+p,m.valueAsNumber):m.value=m.defaultValue}}let l=t.querySelectorAll("[data-condition]");for(let p of l){let m=p.dataset.condition;p.min=Bt[m].min,p.max=Bt[m].max,p.onchange=()=>{p.validity.valid&&p.value!==p.defaultValue?e(m,p.valueAsNumber):p.value=p.defaultValue}}let u=t.querySelectorAll("[data-base]");for(let p of u)p.onchange=()=>{p.validity.valid?e(p.dataset.base,p.valueAsNumber):p.value=p.defaultValue};Qt("leadPath").onchange=p=>e("lead",+p.target.value);let d=Qt("railSlot");for(let[p,m]of Vr.entries())d.add(new Option("Slot "+(p+1)+" \xB7 Y \u2212"+m+" cm",m));d.onchange=()=>e("index",Number(d.value)),Qt("kitTilt").onclick=()=>{e("riseX",2.4),e("riseY",-1.8)};function h(p,m,g,x){let v=document.createElement("button");v.dataset.item=p,v.dataset.move=m,v.textContent=g,v.tabIndex=-1,v.title=ll[m]+" "+Pt[p].label,r.append(v),s.set(v,x)}function f(p,m,g){let x=m==="rack";Qt("kitTitle").textContent=x?"02 \xB7 Equipment storage":"01 \xB7 Couch setup",Qt("kitHint").textContent=g,Qt("kitCount").textContent=Object.keys(p.carried).length+" on cart";let v=[];r.replaceChildren(),s.clear();for(let T of ix){let{label:E,code:L,y:U,z:N}=Pt[T],G=Xn(p,T);if(!x&&G==="shelf")continue;let C=x?[vo(p,T)].filter(Boolean):yo(p,T);x&&C.length&&h(T,C[0],(G==="shelf"?"+ ":"\u21A9 ")+E,new M(ws-31,U+19,Lt+N)),!x&&T==="cable"&&C.length&&h(T,C[0],ll[C[0]]+" cable",new M(18,35,22).applyMatrix4(sn(p,"water"))),v.push('<div class="kitRow '+G+'"><span class="bayCode">'+L+"</span><div>"+E+"<small>"+(x&&G==="shelf"?go.includes(T)?"Water kit":"In storage":sx(p,T))+'</small></div><div class="kitActions">'+C.map(R=>a(T,R)).join("")+"</div></div>")}let _=document.activeElement,y=v.join("")||"<p>Collect equipment in Storage.</p>";o!==y&&(o=y,n.innerHTML=y,_.dataset.item&&n.querySelector('[data-item="'+_.dataset.item+'"]')?.focus({preventScroll:!0}));let b=_i.find(T=>p.objects[T]);if(Qt("basePlacement").hidden=x||!b,!x&&b)for(let T of u){let E=T.dataset.base,[L,U]=Jc(b,E);T.min=L,T.max=U,T.disabled=!!p.objects[b].r,T.value=T.defaultValue=p.objects[b][E]}Qt("leadLine").hidden=x||!p.objects.chamber?.connected,Qt("leadPath").value=p.objects.chamber?.sideLoop?"1":"0";let S=p.objects.water;if(Qt("kitLevel").hidden=x||!Mt(p),!Qt("kitLevel").hidden){for(let L of l){let U=L.dataset.condition;L.value=L.defaultValue=(S.ambient?.[U]??Bt[U].start).toFixed(1)}d.value=S.y===0||Vr.includes(-S.y)?String(-S.y):"free";for(let L of["X","Y"]){let U=Qt("screw"+L);U.defaultValue=S["rise"+L].toFixed(1),document.activeElement!==U&&(U.value=U.defaultValue)}let T=Xe(p),E=L=>L==null?"\u2014":L.toFixed(1)+" cm";Qt("kitDepth").textContent="SSD "+E(T?.ssd)+" \xB7 Depth "+E(T?.depth)}}return{panel:t,sync:f,show(p){t.hidden=r.hidden=!p,document.body.classList.toggle("usingKit",p)},draw(p){for(let[m,g]of s){let x=g.clone().project(p);m.hidden=Math.abs(x.z)>1||Math.abs(x.x)>1||Math.abs(x.y)>1,m.style.left=(1+x.x)*50+"%",m.style.top=(1-x.y)*50+"%"}}}}function ox({pose:i,operating:e,open:t,hidden:n,error:r}){let s=i?.department&&qr(i.x,i.z)==="control"&&Math.hypot(i.x-tt.console.x,i.z-tt.console.z)<=185;return!e||!s?"Use the delivery console outside the vault.":n?"Return to the active console.":t?"Close the vault door before starting.":r||""}var cl=class{timer=null;message="";constructor(e,t,n){this.check=e,this.acquire=t,this.refresh=n}get on(){return this.timer!==null}start(){if(this.on||this.check())return;this.message="";let e=setTimeout(()=>{if(this.timer===e){if(this.check())return this.stop();this.timer=null,this.message=this.acquire()||"Setup changed. No reading saved.",this.refresh()}},2500);this.timer=e,this.refresh()}stop(){this.on&&(clearTimeout(this.timer),this.timer=null,this.message="Interrupted. No reading saved. Start again when ready.",this.refresh())}},Ao=class{staffInside=!1;cameraFault=!1;camerasReady=!1;checked=!1;enabled=!1;stops=new Set;resetRequired=!1;revoke(){this.checked=this.enabled=!1}setCameras(e){this.camerasReady=e,e||this.revoke()}changeOccupancy(e){return e?(this.staffInside=!this.staffInside,this.setCameras(!1),!0):!1}toggleCameraFault(){this.cameraFault=!this.cameraFault,this.setCameras(!1)}emergencyStop(e){this.stops.add(e),this.resetRequired=!0,this.revoke()}release(e){this.stops.delete(e)}resetStop(){return!this.resetRequired||this.stops.size?!1:(this.resetRequired=!1,this.revoke(),!0)}roomBlock(e){if(this.stops.size)return"Release the stop at the "+[...this.stops].join(" and ")+" first.";if(this.resetRequired)return"Reset the emergency stop at the console.";if(this.staffInside)return e.open?"Ask staff to exit over the intercom.":"Staff inside. Open the door and request exit.";if(this.cameraFault)return"Restore camera B and check both views.";let t=ox({...e,error:""});return t||(this.camerasReady?"":"Waiting for both vault cameras.")}confirm(e){this.checked=!this.roomBlock(e),this.enabled=!1}enableBlock(e){return this.roomBlock(e)||!this.checked&&"Inspect both views and confirm the room is clear."||e.error||""}enable(e){this.enabled=!this.enableBlock(e)}startBlock(e){return this.enableBlock(e)||!this.enabled&&"Enable the beam for one sample."||""}};var Pe=i=>document.getElementById(i);function Zd({station:i,operating:e,pose:t,equipmentError:n,acquire:r,refresh:s,audio:o}){let a=new Ao,c=!1,l=()=>a.startBlock(x()),u=new cl(l,r,()=>{u.on||(a.enabled=!1),s()}),d=[Pe("cameraA"),Pe("cameraB")],h=document.querySelectorAll("[data-emergency]"),f=Pe("door"),p=()=>i()==="console",m=()=>["bench","pendant"].includes(i()),g=()=>document.hidden||Pe("dialog").open||!document.hasFocus(),x=()=>({pose:t(),operating:e(),open:f.checked,hidden:g()||!Pe("studio").hidden,error:n()});function v(){u.on?u.stop():s()}function _(){let E=a.camerasReady||a.checked||u.on;a.setCameras(!1),E&&v()}function y(){e()&&s()}window.addEventListener("blur",_),window.addEventListener("focus",y),window.addEventListener("pagehide",_),window.addEventListener("pageshow",y),document.addEventListener("visibilitychange",()=>document.hidden?_():y()),f.addEventListener("change",_,!0),Pe("tools").addEventListener("click",_),Pe("confirmClear").onclick=()=>{u.on||(a.confirm(x()),s())},Pe("enableBeam").onclick=()=>{u.on||(a.enabled?a.enabled=!1:a.enable(x()),s())},Pe("startBeam").onclick=()=>u.start(),Pe("stopBeam").onclick=()=>u.stop(),Pe("cameraFault").onclick=()=>{e()&&(c?c=!1:a.toggleCameraFault(),v())};function b(E,L){Pe("request").textContent="Control \xB7 "+E,Pe("reply").textContent=L,o.intercom()}Pe("intercomCheck").onclick=()=>b("Radio check.",a.staffInside?"Staff \xB7 I\u2019m in the vault.":"Vault station \xB7 Signal received."),Pe("staffCall").onclick=()=>{!e()||!a.changeOccupancy(f.checked)||(a.staffInside?b("Please enter the vault.","Staff \xB7 Inside, by the couch."):b("Please exit the vault.","Staff \xB7 Back in the corridor."),v())};function S(E){a.stops.has(E)||o.emergency(E),a.emergencyStop(E),v()}for(let E of h){let L=E.dataset.emergency;E.onclick=()=>{if(!(L==="console"?!p():!m())){if(!a.stops.has(L))return S(L);a.release(L),s()}}}document.addEventListener("keydown",E=>{E.key!=="F8"||E.repeat||E.ctrlKey||E.altKey||E.metaKey||Pe("dialog").open||!p()&&!m()||(E.preventDefault(),S(p()?"console":"vault"))}),Pe("resetStop").onclick=()=>{p()&&a.resetRequired&&a.resetStop()&&s()};function T(){let E=e();if(!i()&&Pe("watch").hidden)return;document.body.classList.toggle("atDelivery",E),Pe("watch").hidden=!E,E||a.setCameras(!1);for(let N of h){N.hidden=N.dataset.emergency==="vault"&&!m();let G=a.stops.has(N.dataset.emergency);N.textContent=G?"Release "+N.dataset.emergency+" stop":"Emergency stop",N.setAttribute("aria-pressed",G)}if(!p())return;let L=Pe("consoleLamp");if(L.textContent=a.resetRequired?"Stop latched":u.on?"Beam on":a.enabled?"Enabled":"Beam off",L.classList.toggle("warning",a.resetRequired||u.on),L.classList.toggle("armed",a.enabled&&!u.on),Pe("resetStop").hidden=!a.resetRequired,Pe("resetStop").disabled=!!a.stops.size,Pe("doorLabel").textContent=f.checked?"Door open":"Door closed",!E)return;let U=x();Pe("cameraFault").textContent=c?"Retry cameras":a.cameraFault?"Restore camera B":"Test camera loss",Pe("staffCall").disabled=!U.open,Pe("staffCall").textContent=a.staffInside?"Request exit":"Call staff inside",Pe("staffCall").title=U.open?"":"Open the door to move staff",Pe("watch").classList.toggle("signalLost",a.cameraFault),Pe("watch").classList.toggle("waiting",c||!a.camerasReady&&!a.cameraFault),Pe("feedState").textContent=c?"Offline":a.cameraFault?"B offline":a.camerasReady?"Live":"Standby",Pe("confirmClear").disabled=!!a.roomBlock(U)||a.checked,Pe("confirmClear").textContent=a.checked?"Room checked":"Confirm room clear",Pe("enableBeam").disabled=!!a.enableBlock(U)||u.on,Pe("enableBeam").textContent=a.enabled?"Disarm":"Enable beam",Pe("equipmentStatus").textContent=U.error||"Equipment ready",Pe("equipmentStatus").classList.toggle("issue",!!U.error)}return{exposure:u,check:l,sync:T,interrupt:_,disarm(){a.enabled=!1},reset(){a=new Ao,c=!1,Pe("request").textContent="Control \xB7 Standby",Pe("reply").textContent="Open the door to invite staff."},get monitor(){return{staffInside:a.staffInside,enabled:a.enabled,consoleStop:a.stops.has("console"),vaultStop:a.stops.has("vault")}},get cameras(){return!e()||g()||c?null:a.cameraFault?[d[0],null]:d},cameraStatus(E){E!==a.camerasReady&&(c=E===null,a.setCameras(!!E),v())}}}function ul({ball:i,laser:e},t,n="qaGrid"){let r=Math.max(5,...i.map(Math.abs),...e.map(Math.abs)),s=Math.ceil(r/5),o=c=>10*c/s;function a(c,l,u,d){let h=o(e[0]),f=-o(e[u]);return`<g transform="translate(${d} 80)">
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
  </svg>`}var jr=[-68,-12,126],fl=[-60,30],ax=new M(0,1,0);function To(i){return new M(...jr).applyAxisAngle(ax,i.rot*ae)}function Jd(i,e){let t=To(e),n=Math.hypot(t.x-i.x,t.z-i.z),r=i.x*Math.cos(e.rot*ae)-i.z*Math.sin(e.rot*ae);return{point:t,distance:n,near:n<=110&&r<=jr[0]+10}}function Kd(i){let{name:e,distance:t}=dr(i);return Number.isFinite(t)?{name:e,distance:t,slabs:i.objects.slabs?on(i):null,x:i.x,y:i.y,z:i.z,rot:i.rot,gantry:i.g}:null}function Qd(i,e){let t=new Map;for(let n of i){if(n.gantry%360||n.name!==ot.slabs[0])continue;Math.abs(n.distance-100)<1e-7&&t.set(n.slabs,n);let r=t.get(n.slabs);if(r&&Math.abs(n.distance-105)<1e-7&&Math.abs(r.z-n.z-5)<1e-7)return 2}return(e==null?t.size:t.has(e))?1:0}function eh(i){return["reading,surface,gantry_deg,couch_yaw_deg,couch_x_cm,couch_y_cm,couch_z_cm,geometric_odi_cm,slab_count",...i.map(({name:e,gantry:t,rot:n,x:r,y:s,z:o,distance:a,slabs:c},l)=>[l+1,e,t,n,r,s,o,a.toFixed(4),c??""].join(","))].join(`\r
`)+`\r
`}var $t=i=>i.toFixed(1),P=i=>document.getElementById(i);function lx(i,e){if(i===2)return"Compare both distances in Notes. Did SAD change?";let t=i?105:100;return Math.abs(e-t)<1e-7?i?"Record the new distance of 105.0 cm.":"Record 100.0 cm over solid water.":(e<t?"Lower":"Raise")+" the couch to reach "+$t(t)+" cm."}function nh(i,e,t){let n=e(t("exportODI","Download CSV"),t("clearODI","Clear notes"));return`<p>The optical distance indicator (ODI) measures from the source to the first surface on the central axis. Record a reading from the pendant or Laboratory \u2192 Couch.</p>
    <p>With the gantry overhead and solid water on the couch, record 100.0 cm. Lower the couch 5 cm and record again. Which distance stayed fixed, SAD or ODI?</p>
    ${i.length?n:"<p>No readings yet.</p>"}
    <table id="odiNotes">
      <thead><tr><th>Surface</th><th>Gantry</th><th>Slabs</th><th>Z (cm)</th><th>ODI (cm)</th></tr></thead>
      <tbody>${i.map(r=>`<tr><td>${r.name}</td><td>${$t(r.gantry)}\xB0</td>
        <td>${r.slabs??"\u2014"}</td><td>${$t(r.z)}</td><td>${$t(r.distance)}</td></tr>`).join("")}</tbody>
    </table>`}var th={pendant:"pendant",door:"door",shelf:"storage",console:"console",hall:"corridor",atrium:"atrium",maze:"maze"},ih={carried:"Carrying BB",shelf:"BB in storage",couch:"BB on couch"},Es=i=>P(i+"Target");function cx(i,e,t,n){let r=Object.keys(e.carried).map(o=>Pt[o].label),s=[["pendant","vault","01 \xB7 Vault","Couch pendant"],["maze","maze","Maze","Turn toward exit"],["door","access","Access door",t?"Open":"Closed"],["hall","hall","Staff corridor","Directory"],["shelf","storage","02 \xB7 Storage","Equipment rack"],["console","control","03 \xB7 Control","Delivery console"]];return`<p>${Qa[i]} \xB7 ${ih[gn(e)]} \xB7 Beam off</p>
    ${r.length?"<p>On cart \xB7 "+r.join(" \xB7 ")+"</p>":""}
    <div class="workspaceMap">
      <button data-stop="atrium" aria-current="${i==="atrium"?"location":"false"}" style="--accent:#a8e7ba"><strong>Staff atrium</strong><small>Tree bench</small></button>
      <button data-stop="rounds" style="--accent:#f3ce91"><strong>Lounge \xB7 Rounds board</strong></button>
      ${xt.map(o=>`<button data-stop="${o.id}" aria-current="${i===o.id?"location":"false"}" style="--accent:${o.accent}"><strong>${o.number} \xB7 ${o.name}</strong><small>${o.action}</small></button>`).join("")}</div>
    <div class="floorPlan">${s.map(([o,a,c,l])=>`<button data-stop="${o}" aria-current="${i===a?"location":"false"}"><strong>${c}</strong><small>${l}</small></button>`).join("")}</div>
    <p>Select a station for assisted travel or walk there. At a closed door, click the marker or press ${n.toUpperCase()} to open it. Continue on foot or select the destination again.</p>
    <p>This fictional staff area illustrates access and sightlines. The door interlock is illustrative. No shielding calculation or clinical delivery is simulated.</p>`}function rh({shift:i,audio:e,walk:t,state:n,pause:r,refresh:s,rebuild:o,edit:a,notes:c,modal:l,transfer:u,equipment:d,restoreKit:h,record:f,log:p,review:m,water:g}){let x=P("pendant"),v=P("scene"),_=P("consolePanel"),y=P("activity"),b=P("door"),S=P("doorStatus"),T=["pendant","door","shelf","console"],E={vault:"pendant",maze:"door",hall:"door",storage:"shelf",control:"console"};for(let{id:A,name:H}of[...xt,{id:"rounds",name:"Rounds board"}]){let se=Es("console").cloneNode(!0);se.id=A+"Target",Es("console").after(se),T.push(A),E[A==="rounds"?"atrium":A]=A,th[A]=H}let L=P("pendantZ"),U=x.querySelectorAll("[data-jog]"),N=x.querySelectorAll("[data-guide]"),[G,C]=fl;L.min=G,L.max=C;let R=!1,D="",$="",V="",st="pendant",F=null,j=null,k=!1,J=v.getAttribute("aria-label"),Se=()=>qr(t.pose.x,t.pose.z),He=()=>gn(n()),de=()=>y.value==="assembly",B=new rl,z=()=>y.value==="wl",xe=gd({modal:l,shift:i,state:n,refresh:s,rebuild:o,log:p,activity:y,ready:A=>R&&V===A&&!D&&!K.on,disarm(){Ze.disarm(),K.message=""}}),te=xe.current,ie=()=>y.value==="factors",le=()=>z()||!!te(),Q=()=>le()||oe(),oe=()=>y.value==="water"||ie()||de(),pe=()=>V==="rack"||V==="bench",re=new Mo,W=$d({shift:i,modal:l,state:n,waterLab:()=>ee.dosimetry(),blocked:()=>D,choose(){y.value="bb",F=j=null,k=!1,s()}}),Ce=wo(),me=fu(),ze=Dd({modal:l,water:g,shift:i,state:n,review:()=>ee.dosimetry()}),ee={meter:ze.open,office:W.open,dosimetry:()=>Hd(re,l,n(),g,i,ze.open,()=>{y.value="assembly",De="",R?s():ti(!0)}),planning:()=>Wd(me,l,n,o,i),simulation:()=>qd(Ce,l,s,i)};for(let[A]of Gr)ee[A]=()=>{P("dialog").close(),y.value=A,y.onchange()};let q=new Za,ne=yd(i,l,ee,A=>t.approach(A),q,()=>{l("Afternoon \xB7 Measure a field profile",`
      <section class="study"><small>Sam \xB7 Dosimetry lab</small>
      <p>Use a connected, centered chamber in a full, level tank at 100 cm SSD. Use zero couch and collimator angles and retracted leaves.</p>
      <p>In Control choose Field survey at 5 cm. Use the next X button for a 10 \xD7 10 cm square. Each move changes the couch position. Enable and start each sample separately.</p>
      <p>Review the 50% width and the 80\u201320% penumbra on each side. Save the results to your shift. Return X to 0 before a depth measurement.</p>
      <button class="action" id="profileStart">Select water exposure</button>
      <button class="border" id="profileReview" ${g.logs.survey.length?"":"disabled"}>Review survey</button></section>`),P("profileStart").onclick=()=>{y.value="water",De="survey",P("dialog").close(),s()},P("profileReview").onclick=()=>g.review("survey")});P("shiftLog").onclick=ne.open,P("cartButton").onclick=()=>{let A=n(),H=Object.keys(A.carried).sort((ut,ii)=>Pt[ut].code.localeCompare(Pt[ii].code)),se=q.parked,_t=Se();if(V||!H.length&&!se)return;let fe=Rd(_t,t.pose),Ne=se?nl[_t]===se:!!fe;l("Equipment cart",`<section class="study" id="cartContents">
      <small>${H.length} on cart \xB7 Bay numbers</small>
      ${H.map(ut=>"<p>"+Pt[ut].code+" \xB7 "+Pt[ut].label+(ut==="slabs"?" \xB7 "+on(A)+" plates":"")+"</p>").join("")}
      <button class="action" id="parkCart" ${Ne?"":"disabled"}>${se?"Collect cart":"Park in this room"}</button>
      <p>${se?"Parked in "+se.label+". Return there to collect it.":fe?t.cart()?"The cart follows you. Turn or look down to see the handle while walking.":"Cart tucked away. Step into a wider space to see it.":"Use a clear parking spot in Storage or the vault."}</p>
      <p class="muted">Use the rack to return cases or the pendant to unload. Close views move the cart out of sight.</p>
    </section>`),P("parkCart").onclick=()=>{Ne&&(q.parked=se?null:fe,P("dialog").close(),s())},s()};let ce=P("staffTarget"),he=P("visitorTarget"),we=P("roomButton"),ke=P("wallKey");ke.onclick=()=>{let A=Se();!R||V||D||!Re[A]||ke.hidden||(q.dim.delete(A)||q.dim.add(A),s())},he.onclick=()=>{!he.hidden&&q.visit&&!V&&ne.talk(q.visit.home)},we.onclick=()=>{if(!R||V||D)return;let A=Se();if(Re[A])return Vd(A,q,t.pose,l,s);let H=lu(t.pose);H&&(q.slide(H.id,t.pose)||(P("walkInfo").textContent="Clear the doorway first"),s())};let je=!1;P("startShift").onclick=()=>{P("tools").click(),V&&bt("",!1);let A=!je;if(A&&t.startShift(),ti(!0),!A){let H=As("office",t.pose.x,b.checked);if(t.approach("office"),H==="door"){l("Vault door closed","<p>Open the vault door with the interaction key or door prompt, then choose Studio \u2192 Start shift in Physics again.</p>");return}}i.onHandoff=H=>q.send(H)},ce.onclick=()=>{!D&&!V&&!ce.hidden&&ne.talk(Se())},P("studies").onclick=()=>{P("tools").click(),l("Phantom workstations",'<div class="study"><p>Open an experiment directly or visit its room in Department.</p>'+xt.slice(1).map(A=>'<button class="border" data-study="'+A.id+'">'+A.name+" \xB7 "+A.action+"</button>").join("")+'<button class="border" data-study="meter">Instrument bench \xB7 Bias and polarity</button></div>');for(let A of document.querySelectorAll("[data-study]"))A.onclick=ee[A.dataset.study]},P("workBoard").onclick=()=>re.active&&de()?ee.dosimetry():W.open(),P("recenterBB").onclick=()=>{V==="pendant"&&!D&&W.job?.recenter(n())&&o()};let Ye=new Xa,Ve=()=>({setup:n(),meter:g.meter,activity:y.value,comparison:De,returned:k});function yt(A){if(D||!pe())return;let H=Ye.move(Ve(),A);H&&(y.value=H.activity,De=H.comparison,k=H.returned,j=H.setup.objects.bb,K.message="",h(H.setup,H.meter))}P("kitUndo").onclick=()=>yt(!1),P("kitRedo").onclick=()=>yt(!0);let Ge=Yd(ei,(A,H)=>{if(!(V!=="bench"||D)){if(Ye.save(Ve()),["lead","x","y"].includes(A))return dd(n(),A,H),K.message="",o();Object.hasOwn(Bt,A)&&(K.message=""),a(A,H)}});function zt(A){let H=P(A);H.className="stackControl",H.innerHTML='<button aria-label="Remove one slab">\u2212</button><output></output><button aria-label="Add one slab">+</button>';let[se,_t]=H.querySelectorAll("button");function fe(Ne){D||V!==(A==="kitStack"?"bench":"pendant")||!n().objects.slabs||(V==="bench"&&Ye.save(Ve()),a("slabs",on(n())+Ne))}return se.onclick=()=>fe(-1),_t.onclick=()=>fe(1),Ne=>{if(H.hidden=!Ne.objects.slabs||A==="kitStack"&&V!=="bench",H.hidden)return;let ut=on(Ne);H.querySelector("output").textContent=ut+" \xD7 2 cm \xB7 "+2*ut+" cm",se.disabled=ut<=1,_t.disabled=ut>=xs(Ne)}}let ln=zt("pendantStack"),Ft=zt("kitStack");function ei(A,H){function se(){D||!R||!pe()||V==="bench"&&!de()||(V==="rack"?vo(n(),A)!==H:!yo(n(),A).includes(H))||(Ye.save(Ve()),V==="rack"&&(A==="bb"&&(k=H==="return"&&!!F),H==="take"&&!de()&&!(z()&&A==="bb")&&!(te()&&A==="slabs")&&(y.value=A==="bb"?"bb":"assembly")),A==="bb"&&["take","place"].includes(H)&&(F=j=null),K.message="",A==="water"&&["place","prepare"].includes(H)&&(De=""),d(A,H))}let _t=["slabs","bb"].find(fe=>n().objects[fe]);if(H!=="place"||!_t||A==="ruler")return se();l("Replace the couch setup?","<p>Return "+Pt[_t].label+" to storage and place "+Pt[A].label+' on the couch. Keep your readings.</p><div class="row"><button id="replaceBase">Replace</button><button id="keepBase">Cancel</button></div>'),P("keepBase").onclick=()=>P("dialog").close(),P("replaceBase").onclick=()=>{P("dialog").close(),se()}}let De="";function tn(A){if(te())return te().issue(A);if(z())return ou(A);if(ie()){let H=Hr(A);return H.error||(H.x!==0?"Set chamber X to zero.":"")}return de()&&!Mt(A)?Zc(A):De==="survey"?Hr(A).error:De==="pair"?_s(A).error:hn(A,Xe(A)).error}let cn=()=>R&&V==="console"&&Q()&&!D,Ze=Zd({station:()=>V,operating:cn,refresh:s,audio:e,pose:()=>t.pose,equipmentError:()=>tn(n()),acquire(){if(te())return te().acquire(n(),f);if(z())return B.acquire(n(),f);let A=g.acquire(De);return A&&de()&&re.active&&(De==="pair"?re.observe(n(),"pair",g.logs.pairs.at(-1)):!De&&g.meter&&re.observe(n(),"charge",g.logs.exposures.at(-1))),A}}),{exposure:K,check:Be,interrupt:Ie}=Ze;P("waterLog").onclick=P("consoleReview").onclick=()=>le()?m():g.review(De);let nt=()=>cn()&&oe()&&!K.on;P("consoleSurvey").innerHTML=nu(),P("consoleSurvey").onchange=A=>{let H=A.target;if(!nt()||De!=="survey"||(Ze.disarm(),!H.validity.valid))return s();K.message="",a(H.dataset.survey,+H.value)},P("nextProfile").onclick=()=>{if(!nt()||De!=="survey")return;let A=Hc(g.logs.survey)??0;Ze.disarm(),K.message="",a("width",10),a("position",A)},P("nextFactor").onclick=()=>{!ie()||!nt()||(Ze.disarm(),K.message="",a("width",Ya(g.logs.survey).next??10),a("position",0))},P("saveFactors").onclick=()=>{let{next:A,text:H}=Ya(g.logs.survey);!ie()||!nt()||A||(i.save("factors",H),s())},P("consoleMU").max=g.maxMU,P("consoleMode").onchange=A=>{if(!nt())return s();Ze.disarm(),K.message="",De=["pair","survey"].includes(A.target.value)?A.target.value:"",De?s():g.setMeter(A.target.value==="charge")};for(let[A,H]of[["consoleDepth","depth"],["consoleMU","mu"],["consoleDrift","refDrift"]])P(A).onchange=se=>{let _t=se.target;if(!nt()||(Ze.disarm(),!_t.validity.valid||!Number.isFinite(_t.valueAsNumber)))return s();K.message="",a(H,_t.valueAsNumber)};let Tt=P("ballAngle");for(let A of Cs)Tt.add(new Option(A+"\xB0",A));Tt.onchange=()=>{if(!z()||V!=="console"||K.on||D||!Cs.includes(+Tt.value))return s();Ze.disarm(),K.message="",a("g",+Tt.value)},P("prepareBall").onclick=()=>{V!=="pendant"||!z()||D||Bd(l,A=>{V!=="pendant"||!z()||D||!Ud(n(),A)||(B.reset(),K.message="",P("dialog").close(),o())})},P("waterPreset").onclick=()=>{V!=="pendant"||D||(l("Set up water scan?",(ie()?"<p>Reset the field to 10 \xD7 10 cm, retract leaves and reset couch and collimator angles.</p>":"")+'<p>Replace the couch setup with the tank and chamber, set gantry to 0\xB0, align the surface and set the chamber to 5 cm. Keep saved readings.</p><div class="row"><button id="placeTank">Set up tank</button><button id="cancelTank">Cancel</button></div>'),P("cancelTank").onclick=()=>P("dialog").close(),P("placeTank").onclick=()=>{P("dialog").close(),K.message="",De=ie()?"survey":"",ie()&&Object.assign(n(),{c:0,rot:0,x1:-5,x2:5,y1:-5,y2:5,leaves:n().leaves.map(()=>[-20,20])}),g.setup()})};function Bn(){$="",ce.hidden=he.hidden=ke.hidden=we.hidden=!0;for(let A of T)Es(A).hidden=!0}function bt(A,H=!0){if(Ie(),Ye.clear(),V=A,t.hold(A,H),Ge.show(pe()),x.hidden=A!=="pendant",_.hidden=A!=="console",document.body.classList.toggle("operating",!!A),Bn(),A){let se=pe()?Ge.panel:A==="pendant"?x:_;se.scrollTop=0,A==="console"&&(P("watch").scrollTop=P("desk").scrollTop=0),(A==="console"?P("leaveConsole"):se.querySelector("button")).focus({preventScroll:!0})}else v.focus({preventScroll:!0});s()}function ti(A){R!==A&&(A&&(r(),je=!0),V&&bt("",!1),R=A,Bn(),P("departmentHud").hidden=!A,document.body.classList.toggle("department",A),P("labMode").setAttribute("aria-pressed",!A),P("departmentMode").setAttribute("aria-pressed",A),v.setAttribute("aria-label",A?"Department. Walk or select a station on the map. Press "+t.interact.toUpperCase()+" to interact.":J),t.department(A),s())}function ni(){t.inDoorway||b.click()}function es(A){if(!(!R||V||!A||D&&A!=="door")){if(A==="switch")return ke.click();if(A==="visitor")return he.click();if(A==="suiteDoor")return we.click();if(A==="staff")return ce.click();if(A!==$&&!Es(A).classList.contains("near"))return t.approach(A);if(A==="door")return ni();if(A==="rounds")return ne.board();if(ee[A])return ee[A]();if(q.parked&&["pendant","shelf"].includes(A)&&nl[Se()]!==q.parked)return l("Cart parked","<p>Collect the cart in "+q.parked.label+" before handling equipment here. Use Cart \u2192 Collect cart in that room.</p>");if(A==="shelf")return bt("rack");if(de()&&A==="pendant")return bt("bench");A==="console"&&!Q()&&(y.value=Xe(n())?"water":"bb"),bt(A)}}P("labMode").onclick=()=>ti(!1),P("departmentMode").onclick=()=>ti(!0),P("approach").onclick=()=>{$==="door"&&As(st,t.pose.x,b.checked)==="door"?ni():t.approach(st)},P("leaveKit").onclick=P("putDown").onclick=P("leaveConsole").onclick=()=>bt(""),P("consoleDoor").onclick=ni,P("tripLog").onclick=()=>m(),y.onchange=()=>{ie()&&(De="survey"),K.message="",V?bt(""):s(),v.focus({preventScroll:!0})},P("map").onclick=()=>{l("Department map",cx(Se(),n(),b.checked,t.interact));for(let A of document.querySelectorAll("[data-stop]"))A.onclick=()=>{P("dialog").close(),t.approach(A.dataset.stop)}};for(let A of T)Es(A).onclick=()=>es(A);P("bbTransfer").onclick=()=>{if(!(V!=="pendant"||D)){if(z()||(y.value="bb"),He()==="couch")u("collect");else if(He()==="carried"){let A=W.job&&!W.job.after?W.job:null;l(A?"Load the reported setup?":"Place BB at isocenter?",(A?"<p>Replace the couch setup and laser offsets with the reported 5 mm mismatch. Start a fresh comparison and keep your QA log.</p>":"<p>Replace the current couch setup and center the BB. Keep the laser offsets and all saved readings.</p>")+'<div class="row"><button id="placeBB">Place BB</button><button id="cancelBB">Cancel</button></div>'),P("cancelBB").onclick=()=>P("dialog").close(),P("placeBB").onclick=()=>{P("dialog").close(),F=j=null,u("place",A)}}}},P("consoleRecord").onclick=()=>{if(V!=="console"||D)return;let A=f();A&&(W.job?.observe(n()),F=A,j=n().objects.bb,s())},document.addEventListener("keydown",A=>{!R||A.repeat||A.ctrlKey||A.metaKey||A.altKey||P("dialog").open||(A.key==="Escape"&&V&&(A.preventDefault(),bt("")),A.key.toLowerCase()===t.interact&&!A.target.matches?.("input,select,textarea")&&(V?bt(""):es($)))});for(let A of U)A.onclick=()=>{a("z",et(n().z+Number(A.dataset.jog),G,C))};for(let A of N)A.onclick=()=>{let H=A.dataset.guide;a(H,!n()[H])};L.onchange=()=>{Number.isFinite(L.valueAsNumber)&&a("z",et(L.valueAsNumber,G,C)),L.value=$t(n().z)};function No(A){let H=Xe(A),se=K.on;if(P("ballControls").hidden=!z(),P("waterControls").hidden=le(),P("consoleMode").disabled=ie()||se,P("factorControls").hidden=!ie(),ie()){let{next:Ne,text:ut}=Ya(g.logs.survey);P("factorText").textContent="Relative to 10 \xD7 10 \xB7 "+ut,P("nextFactor").disabled=se||!H,P("nextFactor").textContent=Ne?"Set "+Ne+" \xD7 "+Ne+" cm \xB7 X = 0":"Restore 10 \xD7 10 cm",P("saveFactors").disabled=!!Ne||se,P("saveFactors").textContent=i.records.get("factors")===ut?"Saved to shift":"Save factors to shift"}if(z()&&(Tt.value=A.g,Tt.disabled=se,P("ballTable").innerHTML=B.table(A,p)),P("consoleMode").value=De||(g.meter?"charge":"signal"),P("consoleMUrow").hidden=!!De||!g.meter,P("driftRow").hidden=De!=="pair",P("consoleDrift").value=$t(A.refDrift??0),P("consoleDrift").disabled=se||!A.objects.water?.detector,P("consoleSurvey").hidden=De!=="survey",P("nextProfile").hidden=ie()||De!=="survey",oe()&&De==="survey"){Ka(P("consoleSurvey"),A,se);let Ne=Hc(g.logs.survey);P("nextProfile").disabled=se||!H||!!A.rot,P("nextProfile").textContent=Ne==null?"Return to 10 \xD7 10 \xB7 X = 0":"Set 10 \xD7 10 \xB7 Next X = "+$t(Ne)+" cm"}P("consoleMU").value=g.mu,P("consoleDepth").value=H?.depth==null?"":$t(H.depth),P("consoleDepth").disabled=se||!H,P("consoleMU").disabled=se;let _t=Be();P("startBeam").disabled=!!_t,P("startBeam").hidden=se,P("stopBeam").hidden=!se,P("waterGuide").hidden=!de()||!re.active,P("waterGuide").hidden||(P("waterGuide").textContent=re.next(A)[1]),P("conditions").textContent=gu(A)?"Simulated \xB7 "+gu(A):"",P("tankMonitor").textContent=H?"Water SSD "+(H.ssd==null?"\u2014":$t(H.ssd)+" cm")+" \xB7 Gantry "+$t(A.g)+"\xB0":"No water setup",P("exposureStatus").textContent=se?"Simulated beam on":_t||"Beam off \xB7 Door closed",P("exposureResult").textContent=K.message;let fe=le()?p.length:g.count(De);P("consoleReview").disabled=!fe||se,P("consoleReview").textContent="Review "+fe}function hp(A){if(P("delivery").hidden=!Q(),P("laserStation").hidden=Q(),P("stationTitle").textContent=te()?.spec.title||(z()?"Winston\u2013Lutz \xB7 mm":oe()?"Delivery \xB7 Water phantom":"Room laser check"),P("consoleDoor").textContent=b.checked?"Close door":"Open door",Q())return No(A);P("laserBrief").hidden=!W.job,W.job&&(P("jobReadings").innerHTML=mu(W.job),P("jobNext").textContent=W.job.next(A)[1]);let H=Wn(A),se=H&&A.laser&&!D;P("consoleViews").innerHTML=H?ul(H,A.laser,"consoleGrid"):"",P("consoleDistance").textContent=se?$t(H.distance)+" mm":"\u2014",P("consoleVector").textContent=H?A.laser?"Laser \u2212 BB (X, Y, Z) \xB7 "+H.residual.map($t).join(" / ")+" mm":"Room lasers are off. Turn them on at the pendant.":"Place the BB on the couch first.",P("consoleRecord").disabled=!se,P("consoleSaved").textContent=F?"Saved to QA log \xB7 "+$t(F.metrics["Distance (mm)"])+" mm":"Esc to leave console"}function pp(A,H,se){if(D=se,P("studies").disabled=!!D||!!V,K.on&&Be())return Ie();Ze.sync(),document.body.classList.toggle("beamOn",K.on),P("beamStatus").textContent=K.on?"Simulated beam on":"Beam off",y.disabled=K.on;let _t=Number.isFinite(A)&&!D;for(let Ui of document.querySelectorAll("[data-act=saveODI]"))Ui.disabled=!_t;for(let Ui of document.querySelectorAll(".noteCount"))Ui.textContent=c.length;if(!R)return;let fe=n(),Ne=He();F&&(!p.includes(F)||fe.objects.bb&&fe.objects.bb!==j)&&(F=j=null),(Ne!=="shelf"||!F)&&(k=!1);let ut=Qd(c,on(fe)),ii=fe.g%360===0&&H===ot.slabs[0],Fi=y.value==="bb",Ji=oe()&&Xe(fe);xe.sync(fe,K.on);let vi=Ji?K.on?["Beam on","Simulated exposure in progress. Stop to interrupt.","console"]:["Delivery",V==="console"?Be()||"Start the simulated beam to log a reading.":"Leave the vault and use the delivery console in Control.","console"]:["Setup","Use the pendant to set up the water phantom and chamber.","pendant"],Bs=de()&&De&&(V==="console"||!tn(fe)),be=de()&&(re.active?re.next(fe):!Bs&&qa(fe)),Je=Fi&&W.job;P("workBoard").textContent=re.active&&de()?"Notebook \xB7 Water QA":W.job?"Notebook \xB7 Morning QA":"Work board";let Mr=Object.keys(fe.carried).length;P("cartButton").hidden=!!V||!!D||!Mr&&!q.parked,P("cartButton").textContent=q.parked?"Parked \xB7 "+Mr:"Cart \xB7 "+Mr,P("shiftLog").hidden=P("workBoard").hidden=!!V||!!D;let[Nn,Sr,wr]=te()?.next(fe,p)||ie()&&Ji&&["Factors","At Control, sample 10, 5, 15 and 20 cm fields at X = 0. Save the ratios.","console"]||z()&&B.next(fe,p)||Je&&Je.next(fe)||be||(oe()?vi:Fi?Ad(Ne,F,k,fe.laser):[ii?["1 of 2","2 of 2","Recorded"][ut]:"Explore",ii?lx(ut,A):"Explore this setup or select solid water with the gantry overhead in Laboratory.","pendant"]);st=wr,P("taskStage").textContent=D?"Inspection":Nn,P("taskHint").textContent=D||Sr,P("bbStatus").textContent=de()?Object.keys(fe.carried).length+" on cart":ih[Ne],P("waterLog").hidden=!oe()||!!D;let Oo=g.count(De);if(P("waterLog").disabled=!Oo||K.on,P("waterLog").textContent="Review "+Oo,P("waterPreset").hidden=y.value!=="water"&&!ie(),P("tripLog").hidden=!(Fi||le())||!!D||K.on,P("tripLog").textContent="QA log "+p.length,P("vaultTask").querySelector("[data-act=odiBook]").hidden=Fi||Q(),P("approach").hidden=!!D,pe()&&(Ft(fe),P("kitUndo").disabled=!Ye.past.length,P("kitRedo").disabled=!Ye.future.length),V==="rack"&&!de())return Ge.sync(fe,V,D||(le()?Sr:"Select a case or use the list. Take the BB for the laser check or other equipment for manual setup."));if(pe())return Ge.sync(fe,V,D||(wr==="pendant"&&V==="rack"?"Kit ready. Leave the rack and go to the couch.":wr==="console"?"Ready. Leave the vault and use the control console.":Sr));if(V==="console")return hp(fe);if(V!=="pendant")return;ln(fe),P("recenterBB").hidden=!(Je&&Je.before&&fe.objects.bb?.morningCheck),P("prepareBall").hidden=!z()||Ne==="shelf",P("bbTransfer").hidden=!!te()||Ne==="shelf"||oe()||z()&&Ne==="carried",P("bbTransfer").textContent=Ne==="carried"?"Place BB on couch":"Collect BB from couch",P("pendantODI").textContent=_t?$t(A)+" cm":"\u2014",P("hitSurface").textContent=(H||"No surface on axis")+" \xB7 SAD "+$t(it)+" cm",document.activeElement!==L&&(L.value=$t(fe.z));for(let Ui of U)Ui.disabled=+Ui.dataset.jog<0?fe.z<=G:fe.z>=C;for(let Ui of N)Ui.setAttribute("aria-checked",fe[Ui.dataset.guide]);let zo=c.at(-1);P("recordStatus").textContent=zo?"Last saved \xB7 "+$t(zo.distance)+" cm":"Esc to put down"}function mp(A){if(!R)return;let H=t.pose,se=Se(),_t=n(),fe=(be,Je)=>{be.textContent!==Je&&(be.textContent=Je)};if(fe(P("vaultTask").querySelector(".zone"),Qa[se]),fe(S,t.inDoorway?"Clear doorway":b.checked?"Door open":"Door closed"),pe())return Ge.draw(A);if(V)return;$="";let Ne=v.clientWidth,ut=v.clientHeight,ii=se==="atrium"&&lu(H);if(we.hidden=!!D||!Re[se]&&!ii,we.hidden||(fe(we,ii?(q.closed.has(ii.id)?"Open ":"Close ")+ii.name+" door":"Room controls"),ii&&q.closed.has(ii.id)&&($="suiteDoor")),ke.hidden=!0,Re[se]&&!D){let be=It(Re[se],13,143);if(Math.hypot(be.x-H.x,be.z-H.z)<165){let Je=new M(be.x,0,be.z).project(A);Math.abs(Je.x)<1&&Math.abs(Je.y)<1&&Math.abs(Je.z)<1&&($="switch",ke.hidden=!1,ke.style.left=et((1+Je.x)*Ne/2,85,Ne-85)+"px",ke.style.top=et((1-Je.y)*ut/2,62,ut-45)+"px",fe(ke.lastElementChild,q.dim.has(se)?"Brighten lights":"Dim lights"))}}let Fi=1/0;for(let be of T){let Je=Es(be);if(E[se]!==be||D&&be!=="door"||be==="door"&&t.inDoorway){Je.hidden=!0;continue}let Mr=be==="pendant"?Jd(H,_t):null,Nn=Mr?.point??tt[be].clone(),Sr=Math.hypot(Nn.x-H.x,Nn.z-H.z),wr=Mr?Mr.near:Sr<=(Re[be]?245:be==="console"||be==="rounds"?185:135);if(be==="rounds"&&Sr>370){Je.hidden=!0;continue}if(Nn.project(A),Je.hidden=Math.abs(Nn.x)>=1||Math.abs(Nn.y)>=1||Math.abs(Nn.z)>=1,Je.hidden)continue;wr&&($=be,Fi=Math.hypot(Nn.x,Nn.y)),Je.style.left=et((1+Nn.x)*Ne/2,98,Ne-98)+"px",Je.style.top=et((1-Nn.y)*ut/2,60,ut-12)+"px",Je.classList.toggle("near",wr);let Oo=Re[be]?.action??{pendant:de()?"Set up equipment":"Use pendant",door:b.checked?"Close door":"Open door",shelf:"Open rack",console:"Use console",rounds:"Today\u2019s rounds"}[be],zo=Re[be]?.name??{pendant:"Couch pendant",door:"Vault door",shelf:"Equipment rack",console:"Console",rounds:"Rounds board"}[be];fe(Je.lastElementChild,wr?Oo:zo+" \xB7 "+$t(Sr/100)+" m")}let Ji=!D&&vd(se,q);if(ce.hidden=!0,Ji&&Math.hypot(Ji.point.x-H.x,Ji.point.z-H.z)<335){let be=Ji.point.project(A);if(Math.abs(be.x)<1&&Math.abs(be.y)<1&&Math.abs(be.z)<1){let Je=Math.hypot(be.x,be.y)<Fi;Je&&($="staff",Fi=Math.hypot(be.x,be.y)),ce.hidden=!1,ce.classList.toggle("near",Je),ce.style.left=et((1+be.x)*Ne/2,68,Ne-68)+"px",ce.style.top=et((1-be.y)*ut/2+36,58,ut-40)+"px",fe(ce.lastElementChild,"Talk to "+Ji.name)}}he.hidden=!0;let vi=q.visit;if(vi&&!D&&qr(vi.x,vi.z)===se&&Math.hypot(vi.x-H.x,vi.z-H.z)<335){let be=new M(vi.x,-15,vi.z).project(A);if(Math.abs(be.x)<1&&Math.abs(be.y)<1&&Math.abs(be.z)<1){let Je=Math.hypot(be.x,be.y)<Fi;Je&&($="visitor",ce.classList.remove("near")),he.hidden=!1,he.classList.toggle("near",Je),he.style.left=et((1+be.x)*Ne/2,68,Ne-68)+"px",he.style.top=et((1-be.y)*ut/2+36,58,ut-40)+"px",fe(he.lastElementChild,"Talk to "+Xr[vi.home][0])}}ke.classList.toggle("near",$==="switch"),P("departmentHud").classList.toggle("talkingRange",$==="staff"||$==="visitor");let Bs=As(st,H.x,b.checked);fe(P("approach"),Bs==="door"&&$==="door"?"Open door":"Go to "+(de()&&Bs==="pendant"?"couch":th[Bs]))}function gp(){ti(!1),Ze.reset(),B.reset(),xe.reset(),q.reset(),i.reset(),i.onHandoff=null,je=!1,ze.reset(),W.reset(),re=new Mo,Object.assign(Ce,wo()),Object.assign(me,fu()),j=F=null,k=!1,De="",y.value="odi",K.message=""}function xp(A){if(!R||document.hidden)return!1;let H=q.advanceDoors(A);if(V||P("dialog").open)return q.lastTick=null,H;let se=Se();Re[se]||se==="atrium"?q.advanceRoutine(A):q.lastTick=null;let _t=q.advance(se,t.pose,A),fe=(Re[se]||se==="atrium")&&q.advanceVisit(t.pose,A);return H||_t||fe}return{interact(){R&&!V&&es($)},back(){V&&bt("")},draw:mp,sync:pp,reset:gp,advanceStaff:xp,interrupt:Ie,cameraStatus:Ze.cameraStatus,get cameras(){return Ze.cameras},get monitor(){return{...Ze.monitor,simulation:Ce,routes:q,shiftMinutes:i.minutes,lastCharge:g.logs.exposures.at(-1)?.charge}},get beamOn(){return K.on},get active(){return R}}}function sh(i,e,t,n){return`<section><details id="detectorPanel" ${i.objects.water.detector?"open":""}>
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
  </details></section>`}function oh(i,e,t){let n=document.getElementById("detectorPanel"),r=m=>document.getElementById(m),s=i.objects.water.detector,{error:o,projection:a,depth:c,raw:l,reference:u,corrected:d}=_s(i),h=(m,g,x)=>{let v=n.querySelector('[data-act="'+m+'"]');v.disabled=g,x&&(v.textContent=x)};h("attachRef",e,s?"Remove":"Mount detector"),h("plugRef",e||!s,s?.connected?"Disconnect":"Connect cable"),h("homeRef",e),h("savePair",e||!!o),h("reviewPairs",!t,"Pairs ("+t+")"),r("refControls").hidden=!s,r("refState").textContent=s?s.connected?a?.open?"In field":"Outside field":"Unplugged":"Optional";let f=o||"Move the chamber in depth. The violet detector stays fixed above the water.";if(r("refHint").textContent!==f&&(r("refHint").textContent=f),!s)return;r("refProjection").textContent=a?a.u.toFixed(2)+" / "+a.v.toFixed(2)+" cm":"\u2014";let p=m=>m==null?"\u2014":m.toFixed(2)+" a.u.";r("refDepth").textContent=c==null?"Moving chamber":"Moving at "+c.toFixed(1)+" cm",r("refMoving").textContent=p(l),r("refFixed").textContent=p(u),r("refCorrected").textContent=p(d)}function ah(i,e,t){return`<p>Each pair is a snapshot in arbitrary units. Corrected signal = moving signal \xD7 100 \xF7 fixed reference. The CSV includes detector positions in the tank and beam\u2019s-eye view.</p>
    ${t(e("exportPairs","Download CSV"),e("clearPairs","Clear pairs"))}
    <table id="samples" class="paired">
      <thead><tr><th>Depth (cm)</th><th>Change</th><th>Moving</th><th>Fixed</th><th>Corrected</th></tr></thead>
      <tbody>${i.map(n=>`<tr><td>${n.depth.toFixed(1)}</td><td>${n.drift.toFixed(1)}%</td>
        <td>${n.raw.toFixed(2)}</td><td>${n.reference.toFixed(2)}</td><td>${n.corrected.toFixed(2)}</td></tr>`).join("")}</tbody>
    </table>`}function ux(i,e,t){return[i.g,i.c,i.rot,i.x,i.y,i.z,e*60,t*60]}function fx(i,e,t){if(!i)return null;let n=e.map((o,a)=>Math.abs(o-i[a])),r=Math.max(...n);if(r<1e-6)return null;let s=n.indexOf(r);return{name:s<2?"Head drive":s<6?"Couch drive":"Imager drive",speed:Math.min(1,r/Math.max(1,t)*7)}}function dx(i,e){if((i.z+140)*(e.z+140)>=0)return!1;let t=(-140-i.z)/(e.z-i.z);return Math.abs(i.x+(e.x-i.x)*t)<85&&i.y+(e.y-i.y)*t<90}function lh(i,e){let{x:t,y:n,z:r}=e;if(!i.positionX)return i.setPosition(t/100,n/100,r/100);i.positionX.value=t/100,i.positionY.value=n/100,i.positionZ.value=r/100}function hx(i,e,t){if(!i.forwardX||!i.upX)return i.setOrientation(e.x,e.y,e.z,t.x,t.y,t.z);for(let n of["X","Y","Z"]){let r=n.toLowerCase();i["forward"+n].value=e[r],i["up"+n].value=t[r]}}var ch={vault:{delay:.045,mix:.16,air:420},maze:{delay:.028,mix:.21,air:290},atrium:{delay:.048,mix:.15,air:430},hall:{delay:.035,mix:.12,air:360},storage:{delay:.017,mix:.07,air:240},simulation:{delay:.034,mix:.12,air:460},planning:{delay:.017,mix:.06,air:340},dosimetry:{delay:.024,mix:.08,air:380},office:{delay:.018,mix:.05,air:320},control:{delay:.021,mix:.06,air:540}};function px(i,e,t){return!t&&e.x!==St&&i.x<St!=e.x<St}function uh(){let i=k=>document.getElementById(k),e=i("sound"),t=i("soundStatus"),n,r,s,o,a,c,l=!1,u=!1,d="vault",h=i("airLevel"),f,p,m,g,x;function v(){let k=ch[d],J=n.currentTime;f.delayTime.setTargetAtTime(k.delay,J,.025),p.gain.setTargetAtTime(k.mix,J,.04),g?.frequency.setTargetAtTime(k.air,J,.1)}function _(){clearTimeout(c),+h.value||(c=setTimeout(()=>n.suspend().catch(()=>{}),1500))}function y(){if(!e.checked||!n||document.hidden)return;let k=+h.value/100;if(k&&!m){let J=n.createBuffer(1,32e3,16e3),Se=J.getChannelData(0);for(let He=0;He<Se.length;He++)Se[He]=Math.random()*2-1;m=n.createBufferSource(),m.buffer=J,m.loop=!0,g=n.createBiquadFilter(),g.frequency.value=ch[d].air,x=n.createGain(),x.gain.value=0,m.connect(g),g.connect(x),x.connect(r),m.start()}x?.gain.setTargetAtTime(k*.14,n.currentTime,.06),k&&n.resume().catch(C),_()}h.oninput=y;let b=new Map,S=new M,T=new M,E=new M,L=i("audioCue");function U(k){t.textContent=l?k:k+" \xB7 basic audio",L.textContent=k,L.hidden=!1,clearTimeout(a),a=setTimeout(()=>{L.hidden=!0},800)}function N(k,J,Se,He){let de=n.createOscillator(),B=n.createBiquadFilter(),z=n.createGain(),xe;l&&k!=="Speaker test"&&(xe=n.createPanner(),xe.panningModel="equalpower",xe.refDistance=3,xe.rolloffFactor=.4,xe.connect(r)),z.gain.value=0,B.frequency.value=850,de.type=J,de.frequency.value=Se,de.connect(B),B.connect(z),z.connect(xe??r),de.start(),b.set(k,{osc:de,filter:B,gain:z,pan:xe,frequency:Se,group:He})}function G(){if(clearTimeout(c),clearTimeout(a),s=null,n){for(let{gain:k}of b.values())k.gain.cancelScheduledValues(0),k.gain.value=0;x&&(x.gain.cancelScheduledValues(0),x.gain.value=0),n.suspend().catch(()=>{})}L.hidden=!0,t.textContent=e.checked?"Suspended":"Muted"}function C(k){e.checked=!1,G(),console.warn("MPVL sound initialization failed",k),n?.close().catch(()=>{}),n=m=g=x=null,b.clear(),t.textContent=k.name==="NotAllowedError"?"Playback blocked. Allow audio in your browser and try again.":"Audio unavailable \xB7 "+k.message}function R(k,J,Se=0){if(!e.checked||!n||document.hidden)return;clearTimeout(c);let He=n;He.state!=="running"?(t.textContent="Starting audio\u2026",He.resume().then(()=>{n===He&&He.state==="running"&&D(k,J,Se)}).catch(C)):D(k,J,Se)}function D(k,J,Se){if(!e.checked||document.hidden)return;let{osc:He,filter:de,gain:B,pan:z,frequency:xe,group:te}=b.get(k),ie=k==="Speaker test",le=ie||k==="Check",Q=+i(te).value/100,oe=n.currentTime,pe=!ie&&(dx(S,J)||u&&px(S,J,i("door").checked)),re=pe?180:te==="instrumentLevel"?2500:650;if(de.frequency.setTargetAtTime(re,oe,.02),z&&lh(z,J),He.frequency.setTargetAtTime(xe*(1+.6*Se),oe,.03),B.gain.cancelScheduledValues(oe),B.gain.setTargetAtTime(Q*(pe?.12:le?.6:.34),oe,.009),B.gain.setTargetAtTime(0,oe+(le?.75:.1),.035),(k==="Intercom"||k==="Emergency stop")&&(He.frequency.setTargetAtTime(k==="Intercom"?740:290,oe+.18,.01),B.gain.setTargetAtTime(Q*.27,oe+.22,.009),B.gain.setTargetAtTime(0,oe+.38,.035)),_(),!Q)return U("Raise the "+(te==="instrumentLevel"?"Instruments":"Equipment")+" slider");if(ie)return U("Speaker test \xB7 direct output");U(k+" \xB7 "+(S.distanceTo(J)/100).toFixed(1)+" m"+(pe?" \xB7 muffled":""))}function $(){if(!e.checked)return G();try{if(!n){let k=window.AudioContext||window.webkitAudioContext;if(!k)throw new Error("Web Audio is disabled or unsupported.");n=new k;let J=n.listener;l=!!(n.createPanner&&J&&(J.positionX||J.setPosition)&&(J.forwardX&&J.upX||J.setOrientation)),r=n.createGain(),r.gain.value=.45,r.connect(n.destination),f=n.createDelay(.1),p=n.createGain(),p.gain.value=0,r.connect(f),f.connect(p),p.connect(n.destination),N("Head drive","triangle",87,"motorLevel"),N("Couch drive","triangle",66,"motorLevel"),N("Imager drive","triangle",112,"motorLevel"),N("Door","triangle",55,"motorLevel"),N("Connector","triangle",345,"instrumentLevel"),N("Pump","triangle",96,"motorLevel"),N("Placement","sine",175,"motorLevel"),N("Simulated beam on","triangle",535,"instrumentLevel"),N("Intercom","sine",610,"instrumentLevel"),N("Emergency stop","triangle",380,"instrumentLevel"),N("Reading","sine",720,"instrumentLevel"),N("Speaker test","sine",490,"instrumentLevel"),N("Check","sine",490,"instrumentLevel")}v(),y(),F(),t.textContent="Ready",n.resume().catch(C)}catch(k){C(k)}}function V(k){if(!(!k.isTrusted||document.hidden)){e.checked&&!n&&$();for(let J of st)document.removeEventListener(J,V,!0)}}let st=["pointerdown","keydown","click"];for(let k of st)document.addEventListener(k,V,!0);e.onchange=$,i("speakerTest").onclick=()=>{e.checked?R("Speaker test",new M):t.textContent="Enable sound to test"},i("testSound").onclick=()=>{e.checked?R("Check",new M):t.textContent="Enable sound to test"},document.addEventListener("visibilitychange",()=>{document.hidden?G():e.checked&&(t.textContent="Ready",y())});function F(){l&&(lh(n.listener,S),hx(n.listener,T,E))}function j(k,J,Se,He,de,B){S.copy(k.position),k.getWorldDirection(T),E.set(0,1,0).applyQuaternion(k.quaternion),u=B;let z=u?qr(S.x,S.z):"vault";if(z!==d&&(d=z,n&&v()),!e.checked||!n||document.hidden)return;F();let xe=ux(J,Se,He),te=fx(s,xe,de-o);if(s=xe,o=de,!te)return;let ie=te.name==="Head drive"?Br(J):te.name==="Couch drive"?new M(0,-10,100).applyMatrix4(ci(J)):new M(0,0,-65);R(te.name,ie,te.speed)}return{frame:j,forget(){s=null},odi:k=>R("Reading",To(k)),reading:k=>R("Reading",gt(k,"chamber")),door:()=>R("Door",tt.door),equipment(k,J){if(J==="take"||J==="return")return R("Placement",tt.shelf);let Se=k.objects.water?gt(k,"water"):new M;if(["connect","disconnect","plug","unplug"].includes(J))return R("Connector",Se,J==="connect"||J==="plug"?1:0);if(J==="fill"||J==="drain")return R("Pump",Se,J==="fill"?1:0);R(J==="read"?"Reading":"Placement",Se)},transfer:k=>R("Placement",["take","return"].includes(k)?tt.shelf:new M),intercom:()=>R("Intercom",tt.console),emergency:k=>R("Emergency stop",k==="console"?tt.console:new M(-68,-28,130)),beamStart:()=>R("Simulated beam on",tt.console),consoleReading:()=>R("Reading",tt.console),placement:k=>R("Placement",gt(k,k.active))}}function mx(i,e,t,n){let r=new io;r.setFromCamera(e,i);let{ray:s}=r;if(Math.abs(s.direction.y)<.035)return null;let o=new ai(new M(0,1,0),-gt(t,n).y),a=s.intersectPlane(o,new M);if(!a)return null;let c=a.applyMatrix4(ci(t).invert());return{x:c.x,y:-c.z}}function xu(i,e,t,n=.1){i.x=et(Math.round(e/n)*n,-25,25),i.y=et(Math.round(t/n)*n,-100,50),i.x=Number(i.x.toFixed(1)),i.y=Number(i.y.toFixed(1))}function fh(i,e){let t=document.getElementById("grip"),n=document.getElementById("scene"),r,s,o=null,a=[],c=[];function l(){o=s=null,a.length=c.length=0,t.hidden=!0}function u(){for(let[v,_]of[["undo",a],["redo",c]]){let y=document.querySelector('[data-place="'+v+'"]');y&&(y.disabled=!_.length)}}function d(v){["x","y","r"].every(_=>o[_]===v[_])||(a.push(v),a.length>50&&a.shift(),c.length=0)}let h=()=>({x:o.x,y:o.y,r:o.r});function f(v){let _=i();if(v==="toggle")o?l():o=_.objects[_.active];else if(o){let y=h();if(v==="undo"||v==="redo"){let[b,S]=v==="undo"?[a,c]:[c,a];b.length&&(S.push(y),Object.assign(o,b.pop()))}else v==="snap"&&xu(o,0,0),v==="turn"&&(o.r=(o.r+270)%360-180),d(y)}e()}function p(v){if(r=v,!o)return;let _=i(),y=gt(_,_.active).project(v);t.hidden=Math.abs(y.z)>1||Math.abs(y.x)>.98||Math.abs(y.y)>.98,t.style.left=(y.x+1)*50+"%",t.style.top=(1-y.y)*50+"%",t.textContent=ot[_.active][0]+" \xB7 "+o.x.toFixed(1)+" / "+o.y.toFixed(1)}function m(v){let _=n.getBoundingClientRect();return mx(r,{x:2*(v.clientX-_.left)/_.width-1,y:1-2*(v.clientY-_.top)/_.height},i(),i().active)}t.onpointerdown=v=>{if(!o||s)return;let _=m(v);if(!_){t.textContent="Tilt view or use arrows";return}t.setPointerCapture(v.pointerId),s={start:_,before:h(),id:v.pointerId}},t.onpointermove=v=>{if(!s||s.id!==v.pointerId)return;let _=m(v);_&&(xu(o,s.before.x+_.x-s.start.x,s.before.y+_.y-s.start.y,v.shiftKey?1:.1),e(!0))},t.onlostpointercapture=()=>{s&&(d(s.before),s=null,e())},t.onkeydown=v=>{if(!o||!v.key.startsWith("Arrow"))return;v.preventDefault(),v.stopPropagation();let _=h(),y=v.shiftKey?1:.1;xu(o,o.x+y*((v.key==="ArrowRight")-(v.key==="ArrowLeft")),o.y+y*((v.key==="ArrowUp")-(v.key==="ArrowDown"))),d(_),e()};function g(){return`<div id="positionTool">
      <button class="action" data-place="toggle">Position in vault</button>
      <div id="moves" hidden>
        <p>Drag the mint handle on the horizontal plane or focus it and use arrow keys. Shift steps by 1 cm. Readout is local X / Y in cm.</p>
        <div class="row"><button data-place="snap">Center</button><button data-place="turn">Turn 90\xB0</button></div>
        <div class="row"><button data-place="undo">Undo</button><button data-place="redo">Redo</button></div>
      </div>
    </div>`}function x(v){let _=document.querySelector('[data-place="toggle"]');_&&(v&&l(),_.disabled=v,_.textContent=o?"Finish positioning":"Position in vault",document.getElementById("moves").hidden=!o,u())}return{panel:g,draw:p,reset:l,sync:x,act:f}}function dh(i=0,e=0,t=.18){let n=Math.hypot(i,e);if(!Number.isFinite(n)||n<=t)return[0,0];let r=(Math.min(1,n)-t)/((1-t)*n);return[i*r,e*r]}function gx(i,e="auto",t=.18){let n=e==="separate"||e==="auto"&&i.mapping!=="standard"&&i.axes.length>=6,r=i.axes,s=i.buttons.map(a=>a.pressed||a.value>.6);!i.mapping&&r.length>=8&&(s[12]=r[7]<-.6,s[13]=r[7]>.6,s[14]=r[6]<-.6,s[15]=r[6]>.6);let o=n?3:2;return{move:dh(r[0],r[1],t),look:dh(r[o],r[o+1],t),buttons:s}}var xx=["\xD7","\u25CB","\u25A1","\u25B3","L1","R1","L2","R2","Share","Options","L3","R3","\u2191","\u2193","\u2190","\u2192","PS","Touchpad"],ht=i=>document.getElementById(i),Co=i=>i&&i.getClientRects().length&&!i.disabled&&!i.closest("[hidden]");function vx(i,e){if(i.matches("select")){let t=[...i.options].filter(r=>!r.disabled),n=t[t.indexOf(i.selectedOptions[0])+e];if(!n)return;i.value=n.value}else if(i.matches("input[type=range],input[type=number]")&&i.step!=="any")e>0?i.stepUp():i.stepDown();else return;for(let t of["input","change"])i.dispatchEvent(new Event(t,{bubbles:!0}))}function hh(i,e){let t=ht("padEnabled"),n=ht("padStatus"),r=0,s,o,a,c;function l(p){n.textContent!==p&&(n.textContent=p)}function u(p){c?.classList.remove("padFocus"),c=p,p&&(p.focus({preventScroll:!0}),p.scrollIntoView({block:"nearest"}),p.classList.add("padFocus"))}function d(){cancelAnimationFrame(r),r=0,o=s=a=void 0,u(null)}function h(){if(d(),!t.checked)return l("Off");if(!navigator.getGamepads)return l("Gamepad API unavailable here.");if(document.hidden||!document.hasFocus())return l("Paused \xB7 Focus the lab");r=requestAnimationFrame(f)}function f(p){let m;try{m=Array.from(navigator.getGamepads()).find(U=>U?.connected&&U.axes.length>=4&&U.buttons.length>=4)}catch{return d(),l("Controller access blocked by the browser.")}if(!m)return d(),l("Waiting \xB7 Press a controller button");r=requestAnimationFrame(f);let{move:g,look:x,buttons:v}=gx(m,ht("padAxes").value,+ht("padZone").value),_=ht("dialog").open,y=!ht("studio").hidden,b=ht("padTest");if(y&&ht("padSettings").open&&!_){let U=G=>G.map(C=>C.toFixed(1)).join(" / "),N=v.flatMap((G,C)=>G?[xx[C]??String(C)]:[]);l("Connected \xB7 "+(m.mapping||"raw")+" \xB7 L "+U(g)+" \xB7 R "+U(x)+(b.checked?" \xB7 "+(N.join(" ")||"No buttons"):""))}else b.checked=!1;let S=Math.min(.1,(p-(s??p))/1e3);s=p;let T=o;if(o=v,!T||a!==m.index){a=m.index;return}let E=U=>v[U]&&!T[U];if(b.checked){E(1)&&(b.checked=!1);return}let L=_?ht("dialog"):y?ht("studio"):i.held?["pendant","kitPanel","consolePanel"].map(ht).find(Co):null;if(c&&(!Co(c)||!(L??ht("vaultTask")).contains(c))&&u(null),E(1)){u(null),_?ht("dialog").close():y?ht("tools").click():i.held&&e.back();return}if(!_&&E(9)){u(null),ht("tools").click();return}if(!L&&!e.active&&!i.pose&&E(0))return ht("departmentMode").click();if(E(12)||E(13)){let U=L??(e.active?ht("vaultTask"):null);if(!U)return;let N=[...U.querySelectorAll("button,summary,select,input,textarea")].filter(Co);if(!N.length)return;let G=N.indexOf(c);u(N[(G<0?E(13)?0:N.length-1:G+(E(13)?1:-1)+N.length)%N.length]);return}if(E(14)||E(15)){c&&vx(c,E(15)?1:-1);return}if(c&&E(0)){c.matches("button,summary,input[type=checkbox]")&&c.click();return}if(L){x[1]&&((L.id==="consolePanel"?ht("desk"):L).scrollTop+=x[1]*S*420);return}if(e.active){if(E(0))return e.interact();if(E(3))return ht("map").click();if(E(4)&&Co(ht("shiftLog")))return ht("shiftLog").click();if(E(5)&&Co(ht("approach")))return ht("approach").click()}i.pose&&(E(2)&&ht("stance").click(),(g.some(Boolean)||x.some(Boolean))&&(u(null),i.drive(g,x,S,+ht("padSpeed").value)))}t.onchange=h;for(let p of["focus","gamepadconnected","gamepaddisconnected"])window.addEventListener(p,h);window.addEventListener("blur",d),document.addEventListener("visibilitychange",h),document.addEventListener("pointerdown",()=>u(null)),document.addEventListener("keydown",()=>u(null))}function ph(i){let e=i.toLowerCase();if(!/^[a-z0-9]{6}$/.test(e)||new Set(e).size!==6)return null;let[t,n,r,s,o,a]=e;return{move:[t,n,r,s],crouch:o,interact:a,label:(r+t+s+n).toUpperCase()}}function mh(i){let e=o=>document.getElementById(o),t=e("layout"),n=[...e("customKeys").querySelectorAll("input")],r=ph("adwsce");function s(){i();let o=t.value==="custom";e("customKeys").hidden=!o;let a=ph(o?n.map(l=>l.value).join(""):t.value+"ce");if(e("keyStatus").textContent=a?"Changes apply for this session.":"Use six different letters or digits. Your last valid keys are still active.",!a)return;r=a,e("walkKeys").textContent=r.label;let c=r.interact.toUpperCase();for(let l of document.querySelectorAll(".stationTarget kbd, #actionKey"))l.textContent=c;e("stance").title="Toggle crouch ("+r.crouch.toUpperCase()+")",document.body.classList.contains("department")&&e("scene").setAttribute("aria-label","Department. Walk or select a station on the map. Press "+c+" to interact.")}t.onchange=s;for(let o of n)o.onfocus=()=>o.select(),o.oninput=s;return s(),()=>r}function gh(i,e,t,n,r,s,o){return{x:i,y:e,z:t,fov:o,department:!0,yaw:Math.atan2(n-i,t-s),pitch:Math.atan2(r-e,Math.hypot(n-i,s-t))}}var dl=[gh(-334,147,372,50,-22,52,54),gh(294,106,180,0,-12,25,40)],Eo=[191,124],hl=class{key="";lastMotion=-1/0;frames=0;constructor(e){this.draw=e}update(e,t,n,r,s,o,a,c){if(!e){this.key="";return}let l=n!==+t.mv||r!==+t.kv,u=JSON.stringify([t,o,a,s.beamOn,s.staffInside,s.vaultStop,!!e[1]]),d=this.key!==u;if(!(!d&&this.m===n&&this.k===r)&&!(!d&&l&&c-this.lastMotion<125)){for(let h=0;h<dl.length;h++)e[h]&&(this.draw(e[h],dl[h],t,n,r,s,o,a),this.frames++);this.lastMotion=c,this.key=u,this.m=n,this.k=r}}};var xh=270;function Ro(i,e,t,n,r=!1,s){let o=s?.parked;if(o&&Math.hypot(i-o.x,e-o.z)<62)return"Parked cart";if(i>366&&n!==void 0)return wd(i,e,n,s);if(r&&Math.hypot(i-Eo[0],e-Eo[1])<45)return"Vault staff";if(i>366||i<-426||e<-345||e>540)return"Wall";if(i<-170&&e<-295||i>170&&e>490)return"Storage";if(Math.abs(i)<138&&e>-240&&e<-50)return"Gantry";if(Math.abs(i)<(t.kv||t.mv?185:145)&&e>=-50&&e<72)return"Treatment head and arms";let a=Math.cos(t.rot*ae),c=Math.sin(t.rot*ae),l=i*a-e*c,u=i*c+e*a;if(Math.hypot(l-jr[0],u-jr[2])<24)return"Couch pendant";if(Math.abs(l)<60&&Math.abs(u-115)<60)return"Couch base";if(Math.abs(l-t.x)<48&&Math.abs(u+t.y-52)<136)return"Couch";for(let d in t.objects){let h=t.objects[d],[,f,,p]=ot[d],m=l-t.x-h.x,g=u+t.y+h.y,x=h.r*ae,v=Math.cos(x),_=Math.sin(x),y=m*v-g*_-(d==="chamber"?6.5:0),b=m*_+g*v;if(Math.hypot(Math.max(0,Math.abs(y)-f/2),Math.max(0,Math.abs(b)-p/2))<22)return"Equipment"}return""}function yx(i,e,t,n,r,s=!1,o){let a=t*Math.cos(i.yaw)+n*Math.sin(i.yaw),c=t*Math.sin(i.yaw)-n*Math.cos(i.yaw),l=Math.max(1,Math.ceil(Math.hypot(a,c)/5)),u="";for(let d=0;d<l;d++){let h=Ro(i.x+a/l,i.z,e,r,s,o);h||(i.x+=a/l);let f=Ro(i.x,i.z+c/l,e,r,s,o);f||(i.z+=c/l),u=h||f}return u}function bx(i,e,t=!1){let n=To(i);for(let r of[22,45,0,65,-25,-50,80,-75]){let s=(r+i.rot)*ae,o=n.x-90*Math.cos(s),a=n.z+90*Math.sin(s);if(!Ro(o,a,i,void 0,t))return{x:o,z:a,yaw:Math.atan2(n.x-o,a-n.z),pitch:Math.atan2(n.y-e,90)}}return null}var vh=()=>({x:-205,z:240,yaw:.707,pitch:-.12}),vu=()=>({x:-279,z:315,yaw:.79,pitch:-.19,department:!0});function yh(i,e,t,n={}){let r=F=>document.getElementById(F),s=new Set,o={...el("console",35.5),y:35.5,yaw:-1.51,pitch:0,fov:66,department:!0},a=()=>h?r("door").checked:void 0,c=()=>h&&n.staffInside,l=vh(),u=vu(),d=!1,h=!1,f=!1,p=!1,m=0,g=()=>{s.clear(),m=0},x=(F,j)=>{l.yaw+=F,l.pitch=et(l.pitch-j,-1.42,1.42),t(!0)};function v(){l.height=+r("eyeHeight").value,l.y=ge+(l.crouch?98:l.height),l.fov=+r("walkFov").value,r("stance").textContent=l.crouch?"Stand":"Crouch",r("walkInfo").textContent=Math.round(l.y-ge)+" cm \xB7 "+l.fov+"\xB0",t()}let _=!1,y=!1;function b(){if(!(!d||p||r("dialog").open||document.hidden||!document.hasFocus()))try{i.requestPointerLock()?.catch(S)}catch{S()}}function S(){r("lock").textContent="Lock mouse",r("walkInfo").textContent=y?"Move to resume mouse lock":"Mouse unlocked \xB7 drag to look"}function T(F,j=!0){F&&E(),p=F,!F&&j&&L()}function E(){_||=document.pointerLockElement===i||y,y=!1,U()}function L(){!_||p||r("dialog").open||(_=!1,y=!0,navigator.userActivation?.isActive===!1?S():b())}function U(){g(),document.pointerLockElement===i&&document.exitPointerLock()}function N(F){if(F===h)return;F&&(f=d),_=y=!1,U(),p=!1,h=F;let j=l;l=u,u=j,r("eyeHeight").value=l.height??j.height??r("eyeHeight").value,r("walkFov").value=l.fov??j.fov??r("walkFov").value,G(F||f)}function G(F){d=F,g(),F||(_=y=!1,U()),r("walkBar").hidden=!F,r("walk").textContent=F?"Exit walk":"Walk",r("walk").setAttribute("aria-pressed",F),r("view").closest("label").hidden=F,r("fit").hidden=F,r("viewport").classList.toggle("walking",F),F&&i.focus({preventScroll:!0}),v()}v(),r("layout").onchange=g,r("walk").onclick=()=>{h||G(!d)},r("stance").onclick=()=>{l.crouch=!l.crouch,v()},r("eyeHeight").oninput=r("walkFov").oninput=v,r("lock").onclick=b,document.addEventListener("pointerlockerror",S),document.addEventListener("pointerlockchange",()=>{let F=document.pointerLockElement===i;if(r("lock").textContent=F?"Esc to unlock":"Lock mouse",!F)return g();if(!d||p||r("dialog").open||document.hidden||!document.hasFocus())return U();y=!1,r("walkInfo").textContent=Math.round(l.y-ge)+" cm \xB7 "+l.fov+"\xB0"}),document.addEventListener("mousemove",F=>{d&&!p&&document.pointerLockElement===i&&x(F.movementX*.003,F.movementY*.003)});let C=mh(g),R=()=>[...C().move,"arrowleft","arrowright","arrowup","arrowdown"];document.addEventListener("keydown",F=>{if(!d||p||F.ctrlKey||F.metaKey||F.altKey||document.querySelector("dialog[open]"))return;if(F.key==="Escape"&&(y=!1),!h&&F.key==="Escape"&&!document.pointerLockElement)return G(!1);if(F.target.matches?.("input,select,textarea"))return;let j=F.key.toLowerCase();j===C().crouch&&!F.repeat&&r("stance").click(),R().includes(j)&&(F.preventDefault(),y&&!F.repeat&&(y=!1,b()),s.add(j),t(!0))}),document.addEventListener("keyup",F=>s.delete(F.key.toLowerCase()));function D(){_=y=!1,g()}window.addEventListener("blur",D),window.addEventListener("pagehide",D),document.addEventListener("visibilitychange",D),document.addEventListener("focusin",F=>{F.target.matches?.("input,select")&&g()});function $(F,j){let k=yx(l,e(),F,j,a(),c(),n.routes);r("walkInfo").textContent=k||Math.round(l.y-ge)+" cm \xB7 "+l.fov+"\xB0"}for(let F of document.querySelectorAll("[data-step]"))F.onclick=()=>{let[j,k]=F.dataset.step.split(",").map(Number);$(j*15,k*15),t()};function V(F){if(!d)return!1;if(Ro(l.x,l.z,e(),a(),c(),n.routes)&&(l.x=-205,l.z=240,r("walkInfo").textContent="Repositioned"),p||!s.size||document.hidden||document.querySelector("dialog[open]"))return g(),!1;let j=m?Math.min(.1,(F-m)/1e3):1/60;m=F;let[k,J,Se,He,de,B,z,xe]=R().map(ie=>Number(s.has(ie))),te=j*xh/Math.max(1,Math.hypot(J-k,Se-He));return $((J-k)*te,(Se-He)*te),l.yaw+=(B-de)*j*1.6,l.pitch=et(l.pitch+(z-xe)*j*1.2,-1.42,1.42),!0}function st(){let F=e();return n.routes?.parked??Cd(l,(j,k)=>Ro(j,k,F,a(),c(),n.routes))}return{cart:st,drive([F,j],[k,J],Se,He){if(!d||p)return;let de=Se*xh;$(F*de,-j*de),x(k*He*Se,J*He*Se*.8)},startShift(){h||(u={...vu(),...el("office",35.5)})},get interact(){return C().interact},get pose(){return d?l:null},get view(){let F=h&&r("roomPanel")?.dataset;if(F?.room&&i.clientWidth>760)return Od(F.room,F.view);if(h&&r("simulationView")&&i.clientWidth>760){let j=i.clientWidth/i.clientHeight;return{...It(Re.simulation,270,0),y:16,yaw:.34,pitch:-.14,fov:Math.min(61,76/j),department:!0}}if(p==="rack"||p==="bench")return jd(p,e(),i.clientWidth,i.clientHeight);if(d&&h&&!p&&n.routes?.parked){let j=n.routes.parked;return{...l,cart:l.x<St==j.x<St?j:null}}if(d&&h&&!p&&Object.keys(e().carried).length){let j=st();return j&&r("cartContents")?{...l,cart:j,yaw:j.yaw,y:ge+154,pitch:-.69,fov:65}:{...l,cart:j}}return p==="console"?o:d?l:null},advance:V,stop:g,suspend:E,resume:L,department:N,get inDoorway(){let F=h?l:u;return ru(F.x,F.z)},get held(){return!!p},hold:T,approach(F="pendant"){F=As(F,l.x,a());let j=F==="pendant"?bx(e(),l.y,c()):el(F,l.y,l.x);if(j){if(h&&n.routes)for(let k of[di(l.x,l.z)?.id,F])Re[k]&&(n.routes.closed.delete(k),n.routes.sliding.delete(k));g(),Object.assign(l,j),i.focus({preventScroll:!0}),t()}},exit(){d&&G(!1)},drag(F,j){!p&&!document.pointerLockElement&&x(F*.004,j*.004)},reset(){N(!1),l=vh(),u=vu(),G(!1)}}}function _x(i){if(!i.length)return"Move camera to sample";let e=[...i].sort((r,s)=>r-s),t=i.reduce((r,s)=>r+s,0)/i.length,n=r=>e[Math.ceil(r*e.length)-1].toFixed(1);return(1e3/t).toFixed(1)+" FPS \xB7 "+t.toFixed(1)+` ms avg
P95 / P99  `+n(.95)+" / "+n(.99)+" ms"}function bh(i,e,t){let n=h=>document.getElementById(h),r=n("studio"),s=n("stats"),o,a,c=0,l=0,u=[];function d(){u.length=c=l=0,o=void 0,clearTimeout(a),e.enabled=n("diagnostics").checked&&!r.hidden,s.hidden=!e.enabled,t()}return n("tools").onclick=()=>{r.hidden=!r.hidden,n("tools").setAttribute("aria-expanded",!r.hidden),d()},n("profile").onchange=h=>{e.profile=h.target.value,d()},n("diagnostics").onchange=d,n("rendererMode").addEventListener("change",d),(h,f)=>{if(!e.enabled)return;c++,h>o&&h-o<500&&u.push(h-o),u.length>120&&u.shift(),o=h;function p(m){let g=e.textures;s.textContent=[i.dataset.renderer+" \xB7 "+e.profile+" \xB7 "+i.width+"\xD7"+i.height,m+" \xB7 "+c+" frames",_x(u),"CPU draw  "+f.toFixed(1)+" ms","GPU       "+(e.gpu==null?"\u2014":e.gpu.toFixed(1)+" ms"),e.calls+(g?" calls":" batches")+" \xB7 "+e.triangles+" triangles",e.visible+" meshes \xB7 "+e.geometries+" geometries",e.textures+" textures"+(g?" \xB7 ~"+(e.bytes/1048576).toFixed(1)+" MiB GPU*":""),...e.feedFrames?["Vault cameras \xB7 "+e.feedFrames+" views drawn (CPU)"]:[],...g?["* Mesh buffers + depth mask"]:[]].join(`
`)}(!l||h-l>200)&&(p("Active"),l=h),clearTimeout(a),a=setTimeout(()=>p("Idle"),500)}}var X={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var yu=["svg",X,[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]]];var bu=["svg",X,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];var _u=["svg",X,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];var Mu=["svg",X,[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]]];var Su=["svg",X,[["path",{d:"m6 9 6 6 6-6"}]]];var pl=["svg",X,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]]];var wu=["svg",X,[["path",{d:"m20.9 18.55-8-15.98a1 1 0 0 0-1.8 0l-8 15.98"}],["ellipse",{cx:"12",cy:"19",rx:"9",ry:"3"}]]];var Au=["svg",X,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]]];var Tu=["svg",X,[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]]];var Cu=["svg",X,[["path",{d:"m21 21-6-6m6 6v-4.8m0 4.8h-4.8"}],["path",{d:"M3 16.2V21m0 0h4.8M3 21l6-6"}],["path",{d:"M21 7.8V3m0 0h-4.8M21 3l-6 6"}],["path",{d:"M3 7.8V3m0 0h4.8M3 3l6 6"}]]];var Eu=["svg",X,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Ru=["svg",X,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Pu=["svg",X,[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]]];var ml=["svg",X,[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]]];var Po=["svg",X,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];var Iu=["svg",X,[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Lu=["svg",X,[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]];var Du=["svg",X,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var Fu=["svg",X,[["path",{d:"M5 12h14"}]]];var Uu=["svg",X,[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]]];var ku=["svg",X,[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]]];var Bu=["svg",X,[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]]];var Nu=["svg",X,[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"}],["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]]];var Ou=["svg",X,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];var zu=["svg",X,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}]]];var Vu=["svg",X,[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"}],["path",{d:"m2.3 2.3 7.286 7.286"}],["circle",{cx:"11",cy:"11",r:"2"}]]];var Hu=["svg",X,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var gl=["svg",X,[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"}]]];var Gu=["svg",X,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var Wu=["svg",X,[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]]];var Xu=["svg",X,[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]]];var qu=["svg",X,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 9h.01"}]]];var $u=["svg",X,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 12h10"}]]];var ju=["svg",X,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Yu=["svg",X,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var Zu=["svg",X,[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]]];var xl=["svg",X,[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]]];var Ju=["svg",X,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];var Ku=["svg",X,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];function _h(i,e,t){if(![i,e,t].every(a=>Number.isFinite(a)&&Number.isInteger(a*10)))return{error:"Enter all three settings in increments of 0.1 cm."};if(Math.min(i,e)<0||Math.max(i,e)>dt)return{error:"Choose depths from 0 to "+dt+" cm."};if(t<=0||t>dt)return{error:"Choose a step from 0.1 to "+dt+" cm."};if(i===e)return{error:"Choose different start and end depths."};let n=Math.sign(e-i),r=Math.abs(e*10-i*10),s=t*10,o=[];for(let a=0;a<r;a+=s)o.push((i*10+n*a)/10);return o.push(e),{depths:o,shortLastStep:r%s!==0}}var vl=class{status="idle";depths=[];count=0;timer=null;constructor(e,t){this.acquire=e,this.refresh=t}get active(){return this.status==="running"||this.status==="paused"}start(e){this.active||!e?.length||(this.depths=e,this.count=0,this.status="running",this.tick())}tick(){this.status==="running"&&(this.acquire(this.depths[this.count])?++this.count===this.depths.length?this.status="complete":this.timer=setTimeout(()=>this.tick(),350):this.status="stopped",this.refresh())}pause(){this.status==="running"&&(clearTimeout(this.timer),this.status="paused",this.refresh())}resume(){this.status==="paused"&&(this.status="running",this.tick())}stop(){clearTimeout(this.timer),this.status="stopped",this.refresh()}reset(){clearTimeout(this.timer),this.status="idle",this.depths=[],this.count=0}};var ef=i=>(Math.abs(i)<.005?0:i).toFixed(2),Qu=(i,e,t)=>`<option value="${i}" ${i===t?"selected":""}>${e}</option>`;function Mh(i,e){return`<div class="qaMenu"><select id="procedure" aria-label="QA procedure">
    ${Qu("laser","Room laser check",i)}
    ${Object.entries(Sn).map(([t,n])=>Qu(t,n.title,i)).join("")}
    </select><button class="border" data-act="logQA">Log (${e})</button></div>`}function Sh({id:i,values:e,hidden:t,seed:n},r,s,o){let{inputs:a,task:c}=Sn[i];function l([d,h]){return h.options?`<label class="line setting">${h.label}<select data-setting="${d}">${h.options.map(f=>Qu(f,f,e[d])).join("")}</select></label>`:r("test."+d,h.label,h.min,h.max,h.unit,!1,h.step)}let u=Object.entries(a);return`<section class="bench">
    <p class="qaNote">Practice setup \xB7 Leave QA to restore your vault.</p>
    <p>${c}</p>
    <div id="instrument"></div>
    ${o(s("saveQA","Record"),t?s("revealQA","Reveal"):n?"":s("faultQA","Add fault"),n?"":s("resetQA","Reset test"))}
    ${t?"<p>One error is hidden. Change the setup to investigate, then reveal the setting.</p>":""}
    ${u.filter(([,d])=>d.fault==null).map(l).join("")}
    ${t?"":(n?"":s("hiddenQA","Try a hidden error","action"))+"<h3>Simulated errors</h3>"+u.filter(([,d])=>d.fault!=null).map(l).join("")}
  </section>`}function wh({id:i,values:e,result:t}){return`<div class="qaNote">Synthetic QA \xB7 Training only</div>
    ${ja(i,e,t)}
    ${Object.entries(t.metrics).map(([n,r])=>`<div class="line">${n}<output>${ef(r)}</output></div>`).join("")}`}function Ah({id:i,values:e,result:t,hidden:n,seed:r,index:s}){let{title:o,inputs:a}=Sn[i],c=Object.entries(e).filter(([u])=>!n||a[u].fault==null).map(([u,d])=>[a[u].label,d,a[u].unit].filter(h=>h!==void 0).join(" "));r&&c.unshift("Set "+r+" station "+(s+1)),n&&c.push("Hidden error");let l=c.join(" \xB7 ");return{title:o,setup:l,metrics:{...t.metrics}}}function Th(i,e,t){return i.length?t(e("csvQA","Download CSV"),e("clearQA","Clear log"))+i.map(({title:n,setup:r,metrics:s},o)=>`<article><h3>${o+1}. ${n}</h3><p>${r}</p>${Object.entries(s).map(([a,c])=>`<div class="line">${a}<output>${ef(c)}</output></div>`).join("")}</article>`).reverse().join(""):"<p>Record a reading in a QA exercise to compare setups here.</p>"}function Ch(i){let e=["record,synthetic_procedure,setup,metric,value"];return i.forEach(({title:t,setup:n,metrics:r},s)=>{for(let[o,a]of Object.entries(r))e.push([s+1,t,n,o,ef(a)].map(c=>'"'+String(c).replaceAll('"','""')+'"').join(","))}),e.join(`\r
`)+`\r
`}function tf(i,e=null){let t=i[0]?.pdd!=null,n=i[0]?.mu!=null,r=t?"PDD (%)":n?"Charge (nC/MU)":"Signal (a.u.)",s=t?100:n?Oc:250,o=u=>32+8.5*u,a=u=>129-100*u/s,l=(n?[...new Map(i.map(u=>[u.depth,u])).values()].sort((u,d)=>u.depth-d.depth):i).map(({depth:u,reading:d,pdd:h})=>{let f=h??d;return{x:o(u),y:a(f),title:u.toFixed(1)+" cm \xB7 "+f.toFixed(n&&!t?5:1)}});return`<svg class="plot" viewBox="0 0 302 168" role="img" aria-label="Synthetic ${r} by depth, ${l.length} recorded depths">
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
  </svg>`}function Fn(i,e,t,n){let r=i*i/(t*t)+e*e/(n*n);return 1/(1+r*r)}function Eh(i,e,t,n){let r=i-Math.round(i/180)*180,s=e-Math.round(e/195)*195,o=.94+.115*Fn(r,s,74,85);if(e>=-745&&i<1005)return o;if(e>=-745)return o-.34*Fn(i-1155,e-55,80,135)-.38*Fn(i-1510,e+420,78,164)-.29*Fn(i-1104,e-139,40,34);n&&(o-=.36*Fn(i-n.x,e-n.z,39,39));let a=di(i,e);if(!a)return o-.44*Fn(i-wn.x,e-wn.z,175,175)-.32*Fn(i-1945,e+802,320,55)-.32*Fn(i-991,e+1276,200,55);let{u:c,v:l}=fi(a,i,e),u=a.id==="simulation",d=t?.[a.index]??0;return o-(n?.home===a.id?0:.36*Fn(c-Si(d),l-wi(d),41,36))-.29*Fn(c-607,l-218,39,36)-.36*Fn(c-225,l+258,106,56)-(u?.39*Fn(c-443,l,132,99):.35*Fn(c-578,l,94,160))}var Rh=`
uniform vec4 staffSteps;
uniform vec3 visitor;
float pool(vec2 delta, vec2 size) {
  vec2 uv = delta/size;
  float a = dot(uv,uv);
  return 1./(1.+a*a);
}
float roomLightAt(float light, vec2 q, float t, bool sim) {
  return light-(t<0.?0.:.36*pool(q-mix(vec2(372.,-132.),vec2(462.,-180.),t),vec2(41.,36.)))-.29*pool(q-vec2(607.,218.),vec2(39.,36.))
    -.36*pool(q-vec2(225.,-258.),vec2(106.,56.))
    -(sim ? .39*pool(q-vec2(443.,0.),vec2(132.,99.)) : .35*pool(q-vec2(578.,0.),vec2(94.,160.)));
}
float interiorLight(vec2 p) {
  float light = .94+.115*pool(p-round(p/vec2(180.,195.))*vec2(180.,195.),vec2(74.,85.));
  if (p.y >= ${-745}. && p.x < ${1005}.) return light;
  if (p.y >= ${-745}.) return light-.34*pool(p-vec2(1155.,55.),vec2(80.,135.))
    -.38*pool(p-vec2(1510.,-420.),vec2(78.,164.))-.29*pool(p-vec2(1104.,139.),vec2(40.,34.));
  if (visitor.z>=0.) light-=.36*pool(p-visitor.xy,vec2(39.));
  vec2 q;
  ${xt.map(({x:i,z:e,dx:t,dz:n,index:r,id:s})=>`
  q = mat2(${t}.,${-n}.,${n}.,${t}.)*(p-vec2(${i}.,${e}.));
  if (q.x>=0. && q.x<=680. && abs(q.y)<=${580/2}.)
    return roomLightAt(light,q,visitor.z==${r}.?-1.:staffSteps[${r}],${s==="simulation"});`).join("")}
  return light-.44*pool(p-vec2(${wn.x}.,${wn.z}.),vec2(175.))
    -.32*pool(p-vec2(1945.,-802.),vec2(320.,55.))-.32*pool(p-vec2(991.,-1276.),vec2(200.,55.));
}`;function bl(i,e){return i.geometry.attributes.position.usage===Hi||e.intersectsObject(i)}function Ph(i,e,t,n,r,s="standard"){let o=s==="low"?921600:s==="high"?3686400:18e5,a=r?o:n?3e5:s==="low"?o:23e5,l=Math.min(r?1.5:n?.78:2,t*1.3,Math.sqrt(a/Math.max(1,i*e)));return{width:Math.max(1,Math.round(i*l)),height:Math.max(1,Math.round(e*l)),scale:l}}function Ih(i){return JSON.stringify([i.g,i.c,i.x,i.y,i.z,i.rot,i.objects,i.objects.slabs?i.slabCount??5:null])}function Lh(i,e){for(let t of e){if(!i.length)break;let n=[],r=i.at(-1),s=t.distanceToPoint(r);for(let o of i){let a=t.distanceToPoint(o);s<0!=a<0&&n.push(r.clone().lerp(o,s/(s-a))),a>=0&&n.push(o),r=o,s=a}i=n}return i}function Dh(i,e,t){let n=0,r=1;for(let s of t){let o=s.distanceToPoint(i),a=s.distanceToPoint(e);if(o<0&&a<0||(o<0&&(n=Math.max(n,o/(o-a))),a<0&&(r=Math.min(r,o/(o-a))),n>=r))return null}return[n?i.clone().lerp(e,n):i,r<1?i.clone().lerp(e,r):e]}var Fh=`#version 300 es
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
}`,Mx=`#version 300 es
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

${Rh}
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
}`,Sx=`#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec4 tint;
layout(location=2) in float distanceAlong;
out vec4 color;
out float offset;
void main() {
  gl_Position = vec4(point,1.);
  color = tint;
  offset = distanceAlong;
}`,wx=`#version 300 es
precision highp float;
in vec4 color;
in float offset;
out vec4 pixel;
void main() {
  if (mod(offset,10.) >= 5.) discard;
  pixel = color;
}`;function nf(i,e,t){let n=i.createProgram();for(let[s,o]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,t]]){let a=i.createShader(s);i.shaderSource(a,o),i.compileShader(a),i.attachShader(n,a),i.deleteShader(a)}if(i.linkProgram(n),!i.getProgramParameter(n,i.LINK_STATUS)){let s=i.getAttachedShaders(n).map(o=>i.getShaderInfoLog(o));throw new Error(i.getProgramInfoLog(n)+s.join(`
`))}let r={};for(let s=0;s<i.getProgramParameter(n,i.ACTIVE_UNIFORMS);s++){let{name:o}=i.getActiveUniform(n,s);r[o.split("[")[0]]=i.getUniformLocation(n,o)}return{handle:n,uniforms:r}}function _l(i,e,t,n=0,r=0){i.enableVertexAttribArray(e),i.vertexAttribPointer(e,t,i.FLOAT,!1,n,r)}function Ax(i,e){let t=i.createVertexArray();i.bindVertexArray(t);let{position:n,normal:r}=e.attributes,s=[];for(let[a,c]of[n,r].entries()){let l=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,l),i.bufferData(i.ARRAY_BUFFER,c.array,c.usage),c.usage===Hi&&s.push({data:c,buffer:l,version:c.version}),_l(i,a,3)}let o=e.index;return o?(i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ELEMENT_ARRAY_BUFFER,o.array,i.STATIC_DRAW),{vao:t,dynamic:s,count:o.count,type:o.array instanceof Uint32Array?i.UNSIGNED_INT:i.UNSIGNED_SHORT}):{vao:t,dynamic:s,count:n.count}}function Tx(i,e){let{handle:t}=nf(i,Sx,wx),n=i.createVertexArray(),r=i.createBuffer();i.bindVertexArray(n),i.bindBuffer(i.ARRAY_BUFFER,r),_l(i,0,3,32),_l(i,1,4,32,12),_l(i,2,1,32,28);let s=[];function o(c,l,u,d,h,f,p,m,g){let x=Math.hypot(d-c,h-l);if(!x)return;let v=Math.max(1,m)/2,_=(h-l)*v/x,y=(c-d)*v/x,b=(p.length===7?p+"ff":p).slice(1).match(/../g).map(S=>parseInt(S,16)/255);for(let S of[1,-1,2,2,-1,-2]){let T=Math.abs(S)===2,E=(T?d:c)+Math.sign(S)*_,L=(T?h:l)+Math.sign(S)*y,U=2400/2399*(1-1.002/(T?f:u));s.push(2*E/i.canvas.width-1,1-2*L/i.canvas.height,2*U-1,...b,g&&T?x:0)}}function a(){s.length&&(i.useProgram(t),i.bindVertexArray(n),i.bindBuffer(i.ARRAY_BUFFER,r),i.bufferData(i.ARRAY_BUFFER,new Float32Array(s),i.STREAM_DRAW),i.disable(i.CULL_FACE),i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.depthMask(!1),e.calls++,e.triangles+=s.length/24,i.drawArrays(i.TRIANGLES,0,s.length/8),i.depthMask(!0),i.disable(i.BLEND),i.enable(i.CULL_FACE),s.length=0)}return{line:o,flush:a}}function Uh(i,e,t,n){let r=nf(i,Fh,Mx),s=nf(i,Fh,`#version 300 es
void main() {}`),o=Tx(i,n),a=i.getExtension("EXT_disjoint_timer_query_webgl2"),c=null,l=!1;function u(){if(!(!a||!n.enabled)){if(c){let S=i.getParameter(a.GPU_DISJOINT_EXT);if(!S&&!i.getQueryParameter(c,i.QUERY_RESULT_AVAILABLE))return;n.gpu=S?null:i.getQueryParameter(c,i.QUERY_RESULT)/1e6,i.deleteQuery(c)}c=i.createQuery(),i.beginQuery(a.TIME_ELAPSED_EXT,c),l=!0}}let d=0,h=new Map,f=new Ue,p=new Float32Array(120),m=768,g=i.createFramebuffer(),x=i.createTexture();if(i.bindTexture(i.TEXTURE_2D,x),i.texStorage2D(i.TEXTURE_2D,1,i.DEPTH_COMPONENT24,m,m),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST),i.bindFramebuffer(i.FRAMEBUFFER,g),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,x,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw new Error("Optical depth buffer unavailable");i.enable(i.DEPTH_TEST),i.enable(i.CULL_FACE),i.clearColor(38/255,51/255,69/255,1);function v(S,T,E){S.traverseVisible(L=>{if(!L.isMesh||E&&!bl(L,E))return;let{geometry:U,userData:N}=L;h.has(U)||(h.set(U,Ax(i,U)),d+=U.attributes.position.array.byteLength+U.attributes.normal.array.byteLength+(U.index?.array.byteLength??0));let G=h.get(U);for(let C of G.dynamic)C.version!==C.data.version&&(i.bindBuffer(i.ARRAY_BUFFER,C.buffer),i.bufferSubData(i.ARRAY_BUFFER,0,C.data.array),C.version=C.data.version);if(n.calls++,n.triangles+=G.count/3,T.material&&n.visible++,i.bindVertexArray(G.vao),i.uniformMatrix4fv(T.model,!1,L.matrixWorld.elements),T.material){let C=N.c;i.uniform4f(T.material,C>>16,C>>8&255,C&255,t[N.tag]||0)}G.type?i.drawElements(i.TRIANGLES,G.count,G.type,0):i.drawArrays(i.TRIANGLES,0,G.count)})}let _;function y(S,T,E,L,U,N){u();let{width:G,height:C}=i.canvas;S.light&&_!==L&&(i.bindFramebuffer(i.FRAMEBUFFER,g),i.viewport(0,0,m,m),i.clear(i.DEPTH_BUFFER_BIT),i.useProgram(s.handle),f.makePerspective(-.21,.21,.21,-.21,1,2400).multiply(U),i.uniformMatrix4fv(s.uniforms.projectionView,!1,f.elements),v(e.setup,s.uniforms),_=L),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,G,C),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.useProgram(r.handle);let R=r.uniforms;f.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),i.uniformMatrix4fv(R.projectionView,!1,f.elements),i.uniformMatrix4fv(R.inverseBeam,!1,Xt(S).invert().elements),i.uniform2f(R.viewport,G,C),i.uniform2f(R.yaw,Math.cos(S.rot*ae),Math.sin(S.rot*ae)),i.uniform1f(R.focal,E),i.uniform1f(R.sad,it),i.uniform1f(R.floorY,ge),i.uniform1f(R.roomLight,n.lighting);let D=n.visitor;i.uniform3f(R.visitor,D?.x??0,D?.z??0,D?Re[D.home].index:-1),n.steps&&i.uniform4fv(R.staffSteps,n.steps),i.uniform3fv(R.laser,ao(S).toArray()),i.uniform1i(R.lasersOn,S.laser),i.uniform1i(R.lightOn,S.light),i.uniform4f(R.jaws,S.x1,S.x2,S.y1,S.y2),S.leaves.forEach(($,V)=>p.set($,V*2)),i.uniform2fv(R.tips,p),v(e.root,R,N)}function b(){o.flush(),n.bytes=d+m*m*4,l&&i.endQuery(a.TIME_ELAPSED_EXT),l=!1}return{render:y,line:o.line,flush:b}}var Cx={A:"062046 1333",B:"06003041423303 3344453606",C:"4130100105163645",D:"06002041453606",E:"40000646 0333",F:"060040 0333",G:"41301001051636454323",H:"0006 4046 0343",I:"0040 2026 0646",J:"4045361605",K:"0006 4004 2246",L:"000646",n:"0206 0312324346",M:"0600234046",N:"06004640",O:"103041453616050110",P:"06003041423303",Q:"103041453616050110 2446",R:"06003041423303 2346",S:"413010010213334445361605",T:"0040 2026",U:"000516364540",V:"002640",W:"0016233640",X:"0046 4006",Y:"002340 2326",Z:"00400646",0:"103041453616050110",1:"112026 0646",2:"01103041420646",3:"004023334445361605",4:"36300444",5:"400003334445361605",6:"413010010516364544331303",7:"004016",8:"13334241301001021304051636454433",9:"051636454130100102133342","<":"300336 0343",">":"104316 0343"};function wt(i,e){let t=[];for(let[s,o,a,c,l,u=1]of e)for(let d=0;d<s.length;d++){if(s[d]===" ")continue;let h=6*d-s.length*3+1;for(let f of Cx[s[d]].split(" "))for(let p=2;p<f.length;p+=2){let y=function(b,S){let T=b+(2*b-1)*_*.6;t.push(o,a+l*(3-g-T*v-S*_*x),c+l*u*(h+m+T*x-S*_*v))},m=+f[p-2],g=+f[p-1],x=f[p]-m,v=f[p+1]-g,_=.46/Math.hypot(x,v);y(0,-1),y(0,1),y(1,1),y(0,-1),y(1,1),y(1,-1)}}let n=new Ct;n.setAttribute("position",new Ke(t,3)),n.computeVertexNormals();let r=new Vt(n,null);return r.userData={c:15727871,tag:"lit"},i.add(r),r}function Ei(i,{box:e,cyl:t,group:n,batchMarks:r},s,o,a,c,l=240){let u=n(i),d=n(u);e(d,5662568,0,0,0,248,114,5),e(d,14265978,0,0,2,246,112,4),e(d,11985649,0,0,4,238,104,1),t(d,16768154,53,21,5,19,1,"z");for(let f=-1;f<=1;f++)e(d,16773851,-62+23*f,28-f*6,5,38-f*10,2,1),e(d,14727046,f*81,0,10,2,108,2);r(d,0);let h=[[8367296,[9,17,7,12,30,20,10,4,9,-2,1,11,19]],[5409688,[17,7,2,-5,3,11,2,-5,-10,1,3,8,2]],[2975090,[-4,-2,-7,-12,-15,-14,-8,-11,-14,-9,-6,3,7]],[7716798,Array(13).fill(-17)],[2578272,[-22,-24,-28,-34,-37,-42,-46,-43,-33,-28,-23,-16,-8]]];for(let[f,[p,m]]of h.entries()){let g=[];for(let _=0;_<12;_++){let y=-119+238*_/12,b=y+238/12,S=6+f*.5;g.push(y,-52,S,b,-52,S,y,m[_],S,b,-52,S,b,m[_+1],S,y,m[_],S)}let x=new Ct;x.setAttribute("position",new Ke(g,3)),x.computeVertexNormals();let v=new Vt(x,null);v.userData.c=p,u.add(v)}u.scale.setScalar(l/240),u.rotation.y=c,u.position.set(s,o,a)}function Rs(i,{group:e,cyl:t,mesh:n,batchMarks:r},s,o){let a=e(i);t(a,14537920,0,24,0,17,48,"y",23),t(a,5067072,0,48,0,21,1);for(let c=0;c<15;c++){let l=c%3,u=c*2.4,d=9+l*5,h=n(a,"sphere",[1,6,4],[4621176,6658401,3503464][l],d*Math.cos(u),85-l*6,d*Math.sin(u));h.scale.set(2,43-l*5,10),h.rotation.set(0,-u,-.24-l*.22,"YXZ")}r(a,0),a.position.set(s,ge,o)}function Ml(i,e,t,n,r,s=320){e(i,9203288,t,30,n,4,s,r);for(let o=5;o<r;o+=10)e(i,14727562,t-3,30,n+o-r/2,4,s,7)}function rf(i,e,t){let n=[],r=[];for(let[c,l,u,d=0,h=0]of t)for(let f=0;f<16;f++){let p=f*2*Math.PI/16,m=n.length/3;if(n.push(d+l*Math.sin(p),c,h+u*Math.cos(p)),m<16)continue;let g=f===15?m-f:m+1;r.push(m-16,g-16,m,m,g-16,g)}let o=new Ct;o.setAttribute("position",new Ke(n,3)),o.setIndex(r),o.computeVertexNormals();let a=new Vt(o,null);a.userData={c:e},i.add(a)}var Sl=16120057,kh=2111048,Io=1057841;function wl(i,{group:e,box:t,cyl:n,mesh:r,batchMarks:s},o,a,c,l=-.91,u){let d=e(i),h=e(d),f=e(d),p=u==="office"?kh:3167334,m={planning:9526853,office:14196599,dosimetry:15580048}[u]??12222297,g={office:7432548,dosimetry:7882539}[u]??3548714;function x(S,T,E,L,U,N,G,C){let R=r(S,"sphere",[1,12,8],T,E,L,U);return R.scale.set(N,G,C),R}function v(S,T,E,L){let U=new M(...T).sub(new M(...S)),N=new M(...S).addScaledVector(U,.5);n(h,m,...N.toArray(),E,U.length(),"y",L).quaternion.setFromUnitVectors(new M(0,1,0),U.normalize())}let _=[],y=u==="office"||u==="planning";rf(h,c,[[78,1,1],[79,21,14],[86,21,14],[106,17,12],[122,21,14],[130,22,12],[135,21,11],[140,7,7],[141,1,1]]),n(h,m,0,141,0,6,11);for(let S of[-1,1]){let T=e(d);_.push(T);let E=S*12,L=S*3;t(T,9216426,E,2.5-83,4+L,13,4,26,1.8),x(T,Sl,E,-77,4+L,7,6,13),rf(T,p,[[-75,7,8,E,L],[-70,8,9,E,L],[-39,7,9,S*10,1],[-34,8,10,S*10,1],[0,10,12,S*10]]),s(T,0),T.position.y=83;let U=[S*24,105,y?5:0],N=y?[S*15,106,26]:[S*22,83,5];v([S*21,128,0],U,6,5),x(h,m,...U,5.1,5.1,5.1),v(U,N,5,3.6),x(h,m,N[0],N[1]-(y?0:5),N[2],3.6,6,4),rf(h,c,[[115,7,8,S*23,2],[129,8,9,S*21],[135,6,7,S*20],[137,1,1,S*18]]),t(h,kh,S*4,132,11.8,2,15,2).rotation.z=-S*.6,t(h,c,S*10,94,11,12,13,2,1).rotation.y=S*.35,t(h,p,S*10,100,12,12,1,1).rotation.y=S*.35,x(f,m,S*9,1,0,2,3,2),x(f,Io,S*3.95,3.2,9.25,1,.99,.78),t(f,g,S*4,5.6,9,4.6,.68,.8).rotation.z=-S*.1,t(f,Sl,S*8,-1,6,1,1.4,11).rotation.y=-S*.31}if(y){let S=e(h,0,111,27);S.rotation.x=.42,t(S,Io,0,0,0,29,19,2,1),t(S,5203577,0,0,1,27,17,1),t(S,Sl,0,0,2,5,3,.2)}if(t(h,Sl,-10,120,13,7,10,1,.4).rotation.y=-.32,t(h,15313994,-10,123,13.6,7,2,1).rotation.y=-.32,x(f,m,0,0,0,10,13,10.6),x(f,g,0,6,-2,10.7,9,11),x(f,g,-4,10,4,6.5,4.2,6).rotation.z=.25,(u==="simulation"||u==="dosimetry")&&x(f,g,0,12,-9,7,7,7),y){t(f,Io,0,5,10.6,18,.7,.74);for(let S of[-1,1]){for(let T of[1,9])t(f,Io,S*T,3,10.6,.7,4,.74);t(f,Io,S*5,1,10.6,8,.7,.74)}}x(f,13362413,0,-4,7,9,6,5.4);for(let S of[-3,-5])t(f,10076110,0,S,12.2,10,.45,.3);s(h,0),s(f,0),f.position.y=157,d.position.set(o,ge,a),d.rotation.y=l;let b=new M;return d.userData.lookAtVisitor=(S,T)=>{let E=T?.phase??0,L=T?.travel!=null&&!T.arrived?1:Math.min(1,5*E,5*(1-E)),U=Math.max(0,Math.min(1,(E-.2)/.6)),N=T?.travel!=null?T.arrived||T.blocked?0:.29*Math.sin(T.travel*.056):.29*Math.sin(2*Math.PI*U);_[0].rotation.x=N,_[1].rotation.x=-N;let G=T&&T.to>T.from?2.06:-1.08;d.rotation.y=T?.heading??l+L*(G-l),d.position.y=ge-83*(1-Math.cos(N)),b.copy(S).sub(d.position);let C=Math.atan2(b.x,b.z)-d.rotation.y,R=Math.atan2(Math.sin(C),Math.cos(C)),D=b.length(),$=(1-L)*Math.min(1,Math.max(0,(420-D)/160))*Math.min(1,Math.max(0,2.3-Math.abs(R)));f.rotation.y=Math.max(-.75,Math.min(.75,R))*$,f.rotation.x=(y?.34:0)*(1-$)+$*Math.atan2(157-b.y,Math.max(100,Math.hypot(b.x,b.z))),d.updateMatrixWorld()},d}var $n=15134703,ji=2176587,jn=14858635,Nh=7967128,Yr=2262655;function Ex(i,{group:e,cyl:t,mesh:n,batchMarks:r}){let s=e(i),o=wn.radius;t(s,ji,0,17,0,o-16,34),t(s,jn,0,38,0,o,10),t(s,$n,0,57,0,94,32,"y",101),t(s,5457468,0,74,0,94,3),t(s,7885884,0,149,0,14,156,"y",8);for(let a=0;a<9;a++){let c=a*2.4,l=232+a%3*31,u=e(s,0,l-82,0);u.rotation.y=c;let d=t(u,7885884,40,32,0,6,111,"y",3);d.rotation.z=-.9;for(let h=0;h<4;h++){let f=n(u,"sphere",[1,9,6],[3307874,5149799,8632675,6465897][h],65+24*Math.cos(a+h*2),65+11*h,35*Math.sin(h*2));f.scale.set(61-h*4,35,45),f.rotation.z=.28}}for(let a=0;a<26;a++){let c=a*2.4,l=n(s,"sphere",[1,6,4],a%2?3703664:8827998,65*Math.cos(c),87,65*Math.sin(c));l.scale.set(11,25+a%4*4,18),l.rotation.set(0,-c,-.64,"YXZ")}r(s,0),s.position.set(wn.x,ge,wn.z)}function Bh(i,{box:e,group:t},n,r,s,o){let a=t(i,n,ge,r);a.rotation.y=o,e(a,ji,0,15,0,s*64,30,59),e(a,jn,0,31,0,s*64+4,7,65);for(let c=0;c<s;c++){let l=64*(c-(s-1)/2);e(a,Yr,l,42,4,63,16,58,3),e(a,5285528,l,67,-24,63,65,15,3)}for(let c of[-1,1])e(a,jn,c*(s*32+3),46,0,6,33,65)}function Oh(i,e,t,n){let{group:r,box:s,batchMarks:o}=n,a=r(e);s(i,13885146,1940,ge-.9,-1665,2530,2,1840,0,"floor"),s(a,$n,1020,202,-1035,690,8,580),s(a,$n,675,35,-1035,10,330,580),s(a,$n,1020,35,-1318,690,330,4),s(a,$n,1765,35,-751,1520,330,10),s(a,Yr,1765,-86,-758,1520,86,6),s(a,jn,1765,-42,-763,1520,6,12);let c=r(t);for(let m of[-1760,-890]){s(c,$n,2525,35,m,10,330,290),s(c,Yr,2518,-86,m,6,86,290),s(c,jn,2513,-42,m,9,6,290);for(let g=-11;g<=11;g++)s(c,jn,2517,76,m+g*11,8,229,6)}Bh(a,n,991,-1276,6,0),Ei(e,n,1123,37,-1316,0,288),Bh(c,n,1945,-802,10,Math.PI);for(let m=-3;m<=3;m++){let g=1945+145*m;s(c,Nh,g,57,-758,145,194,6),s(c,12051707,g,57,-763,137,186,5,0,"fixture"),s(c,14742779,g,30,-766,137,124,3,0,"fixture");for(let x=0;x<6;x++){let v=22+(x*29+m*37+125)%52;s(c,x%2?10206674:12113119,g+x*22.5-56,-35+v/2,-769,22.5,v,3,0,"fixture")}s(c,$n,g,88,-772,141,5,4),s(c,jn,g,-36,-775,145,5,17)}let l=r(c,wn.x,0,wn.z);s(l,13036281,0,328,0,1160,8,1160,0,"fixture");for(let m of[-1,1]){s(l,$n,m*580,261,0,10,130,1160),s(l,$n,0,261,m*580,1160,130,10),s(l,ji,m*565,201,0,32,15,1160),s(l,ji,0,201,m*565,1160,15,32),s(l,16772296,m*548,201,0,5,6,1100,0,"fixture"),s(l,16772296,0,201,m*548,1100,6,5,0,"fixture");for(let g=-10;g<=10;g++)s(l,jn,m*570,266,g*54,14,115,12),s(l,jn,g*54,266,m*570,12,115,14)}for(let m=-4;m<=4;m++)s(l,jn,136*m,306,0,18,38,1160),s(l,$n,0,319,136*m,1160,8,8),s(l,16774363,136*m,286,0,7,3,1070,0,"fixture");for(let m=0;m<8;m++)s(a,jn,712+m*86,187,-1035,13,22,580),s(a,16774363,712+m*86,174,-1035,8,4,548,0,"fixture");let u=(m,g,x,v)=>s(a,Yr,m,ge+.26,g,x,.18,v);u(813,-870,6,250),u(1524,-995,1428,6),u(1945,-1615,1160,6);for(let m of[1655,2235])u(m,-1450,6,904);u(2380,-1325,290,6);let d=r(a,844,44,-1312);d.rotation.y=Math.PI/2,s(d,ji,0,0,0,9,112,228),s(d,Yr,-6,48,0,3,8,228),wt(d,[["ATRIUM  >",-6,15,0,3.3],["04 TO 07",-6,-24,0,2.1]]),s(a,ji,1359,128,-1035,9,52,261),wt(a,[["< 01 TO 03",1365,128,-1035,3.2,-1]]),o(a,0),o(c,0),Ex(t,n);let h=Rx(e,n),f=c.children.filter(m=>[13036281,12051707,14742779].includes(m.userData.c)),p=f.map(m=>m.userData.c);return(m=480)=>{h(m);let g=m>=930,x=m<570;f.forEach((v,_)=>{let y=p[_]===13036281;v.userData.c=g?y?16764062:16636098:x?y?16180683:12836592:p[_]})}}function Rx(i,{group:e,box:t,cyl:n,batchMarks:r}){let s=e(i,1190,44,-769);s.rotation.y=Math.PI;let o=e(s);t(o,ji,0,0,0,253,148,7),t(o,jn,-48,-13,5,138,98,4);for(let h=0;h<3;h++){let f=-92+h*44;t(o,$n,f,-13,9,38,74,2),t(o,Yr,f,12,11,29,8,2);for(let p=0;p<5;p++)t(o,Nh,f,-1-p*8,11,29,2,2)}let a=e(o,-48,53,5);a.rotation.y=Math.PI/2,wt(a,[["ROUNDS",0,0,0,3]]),n(o,$n,72,0,7,45,6,"z");for(let h=0;h<12;h++){let f=e(o,72,0,11);f.rotation.z=h*Math.PI/6,t(f,ji,0,38,0,2,7,1)}r(o,0);function c(h,f,p){let m=e(s,72,0,p);return t(m,f,0,h/2,0,4,h,2),m}let l=c(23,ji,13),u=c(34,Yr,16);l.name="round-hour",u.name="round-minute";let d;return(h=480)=>{h!==d&&(d=h,l.rotation.z=-h*Math.PI/360,u.rotation.z=-h*Math.PI/30,l.updateMatrixWorld(!0),u.updateMatrixWorld(!0))}}var Gt=15134703,jt=2176587,hi=14858635,Yt=7967128,Ps=927287;function Px(i,{box:e,cyl:t,group:n,batchMarks:r,display:s},{id:o,color:a}){let c,l=n(i);e(l,jt,585,-87,0,96,84,256),e(l,o==="planning"?Yt:o==="dosimetry"?Gt:hi,579,-50,0,110,7,266);for(let u of[-89,89]){for(let h=0;h<3;h++)h===0&&u===89||(e(l,Gt,536,-68-h*24,u,4,22,66),e(l,Yt,533,-62-h*24,u,3,3,22));e(l,Yt,578,-45,u,30,3,45),e(l,jt,584,-31,u,5,28,10);let d=o==="planning";if(e(l,jt,576,-3,u,7,d?69:49,d?114:78),e(l,Ps,572,-3,u,2,d?64:44,d?108:72),o==="planning"){for(let f=-3;f<=3;f++)e(l,jt,571,-3+8*f,u,1,.75,102),e(l,jt,571,-3,u+12*f,1,58,.75);t(l,Yt,570,-4,u+4,15,1,"x"),t(l,Ps,569,-4,u+4,13,1,"x");let h=n(l,568,-4,u);h.rotation.x=u>0?Math.PI/3:0;for(let f of[-1,1])e(h,8451547,0,12*f,0,1,1,28),e(h,8451547,0,0,14*f,1,25,1);e(l,hi,567,-4,u,1,1,50),e(l,hi,567,-4,u,1,34,1)}else if(o==="dosimetry"&&u<0){wt(i,[["CHARGE",570,10,u,1.15],["nC",570,-18,u,1]]);let h=n(i,570,-20,u);h.rotation.y=-Math.PI/2,h.scale.setScalar(3);let f=s(h);c=p=>f(p.lastCharge)}else if(e(l,a,570,14,u,2,4,68),o==="office")for(let h=0;h<4;h++)e(l,h===0?hi:6540481,570,6-8*h,u-28,1,5,5),e(l,Yt,570,6-8*h,u-1-3*h,1,3,40-6*h);else for(let h=0;h<11;h++){let f=6+20*Math.sin((h+1)*.25);e(l,h===4?hi:6540481,570,-21+f*.5,u-29+5.8*h,1,f,4)}}e(l,Yt,544,-45,37,18,1,15),e(l,Ps,544,-43,37,10,4,6,1),e(l,Gt,553,-45,-86,28,2,22);for(let u=0;u<6;u++)e(l,jt,543+4*u,-43,-96,1,3,3),e(l,Yt,543+4*u,-43,-85,.45,.5,13);e(l,jt,511,-83,-45,40,7,45,2),e(l,a,490,-64,-45,6,49,45,2),t(l,Yt,511,-105,-45,4,38);for(let u of[-1,1]){e(l,jt,511,-121,-45+u*10,37,4,5);for(let d of[-1,1])t(l,Ps,511+d*16,-125,-45+u*10,4,4,"z")}e(l,jt,544,-45,0,19,3,55);for(let u=-2;u<=2;u++)e(l,Yt,544+u*3,-43,0,2,1,51);e(l,Yt,605,-39,0,42,15,53),e(l,Ps,583,-39,-6,3,10,33);for(let u=0;u<3;u++)e(l,a,581,-39,14+u*4,2,4,2);if(o==="office")for(let u of[-1,1]){let d=n(l,548,-43,50*u);d.rotation.y=u*.12,e(d,jt,0,0,0,27,6,32),e(d,Gt,0,3,0,24,2,29),e(d,a,8,4,0,3,1,26);for(let h=0;h<4;h++)e(d,Yt,4-h*3,4,0,1,1,23)}if(e(l,jt,609,7,-125,4,108,4),e(l,Gt,579,60,-125,65,6,12),e(l,16774868,579,56,-125,60,2,10,0,"fixture"),o==="dosimetry")for(let u=0;u<2;u++){let d=-22+20*u;e(l,Gt,604,d,0,42,19,58),e(l,jt,582,d,-7,2,12,34),t(l,Yt,580,d,18,6,8,"x");for(let h=0;h<4;h++)t(l,h%2?Ps:a,580,d,-19+h*8,2,5,"x")}return r(l,0),c}function Ix(i,e,t,n){let{group:r,box:s,batchMarks:o}=e,a=r(i,t.x,0,t.z);a.rotation.y=Math.atan2(-t.dz,t.dx),a.name=t.id;let c=r(a),l=r(c),u=r(a),d=new In().setFromCenterAndSize(new M(t.x,-10,t.z),new M(t.dx?26:232,250,t.dz?26:232)),{color:h,sign:f}=t;s(l,Gt,340,35,-290,680,330,8),s(l,Gt,340,35,284,680,330,2),s(l,10337727,340,-90,282,680,80,2),s(l,Gt,680,35,0,8,330,580);for(let y of[-1,1])s(l,hi,340,-48,y*279,680,6,5),s(l,jt,340,-122,y*279,680,12,6),s(l,Yt,340,174,y*279,680,9,6),s(l,16774111,340,176,y*275,680,5,3,0,"fixture");s(l,10337727,340,-90,-284,680,80,6),s(l,Gt,340,202,0,680,8,580);for(let y of[-1,1])s(u,Gt,0,35,y*201,10,330,180),s(u,10074810,0,-90,y*201,13,80,180),s(u,jt,0,-122,y*201,14,14,180),s(u,h,0,-9,y*111,19,241,9);s(u,Gt,0,154,0,10,91,222),s(u,jt,0,107,0,19,10,231),s(u,h,0,132,0,15,33,230),o(u,0);for(let y of[110,340,570])for(let b of[-175,0,175])s(l,Yt,y,196,b,115,4,58),s(l,16776694,y,193,b,110,3,54,0,"fixture");for(let y=-2;y<=2;y++)s(l,12898512,340,197,116*y,680,2,1),s(l,12898512,340+136*y,197,0,1,2,580);if(t.id!=="simulation")for(let y of[-1,1]){let b=y*223;s(l,Yt,673,44,b,7,196,89),s(l,13429498,668,44,b,4,188,82,0,"fixture"),s(l,15398647,666,2,b,2,104,82,0,"fixture");for(let S=0;S<7;S++){let T=19+(S*19+y*7+17)%46;s(l,S%2?11389916:12704226,664,-49+T/2,b-34+S*11,2,T,11,0,"fixture")}s(l,Gt,662,53,b,3,4,83),s(l,Gt,661,42,b,4,185,3);for(let S=0;S<5;S++)s(l,Gt,662,136-S*9,b,7,5,82);s(l,hi,661,-53,b,25,6,94)}let p=t.id==="simulation"||t.id==="dosimetry"?154:107;if(t.id==="planning"){s(l,jt,672,30,0,6,320,350);for(let y=-7;y<=7;y++)s(l,Yt,668,30,y*22,2,320,1);s(l,15071743,664,74,0,4,4,308,0,"fixture")}else if(t.id==="dosimetry"){s(l,Yt,672,30,0,6,320,350);for(let y=0;y<2;y++){s(l,Gt,640,12+y*49,0,62,5,315);for(let b=0;b<7;b++){let S=b*44-132,T=29+y*49;s(l,jt,643,T,S,53,30,41),s(l,Gt,616,T,S,2,9,25),s(l,h,615,T,S-9,2,9,7)}}}else Ml(l,s,674,0,350);s(l,h,665,p,0,6,40,308),s(l,hi,225,-32,-258,176,194,46);let m=r(c);m.name=t.id+"-books";for(let y of[-1,1])s(l,hi,225+y*86,-32,-227,4,194,22),s(l,hi,225,-32+y*95,-227,174,4,22);for(let y=0;y<4;y++){let b=-102+y*46;s(m,jt,225,b,-234,167,40,3);for(let S=0;S<15;S++){let T=22+(y*3+S*7)%16;S%6!==5&&(s(m,[Yt,Gt,h,hi][(y+S)%4],149+S*11,b-20+T/2,-229,10,T,11),s(m,Gt,149+S*11,b-10,-223,6,3,2))}}o(m,0),o(l,0),wt(a,[[f,-8,132,0,2.6]]),wt(c,[[f,661,p,0,3.2]]);let g=r(c);g.name=t.id+"-contents",Rs(g,e,607,218),Ei(g,e,494,38,-281,0,265);let x;if(t.id==="simulation"){let y=Xd(g,e);x=b=>y(b.simulation)}else x=Px(g,e,t);let v=zd(a,c,e,t),_=n(g,e,Si(0),wi(0),h,-.91,t.id);return{room:a,inside:c,doorway:d,contents:g,colleague:_,update:x,fittings:v,books:m}}function zh(i,e,t){let n=e.group(i),r=e.group(n),s=e.group(n);s.name="atrium-court";let o=Oh(n,r,s,e),a=xt.map(l=>Ix(n,e,l,t)),c=new M;return(l,u,d)=>{let h=l.z<-265?-520:-225;if(n.visible=l.z<-745||l.x<1005||(l.x-1005)*(h- -745)<=(l.z-h)*330,!n.visible)return;let f=di(l.x,l.z),p=g=>u.routes?.doorFraction(g)===0,m=f&&(p(f.id)||d&&!d.intersectsBox(a[f.index].doorway));r.visible=!m,r.visible&&o(u.shiftMinutes),s.visible=!m&&(l.z<-745||(1005-l.x)*580>=(l.z- -745)*360);for(let g=0;g<a.length;g++){let{u:x,v}=fi(xt[g],l.x,l.z),{room:_,inside:y,doorway:b,contents:S,colleague:T,update:E,fittings:L,books:U}=a[g],N=u.routes?.visit,G=N?.home===_.name,C=G?n:S;if(T.parent!==C&&C.add(T),G){let D=di(N.x,N.z);T.visible=!m||D===f,T.position.set(N.x,ge,N.z),T.userData.lookAtVisitor(l,N)}else T.visible=!0;if(_.visible=s.visible||f===xt[g],!_.visible||(L(u.routes),U.visible=!!u.routes?.cabinets.has(_.name),y.visible=f===xt[g]||!p(_.name)&&(!d||d.intersectsBox(b)),!y.visible))continue;let R=116+(116+580/2)*Math.max(0,-x)/250;if(S.visible=Math.abs(v)<=(x>=0?580/2:R),S.visible&&E?.(u),S.visible&&!G){let D=u.routes?.position(_.name)??0,$=u.routes?.trip;T.position.set(Si(D),ge,wi(D)),T.userData.lookAtVisitor(c.set(x,l.y,v),$?.room===_.name?$:null)}}return m}}var $e=1584192,Un=793643,An=5203577,Yi=8625069,Yn=14872306,Pi=14871528,xn=1215894,Ls=5435343,Ri=14721098,Is=4423343,pi=-90,qe=215,sf=65,Lo=745;function Vh(i,e){let{group:t,box:n,batchMarks:r,phantom:s,display:o,cyl:a}=e,c=t(i,pn,0,Lt);n(c,13162197,855,ge-.9,110.5,900,2,1051,0,"floor");let l=t(c);n(l,15069167,855,202,110.5,900,8,1051);let u=zh(i,e,wl),d=wl(c,e,844,469,5729702,-2.85),h=new M;n(l,Pi,1085,35,-415,680,330,8),n(l,9812154,1085,-89,-415,680,81,12);for(let C of[636])n(l,Pi,855,35,C,900,330,8),n(l,9812154,855,-89,C,900,81,12),n(l,xn,855,-49,C,900,5,13),n(l,$e,855,ge+6,C,900,12,14);n(l,Pi,1305,35,110.5,8,330,1051),n(l,Pi,1025,35,sf,560,330,9),n(l,10534080,1025,-90,sf,560,80,14),n(l,Yn,1025,-48,sf,560,4,15);function f(C,R,D){let $=(R+D)/2,V=D-R;n(l,Pi,C,35,$,8,330,V),n(l,9156025,C,-89,$,10,81,V),n(l,Yn,C,-48,$,13,5,V),n(l,$e,C,-124,$,14,11,V),n(l,An,C,174,$,10,11,V)}f(416,-415,127.5),f(416,297.5,636),f(Lo,-415,-190),f(Lo,10,115),f(Lo,315,636);for(let[C,R,D,$]of[[416,212.5,170,xn],[Lo,pi,200,Ri],[Lo,qe,200,Is]]){n(l,Pi,C,147,R,8,106,D),n(l,$e,C,96,R,14,10,D+14),n(l,$,C,116,R,14,25,D+14);for(let V of[-1,1])n(l,$e,C,-18,R+V*D/2,14,222,9),n(l,$,C,-18,R+V*D/2,15,222,3)}n(l,$e,738,24,61,7,93,99),n(l,$e,738,90,61,7,31,99),n(l,1410174,734,90,19,2,18,6),n(l,1410174,553,ge+.22,-254,6,.18,322);for(let[C,R]of[[52,Ri],[24,Is],[-4,xn]])n(l,R,734,C,19,2,18,6);for(let[C,R,D]of[[547,pi,Ri],[580,qe,Is]])n(l,D,C,ge+.22,(R+164)/2,6,.18,Math.abs(R-164)+6),n(l,D,(C+928)/2,ge+.22,R,928-C,.18,6),n(l,D,925,ge+.22,R,5,.18,38);n(l,xn,492,ge+.22,187,174,.18,6);for(let C=0;C<8;C++){let R=-350+C*133;n(l,Yi,855,197,R,900,2,1.2);for(let D of[575,882,1163])n(l,Yi,D,196,R,67,4,84),n(l,16777215,D,193,R,62,3,78,0,"fixture")}for(let C of[450,705,982,1240])n(l,Yi,C,197,110,1.2,2,1051);Ml(l,n,1295,477,260);for(let C=0;C<4;C++){let R=840+C*115;n(l,14861988,R,-86,603,114,83,52),n(l,Yn,R,-43,602,115,4,56);for(let D of[-1,1])n(l,13015150,R+D*28,-86,576,55,79,2),n(l,$e,R+D*7,-68,574,2,15,3)}r(l,0),Ei(c,e,1010,49,626,Math.PI,335);let p=t(c);n(p,$e,751,42,459,4,97,178),n(p,12094564,754,42,459,3,91,172);for(let[C,R]of[Yn,16772538,13430258,Yn].entries()){let D=399+C*40,$=C%2?49:36;n(p,R,756,$,D,1,48,33),n(p,xn,757,$+17,D,1,4,27);for(let V=0;V<5;V++)n(p,Yi,757,$+9-V*5,D+V%2*3,1,1,26-V%2*6);n(p,$e,758,$+24,D,3,5,7)}r(p,0),Ei(c,e,1138,54,-404,0,195),Ei(c,e,570,27,624,Math.PI,236),Rs(c,e,1243,558),Rs(c,e,476,570),Rs(c,e,1248,-355),wt(c,[["< 04 TO 07",733,90,66,1.28],["02  STORAGE",737,116,pi,1.86],["03  CONTROL",737,116,qe,1.86],["< STORAGE",733,52,67,1.35],["CONTROL >",733,24,67,1.35],["01 VAULT",733,-4,67,1.35]]);let m=t(c,260,0,0),g=t(m);for(let C of[-181,pi,1]){n(g,3690594,1031,2,C,12,259,89);for(let R of[-109,-64,-18,43,99])if(n(g,Yi,997,R,C,77,4,88),n(g,$e,957,R,C,3,5,88),R===-109)for(let D of[-20,20])n(g,R===43?4217193:An,995,R+18,C+D,55,31,37),n(g,$e,967,R+23,C+D,2,3,37),n(g,Yn,966,R+11,C+D,1,7,18),n(g,R===43?Ri:xn,965,R+11,C+D-5,1,7,6),n(g,Un,966,R+22,C+D,2,5,12);for(let R of[-1,1])n(g,$e,958,-13,C+R*43,5,232,4)}n(g,$e,1011,11,pi,6,56,80),n(g,xn,1007,14,pi,3,2,77),n(g,Ri,957,-18,pi,4,9,82),n(g,Un,983,-15.5,pi,31,2,36),n(g,Ri,983,-14.4,pi,17,.5,17),n(g,Yn,972,40,pi,26,2,69);for(let C of[550,631,712]){n(g,Yi,C,-9,-378,78,240,66);for(let R of[-345,-342])n(g,R===-345?$e:An,C,-10,R,76,232,4);n(g,Yn,C,59,-339,49,12,2),n(g,Un,C+26,-14,-338,4,30,4);for(let R=0;R<4;R++)n(g,$e,C,-73-R*6,-339,45,2,2)}let x=[["BB  01",1005,26,pi,1.63]],v={};for(let[C,{y:R,z:D,code:$}]of Object.entries(Pt)){let V=v[C]=t(m,983,R+4,D);V.name="bay-"+C;let st=R===43?xn:R===-18?Ri:Is;if(n(g,st,955,R,D,3,9,80),C==="bb"){s(V);continue}let F=C==="water"?39:R===43?25:22,j=C==="slabs"||C==="water"?60:48;n(V,An,10,F/2-2,0,51,F,j),n(V,$e,-16,F*.62,0,2,3,j),n(V,Un,-17,F*.62,0,2,6,14);for(let k of[-1,1])n(V,Yn,-17,F*.62,k*(j/2-6),2,7,4);n(V,st,-16,F*.24,0,2,4,j-8),r(V,0),x.push([$,953,R,D,.97])}r(g,0),wt(m,x);let _=t(c,260,0,0);n(_,3298917,1036,12,qe,10,285,280);for(let C=-6;C<=6;C++)n(_,6194834,1030,12,qe+C*21,2,282,1);n(_,Is,1028,85,qe,3,21,279),r(_,0);let y=t(c,1880,0,600);y.rotation.y=Math.PI;let b=t(y);n(b,$e,980,-57,qe,105,8,218),n(b,Yn,978,-52,qe,106,4,220);for(let C of[-1,1]){let R=qe+C*84;n(b,An,985,-95,R,86,68,48);for(let D=0;D<3;D++)n(b,Yi,941,-73-D*22,R,2,20,46),n(b,Un,939,-67-D*22,R,2,3,22)}for(let[C,R]of[[qe,102],[qe-88,65]])n(b,$e,985,-34,C,6,34,9),n(b,$e,980,-48,C,27,3,42),n(b,Un,973,0,C,9,66,R),n(b,1323841,968,0,C,2,59,R-6),n(b,xn,966,17,C,2,2,R-7);for(let C=0;C<5;C++)n(b,An,966,6-C*6,qe-89,2,2,44),n(b,Is,964,6-C*6,qe-97+C*2,2,2,28+C*4);n(b,$e,945,-48,qe,21,3,60);for(let C=0;C<5;C++)for(let R=0;R<13;R++)n(b,C===4?Yi:An,937+C*3.7,-46,qe-25+R*4.1,3,1.5,3.5);n(b,An,945,-48,qe+47,22,2,21),n(b,Yn,945,-45,qe+47,11,4,7),n(b,$e,957,-42,qe+82,38,16,34),n(b,An,957,-32,qe+82,37,4,32),n(b,Un,954,-29,qe+82,23,3,19),r(b,0),wt(_,[["03  CONTROL",1026,85,qe,2]]),wt(y,[["DOOR",964,23,qe-88,1.15]]);let S=wt(y,[["LASER   MM",964,23,qe,1.1]]),T=wt(y,[["DEPTH   CM",964,23,qe,1.1]]),E=n(y,An,954,-26,qe+82,17,4,13,0,"lit");a(y,16761937,957,-29,qe+70,5,1);let L=a(y,16201539,957,-26,qe+70,3.6,4,"y",4,"lit"),U=n(y,Ls,964,10,qe-88,2,5,43,0,"lit"),N=t(y,964,-20,qe);N.rotation.y=-Math.PI/2,N.scale.setScalar(3);let G=o(N);return(C,R,D,$,V)=>{let st=u($,D,V);if(c.visible=!st&&di($.x,$.z)?.id!=="office"&&($.x<=1365||($.x-675)*580>=(-745-$.z)*690),!!c.visible){d.userData.lookAtVisitor(h.copy($).sub(c.position));for(let F in v)v[F].visible=Xn(C,F)==="shelf";U.userData.c=R?Ri:Ls,E.userData.c=D.beamOn?16730169:D.enabled?Ri:An,L.position.y=D.consoleStop?-28:-26,L.updateMatrixWorld(),S.visible=!D.water,T.visible=!!D.water,G(D.reading)}}}function Hh(i,{group:e,box:t,batchMarks:n}){let r=e(i),s=e(i);t(r,12768469,537,ge-.9,45,270,2,548,0,"floor");let o=e(r);t(o,15003631,537,202,45,270,8,548);for(let x of[-227,316])t(o,Pi,536,35,x,267,330,6),t(o,9746875,536,-91,x,267,80,9),t(o,xn,536,-48,x,267,6,10),t(o,$e,536,-124,x,267,11,11);for(let[x,v,_]of[[411,-227,127.5],[411,297.5,316],[660,-227,-202.5],[660,-32.5,316]]){let y=(v+_)/2,b=_-v;t(o,Pi,x,35,y,9,330,b),t(o,9746875,x,-91,y,11,80,b),t(o,xn,x,-48,y,12,6,b),t(o,$e,x,-124,y,13,11,b)}t(o,Pi,411,150,212.5,9,98,170),t(o,$e,410,105,212.5,18,10,183);for(let x of[128,297])t(o,$e,410,-13,x,18,232,9);for(let x of[-159,-27,105,237])t(o,An,536,196,x,104,4,49),t(o,14219007,536,193,x,98,3,43,0,"fixture");t(o,xn,535,ge+.22,47,7,.2,335),t(o,xn,468,ge+.22,212.5,135,.2,7),t(o,xn,601,ge+.22,-117.5,129,.2,7),t(o,$e,651,34,212,6,39,132),t(o,$e,420,34,-117,7,39,134),n(o,0),wt(r,[["< EXIT",647,34,212,2.65],["< VAULT",425,34,-117,2.5,-1]]);let a=e(s),c=e(s),l=tt.door.x,u=tt.door.z;t(a,Pi,l,150,u,12,99,174),t(a,$e,l,102,u,19,10,182);for(let x of[-1,1])t(a,$e,l,-14,u+x*85,21,234,8),t(a,Un,l+x*21,116,u,4,23,158),t(c,16499532,l+x*16,32,u+49,4,38,36),t(c,Un,l+x*16,32,u-19,4,38,99);n(a,0);let d=[],h=[];for(let x of[-1,1]){let v=l-19*x;h.push(["01 BEAM OFF",l-24*x,116,u,1.85,x]),d.push(["RADIATION",v,40,u-19,1.37,x],["RESTRICTED",v,24,u-19,1.37,x]);let _=[],y=(T,E)=>[v,32+E*Math.sin(T),u+49+x*E*Math.cos(T)];for(let T=0;T<48;T++){let E=T*Math.PI/24,L=(T+1)*Math.PI/24;_.push(...y(E,0),...y(E,2.5),...y(L,2.5)),!(T%16>=8)&&_.push(...y(E,4),...y(E,15),...y(L,15),...y(E,4),...y(L,15),...y(L,4))}let b=new Ct;b.setAttribute("position",new Ke(_,3)),b.computeVertexNormals();let S=new Vt(b,null);S.userData={c:Un},c.add(S)}let f=e(s,l,-14,u);t(f,Yi,0,0,0,14,232,170),t(f,xn,0,-41,0,15,38,170),t(f,An,0,-94,0,15,44,170);let p=wt(s,h),m=wt(s,h.map(([,...x])=>["01 BEAM ON",...x]));m.userData.c=16737886,wt(c,d);let g=t(s,Ls,l,100,u,49,5,56,0,"lit");return(x,v,_)=>{r.visible=v||x,m.visible=!!_,p.visible=!_,g.userData.c=_?16730169:x?Ri:Ls,f.position.z=u+(x?172:0),c.position.z=x?172:0}}function Gh(i,{group:e,box:t,cyl:n,mesh:r,batchMarks:s}){let o=e(i),a=e(o);for(let{x:h,y:f,z:p,pitch:m,yaw:g}of dl){let x=e(a,h,f,p);x.rotation.set(m,-g,0,"YXZ"),t(x,Yn,0,0,15,15,13,19,2),n(x,Un,0,0,4,5,8,"z"),n(x,An,0,0,1,3,1,"z");let v=x.localToWorld(new M(0,0,15));n(a,Un,v.x,(209+v.y)/2,v.z,2,209-v.y)}s(a,0);let c=wl(o,{group:e,box:t,cyl:n,mesh:r,batchMarks:s},...Eo,1551528,-.65);c.name="vault-assistant";let l=[];for(let h of[-1,1]){let f=e(o,h<0?-455:395,68,4);h<0&&(f.rotation.y=Math.PI),t(f,Un,0,0,0,6,28,104);let p=t(f,Ls,-3.2,10,0,1,3,98,0,"lit"),m=wt(f,[["BEAM ON",-3.5,-2,0,1.9]]),g=wt(f,[["BEAM OFF",-3.5,-2,0,1.9]]);m.name="vault-warning",m.userData.c=16741208,l.push({light:p,on:m,off:g})}let u=e(o);n(u,16761937,-68,-28,128,5.2,2,"z");let d=n(u,16201539,-68,-28,130,3.5,3,"z",4,"lit");return(h,f,p)=>{o.visible=f,c.visible=!!p.staffInside,u.rotation.y=h.rot*Math.PI/180,d.position.z=p.vaultStop?129:130;for(let{light:m,on:g,off:x}of l)g.visible=!!p.beamOn,x.visible=!g.visible,m.userData.c=g.visible?16730169:Ls}}function Xh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new Ct,l=0;for(let u=0;u<i.length;++u){let d=i[u],h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(let u in s){let d=Wh(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let m=0;m<o[u].length;++m)f.push(o[u][m][h]);let p=Wh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Wh(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new un(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let m=u.getComponent(h,p);a.setComponent(h+d,p,m)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var Do=new M;function Zn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Do.copy(e),Do[n]=0,Do.normalize();let l=.5*o/(o+a),u=1-Do.angleTo(i)/c;return Math.sign(Do[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Tl=class i extends Lr{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new M,l=new M,u=new M(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,m=new M,g=.5/o;for(let x=0,v=0;x<d.length;x+=3,v+=2)switch(c.fromArray(d,x),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[x+0]=u.x*Math.sign(c.x)+l.x*s,d[x+1]=u.y*Math.sign(c.y)+l.y*s,d[x+2]=u.z*Math.sign(c.z)+l.z*s,h[x+0]=l.x,h[x+1]=l.y,h[x+2]=l.z,Math.floor(x/p)){case 0:m.set(1,0,0),f[v+0]=Zn(m,l,"z","y",s,n),f[v+1]=1-Zn(m,l,"y","z",s,t);break;case 1:m.set(-1,0,0),f[v+0]=1-Zn(m,l,"z","y",s,n),f[v+1]=1-Zn(m,l,"y","z",s,t);break;case 2:m.set(0,1,0),f[v+0]=1-Zn(m,l,"x","z",s,e),f[v+1]=Zn(m,l,"z","x",s,n);break;case 3:m.set(0,-1,0),f[v+0]=1-Zn(m,l,"x","z",s,e),f[v+1]=1-Zn(m,l,"z","x",s,n);break;case 4:m.set(0,0,1),f[v+0]=1-Zn(m,l,"x","y",s,e),f[v+1]=1-Zn(m,l,"y","x",s,t);break;case 5:m.set(0,0,-1),f[v+0]=Zn(m,l,"x","y",s,e),f[v+1]=1-Zn(m,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var At=15068402,We=10202811,Dt=6583682,_e=2635847,Et=1055526,an=1478299,Zr=5373935,Cl=Math.PI,gr=Cl/2,of=new Map;function Te(i,e=0,t=0,n=0){let r=new ms;return i.add(r),r.position.set(e,t,n),r}function Zi(i,e,t,n,r,s,o,a){let c=e+":"+t;of.has(c)||of.set(c,e==="cyl"?new Js(...t):e==="round"?new Tl(...t):e==="box"?new Lr(...t):e==="sphere"?new eo(...t):new to(...t));let l=new Vt(of.get(c),null);return l.userData={c:n,tag:a},i.add(l),l.position.set(r,s,o),l}function I(i,e,t,n,r,s,o,a,c=0,l){return Zi(i,c?"round":"box",c?[s,o,a,c>=5?3:1,c]:[s,o,a],e,t,n,r,l)}function ve(i,e,t,n,r,s,o,a="y",c=s,l){let u=Zi(i,"cyl",[c,s,o,s>18?64:24],e,t,n,r,l);return a==="z"&&(u.rotation.x=gr),a==="x"&&(u.rotation.z=-gr),u}function lf(i,e,t,n,r,s,o,a="z"){let c=Zi(i,"torus",[s,o,8,80],e,t,n,r);return a==="y"&&(c.rotation.x=gr),c}var Fo=(i,e)=>{i.matrixAutoUpdate=!1,i.matrix.copy(e),i.matrixWorldNeedsUpdate=!0};function Jn(i,e){let t=new Map;for(let n of i.children.slice(e))n.updateMatrixWorld(!0),n.traverse(r=>{if(!r.isMesh)return;let{c:s,tag:o}=r.userData,a=s+(o??"")+(r.geometry.index?"i":"v");t.has(a)||t.set(a,{c:s,tag:o,parts:[]}),t.get(a).parts.push(r.geometry.clone().deleteAttribute("uv").applyMatrix4(r.matrixWorld))}),n.removeFromParent();for(let{c:n,tag:r,parts:s}of t.values()){let o=new Vt(Xh(s),null);o.userData={c:n,tag:r},i.add(o)}}function Lx(i){I(i,10072250,-30,ge-1,97,880,2,975,0,"floor");let e=Te(i);I(e,15134708,-30,212,97,872,8,968);for(let a=-4;a<=3;a++){I(e,Dt,a*108,207,97,1,2,968),I(e,Dt,-30,207,97+a*108,872,2,1);for(let c of[-224,-10,204,418])I(e,We,a*108+45,206,c,42,3,95),I(e,16777215,a*108+45,204,c,38,2,91,0,"fixture")}Jn(e,0);let t,n,r,s=[];for(let a=0;a<4;a++){let c=Te(i);c.rotation.y=a*gr;let l=[385,465,580,405][a];s.push([c,l]),a===3?(I(c,2569800,-186.25,55,-l-3,627.5,420,5),I(c,2569800,448.75,55,-l-3,302.5,420,5)):I(c,2569800,0,55,-l-3,1250,420,5);for(let u=-7;u<=7;u++){let d=u*85;if(a===3&&(u===2||u===3)){I(c,11584978,d,166,-l,85,120,1);continue}I(c,12767962,d,53,-l,84.4,350,1),I(c,8232365,d,-70,-l+1,84.5,99,2),I(c,_e,d,-124,-l+2,85,11,3),I(c,11255499,d,151,-l+1,85,2,2),I(c,We,d,-19,-l+2,85,3,2),I(c,an,d,105,-l+1,85,5,1),Math.abs(u)%3===2&&(I(c,_e,d,55,-l+1,6,142,2),I(c,14744319,d,56,-l+2.1,2.8,136,.4,0,"lit"))}I(c,_e,0,184,-l+5,1160,10,8),I(c,16774105,0,181,-l+10,1160,4,3,0,"fixture");for(let u of[-85,85]){I(c,_e,u,125,-l+2,57,16,2);for(let d=-2;d<=2;d++)I(c,Dt,u,125+d*3,-l+3,55,1,1);I(c,At,u,-48,-l+3,26,10,2);for(let d=-1;d<=1;d++)I(c,_e,u+8*d,-48,-l+4,5,6,2)}if(a===0||a===2){for(let u of[-310,-255,-200]){I(c,2570054,u,-83,-l+29,55,92,54);for(let d of[-106,-72,-48])I(c,d===-48?We:7440797,u,d,-l+57,54,d===-106?42:22,2),I(c,Et,u,d+6,-l+59,23,2,3);I(c,At,u,-35,-l+31,55,4,60),I(c,_e,u,40,-l+4,53,80,6),I(c,6785681,u,40,-l+9,52,78,5),I(c,We,u,8,-l+13,24,2,3)}for(let u=0;u<6;u++){let d=-302+u*6;I(c,We,d,-28,-l+36,5,12,19),I(c,u%2?an:_e,d,-26,-l+46,4,5,2)}I(c,16774105,-255,-2,-l+11,162,2,7,0,"fixture"),I(c,Et,-238,-31,-l+24,9,8,16),I(c,_e,-238,-8,-l+19,42,29,4),I(c,1520963,-238,-8,-l+22,39,26,2);for(let u=0;u<4;u++)I(c,an,-248+u*2,-2-u*4,-l+24,12+u*4,1,1)}Jn(c,0),a===3&&Ei(c,{box:I,cyl:ve,group:Te,batchMarks:Jn},-233,41,-l+10,0,212),a===3&&(r=Te(c),I(r,Et,212.5,-12,-l+1,172,236,2),I(r,We,212.5,108,-l+5,185,9,12),t=Te(r,0,0,-l+9),I(t,_e,212.5,-12,0,170,232,8),I(t,9151925,212.5,-10,5,165,220,2),I(t,an,212.5,42,7,165,10,2),I(t,Dt,212.5,-97,7,165,46,2),I(t,Et,145,-13,9,5,42,5,1),I(r,_e,212.5,123,-l+4,48,14,8),n=I(r,Zr,212.5,123,-l+9,40,7,2,0,"lit")),I(c,Et,0,0,-l+3,12,23,5,1),I(c,4784025,0,0,-l+6,6,1.2,1,0,"lit"),I(c,4784025,0,0,-l+6,1.2,6,1,0,"lit")}ve(i,2635847,0,ge+.2,0,178,.6),ve(i,6781320,0,ge+.55,0,176,.4),ve(i,5333362,0,ge+.8,0,173,.3);for(let a of[132,133,164,170])lf(i,a===133?We:_e,0,ge+1,0,a,.26,"y");let o=i.children.length;for(let a=0;a<120;a++){let c=Te(i);c.rotation.y=a*Cl/60,I(c,a%5?Dt:We,0,ge+1.1,167,.45,.1,a%5?1.7:4)}return Jn(i,o),(a,c,l)=>{r.visible=!l,e.visible=a.y<203&&(l||a.x>-465&&a.x<405&&a.z>-385&&a.z<580);for(let[u,d]of s)u.visible=a.x*Math.sin(u.rotation.y)+a.z*Math.cos(u.rotation.y)>-d;t.position.x=c?172:0,n.userData.c=c?16759908:Zr}}function Dx(i){let e=Te(i);I(e,_e,0,-119,-156,171,20,118,6),I(e,We,0,-45,-162,164,142,98,16),I(e,At,0,0,-175,155,194,81,24);for(let p of[-1,1]){I(e,Dt,p*80,-62,-162,5,70,69,2);for(let m=0;m<12;m++)I(e,_e,p*83,-90+m*3,-160,1,1.2,49)}ve(e,_e,0,0,-132,105,31,"z");let t=Te(i);ve(t,Dt,0,0,-111,112,30,"z",115),ve(t,At,0,0,-93,115,9,"z",114),ve(t,We,0,0,-87,114,4,"z",111),ve(t,At,0,0,-83,111,5,"z",106),ve(t,_e,0,0,-80,93,2,"z"),lf(t,3658959,0,0,-78.6,92,1),ve(t,5532025,0,0,-78,89,3,"z",87),ve(t,3557720,0,0,-76,79,3,"z"),ve(t,2176067,0,0,-74,60,3,"z"),lf(t,Dt,0,0,-72,53,.6);let n=t.children.length;for(let p=0;p<72;p++){let m=Te(t);m.rotation.z=p*Cl/36,I(m,p%3?We:_e,0,100,-80.1,p%3?.43:1,.5+(p%3?2:5),1)}Jn(t,n),I(t,We,0,-86,-75,74,38,27,10),I(t,At,0,-84,-70,67,35,28,8),I(t,Dt,0,-85,-55,45,12,3,1);for(let p=-1;p<=1;p++)I(t,Et,0,-85+p*3,-53,39,1,1);I(t,We,0,73,-60,78,81,52,15),I(t,At,0,93,-38,80,53,130,15),I(t,12109777,0,83,-22,81,39,100,12),I(t,_e,0,79,-23,79,36,96,10),I(t,At,0,98,-13,82,42,102,14),I(t,At,0,90,1,82,52,78,14),I(t,We,0,83,1,83,40,79,12),I(t,At,0,85,2,83.4,38,79,12),I(t,_e,0,89,40.8,49,20,3,1.4),I(t,1187626,0,89,42.4,45,17,.7),I(t,Zr,0,76.7,41.7,33,.9,.6,0,"lit");for(let p of[-1,1]){I(t,_e,p*41.6,87,1,1.5,17,34,.7),I(t,an,p*42.45,87,1,.4,14,31);for(let m=0;m<7;m++)I(t,We,p*42.7,87,-10+m*3.3,.4,9,.65);for(let m=0;m<10;m++)I(t,Dt,p*40,96,-47+m*2,.7,11,.85);ve(t,_e,p*30,84,40,2,2,"z")}let r=[-10.4,10.4].map(p=>{let m=Te(t,p,80,41);return m.scale.setScalar(1.72),cf(m)}),s=Te(t,0,0,43.2);s.rotation.y=gr,wt(s,[["G",0,95,-15,.67],["C",0,95,5,.67]]),I(t,Dt,0,89,43,.6,12,.5);for(let p of[-19,2])I(t,an,p+10,95,43,6,1,.5,0,"lit"),ve(t,Zr,p+16,92,43,.8,.3,"z",.8,"lit");ve(t,_e,0,67,0,34,8,"y",38),ve(t,We,0,63,0,33,4);let o=t.children.slice(t.children.findIndex(p=>p.position.y===73)),a=Te(i);ve(a,At,0,58,0,30,8,"y",33),ve(a,Dt,0,53,0,28,3),ve(a,Et,0,50,0,26,4),ve(a,9149604,0,48,0,22,1),I(a,Et,0,47.3,0,21,.8,21);let c=a.children.length;for(let p=0;p<36;p++){let m=Te(a);m.rotation.y=p*Cl/18,I(m,p===0?an:Dt,0,57,31.5,p===0?2.7:.65,p%3?2:5,1)}Jn(a,c);let l=I(a,16772527,0,46.8,0,5,.2,5,0,"lit"),u=Te(i),d=["y1","y2","x1","x2"].map((p,m)=>{let g=m>1,x=g?36:29,v=m%2?1:-1,_=I(u,g?7639464:11848413,0,100-x,0,g?12:32,5,g?32:12,.3);return y=>{_.position[g?"x":"z"]=(g?1:-1)*(y[p]*x/100+v*6)}}),h=Ht.flatMap(([p,m],g)=>[0,1].map(x=>{let v=I(u,x?6998978:13940862,0,57,-(p+m)*.215,12,5,(m-p)*.43-.015);return _=>{v.position.x=_.leaves[g][x]*.43+(x?6:-6)}}));function f(p){r[0](p.g),r[1](p.c),a.visible=!p.cut;for(let m of o)m.visible=!p.cut;if(u.visible=!!p.cut,p.cut){Fo(u,Xt(p));for(let m of[...d,...h])m(p)}}return{g:t,col:a,lamp:l,cut:f}}function af(i,e){let t=e==="tube",n=e==="mv",r=Te(i);r.rotation.z=n?0:t?-gr:gr;let s=t?100:50;I(r,Dt,0,-75,-71,28,31,18,5);let o=Te(r);I(o,_e,0,-78,-46,13,15,54,4),I(o,We,0,-78,-49,15,16,42,3);let a=Te(r);return I(a,At,0,-78,-22,12,12,49,3),ve(a,Dt,0,-78,-4,9,15,"x"),ve(a,_e,0,-78,-4,6,16,"x"),I(a,We,0,(-78-s)/2,-4,11,Math.abs(78-s),11,3),t?(I(a,At,0,-107,0,34,24,37,7),I(a,_e,0,-95,0,26,6,24,2),ve(a,Dt,0,-91,0,9,5),I(a,Et,0,-88,0,12,2,12)):(I(a,Dt,0,-57,0,51,9,47,4),I(a,At,0,-53.5,0,55,7,51,3),I(a,Et,0,-50,0,47,.5,43),I(a,3754844,0,-49.7,0,44,.3,40),I(a,an,0,-53,25.5,26,1.4,.5)),c=>{a.position.z=-49*(1-c),o.position.z=-21*(1-c),a.position.y=(t?9:-14)*(1-c)}}function cf(i){let e=new Ct,t=new un(new Float32Array(522),3).setUsage(Hi),n=new un(new Float32Array(t.array.length),3);for(let a=0;a<n.count;a++)n.setZ(a,1);e.setAttribute("position",t),e.setAttribute("normal",n);let r=new Vt(e,null);r.userData={c:Zr,tag:"lit"},r.position.set(0,5,2.72),i.add(r);let s=[[0,2,1.8,.36],[.86,1,.36,1.9],[.86,-1,.36,1.9],[0,-2,1.8,.36],[-.86,-1,.36,1.9],[-.86,1,.36,1.9],[0,0,1.8,.36]],o=[63,6,91,79,102,109,125,7,127,111];return a=>{let c=Number.isFinite(a)?a.toFixed(a>=999.95?0:1):"";if(r.name===c)return;r.name=c,t.array.fill(0);let l=0;function u(d,h,f,p){for(let[m,g]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])t.setXYZ(l++,d+m*f/2,h+g*p/2,0)}if(c){let d=c.replace(".","").padStart(4);for(let h=0;h<4;h++){let f=[-4.2,-1.6,1,4.2][h];s.forEach(([p,m,g,x],v)=>{o[d[h]]&1<<v&&u(f+p,m,g,x)})}c.includes(".")&&u(2.6,-2,.53,.53)}t.needsUpdate=!0}}function Fx(i){let[e,t,n]=jr;I(i,_e,(e-25)/2,-99,n,-25-e,5,7),ve(i,We,e,-60,n,1.9,82),ve(i,_e,e,-26,n,2.7,14);let r=Te(i);I(r,_e,0,0,0,15,24,4,1.5),I(r,4413803,0,0,1.85,13.8,22.5,1,.45),I(r,Et,0,5,2.4,11.8,8,.4);for(let s of[-1,1])I(r,an,s*3,-3,2.6,5,4.2,.8),I(r,At,s*3,-3,3.05,2.5,.45,.12);return I(r,At,3,-3,3.05,.45,2.5,.12),I(r,Zr,0,-8,2.6,10.5,2,.6),Jn(r,2),r.position.set(e,t,n),r.rotation.set(-.55,-1.05,0,"YXZ"),cf(r)}function Ux(i){let e=Te(i),t=Te(e),n=Te(i),r=Fx(e);ve(e,_e,0,-126,115,40,6),I(e,We,0,-119,115,64,13,71,6),I(e,At,0,-99,115,54,38,57,8),I(e,Dt,0,-80,115,51,5,54,2);let s=I(e,8821417,0,0,115,43,1,47);I(t,_e,0,-25,115,47,24,56,4),I(t,At,0,-18,115,56,21,68,6),I(t,Dt,0,-8,115,51,6,65,2);for(let l of[-1,1]){I(t,_e,l*28,-17,115,2,10,41,.9),I(t,an,l*29,-17,115,.8,7,19);for(let u=0;u<4;u++)I(t,We,l*29.2,-17,126+u*2,.85,3,.8)}I(n,1121319,0,-2.6,52,52,4.8,228,1.7),I(n,3294034,0,-.45,52,51.8,.9,227,.4);let o=Te(n),a=Te(n);for(let l of[-1,1]){for(let u of Vr)I(o,We,l*24,.06,u,2.7,.08,.5);I(a,16758094,l*24,.25,0,4.2,.4,1.8)}Jn(o,0),Jn(a,0);for(let l of[-1,1]){I(n,We,l*26,-2,77,.25,1.4,170);for(let u=0;u<16;u++)I(n,Et,l*26.2,-2,5+u*10,.3,1,2.8);I(n,an,l*24,.01,58,.3,.05,204)}function c(l){e.rotation.y=l.rot*ae,t.position.y=l.z,s.scale.y=l.z+65,s.position.y=-80+s.scale.y/2,a.visible=Mt(l)&&Vr.includes(-l.objects.water.y),a.visible&&(a.position.z=-l.objects.water.y),Fo(n,ci(l))}return{updateTable:c,indicate:r}}function kx(i){let e=Te(i);I(e,We,15,33,0,2.5,2,43),I(e,_e,15,17,0,1,32,1),I(e,Dt,15,17,21.5,1.2,34,.7);let t=Te(e,15);I(t,an,0,0,0,3,1.3,2),I(t,We,-3.5,0,0,7,.6,.7),ve(t,an,-7.4,0,0,.7,1,"x"),I(t,16763507,1,0,22,3.4,.5,.6),I(e,_e,15,35,19,9,5,5,.45),I(e,Et,14,35,21.54,5,2.6,.12);let n=I(e,Dt,14,35,21.64,4,.65,.12);ve(e,We,18,35,21.6,.75,.4,"z");let r=Te(e),s=ve(r,Et,16,0,0,.25,1),o=new ar([[16,34,0],[16,36,3],[16,36,10],[17,39,17],[18,39,23],[18,35.5,24.5],[18,35,22.5]].map(l=>new M(...l))),a=new Vt(new Dr(o,24,.25,6),null);a.userData={c:Et},r.add(a);let c=new Vt(new Dr(new ar([[16,34,0],[23,36,1],[26,31,10],[26,30,22],[21,35,26],[18,35,22.5]].map(l=>new M(...l))),24,.28,6),null);c.name="outer-cable",c.userData={c:Et},r.add(c);for(let l of[4,10])I(e,We,16,35.5,l,1.8,1.8,.65);return ve(r,an,18,35,22.3,.45,1.6,"z"),l=>{let{water:u,chamber:d}=l.objects;if(e.visible=Mt(l),!e.visible||(t.visible=!!d?.mounted,r.visible=t.visible&&d.connected,c.visible=!!d?.sideLoop,a.visible=!c.visible,n.userData.c=r.visible?Zr:16756307,!t.visible))return;let h=d.h+ot.chamber[4]-u.h;t.position.y=h,s.position.y=(34+h)/2,s.scale.y=34-h}}function Bx(i){let e=new Ct,t=new un(new Float32Array(144),3).setUsage(Hi);e.setAttribute("position",t);let n=new Vt(e,null);n.userData={c:4375779,tag:"water"},i.add(n);let r;return s=>{if(n.visible=mt(s)&&Qe(s)>0,!n.visible)return;let o=s.objects.water,a=[o.fill,o.riseX,o.riseY].join();if(a===r)return;r=a;let c=td(o),l=c.map(f=>[f.x,Kt+f.h,f.z]),u=c.map(f=>[f.x,Kt,f.z]),d=0,h=(f,p,m)=>{t.setXYZ(d++,...f),t.setXYZ(d++,...p),t.setXYZ(d++,...m)};for(let f=0;f<c.length;f++){let p=(f+1)%c.length;f>=2&&(h(l[0],l[f-1],l[f]),h(u[0],u[f],u[f-1])),h(u[f],u[p],l[p]),h(u[f],l[p],l[f])}for(;d<t.count;)t.setXYZ(d++,...u[0]);t.needsUpdate=!0,e.computeVertexNormals(),e.attributes.normal.setUsage(Hi)}}function Nx(i){let e=Te(i),t=Te(e,...Fa);Zi(t,"cyl",[3.7,3.7,1,48],_e,0,-.6,0),Zi(t,"cyl",[3.2,3.2,.15,48],10145651,0,-.05,0),ve(t,Et,0,.04,0,1,.06),ve(t,10145651,0,.075,0,.89,.025);for(let s of[-1,1])I(t,_e,s*2.5,.05,0,1.4,.04,.065),I(t,_e,0,.05,s*2.5,.065,.04,1.4);let n=Zi(t,"sphere",[.7,24,12],16318418,0,.11,0);n.scale.y=.32;let r=[];for(let s of[-20,20])for(let o of[-20,20]){let a=ve(e,_e,s,0,o,.95,1);r.push(a)}return s=>{if(e.visible=Mt(s),!e.visible)return;let o=s.objects.water;n.position.x=.55*o.riseX,n.position.z=-.55*o.riseY;let a=kr(o);for(let c of r){let{x:l,z:u}=c.position,d=Kt-(Kt+l*a.x+u*a.z)/a.y;c.scale.y=.45-d,c.position.y=d+c.scale.y/2}}}function Ox(i){let e=Te(i),t=12355071;I(e,_e,-20.7,32,0,2.6,1.9,2.8),I(e,We,-20.7,33.7,0,1.3,3.6,1.6);let n=ve(e,_e,0,bs,0,.26,1,"x"),r=Te(e,0,bs);ve(r,At,-1.35,0,0,.43,1.8,"x"),ve(r,t,-2.25,0,0,.48,.4,"x"),Zi(r,"sphere",[.65,16,10],t,0,0,0,"lit"),ve(e,Et,-21.55,bs,0,.42,.6,"x");let s=Te(e);ve(s,t,-22.4,bs,0,.52,1.4,"x");let o=new ar([[-23,35,0],[-25,34,0],[-25,29,0],[-23,29,0],[-22,32,0]].map(c=>new M(...c))),a=new Vt(new Dr(o,16,.21,6),null);return a.userData={c:Et},s.add(a),c=>{let l=c.objects.water?.detector;e.visible=!!l,l&&(e.position.z=-l.y,r.position.x=l.x,n.scale.y=l.x+20.7,n.position.x=(l.x-20.7)/2,s.visible=l.connected)}}function qh(i){I(i,9284284,0,5,0,10,10,10,.4,"glass"),Zi(i,"sphere",[.45,16,12],11582148,0,5,0);for(let e=0;e<2;e++){let t=Te(i,0,5,0);t.rotation.y=e*gr,I(t,_e,0,0,5,.07,9,.05),I(t,_e,0,0,5,9,.07,.05)}}function zx(i){let e={};for(let m in ot)e[m]=Te(i);let{slabs:t,bb:n,chamber:r,water:s,ruler:o}=e,a=Array.from({length:10},(m,g)=>{let x=Te(t);return x.name="slab-"+(g+1),I(x,g%2?13031906:15265521,0,1+g*2,0,30,1.99,30,.19,"target"),I(x,an,0,1+g*2,15,.3,1.8,.08),x}),c=Te(t);c.name="field-marks";for(let m of[-5,5])I(c,16757043,m,.045,0,.14,.09,10.2),I(c,16757043,0,.045,m,10.2,.09,.14);Jn(c,0),qh(n);let l=I(s,At,0,.5,0,42,1,42),u=Nx(s),d=Bx(s),h=kx(s),f=Ox(s),p=I(s,4375779,0,ot.water[4]-dt/2,0,bi,dt,bi,0,"water");for(let m of[-1,1]){I(s,We,m*20.8,16.3,m*20.8,.6,31.4,.6),I(s,We,m*20.8,16.3,-m*20.8,.6,31.4,.6),I(s,At,m*20.8,31.7,0,.6,.6,42),I(s,At,0,31.7,m*20.8,42,.6,.6);for(let g=0;g<30;g++)I(s,Et,18,1+g,m*20.55,g%5?.7:1.5,.12,.1)}ve(r,Et,0,.4,0,.32,4,"x"),ve(r,At,5,.4,0,.4,6,"x"),ve(r,an,2,.4,0,.42,.5,"x"),ve(r,_e,11.5,.4,0,.16,7,"x"),I(o,16764513,0,.15,0,30,.3,3,0,"target");for(let m=0;m<301;m++)I(o,Et,-15+m*.1,.31,-1,.034,.025,m%10?m%5?.5:.8:1.5);return Jn(o,1),m=>{let g=Qe(m);c.visible=!!m.objects.slabs?.marked,c.position.y=2*on(m),a.forEach((x,v)=>{x.visible=v<on(m)}),l.scale.y=Mt(m)?.55:1,l.position.y=Kt-l.scale.y/2,u(m),d(m),p.visible=g>0&&!mt(m),p.scale.y=g/dt,p.position.y=1+g/2,h(m),f(m);for(let x in e)e[x].visible=!!m.objects[x],m.objects[x]&&Fo(e[x],sn(m,x))}}function $h(){let i=new ms,e=Te(i),t={group:Te,box:I,cyl:ve,mesh:Zi,batchMarks:Jn,phantom:qh,display:cf},n=Ed(i,t),r=Te(i),s=Gh(e,t),o=Hh(r,t),a=Te(i),c=Vh(a,t);a.updateMatrixWorld(!0);let l=Lx(e),{g:u,col:d,lamp:h,cut:f}=Dx(e),p=af(u,"mv"),m=af(u,"tube"),g=af(u,"panel"),x=Te(e),{updateTable:v,indicate:_}=Ux(x),y=zx(x);return{root:i,setup:x,indicate:_,update(b,S,T,E,L=!1,U=!1,N={},G,C){n(U&&C,N.inventory??b);let R=S.x<St,D=U&&L&&Sd(S);e.visible=!U||R||D,r.visible=U,a.visible=U&&(!R||D),U&&(o(L,R,N.beamOn),a.visible&&c(N.inventory??b,L,N,S,G),r.updateMatrixWorld()),e.visible&&(l(S,L,U),s(b,U,N),f(b),Fo(u,vs(b)),Fo(d,Xt(b)),h.visible=b.light,h.scale.set((b.x2-b.x1)*.532/5,1,(b.y2-b.y1)*.532/5),h.position.set((b.x2+b.x1)*.266,46.8,-(b.y2+b.y1)*.266),p(T),m(E),g(E),v(b),y(b),e.updateMatrixWorld(!0))}}}var Ii=(...i)=>new M(...i),jh={floor:1,lit:2,water:3,glass:4,target:5,fixture:6},El=i=>Math.max(0,Math.min(1,i));function uf(i,e,t){let n=i.getContext("2d"),r=t??$h(),s=new Ys(33,1,1,2400),o=document.createElement("canvas");t||(o.id="vaultGL",o.setAttribute("aria-hidden","true"),i.before(o));let a=new Set;r.root.traverse(B=>{B.isMesh&&a.add(B.geometry)});let c={lighting:1,geometries:a.size,profile:"standard",enabled:!1},l=null,u=!1;function d(){u=!0,l=null,h("cpu"),e()}function h(B){c.gpu=null;let z=B==="smooth";if(B!=="cpu"&&!u&&l?.smooth!==z){let xe=o.cloneNode(!1),te;try{if(te=xe.getContext("webgl2",{alpha:!1,antialias:z,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0}),!te)throw new Error("WebGL 2 unavailable");let ie=Uh(te,r,jh,c),le=te.getContextAttributes().antialias;o.removeEventListener("webglcontextlost",d),o.replaceWith(xe),o=xe,o.addEventListener("webglcontextlost",d),l?.gl.getExtension("WEBGL_lose_context")?.loseContext(),l={...ie,gl:te,smooth:z,aa:le}}catch(ie){te?.getExtension("WEBGL_lose_context")?.loseContext(),u=!l,console.warn("Unable to initialize requested WebGL mode.",ie)}}o.hidden=B==="cpu"||!l,i.dataset.renderer=o.hidden?"CPU":l.aa?"WebGL 2 + AA":"WebGL 2"}h(t?"cpu":"auto");let f,p,m,g,x,v,_,y,b,S,T=new Float32Array(3e4),E=new Ue,L,U=s.position;function N(B,z){if(!(B===p&&z===m&&(o.hidden?S:!S))){if(p=i.width=B,m=i.height=z,!o.hidden){o.width=B,o.height=z,S=b=f=x=_=y=v=null;return}S=n.createImageData(B,z),b=S.data,f=new Uint8Array(B*z),x=new Float32Array(B*z),_=new Uint32Array(B*z),y=new Uint8Array(B*z),v=new Float32Array(B*z)}}let G=s.matrixWorldInverse;function C(B){let{position:z,normal:xe}=B.geometry.attributes,te=B.geometry.index?.array;c.calls++,c.triangles+=(te?.length??z.count)/3,T.length<z.count*4+8&&(T=new Float32Array(z.count*4+8));let ie=z.array,le=xe.array,Q=B.matrixWorld.elements,oe=E.multiplyMatrices(G,B.matrixWorld).elements,pe=B.userData.c,re=jh[B.userData.tag]||0,W=T;for(let ee=0,q=0;ee<ie.length;ee+=3,q+=4){let ne=ie[ee],ce=ie[ee+1],he=ie[ee+2],we=-(oe[2]*ne+oe[6]*ce+oe[10]*he+oe[14]);Math.abs(we)<1e-5&&(we=-1e-5),W[q]=p/2+g*(oe[0]*ne+oe[4]*ce+oe[8]*he+oe[12])/we,W[q+1]=m/2-g*(oe[1]*ne+oe[5]*ce+oe[9]*he+oe[13])/we,W[q+2]=1/we,ne=le[ee],ce=le[ee+1],he=le[ee+2];let ke=Q[0]*ne+Q[4]*ce+Q[8]*he,je=Q[1]*ne+Q[5]*ce+Q[9]*he,Ye=Q[2]*ne+Q[6]*ce+Q[10]*he,Ve=1/(Math.sqrt(ke*ke+je*je+Ye*Ye)||1);ke*=Ve,je*=Ve,Ye*=Ve;let yt=Math.max(0,-.45*ke+.81*je+.37*Ye),Ge=Math.max(0,.7*ke+.44*je-.55*Ye),zt=Math.max(0,-.65*ke+.62*je+.44*Ye);W[q+3]=re===2?1:.7+.115*je+.35*yt+.27*Ge+.26*zt**20}let Ce=te?te.length:z.count;for(let ee=0;ee<Ce;ee+=3){let q=te?te[ee]*4:ee*4,ne=te?te[ee+1]*4:q+4,ce=te?te[ee+2]*4:ne+4;if(me(q)&&me(ne)&&me(ce))continue;let he=q/4*3,we=ne/4*3,ke=ce/4*3,je=ie[we]-ie[he],Ye=ie[we+1]-ie[he+1],Ve=ie[we+2]-ie[he+2],yt=ie[ke]-ie[he],Ge=ie[ke+1]-ie[he+1],zt=ie[ke+2]-ie[he+2],ln=Ye*zt-Ve*Ge,Ft=Ve*yt-je*zt,ei=je*Ge-Ye*yt,De=Math.abs(Q[0]*ln+Q[4]*Ft+Q[8]*ei),tn=Math.abs(Q[1]*ln+Q[5]*Ft+Q[9]*ei),cn=Math.abs(Q[2]*ln+Q[6]*Ft+Q[10]*ei),Ze=De>100*(tn+cn)?1:tn>100*(De+cn)?2:cn>100*(De+tn)?3:0;if(!me(q)&&!me(ne)&&!me(ce)){ze(q,ne,ce,Ze);continue}let K=[],Be=z.count*4;for(let[Ie,nt]of[[q,ne],[ne,ce],[ce,q]]){if(me(Ie)||K.push(Ie),me(Ie)===me(nt))continue;let Tt=1/W[Ie+2],Bn=1/W[nt+2],bt=(1-Tt)/(Bn-Tt);W[Be]=W[Ie]*Tt*(1-bt)+W[nt]*Bn*bt,W[Be+1]=W[Ie+1]*Tt*(1-bt)+W[nt+1]*Bn*bt,W[Be+2]=1,W[Be+3]=W[Ie+3]*(1-bt)+W[nt+3]*bt,K.push(Be),Be+=4}for(let Ie=2;Ie<K.length;Ie++)ze(K[0],K[Ie-1],K[Ie],Ze)}function me(ee){return W[ee+2]<0||W[ee+2]>1}function ze(ee,q,ne,ce){let he=W[ee],we=W[ee+1],ke=W[q],je=W[q+1],Ye=W[ne],Ve=W[ne+1],yt=(Ye-he)*(je-we)-(Ve-we)*(ke-he);if(yt<=1e-5)return;let Ge=Math.max(0,Math.ceil(Math.min(he,ke,Ye))),zt=Math.min(p-1,Math.max(he,ke,Ye)),ln=Math.max(0,Math.ceil(Math.min(we,je,Ve))),Ft=Math.min(m-1,Math.max(we,je,Ve));if(Ge>zt||ln>Ft)return;let ei=(we-Ve)/yt,De=(je-we)/yt,tn=(Ye-he)/yt,cn=(he-ke)/yt,Ze=W[ee+2],K=W[q+2]-Ze,Be=W[ne+2]-Ze,Ie=W[ee+3],nt=W[q+3]-Ie,Tt=W[ne+3]-Ie;for(let Bn=ln;Bn<=Ft;Bn++){let bt=ei*(Ge-he)+tn*(Bn-we),ti=De*(Ge-he)+cn*(Bn-we),ni=Bn*p+Ge;for(let es=Ge;es<=zt;es++,ni++,bt+=ei,ti+=De){if(bt<-1e-5||ti<-1e-5||bt+ti>1.00001)continue;let No=Ze+K*bt+Be*ti;No<=x[ni]||(x[ni]=No,x!==$&&(f[ni]=ce,y[ni]=re,v[ni]=Ie+nt*bt+Tt*ti,_[ni]=pe))}}}}let R=t?192:768,D,$;function V(B,z){if(D===B)return;D=B,$??=new Float32Array(R*R);let xe=[p,m,g,x,G];p=m=R,g=R/.42,x=$,$.fill(0),G=z,r.setup.traverseVisible(te=>{te.isMesh&&C(te)}),[p,m,g,x,G]=xe}function st(B,z){let xe=ao(B),{x:te,y:ie,z:le}=U,Q=L,oe=Xt(B).invert().elements,pe=so(B),re=Math.min(1.5,p/1e3),W=Math.max(1,Math.round(3*re)),Ce=Math.round(11*re)||2,me=[W,-W,W*p,-W*p,Ce,-Ce,Ce*p,-Ce*p],ze=Math.cos(B.rot*ae),ee=Math.sin(B.rot*ae);for(let q=0,ne=0;q<m;q++){let ce=(m/2-q)/g;for(let he=0;he<p;he++,ne++){let we=ne*4,ke=x[ne];if(b[we+3]=255,!ke){b[we]=38,b[we+1]=51,b[we+2]=69;continue}let je=1/ke,Ye=(he-p/2)/g,Ve=te+je*(Q[0]*Ye+Q[4]*ce-Q[8]),yt=ie+je*(Q[1]*Ye+Q[5]*ce-Q[9]),Ge=le+je*(Q[2]*Ye+Q[6]*ce-Q[10]),zt=y[ne],ln=_[ne],Ft=v[ne]*c.lighting,ei=0;if(!z&&zt!==2){for(let K=0;K<8;K++){let Be=(x[ne+me[K]]-ke)*je*je;Be>0&&Be<60&&(ei+=Math.min(1,Be/(K<4?4:12))*(1-Be/60))}Ft*=1-ei*.087}if(yt<ge+2){let K=Ve*ze-Ge*ee,Be=Ve*ee+Ge*ze-114,Ie=Ve*Ve*6e-5+(Ge+119)*(Ge+119)*1e-4,nt=(K*K+Be*Be)*26e-5;if(Ft*=1-.54/(1+Ie*Ie)-.56/(1+nt*nt)-.14/(1+(K*K+Be*Be*.1)*32e-5),Ft*=1-.1*El((Ve*Ve+Ge*Ge)/12e4),zt===1){Ft*=Eh(Ve,Ge,de.monitor.routes?.positions,de.monitor.routes?.visit);let Tt=Math.min(Math.abs(Ve-Math.round(Ve/60)*60),Math.abs(Ge-Math.round(Ge/60)*60));Ft*=1-.095*El(1-Tt/(.25+.9*je/g))}}let De=Ye*Ye+ce*ce;if(Ft*=1-Math.min(.13,.065*De),zt===6)Ft=c.lighting;else if(yt>148&&yt<212){let K=El((yt-148)/37);Ft+=.21*c.lighting*K*K*(3-2*K)}let tn=(ln>>16)*Ft,cn=(ln>>8&255)*Ft,Ze=(ln&255)*Ft;if(zt===2&&(tn=ln>>16,cn=ln>>8&255,Ze=ln&255),zt===3||zt===4){let K=zt===3?.56:.65;tn+=K*74,cn+=K*36,Ze+=K*42}if(B.light){let K=it-(oe[1]*Ve+oe[5]*yt+oe[9]*Ge);if(K>54&&K<220){let Be=(oe[0]*Ve+oe[4]*yt+oe[8]*Ge)*100/K,Ie=-(oe[2]*Ve+oe[6]*yt+oe[10]*Ge)*100/K;if(Be>=B.x1&&Be<=B.x2&&Ie>=B.y1&&Ie<=B.y2&&$[Math.round(R*(.5-Ie/42))*R+Math.round(R*(.5+Be/42))]*(K-.23)<=1){let nt=Math.min(59,Math.floor(Ie<-10?Ie+20:Ie<10?30+Ie*2:Ie+40));if(nt>=0&&Be>=B.leaves[nt][0]&&Be<=B.leaves[nt][1]){let Tt=Math.min(Math.abs(Be),Math.abs(Ie))<Math.max(.05,.48*je/g)?.52:1;tn=(tn*.35+210)*Tt,cn=(cn*.32+128)*Tt,Ze=(Ze*.23+10)*Tt}}}}if(B.laser&&Ve<=qi&&yt>ge+2&&zt!==2){let K=f[ne],Be=Math.min(K===1?1e3:Math.abs(Ve-xe.x),K===2?1e3:Math.abs(yt-xe.y),K===3?1e3:Math.abs(Ge-xe.z)),Ie=Math.max(.055,je/g);if(Be<Ie*5){let nt=El(1.22-Be/Ie),Tt=.55/(1+2*(Be/Ie)**2);tn=tn*(1-.86*nt)+12*nt,cn+=200*(nt+Tt),Ze=Ze*(1-.45*nt)+88*(nt+Tt)}}b[we]=tn,b[we+1]=cn,b[we+2]=Ze}}n.putImageData(S,0,0)}let F=new Zs,j=new Ue;function k(B){let z=B.clone().applyMatrix4(s.matrixWorldInverse);return[p/2-g*z.x/z.z,m/2+g*z.y/z.z,-z.z]}function J(B,z,xe,te=1,ie=!1,le=!1){let Q=Dh(B,z,F.planes);if(!Q)return;let[oe,pe,re]=k(Q[0]),[W,Ce,me]=k(Q[1]);if(!o.hidden&&!le)return l.line(oe,pe,re,W,Ce,me,xe,te,ie);let ze=Math.min(2500,Math.ceil(Math.hypot(W-oe,Ce-pe)/2))||1;n.beginPath(),n.lineWidth=te,n.strokeStyle=xe;let ee=!1;for(let q=0;q<=ze;q++){let ne=q/ze,ce=oe+(W-oe)*ne,he=pe+(Ce-pe)*ne,we=(1-ne)/re+ne/me,ke=le||we*1.002>=x[Math.round(he)*p+Math.round(ce)];ke&&ee?n.lineTo(ce,he):n.moveTo(ce,he),ee=ke}ie&&n.setLineDash([5,5]),n.stroke(),n.setLineDash([])}function Se(B,z,xe,te){n.strokeStyle="#182631",n.lineWidth=2*xe,n.beginPath(),n.arc(B,z,6*xe,0,Math.PI*2),n.stroke(),n.fillStyle=te,n.beginPath(),n.arc(B,z,4.5*xe,0,Math.PI*2),n.fill()}function He(B,z){if(B.laser){let{x:pe,y:re,z:W}=ao(B);for(let[Ce,me]of[[Ii(-405,re,W),Ii(405,re,W)],[Ii(pe,re,495),Ii(pe,re,-300)],[Ii(pe,250,W),Ii(pe,re,W)]])J(Ce,me,"#39ff9320",4*z),J(Ce,me,"#46ff9caa",1.15*z)}let xe=Xt(B),te=Br(B),{distance:ie}=dr(B),le=Math.min(155,ie),Q=(pe,re,W)=>Ii(pe*W/100,100-W,-re*W/100).applyMatrix4(xe);if(B.beam){let pe=so(B),re=[];for(let Ce=0;Ce<pe.length;Ce++){let[me,ze,ee,q]=pe[Ce],ne=pe[Ce-1],ce=pe[Ce+1];for(let[he,we]of[[0,me],[1,ze]])(!ne||ne[3]!==ee||ne[he]!==we)&&re.push([we,ee]),(!ce||ce[2]!==q||ce[he]!==we)&&re.push([we,q]);J(Q(me,ee,le),Q(me,q,le),"#ffe29a",1.2*z),J(Q(ze,ee,le),Q(ze,q,le),"#ffe29a",1.2*z),(!ne||ne[3]!==ee)&&J(Q(me,ee,le),Q(ze,ee,le),"#ffe29a",1.2*z),(!ce||ce[2]!==q)&&J(Q(me,q,le),Q(ze,q,le),"#ffe29a",1.2*z)}let W=re;if(re.length>8){W=[];for(let Ce=0;Ce<8;Ce++){let me=Ce*Math.PI/4,ze=([q,ne])=>q*Math.cos(me)+ne*Math.sin(me),ee=re.reduce((q,ne)=>ze(q)>ze(ne)?q:ne);W.includes(ee)||W.push(ee)}}for(let[Ce,me]of W)J(Q(Ce,me,B.cut?0:53.3),Q(Ce,me,le),"#ffcf69aa",z);if(re.length===4&&le>53.3&&!B.cut){let Ce=[re[0],re[1],re[3],re[2]];n.fillStyle="#ffcb5620";for(let me=0;me<4;me++){let ze=Ce[me],ee=Ce[(me+1)%4],q=Lh([Q(...ze,53.3),Q(...ee,53.3),Q(...ee,le),Q(...ze,le)],F.planes);if(!(q.length<3)){n.beginPath();for(let ne of q){let[ce,he]=k(ne);n.lineTo(ce,he)}n.fill()}}}J(te,Q(0,0,164),"#ffda85",1.35*z,!0)}if(B.objects.chamber){let pe=Xe(B),re=pe?.center??gt(B,"chamber"),W=pe?.submerged;if(W){let ee=re.clone().setY(pe.surface.y);J(ee,re,"#132839",3*z,!1,!0),J(ee,re,"#f7faff",1.5*z,!0,!0);let q=Ii(1,0,0).transformDirection(sn(B,"chamber")),ne=ce=>re.clone().addScaledVector(q,ce);J(ne(-2),ne(15),"#182631",4*z,!1,!0),J(ne(2),ne(8),"#edf3fb",2.5*z,!1,!0)}let[Ce,me,ze]=k(re);ze>0&&(W||!o.hidden||ze*x[Math.round(me)*p+Math.round(Ce)]>1.01)&&Se(Ce,me,z,"#ffca73")}let oe=mo(B);if(oe&&F.containsPoint(oe)){let[pe,re]=k(oe);Se(pe,re,z,"#ce97ff")}if(B.objects.bb){let[pe,re,W]=k(gt(B,"bb"));W>0&&(n.fillStyle="#253344",n.strokeStyle="#f8fafa",n.lineWidth=z,n.beginPath(),n.arc(pe,re,Math.max(2,g*.45/W),0,Math.PI*2),n.fill(),n.stroke())}if(B.markers||B.cut){J(te,Ii(),"#ffce71",1.4*z,!0,!0);for(let[pe,re,W]of[[te,"MV source","#ffd580"],[Ii(),"Isocenter","#7dfbe9"]]){let[Ce,me,ze]=k(pe);ze<1||(n.save(),n.translate(Ce,me),n.scale(z,z),n.strokeStyle=W,n.lineWidth=1.5,n.beginPath(),n.arc(0,0,6,0,Math.PI*2),n.stroke(),n.fillStyle=W,n.beginPath(),n.arc(0,0,2,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(5,-5),n.lineTo(32,-28),n.lineTo(42,-28),n.stroke(),n.fillStyle="#0a1727e6",n.fillRect(42,-41,87,26),n.fillStyle=W,n.font="600 13px Inter, sans-serif",n.fillText(re,50,-23),n.restore())}}}function de(B,z,xe,te,ie,le){let{clientWidth:Q,clientHeight:oe}=i;c.calls=c.triangles=c.visible=0,c.textures=o.hidden?0:1;let{width:pe,height:re,scale:W}=t?i:Ph(Q,oe,devicePixelRatio,ie,!o.hidden,c.profile);if(N(pe,re),s.fov=le?.fov??33,s.aspect=p/m,s.far=le?.department&&le.x>=St?4200:2400,s.updateProjectionMatrix(),g=m/(2*Math.tan(s.fov*ae*.5)),le)U.set(le.x,le.y,le.z),s.rotation.set(le.pitch,-le.yaw,0,"YXZ");else{let{az:ee,el:q,dist:ne,target:ce}=z;U.set(Math.sin(ee)*Math.cos(q),Math.sin(q),Math.cos(ee)*Math.cos(q)).multiplyScalar(ne).add(ce),s.lookAt(ce)}s.updateMatrixWorld(),F.setFromProjectionMatrix(j.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),L=s.matrixWorld.elements,c.steps=de.monitor.routes?.positions,c.visitor=de.monitor.routes?.visit,r.update(B,U,xe,te,c.door,le?.department,de.monitor,F,le?.cart),le?.department&&U.x>=St&&(B={...B,light:!1,laser:!1});let me=B.light&&Ih(B),ze=B.light&&Xt(B).multiply(new Ue().makeTranslation(0,it,0)).multiply(new Ue().makeRotationX(-Math.PI/2)).invert();if(o.hidden?(B.light&&V(me,ze),x.fill(0),r.root.traverseVisible(ee=>{ee.isMesh&&bl(ee,F)&&(c.visible++,C(ee))}),st(B,ie)):(n.clearRect(0,0,p,m),l.render(B,s,g,me,ze,F)),!t)return le?.department?U.x<qi&&He({...B,beam:!1},W):He(B,W),o.hidden||l.flush(),s}if(!t){let B,z,xe=new hl((te,ie,le,Q,oe,pe,re,W)=>{B||(z=document.createElement("canvas"),z.width=te.width,z.height=te.height,B=uf(z,null,r)),Object.assign(B.stats,{lighting:re,door:W}),B.monitor=pe,B(le,null,Q,oe,!0,ie),te.getContext("2d").drawImage(z,0,0)});de.capture=(te,ie,le,Q,oe)=>{xe.update(te,ie,le,Q,de.monitor,c.lighting,c.door,oe),c.feedFrames=xe.frames}}return de.monitor={},de.indicate=r.indicate,de.stats=c,de.setMode=h,de}var Vx={cut:Po,box:_u,book:bu,walk:Pu,notebook:Nu,reset:Gu,down:Su,focus:ju,expand:Cu,plus:Hu,minus:Fu,wide:Du,orbit:Ou,move:Bu,mouse:ku,info:pl,Machine:gl,Field:$u,Couch:yu,Equipment:Mu,QA:xl,rotation:Wu,imaging:Uu,eye:Eu,mv:zu,kv:qu,laser:Au,light:Zu,beam:wu,markers:Lu,slabs:Po,water:Tu,chamber:Vu,bb:xl,ruler:Xu,close:Ku,slider:Yu,mlc:ml,iso:Ru,locate:Iu,remove:Ju},O=i=>document.querySelector(i),Pl=i=>[...document.querySelectorAll(i)],vr=i=>'<b data-icon="'+i+'"></b>';function Kh(){for(let i of Pl("b[data-icon]:empty")){let[e,t,n]=Vx[i.dataset.icon];i.innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+n.map(([r,s])=>"<"+r+" "+Object.entries(s).map(([o,a])=>o+'="'+a+'"').join(" ")+"/>").join("")+"</svg>"}}var rt=O("#scene"),en=uf(rt,()=>{gf(),En()}),mi=O("#panel"),kn=O("dialog"),xi=new Map,Qn=[],Di=[],gi=[],Us=[],yr=[],Oe=!1,Kr=100,Cn=null,Qh={start:0,end:dt,step:1},ks={...Qh},ye=new vl(i=>Li!=="Equipment"||hn(w,Xe(w)).error?!1:(Nr(w,i),vf()),()=>Jt()),w=fr(),Li="Machine",Rt=null,Me={},Il=0,ep=0,Ds=0,Fs=0,ff=0,df=!1,hf=i=>+i.toFixed(2),Ot=i=>i.toFixed(1),yn=uh(),Qr=fh(()=>w,i=>{ye.reset(),Or(w),Jt(i),i&&yn.placement(w)}),bn=yh(rt,()=>w,En,en.monitor),tp=new Ja,Zt=rh({shift:tp,audio:yn,walk:bn,state:()=>_r?.state??w,pause:()=>ye.pause(),refresh:Jt,rebuild:Nt,notes:Us,modal:vn,log:yr,review:()=>Uo("logQA"),water:{logs:{exposures:Qn,pairs:Di,survey:gi},exportBench(i){br("mpvl-instrument-bench.csv",i)},exportCharge(){br("mpvl-synthetic-charge.csv",zc(hr(Qn)))},get meter(){return Oe},get mu(){return Kr},count(i){return i==="survey"?gi.length:i==="pair"?Di.length:Oe?Qn.length:xi.size},maxMU:lo,review(i){if(i==="survey")return Uo("surveyReview");if(i==="pair")return Uo("reviewPairs");pf()},setup(){ue||Rt||ye.active||(oo(w),Oe=!0,Nt())},setMeter(i){Oe=i,Jt()},acquire(i){if(!Zt.active||ye.active||ue||Rt)return;if(i==="survey")return op();if(i==="pair"){let t=sp();return t?"Saved pair \xB7 Moving "+Ot(t.raw)+" \xB7 Fixed "+Ot(t.reference)+" \xB7 Corrected "+Ot(t.corrected)+" a.u.":void 0}if(!vf())return;let e=hn(w,Xe(w)).depth;return"Saved at "+Ot(e)+" cm \xB7 "+(Oe?Cn.charge.toFixed(3)+" nC":Ot(xi.get(e))+" a.u.")}},transfer(i,e){ue||Rt||ye.active||(e?!e.place(w):!tl(w,i))||(yn.transfer(i),Nt())},restoreKit(i,e){w=i,Oe=e,Nt()},equipment(i,e){ue||Rt||ye.active||!Ms(w,i,e)||(i==="water"&&["place","prepare"].includes(e)&&(Oe=!0),yn.equipment(w,e),Nt())},record(i){if(ue||Rt||ye.active)return;let e=up(i);return e&&yn.consoleReading(),e},edit(i,e){if(!(ue||ye.active||!bn.held)){if(i==="width"||i==="position")return ap(i,e);if(Object.hasOwn(Bt,i))return fd(w,i,e),Jt();if(i==="slabs")return Uc(w,e)&&yn.placement(w),Jt();if(i==="index")return id(w,e)?(yn.placement(w),Nt()):void 0;["z","depth","mu","riseX","riseY","refDrift"].includes(i)?Bo(i,e):w[i]=e,Jt()}}}),Hx=bh(rt,en.stats,En);hh(bn,Zt);O("#lighting").onchange=i=>{en.stats.lighting=+i.target.value,En()};O("#door").onchange=i=>{if(!i.target.checked&&bn.inDoorway){i.target.checked=!0;return}en.stats.door=i.target.checked,Jt(),yn.door()};function gf(){O("#rendererStatus").textContent=rt.dataset.renderer}O("#rendererMode").onchange=i=>{en.setMode(i.target.value),gf(),En()};gf();function Kn(i="Perspective"){let e=rt.clientWidth/rt.clientHeight,[t,n,r,s]={Perspective:[-48,18,635,7],Front:[0,5,640,0],Side:[-90,4,608,0],Overhead:[0,89.99,655,0],Isocenter:[-35,25,145,0],Head:[-25,-19,125,0]}[i]||[-48,18,635,7];Me={az:t*ae,el:n*ae,dist:r*Math.max(1,1.19/e),target:new M(0,i==="Perspective"?-9:i==="Head"?65:0,s)},O("#view").value=i,En()}function En(i=!1){df=i,clearTimeout(ep),Il||(Il=requestAnimationFrame(np))}function np(i){if(i-ff<15){Il=requestAnimationFrame(np);return}O("#view").value==="Head"&&(Me.target.set(65*Math.sin(w.g*ae),65*Math.cos(w.g*ae),0),Me.az=Math.atan2(-.41*Math.cos(w.g*ae)-.33*Math.sin(w.g*ae),.85),Me.el=Math.asin(.41*Math.sin(w.g*ae)-.33*Math.cos(w.g*ae))),Il=0;let e=Math.min(.18,(i-ff)/470);ff=i,Ds+=et(+w.mv-Ds,-e,e),Fs+=et(+w.kv-Fs,-e,e);let t=Ds!==+w.mv||Fs!==+w.kv,n=bn.advance(i),r=Zt.advanceStaff(i);t||=r;let s=performance.now(),o=Zt.cameras,a=!!o?.[1];try{en.capture(o,w,Ds,Fs,i)}catch(l){console.warn("Vault camera unavailable",l),en.capture(null),a=null}o&&Zt.cameraStatus(a);let c=en(w,Me,Ds,Fs,df||t,bn.view);yn.frame(c,w,Ds,Fs,i,Zt.active),Zt.active?Zt.draw(c):(Qr.draw(c),Gx(c)),Hx(i,performance.now()-s),n?En(!0):t?En():df&&rt.dataset.renderer==="CPU"&&(ep=setTimeout(()=>En(),240))}function Gx(i){let e=O("#axis").getContext("2d");e.clearRect(0,0,210,210),e.save(),e.translate(105,105);let t=[[1,0,0,"X","#ff797c"],[0,0,-1,"Y","#61e2a8"],[0,1,0,"Z","#75b5ff"]];for(let[n,r,s,o,a]of t){let c=new M(n,r,s).transformDirection(i.matrixWorldInverse),l=c.x*64,u=-c.y*64;e.beginPath(),e.moveTo(-l*.6,-u*.6),e.lineTo(0,0),e.lineWidth=4,e.strokeStyle=a+"66",e.stroke(),e.beginPath(),e.moveTo(0,0),e.lineTo(l,u),e.strokeStyle=a,e.stroke(),e.fillStyle=a,e.beginPath(),e.arc(l,u,18,0,Math.PI*2),e.fill(),e.fillStyle="#112130",e.font="bold 23px Inter, sans-serif",e.textAlign="center",e.fillText(o,l,u+8)}e.restore()}function Yh(i,e=!1){let t=i.getContext("2d"),n=i.width,r=n/46;t.save(),t.fillStyle="#0a1320",t.fillRect(0,0,n,n),t.translate(n/2,n/2),t.scale(r,-r),e||t.rotate(w.c*ae),!e&&w.c%90!==0&&t.scale(.76,.76);let s=(a,c,l,u,d)=>{t.fillStyle=d,t.fillRect(a,c,l,u)};e&&Ht.forEach(([a,c],l)=>{let[u,d]=w.leaves[l],h=l===w.pair;s(-20,a,u+20,c-a-.04,h?"#21978b":"#355564"),s(d,a,20-d,c-a-.04,h?"#21978b":"#46556b"),h&&s(-20,a,40,c-a,"#5eeeda44")});for(let[a,c,l,u]of so(w))s(a,l,c-a,u-l,"#f4c96799");for(let a=-20;a<=20;a+=e?1:5){let c=a===0?"#b3d5e8aa":a%5?"#7499ba1a":"#7499ba40";s(a,-20,1.5/r,40,c),s(-20,a,40,1.5/r,c)}t.strokeStyle="#ffda83",t.lineWidth=e?.105:.31,t.strokeRect(w.x1,w.y1,w.x2-w.x1,w.y2-w.y1),t.fillStyle="#f9fbff",t.beginPath(),t.arc(0,0,e?.14:.46,0,Math.PI*2),t.fill();let o=$c(w);o&&(t.beginPath(),t.arc(o.u,o.v,e?.42:.93,0,Math.PI*2),t.fillStyle="#ce97ff",t.fill(),t.lineWidth=e?.12:.3,t.strokeStyle="#241434",t.stroke()),t.scale(1,-1),t.font="600 "+(e?1.05:3.1)+"px Inter, sans-serif",t.textAlign="center",t.fillStyle="#adbfce";for(let[a,c,l]of[["Y",0,-20.2],["X",21,1]])t.fillText(a,c,l);if(e)for(let a=-20;a<=20;a+=5)t.fillText(a,a,21.6),t.fillText(a,-21.5,-a+.3);t.restore()}function Jt(i=!1){let{distance:e,name:t}=dr(w),n=ue?.id==="odi";en.indicate(ue?null:e),n&&(e=ue.result.indicated),ue&&(O("#instrument").innerHTML=wh(ue)),O("#bev").disabled=!!ue,O("#bev").title=ue?"Field controlled by QA setup":"Expand beam\u2019s-eye view",O("#odi").innerHTML=Number.isFinite(e)?e.toFixed(n?2:1)+" <em>cm</em>":"\u2014",O("#odiRow").title=t?"Optical distance to "+t:"Central axis misses all setup surfaces",O("#dims").innerHTML=hf(w.x2-w.x1)+" \xD7 "+hf(w.y2-w.y1)+" <em>cm</em>",Zt.active||Yh(O("#field")),O("#editor")&&Yh(O("#editor"),!0);for(let r of Pl("[data-key]")){let s=r.dataset.key,o=ip(s);s==="slabs"&&(r.max=xs(w)),s==="o.h"&&w.active==="slabs"&&(r.max=60-Gn(w,"slabs")),s==="depth"&&(r.max=Qe(w)||dt),r.type==="range"?(r.value=o,r.style.setProperty("--val",(o-r.min)/(r.max-r.min)*100+"%")):r.type==="number"&&document.activeElement!==r?r.value=r.step==="1"?o:Ot(o):r.getAttribute("role")==="switch"&&r.setAttribute("aria-checked",o)}if(O("#laserWarning").hidden=Li==="QA"||!Object.values(w.laserMm).some(Boolean),O("#qaReadout")&&tv(),O("#scan")&&Kx(),O("#tankSetup")&&(qx(),oh(w,ye.active,Di.length)),O("#surveyPanel")&&Ka(O("#surveyPanel"),w,ye.active,gi.length),O("#tankReference")&&(O("#tankReference").textContent=Qe(w)?"water surface":"tank floor"),Zt.beamOn&&!en.monitor.beamOn&&yn.beamStart(),en.monitor.beamOn=Zt.beamOn,Object.assign(en.monitor,Zt.monitor),en.monitor.inventory=_r?.state??w,en.monitor.water=!!w.objects.water,en.monitor.reading=ue||Rt||ye.active?null:w.objects.water?Xe(w)?.depth:w.laser?Wn(w)?.distance:null,Zt.sync(e,t,Rt?"Finish the unknown shift in Laboratory to use the equipment.":ue?"Temporary QA station. Return to Laboratory to operate it.":ye.active?"Scan paused. Return to Laboratory to resume or stop it.":""),Qr.sync(ye.active),O("#offset")){let r=gt(w,w.active);O("#offset").textContent=[r.x,-r.z,r.y].map(Ot).join(" / ")+" cm"}for(let r of Pl(".rowInfo"))r.textContent="Y from "+Ht[w.pair].join(" to ")+" cm";En(i)}function ip(i){return i==="slabs"?on(w):i.startsWith("ref.")?(w.objects.water.detector??po)[i.slice(4)]:i==="riseX"||i==="riseY"?w.objects.water[i]:i==="fill"?Qe(w):i==="mu"?Kr:i.startsWith("test.")?ue.values[i.slice(5)]:i.startsWith("laser.")?w.laserMm[i.slice(6)]:i==="depth"?hf(Xe(w).depth??0):i==="pair"?w.pair+1:i==="A"||i==="B"?w.leaves[w.pair][+(i==="B")]:i.startsWith("o.")?w.objects[w.active][i.slice(2)]:w[i]}function Bo(i,e){if(ye.reset(),e=Math.round(e*10)/10,i.startsWith("o.")&&Qr.reset(),i==="slabs")Uc(w,Math.round(e));else if(i==="mu")Kr=Math.round(e);else if(i.startsWith("test.")){let t=i.slice(5);ue.values[t]=Sn[ue.id].inputs[t].step===1?Math.round(e):e,ko()}else if(i.startsWith("laser."))w.laserMm[i.slice(6)]=e;else if(i==="riseX"||i==="riseY")w.objects.water[i]=e;else if(i.startsWith("ref."))w.objects.water.detector[i.slice(4)]=e;else if(i==="fill")jc(w,e);else if(i==="depth")Nr(w,e);else if(i==="pair")w.pair=Math.round(e)-1;else if(i==="A"||i==="B"){let t=w.leaves[w.pair];i==="A"?t[0]=Math.min(t[1],e):t[1]=Math.max(t[0],e)}else if(i.startsWith("o.")){let t=w.objects[w.active],n=i==="o.h"?e-t.h:0;t[i.slice(2)]=e,Or(w,n)}else/^[xy][12]$/.test(i)?w[i]=i[1]==="1"?Math.min(e,w[i[0]+"2"]):Math.max(e,w[i[0]+"1"]):w[i]=e}function pt(i,e,t,n,r="cm",s=!1,o=.1){let a=' data-key="'+i+'" aria-label="'+e+'" min="'+t+'" max="'+n+'" step="'+(i==="pair"?1:o)+'"';return'<div class="control"><div class="line">'+e+'<div class="numbers"><input type="number"'+a+"><em>"+r+'</em></div></div><input type="range"'+a+">"+(s?'<div class="ticks">'+[0,90,180,270,360].map(c=>"<span>"+c+"\xB0</span>").join("")+"</div>":"")+"</div>"}var xr=(i,e)=>'<button class="switch" role="switch" data-key="'+i+'">'+vr(i)+e+"</button>",Tn=(i,e,t)=>"<section><h2>"+vr(i)+e+"</h2>"+t+"</section>",Z=(i,e,t="")=>'<button class="'+t+'" data-act="'+i+'">'+e+"</button>",ct=(...i)=>'<div class="row">'+i.join("")+"</div>";function rp(){return pt("pair","Leaf pair",1,60,"/ 60")+'<p class="rowInfo"></p>'+pt("A","Bank A tip",-20,20)+pt("B","Bank B tip",-20,20)+ct(Z("open","Retract all"),Z("round","Circle"),Z("close","Close all"))}function Wx(){return Tn("water","Chamber depth in water","<p>Replace the couch setup. Start with an empty tank or jump to a full tank at 5 cm depth and 100 cm water SSD.</p>"+Z("buildTank","Build water setup","action")+Z("scan","Set up water scan","action"))}function Xx(){return`<section><details id="tankSetup" open>
    <summary>Tank setup <span id="volume"></span></summary>
    <p id="tankHint" role="status"></p>
    <details id="tankLevel"${mt(w)?" open":""}>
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
      ${ct(Z("inspectLevel","Inspect vial"),Z("tank","Tank view"))}
      <p>Center the bubble. Each screw pair sets the height difference across 40 cm in the tank\u2019s own axes.</p>
      ${pt("riseX","X screw pair",-ur,ur,"mm")}
      ${pt("riseY","Y screw pair",-ur,ur,"mm")}
      ${ct(Z("tiltTank","Add tilt"),Z("levelTank","Auto level"))}
    </details>
    ${pt("fill","Water column",0,dt)}
    ${ct(Z("drain","Drain"),Z("fillTank","Fill to 30 cm"))}
    ${ct(Z("mount","Mount chamber"),Z("plug","Connect cable"))}
    ${Z("alignTank","Align surface to iso","action")}
    ${w.objects.chamber?"":ct(Z("tank","Inspect tank"),Z("scan","Quick setup"))}
  </details></section>`}function qx(){let i=Qe(w),e=w.objects.chamber,t=e?.mounted,n=t&&e.connected;O("#volume").textContent=Ot(bi**2*i/1e3)+" L";let r=(f,p,m)=>{let g=O('#tankSetup [data-act="'+f+'"]');g.disabled=ye.active||!!p,m&&(g.textContent=m)},{riseX:s,riseY:o}=w.objects.water,a=Math.acos(kr(w.objects.water).y)/ae;O("#levelStatus").textContent=mt(w)?a.toFixed(3)+"\xB0 tilt":"Level",O("#levelStatus").classList.toggle("warning",mt(w)),O("#bubble").setAttribute("cx",8*s),O("#bubble").setAttribute("cy",-8*o);let c=(f,p)=>f?(f>0?"+":"\u2212")+p:"";O("#highSide").textContent=[c(s,"X"),c(o,"Y")].filter(Boolean).join(" and ")||"None";let l=Xe(w);O("#levelOffset").textContent=l?.offset!=null?"Axis offset "+(Math.round(l.offset*1e3+1e-8)/100).toFixed(2)+" mm":"Bubble moves uphill",r("tiltTank",!1),r("levelTank",!mt(w)),r("drain",!i),r("fillTank",i===dt),r("mount",!1,t?"Unmount":"Mount chamber"),r("plug",!t,n?"Disconnect":"Connect cable"),r("alignTank",!i||mt(w));let{error:u}=hn(w,l),d=O("#tankHint"),h=u||"Ready to measure. Adjust cavity depth below.";d.textContent!==h&&(d.textContent=h)}function xf(){Zt.active?yn.consoleReading():yn.reading(w)}function sp(){let i=_s(w);if(!i.error)return Di.push(i),xf(),i}function op(){let i=Hr(w);if(!i.error)return gi.push(i),xf(),"Saved "+i.width+" \xD7 "+i.width+" cm \xB7 X "+Ot(i.x)+" cm \xB7 "+i.reading.toFixed(2)+" a.u."}function ap(i,e){!ye.active&&!ue&&!Rt&&od(w,i,e)&&ye.reset(),Jt()}function vf(){let i=Xe(w),e=Oe?sd(w,i,Kr):hn(w,i);return e.error?!1:(Oe?(Cn=e,Qn.push(e)):xi.set(e.depth,e.reading),xf(),!0)}function $x(){let i=(e,t)=>`
    <label>${t} (cm)
      <input type="number" data-scan="${e}" min="${e==="step"?.1:0}"
        max="${dt}" step="0.1" value="${ks[e]??""}" required>
    </label>`;return`<details id="autoScan">
    <summary>Auto scan <span id="runState"></span></summary>
    <div class="scanInputs">
      ${i("start","Start")}${i("end","End")}${i("step","Step")}
    </div>
    <p id="planHint"></p>
    <progress id="scanProgress" aria-label="Depths sampled" hidden></progress>
    ${ct(Z("runScan","Start scan"),Z("stopScan","Stop"))}
  </details>`}function lp(){return _h(ks.start,ks.end,ks.step)}function jx(i,e){let{depths:t,shortLastStep:n,error:r}=lp(),{active:s,status:o,count:a}=ye;for(let f of Pl("#autoScan input, #panel [data-key]"))f.disabled=s;let c=O('[data-act="runScan"]');c.disabled=!!(r||i),c.textContent=o==="running"?"Pause":o==="paused"?"Resume":"Start scan",O('[data-act="stopScan"]').hidden=!s;let l=O("#scanProgress");l.hidden=o==="idle",l.max=t?.length||1,l.value=a;let u={running:"Running",paused:"Paused",complete:"Complete",stopped:"Stopped"};O("#runState").textContent=o==="idle"?"":u[o]+" \xB7 "+a+" / "+ye.depths.length;let d=O("#planHint");if(d.classList.toggle("warning",!!(r||i)),r||i){d.textContent=r||i;return}if(a){let f=ye.depths[a-1],p=Oe?e.at(-1):e.find(g=>g.depth===f),m=[Ot(f)+" cm"];p.pdd!=null?m.push(Ot(p.pdd)+"% PDD"):m.push(Oe?p.charge.toFixed(3)+" nC":Ot(p.reading)+" a.u."),Oe&&m.push(a*Kr+" MU logged"),d.textContent=m.join(" \xB7 ");return}let h=[t.length+" depths"];Oe&&h.push(t.length*Kr+" MU total"),n&&h.push("shorter final step"),e[0]?.pdd==null&&!t.includes(co)&&h.push("no 2 cm point for PDD"),d.textContent=h.join(" \xB7 ")}function Yx(){return`<div id="meter">
    <div class="row" role="group" aria-label="Measurement mode">
      <button data-act="signalMode">Signal</button>
      <button data-act="chargeMode">Electrometer</button>
    </div>
    <div id="liveSignal" class="line"><strong>Synthetic signal</strong><output id="signal"></output></div>
    <div id="electrometer" hidden>
      ${pt("mu","Monitor units",1,lo,"MU",!1,1)}
      <div class="chargeDisplay" aria-live="polite">
        <div class="line"><strong>Simulated charge</strong><output id="charge"></output></div>
        <div id="held"></div>
      </div>
      ${ct(Z("expose","Expose & log"),Z("zeroMeter","Zero display"))}
    </div>
    ${ct(Z("record","Record point"),Z("review","Review"))}
    <p id="recordHint"></p>
    ${$x()}
    <div id="trace"></div>
  </div>`}function cp(i){let{error:e,depth:t,reading:n}=hn(w,i),r=Oe?hr(Qn):Ba(xi);for(let[l,u]of[["chargeMode",Oe],["signalMode",!Oe]]){let d=O('[data-act="'+l+'"]');d.disabled=ye.active,d.classList.toggle("on",u),d.setAttribute("aria-pressed",u)}O("#electrometer").hidden=!Oe,O("#liveSignal").hidden=Oe;let s=O('[data-act="record"]');s.hidden=Oe;let o=r[0]?.pdd!=null,a;if(Oe)O("#charge").textContent=(Cn?.charge??0).toFixed(3)+" nC",O("#held").textContent=Cn?"Held \xB7 "+Ot(Cn.depth)+" cm \xB7 "+Cn.mu+" MU \xB7 "+(Cn.charge/Cn.mu).toFixed(5)+" nC/MU":"Each exposure starts at zero.",O('[data-act="expose"]').disabled=ye.active||!!e,O('[data-act="zeroMeter"]').disabled=ye.active||!Cn,a=o?"PDD uses charge per MU. Try doubling the monitor units at the same depth.":"Expose at 2 cm to normalize charge per MU to 100%.";else{O("#signal").textContent=e?"\u2014":Ot(n)+" a.u.";let l=xi.has(t);s.disabled=ye.active||!!e||l,s.textContent=l?"Recorded \u2713":"Record point",a=o?"PDD normalized at 2 cm. Try depths of 0, 1, 5, 10, 20 and 30 cm.":"Record the peak at 2 cm to normalize your readings to 100%."}let c=O('[data-act="review"]');c.disabled=!r.length,c.textContent="Review ("+r.length+")",O("#recordHint").textContent=e||a,O("#recordHint").hidden=ye.active,jx(e,r),O("#trace").innerHTML=r.length?tf(r,t):""}function pf(){let i=Oe?hr(Qn):Ba(xi);vn(Oe?"Simulated electrometer log":"Synthetic depth scan",`<p>100 cm water SSD \xB7 10 \xD7 10 cm field \xB7 On axis<br>
      ${Oe?"Each row is a separate exposure. The plot combines repeats at the same depth. PDD uses charge per MU relative to 2 cm.":"PDD (%) = 100 \xD7 signal at depth / signal at 2 cm."}
      ${i[0]?.pdd==null?"Record the peak at 2 cm to calculate PDD.":""}</p>
    ${tf(i)}
    ${ct(Z("export","Download CSV"),Z("clear","Clear readings"))}
    <table id="samples">
      <thead><tr><th>Depth (cm)</th>
        ${Oe?"<th>MU</th><th>nC</th><th>nC/MU</th>":"<th>Signal (a.u.)</th>"}
        <th>PDD (%)</th><th></th></tr></thead>
      <tbody>${i.map(({depth:t,reading:n,pdd:r,mu:s,charge:o},a)=>`
        <tr><td>${Ot(t)}</td>
          ${Oe?`<td>${s}</td><td>${o.toFixed(3)}</td><td>${n.toFixed(5)}</td>`:`<td>${Ot(n)}</td>`}
          <td>${r==null?"\u2014":Ot(r)}</td>
          <td><button data-act="drop-${Oe?a:t}" aria-label="Delete reading ${a+1} at ${t} cm">${vr("remove")}</button></td></tr>`).join("")}
      </tbody>
    </table>`)}function Zx(){if(Oe)return br("mpvl-synthetic-charge.csv",zc(hr(Qn)));br("mpvl-synthetic-depth-scan.csv",rd(Ba(xi)))}function br(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([e],{type:"text/csv"})),t.download=i,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)}function Jx(){return Tn("water","Chamber depth in water",`<div id="scan">
      <div class="line">Water SSD <output id="ssd"></output></div>
      <div class="line">Central axis offset <output id="axisOffset"></output></div>
      <p id="scanStatus"></p>
      <div id="depthControl">${pt("depth","Cavity depth",0,dt)}</div>
      ${Z("immerse","Move cavity to 5 cm depth","action")}
      ${Yx()}
      ${ct(Z("tank","Inspect tank"),Z("scan","Reset scan"))}
    </div>`)}function Kx(){let i=Xe(w);cp(i);let{vertical:e,ssd:t,offset:n,depth:r,submerged:s}=i,o=u=>u==null?"\u2014":Ot(u)+" cm";O("#ssd").textContent=o(t),O("#axisOffset").textContent=o(n),O("#depthControl").hidden=!s||mt(w);let a=Qe(w),c=O('[data-act="immerse"]');if(c.hidden=s||r==null||mt(w),c.hidden||(c.textContent="Move cavity to "+Math.min(5,a)+" cm depth"),!a){O("#scanStatus").textContent="Tank empty. The chamber stays at its current height during filling.";return}if(mt(w)){O("#scanStatus").textContent="Water stays horizontal. Vertical depth = "+o(r)+". Level the tank to use the depth control.";return}let l=[];e?t==null&&l.push("The central axis misses the water surface."):l.push("Set gantry to 0\xB0 for the fixed-SSD exercise. Depth is vertical."),r==null?l.push("Cavity outside the tank footprint. Adjust X or Y."):s?n>1e-7?l.push("Cavity off axis. Check the chamber and couch offsets."):e&&t!=null&&l.push("On axis. Source to cavity = water SSD + depth = "+o(t+r)+"."):l.push(r<0?o(-r)+" above water.":o(r-a)+" below the water volume."),O("#scanStatus").textContent=l.join(" ")}var ue=null,_r=null;function ko(){ue.result=Va(ue.id,ue.values),w=ue.result.s}function mf(){ue&&(w=_r.state,Me=_r.camera,O("#view").value=_r.view,ue=_r=null)}function Rl(i,e){Rt=null,i==="laser"?mf():(_r||(_r={state:w,camera:Me,view:O("#view").value}),ue=e??{id:i,values:ho(i)},ko(),Kn(["angles","wl"].includes(i)?"Perspective":"Isocenter"),i==="output"&&(Me.target.y=-15,Me.el=12*ae)),Nt(),mi.scrollTop=0}function Qx(){return ue?.seed?`<div id="practice">Set ${ue.seed} \xB7 Station ${ue.index+1} / ${Wi.length}
    ${ct(Z("retrySet","Retry"),Z("endSet","End set"),!ue.hidden&&ue.index+1<Wi.length?Z("nextSet","Next \u2192","on"):"")}
    ${ue.hidden?"Investigate the reading, then reveal the error.":"Record the result before leaving this station."}
  </div>`:`<details id="practice">
    <summary>Repeatable QA practice</summary>
    <p>Investigate one hidden fault at each of ${Wi.length} stations. Share the set number to repeat the same sequence.</p>
    <label class="line">Set number <span class="numbers"><input id="setNumber" type="number" min="1" max="999999" step="1" required value="${1+Math.floor(Math.random()*999999)}"></span></label>
    ${Z("startSet","Start practice","action")}
  </details>`}function up(i){let e=i??(ue?Ah(ue):Td(w));if(!e)return;yr.push(e);let t=O('[data-act="logQA"]');return t&&(t.textContent="Log ("+yr.length+")"),e}function ev(){let i=ct(Z("qa-couch","Couch shift"),Z("qa-laser","Laser shift"))+Z("qa-unknown","Try an unknown shift","action");return w.objects.bb?Tn("QA","Room laser check",`<div id="qaReadout">
      <div class="line">Laser to BB distance <output id="qaDistance"></output></div>
      <div id="qaViews"></div>
      <div class="qaLegend"><span>\uFF0B Lasers</span><span>\u25CB BB center</span><span>\u25CF Iso</span></div>
      <table id="qaVectors">
        <thead><tr><th>Room (mm)</th><th>X</th><th>Y</th><th>Z</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>
    <p id="qaHint"></p>
    ${Rt?"":Z("saveQA","Record laser check","action")}
    ${ct(Z("bbIso","BB to iso"),Z("inspectBB","Inspect BB"))}
    ${Rt?ct(Z("guess-couch","Couch moved"),Z("guess-laser","Lasers moved")):'<p class="qaNote">Each example replaces the couch setup and resets the lasers.</p>'+i}`)+(Rt?"":Zh()):Tn("QA","Room laser check","<p>Compare the room lasers with the center of a ball-bearing (BB) phantom at mechanical isocenter.</p><p>Replace the couch setup with the BB phantom. Start centered or choose a 5 mm mismatch to investigate.</p>"+Z("qa-baseline","Set up laser check","action")+i)+Zh()}function Zh(){return Tn("laser","Laser offsets from iso",xr("laser","Room lasers")+"<p>Shift the simulated laser planes in room coordinates. Offsets stay active across tabs.</p>"+pt("laser.x","Lateral \xB7 X",-5,5,"mm")+pt("laser.y","Longitudinal \xB7 Y",-5,5,"mm")+pt("laser.z","Vertical \xB7 Z",-5,5,"mm")+Z("zeroLasers","Zero laser offsets","action"))}function tv(){let i=Wn(w);Rt||(O('[data-act="saveQA"]').disabled=!w.laser);let{ball:e,laser:t,residual:n,distance:r}=i;O("#qaViews").innerHTML=ul(i,w.laser),O("#qaDistance").textContent=w.laser?Ot(r)+" mm":"\u2014";let s=(c,l)=>{let u=l.map(d=>{let h=Math.round(d*10)/10;return"<td>"+(h>0?"+":"")+Ot(h)+"</td>"});return"<tr><th>"+c+"</th>"+u.join("")+"</tr>"};if(Rt){O("#qaVectors tbody").innerHTML=s("Laser \u2212 BB",n),O("#qaHint").textContent="What shifted at the start? Choose BB to iso to test whether recentering removes the mismatch.";return}O("#qaVectors tbody").innerHTML=s("BB \u2212 iso",e)+(w.laser?s("Laser \u2212 iso",t)+s("Laser \u2212 BB",n):"");let o=Math.hypot(...e)>1e-8,a="All three centers coincide. Compare the two 5 mm examples below.";w.laser?o&&r<1e-8?a="The lasers meet the ball away from isocenter. Choose BB to iso to expose the offset.":o?a="The ball is off isocenter. Choose BB to iso and check whether the mismatch remains.":r>1e-8&&(a="The ball is at isocenter. The remaining difference comes from the lasers. Try zeroing their offsets below."):a="Turn on Room lasers below to compare the centers.",O("#qaHint").textContent=a}var fp=["Machine","Field","Couch","Equipment","QA"];function Nt(){if(yn.forget(),Qr.reset(),ye.reset(),O("nav").innerHTML=fp.map(e=>Z(e,vr(e)+e,Li===e?"on":"")).join(""),Li==="QA"&&(mi.innerHTML=Mh(ue?.id??"laser",yr.length)+Qx()+(ue?Sh(ue,pt,Z,ct):ev()),O("#procedure").onchange=e=>Rl(e.target.value)),Li==="Machine"&&(mi.innerHTML=Tn("rotation","Rotation",pt("g","Gantry",0,360,"\xB0",!0)+pt("c","Collimator",0,360,"\xB0",!0))+Tn("imaging","Imaging",xr("mv","MV EPID")+xr("kv","kV source & detector"))+Tn("eye","Visualization",xr("laser","Room lasers")+xr("light","Light field")+xr("beam","Beam path")+xr("markers","Source & isocenter"))),Li==="Field"&&(mi.innerHTML=Tn("slider","Jaw positions",xr("cut","Head cutaway")+ct(...[5,10,20,40].map(e=>Z("jaw"+e,e+" \xD7 "+e)))+["x1","x2","y1","y2"].map(e=>pt(e,e.toUpperCase(),-20,20)).join("")+"<p>Signed edges at isocenter in cm.</p>")+Tn("mlc","Multileaf collimator",Z("edit",vr("expand")+"Open leaf editor","action")+rp())),Li==="Couch"&&(mi.innerHTML=Tn("move","Couch position",pt("x","Lateral \xB7 X",-30,30)+pt("y","Longitudinal \xB7 Y",-100,100)+pt("z","Vertical \xB7 Z",...fl)+pt("rot","Rotation",-90,90,"\xB0")+ct(Z("home","Home couch"),Z("surface","Top to iso"))+ct(Z("saveODI","Record ODI"),Z("odiBook",'Notes <span class="noteCount"></span>'))+"<p>Z is the tabletop height relative to isocenter. Positive Y moves toward the gantry at 0\xB0.</p>")+Tn("locate","Alignment","<p>"+(w.active?ot[w.active][0]+' \xB7 X / Y / Z<br><span id="offset"></span>':"Place equipment to track a reference point.")+"</p>"+(w.active?Z("align","Align with isocenter","action"):"")+Z("iso","Inspect isocenter","action"))),Li==="Equipment"){let e=w.active,t=w.objects[e],n=Mt(w),r=w.objects.water&&w.objects.chamber;mi.innerHTML=(e?Qr.panel():"")+(n?Xx()+sh(w,pt,Z,ct):Di.length?Z("reviewPairs","Reference pairs ("+Di.length+")","action"):"")+(r?Jx()+bd(Z,ct):gi.length?Z("surveyReview","Field survey ("+gi.length+")","action"):"")+Tn("Equipment","Equipment tray",Object.entries(ot).map(([s,[o]])=>Z("add-"+s,vr(s)+o+"<span>"+(w.carried[s]?"Carried \xB7 place":s===e?"Selected":w.objects[s]?"On couch":["slabs","bb","water"].includes(s)&&["slabs","bb","water"].some(a=>w.objects[a])?"Replace":"+ Add")+"</span>","equip "+(e===s?"on":""))).join(""))+(n?"":r?Z("buildTank","Build water setup","action"):Wx())+(t?Tn("move",ot[e][0],"<p>Room X / Y / Z at "+{water:'<span id="tankReference"></span>',slabs:"top center",bb:"ball center",chamber:"cavity center",ruler:"top center"}[e]+'<br><span id="offset"></span></p>'+ct(Z("align","Align to iso"),Z("center","Center"),Z("remove",vr("remove")+"Remove"))+(e==="slabs"?pt("slabs","Solid water \xB7 2 cm each",1,xs(w),"slabs",!1,1):"")+pt("o.x","Lateral offset",-25,25)+pt("o.y","Longitudinal offset",-100,50)+pt("o.h","Base above couch",0,60-Gn(w,e))+pt("o.r","Rotation",-180,180,"\xB0")+Z("iso","Inspect isocenter","action")):"")}let i=O("#autoScan");i&&(i.ontoggle=()=>{!i.open&&i.isConnected&&ye.pause()}),Kh(),Jt()}function vn(i,e){Zt.interrupt(),ye.pause(),bn.suspend(),O("#content").innerHTML="<h2>"+i+'<div class="push"></div><button id="dismiss" aria-label="Close">'+vr("close")+"</button></h2>"+e,O("#dismiss").onclick=()=>kn.close(),Kh(),kn.showModal(),kn.scrollTop=0}kn.onclose=()=>{kn.open||(O("#content").innerHTML="",bn.resume(),Jt())};function dp(){vn("Beam\u2019s eye view",'<canvas width="1024" height="1024" id="editor"></canvas><p>Collimator coordinates at isocenter (cm). Click a row to select it. Drag from the left or right half to move that bank\u2019s tip. Gold outlines the jaws.</p>'+rp());let i=O("#editor"),e=null;function t(n){let r=i.getBoundingClientRect(),s=Math.min(r.height,r.width),o=(n.clientX-r.left-r.width/2)*46/s,a=(r.top+r.height/2-n.clientY)*46/s;if(n.type==="pointerdown"){let c=Ht.findIndex(([l,u])=>a>=l&&a<u);if(c<0)return;w.pair=c,e={x:o,key:o<0?"A":"B"},i.setPointerCapture(n.pointerId)}else if(e&&Math.abs(e.x-o)>.06)Bo(e.key,et(o,-20,20));else return;Jt(!0)}i.onpointerdown=i.onpointermove=t,i.onlostpointercapture=()=>e=null,Jt()}function Uo(i){if(i==="saveODI"){if(ue||ye.active)return;let e=Kd(w);e&&(Us.push(e),yn.odi(w))}if(i==="odiBook")return vn("Optical distance notes",nh(Us,ct,Z));if(i==="exportODI")return br("mpvl-optical-distance.csv",eh(Us));if(i==="clearODI")return vn("Clear optical distance notes?","<p>Keep the current couch position and all other records.</p>"+Z("confirmODI","Clear notes","action"));if(i==="confirmODI"&&(Us.length=0,kn.close()),i==="endSet")return Rl("laser");if(["startSet","retrySet","nextSet"].includes(i)){let e=O("#setNumber");if(e&&!e.reportValidity())return;let t=e?e.valueAsNumber:ue.seed,n=e?0:ue.index+ +(i==="nextSet");return Rl(Wi[n],Ha(t,n))}if(i==="saveQA")return up();if(i==="logQA")return vn("Synthetic QA log",Th(yr,Z,ct));if(i==="csvQA")return br("mpvl-synthetic-qa.csv",Ch(yr));if(i==="clearQA")return vn("Clear all QA records?",Z("confirmClearQA","Clear records","action"));if(i==="confirmClearQA"){yr.length=0,kn.close(),Nt();return}if(i==="resetQA")return Rl(ue.id);if(i==="hiddenQA"||i==="revealQA"){ue.hidden=i==="hiddenQA",ue.hidden&&qc(ue.id,ue.values),ko(),Nt(),mi.scrollTop=0;return}if(i==="faultQA"&&(Xc(ue.id,ue.values,!0),ko()),fp.includes(i)){i!=="QA"&&(mf(),Rt=null),Li=i,Nt(),mi.scrollTop=0;return}if(i.startsWith("qa-")&&(Rt=i==="qa-unknown"?Math.random()<.5?"couch":"laser":null,zr(w,Rt??i.slice(3)),Nt(),mi.scrollTop=0),i.startsWith("guess-")&&Rt){let e=i.slice(6)===Rt,t=Rt==="couch"?"The couch moved the ball \u22123 mm in X and +4 mm in Y. Returning the ball to isocenter removes the full 5 mm mismatch.":"The lasers moved +3 mm in X and \u22124 mm in Y. The ball started at isocenter, so recentering leaves the 5 mm mismatch unchanged.";Rt=null,Nt(),vn(e?"Correct diagnosis":"Review the shift","<p>"+t+"</p>");return}if(i==="bbIso"&&dn(w,"bb"),i==="zeroLasers"&&(w.laserMm={x:0,y:0,z:0}),(i==="inspectBB"||i.startsWith("qa-"))&&(Kn("Custom"),Me.target=gt(w,"bb"),Me.az=33*ae,Me.el=21*ae,Me.dist=34*Math.max(1,rt.clientHeight/rt.clientWidth)),i.startsWith("jaw")){let e=+i.slice(3)/2;w.x1=w.y1=-e,w.x2=w.y2=e}if(i==="edit"){dp();return}if(i==="runScan"){ye.status==="running"?ye.pause():ye.status==="paused"?ye.resume():(ye.start(lp().depths),O("#autoScan").scrollIntoView({block:"center"}));return}if(i==="stopScan")return ye.stop();if((["chargeMode","signalMode","align","center","immerse","clearConfirmed"].includes(i)||i.startsWith("drop-"))&&ye.reset(),(i==="chargeMode"||i==="signalMode")&&(Oe=i==="chargeMode"),i==="zeroMeter"&&(Cn=null),(i==="expose"||i==="record")&&(ye.reset(),vf()),i==="surveySave"&&!ye.active&&op(),i==="surveyReview"){vn("Profiles &amp; output factors",_d(gi,Z,ct));let e=O("#logProfile");e&&(e.onclick=()=>{tp.save("profile",Oa(gi)),e.textContent="Saved to shift"});return}if(i==="surveyExport")return br("mpvl-synthetic-survey.csv",ad(gi));if(i==="surveyClear")return vn("Clear the field survey?",Z("clearSurveyConfirmed","Clear survey","action"));if(i==="clearSurveyConfirmed"&&(gi.length=0,kn.close(),O("#surveyPanel")||Nt()),i==="reviewPairs")return vn("Reference detector pairs",ah(Di,Z,ct));if(i==="exportPairs")return br("mpvl-synthetic-reference.csv",ud(Di));if(i==="clearPairs")return vn("Clear reference pairs?","<p>The signal and exposure logs will stay unchanged.</p>"+Z("confirmPairs","Clear pairs","action"));if(i==="confirmPairs"&&(Di.length=0,kn.close(),Mt(w)||Nt()),i==="review")return pf();if(i==="export")return Zx();if(i.startsWith("drop-")){let e=Number(i.slice(5));if(Oe?(Qn[e]===Cn&&(Cn=null),Qn.splice(e,1)):xi.delete(e),Oe?Qn.length:xi.size)return pf();kn.close()}if(i==="clear"){vn(Oe?"Clear electrometer log?":"Clear signal readings?","<p>The other measurement mode and tank setup will stay unchanged.</p>"+Z("clearConfirmed","Clear readings","action"));return}if(i==="clearConfirmed"&&(Oe?(Qn.length=0,Cn=null):xi.clear(),kn.close()),["attachRef","plugRef","homeRef","savePair"].includes(i)){if(ye.active)return;let e=w.objects.water;i==="attachRef"&&Wa(w,!e.detector),i==="plugRef"&&(e.detector.connected=!e.detector.connected),i==="homeRef"&&Object.assign(e.detector,po),i==="savePair"&&sp()}if(["drain","fillTank","mount","plug","alignTank","tiltTank","levelTank"].includes(i)){if(ye.active)return;if(ye.reset(),(i==="drain"||i==="fillTank")&&Bo("fill",i==="drain"?0:dt),i==="tiltTank"||i==="levelTank"){let e=i==="tiltTank";Object.assign(w.objects.water,{riseX:e?2.4:0,riseY:e?-1.8:0})}i==="alignTank"&&dn(w,"water"),i==="plug"&&Ga(w,!w.objects.chamber.connected),i==="mount"&&(w.objects.chamber?.mounted?delete w.objects.chamber:ka(w),w.active="water",Nt())}(i==="scan"||i==="buildTank")&&(i==="scan"?oo(w):Ua(w),Nt(),mi.scrollTop=0),(i==="inspectRef"||i==="inspectLevel"||i==="tank")&&bn.exit(),i==="inspectRef"&&(Kn("Custom"),Me.target=mo(w),Me.az=(w.rot+w.objects.water.r-20)*ae,Me.el=29*ae,Me.dist=72*Math.max(1,rt.clientHeight/rt.clientWidth)),i==="inspectLevel"&&(Kn("Custom"),Me.target=new M(...Fa).applyMatrix4(sn(w,"water")),Me.az=(w.rot+w.objects.water.r)*ae,Me.el=85*ae,Me.dist=24*Math.max(1,rt.clientHeight/rt.clientWidth)),(i==="scan"||i==="buildTank"||i==="tank")&&(Kn("Custom"),Me.target=gt(w,"water"),Me.target.y+=dt/2-Qe(w),Me.az=-18*ae,Me.el=12*ae,Me.dist=(Mt(w)?138:118)*Math.max(1,rt.clientHeight/rt.clientWidth)),i==="immerse"&&Nr(w,5),i==="iso"&&Kn("Isocenter"),i==="home"&&Object.assign(w,{x:0,y:0,z:-10,rot:0}),i==="surface"&&(w.z=0),i==="align"&&dn(w,w.active),i==="center"&&(Qr.reset(),Object.assign(w.objects[w.active],{x:0,y:0,r:0}),Or(w)),i==="remove"&&(xo(w,w.active),Nt()),i.startsWith("add-")&&(Yc(w,i.slice(4)),Nt()),["round","open","close"].includes(i)&&(w.leaves=Ht.map(([e,t])=>{let n=i==="open"?20:i==="close"?0:Math.round(10*Math.sqrt(Math.max(0,25-((e+t)/2)**2)))/10;return[-n,n]})),i==="confirm"&&(kn.close(),xi.clear(),Qn.length=0,gi.length=0,Di.length=0,Cn=null,Kr=100,ks={...Qh},Oe=!1,yr.length=0,Us.length=0,Zt.reset(),mf(),Rt=null,O("#door").checked=en.stats.door=!1,O("#lighting").value=en.stats.lighting=1,bn.reset(),w=fr(),Li="Machine",Nt(),Kn(),mi.scrollTop=0),Jt()}document.addEventListener("click",i=>{let e=i.target.closest("button");if(e){if(e.dataset.place){Qr.act(e.dataset.place),e.dataset.place!=="toggle"&&yn.placement(w);return}e.dataset.act&&Uo(e.dataset.act),e.dataset.key&&(w[e.dataset.key]=!w[e.dataset.key],e.dataset.key==="cut"&&Kn(w.cut?"Head":"Perspective"),Jt())}});document.addEventListener("input",i=>{let e=i.target;if(e.dataset.scan){ye.reset(),ks[e.dataset.scan]=Number.isFinite(e.valueAsNumber)?e.valueAsNumber:null,cp(Xe(w));return}e.type!=="range"||!e.dataset.key||(Bo(e.dataset.key,+e.value),Jt(!0))});document.addEventListener("change",i=>{let e=i.target;if(e.dataset.survey&&e.closest("#surveyPanel"))return ap(e.dataset.survey,e.value===""?NaN:+e.value);if(e.dataset.setting){let t=e.dataset.setting;ue.values[t]=Sn[ue.id].inputs[t].options[e.selectedIndex],ko(),Jt();return}e.type!=="number"||!e.dataset.key||(e.value!==""&&Bo(e.dataset.key,et(+e.value,+e.min,+e.max)),e.value=ip(e.dataset.key),Jt())});document.addEventListener("keydown",i=>{i.key==="Enter"&&i.target.type==="number"&&i.target.blur(),!Zt.active&&i.key==="Escape"&&!kn.open&&document.body.classList.remove("wide")});O("#laserWarning").onclick=()=>Uo("QA");O("#help").onclick=()=>vn("Lab guide",`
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
<h3>USB controller and sound</h3>
<p>In Studio open Controller, enable it and press a button. The left stick moves and the right stick looks. Use \xD7 to interact, \u25CB to back out, \u25A1 to crouch and \u25B3 for Map. D-pad up and down highlights controls. Left and right adjust values. L1 opens Shift log, R1 approaches the next stop and Options opens Studio. Sound starts enabled. Click or press a key to activate browser audio.</p>
<h3>Explore the department</h3>
<p>Choose BB phantom round trip in the activity list. Follow the maze to the door. Click its prompt or press E to open it, then follow the signs to Storage. Map and Go to offer assisted travel. If stopped at the closed vault door, open it and choose your destination again.</p>
<p>Take the BB from its shelf and place it using the couch pendant. Compare the ball center with the room lasers at the control console and record the difference in the QA log. The beam stays off. Collect the phantom at the pendant and return it to storage.</p>
<p>When carrying equipment, look down or open Cart to check the load. With solid water on the couch, use the pendant to add a 2 cm slab at fixed couch height. At the default setup the ODI drops from 100 to 98 cm.</p>
<p>For Winston\u2013Lutz \xB7 Four views, take the BB and choose Prepare Winston\u2013Lutz at the pendant. In Control, close the door, inspect both feeds and confirm room clearance. At each cardinal angle enable and start a separate simulated exposure. Compare the U and V offsets in mm. Review opens the shared QA log.</p>
<p>For star shot, picket fence or field coincidence, prepare solid water at the pendant. Mark the light field for coincidence. In Control, select each aperture and request a separate exposure. Inspect the composite and save it to your shift. Compare a baseline with a repeatable hidden fault.</p>
<p>For Output factors, prepare the water setup. At Control, use the suggested square sizes with the chamber centered. Review the ratios to the 10 cm square and save them to the shift.</p>
<h3>Follow a physics shift</h3>
<p>Studio \u2192 Start shift in Physics opens the office from either mode with staff visits enabled. If stopped at the vault door, open it and repeat the shortcut. In rooms 04\u201307, use Room controls to try the lights, storage and door. Staff will wait at a closed door. Shift log shows the visitor and lets you recall them.</p>
<p>At the lounge board, press E and choose Start shift. Review the six tasks, then walk to the next room or select Visit. Department \u2192 Shift log shows the same observations. Its clock points to the first unsaved round. Click Talk to or face a colleague and use the indicated interaction key. In workrooms you can ask staff to step over to the equipment. Give them room to walk.</p>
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
<p>Choose Walk and use WASD or the step buttons. Drag or use the arrows to look. C toggles crouching. Mouse lock is optional. Press Escape to unlock. Exit walk returns to your orbit view. Walking speed is 2.7 m/s. Studio adjusts eye height, keyboard layout, field of view, illumination, display budget, sound and diagnostics. Movement \u2192 Custom accepts six unique letters or digits. The station markers show the current interaction key. Navigation limits are approximate.</p>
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
<a target="_blank" rel="noopener" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5651554/">Millennium 120 leaf geometry</a> \xB7 40 inner 5 mm pairs and 20 outer 10 mm pairs at isocenter</p>`);O("#reset").onclick=()=>vn("Reset lab?","<p>Clear all readings, optical distance notes and QA records and restore the initial machine, field, camera and solid water setup.</p>"+Z("confirm","Reset lab","action"));O("#bev").onclick=dp;O("#fit").onclick=()=>Kn();O("#view").onchange=i=>Kn(i.target.value);O("#full").onclick=()=>{document.body.classList.toggle("wide")&&ye.pause()};document.addEventListener("visibilitychange",()=>{document.hidden&&ye.pause()});function yf(i){if(!bn.held){if(bn.pose){O("#walkFov").value=Math.round(bn.pose.fov*i),O("#walkFov").oninput();return}Me.dist=et(Me.dist*i,24,1480),En(!0)}}O("#plus").onclick=()=>yf(.8);O("#minus").onclick=()=>yf(1.25);rt.onwheel=i=>{i.preventDefault(),yf(Math.exp(et(i.deltaY,-180,180)*.0014))};rt.oncontextmenu=i=>i.preventDefault();var Jr;rt.onpointerdown=i=>{document.pointerLockElement||(rt.setPointerCapture(i.pointerId),Jr=i)};rt.onlostpointercapture=()=>Jr=null;rt.onpointermove=i=>{if(!Jr||!(i.buttons&3))return;let e=i.clientX-Jr.clientX,t=i.clientY-Jr.clientY;if(bn.pose)return Jr=i,bn.drag(e,t);if(i.buttons===2||i.shiftKey){let n=Me.dist*.59/rt.clientHeight;Me.target.addScaledVector(new M(Math.cos(Me.az),0,-Math.sin(Me.az)),-e*n),Me.target.addScaledVector(new M(-Math.sin(Me.el)*Math.sin(Me.az),Math.cos(Me.el),-Math.sin(Me.el)*Math.cos(Me.az)),t*n)}else Me.az-=e*.008,Me.el=et(Me.el+t*.008,-.23,1.569);Jr=i,O("#view").value="Custom",En(!0)};var Jh=rt.clientWidth/rt.clientHeight;new ResizeObserver(()=>{if(Zt.active)return En();let i=rt.clientWidth/rt.clientHeight;i!==Jh&&O("#view").value!=="Custom"?Kn(O("#view").value):En(),Jh=i}).observe(rt);Kn();Nt();})();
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
