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
(()=>{var Qo=0,Ef=1;var ql=1;var $l=100;var Yl=204,jl=205;var uc=0,fc=1,dc=2,Os=3,hc=4,pc=5,mc=6,gc=7,Cf=0;var xc=300;var Zl=1e3,Bs=1001,Jl=1002;var Rf=1006;var Pf=1008;var If=1009;var Lf=1015;var Df=1023;var zs=2300,ea=2301,Jo=2302,Kl=2400,Ql=2401,ec=2402;var vc="",kn="srgb",tc="srgb-linear",nc="linear",Ko="srgb";var _r=7680;var ic=519;var rc=35044,ki=35048;var Ki=2e3,ta=2001;var Mr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bl=Math.PI/180,sc=180/Math.PI;function Js(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Ie(i,e,t){return Math.max(e,Math.min(t,i))}function jh(i,e){return(i%e+e)%e}function _l(i,e,t){return(1-t)*i+t*e}function Is(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ie(this.x,e.x,t.x),this.y=Ie(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ie(this.x,e,t),this.y=Ie(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ie(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],h=s[o+0],f=s[o+1],p=s[o+2],m=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(d!==m||c!==h||l!==f||u!==p){let g=1-a,x=c*h+l*f+u*p+d*m,v=x>=0?1:-1,b=1-x*x;if(b>Number.EPSILON){let _=Math.sqrt(b),S=Math.atan2(_,x*v);g=Math.sin(g*S)/_,a=Math.sin(a*S)/_}let y=a*v;if(c=c*g+h*y,l=l*g+f*y,u=u*g+p*y,d=d*g+m*y,g===1-a){let _=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=_,l*=_,u*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*d+c*f-l*h,e[t+1]=c*p+u*h+l*d-a*f,e[t+2]=l*p+u*f+a*h-c*d,e[t+3]=u*p-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),d=a(s/2),h=c(n/2),f=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"YZX":this._x=h*u*d+l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d-h*f*p;break;case"XZY":this._x=h*u*d-l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ie(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(af.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(af.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ie(this.x,e.x,t.x),this.y=Ie(this.y,e.y,t.y),this.z=Ie(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ie(this.x,e,t),this.y=Ie(this.y,e,t),this.z=Ie(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ml.copy(this).projectOnVector(e),this.sub(Ml)}reflect(e){return this.sub(Ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ie(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ml=new M,af=new ti,_e=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],m=r[0],g=r[3],x=r[6],v=r[1],b=r[4],y=r[7],_=r[2],S=r[5],P=r[8];return s[0]=o*m+a*v+c*_,s[3]=o*g+a*b+c*S,s[6]=o*x+a*y+c*P,s[1]=l*m+u*v+d*_,s[4]=l*g+u*b+d*S,s[7]=l*x+u*y+d*P,s[2]=h*m+f*v+p*_,s[5]=h*g+f*b+p*S,s[8]=h*x+f*y+p*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*s,f=l*s-o*c,p=t*d+n*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=d*m,e[1]=(r*l-u*n)*m,e[2]=(a*n-r*o)*m,e[3]=h*m,e[4]=(u*t-r*c)*m,e[5]=(r*s-a*t)*m,e[6]=f*m,e[7]=(n*c-l*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sl.makeScale(e,t)),this}rotate(e){return this.premultiply(Sl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new _e;function Ff(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function oc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var lf={};function ac(i){i in lf||(lf[i]=!0,console.warn(i))}var cf=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zh(){let i={enabled:!0,workingColorSpace:tc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ko&&(r.r=Bi(r.r),r.g=Bi(r.g),r.b=Bi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ko&&(r.r=ns(r.r),r.g=ns(r.g),r.b=ns(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vc?nc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ac("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ac("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tc]:{primaries:e,whitePoint:n,transfer:nc,toXYZ:cf,fromXYZ:uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:n,transfer:Ko,toXYZ:cf,fromXYZ:uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),i}var Bn=Zh();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qr,na=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qr===void 0&&(qr=oc("canvas")),qr.width=e.width,qr.height=e.height;let r=qr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=qr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Bi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jh=0,ia=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Js(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(wl(r[o].image)):s.push(wl(r[o]))}else s=wl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kh=0,Al=new M,is=class i extends Mr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Bs,r=Bs,s=Rf,o=Pf,a=Df,c=If,l=i.DEFAULT_ANISOTROPY,u=vc){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=Js(),this.name="",this.source=new ia(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zl:e.x=e.x-Math.floor(e.x);break;case Bs:e.x=e.x<0?0:1;break;case Jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zl:e.y=e.y-Math.floor(e.y);break;case Bs:e.y=e.y<0?0:1;break;case Jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};is.DEFAULT_IMAGE=null;is.DEFAULT_MAPPING=xc;is.DEFAULT_ANISOTROPY=1;var rs=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],p=c[9],m=c[2],g=c[6],x=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(f+1)/2,_=(x+1)/2,S=(u+h)/4,P=(d+m)/4,I=(p+g)/4;return b>y&&b>_?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=S/n,s=P/n):y>_?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=S/r,s=I/r):_<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(_),n=P/s,r=I/s),this.set(n,r,s,t),this}let v=Math.sqrt((g-p)*(g-p)+(d-m)*(d-m)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-m)/v,this.z=(h-u)/v,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ie(this.x,e.x,t.x),this.y=Ie(this.y,e.y,t.y),this.z=Ie(this.z,e.z,t.z),this.w=Ie(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ie(this.x,e,t),this.y=Ie(this.y,e,t),this.z=Ie(this.z,e,t),this.w=Ie(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var An=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(s,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),Do.subVectors(this.max,Ls),$r.subVectors(e.a,Ls),Yr.subVectors(e.b,Ls),jr.subVectors(e.c,Ls),Xi.subVectors(Yr,$r),qi.subVectors(jr,Yr),xr.subVectors($r,jr);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-xr.z,xr.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,xr.z,0,-xr.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-xr.y,xr.x,0];return!Tl(t,$r,Yr,jr,Do)||(t=[1,0,0,0,1,0,0,0,1],!Tl(t,$r,Yr,jr,Do))?!1:(Fo.crossVectors(Xi,qi),t=[Fo.x,Fo.y,Fo.z],Tl(t,$r,Yr,jr,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new M,new M,new M,new M,new M,new M,new M,new M],Jn=new M,Lo=new An,$r=new M,Yr=new M,jr=new M,Xi=new M,qi=new M,xr=new M,Ls=new M,Do=new M,Fo=new M,vr=new M;function Tl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){vr.fromArray(i,s);let a=r.x*Math.abs(vr.x)+r.y*Math.abs(vr.y)+r.z*Math.abs(vr.z),c=e.dot(vr),l=t.dot(vr),u=n.dot(vr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Qh=new An,Ds=new M,El=new M,ss=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qh.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);let t=Ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ds,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(El.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(El)),this.expandByPoint(Ds.copy(e.center).sub(El))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Li=new M,Cl=new M,Uo=new M,$i=new M,Rl=new M,Bo=new M,Pl=new M,Sr=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cl.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(Cl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Uo),a=$i.dot(this.direction),c=-$i.dot(Uo),l=$i.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*c-a,h=o*a-c,p=s*u,d>=0)if(h>=-p)if(h<=p){let m=1/u;d*=m,h*=m,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l):h<=p?(d=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Cl).addScaledVector(Uo,h),f}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),r=Li.dot(Li)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,r,s){Rl.subVectors(t,e),Bo.subVectors(n,e),Pl.crossVectors(Rl,Bo);let o=this.direction.dot(Pl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,e);let c=a*this.direction.dot(Bo.crossVectors($i,Bo));if(c<0)return null;let l=a*this.direction.dot(Rl.cross($i));if(l<0||c+l>o)return null;let u=-a*$i.dot(Pl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class i{constructor(e,t,n,r,s,o,a,c,l,u,d,h,f,p,m,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,d,h,f,p,m,g)}set(e,t,n,r,s,o,a,c,l,u,d,h,f,p,m,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=s,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=d,x[14]=h,x[3]=f,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Zr.setFromMatrixColumn(e,0).length(),s=1/Zr.setFromMatrixColumn(e,1).length(),o=1/Zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,m=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+p*l,t[5]=h-m*l,t[9]=-a*c,t[2]=m-h*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,p=l*u,m=l*d;t[0]=h+m*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=m+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,p=l*u,m=l*d;t[0]=h-m*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=m-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,m=a*d;t[0]=c*u,t[4]=p*l-f,t[8]=h*l+m,t[1]=c*d,t[5]=m*l+h,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,p=a*c,m=a*l;t[0]=c*u,t[4]=m-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+p,t[10]=h-m*d}else if(e.order==="XZY"){let h=o*c,f=o*l,p=a*c,m=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+m,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=m*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ep,e,tp)}lookAt(e,t,n){let r=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Yi.crossVectors(n,Sn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Yi.crossVectors(n,Sn)),Yi.normalize(),ko.crossVectors(Sn,Yi),r[0]=Yi.x,r[4]=ko.x,r[8]=Sn.x,r[1]=Yi.y,r[5]=ko.y,r[9]=Sn.y,r[2]=Yi.z,r[6]=ko.z,r[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],m=n[6],g=n[10],x=n[14],v=n[3],b=n[7],y=n[11],_=n[15],S=r[0],P=r[4],I=r[8],F=r[12],B=r[1],N=r[5],q=r[9],C=r[13],T=r[2],D=r[6],Z=r[10],z=r[14],H=r[3],E=r[7],V=r[11],K=r[15];return s[0]=o*S+a*B+c*T+l*H,s[4]=o*P+a*N+c*D+l*E,s[8]=o*I+a*q+c*Z+l*V,s[12]=o*F+a*C+c*z+l*K,s[1]=u*S+d*B+h*T+f*H,s[5]=u*P+d*N+h*D+f*E,s[9]=u*I+d*q+h*Z+f*V,s[13]=u*F+d*C+h*z+f*K,s[2]=p*S+m*B+g*T+x*H,s[6]=p*P+m*N+g*D+x*E,s[10]=p*I+m*q+g*Z+x*V,s[14]=p*F+m*C+g*z+x*K,s[3]=v*S+b*B+y*T+_*H,s[7]=v*P+b*N+y*D+_*E,s[11]=v*I+b*q+y*Z+_*V,s[15]=v*F+b*C+y*z+_*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],m=e[7],g=e[11],x=e[15];return p*(+s*c*d-r*l*d-s*a*h+n*l*h+r*a*f-n*c*f)+m*(+t*c*f-t*l*h+s*o*h-r*o*f+r*l*u-s*c*u)+g*(+t*l*d-t*a*f-s*o*d+n*o*f+s*a*u-n*l*u)+x*(-r*a*u-t*c*d+t*a*h+r*o*d-n*o*h+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],m=e[13],g=e[14],x=e[15],v=d*g*l-m*h*l+m*c*f-a*g*f-d*c*x+a*h*x,b=p*h*l-u*g*l-p*c*f+o*g*f+u*c*x-o*h*x,y=u*m*l-p*d*l+p*a*f-o*m*f-u*a*x+o*d*x,_=p*d*c-u*m*c-p*a*h+o*m*h+u*a*g-o*d*g,S=t*v+n*b+r*y+s*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/S;return e[0]=v*P,e[1]=(m*h*s-d*g*s-m*r*f+n*g*f+d*r*x-n*h*x)*P,e[2]=(a*g*s-m*c*s+m*r*l-n*g*l-a*r*x+n*c*x)*P,e[3]=(d*c*s-a*h*s-d*r*l+n*h*l+a*r*f-n*c*f)*P,e[4]=b*P,e[5]=(u*g*s-p*h*s+p*r*f-t*g*f-u*r*x+t*h*x)*P,e[6]=(p*c*s-o*g*s-p*r*l+t*g*l+o*r*x-t*c*x)*P,e[7]=(o*h*s-u*c*s+u*r*l-t*h*l-o*r*f+t*c*f)*P,e[8]=y*P,e[9]=(p*d*s-u*m*s-p*n*f+t*m*f+u*n*x-t*d*x)*P,e[10]=(o*m*s-p*a*s+p*n*l-t*m*l-o*n*x+t*a*x)*P,e[11]=(u*a*s-o*d*s-u*n*l+t*d*l+o*n*f-t*a*f)*P,e[12]=_*P,e[13]=(u*m*r-p*d*r+p*n*h-t*m*h-u*n*g+t*d*g)*P,e[14]=(p*a*r-o*m*r-p*n*c+t*m*c+o*n*g-t*a*g)*P,e[15]=(o*d*r-u*a*r+u*n*c-t*d*c-o*n*h+t*a*h)*P,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,h=s*l,f=s*u,p=s*d,m=o*u,g=o*d,x=a*d,v=c*l,b=c*u,y=c*d,_=n.x,S=n.y,P=n.z;return r[0]=(1-(m+x))*_,r[1]=(f+y)*_,r[2]=(p-b)*_,r[3]=0,r[4]=(f-y)*S,r[5]=(1-(h+x))*S,r[6]=(g+v)*S,r[7]=0,r[8]=(p+b)*P,r[9]=(g-v)*P,r[10]=(1-(h+m))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Zr.set(r[0],r[1],r[2]).length(),o=Zr.set(r[4],r[5],r[6]).length(),a=Zr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Kn.copy(this);let l=1/s,u=1/o,d=1/a;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=d,Kn.elements[9]*=d,Kn.elements[10]*=d,t.setFromRotationMatrix(Kn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ki,c=!1){let l=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(c)p=s/(o-s),m=o*s/(o-s);else if(a===Ki)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===ta)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ki,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(c)p=1/(o-s),m=o/(o-s);else if(a===Ki)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===ta)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zr=new M,Kn=new Be,ep=new M(0,0,0),tp=new M(1,1,1),Yi=new M,ko=new M,Sn=new M,ff=new Be,df=new ti,Qi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ff,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return df.setFromEuler(this),this.setFromQuaternion(df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qi.DEFAULT_ORDER="XYZ";var Vs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},np=0,hf=new M,Jr=new ti,Di=new Be,No=new M,Fs=new M,ip=new M,rp=new ti,pf=new M(1,0,0),mf=new M(0,1,0),gf=new M(0,0,1),xf={type:"added"},sp={type:"removed"},Kr={type:"childadded",child:null},Il={type:"childremoved",child:null},hi=class i extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new M,t=new Qi,n=new ti,r=new M(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Be},normalMatrix:{value:new _e}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.multiply(Jr),this}rotateOnWorldAxis(e,t){return Jr.setFromAxisAngle(e,t),this.quaternion.premultiply(Jr),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return hf.copy(e).applyQuaternion(this.quaternion),this.position.add(hf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?No.copy(e):No.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Fs,No,this.up):Di.lookAt(No,Fs,this.up),this.quaternion.setFromRotationMatrix(Di),r&&(Di.extractRotation(r.matrixWorld),Jr.setFromRotationMatrix(Di),this.quaternion.premultiply(Jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xf),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sp),Il.child=e,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xf),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,e,ip),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,rp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};hi.DEFAULT_UP=new M(0,1,0);hi.DEFAULT_MATRIX_AUTO_UPDATE=!0;hi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new M,Fi=new M,Ll=new M,Ui=new M,Qr=new M,es=new M,vf=new M,Dl=new M,Fl=new M,Ul=new M,Bl=new rs,kl=new rs,Nl=new rs,Ji=class i{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Qn.subVectors(e,t),r.cross(Qn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Qn.subVectors(r,t),Fi.subVectors(n,t),Ll.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Fi),c=Qn.dot(Ll),l=Fi.dot(Fi),u=Fi.dot(Ll),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,p=(o*u-a*c)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ui.x),c.addScaledVector(o,Ui.y),c.addScaledVector(a,Ui.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Bl.setScalar(0),kl.setScalar(0),Nl.setScalar(0),Bl.fromBufferAttribute(e,t),kl.fromBufferAttribute(e,n),Nl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Bl,s.x),o.addScaledVector(kl,s.y),o.addScaledVector(Nl,s.z),o}static isFrontFacing(e,t,n,r){return Qn.subVectors(n,t),Fi.subVectors(e,t),Qn.cross(Fi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),Qn.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Qr.subVectors(r,n),es.subVectors(s,n),Dl.subVectors(e,n);let c=Qr.dot(Dl),l=es.dot(Dl);if(c<=0&&l<=0)return t.copy(n);Fl.subVectors(e,r);let u=Qr.dot(Fl),d=es.dot(Fl);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Qr,o);Ul.subVectors(e,s);let f=Qr.dot(Ul),p=es.dot(Ul);if(p>=0&&f<=p)return t.copy(s);let m=f*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(es,a);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return vf.subVectors(s,r),a=(d-u)/(d-u+(f-p)),t.copy(r).addScaledVector(vf,a);let x=1/(g+m+h);return o=m*x,a=h*x,t.copy(n).addScaledVector(Qr,o).addScaledVector(es,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function Ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Bn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Bn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Bn.workingColorSpace){if(e=jh(e,1),t=Ie(t,0,1),n=Ie(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ol(o,s,e+1/3),this.g=Ol(o,s,e),this.b=Ol(o,s,e-1/3)}return Bn.colorSpaceToWorking(this,r),this}setStyle(e,t=kn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kn){let n=Uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return Bn.workingToColorSpace(Kt.copy(this),e),Math.round(Ie(Kt.r*255,0,255))*65536+Math.round(Ie(Kt.g*255,0,255))*256+Math.round(Ie(Kt.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bn.workingColorSpace){Bn.workingToColorSpace(Kt.copy(this),t);let n=Kt.r,r=Kt.g,s=Kt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Bn.workingColorSpace){return Bn.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=kn){Bn.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,r=Kt.b;return e!==kn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Oo);let n=_l(ji.h,Oo.h,t),r=_l(ji.s,Oo.s,t),s=_l(ji.l,Oo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Ct;Ct.NAMES=Uf;var op=0,ra=class extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Js(),this.name="",this.type="Material",this.blending=ql,this.side=Qo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=jl,this.blendEquation=$l,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ic,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ql&&(n.blending=this.blending),this.side!==Qo&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yl&&(n.blendSrc=this.blendSrc),this.blendDst!==jl&&(n.blendDst=this.blendDst),this.blendEquation!==$l&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ic&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_r&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_r&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_r&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},sa=class extends ra{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Et=new M,zo=new Te,ap=0,tn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=Lf,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Is(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Is(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Is(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Is(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),r=mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),r=mn(r,this.array),s=mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}};var oa=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var aa=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},lp=0,Un=new Be,zl=new hi,ts=new M,wn=new An,Us=new An,Nt=new M,yt=class i extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ff(e)?aa:oa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new _e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Us.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(wn.min,Us.min),wn.expandByPoint(Nt),Nt.addVectors(wn.max,Us.max),wn.expandByPoint(Nt)):(wn.expandByPoint(Us.min),wn.expandByPoint(Us.max))}wn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Nt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Nt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Nt.fromBufferAttribute(a,l),c&&(ts.fromBufferAttribute(e,l),Nt.add(ts)),r=Math.max(r,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new M,c[I]=new M;let l=new M,u=new M,d=new M,h=new Te,f=new Te,p=new Te,m=new M,g=new M;function x(I,F,B){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,F),d.fromBufferAttribute(n,B),h.fromBufferAttribute(s,I),f.fromBufferAttribute(s,F),p.fromBufferAttribute(s,B),u.sub(l),d.sub(l),f.sub(h),p.sub(h);let N=1/(f.x*p.y-p.x*f.y);isFinite(N)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(N),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(N),a[I].add(m),a[F].add(m),a[B].add(m),c[I].add(g),c[F].add(g),c[B].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let I=0,F=v.length;I<F;++I){let B=v[I],N=B.start,q=B.count;for(let C=N,T=N+q;C<T;C+=3)x(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let b=new M,y=new M,_=new M,S=new M;function P(I){_.fromBufferAttribute(r,I),S.copy(_);let F=a[I];b.copy(F),b.sub(_.multiplyScalar(_.dot(F))).normalize(),y.crossVectors(S,F);let N=y.dot(c[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,N)}for(let I=0,F=v.length;I<F;++I){let B=v[I],N=B.start,q=B.count;for(let C=N,T=N+q;C<T;C+=3)P(e.getX(C+0)),P(e.getX(C+1)),P(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new M,s=new M,o=new M,a=new M,c=new M,l=new M,u=new M,d=new M;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),m=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,p=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?f=c[m]*a.data.stride+a.offset:f=c[m]*u;for(let x=0;x<u;x++)h[p++]=l[f++]}return new tn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yf=new Be,yr=new Sr,Vo=new ss,bf=new M,Ho=new M,Go=new M,Wo=new M,Vl=new M,Xo=new M,_f=new M,qo=new M,Ot=class extends hi{constructor(e=new yt,t=new sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Xo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(Vl.fromBufferAttribute(d,e),o?Xo.addScaledVector(Vl,u):Xo.addScaledVector(Vl.sub(t),u))}t.add(Xo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),yr.copy(e.ray).recast(e.near),!(Vo.containsPoint(yr.origin)===!1&&(yr.intersectSphere(Vo,bf)===null||yr.origin.distanceToSquared(bf)>(e.far-e.near)**2))&&(yf.copy(s).invert(),yr.copy(e.ray).applyMatrix4(yf),!(n.boundingBox!==null&&yr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,yr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],x=o[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,_=b;y<_;y+=3){let S=a.getX(y),P=a.getX(y+1),I=a.getX(y+2);r=$o(this,x,e,n,l,u,d,S,P,I),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let v=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);r=$o(this,o,e,n,l,u,d,v,b,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],x=o[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,_=b;y<_;y+=3){let S=y,P=y+1,I=y+2;r=$o(this,x,e,n,l,u,d,S,P,I),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let v=g,b=g+1,y=g+2;r=$o(this,o,e,n,l,u,d,v,b,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function cp(i,e,t,n,r,s,o,a){let c;if(e.side===Ef?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Qo,a),c===null)return null;qo.copy(a),qo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(qo);return l<t.near||l>t.far?null:{distance:l,point:qo.clone(),object:i}}function $o(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Ho),i.getVertexPosition(c,Go),i.getVertexPosition(l,Wo);let u=cp(i,e,t,n,Ho,Go,Wo,_f);if(u){let d=new M;Ji.getBarycoord(_f,Ho,Go,Wo,d),r&&(u.uv=Ji.getInterpolatedAttribute(r,a,c,l,d,new Te)),s&&(u.uv1=Ji.getInterpolatedAttribute(s,a,c,l,d,new Te)),o&&(u.normal=Ji.getInterpolatedAttribute(o,a,c,l,d,new M),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new M,materialIndex:0};Ji.getNormal(Ho,Go,Wo,h.normal),u.face=h,u.barycoord=d}return u}var wr=class i extends yt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(d,2));function p(m,g,x,v,b,y,_,S,P,I,F){let B=y/P,N=_/I,q=y/2,C=_/2,T=S/2,D=P+1,Z=I+1,z=0,H=0,E=new M;for(let V=0;V<Z;V++){let K=V*N-C;for(let Le=0;Le<D;Le++){let Ve=Le*B-q;E[m]=Ve*v,E[g]=K*b,E[x]=T,l.push(E.x,E.y,E.z),E[m]=0,E[g]=0,E[x]=S>0?1:-1,u.push(E.x,E.y,E.z),d.push(Le/P),d.push(1-V/I),z+=1}}for(let V=0;V<I;V++)for(let K=0;K<P;K++){let Le=h+K+D*V,Ve=h+K+D*(V+1),pt=h+(K+1)+D*(V+1),fe=h+(K+1)+D*V;c.push(Le,Ve,fe),c.push(Ve,pt,fe),H+=6}a.addGroup(f,H,F),f+=H,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bf(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function nn(i){let e={};for(let t=0;t<i.length;t++){let n=Bf(i[t]);for(let r in n)e[r]=n[r]}return e}var la=class extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new M,Mf=new Te,Sf=new Te,Hs=class extends la{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sc*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Mf,Sf),t.subVectors(Sf,Mf)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bl*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var os=class extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Hl=new M,up=new M,fp=new _e,ei=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Hl.subVectors(n,t).cross(up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fp.getNormalMatrix(e),r=this.coplanarPoint(Hl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},br=new ss,dp=new Te(.5,.5),Yo=new M,Gs=class{constructor(e=new ei,t=new ei,n=new ei,r=new ei,s=new ei,o=new ei){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ki,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],m=s[9],g=s[10],x=s[11],v=s[12],b=s[13],y=s[14],_=s[15];if(r[0].setComponents(l-o,f-u,x-p,_-v).normalize(),r[1].setComponents(l+o,f+u,x+p,_+v).normalize(),r[2].setComponents(l+a,f+d,x+m,_+b).normalize(),r[3].setComponents(l-a,f-d,x-m,_-b).normalize(),n)r[4].setComponents(c,h,g,y).normalize(),r[5].setComponents(l-c,f-h,x-g,_-y).normalize();else if(r[4].setComponents(l-c,f-h,x-g,_-y).normalize(),t===Ki)r[5].setComponents(l+c,f+h,x+g,_+y).normalize();else if(t===ta)r[5].setComponents(c,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=dp.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Yo.x=r.normal.x>0?e.max.x:e.min.x,Yo.y=r.normal.y>0?e.max.y:e.min.y,Yo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ws=class i extends yt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],p=0,m=[],g=n/2,x=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(f,2));function v(){let y=new M,_=new M,S=0,P=(t-e)/n;for(let I=0;I<=s;I++){let F=[],B=I/s,N=B*(t-e)+e;for(let q=0;q<=r;q++){let C=q/r,T=C*c+a,D=Math.sin(T),Z=Math.cos(T);_.x=N*D,_.y=-B*n+g,_.z=N*Z,d.push(_.x,_.y,_.z),y.set(D,P,Z).normalize(),h.push(y.x,y.y,y.z),f.push(C,1-B),F.push(p++)}m.push(F)}for(let I=0;I<r;I++)for(let F=0;F<s;F++){let B=m[F][I],N=m[F+1][I],q=m[F+1][I+1],C=m[F][I+1];(e>0||F!==0)&&(u.push(B,N,C),S+=3),(t>0||F!==s-1)&&(u.push(N,q,C),S+=3)}l.addGroup(x,S,0),x+=S}function b(y){let _=p,S=new Te,P=new M,I=0,F=y===!0?e:t,B=y===!0?1:-1;for(let q=1;q<=r;q++)d.push(0,g*B,0),h.push(0,B,0),f.push(.5,.5),p++;let N=p;for(let q=0;q<=r;q++){let T=q/r*c+a,D=Math.cos(T),Z=Math.sin(T);P.x=F*Z,P.y=g*B,P.z=F*D,d.push(P.x,P.y,P.z),h.push(0,B,0),S.x=D*.5+.5,S.y=Z*.5*B+.5,f.push(S.x,S.y),p++}for(let q=0;q<r;q++){let C=_+q,T=N+q;y===!0?u.push(T,T+1,C):u.push(T+1,T,C),I+=3}l.addGroup(x,I,y===!0?1:2),x+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Te:new M);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new M,r=[],s=[],o=[],a=new M,c=new Be;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new M)}s[0]=new M,o[0]=new M;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ie(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Ie(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Xs=class extends Nn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Te){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ca=class extends Xs{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yc(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,d){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var jo=new M,Gl=new yc,Wl=new yc,Xl=new yc,Ar=class extends Nn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new M){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(jo.subVectors(r[0],r[1]).add(r[0]),l=jo);let d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(jo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),Gl.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,p,m,g),Wl.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,p,m,g),Xl.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,p,m,g)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),Wl.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Xl.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(Gl.calc(c),Wl.calc(c),Xl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new M().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wf(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function hp(i,e){let t=1-i;return t*t*e}function pp(i,e){return 2*(1-i)*i*e}function mp(i,e){return i*i*e}function ks(i,e,t,n){return hp(i,e)+pp(i,t)+mp(i,n)}function gp(i,e){let t=1-i;return t*t*t*e}function xp(i,e){let t=1-i;return 3*t*t*i*e}function vp(i,e){return 3*(1-i)*i*i*e}function yp(i,e){return i*i*i*e}function Ns(i,e,t,n,r){return gp(i,e)+xp(i,t)+vp(i,n)+yp(i,r)}var ua=class extends Nn{constructor(e=new Te,t=new Te,n=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Te){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ns(e,r.x,s.x,o.x,a.x),Ns(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends Nn{constructor(e=new M,t=new M,n=new M,r=new M){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new M){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ns(e,r.x,s.x,o.x,a.x),Ns(e,r.y,s.y,o.y,a.y),Ns(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends Nn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Nn{constructor(e=new M,t=new M){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new M){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new M){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Nn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ks(e,r.x,s.x,o.x),ks(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends Nn{constructor(e=new M,t=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new M){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ks(e,r.x,s.x,o.x),ks(e,r.y,s.y,o.y),ks(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(wf(a,c.x,l.x,u.x,d.x),wf(a,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Te().fromArray(r))}return this}},bp=Object.freeze({__proto__:null,ArcCurve:ca,CatmullRomCurve3:Ar,CubicBezierCurve:ua,CubicBezierCurve3:fa,EllipseCurve:Xs,LineCurve:da,LineCurve3:ha,QuadraticBezierCurve:pa,QuadraticBezierCurve3:qs,SplineCurve:ma});var $s=class i extends yt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new M,h=new M,f=[],p=[],m=[],g=[];for(let x=0;x<=n;x++){let v=[],b=x/n,y=0;x===0&&o===0?y=.5/t:x===n&&c===Math.PI&&(y=-.5/t);for(let _=0;_<=t;_++){let S=_/t;d.x=-e*Math.cos(r+S*s)*Math.sin(o+b*a),d.y=e*Math.cos(o+b*a),d.z=e*Math.sin(r+S*s)*Math.sin(o+b*a),p.push(d.x,d.y,d.z),h.copy(d).normalize(),m.push(h.x,h.y,h.z),g.push(S+y,1-b),v.push(l++)}u.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let b=u[x][v+1],y=u[x][v],_=u[x+1][v],S=u[x+1][v+1];(x!==0||o>0)&&f.push(b,y,S),(x!==n-1||c<Math.PI)&&f.push(y,_,S)}this.setIndex(f),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(m,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ys=class i extends yt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new M,d=new M,h=new M;for(let f=0;f<=n;f++)for(let p=0;p<=r;p++){let m=p/r*s,g=f/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(m),d.y=(e+t*Math.cos(g))*Math.sin(m),d.z=t*Math.sin(g),a.push(d.x,d.y,d.z),u.x=e*Math.cos(m),u.y=e*Math.sin(m),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(p/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=r;p++){let m=(r+1)*f+p-1,g=(r+1)*(f-1)+p-1,x=(r+1)*(f-1)+p,v=(r+1)*f+p;o.push(m,g,v),o.push(g,x,v)}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var as=class i extends yt{constructor(e=new qs(new M(-1,-1,0),new M(-1,1,0),new M(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new M,c=new M,l=new Te,u=new M,d=[],h=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(f,2));function m(){for(let b=0;b<t;b++)g(b);g(s===!1?t:0),v(),x()}function g(b){u=e.getPointAt(b/t,u);let y=o.normals[b],_=o.binormals[b];for(let S=0;S<=r;S++){let P=S/r*Math.PI*2,I=Math.sin(P),F=-Math.cos(P);c.x=F*y.x+I*_.x,c.y=F*y.y+I*_.y,c.z=F*y.z+I*_.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function x(){for(let b=1;b<=t;b++)for(let y=1;y<=r;y++){let _=(r+1)*(b-1)+(y-1),S=(r+1)*b+(y-1),P=(r+1)*b+y,I=(r+1)*(b-1)+y;p.push(_,S,I),p.push(S,P,I)}}function v(){for(let b=0;b<=t;b++)for(let y=0;y<=r;y++)l.x=b/t,l.y=y/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new bp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Zo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Tr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ga=class extends Tr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kl,endingEnd:Kl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ql:s=e,a=2*t-n;break;case ec:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ql:o=e,c=2*n-t;break;case ec:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,g=m*p,x=-h*g+2*h*m-h*p,v=(1+h)*g+(-1.5-2*h)*m+(-.5+h)*p+1,b=(-1-f)*g+(1.5+f)*m+.5*p,y=f*g-f*m;for(let _=0;_!==a;++_)s[_]=x*o[u+_]+v*o[l+_]+b*o[c+_]+y*o[d+_];return s}},xa=class extends Tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*d+o[c+h]*u;return s}},va=class extends Tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zo(t,this.TimeBufferType),this.values=Zo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zo(e.times,Array),values:Zo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ga(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case ea:t=this.InterpolantFactoryMethodLinear;break;case Jo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&_p(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Jo,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let m=t[d+p];if(m!==t[h+p]||m!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=ea;var er=class extends Tn{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=zs;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends Tn{constructor(e,t,n,r){super(e,t,n,r)}};ya.prototype.ValueTypeName="color";var ba=class extends Tn{constructor(e,t,n,r){super(e,t,n,r)}};ba.prototype.ValueTypeName="number";var _a=class extends Tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)ti.slerpFlat(s,0,o,l-a,o,l,c);return s}},js=class extends Tn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends Tn{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=zs;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Tn{constructor(e,t,n,r){super(e,t,n,r)}};Ma.prototype.ValueTypeName="vector";var Sa=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},kf=new Sa,wa=class{constructor(e){this.manager=e!==void 0?e:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var bc="\\[\\]\\.:\\/",Mp=new RegExp("["+bc+"]","g"),_c="[^"+bc+"]",Sp="[^"+bc.replace("\\.","")+"]",wp=/((?:WC+[\/:])*)/.source.replace("WC",_c),Ap=/(WCOD+)?/.source.replace("WCOD",Sp),Tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_c),Ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_c),Cp=new RegExp("^"+wp+Ap+Tp+Ep+"$"),Rp=["material","materials","bones","map"],lc=class{constructor(e,t,n){let r=n||nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mp,"")}static parseTrackName(e){let t=Cp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Rp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nt.Composite=lc;nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray];nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rx=new Float32Array(1);var Af=new Be,Zs=class{constructor(e,t,n=0,r=1/0){this.ray=new Sr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Vs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Af.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Af),this}intersectObject(e,t=!0,n=[]){return cc(e,this,n,t),n.sort(Tf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)cc(e[r],this,n,t);return n.sort(Tf),n}};function Tf(i,e){return i.distance-e.distance}function cc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)cc(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wp=`#ifdef USE_BATCHING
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
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Zp=`#ifdef USE_BUMPMAP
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sm=`#define PI 3.141592653589793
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
} // validated`,om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,am=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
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
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Fm=`struct PhysicalMaterial {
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
}`,Um=`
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xm=`#if defined( USE_POINTS_UV )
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
#endif`,qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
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
#endif`,Km=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B0=`uniform sampler2D t2D;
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#define LAMBERT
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
}`,K0=`#define LAMBERT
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
}`,Q0=`#define MATCAP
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
}`,eg=`#define MATCAP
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
}`,tg=`#define NORMAL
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
}`,ng=`#define NORMAL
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
}`,ig=`#define PHONG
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
}`,rg=`#define PHONG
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
}`,sg=`#define STANDARD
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
}`,og=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,lg=`#define TOON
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
}`,cg=`uniform float size;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,dg=`uniform vec3 color;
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
}`,hg=`uniform float rotation;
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
}`,pg=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:Bp,alphahash_pars_fragment:kp,alphamap_fragment:Np,alphamap_pars_fragment:Op,alphatest_fragment:zp,alphatest_pars_fragment:Vp,aomap_fragment:Hp,aomap_pars_fragment:Gp,batching_pars_vertex:Wp,batching_vertex:Xp,begin_vertex:qp,beginnormal_vertex:$p,bsdfs:Yp,iridescence_fragment:jp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:em,color_fragment:tm,color_pars_fragment:nm,color_pars_vertex:im,color_vertex:rm,common:sm,cube_uv_reflection_fragment:om,defaultnormal_vertex:am,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:um,emissivemap_pars_fragment:fm,colorspace_fragment:dm,colorspace_pars_fragment:hm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Cm,envmap_vertex:vm,fog_vertex:ym,fog_pars_vertex:bm,fog_fragment:_m,fog_pars_fragment:Mm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:wm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Tm,lights_pars_begin:Em,lights_toon_fragment:Rm,lights_toon_pars_fragment:Pm,lights_phong_fragment:Im,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Fm,lights_fragment_begin:Um,lights_fragment_maps:Bm,lights_fragment_end:km,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:Vm,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:Wm,map_particle_pars_fragment:Xm,metalnessmap_fragment:qm,metalnessmap_pars_fragment:$m,morphinstance_vertex:Ym,morphcolor_vertex:jm,morphnormal_vertex:Zm,morphtarget_pars_vertex:Jm,morphtarget_vertex:Km,normal_fragment_begin:Qm,normal_fragment_maps:e0,normal_pars_fragment:t0,normal_pars_vertex:n0,normal_vertex:i0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:l0,opaque_fragment:c0,packing:u0,premultiplied_alpha_fragment:f0,project_vertex:d0,dithering_fragment:h0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:x0,shadowmap_pars_vertex:v0,shadowmap_vertex:y0,shadowmask_pars_fragment:b0,skinbase_vertex:_0,skinning_pars_vertex:M0,skinning_vertex:S0,skinnormal_vertex:w0,specularmap_fragment:A0,specularmap_pars_fragment:T0,tonemapping_fragment:E0,tonemapping_pars_fragment:C0,transmission_fragment:R0,transmission_pars_fragment:P0,uv_pars_fragment:I0,uv_pars_vertex:L0,uv_vertex:D0,worldpos_vertex:F0,background_vert:U0,background_frag:B0,backgroundCube_vert:k0,backgroundCube_frag:N0,cube_vert:O0,cube_frag:z0,depth_vert:V0,depth_frag:H0,distanceRGBA_vert:G0,distanceRGBA_frag:W0,equirect_vert:X0,equirect_frag:q0,linedashed_vert:$0,linedashed_frag:Y0,meshbasic_vert:j0,meshbasic_frag:Z0,meshlambert_vert:J0,meshlambert_frag:K0,meshmatcap_vert:Q0,meshmatcap_frag:eg,meshnormal_vert:tg,meshnormal_frag:ng,meshphong_vert:ig,meshphong_frag:rg,meshphysical_vert:sg,meshphysical_frag:og,meshtoon_vert:ag,meshtoon_frag:lg,points_vert:cg,points_frag:ug,shadow_vert:fg,shadow_frag:dg,sprite_vert:hg,sprite_frag:pg},Y={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Nf={basic:{uniforms:nn([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:nn([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:nn([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:nn([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:nn([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:nn([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:nn([Y.points,Y.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:nn([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:nn([Y.common,Y.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:nn([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:nn([Y.sprite,Y.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distanceRGBA:{uniforms:nn([Y.common,Y.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distanceRGBA_vert,fragmentShader:Ue.distanceRGBA_frag},shadow:{uniforms:nn([Y.lights,Y.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};Nf.physical={uniforms:nn([Nf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};var Er=(1+Math.sqrt(5))/2,ls=1/Er,mM=[new M(-Er,ls,0),new M(Er,ls,0),new M(-ls,0,Er),new M(ls,0,Er),new M(0,Er,-ls),new M(0,Er,ls),new M(-1,1,-1),new M(1,1,-1),new M(-1,1,1),new M(1,1,1)];var gM=new Float32Array(16),xM=new Float32Array(9),vM=new Float32Array(4);var yM={[uc]:fc,[dc]:mc,[hc]:gc,[Os]:pc,[fc]:uc,[mc]:dc,[gc]:hc,[pc]:Os};var pi=41,$t=1,Of=400,nr=3,Aa=[-16,32.6,19],ot=i=>!!(i.objects.water?.riseX||i.objects.water?.riseY);function Cr(i){let e=i.riseX/Of,t=-i.riseY/Of;return{x:e,y:Math.sqrt(1-e*e-t*t),z:t}}function zf(i){let{x:e,y:t,z:n}=Cr(i),r=new ti().setFromUnitVectors(new M(e,t,n),new M(0,1,0));return new Be().makeTranslation(0,$t,0).multiply(new Be().makeRotationFromQuaternion(r)).multiply(new Be().makeTranslation(0,-$t,0))}function Vf(i,e){let t=pi/2,n=[],r=[[-t,-t],[-t,t],[t,t],[t,-t]].map(([o,a])=>({x:o,z:a,h:(e-i.x*o-i.z*a)/i.y})),s=r.at(-1);for(let o of r){if(s.h*o.h<0){let a=s.h/(s.h-o.h);n.push({x:s.x+a*(o.x-s.x),z:s.z+a*(o.z-s.z),h:0})}o.h>=0&&n.push(o),s=o}return n}function mg(i){let e=i[0],t=0;for(let n=2;n<i.length;n++){let r=i[n-1],s=i[n],o=(r.z-e.z)*(s.x-e.x)-(r.x-e.x)*(s.z-e.z);t+=o*(e.h+r.h+s.h)/6}return t}function Mc(i){if(!i.fill)return 0;let e=Cr(i),t=i.fill*e.y,n=(Math.abs(e.x)+Math.abs(e.z))*pi/2;if(t>=n)return t;let r=-n,s=pi**2*i.fill;for(let o=0;o<36;o++){let a=(r+t)/2;mg(Vf(e,a))<s?r=a:t=a}return t}function Hf(i){return i.fill?Vf(Cr(i),Mc(i)):[]}var re=Math.PI/180,Ke=100,de=-129.5,at={slabs:["Solid water",30,10,30,10],water:["Water phantom",42,32,42,31],chamber:["Farmer chamber",17,.8,.8,.4],bb:["Ball-bearing phantom",10,10,10,5],ruler:["Ruler",30,.3,3,.3]},On=i=>i.slabCount??5,zn=(i,e)=>e==="slabs"?2*On(i):at[e][4];function cs(i){let e=i.objects.slabs?.h??0,t=e+zn(i,"slabs"),n=["ruler","chamber"].some(r=>i.objects[r]?.h===t);return Math.min(10,Math.floor(((n?59:60)-e)/2))}function Sc(i,e){if(!i.objects.slabs||!Number.isInteger(e)||e<1||e>cs(i))return!1;let t=i.objects.slabs.h+zn(i,"slabs");for(let n of["ruler","chamber"]){let r=i.objects[n];r?.h===t&&(r.h=i.objects.slabs.h+e*2)}return i.slabCount=e,!0}var it=30,Ft=Array.from({length:60},(i,e)=>{let t=e<10?e-20:e<50?(e-30)/2:e-40;return[t,t+(e<10||e>=50?1:.5)]});function ir(){return{g:0,c:0,rot:0,x:0,y:0,z:-10,x1:-5,x2:5,y1:-5,y2:5,leaves:Ft.map(()=>[-20,20]),pair:30,laser:!0,laserMm:{x:0,y:0,z:0},light:!0,beam:!0,markers:!1,cut:!1,mv:!1,kv:!1,carried:{},objects:{slabs:{x:0,y:0,h:0,r:0}},active:"slabs"}}var et=(i,e,t)=>Math.min(t,Math.max(e,i));function Ks(i){return Ft.map(([e,t],n)=>[Math.max(i.x1,i.leaves[n][0]),Math.min(i.x2,i.leaves[n][1]),Math.max(i.y1,e),Math.min(i.y2,t)]).filter(([e,t,n,r])=>e<t&&n<r)}var En=(...i)=>new M(...i),us=i=>new Be().makeRotationZ(-re*i.g),zt=i=>us(i).multiply(new Be().makeRotationY(-re*i.c)),ni=i=>new Be().makeRotationY(re*i.rot).multiply(new Be().makeTranslation(i.x,i.z,-i.y)),Qt=(i,e)=>{let t=i.objects[e];if(e==="chamber"&&t.mounted&&ot(i))return Qt(i,"water").multiply(new Be().makeTranslation(0,t.h-i.objects.water.h,0));let n=ni(i).multiply(new Be().makeTranslation(t.x,t.h,-t.y)).multiply(new Be().makeRotationY(re*t.r));return e==="water"&&ot(i)?n.multiply(zf(t)):n},ft=i=>i.objects.water?.fill!=null,je=i=>i.objects.water?i.objects.water.fill??it:0;function bt(i,e){let t=Qt(i,e);if(e!=="water")return En(0,zn(i,e),0).applyMatrix4(t);let n=En(0,$t,0).applyMatrix4(t);return n.y+=ot(i)?Mc(i.objects.water):je(i),n}function Cn(i,e){let t=i.objects[e];if(ot(i)&&(e==="water"||e==="chamber"&&t.mounted)){let n=bt(i,e).applyMatrix4(ni(i).invert());i.x=-n.x,i.y=n.z,i.z=-n.y;return}i.x=-t.x,i.y=-t.y,i.z=-t.h-(e==="water"?$t+je(i):zn(i,e))}function Rr(i){return En(0,Ke,0).applyMatrix4(us(i))}function rr(i){let e=Rr(i);Math.abs(e.x)<1e-10&&(e.x=0),Math.abs(e.y)<1e-10&&(e.y=0);let t=new Sr(e,e.clone().normalize().negate()),n=1/0,r="";function s(o,a,c,l,u=1/0){let d=t.clone().applyMatrix4(o.clone().invert()).intersectBox(new An(a,c),En());if(!d||(d.applyMatrix4(o),d.y>u&&(t.direction.y>=0||(t.at((u-e.y)/t.direction.y,d),!new An(a,c).containsPoint(d.clone().applyMatrix4(o.clone().invert()))))))return;let h=d.distanceTo(e);h<n&&(n=h,r=l)}s(ni(i),En(-26,-5,-62),En(26,0,166),"Couch");for(let o in i.objects){let[a,c,l,u]=at[o];if(o==="slabs"&&(l=zn(i,o)),o==="water"&&(l=$t+je(i),ot(i))){let h=Qt(i,o),f=En(-c/2,0,-u/2);s(h,f,En(c/2,$t,u/2),a),je(i)&&s(h,f,En(c/2,at.water[2],u/2),a,bt(i,o).y);continue}let d=o==="chamber"?-2:-c/2;s(Qt(i,o),En(d,0,-u/2),En(d+c,l,u/2),a)}return{distance:n,name:r}}function Pr(i,e){if(ot(i))return;let t=i.objects.water.h+$t+je(i);i.objects.chamber.h=t-et(e,0,je(i))-at.chamber[4]}function Gf(i){delete i.carried.water,i.g=0,i.objects={water:{x:0,y:0,h:0,r:0}},Cn(i,"water")}function Qs(i){Gf(i),delete i.carried.chamber,i.objects.chamber={x:0,y:0,h:0,r:0},i.active="chamber",Pr(i,5)}function Ta(i){Gf(i),i.active="water",i.refDrift=0,Object.assign(i.objects.water,{fill:0,riseX:0,riseY:0}),i.z-=5}function Ea(i){delete i.carried.chamber;let{x:e,y:t,h:n,r}=i.objects.water;i.objects.chamber={x:e,y:t,h:n+at.water[4]-5-at.chamber[4],r,mounted:!0,connected:!1}}function eo(i,e=0){let{water:t,chamber:n}=i.objects;if(t?.fill==null||!n?.mounted)return;i.active==="water"&&Object.assign(n,{x:t.x,y:t.y,r:t.r,h:n.h+e});let r=n.h+at.chamber[4]-t.h;(r<$t-1e-9||r>at.water[4]+1e-9||["x","y","r"].some(s=>n[s]!==t[s]))&&(n.mounted=n.connected=!1)}function Ge(i){if(!i.objects.water||!i.objects.chamber)return null;let e=je(i),t=bt(i,"water"),n=bt(i,"chamber"),r=Qt(i,"water").invert(),s=n.clone().applyMatrix4(r);function o(u){return Math.max(Math.abs(u.x),Math.abs(u.z))<=pi/2+1e-9}let a=i.g%360===0,c=En(0,t.y,0).applyMatrix4(r),l=e&&o(s)?t.y-n.y:null;return{vertical:a,ssd:e&&a&&o(c)&&c.y>=$t-1e-9?Ke-t.y:null,offset:a?Math.hypot(n.x,n.z):null,depth:l,submerged:l!=null&&l>=-1e-9&&s.y>=$t-1e-9,center:n,surface:t}}function to(i){let{x:e,y:t,z:n}=i.laserMm;return En(e/10,n/10,-t/10)}function Vn(i){if(!i.objects.bb)return null;let e=bt(i,"bb"),t=[e.x*10,-e.z*10,e.y*10],{x:n,y:r,z:s}=i.laserMm,o=[n,r,s],a=o.map((c,l)=>c-t[l]);return{ball:t,laser:o,residual:a,distance:Math.hypot(...a)}}function Ir(i,e="baseline"){delete i.carried.bb,i.objects={bb:{x:0,y:0,h:0,r:0}},i.active="bb",i.rot=0,Cn(i,"bb"),Object.assign(i,{laser:!0,beam:!1,light:!1,markers:!1,cut:!1}),i.laserMm={x:0,y:0,z:0},e==="laser"&&(i.laserMm={x:3,y:-4,z:0}),e==="couch"&&(i.x=-.3,i.y=.4)}var Lr=Array.from({length:10},(i,e)=>5+10*e);function Wf(i,e){return!ft(i)||e!==0&&!Lr.includes(e)?!1:(i.active="water",i.objects.water.y=e?-e:0,eo(i),!0)}var wc=[[0,50],[.5,175],[1,225],[1.5,245],[2,250],[3,244],[5,220],[10,170],[15,130],[20,100],[25,77],[30,59]],io=2;function fs(i){if(!Number.isFinite(i)||i<0||i>30)return null;for(let e=1;e<wc.length;e++){let[t,n]=wc[e];if(i<=t){let[r,s]=wc[e-1];return s+(i-r)*(n-s)/(t-r)}}}function Ac(i,e){if(ft(i)){if(ot(i))return{error:"Level the tank using the X and Y screw pairs before recording."};if(je(i)!==it)return{error:"Fill the tank to 30 cm for the synthetic profile."};if(!i.objects.chamber?.mounted)return{error:"Mount the chamber on the scanning rail."};if(!i.objects.chamber.connected)return{error:"Connect the chamber cable to the meter."}}return e?.vertical?e.submerged?null:{error:"Move the cavity center into the water."}:{error:"Use the tank and chamber at gantry 0\xB0."}}function Tc(i){return i.x1!==-5||i.x2!==5||i.y1!==-5||i.y2!==5?{error:"In Field, select the 10 \xD7 10 cm jaw preset."}:i.leaves.some(([e,t])=>e!==-20||t!==20)?{error:"In Field, choose Retract all under Multileaf collimator."}:null}function rn(i,e){let t=Ac(i,e);if(t)return t;if(e.offset>1e-7)return{error:"Center the cavity on the beam axis."};if(e.ssd==null||Math.abs(e.ssd-100)>1e-7)return{error:"Align the water surface to isocenter for 100 cm SSD."};if(i.objects.ruler)return{error:"Remove the ruler for this exercise."};let n=Tc(i);if(n)return n;let r=Math.max(0,Math.round(e.depth*10)/10);return{depth:r,reading:fs(r)}}function Ca(i){let e=i.get(io);return[...i].sort(([t],[n])=>t-n).map(([t,n])=>({depth:t,reading:n,pdd:e==null?null:100*n/e}))}function Xf(i){return["depth_cm,synthetic_signal_au,synthetic_pdd_percent,ssd_cm,field_width_cm,field_height_cm",...i.map(({depth:e,reading:t,pdd:n})=>[e.toFixed(1),t.toFixed(2),n?.toFixed(2)??"",100,10,10].join(","))].join(`\r
`)+`\r
`}var Ec=.2,no=500;function qf(i,e,t){if(!Number.isInteger(t)||t<1||t>no)return{error:"Select 1\u2013"+no+" whole monitor units."};let n=rn(i,e);if(n.error)return n;let r=Ec*n.reading/fs(io);return{depth:n.depth,mu:t,charge:t*r}}function sr(i){let e=i.find(n=>n.depth===io),t=e&&e.charge/e.mu;return i.map(({depth:n,mu:r,charge:s})=>{let o=s/r;return{depth:n,mu:r,charge:s,reading:o,pdd:t==null?null:100*(o/t)}})}function Cc(i){return["exposure,depth_cm,mu,synthetic_charge_nc,synthetic_nc_per_mu,synthetic_pdd_percent,ssd_cm,field_width_cm,field_height_cm",...i.map(({depth:e,mu:t,charge:n,reading:r,pdd:s},o)=>[o+1,e.toFixed(1),t,n.toFixed(6),r.toFixed(6),s?.toFixed(2)??"",100,10,10].join(","))].join(`\r
`)+`\r
`}var ds=[5,10,15,20];function Rc(i){return ds.find(e=>i.x1===-e/2&&i.y1===-e/2&&i.x2===e/2&&i.y2===e/2)}function $f(i,e,t){if(!i.objects.chamber||!i.objects.water)return!1;if(e==="width"&&ds.includes(t))i.x1=i.y1=-t/2,i.x2=i.y2=t/2;else if(e==="position"&&!i.rot&&Number.isFinite(t)&&Math.abs(t)<=12){let n=t-i.objects.chamber.x;if(Math.abs(n)>30)return!1;i.x=Math.round(n*10)/10}else return!1;return!0}function hs(i,e=Ge(i)){let t=Ac(i,e);if(t)return t;if(i.rot||i.c%360)return{error:"Use zero couch and collimator angles."};if(i.objects.ruler)return{error:"Remove the ruler."};if(i.leaves.some(([a,c])=>a!==-20||c!==20))return{error:"Retract all leaves in Field."};if(Math.abs(e.center.z)>1e-7)return{error:"Align the chamber in Y."};if(e.ssd==null||Math.abs(e.ssd-100)>1e-7)return{error:"Align the tank for 100 cm SSD."};if(Math.abs(e.depth-5)>1e-7)return{error:"Select a cavity depth of 5 cm."};let n=Rc(i);if(!n)return{error:"Select a square field for the survey."};let r=Math.round(e.center.x*10)/10;if(Math.abs(r)>12||Math.abs(r-e.center.x)>1e-7)return{error:"Set chamber X between \u221212 and +12 cm in 0.1 cm steps."};let s=n/2*(Ke+5)/Ke,o=et(.5+s-Math.abs(r),0,1);return{width:n,x:r,reading:fs(5)*(1+.006*(n-10))*o}}function Pc(i){let e=i.find(t=>t.width===10&&t.x===0);return i.map(t=>({...t,factor:t.x===0&&e?t.reading/e.reading:null}))}function Yf(i){return["square_cm,chamber_x_cm,depth_cm,ssd_cm,synthetic_signal_au,synthetic_output_factor",...Pc(i).map(e=>[e.width,e.x.toFixed(1),5,100,e.reading.toFixed(3),e.factor?.toFixed(4)??""].join(","))].join(`\r
`)+`\r
`}function Ra(i,e){let t=new Map(i.filter(c=>c.width===e).map(c=>[c.x,c.reading])),n=t.get(0);if(!(n>0))return null;function r(c){let l=[...t].filter(([p])=>c*p>=0).sort(([p],[m])=>c*(p-m));function u(p){let m=n*p;for(let g=1;g<l.length;g++){let[x,v]=l[g-1],[b,y]=l[g];if(y===m)return b;if(v>m&&y<m&&Math.abs(b-x)<=.500001)return x+(m-v)*(b-x)/(y-v)}return null}let d=u(.5),h=u(.8),f=u(.2);return{mid:d,inner:h,outer:f,penumbra:h==null||f==null?null:Math.abs(f-h)}}let s=r(-1),o=r(1),a=s.mid==null||o.mid==null?null:o.mid-s.mid;return{left:s,right:o,span:a}}var gg=[0,-4.9,-5.2,-5.6,4.9,5.2,5.6],Ic=i=>gg.find(e=>!i.some(t=>t.width===10&&t.x===e));function Pa(i){let e=Ra(i,10);return e?.span==null||e.left.penumbra==null||e.right.penumbra==null?"":"10 \xD7 10 cm \xB7 Width "+e.span.toFixed(2)+" cm \xB7 80\u201320% L / R "+e.left.penumbra.toFixed(2)+" / "+e.right.penumbra.toFixed(2)+" cm"}var gn={x:1945,z:-1325,radius:152},Bt=[{id:"office",x:1365,z:-1615,dx:-1,dz:0,name:"Physics office",action:"Work board",sign:"04  PHYSICS",color:1410174,accent:"#6ae7cf"},{id:"simulation",x:2235,z:-1905,dx:0,dz:-1,name:"Simulation room",action:"Align phantom",sign:"05  SIMULATION",color:3174054,accent:"#8dcfff"},{id:"planning",x:1655,z:-1905,dx:0,dz:-1,name:"Planning room",action:"Compare light fields",sign:"06  PLANNING",color:8413863,accent:"#c7b6f9"},{id:"dosimetry",x:2525,z:-1325,dx:1,dz:0,name:"Dosimetry lab",action:"Review measurements",sign:"07  DOSIMETRY",color:11099960,accent:"#ffc78e"}].map((i,e)=>({...i,index:e,number:"0"+(4+e)}));function Ut(i,e,t){return{x:i.x+e*i.dx-t*i.dz,z:i.z+e*i.dz+t*i.dx}}function ii(i,e,t){let n=e-i.x,r=t-i.z;return{u:n*i.dx+r*i.dz,v:r*i.dx-n*i.dz}}function ri(i,e){for(let t of Bt){let{u:n,v:r}=ii(t,i,e);if(n>=0&&n<=680&&Math.abs(r)<=580/2)return t}}var Ne=Object.fromEntries(Bt.map(i=>[i.id,i]));function jf(i,e,t){let n=t?.visit;if(n&&Math.hypot(i-n.x,e-n.z)<52)return"Staff";for(let r of Bt){let{u:s,v:o}=ii(r,i,e);if(!(s<-32||Math.abs(o)>580/2))return s>650||Math.abs(o)>580/2-28||s<=28&&Math.abs(o)>84?"Wall":s<=28&&t?.closed.has(r.id)?"Workroom door closed":xg(r,s,o,t)}return i<705||i>2495||e<-1875||i<1395&&e<-1295||i>977&&e>-775?"Wall":Math.hypot(i-gn.x,e-gn.z)<gn.radius+26?"Tree bench":i<1230&&e<-1210?"Lounge":i>1560&&i<2330&&e>-860?"Window seat":""}function xg(i,e,t,n){let r=n?.position(i.id)??0;return n?.visit?.home!==i.id&&Math.hypot(e-mi(r),t-gi(r))<52?"Staff":Math.hypot(e-607,t-218)<58?"Planter":i.id==="simulation"&&(e>282&&e<550&&Math.abs(t)<60||e>405&&e<550&&Math.abs(t)<130)?"Scanner":e>493&&Math.abs(t)<150?"Workstation":t<-202&&e>110&&e<346?"Bookcase":""}var mi=i=>372+90*i,gi=i=>-132-48*i,Dr={office:"simulation",simulation:"planning",planning:"dosimetry",dosimetry:"office"};function vg(i,e){let t=Ne[i],n=Ne[Dr[i]],r=Ut(t,-130,-70),s=Ut(n,-130,65);return[Ut(t,mi(e),gi(e)),Ut(t,222,-140),Ut(t,148,-80),Ut(t,0,-70),r,{x:t.dx===1?2250:r.x,z:-1615},{x:n.dx===1?2250:s.x,z:-1615},s,Ut(n,0,65),Ut(n,180,100),Ut(n,376,95)]}var Ia=class{closed=new Set;dim=new Set;drawers=new Set;cabinets=new Set;visit=null;queue=[];toggleDoor(e,t){if(this.closed.delete(e))return!0;for(let n of[t,this.visit]){if(!n)continue;let{u:r,v:s}=ii(Ne[e],n.x,n.z);if(Math.abs(r)<42&&Math.abs(s)<140)return!1}return this.closed.add(e),!0}send(e){if(!Dr[e])return;if(this.visit){this.queue.includes(e)||this.queue.push(e),this.visit.arrived&&this.recall();return}this.trip=null;let t=vg(e,this.position(e));this.visit={home:e,path:t,...t[0],index:1,heading:0,travel:0}}recall(){let e=this.visit;!e||e.returning||(e.returning=!0,e.arrived=!1,e.index=Math.min(e.index-1,e.path.length-2),e.last=null)}advanceVisit(e,t){let n=this.visit;if(!n||n.arrived)return!1;let r=n.last==null?0:Math.max(0,Math.min(100,t-n.last));n.last=t;let s=n.path[n.index],o=s.x-n.x,a=s.z-n.z,c=Math.hypot(o,a),l=Math.min(c,r*.115),u=n.x+o*(l/(c||1)),d=n.z+a*(l/(c||1));n.blocked="",Math.hypot(u-e.x,d-e.z)<55&&(n.blocked="Waiting for you to step aside");for(let h of this.closed){let f=ii(Ne[h],u,d);Math.abs(f.u)<40&&Math.abs(f.v)<120&&(n.blocked="Waiting at "+Ne[h].name)}if(n.blocked)return!1;if(c&&(n.heading=Math.atan2(o,a)),n.x=u,n.z=d,n.travel+=l,l<c)return!0;if(n.index+=n.returning?-1:1,n.index<0)return this.visit=null,this.queue.length&&this.send(this.queue.shift()),!!this.visit;if(n.index===n.path.length){n.arrived=!0;let h=Ne[Dr[n.home]];n.heading=Math.atan2(-h.dx+.6*h.dz,-h.dz-.6*h.dx),this.queue.length&&this.recall()}return!n.arrived}positions=new Float32Array(Bt.length);trip=null;reset(){this.closed.clear(),this.dim.clear(),this.drawers.clear(),this.cabinets.clear(),this.visit=null,this.queue.length=0,this.positions.fill(0),this.trip=null}position(e){return this.positions[Ne[e].index]}start(e){if(!Ne[e]||this.visit?.home===e)return;let t=this.position(e);this.trip={room:e,from:t,to:t<.5?1:0,phase:0}}advance(e,t,n){let r=this.trip;if(!r||r.room!==e)return!1;let s=r.last==null?0:Math.min(100,Math.max(0,n-r.last));r.last=n;let o=Math.min(1,r.phase+s/1850),a=Math.min(1,Math.max(0,(o-.2)/.6)),c=Math.fround(r.from+(r.to-r.from)*a),l=Ne[e],{u,v:d}=ii(l,t.x,t.z),h=u-mi(c),f=d-gi(c);return h*h+f*f<3025?!1:(this.positions[l.index]=c,r.phase=o,o===1&&(this.trip=null),!!this.trip)}};var ro=[["office","08:00","Investigate a laser discrepancy","Hand off the two measurements on the Work board."],["simulation","09:30","Inspect the sphere","Find its widest section and save an observation."],["planning","11:00","Compare apertures","Change field B and log the shared area. Restore the water field before leaving."],["dosimetry","13:00","Check chamber response","Finish the water assignment with two charges and a reference pair."],["meter","14:30","Investigate a meter offset","Use the instrument bench in Dosimetry. Read the dark input and three bias settings."],["profile","15:30","Measure the field edges","Collect a 10 cm square profile at 5 cm depth. Review the field survey."]],Lc=i=>({profile:"console",meter:"dosimetry"})[i]??i,ps={control:["Mira","Radiation therapist","I saw a 5 mm gap between the ball and the room lasers.","What did you move?","I left the room lasers alone. Check the ball against the mechanical reference before changing anything.","Where do I record it?","Start the investigation in Physics. Record each reading at this console with the beam off."],office:["Jo","Supervising physicist","We have two possible explanations for the same gap. I need a before and after measurement.","What is fixed?","Use mechanical isocenter as the independent reference. BB to iso moves the ball with the couch.","What goes in the handoff?","Compare the signed XYZ residuals. Describe what changed when you recentered the ball."],simulation:["Lea","Simulation technologist","A sphere can look too small if you section it off center.","How do I find the middle?","Slide the section along Y without moving the phantom. Look for the largest circle, then check the slices on either side.","What moves the marker?","Phantom X and Z move the table across the crosshair. Phantom Y moves the sphere along the bore."],planning:["Eli","Dosimetrist","Try shaping one opening and watch where the two light fields overlap.","What is the gold outline?","It is the section through the geometric insert. Both counts only the area inside both apertures on this slice.","Why change slices?","An aperture can illuminate the middle and miss another section. Compare the same fields at different Y positions."],dosimetry:["Sam","Lab physicist","I need two different measurements from the water setup.","How do I compare charge?","Divide each charge by its MU first. Compare the result at 5 cm with the result at 2 cm.","How do I measure the edges?","Use Field survey at the console. Measure the center, then sample both sides near half the central signal. Review the interpolated positions."]};function Zf(i,e){let t=Ne[i];if(!ps[i]||e.visit?.home===i)return null;let n=t?e.position(i):0,{x:r,z:s}=t?Ut(t,mi(n),gi(n)):{x:1104,z:139};return{name:ps[i][0],point:new M(r,-15,s)}}var La=class{records=new Map;note="";get nextRound(){return ro.find(([e])=>!this.records.has(e))}get time(){return this.nextRound?.[1]??"17:00"}get minutes(){let[e,t]=this.time.split(":").map(Number);return e*60+t}save(e,t){let n=!this.records.has(e);this.records.set(e,t),n&&Dr[e]&&this.onHandoff?.(e)}reset(){this.records.clear(),this.note=""}report(){return["MPVL \xB7 Synthetic equipment observations",...ro.map(([e,t,n])=>t+"  "+n+`
`+(this.records.get(e)??"\u2014")),`Shift notes
`+this.note].join(`

`)}},lt=i=>document.getElementById(i);function Jf(i,e,t,n,r,s){function o(c=!1){let l=i.nextRound?.[0],u=ro.filter(([f])=>i.records.has(f)).length,d=f=>f==="profile"?"Control":Ne[Lc(f)].name,h=r.visit;e(c?"Today\u2019s rounds":"Physics shift",`
      <section class="study" id="shiftSheet">
        <small>Equipment rounds \xB7 Lounge clock ${i.time}</small>
        ${c?`<p role="status">${u} of ${ro.length} saved \xB7 ${l?"Next up \xB7 "+d(l):"Ready for handoff"}</p>
        ${l&&!i.onHandoff?`<button class="action" id="beginRounds">${u?"Resume":"Start"} shift</button>
          <p>Stay at the board and enable staff visits. Walk to your first task or choose Visit below.</p>`:""}`:"<p>The clock shows the earliest unsaved round or 17:00 at handoff. Work in any order. Visit a room on foot or open the activity here. At a closed vault door, open it and choose Visit again. Assisted travel opens workroom doors.</p>"}
        <label><input type="checkbox" id="autoVisits" ${i.onHandoff?"checked":""}> Send staff to the next workroom after a first saved room observation</label>
        ${h?`<p>${ps[h.home][0]} \xB7 ${h.blocked||(h.returning?"Returning to "+Ne[h.home].name:(h.arrived?"Visiting ":"Walking to ")+Ne[Dr[h.home]].name)}</p>
          ${h.returning?"":'<button class="border" id="recallStaff">Return to home room</button>'}`:""}
        ${ro.map(([f,p,m,g])=>`<article>
          <time>${p}</time><div><small>${d(f)} \xB7 ${i.records.has(f)?"Saved":f===l?"Next up":"Pending"}</small><br><b>${m}</b>
          <p>${g}</p><output data-entry="${f}"></output>
          <div class="row"><button class="border" data-visit="${f}">Visit ${f==="profile"?"03":Ne[Lc(f)].number}</button>
          <button class="border" data-open="${f}">${f==="profile"?"Profile guide":"Open activity"}</button></div></div>
        </article>`).join("")}
        <label>Shift notes \xB7 This session<textarea id="shiftNotes" rows="3" maxlength="2000" placeholder="Equipment observations only"></textarea></label>
        <button class="action" id="saveShift">Download handoff \xB7 TXT</button>
        <p class="muted">The latest saved observation for each activity stays here until you reset or reload the lab. Times are illustrative.</p>
      </section>`),lt("beginRounds")&&(lt("beginRounds").onclick=()=>{i.onHandoff=f=>r.send(f),o(!0)}),lt("autoVisits").onchange=f=>{i.onHandoff=f.target.checked?p=>r.send(p):null,i.onHandoff||(r.queue.length=0),c&&o(!0)},lt("recallStaff")&&(lt("recallStaff").onclick=()=>{r.recall(),lt("dialog").close()}),lt("shiftNotes").value=i.note,lt("shiftNotes").oninput=f=>{i.note=f.target.value};for(let f of lt("shiftSheet").querySelectorAll("output"))f.textContent=i.records.get(f.dataset.entry)??"";for(let f of lt("shiftSheet").querySelectorAll("[data-visit]"))f.onclick=()=>{lt("dialog").close(),n(Lc(f.dataset.visit))};for(let f of lt("shiftSheet").querySelectorAll("[data-open]"))f.onclick=f.dataset.open==="profile"?s:t[f.dataset.open];lt("saveShift").onclick=()=>{let f=document.createElement("a");f.href=URL.createObjectURL(new Blob([i.report()],{type:"text/plain;charset=utf-8"})),f.download="mpvl-shift.txt",f.click(),setTimeout(()=>URL.revokeObjectURL(f.href),1e3)}}function a(c){let[l,u,d,h,f,p,m]=ps[c],g=c==="control"?"office":c;e(l+" \xB7 "+u,`<section class="study staffChat">
      <small>Department \xB7 Staff conversation</small>
      <p>${d}</p>
      <output id="staffResult"></output>
      <details><summary>${h}</summary><p>${f}</p></details>
      <details><summary>${p}</summary><p>${m}</p></details>
      ${Ne[c]&&!r.visit?'<button class="border" id="sendStaff">Walk to '+Ne[Dr[c]].name+"</button>":""}
      ${Ne[c]&&r.visit?.home!==c?'<button class="border" id="staffMove">'+(r.position(c)<.5?"Walk over to the equipment":"Step back from the equipment")+"</button>":""}
      ${c==="dosimetry"?'<button class="border" id="staffMeter">Investigate a meter offset</button>':""}
      <div class="row"><button class="action" id="staffTask">${Ne[g].action}</button>
      <button class="border" id="staffShift">Shift log</button></div>
    </section>`),lt("staffResult").textContent=i.records.has(g)?"Your last entry \xB7 "+i.records.get(g):"",lt("sendStaff")&&(lt("sendStaff").onclick=()=>{r.send(c),lt("dialog").close()}),lt("staffMove")&&(lt("staffMove").onclick=()=>{r.start(c),lt("dialog").close()}),lt("staffMeter")&&(lt("staffMeter").onclick=t.meter),lt("staffTask").onclick=t[g],lt("staffShift").onclick=()=>o()}return{open:()=>o(),board:()=>o(!0),talk:a}}function Dc(){return`<div class="fieldSurvey">
    <label class="line">Square at iso (cm)<select data-survey="width">
      <option value="" disabled>Custom</option>
      ${ds.map(i=>'<option value="'+i+'">'+i+" \xD7 "+i+"</option>").join("")}
    </select></label>
    <label class="line">Chamber X (cm)<input type="number" min="-12" max="12" step="0.1" data-survey="position" required></label>
    <p>Use 5 cm depth. Changing X moves the couch. Record each field at X = 0. Restore X = 0 and 10 \xD7 10 for depth scans.</p>
  </div>`}function Kf(i,e){return`<section><details id="surveyPanel"><summary>Profiles &amp; output factors</summary>
    ${Dc()}<p role="status" id="surveyHint"></p>
    ${e(i("surveySave","Record point"),i("surveyReview","Review"))}
  </details></section>`}function Da(i,e,t,n){let r=i.querySelector("[data-survey=width]"),s=i.querySelector("[data-survey=position]"),o=Ge(e);r.value=Rc(e)??"",s.value=o?o.center.x.toFixed(1):"",r.disabled=t||!o,s.disabled=t||!o||!!e.rot;let a=i.querySelector("[data-act=surveySave]");if(!a)return;let c=hs(e,o);i.querySelector("#surveyHint").textContent=c.error||"Synthetic signal \xB7 "+c.reading.toFixed(2)+" a.u.",a.disabled=t||!!c.error;let l=i.querySelector("[data-act=surveyReview]");l.disabled=!n,l.textContent="Review "+n}function Qf(i,e,t){let n=Pc(i),r=c=>30+(c+12)*10,s=c=>122-c*.4,o=["#ffca73","#5ae8d0","#9ac3ff","#edacff"],a=ds.map((c,l)=>{let u=n.filter(f=>f.width===c).sort((f,p)=>f.x-p.x);if(!u.length)return"";let d=Ra(u,c),h=d?.span==null?"":[d.left.mid,d.right.mid].map(f=>{let p=s(u.findLast(m=>m.x===0).reading/2);return'<path d="M'+r(f)+" "+p+'V122" stroke="currentColor" stroke-dasharray="2 2"/><circle cx="'+r(f)+'" cy="'+p+'" r="4" fill="none" stroke="currentColor"/>'}).join("");return`<g fill="${o[l]}" color="${o[l]}">${h}<text x="${30+64*l}" y="14">${c} cm</text>
      <polyline fill="none" stroke="${o[l]}" points="${u.map(f=>r(f.x)+","+s(f.reading)).join(" ")}"/>
      ${u.map(f=>'<circle cx="'+r(f.x)+'" cy="'+s(f.reading)+'" r="2.5"/>').join("")}</g>`}).join("");return`<p>5 cm depth \xB7 100 cm SSD. Each line joins recorded signals in a.u. for one square field. Output factor uses only central readings divided by the 10 \xD7 10 cm center.</p>
    <svg class="plot" viewBox="0 0 302 161" role="img" aria-label="Synthetic signal by chamber X and field size">
      ${[0,125,250].map(c=>'<path stroke="#384963" d="M30 '+s(c)+'h240"/><text x="26" text-anchor="end" y="'+(s(c)+3)+'">'+c+"</text>").join("")}
      ${[-12,-6,0,6,12].map(c=>'<text text-anchor="middle" x="'+r(c)+'" y="137">'+c+"</text>").join("")}
      <text text-anchor="middle" x="150" y="156">Chamber X (cm)</text>${a}
    </svg>
    ${yg(n)}
    ${t(e("surveyExport","Download CSV"),e("surveyClear","Clear survey"))}
    <table id="samples"><thead><tr><th>Side (cm)</th><th>X (cm)</th><th>a.u.</th><th>Factor</th></tr></thead><tbody>
    ${n.map(c=>"<tr><td>"+c.width+"</td><td>"+c.x.toFixed(1)+"</td><td>"+c.reading.toFixed(2)+"</td><td>"+(c.factor?.toFixed(4)??"\u2014")+"</td></tr>").join("")}
    </tbody></table>`}function yg(i){let e=n=>n==null?"\u2014":n.toFixed(2);return`<section class="gauge"><strong>Profile gauge \xB7 cm</strong>
    <table><thead><tr><th>Square</th><th>50% L / R</th><th>Width</th><th>80\u201320% L / R</th></tr></thead>
    <tbody>${ds.filter(n=>i.some(r=>r.width===n)).map(n=>{let r=Ra(i,n);return"<tr><td>"+n+"</td><td>"+e(r?.left.mid)+" / "+e(r?.right.mid)+"</td><td>"+e(r?.span)+"</td><td>"+e(r?.left.penumbra)+" / "+e(r?.right.penumbra)+"</td></tr>"}).join("")}</tbody></table>
    <p>Measure X = 0 first. Bracket 80%, 50% and 20% of the center signal on each side. Rings mark the paired 50% crossings on the plot. The gauge uses linear interpolation over gaps up to 0.5 cm and the latest reading at each X. A dash means more samples are needed.</p>
    <p>Try 10 \xD7 10 at X = 0 and \xB14.9, \xB15.2, \xB15.6 cm.</p>
    ${Pa(i)?'<button id="logProfile" class="border">Save 10 cm profile to shift</button>':""}
  </section>`}var ms=35,so={x:-3,y:2};function oo(i){let e=i.objects.water?.detector;return e?new M(e.x,ms,-e.y).applyMatrix4(Qt(i,"water")):null}function Fc(i){let e=oo(i);if(!e||(e.applyMatrix4(zt(i).invert()),e.y>=Ke))return null;let t=Ke/(Ke-e.y),n=e.x*t,r=-e.z*t,s=Math.round(n*1e9)/1e9,o=Math.round(r*1e9)/1e9,a=Ft.findIndex(([u,d])=>o>=u&&o<d);if(a<0||i.y1>=i.y2||o<i.y1||o>i.y2)return{u:n,v:r,open:!1};let c=Math.max(i.x1,i.leaves[a][0]),l=Math.min(i.x2,i.leaves[a][1]);return{u:n,v:r,open:c<l&&s>=c&&s<=l}}function gs(i){let e=i.objects.water?.detector;if(!e)return{error:"Mount the detector on the left rim."};let t=Fc(i),n=i.refDrift,r=1+n/100,s=rn(i,Ge(i)),o=s.error?null:s.reading*r,a={projection:t,raw:o,depth:s.depth};if(!e.connected)return{...a,error:"Connect the reference cable."};if(i.g%360!==0)return{...a,error:"Set the gantry to 0\xB0 for the reference exercise."};if(!t?.open)return{...a,error:"Move the violet point inside the open field."};let c=100*r;return s.error?{...a,reference:c,error:s.error}:{...a,x:e.x,y:e.y,drift:n,reference:c,corrected:o*100/c}}function ed(i){return["pair,depth_cm,detector_x_cm,detector_y_cm,projected_u_cm,projected_v_cm,output_change_percent,synthetic_moving_au,synthetic_reference_au,synthetic_corrected_au",...i.map(({depth:e,x:t,y:n,projection:r,drift:s,raw:o,reference:a,corrected:c},l)=>[l+1,e,t,n,r.u.toFixed(5),r.v.toFixed(5),s,o.toFixed(5),a.toFixed(5),c.toFixed(5)].join(","))].join(`\r
`)+`\r
`}var St={water:{label:"Water tank",code:"02",y:43,z:-181},chamber:{label:"Farmer chamber",code:"03",y:43,z:-90},cable:{label:"Chamber cable",code:"04",y:43,z:1},detector:{label:"Reference detector",code:"05",y:-18,z:-181},bb:{label:"BB phantom",code:"01",y:-18,z:-90},ruler:{label:"Ruler",code:"06",y:-18,z:1},thermometer:{label:"Thermometer",code:"07",y:-64,z:-181},slabs:{label:"Solid water",code:"08",y:-64,z:-90},barometer:{label:"Barometer",code:"09",y:-64,z:1}},ao=["water","chamber","cable"],Fr=["water","slabs","bb"];function Hn(i,e){return(e==="detector"?i.objects.water?.detector:e==="cable"?i.objects.chamber?.connected:i.objects[e])?"couch":i.carried[e]?"carried":"shelf"}function Uc(i,e){let t=i.objects.water;e!==je(i)&&delete t.temperature,t.fill=e}function Fa(i,e){e&&delete i.carried.cable,i.objects.chamber.connected=e}function Ua(i,e){let t=i.objects.water;e?(delete i.carried.detector,t.detector={...so,connected:!1}):delete t.detector,i.refDrift=0}function Bc(i,e){if(delete i.carried[e],i.active=e,i.objects[e])return;if(Fr.includes(e)){ft(i)&&i.objects.chamber&&(delete i.objects.chamber.mounted,delete i.objects.chamber.connected);for(let n of Fr)delete i.objects[n];i.z=-zn(i,e);for(let n of Object.values(i.objects))n.h=zn(i,e)}let t=Fr.find(n=>i.objects[n]);i.objects[e]={x:0,y:0,h:t&&t!==e?i.objects[t].h+zn(i,t):0,r:0}}function lo(i,e){if(e==="water"&&i.objects.chamber&&(delete i.objects.chamber.mounted,delete i.objects.chamber.connected),delete i.objects[e],Fr.includes(e))for(let t of Object.values(i.objects))t.h=0;i.active===e&&(i.active=Object.keys(i.objects)[0]??null)}function co(i,e){let t=Hn(i,e);return t==="shelf"?"take":t==="carried"?"return":null}function uo(i,e){let t=Hn(i,e),{water:n,chamber:r,ruler:s}=i.objects,o=ft(i);if(t==="shelf")return[];if(t==="carried")return Fr.includes(e)?n||r||s?[]:["place"]:e==="chamber"?o?["mount"]:[]:e==="detector"?o?["attach"]:[]:e==="cable"?r?.mounted?["connect"]:[]:e==="thermometer"?o&&je(i)?["read"]:[]:e==="barometer"?o?["read"]:[]:e==="ruler"?["place"]:[];if(e==="cable")return["disconnect"];if(e==="detector")return n.detector.connected?["unplug"]:["plug","detach"];if(e==="chamber")return r.connected?[]:o&&!r.mounted?["mount","collect"]:["collect"];if(e==="water"){if(!o)return["prepare"];let a=[];return je(i)<it&&a.push("fill"),je(i)?a.push("drain"):!r&&!s&&!n.detector&&a.push("collect"),je(i)&&!ot(i)&&a.push("align"),a}return Fr.includes(e)&&(r||s)?[]:["collect"]}function ka(i,e,t){if(!Object.hasOwn(St,e))return!1;if(t==="take"||t==="return")return t!==co(i,e)?!1:(t==="take"?i.carried[e]=!0:delete i.carried[e],!0);if(!uo(i,e).includes(t))return!1;let n=i.objects.water;switch(t){case"prepare":Object.assign(n,{fill:0,riseX:0,riseY:0}),i.refDrift=0,i.active="water";break;case"place":e==="water"?Ta(i):(Bc(i,e),Fr.includes(e)&&Cn(i,e));break;case"collect":lo(i,e),i.carried[e]=!0;break;case"mount":Ea(i),i.active="water";break;case"connect":Fa(i,!0);break;case"disconnect":Fa(i,!1),i.carried.cable=!0;break;case"attach":Ua(i,!0);break;case"detach":Ua(i,!1),i.carried.detector=!0;break;case"plug":case"unplug":n.detector.connected=t==="plug";break;case"fill":case"drain":Uc(i,t==="fill"?it:0);break;case"align":Cn(i,"water");break;case"read":{let r=e==="thermometer"?"temperature":"pressure";n[r]=n.ambient?.[r]??Rt[r].start;break}default:return!1}return!0}function kc(i){return ft(i)?rn(i,Ge(i)).error||"":"Prepare the empty tank at the couch."}function Na(i){let e=ao.filter(r=>Hn(i,r)==="shelf");if(e.length)return["Storage","Collect "+e.map(r=>St[r].label.toLowerCase()).join(", ")+" from the rack.","shelf"];if(!i.objects.water&&(i.objects.ruler||i.objects.chamber))return["Setup","Collect loose items before placing the tank.","pendant"];let t=kc(i),n=i.objects.chamber;return t&&n?.mounted&&n.connected&&je(i)===it&&!ot(i)&&Ge(i).offset>1e-7?["Setup","Use Align to move the couch and center the chamber on the beam axis.","pendant"]:t?["Setup",t,"pendant"]:null}var Rt={temperature:{start:21.4,min:10,max:35},pressure:{start:99.8,min:50,max:110}};function td(i,e,t){if(!ft(i)||!Object.hasOwn(Rt,e))return!1;let n=i.objects.water,{start:r,min:s,max:o}=Rt[e];return!Number.isFinite(t)||t<s||t>o||!Number.isInteger(t*10)||(n.ambient?.[e]??r)===t?!1:(n.ambient??={},n.ambient[e]=t,delete n[e],!0)}var Ba=class{past=[];future=[];clear(){this.past.length=this.future.length=0}save(e){this.past.push(structuredClone(e)),this.past.length>32&&this.past.shift(),this.future.length=0}move(e,t){let[n,r]=t?[this.future,this.past]:[this.past,this.future];if(n.length)return r.push(structuredClone(e)),n.pop()}};var Oa={vault:"LINAC vault",maze:"Vault maze",hall:"Staff corridor",atrium:"Staff atrium",storage:"Equipment storage",control:"Control room"},sn=260,wt=-330,Ni=405,Pt=sn+405,or=1005,Nc=wt+65,xs=sn+1243,Ze={rounds:new M(1190,44,-780),atrium:new M(1945,61,-1325),door:new M(Pt,10,wt+212.5),shelf:new M(xs,-10,wt-90),console:new M(sn+915,1,wt+385)},nd={rounds:[1190,-960],atrium:[1350,-971],maze:[535,212.5],door:[553,Ze.door.z],hall:[sn+510,wt+122],shelf:[xs-91,Ze.shelf.z],console:[sn+1025,wt+250]};for(let i of Bt){let{id:e,name:t}=i;Oa[e]=t;let n=Ut(i,440,-25),r=Ut(i,206,-25);Ze[e]=new M(n.x,15,n.z),nd[e]=[r.x,r.z]}function Ur(i,e){return i<Ni?"vault":i<Pt?"maze":e<-745?ri(i,e)?.id??"atrium":i<or?"hall":e<Nc?"storage":"control"}function Oc(i,e){return Math.abs(i-Pt)<=39&&Math.abs(e-Ze.door.z)<=62}function id({x:i,z:e}){if(i>Ni&&i<Pt)return!0;let t=i<=Ni,n=t?Ze.door.z:212.5,r=t?212.5:Ze.door.z,s=Math.abs(i-(t?Ni:Pt))/(Pt-Ni),o=r+s*(r-n);return Math.abs(e-o)<=85*(1+2*s)}function rd(i,e,t,n){return i<=Ni+30?Math.abs(e-212.5)<=62?"":"Maze wall":i<Pt-39?e<-193||e>281?"Maze wall":"":i<=Pt+39?Oc(i,e)?t?"":"Vault door closed":"Wall":e<-745?jf(i,e,n):e<-714&&i>or-28?"Wall":Math.hypot(i-sn-844,e-wt-469)<52?"Staff":i>sn+1270||e>wt+603?"Wall":e>wt+544&&i>or?"Worktop":Math.hypot(i-sn-476,e-wt-570)<56||Math.hypot(i-sn-1243,e-wt-558)<56||Math.hypot(i-sn-1248,e-wt+355)<56?"Planter":i>=or-26&&i<=or+26&&Math.abs(e-Ze.shelf.z)>74&&Math.abs(e-Ze.door.z)>74||i>or&&Math.abs(e-Nc)<26?"Wall":i>=or&&e<Nc&&(i>xs-56&&Math.abs(e-Ze.shelf.z)<160||i<sn+1030&&e<wt-323)?"Storage rack":i>=sn+816&&i<=sn+983&&e>wt+251&&e<wt+519?"Control desk":""}function vs(i,e,t){return i==="door"?i:!t&&(i==="pendant"||i==="maze")!==e<Pt?"door":i}function za(i,e,t){let[n,r]=i==="door"&&t>=Pt?[Pt+117,Ze.door.z]:nd[i],s=i==="hall"?new M(or,18,wt+41):i==="maze"?Ze.door:Ze[i];return{x:n,z:r,yaw:Math.atan2(s.x-n,r-s.z),pitch:Math.atan2(s.y-e,Math.hypot(s.x-n,s.z-r))}}function sd(i,e,t,n){return i==="shelf"?t?["Returned","BB back in storage. Review your measurements in the QA log.","shelf"]:["1 of 5","Collect the ball-bearing (BB) phantom from bay BB 01.","shelf"]:i==="carried"?e?["5 of 5","Return the BB phantom to its marked shelf.","shelf"]:["2 of 5","Carrying BB. Use the couch pendant to place it at isocenter.","pendant"]:e?["4 of 5","Collect the BB at the pendant or repeat the measurement.","pendant"]:n?["3 of 5","Record the laser offset at the control console.","console"]:["3 of 5","Turn on the room lasers at the pendant.","pendant"]}var an=i=>Hn(i,"bb");function Va(i,e){return e==="place"&&an(i)==="carried"&&(i.objects={}),e==="collect"&&an(i)==="couch"?(lo(i,"bb"),i.carried.bb=!0,!0):ka(i,"bb",e)}function od(i){if(!i.laser||!i.objects.bb)return null;let{residual:e,distance:t,ball:n}=Vn(i);return{title:"Room laser check",setup:"BB XYZ (mm) "+n.map(r=>r.toFixed(1)).join(" / "),metrics:{"\u0394X (mm)":e[0],"\u0394Y (mm)":e[1],"\u0394Z (mm)":e[2],"Distance (mm)":t}}}var ad={A:{gain:1,reverse:.99,low:.975},B:{gain:.4,reverse:1.015,low:.94}},ys=[["dark","Input off"],["positive","+200 V"],["negative","\u2212200 V"],["low","+100 V"]];function bg(i,e){return(i+273.15)/293.15*(101.325/e)}var Ha=class{readings={};constructor(e,t,n,r,s){if(!(e?.charge>0&&Number.isFinite(e.charge)&&Number.isInteger(e.mu)&&e.mu>0&&Number.isFinite(e.depth)&&Object.hasOwn(ad,t)&&n>=Rt.temperature.min&&n<=Rt.temperature.max&&r>=Rt.pressure.min&&r<=Rt.pressure.max&&Number.isFinite(n)&&Number.isFinite(r)&&typeof s=="boolean"))throw new RangeError("Invalid bench setup");this.source={...e},this.model=t,this.temperature=n,this.pressure=r,this.k=bg(n,r),this.zero=s?.03:0}record(e){let{gain:t,reverse:n,low:r}=ad[this.model],s={dark:0,positive:1,negative:-n,low:r};if(!Object.hasOwn(s,e))throw new RangeError("Unknown input");return this.readings[e]=this.zero+this.source.charge*t*s[e]/this.k}net(e){let t=this.readings[e],n=this.readings.dark;return t==null||n==null?null:(t-n)*this.k}get result(){let e=this.net("positive"),t=this.net("negative"),n=this.net("low");return e==null||t==null||n==null?null:{response:e/this.source.mu,reverse:100*(Math.abs(t)/e-1),loss:100*(1-n/e)}}csv(){let{depth:e,mu:t,charge:n}=this.source,r=["source_depth_cm,source_mu,source_nC,chamber,temperature_C,pressure_kPa,kTP,input,bias_V,raw_nC,dark_subtracted_air_corrected_nC"];for(let[s]of ys)this.readings[s]!=null&&r.push([e,t,n,this.model,this.temperature,this.pressure,this.k,s,{dark:"",positive:200,negative:-200,low:100}[s],this.readings[s],this.net(s)??""].join(","));return r.join(`\r
`)+`\r
`}};var ct=i=>document.getElementById(i),Oi=(i,e=4)=>i==null?"\u2014":i.toFixed(e),zc=i=>i.depth+" cm \xB7 "+i.mu+" MU \xB7 "+Oi(i.charge,3)+" nC";function ld(i){return"Chamber "+i.model+" \xB7 "+i.temperature+" \xB0C \xB7 "+i.pressure+" kPa \xB7 kTP "+Oi(i.k,5)}function cd(i){let{response:e,reverse:t,loss:n}=i.result;return"Positive response "+Oi(e,5)+" nC/MU \xB7 Reversed magnitude change "+Oi(t,2)+"% \xB7 Lower bias loss "+Oi(n,2)+"%"}function ud({modal:i,water:e,shift:t,state:n,review:r}){let s=null;function o(){let a=e.logs.exposures,c=n().objects.water,l=c?.temperature!=null&&c.pressure!=null,u=t.records.get("meter"),d=(f,p)=>`<label>${p}
      <input type="number" required id="bench-${f}" min="${Rt[f].min}" max="${Rt[f].max}"
        step="any" value="${l?c[f]:Rt[f].start}"></label>`;if(i("Dosimetry \xB7 Instrument bench",`
      <section class="study" id="meterBench">
        <small>Sam \xB7 Replay a saved charge</small>
        <p>Investigate the meter zero, polarity and bias. This offline comparison uses a copy of one reading. It never starts a beam or changes the water log.</p>
        ${a.length?`<details id="benchSetup" ${s?"":"open"}>
          <summary>${s?"Set up another run":"Choose a water reading"}</summary>
          <form id="loadMeter">
            <label>Source<select id="benchSource">${a.map((f,p)=>`<option value="${p}">#${p+1} \xB7 ${zc(f)}</option>`).reverse().join("")}</select></label>
            <label>Vented chamber<select id="benchModel"><option>A</option><option>B</option></select></label>
            <label>Electronics<select id="benchFault"><option value="offset">Offset example</option><option value="clean">Clean input</option></select></label>
            <p class="muted">Replay conditions \xB7 ${l?"Copied from the current tank instruments":"Editable example values"}</p>
            <div class="row">${d("temperature","\xB0C")}${d("pressure","kPa")}</div>
            <button type="submit" class="action" id="loadBench">${s?"Replace bench readings":"Load bench"}</button>
          </form></details>`:"<p>For a new run, save an Electrometer reading at the Department console or choose Expose &amp; log in Laboratory \u2192 Water scan.</p>"}
        ${s?`<div class="observations">
          <strong>${zc(s.source)}</strong><p>${ld(s)}</p>
          <output id="meterScreen" aria-live="polite">Select an input and read</output>
          <div class="row"><select id="benchInput" aria-label="Bench input">${ys.map(([f,p])=>`<option value="${f}">${p}</option>`).join("")}</select>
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
      </section>`),ct("backWater").onclick=r,u&&(ct("previousMeter").textContent=u),s&&a.length){ct("benchModel").value=s.model,ct("benchFault").value=s.zero?"offset":"clean";let f=a.findLastIndex(p=>p.depth===s.source.depth&&p.mu===s.source.mu&&p.charge===s.source.charge);f>=0&&(ct("benchSource").value=f)}if(a.length&&(ct("loadMeter").onsubmit=f=>{f.preventDefault(),s=new Ha(a[+ct("benchSource").value],ct("benchModel").value,ct("bench-temperature").valueAsNumber,ct("bench-pressure").valueAsNumber,ct("benchFault").value==="offset"),o(),ct("benchInput").focus()}),!s)return;function h(){ct("benchRows").innerHTML=ys.map(([p,m])=>`<tr><td>${m}</td>
        <td>${Oi(s.readings[p])}</td><td>${Oi(s.net(p))}</td></tr>`).join("");let f=ys.filter(([p])=>s.readings[p]==null);ct("benchResult").textContent=s.result?cd(s):"Still needed \xB7 "+f.map(([,p])=>p).join(" \xB7 "),ct("logBench").disabled=!s.result,ct("benchCSV").disabled=f.length===ys.length,f.length&&(ct("benchInput").value=f[0][0])}ct("benchRead").onclick=()=>{let f=ct("benchInput");ct("meterScreen").textContent=f.selectedOptions[0].text+" \xB7 "+Oi(s.record(f.value))+" nC",h()},ct("benchCSV").onclick=()=>e.exportBench(s.csv()),ct("logBench").onclick=()=>{t.save("meter",[zc(s.source),ld(s),"Input off "+Oi(s.readings.dark)+" nC",cd(s)].join(`
`)),u&&(ct("previousMeter").textContent=t.records.get("meter")),ct("logBench").textContent="Saved to shift"},h()}return{open:o,reset(){s=null}}}var xn=(i,e,t,n,r,s,o=.1)=>({label:i,unit:e,min:t,max:n,start:r,fault:s,step:o}),fo=(i,e,t=e[0])=>({label:i,options:e,start:t}),ar=(i,e)=>xn(i,"mm",-5,5,0,e),Vc=xn("Square field","cm",5,20,10),_g=xn("Gantry","\xB0",0,360,0),fd=[0,30,60,90,120,150],dd=[-80,-40,0,40,80],si={odi:{title:"ODI accuracy",task:"Move the solid water surface. Compare its geometric distance with the optical distance indicator.",inputs:{ssd:xn("Surface distance","cm",90,110,100),bias:ar("ODI bias",3)}},jaws:{title:"Jaw positions & field size",task:"Select a jaw. Compare its edge and the opening at isocenter with the requested square.",inputs:{size:Vc,edge:fo("Test jaw",["X1","X2","Y1","Y2"],"X2"),bias:ar("Jaw shift",3)}},angles:{title:"Gantry & collimator angles",task:"Rotate one axis. Compare the dial with the orientation of the source or aperture. Try crossing 0\xB0.",inputs:{axis:fo("Axis",["Gantry","Collimator"]),dial:xn("Dial","\xB0",0,360,90),bias:xn("Rotation error","\xB0",-5,5,0,2)}},couch:{title:"Couch travel",task:"Track the ball from isocenter. Reverse the travel and compare the signed displacement error.",inputs:{axis:fo("Room axis",["X","Y","Z"]),travel:xn("Command","cm",-10,10,5),gain:xn("Travel scale error","%",-10,10,0,4)}},coincidence:{title:"Light & radiation fields",task:"Compare the geometric light field with a synthetic radiation outline on the isocenter plane.",inputs:{size:Vc,dx:ar("Radiation X shift",3),dy:ar("Radiation Y shift",-2)}},star:{title:"Star shot \xB7 collimator",task:"Inspect six collimator slit axes. Shift the 60\xB0 slit and compare its miss with the fitted center.",inputs:{view:fo("Slit angle (\xB0)",fd,60),bias:ar("60\xB0 slit shift",3)}},fence:{title:"MLC picket fence",task:"Inspect five slit exposures. Shift one bank A tip across all five and compare the gap with 4 mm.",inputs:{pair:xn("Leaf pair","",1,60,31,void 0,1),picket:fo("Picket X (mm)",dd,0),bias:xn("Bank A shift","mm",-3,3,0,2)}},wl:{title:"Winston\u2013Lutz",task:"Project the ball into a 2 \xD7 2 cm field. Rotate the gantry and compare the current miss with four cardinal views.",inputs:{angle:_g,dx:ar("Ball X",3),dy:ar("Ball Y",1),dz:ar("Ball Z",-2)}},output:{title:"Output constancy",task:"Compare the chamber signal with the stored 5 cm reference. Return to 5 cm to separate depth error from output drift.",inputs:{depth:xn("Cavity depth","cm",0,30,5),drift:xn("Signal drift","%",-10,10,0,-3)}},profile:{title:"Flatness & symmetry",task:"Scan the synthetic lateral profile. Compare opposite points across the central 80% of the field.",inputs:{size:Vc,horns:xn("Edge curvature","%",-10,10,0,5),tilt:xn("Linear tilt","%",-10,10,0,3)}}};function Gc(i){return Object.fromEntries(Object.entries(si[i].inputs).map(([e,t])=>[e,t.start]))}function Wc(i,e,t){for(let[n,r]of Object.entries(si[i].inputs))r.fault!=null&&(e[n]=t?r.fault:r.start)}function Xc(i,e,t=Math.random){Wc(i,e,!1);let n=Object.entries(si[i].inputs).filter(([,a])=>a.fault!=null),[r,s]=n[Math.floor(t()*n.length)],o=1+Math.floor(t()*s.max);e[r]=t()<.5?-o:o}var Hc=i=>(i%360+360)%360;function Ga(i){let e=bt(i,"bb").applyMatrix4(zt(i).invert()),t=10*Ke/(Ke-e.y),n=e.x*t,r=-e.z*t;return{u:n,v:r,distance:Math.hypot(n,r)}}function Mg(i,e){let t=fd.map(a=>({angle:a,nx:Math.cos(a*re),ny:-Math.sin(a*re),b:a===60?e.bias:0}));i.c=e.view;let n=t.find(a=>a.angle===e.view).b/10;i.x1=n-.1,i.x2=n+.1;let r=2*t.reduce((a,c)=>a+c.nx*c.b,0)/t.length,s=2*t.reduce((a,c)=>a+c.ny*c.b,0)/t.length,o=Math.max(...t.map(a=>Math.abs(r*a.nx+s*a.ny-a.b)));return{metrics:{"Fit X (mm)":r,"Fit Y (mm)":s,"Largest miss from fit (mm)":o},plot:{lines:t,x:r,y:s}}}function Sg(i,e){i.x1=-10,i.x2=10,i.y1=-20,i.y2=20;let t=dd.map(s=>({x:s,tips:Ft.map((o,a)=>[(s-2+(a+1===e.pair?e.bias:0))/10,(s+2)/10])}));i.leaves=t.find(s=>s.x===e.picket).tips;let[n,r]=i.leaves[e.pair-1];return{metrics:{"Gap (mm)":(r-n)*10,"Center error (mm)":(n+r)*5-e.picket,"A tip error (mm)":n*10-(e.picket-2)},plot:{shots:t}}}function wg(i){let e=a=>100+i.horns*a*a+i.tilt*a,t=Array.from({length:81},(a,c)=>{let l=(c-40)/50;return[l*i.size/2,e(l)]}),n=t.map(a=>a[1]),r=Math.max(...n),s=Math.min(...n),o=Math.max(...n.map((a,c)=>Math.abs(a-n[80-c])));return{metrics:{"Central signal (%)":e(0),"Flatness (%)":100*(r-s)/(r+s),"Symmetry difference (%)":100*o/e(0)},plot:{points:t}}}function hd(i,e){let t=ir();switch(t.laser=!1,e.size&&(t.x1=t.y1=-e.size/2,t.x2=t.y2=e.size/2),i){case"odi":{t.z+=Ke-e.ssd;let n=rr(t).distance,r=n+e.bias/10;return{s:t,indicated:r,metrics:{"Geometry (cm)":n,"ODI (cm)":r,"ODI \u2212 geometry (mm)":10*(r-n)}}}case"jaws":{let n=e.edge.toLowerCase(),r=t[n];return t[n]+=e.bias/10,{s:t,metrics:{"Edge (cm)":t[n],"Width (cm)":t.x2-t.x1,"Height (cm)":t.y2-t.y1,"Edge error (mm)":10*(t[n]-r)}}}case"angles":{let n=e.axis==="Gantry";t[n?"g":"c"]=Hc(e.dial+e.bias),t.x1=-2,t.x2=7;let r=Rr(t),s=us(t).invert().multiply(zt(t)).elements,o=Hc((n?Math.atan2(r.x,r.y):Math.atan2(s[2],s[0]))/re);return{s:t,metrics:{"Dial (\xB0)":e.dial,"Orientation (\xB0)":o,"Shortest error (\xB0)":Hc(o-e.dial+180)-180},plot:{actual:o}}}case"couch":{Ir(t);let n=e.axis.toLowerCase();t[n]+=e.travel*(1+e.gain/100);let r=bt(t,"bb"),s={X:r.x,Y:-r.z,Z:r.y}[e.axis];return{s:t,metrics:{"Command (cm)":e.travel,"BB travel (cm)":s,"Travel error (mm)":10*(s-e.travel)}}}case"coincidence":return{s:t,metrics:{"\u0394X (mm)":e.dx,"\u0394Y (mm)":e.dy,"Center distance (mm)":Math.hypot(e.dx,e.dy)}};case"star":return{s:t,...Mg(t,e)};case"fence":return{s:t,...Sg(t,e)};case"wl":{Ir(t),t.laser=!1,t.mv=t.beam=!0,t.x1=t.y1=-1,t.x2=t.y2=1,t.g=e.angle,t.x=e.dx/10,t.y=e.dy/10,t.z+=e.dz/10;let n=Ga(t),r=[0,90,180,270].map(s=>Ga({...t,g:s}));return{s:t,metrics:{"Ball U (mm)":n.u,"Ball V (mm)":n.v,"Current miss (mm)":n.distance,"Max of 4 views (mm)":Math.max(...r.map(s=>s.distance))},plot:{...n,views:r}}}case"output":{Qs(t),Pr(t,e.depth);let n=rn(t,Ge(t)).reading*(1+e.drift/100),r=fs(5);return{s:t,metrics:{"Reference (a.u.)":r,"Signal (a.u.)":n,"Change (%)":100*(n/r-1)}}}case"profile":return{s:t,...wg(e)};default:throw new Error("Unknown QA procedure")}}var Br=Object.keys(si);function pd(i,e){if(!Number.isInteger(i)||i<1||i>999999||!Number.isInteger(e)||!Br[e])throw new RangeError("Invalid practice station");let t=Br[e],n=Gc(t),r=i+1e6*e;function s(){return r=r*48271%2147483647,r/2147483647}return s(),Xc(t,n,s),{id:t,values:n,hidden:!0,seed:i,index:e}}var bs=[0,90,180,270];function gd(i,e){return!Array.isArray(e)||e.length!==3||e.some(t=>!Number.isFinite(t)||Math.abs(t)>5)||an(i)==="shelf"||an(i)==="carried"&&!Va(i,"place")?!1:(i.objects={bb:{x:0,y:0,h:0,r:0,cardinal:!0}},Object.assign(i,{active:"bb",rot:0,c:0,g:0,x1:-1,x2:1,y1:-1,y2:1,kv:!1,mv:!0,beam:!1,light:!1,cut:!1}),i.leaves=i.leaves.map(()=>[-20,20]),Cn(i,"bb"),i.x+=e[0]/10,i.y+=e[1]/10,i.z+=e[2]/10,!0)}function xd(i){return!(!i.objects.bb?.cardinal||Object.keys(i.objects).length!==1||!i.mv||i.kv||i.rot||i.c||i.x1!==-1||i.x2!==1||i.y1!==-1||i.y2!==1||i.leaves.some(([e,t])=>e!==-20||t!==20)||Vn(i).ball.some(e=>Math.abs(e)>5.000001))}function qc(i){return xd(i)?bs.includes(i.g)?"":"Select a cardinal gantry angle.":"Prepare the four-view setup at the pendant."}var md=i=>Vn(i).ball.map(e=>e.toFixed(4)).join(" / "),kr=i=>(Math.abs(i)<.005?0:i).toFixed(2),Wa=class{points=new Map;reset(){this.points.clear()}current(e,t){if(!e.objects.bb?.cardinal)return[];let n=md(e);return bs.map(r=>this.points.get(r)).filter(r=>r?.key===n&&t.includes(r.record))}acquire(e,t){if(qc(e))return;let n=md(e),r=e.g,{u:s,v:o,distance:a}=Ga(e),c=t({title:"Winston\u2013Lutz \xB7 Single view",setup:"Gantry "+r+"\xB0 \xB7 BB XYZ (mm) "+n,metrics:{"Ball U (mm)":s,"Ball V (mm)":o,"Miss (mm)":a}});if(c)return[...this.points.values()].some(l=>l.key!==n)&&this.reset(),this.points.set(r,{key:n,g:r,u:s,v:o,distance:a,record:c}),r+"\xB0 \xB7 U "+kr(s)+" \xB7 V "+kr(o)+" \xB7 Miss "+kr(a)+" mm"}next(e,t){let n=an(e);if(n==="shelf")return["Storage","Take the BB phantom from bay 01.","shelf"];if(n==="carried"||!xd(e))return["Setup","Prepare Winston\u2013Lutz at the pendant. Choose a ball offset.","pendant"];let r=this.current(e,t),s=bs.find(o=>!r.some(a=>a.g===o));return s==null?["4 of 4","Compare the four projections in Control or review the QA log.","console"]:[r.length+" of 4","At Control, select "+s+"\xB0 and request a separate sample for each view.","console"]}table(e,t){let n=this.current(e,t);if(!n.length)return"No projections saved for this setup.";let r=Math.max(...n.map(s=>s.distance));return`<table><thead><tr><th>Gantry</th><th>U</th><th>V</th><th>Miss</th></tr></thead>
      <tbody>${n.map(s=>`<tr><td>${s.g}\xB0</td><td>${kr(s.u)}</td><td>${kr(s.v)}</td><td>${kr(s.distance)}</td></tr>`).join("")}</tbody></table>
      ${n.length===4?"Maximum of four \xB7 "+kr(r)+" mm":n.length+" / 4 views \xB7 mm"}`}};function vd(i,e){i("Winston\u2013Lutz \xB7 Prepare BB",`<section class="study">
    <small>Four geometric projections</small>
    <p>Replace the couch setup with the BB, set a 2 \xD7 2 cm field, retract leaves, deploy the MV panel and reset angles. Keep existing QA records. Start a fresh series.</p>
    <form id="ballSetup">
    ${["X","Y","Z"].map((n,r)=>`<label class="line">Ball ${n} (mm)<input type="number" value="${[3,1,-2][r]}" min="-5" max="5" step="1" required></label>`).join("")}
    <button class="action">Prepare four views</button></form>
    <p>Use zero offsets for a centered example. Each reading requires a new simulated exposure in Control. No image acquisition or dose calculation.</p>
  </section>`);let t=document.getElementById("ballSetup");t.onsubmit=n=>{n.preventDefault(),e([...t.querySelectorAll("input")].map(r=>r.valueAsNumber))}}function Yc(i){return Bt.find(e=>{let{u:t,v:n}=ii(e,i.x,i.z);return t<=0&&t>=-185&&Math.abs(n)<125})}function bd(i,e){let t=Ne[i],[n,r,s,o,a,c]={cabinet:[218,-25,22,225,-221,-20],drawer:[383,120,13,520,87,-65],door:[235,0,28,0,0,-8],light:[55,12,20,565,0,58]}[e],l=Ut(t,n,r),u=Ut(t,o,a);return{...l,y:s,yaw:Math.atan2(u.x-l.x,l.z-u.z),pitch:Math.atan2(c-s,Math.hypot(o-n,a-r)),fov:70,department:!0}}var Xa=1783369,yd=11716045,qa=15068399,Ag=14661255;function _d(i,e,{box:t,group:n,batchMarks:r},s){let o=n(i);o.name=s.id+"-door";let a=[];for(let g of[-1,1]){let x=n(o);a.push(x);let v=g*55;t(x,Ag,0,-13,v,8,232,110);for(let b of[-5,5])t(x,Xa,b,36,v,3,82,75),t(x,9155780,b*1.45,36,v,3,74,68),t(x,s.color,b,-76,v,3,12,110),t(x,Xa,b*1.55,-22,g*14,5,48,4);r(x,0)}let c=n(e);c.name=s.id+"-cabinet";for(let g of[-1,1])t(c,qa,225+g*43,-32,-219,85,189,4),t(c,Xa,225+g*8,-19,-215,3,30,5),t(c,s.color,225+g*43,36,-216,63,7,2);r(c,0);let l=n(e);if(l.name=s.id+"-drawer",s.id!=="simulation"){t(l,qa,536,-68,89,4,22,66),t(l,yd,533,-62,89,3,3,22),t(l,Xa,552,-77,89,31,2,62);for(let g of[-1,1])t(l,yd,552,-70,89+30*g,30,13,2);for(let g=0;g<3;g++)t(l,qa,552,-74+g*2,87+g*2,22,1.8,39),t(l,s.color,552,-73+g*2,69+g*2,21,1,4);r(l,0)}let u=t(i,qa,8,0,143,7,20,14),d=t(u,s.color,5,0,0,5,10,6),h=[];e.traverse(g=>{g.isMesh&&g.userData.tag!=="lit"&&h.push([g.userData,g.userData.c])});let f=!1,p=!1,m;return g=>{let x=!!g?.closed.has(s.id);x!==m&&(m=x,a.forEach((y,_)=>{y.position.set(-13,0,x?0:_?116:-116),y.updateMatrixWorld(!0)})),c.visible=!g?.cabinets.has(s.id);let v=!!g?.drawers.has(s.id);p!==v&&(p=v,l.position.x=p?-29:0,l.updateMatrixWorld(!0));let b=!!g?.dim.has(s.id);if(f!==b){f=b,d.rotation.z=f?-.38:.38,d.updateMatrixWorld(!0);for(let[y,_]of h){let S=y.tag==="fixture"?.22:.57;y.c=f?Math.floor((_>>16)*S)<<16|Math.floor((_>>8&255)*S)<<8|Math.floor((_&255)*S):_}}}}var $c=i=>document.getElementById(i);function Md(i,e,t,n,r){let s=Ne[i];n(s.name,`<section class="study" id="roomPanel" data-room="${i}" data-view="light">
    <small>Workroom controls</small>
    <button class="border" data-fitting="light"></button>
    <button class="border" data-fitting="door"></button>
    <button class="border" data-fitting="cabinet"></button>
    ${i==="simulation"?"":'<button class="border" data-fitting="drawer"></button>'}
    <p role="status" id="roomMessage"></p>
    <p class="muted">Choose a control to inspect the change. Closing this panel restores your walking view. Map travel opens workroom doors.</p>
  </section>`);let o=$c("roomPanel"),a={light:[e.dim,"Dim lights","Brighten lights"],door:[e.closed,"Close door","Open door"],cabinet:[e.cabinets,"Open cabinet","Close cabinet"],drawer:[e.drawers,"Open drawer","Close drawer"]};function c(){for(let l of o.querySelectorAll("button")){let[u,d,h]=a[l.dataset.fitting];l.textContent=u.has(i)?h:d}r()}o.onclick=l=>{let u=l.target.dataset.fitting;if(!u)return;let[d]=a[u];o.dataset.view=u,$c("roomMessage").textContent="",u==="door"?e.toggleDoor(i,t)||($c("roomMessage").textContent="Clear the doorway first."):d.delete(i)||d.add(i),c()},c()}var Tg=[...ao,"thermometer","barometer","detector"],ho=class{active=!1;points={};start(){this.active=!0,this.points={}}get ready(){return!!(this.points.peak&&this.points.deep&&this.points.pair)}get pdd(){let{peak:e,deep:t}=this.points;return e&&t?sr([e,t])[1].pdd:null}setupHint(e){if(e.g%360||Tc(e))return["Field","Choose Restore water field in Planning to set the open 10 \xD7 10 cm field at 0\xB0.","planning"];let t=Tg.filter(s=>Hn(e,s)==="shelf");if(t.length)return["Storage","Take "+t.map(s=>St[s].label).join(", ")+".","shelf"];let n=Na(e);if(n)return n;let r=e.objects.water;if(!r.detector?.connected)return["Reference","Attach the reference detector and plug it in.","pendant"];if(r.temperature==null||r.pressure==null)return["Conditions","Read the thermometer and barometer at the couch.","pendant"]}next(e){return this.ready?["Compare","Review the charge ratio and reference pair in Dosimetry.","dosimetry"]:this.setupHint(e)||["Water QA",this.points.peak?this.points.deep?"Reference pair \xB7 record at 5 cm. Try +5% output change.":"Electrometer \xB7 record a point at 5 cm.":"Electrometer \xB7 record a point at 2 cm.","console"]}observe(e,t,n){if(!this.active||this.ready||!n||!ft(e)||this.setupHint(e))return;let{temperature:r,pressure:s}=e.objects.water;t==="pair"&&n.depth===5&&Number.isFinite(n.corrected)&&(this.points.pair={...n,temperature:r,pressure:s}),t==="charge"&&[2,5].includes(n.depth)&&n.mu>0&&(this.points[n.depth===2?"peak":"deep"]={...n,temperature:r,pressure:s})}},vi=i=>document.getElementById(i),Gn=(i,e=1)=>i==null?"\u2014":i.toFixed(e);function jc(i){return"Moving "+Gn(i.raw)+" \xB7 Fixed "+Gn(i.reference)+" \xB7 Corrected "+Gn(i.corrected)+" a.u."}function Eg(i,e){let t=i.getContext("2d");t.scale(2,2);let n=o=>40+o*13,r=o=>142-o*600;t.fillStyle="#091725",t.fillRect(0,0,450,172),t.font="11px Inter, sans-serif",t.fillStyle="#a9bccb",t.strokeStyle="#2e4556";for(let o=0;o<=6;o++){let a=n(o*5);t.fillText(o*5,a-4,158),t.beginPath(),t.moveTo(a,16),t.lineTo(a,142),t.stroke()}for(let o=0;o<=4;o++){let a=r(.05*o);t.fillText((.05*o).toFixed(2),6,a+3),t.beginPath(),t.moveTo(40,a),t.lineTo(430,a),t.stroke()}let s=[...e].sort((o,a)=>o.depth-a.depth);t.strokeStyle="#5addce",t.lineWidth=2,t.beginPath();for(let o of s)t.lineTo(n(o.depth),r(o.reading));t.stroke(),t.fillStyle="#fdc77c";for(let o of s)t.beginPath(),t.arc(n(o.depth),r(o.reading),3,0,Math.PI*2),t.fill()}function Sd(i,e,t,n,r,s,o){let{peak:a,deep:c,pair:l}=i.points,{exposures:u,pairs:d}=n.logs,h=sr(u),f=(p,m)=>'<div class="line">'+p+"<output>"+(m?Gn(m.charge,3)+" nC / "+m.mu+" MU":"Pending")+"</output></div>"+(m?"<small>"+Gn(m.temperature)+" \xB0C \xB7 "+Gn(m.pressure)+" kPa</small>":"");e("Dosimetry \xB7 Water measurements",`
    <section class="study">
      <small>Manual assignment \xB7 Compare two depths</small>
      <details><summary>Ask Sam \xB7 Lab physicist</summary>
        <p>Assemble the tank and chamber. Connect both detectors. Record temperature and pressure, take charge readings at 2 and 5 cm, then take a reference pair at 5 cm. Use the same open 10 \xD7 10 cm field. Why divide each charge by its MU before comparing depths?</p>
      </details>
      ${i.active||i.ready?`<div class="observations">
        ${f("2 cm",a)}${f("5 cm",c)}
        <p>${l?jc(l):"Reference pair at 5 cm pending"}</p>
        <strong>5 cm relative to 2 cm \xB7 ${Gn(i.pdd)}${i.pdd===null?"":"%"}</strong>
      </div>`:""}
      ${i.active?'<p id="waterNext">'+i.next(t)[1]+"</p>":"<p>Start with a manual kit or continue an existing setup. Only new Department samples with both instruments read and both detectors connected count toward this assignment.</p>"}
      <div class="row">${i.active&&!i.ready?'<button class="border" id="endWater">End assignment</button>':""}
        <button class="action" id="waterJob">${i.active?i.ready?"Finish review":"Resume in Department":i.ready?"Repeat in Department":"Start in Department"}</button>
      </div>
      <small>Shared session \xB7 Both modes</small>
      <button class="border" id="openMeterBench">Instrument bench \xB7 Bias and polarity</button>
      ${h.length?'<p>Chamber response (nC/MU) by depth (cm)</p><canvas id="responsePlot" width="900" height="344" aria-label="Charge per MU against water depth"></canvas>':"<p>No charge samples yet.</p>"}
      ${d.length?"<p>Last saved pair \xB7 "+Gn(d.at(-1).depth)+" cm<br>"+jc(d.at(-1))+"</p>":""}
      <div class="row">
        <button class="border" id="labCharge" ${h.length?"":"disabled"}>Charge CSV \xB7 ${h.length}</button>
        <button class="border" id="labPairs" ${d.length?"":"disabled"}>Pair log \xB7 ${d.length}</button>
      </div>
      <p class="muted">PDD = 100 \xD7 (Q\u2085 / MU\u2085) \xF7 (Q\u2082 / MU\u2082). The ideal model leaves response unchanged by temperature and pressure. Repeat with different conditions to compare. Assignment snapshots stay separate from the editable logs.</p>
    </section>`),h.length&&Eg(vi("responsePlot"),h),vi("openMeterBench").onclick=s,vi("labCharge").onclick=()=>n.exportCharge(),vi("labPairs").onclick=()=>n.review("pair"),vi("endWater")&&(vi("endWater").onclick=()=>{i.active=!1,i.points={},vi("dialog").close()}),vi("waterJob").onclick=()=>{if(i.active&&i.ready){let p=m=>m.depth+" cm \xB7 "+Gn(m.charge,3)+" nC / "+m.mu+" MU \xB7 "+Gn(m.temperature)+" \xB0C \xB7 "+Gn(m.pressure)+" kPa";r.save("dosimetry",[p(a),p(c),"5 / 2 cm \xB7 "+Gn(i.pdd)+"% \xB7 "+jc(l)].join(`
`)),i.active=!1,vi("dialog").close();return}i.active||i.start(),vi("dialog").close(),o()}}var $a=()=>({x:3,z:0,rx:4,ry:4,rz:4,y:0,angle:0});function Zc({x:i,z:e,rx:t,ry:n,rz:r,y:s,angle:o}){let a=Math.sqrt(Math.max(0,1-(s/n)**2)),c=Math.cos(o*re),l=Math.sin(o*re),u=t*a,d=r*a;return{x:i,z:e,w:u,h:d,angle:o,area:Math.PI*u*d,inside(h,f){let p=h-i,m=f-e;return a>0&&((p*c+m*l)/u)**2+((m*c-p*l)/d)**2<=1}}}function wd(i,e,t,n){let r=i.getContext("2d");r.setTransform(2,0,0,2,300,194),r.fillStyle="#0b1723",r.fillRect(-150,-97,300,194);let s=Math.cos(n*re),o=Math.sin(n*re),a=1,c=[];function l(p,m,g=!1){let x=p.map(({x:v,y:b,z:y})=>[4*(v*s+y*o),-3.4*b+2*(y*s-v*o)]);for(let[v,b]of x)a=Math.max(a,Math.abs(v)/140,Math.abs(b)/90);c.push({coordinates:x,color:m,closed:g})}function u({coordinates:p,color:m,closed:g}){r.strokeStyle=m,r.beginPath();for(let[x,v]of p)r.lineTo(x/a,v/a);g&&r.closePath(),r.stroke()}let d=p=>[[-15,-15],[15,-15],[15,15],[-15,15]].map(([m,g])=>new M(m,g,-p));function h(p,m,g){l(p,g,!0),l(m,g,!0);for(let x=0;x<4;x++)l([p[x],m[x]],g)}h(d(-15),d(15),"#415468"),l(d(t.y),"#e9f3ff",!0),e.forEach((p,m)=>{let g=zt(p),x=v=>[[p.x1,p.y1],[p.x2,p.y1],[p.x2,p.y2],[p.x1,p.y2]].map(([b,y])=>{let _=(Ke-v)/Ke;return new M(b*_,v,-y*_).applyMatrix4(g)});h(x(11),x(-11),m?"#78afff":"#41d7bb")});function f(p,m){let g=Zc({...t,y:p});if(!g.w)return;let x=Math.cos(t.angle*re),v=Math.sin(t.angle*re),b=Array.from({length:48},(y,_)=>{let S=Math.PI*_/24,P=g.w*Math.cos(S),I=g.h*Math.sin(S);return new M(t.x+P*x-I*v,t.z+P*v+I*x,-p)});l(b,m,!0)}for(let p of[-.9,-.6,0,.6,.9])f(t.ry*p,"#d6ac5980");f(t.y,"#ffd77d"),c.forEach(u)}function po({g:i,c:e,x1:t,x2:n,y1:r,y2:s,leaves:o}){return{g:i,c:e,x1:t,x2:n,y1:r,y2:s,leaves:o.map(a=>a.slice())}}function Jc(){let i=po(ir()),e={...po(i),g:90,x1:-3,x2:3};return{slots:[i,e],selected:0,insert:$a(),leaf:31,azimuth:30}}function Cg(i){let e=zt(i).invert().elements;return(t,n,r=0)=>{let s=Ke-(e[1]*t+e[5]*n-e[9]*r);if(s<=0)return!1;let o=(e[0]*t+e[4]*n-e[8]*r)*Ke/s,a=-(e[2]*t+e[6]*n-e[10]*r)*Ke/s;if(o<i.x1||o>=i.x2||a<i.y1||a>=i.y2)return!1;let c=Math.floor(a<-10?a+20:a<10?30+2*a:a+40),l=i.leaves[c];return!!l&&o>=l[0]&&o<l[1]}}function Rg(i,e=$a()){let t=Zc(e),[n,r]=i.map(Cg),s=new Uint8Array(300*300),o=[0,0,0,0];for(let d=0;d<300;d++){let h=(149.5-d)/10;for(let f=0;f<300;f++){let p=(f-149.5)/10,m=+n(p,h,e.y)+2*r(p,h,e.y);s[d*300+f]=m,t.inside(p,h)&&o[m]++}}let a=o.reduce((d,h)=>d+h,0);if(!a)return{grid:s,section:t,a:null,b:null,both:null};let[c,l,u]=o.slice(1).map(d=>100*d/a);return{grid:s,section:t,a:c+u,b:l+u,both:u}}var Pg=[[21,37,53],[26,135,130],[61,109,183],[165,220,222]];function Ig(i,e){let t=i.getContext("2d"),n=t.createImageData(300,300);for(let l=0;l<e.grid.length;l++){let u=Pg[e.grid[l]];for(let d=0;d<3;d++)n.data[l*4+d]=u[d];n.data[l*4+3]=255}t.putImageData(n,0,0),t.fillStyle="#ffffff45";for(let l=0;l<300;l+=50)t.fillRect(l,0,1,300),t.fillRect(0,l,300,1);t.beginPath();let{x:r,z:s,w:o,h:a,angle:c}=e.section;o&&t.ellipse(150+r*10,150-s*10,o*10,a*10,-c*Math.PI/180,0,Math.PI*2),t.strokeStyle="#ffd682",t.lineWidth=2,t.stroke(),t.fillStyle="white",t.fillRect(141,149,18,2),t.fillRect(149,141,2,18),t.fillText("+X",280,143),t.fillText("+Z",156,15),t.fillText("5 cm",12,292)}function Ad(i,e,t,n,r){let s=f=>document.getElementById(f),o=()=>i.slots[i.selected];e("Planning room \xB7 Light fields",`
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
    </section>`);let a=s("fieldsView"),c=a.querySelectorAll("[data-edge]"),l=a.querySelectorAll("[data-tip]"),u=a.querySelectorAll("[data-insert]");function d(){s("volumeAngle").value=i.azimuth,s("angleLabel").textContent=i.azimuth,wd(s("fieldVolume"),i.slots,i.insert,i.azimuth)}s("volumeAngle").oninput=f=>{i.azimuth=f.target.valueAsNumber,d()};function h(f=""){for(let v of c)v.value=o()[v.dataset.edge];let p=i.insert,m=o().leaves[i.leaf-1];s("leafIndex").value=i.leaf,s("leafRange").textContent="Leaf Y "+Ft[i.leaf-1].join(" to ")+" cm";for(let v of l)v.value=m[v.dataset.tip];for(let v of u)v.value=p[v.dataset.insert];s("fieldPlane").value=p.y,s("planeValue").textContent=p.y.toFixed(1);let g=Rg(i.slots,p);d(),s("insertArea").textContent=g.section.area?"Section area "+g.section.area.toFixed(2)+" cm\xB2":"No insert area on this slice",s("logField").disabled=g.both==null,s("logField").textContent="Save comparison to shift",s("logField").onclick=()=>{let v=["A","B","Both"].map(y=>y+" "+g[y.toLowerCase()].toFixed(1)+"%"),b="Center X/Z "+p.x+"/"+p.z+" cm \xB7 Radii "+[p.rx,p.ry,p.rz].join("/")+" cm \xB7 "+p.angle+"\xB0";r.save("planning","Slice Y "+p.y+" cm \xB7 Section "+g.section.area.toFixed(2)+" cm\xB2 \xB7 "+v.join(" \xB7 ")+`
`+b),s("logField").textContent="Saved to shift"},Ig(s("fieldSection"),g),s("fieldKey").innerHTML=["a","b","both"].map((v,b)=>"<span>"+["A","B","Both"][b]+" "+(g[v]==null?"\u2014":g[v].toFixed(1)+"%")+"</span>").join(""),s("fieldA").setAttribute("aria-pressed",i.selected===0),s("fieldB").setAttribute("aria-pressed",i.selected===1);let x=o().leaves.some(([v,b])=>v!==-20||b!==20);s("resetLeaves").disabled=!x,s("fieldNote").textContent=f||(x?"Leaf shaping active in this field.":"All leaf pairs retracted.")}s("fieldPlane").oninput=f=>{i.insert.y=f.target.valueAsNumber,h()},s("resetInsert").onclick=()=>{i.insert=$a(),h()};for(let f of[...l,...u,s("leafIndex")])f.onchange=()=>{if(!f.validity.valid)return h("Check the input range.");let p=f.valueAsNumber;if(f.id==="leafIndex")i.leaf=p;else if(f.dataset.insert)i.insert[f.dataset.insert]=p;else{let m=o().leaves[i.leaf-1].slice();if(m[f.dataset.tip]=p,m[0]>m[1])return h("The left tip cannot cross the right tip.");o().leaves[i.leaf-1]=m}h()};for(let f of c)f.onchange=()=>{let p={...o(),[f.dataset.edge]:f.valueAsNumber};if(!f.validity.valid||p.x1>p.x2||p.y1>p.y2)return h("Check the range and keep each lower jaw \u2264 its upper jaw.");i.slots[i.selected]=p,h()};s("fieldA").onclick=()=>{i.selected=0,h()},s("fieldB").onclick=()=>{i.selected=1,h()},s("resetLeaves").onclick=()=>{o().leaves=Ft.map(()=>[-20,20]),h()},s("captureField").onclick=()=>{i.slots[i.selected]=po(t()),h("Vault field copied.")},s("restoreWaterField").onclick=()=>{Object.assign(t(),po(ir())),n(),h("Vault set for water measurements. Fields A and B are unchanged.")},s("applyField").onclick=()=>{Object.assign(t(),po(o()),{light:!0}),n(),h("Light field "+(i.selected?"B":"A")+" set in the vault. Inspect it in Laboratory \u2192 Field.")},h()}var mo=()=>({x:12,y:-8,z:6,slice:0});function Kc({x:i,y:e,z:t,slice:n}){let r=n-e,s=Math.sqrt(Math.max(0,12**2-r**2));return{x:i,z:t,inside:Math.abs(r)<=60,radius:s,diameter:2*s}}function Td(i,{box:e,cyl:t,mesh:n,group:r,batchMarks:s}){let o=r(i),a=r(o);for(let[l,u,d,h]of[[73,30,15133677,0],[73,29,6462634,-16],[48,4,1477268,14],[48,2,6614498,19]])n(a,"torus",[l,u,12,64],d,0,0,h);e(a,4290950,0,-94,-4,161,44,71),e(a,14478064,0,-109,76,70,14,165),e(a,5469826,0,-63,87,38,79,86);for(let l of[-1,1]){e(a,1322555,l*76,0,30,23,36,5),e(a,6938833,l*76,8,33,17,7,1);for(let u=0;u<3;u++)t(a,11324640,l*76+6*(u-1),-7,33,2,2,"z")}s(a,0);let c=r(o);c.name="simulation-table",e(c,16185336,0,-15,55,54,8,186,3),e(c,4546938,0,-11,55,52,1,182),t(c,13146455,0,-10,0,4,1),t(c,16243867,0,0,0,10,12,"z"),t(c,2442587,0,0,6,1.2,.4,"z");for(let l of["x","y"])e(c,7553817,0,0,6.3,l==="x"?19:.32,l==="y"?19:.32,.1),e(o,1372589,0,0,10,l==="x"?39:.18,l==="y"?39:.18,.12,0,"lit");return o.rotation.y=-Math.PI/2,o.position.set(478,-13,0),({x:l,y:u,z:d}=mo())=>{c.position.set(l/10,d/10,-u/10),c.updateMatrixWorld(!0)}}function Lg(i,e){let{inside:t,radius:n,x:r,z:s}=Kc(e),o=i.getContext("2d");o.setTransform(3,0,0,3,414,342),o.fillStyle="#07131e",o.fillRect(-138,-114,276,228);function a(c,l,u,d){o.fillStyle=d,o.beginPath(),o.arc(c,-l,u,0,2*Math.PI),o.fill()}if(t){a(r,s,100,"#dedfd8"),a(r,s,97,"#9fabb8");for(let c of[-1,1])a(r+c*68,s,8,"#53697c"),a(r,s+c*68,8,"#d8e6e8");n&&a(r,s,n,"#ffe88b")}o.fillStyle="#92afc333";for(let c=-100;c<=100;c+=10)o.fillRect(c,-110,.32,220),o.fillRect(-130,c,260,.32);o.fillStyle="#0afac4",o.fillRect(-130,-.32,260,.64),o.fillRect(-.32,-110,.64,220),o.fillStyle="#fff",o.font="6px Inter, sans-serif",o.fillText("+Z",4,-101),o.fillText("+X",121,-4),o.fillRect(-127,95,20,1),o.fillText("20 mm",-127,104),t||o.fillText("Outside phantom",-125,-99)}function Ed(i,e,t,n){let r=c=>document.getElementById(c);e("Simulation \xB7 Phantom alignment",`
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
    </div>`);let s=r("simulationView").querySelectorAll("[data-axis]");function o(){r("logSection").textContent="Save section to shift",Lg(r("sectionView"),i);let{inside:c,radius:l,diameter:u}=Kc(i);r("sectionResult").textContent=c?"Center X "+i.x+" \xB7 Z "+i.z+" mm \xB7 "+(l?"Sphere \xD8 "+u.toFixed(1)+" mm":"No sphere in slice"):"Outside cylinder \xB7 move the slice toward the center.",r("sliceLabel").textContent=r("sliceY").value=i.slice;for(let d of s)d.value=i[d.dataset.axis]}function a(c){Object.assign(i,c),o(),t()}for(let c of s)c.onchange=()=>{c.validity.valid?a({[c.dataset.axis]:c.valueAsNumber}):o()};r("sliceY").oninput=c=>{i.slice=+c.target.value,o()},r("logSection").onclick=()=>{let c=Kc(i);n.save("simulation","XYZ "+[i.x,i.y,i.z].join(" / ")+" mm \xB7 Slice Y "+i.slice+" mm \xB7 "+(c.radius?"Sphere \xD8 "+c.diameter.toFixed(1)+" mm":c.inside?"No sphere in slice":"Outside cylinder")),r("logSection").textContent="Saved to shift"},r("offsetCase").onclick=()=>a(mo()),r("centerSection").onclick=()=>a({x:0,y:0,z:0,slice:0}),o(),t()}var Qc=class{constructor(e){this.example=e,this.note="",this.before=this.after=null,this.centered=!1,this.done=!1}place(e){return this.done||this.after||an(e)!=="carried"?!1:(Ir(e,this.example),e.objects.bb.morningCheck=!0,this.before=null,this.centered=!1,!0)}recenter(e){return!e.objects.bb?.morningCheck||!this.before||this.done?!1:(Cn(e,"bb"),this.centered=!0,!0)}observe(e){if(this.done||!e.objects.bb?.morningCheck||!e.laser)return;let t=Vn(e);this.centered?this.after=t:this.before=t}next(e){let t=an(e);return this.after?t==="shelf"?["Handoff","Compare both readings on the work board and leave a handoff note.","office"]:t==="couch"?["Pack up","Collect the BB at the pendant.","pendant"]:["Return","Return the BB to bay 01 in Storage.","shelf"]:t==="shelf"?["Morning QA","Open Storage and take the BB from bay 01.","shelf"]:t==="carried"?["Setup","Place the BB at the pendant to load the reported setup.","pendant"]:e.objects.bb.morningCheck?this.before&&!this.centered?["Recenter","Use BB to iso at the pendant. Leave the lasers fixed.","pendant"]:e.laser?[this.before?"Repeat":"Observe","Record the signed offset at the laser console.","console"]:["Lasers","Switch the lasers on at the pendant.","pendant"]:["Setup","Collect the BB and place it again to load this exercise.","pendant"]}finish(e){return!this.after||an(e)!=="shelf"||this.done?!1:(this.done=!0,!0)}},yi=i=>document.getElementById(i),eu=i=>i?i.residual.map(e=>(e>0?"+":"")+e.toFixed(1)).join(" / "):"\u2014";function tu(i){return'<div class="observations"><strong>Laser \u2212 BB \xB7 XYZ (mm)</strong>'+["before","after"].map(e=>'<div class="line">'+(e==="before"?"As found":"After BB to iso")+"<output>"+eu(i[e])+"</output></div>").join("")+"</div>"}function Cd({modal:i,state:e,choose:t,blocked:n,waterLab:r,shift:s}){let o,a;function c(){let l=o??a,u=o?.after&&an(e())==="shelf",d=l?.done?l.example==="couch"?"couch displacement":"laser displacement":"",h=!n()&&an(e())==="shelf";if(i("Physics office \xB7 Work board",`
      <section class="study">
        <small>Morning QA \xB7 Optical check</small>
        <h3>Why does the laser cross miss the ball?</h3>
        <p><b>Mira \xB7 Therapist</b> I saw a 5 mm gap. I returned the phantom to storage. Can you reproduce it and check what moves?</p>
        <details><summary>Ask Jo \xB7 Supervising physicist</summary>
          <p>The centered baseline is 0 / 0 / 0 mm. Record the signed difference, center the ball at the mechanical reference, then repeat. Which component stayed displaced?</p>
        </details>
        ${l?tu(l):""}
        ${o?"<p>"+o.next(e())[1]+"</p>":""}
        ${l?'<label for="handoff">Handoff note \xB7 local to this session</label><textarea id="handoff" maxlength="800" rows="3" placeholder="What changed after recentering?"></textarea>':""}
        ${d?'<p class="result">Handoff saved \xB7 Jo received both observations. The example used a '+d+".</p>":""}
        ${o?'<div class="row"><button id="resumeJob" class="border">Resume</button><button id="handOff" class="action" '+(u?"":"disabled")+'>Hand off</button></div><button id="endJob">End exercise</button>':"<p>Take the BB from Storage. Confirming placement at the pendant will replace the couch setup and laser offsets with the exercise. Keep existing logs.</p>"+(h?'<button id="startJob" class="action">'+(a?"Try the other setup":"Start investigation")+"</button>":"<p>Finish any temporary QA or scan and return the BB to Storage to begin.</p>")}
        <button class="border" id="openWaterLab">Dosimetry \xB7 Water assignment</button>
        <p class="muted">Beam off \xB7 Scripted exchanges \xB7 No scoring. Ending keeps your current equipment settings.</p>
      </section>`),yi("openWaterLab").onclick=r,l){let f=yi("handoff");f.value=l.note,f.readOnly=l.done,f.oninput=()=>{l.note=f.value}}yi("startJob")&&(yi("startJob").onclick=()=>{o=new Qc(a?.example==="couch"?"laser":"couch"),yi("dialog").close(),t()}),o&&(yi("resumeJob").onclick=()=>{yi("dialog").close(),t()},yi("endJob").onclick=()=>{o=null,yi("dialog").close()},yi("handOff").onclick=()=>{o.finish(e())&&(s.save("office","Laser \u2212 BB (mm) \xB7 "+eu(o.before)+" \u2192 "+eu(o.after)+`
`+o.note),a=o,o=null,c())})}return{open:c,get job(){return o},reset(){o=a=null}}}var Dg=Object.keys(St),Ya={take:"Take",return:"Return",place:"Place",mount:"Mount",collect:"Collect",align:"Align",connect:"Connect",disconnect:"Disconnect",fill:"Fill",drain:"Drain",read:"Read",prepare:"Drain for assembly",attach:"Attach",detach:"Detach",plug:"Plug in",unplug:"Unplug"},Rn=i=>document.getElementById(i),Fg=(i,e)=>e.objects[i]?Qt(e,i):ni(e);function Rd(i,e,t,n){let r=i==="rack",s=t<=740,o=s?0:366,a=s?n*.5:0,c=r?238:116,l=Math.max((r?296:100)/(t-o),(r?195:94)/(n-a)),u=r?Math.PI/2:.38,d=r?0:-.38,h=r?new M(xs-28,16,wt-90):new M(0,e.objects.water?17:5,0).applyMatrix4(Fg(e.objects.water?"water":e.active,e)),f=new M(o*l/2,-a*l/2,c).applyEuler(new Qi(d,-u,0,"YXZ")).add(h);return{x:f.x,y:f.y,z:f.z,yaw:u,pitch:d,fov:2*Math.atan(n*l/(2*c))*180/Math.PI,department:!0}}function Ug(i,e){let{water:t,chamber:n}=i.objects,r=Hn(i,e);return e==="thermometer"&&t?.temperature!=null?t.temperature.toFixed(1)+" \xB0C":e==="barometer"&&t?.pressure!=null?t.pressure.toFixed(1)+" kPa":r!=="couch"?r==="shelf"?"In storage":"On cart":e==="water"?je(i).toFixed(1)+" cm water":e==="chamber"&&n.mounted?"On rail":e==="detector"?t.detector.connected?"Connected":"On rim":e==="cable"?"Connected":"On couch"}function nu(i){let e=i.objects.water;return[e?.temperature!=null&&e.temperature.toFixed(1)+" \xB0C",e?.pressure!=null&&e.pressure.toFixed(1)+" kPa"].filter(Boolean).join(" \xB7 ")}function Pd(i,e){let t=Rn("kitPanel"),n=Rn("kitList"),r=Rn("kitPins"),s=new Map,o="",a=(f,p)=>'<button data-item="'+f+'" data-move="'+p+'" aria-label="'+Ya[p]+" "+St[f].label+'">'+Ya[p]+"</button>";function c(f){let p=f.target.closest("[data-move]");p&&i(p.dataset.item,p.dataset.move)}n.onclick=r.onclick=c;for(let f of["X","Y"]){let p=Rn("screw"+f);p.min=-nr,p.max=nr,p.onchange=()=>{p.validity.valid&&Number.isFinite(p.valueAsNumber)?e("rise"+f,p.valueAsNumber):p.value=p.defaultValue}}let l=t.querySelectorAll("[data-condition]");for(let f of l){let p=f.dataset.condition;f.min=Rt[p].min,f.max=Rt[p].max,f.onchange=()=>{f.validity.valid&&f.value!==f.defaultValue?e(p,f.valueAsNumber):f.value=f.defaultValue}}let u=Rn("railSlot");for(let[f,p]of Lr.entries())u.add(new Option("Slot "+(f+1)+" \xB7 Y \u2212"+p+" cm",p));u.onchange=()=>e("index",Number(u.value)),Rn("kitTilt").onclick=()=>{e("riseX",2.4),e("riseY",-1.8)};function d(f,p,m,g){let x=document.createElement("button");x.dataset.item=f,x.dataset.move=p,x.textContent=m,x.tabIndex=-1,x.title=Ya[p]+" "+St[f].label,r.append(x),s.set(x,g)}function h(f,p,m){let g=p==="rack";Rn("kitTitle").textContent=g?"02 \xB7 Equipment storage":"01 \xB7 Couch setup",Rn("kitHint").textContent=m,Rn("kitCount").textContent=Object.keys(f.carried).length+" on cart";let x=[];r.replaceChildren(),s.clear();for(let _ of Dg){let{label:S,code:P,y:I,z:F}=St[_],B=Hn(f,_);if(!g&&B==="shelf")continue;let N=g?[co(f,_)].filter(Boolean):uo(f,_);g&&N.length&&d(_,N[0],(B==="shelf"?"+ ":"\u21A9 ")+S,new M(xs-31,I+19,wt+F)),!g&&_==="cable"&&N.length&&d(_,N[0],Ya[N[0]]+" cable",new M(18,35,22).applyMatrix4(Qt(f,"water"))),x.push('<div class="kitRow '+B+'"><span class="bayCode">'+P+"</span><div>"+S+"<small>"+(g&&B==="shelf"?ao.includes(_)?"Water kit":"In storage":Ug(f,_))+'</small></div><div class="kitActions">'+N.map(q=>a(_,q)).join("")+"</div></div>")}let v=document.activeElement,b=x.join("")||"<p>Collect equipment in Storage.</p>";o!==b&&(o=b,n.innerHTML=b,v.dataset.item&&n.querySelector('[data-item="'+v.dataset.item+'"]')?.focus({preventScroll:!0}));let y=f.objects.water;if(Rn("kitLevel").hidden=g||!ft(f),!Rn("kitLevel").hidden){for(let P of l){let I=P.dataset.condition;P.value=P.defaultValue=(y.ambient?.[I]??Rt[I].start).toFixed(1)}u.value=y.y===0||Lr.includes(-y.y)?String(-y.y):"free";for(let P of["X","Y"]){let I=Rn("screw"+P);I.defaultValue=y["rise"+P].toFixed(1),document.activeElement!==I&&(I.value=I.defaultValue)}let _=Ge(f),S=P=>P==null?"\u2014":P.toFixed(1)+" cm";Rn("kitDepth").textContent="SSD "+S(_?.ssd)+" \xB7 Depth "+S(_?.depth)}}return{panel:t,sync:h,show(f){t.hidden=r.hidden=!f,document.body.classList.toggle("usingKit",f)},draw(f){for(let[p,m]of s){let g=m.clone().project(f);p.hidden=Math.abs(g.z)>1||Math.abs(g.x)>1||Math.abs(g.y)>1,p.style.left=(1+g.x)*50+"%",p.style.top=(1-g.y)*50+"%"}}}}function Bg({pose:i,operating:e,open:t,hidden:n,error:r}){let s=i?.department&&Ur(i.x,i.z)==="control"&&Math.hypot(i.x-Ze.console.x,i.z-Ze.console.z)<=185;return!e||!s?"Use the delivery console outside the vault.":n?"Return to the active console.":t?"Close the vault door before starting.":r||""}var ja=class{timer=null;message="";constructor(e,t,n){this.check=e,this.acquire=t,this.refresh=n}get on(){return this.timer!==null}start(){if(this.on||this.check())return;this.message="";let e=setTimeout(()=>{if(this.timer===e){if(this.check())return this.stop();this.timer=null,this.message=this.acquire()||"Setup changed. No reading saved.",this.refresh()}},2500);this.timer=e,this.refresh()}stop(){this.on&&(clearTimeout(this.timer),this.timer=null,this.message="Interrupted. No reading saved. Start again when ready.",this.refresh())}},go=class{staffInside=!1;cameraFault=!1;camerasReady=!1;checked=!1;enabled=!1;stops=new Set;resetRequired=!1;revoke(){this.checked=this.enabled=!1}setCameras(e){this.camerasReady=e,e||this.revoke()}changeOccupancy(e){return e?(this.staffInside=!this.staffInside,this.setCameras(!1),!0):!1}toggleCameraFault(){this.cameraFault=!this.cameraFault,this.setCameras(!1)}emergencyStop(e){this.stops.add(e),this.resetRequired=!0,this.revoke()}release(e){this.stops.delete(e)}resetStop(){return!this.resetRequired||this.stops.size?!1:(this.resetRequired=!1,this.revoke(),!0)}roomBlock(e){if(this.stops.size)return"Release the stop at the "+[...this.stops].join(" and ")+" first.";if(this.resetRequired)return"Reset the emergency stop at the console.";if(this.staffInside)return e.open?"Ask staff to exit over the intercom.":"Staff inside. Open the door and request exit.";if(this.cameraFault)return"Restore camera B and check both views.";let t=Bg({...e,error:""});return t||(this.camerasReady?"":"Waiting for both vault cameras.")}confirm(e){this.checked=!this.roomBlock(e),this.enabled=!1}enableBlock(e){return this.roomBlock(e)||!this.checked&&"Inspect both views and confirm the room is clear."||e.error||""}enable(e){this.enabled=!this.enableBlock(e)}startBlock(e){return this.enableBlock(e)||!this.enabled&&"Enable the beam for one sample."||""}};var Re=i=>document.getElementById(i);function Id({station:i,operating:e,pose:t,equipmentError:n,acquire:r,refresh:s,audio:o}){let a=new go,c=!1,l=()=>a.startBlock(x()),u=new ja(l,r,()=>{u.on||(a.enabled=!1),s()}),d=[Re("cameraA"),Re("cameraB")],h=document.querySelectorAll("[data-emergency]"),f=Re("door"),p=()=>i()==="console",m=()=>["bench","pendant"].includes(i()),g=()=>document.hidden||Re("dialog").open||!document.hasFocus(),x=()=>({pose:t(),operating:e(),open:f.checked,hidden:g()||!Re("studio").hidden,error:n()});function v(){u.on?u.stop():s()}function b(){let I=a.camerasReady||a.checked||u.on;a.setCameras(!1),I&&v()}function y(){e()&&s()}window.addEventListener("blur",b),window.addEventListener("focus",y),window.addEventListener("pagehide",b),window.addEventListener("pageshow",y),document.addEventListener("visibilitychange",()=>document.hidden?b():y()),f.addEventListener("change",b,!0),Re("tools").addEventListener("click",b),Re("confirmClear").onclick=()=>{u.on||(a.confirm(x()),s())},Re("enableBeam").onclick=()=>{u.on||(a.enabled?a.enabled=!1:a.enable(x()),s())},Re("startBeam").onclick=()=>u.start(),Re("stopBeam").onclick=()=>u.stop(),Re("cameraFault").onclick=()=>{e()&&(c?c=!1:a.toggleCameraFault(),v())};function _(I,F){Re("request").textContent="Control \xB7 "+I,Re("reply").textContent=F,o.intercom()}Re("intercomCheck").onclick=()=>_("Radio check.",a.staffInside?"Staff \xB7 I\u2019m in the vault.":"Vault station \xB7 Signal received."),Re("staffCall").onclick=()=>{!e()||!a.changeOccupancy(f.checked)||(a.staffInside?_("Please enter the vault.","Staff \xB7 Inside, by the couch."):_("Please exit the vault.","Staff \xB7 Back in the corridor."),v())};function S(I){a.stops.has(I)||o.emergency(I),a.emergencyStop(I),v()}for(let I of h){let F=I.dataset.emergency;I.onclick=()=>{if(!(F==="console"?!p():!m())){if(!a.stops.has(F))return S(F);a.release(F),s()}}}document.addEventListener("keydown",I=>{I.key!=="F8"||I.repeat||I.ctrlKey||I.altKey||I.metaKey||Re("dialog").open||!p()&&!m()||(I.preventDefault(),S(p()?"console":"vault"))}),Re("resetStop").onclick=()=>{p()&&a.resetRequired&&a.resetStop()&&s()};function P(){let I=e();if(!i()&&Re("watch").hidden)return;document.body.classList.toggle("atDelivery",I),Re("watch").hidden=!I,I||a.setCameras(!1);for(let N of h){N.hidden=N.dataset.emergency==="vault"&&!m();let q=a.stops.has(N.dataset.emergency);N.textContent=q?"Release "+N.dataset.emergency+" stop":"Emergency stop",N.setAttribute("aria-pressed",q)}if(!p())return;let F=Re("consoleLamp");if(F.textContent=a.resetRequired?"Stop latched":u.on?"Beam on":a.enabled?"Enabled":"Beam off",F.classList.toggle("warning",a.resetRequired||u.on),F.classList.toggle("armed",a.enabled&&!u.on),Re("resetStop").hidden=!a.resetRequired,Re("resetStop").disabled=!!a.stops.size,Re("doorLabel").textContent=f.checked?"Door open":"Door closed",!I)return;let B=x();Re("cameraFault").textContent=c?"Retry cameras":a.cameraFault?"Restore camera B":"Test camera loss",Re("staffCall").disabled=!B.open,Re("staffCall").textContent=a.staffInside?"Request exit":"Call staff inside",Re("staffCall").title=B.open?"":"Open the door to move staff",Re("watch").classList.toggle("signalLost",a.cameraFault),Re("watch").classList.toggle("waiting",c||!a.camerasReady&&!a.cameraFault),Re("feedState").textContent=c?"Offline":a.cameraFault?"B offline":a.camerasReady?"Live":"Standby",Re("confirmClear").disabled=!!a.roomBlock(B)||a.checked,Re("confirmClear").textContent=a.checked?"Room checked":"Confirm room clear",Re("enableBeam").disabled=!!a.enableBlock(B)||u.on,Re("enableBeam").textContent=a.enabled?"Disarm":"Enable beam",Re("equipmentStatus").textContent=B.error||"Equipment ready",Re("equipmentStatus").classList.toggle("issue",!!B.error)}return{exposure:u,check:l,sync:P,interrupt:b,disarm(){a.enabled=!1},reset(){a=new go,c=!1,Re("request").textContent="Control \xB7 Standby",Re("reply").textContent="Open the door to invite staff."},get monitor(){return{staffInside:a.staffInside,enabled:a.enabled,consoleStop:a.stops.has("console"),vaultStop:a.stops.has("vault")}},get cameras(){return!e()||g()||c?null:a.cameraFault?[d[0],null]:d},cameraStatus(I){I!==a.camerasReady&&(c=I===null,a.setCameras(!!I),v())}}}function Za({ball:i,laser:e},t,n="qaGrid"){let r=Math.max(5,...i.map(Math.abs),...e.map(Math.abs)),s=Math.ceil(r/5),o=c=>10*c/s;function a(c,l,u,d){let h=o(e[0]),f=-o(e[u]);return`<g transform="translate(${d} 80)">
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
  </svg>`}var Nr=[-68,-12,126],Ja=[-60,30],kg=new M(0,1,0);function xo(i){return new M(...Nr).applyAxisAngle(kg,i.rot*re)}function Ld(i,e){let t=xo(e),n=Math.hypot(t.x-i.x,t.z-i.z),r=i.x*Math.cos(e.rot*re)-i.z*Math.sin(e.rot*re);return{point:t,distance:n,near:n<=110&&r<=Nr[0]+10}}function Dd(i){let{name:e,distance:t}=rr(i);return Number.isFinite(t)?{name:e,distance:t,slabs:i.objects.slabs?On(i):null,x:i.x,y:i.y,z:i.z,rot:i.rot,gantry:i.g}:null}function Fd(i,e){let t=new Map;for(let n of i){if(n.gantry%360||n.name!==at.slabs[0])continue;Math.abs(n.distance-100)<1e-7&&t.set(n.slabs,n);let r=t.get(n.slabs);if(r&&Math.abs(n.distance-105)<1e-7&&Math.abs(r.z-n.z-5)<1e-7)return 2}return(e==null?t.size:t.has(e))?1:0}function Ud(i){return["reading,surface,gantry_deg,couch_yaw_deg,couch_x_cm,couch_y_cm,couch_z_cm,geometric_odi_cm,slab_count",...i.map(({name:e,gantry:t,rot:n,x:r,y:s,z:o,distance:a,slabs:c},l)=>[l+1,e,t,n,r,s,o,a.toFixed(4),c??""].join(","))].join(`\r
`)+`\r
`}var Vt=i=>i.toFixed(1),L=i=>document.getElementById(i);function Ng(i,e){if(i===2)return"Compare both distances in Notes. Did SAD change?";let t=i?105:100;return Math.abs(e-t)<1e-7?i?"Record the new distance of 105.0 cm.":"Record 100.0 cm over solid water.":(e<t?"Lower":"Raise")+" the couch to reach "+Vt(t)+" cm."}function kd(i,e,t){let n=e(t("exportODI","Download CSV"),t("clearODI","Clear notes"));return`<p>The optical distance indicator (ODI) measures from the source to the first surface on the central axis. Record a reading from the pendant or Laboratory \u2192 Couch.</p>
    <p>With the gantry overhead and solid water on the couch, record 100.0 cm. Lower the couch 5 cm and record again. Which distance stayed fixed, SAD or ODI?</p>
    ${i.length?n:"<p>No readings yet.</p>"}
    <table id="odiNotes">
      <thead><tr><th>Surface</th><th>Gantry</th><th>Slabs</th><th>Z (cm)</th><th>ODI (cm)</th></tr></thead>
      <tbody>${i.map(r=>`<tr><td>${r.name}</td><td>${Vt(r.gantry)}\xB0</td>
        <td>${r.slabs??"\u2014"}</td><td>${Vt(r.z)}</td><td>${Vt(r.distance)}</td></tr>`).join("")}</tbody>
    </table>`}var Bd={pendant:"pendant",door:"door",shelf:"storage",console:"console",hall:"corridor",atrium:"atrium",maze:"maze"},Nd={carried:"Carrying BB",shelf:"BB in storage",couch:"BB on couch"},_s=i=>L(i+"Target");function Og(i,e,t,n){let r=Object.keys(e.carried).map(o=>St[o].label),s=[["pendant","vault","01 \xB7 Vault","Couch pendant"],["maze","maze","Maze","Turn toward exit"],["door","access","Access door",t?"Open":"Closed"],["hall","hall","Staff corridor","Directory"],["shelf","storage","02 \xB7 Storage","Equipment rack"],["console","control","03 \xB7 Control","Delivery console"]];return`<p>${Oa[i]} \xB7 ${Nd[an(e)]} \xB7 Beam off</p>
    ${r.length?"<p>On cart \xB7 "+r.join(" \xB7 ")+"</p>":""}
    <div class="workspaceMap">
      <button data-stop="atrium" aria-current="${i==="atrium"?"location":"false"}" style="--accent:#a8e7ba"><strong>Staff atrium</strong><small>Tree bench</small></button>
      <button data-stop="rounds" style="--accent:#f3ce91"><strong>Lounge \xB7 Rounds board</strong></button>
      ${Bt.map(o=>`<button data-stop="${o.id}" aria-current="${i===o.id?"location":"false"}" style="--accent:${o.accent}"><strong>${o.number} \xB7 ${o.name}</strong><small>${o.action}</small></button>`).join("")}</div>
    <div class="floorPlan">${s.map(([o,a,c,l])=>`<button data-stop="${o}" aria-current="${i===a?"location":"false"}"><strong>${c}</strong><small>${l}</small></button>`).join("")}</div>
    <p>Select a station for assisted travel or walk there. At a closed door, click the marker or press ${n.toUpperCase()} to open it. Continue on foot or select the destination again.</p>
    <p>This fictional staff area illustrates access and sightlines. The door interlock is illustrative. No shielding calculation or clinical delivery is simulated.</p>`}function Od({shift:i,audio:e,walk:t,state:n,pause:r,refresh:s,rebuild:o,edit:a,notes:c,modal:l,transfer:u,equipment:d,restoreKit:h,record:f,log:p,review:m,water:g}){let x=L("pendant"),v=L("scene"),b=L("consolePanel"),y=L("activity"),_=L("door"),S=L("doorStatus"),P=["pendant","door","shelf","console"],I={vault:"pendant",maze:"door",hall:"door",storage:"shelf",control:"console"};for(let{id:A,name:G}of[...Bt,{id:"rounds",name:"Rounds board"}]){let he=_s("console").cloneNode(!0);he.id=A+"Target",_s("console").after(he),P.push(A),I[A==="rounds"?"atrium":A]=A,Bd[A]=G}let F=L("pendantZ"),B=x.querySelectorAll("[data-jog]"),N=x.querySelectorAll("[data-guide]"),[q,C]=Ja;F.min=q,F.max=C;let T=!1,D="",Z="",z="",H="pendant",E=null,V=null,K=!1,Le=v.getAttribute("aria-label"),Ve=()=>Ur(t.pose.x,t.pose.z),pt=()=>an(n()),fe=()=>y.value==="assembly",U=new Wa,O=()=>y.value==="wl",Pe=()=>O()||ne(),ne=()=>y.value==="water"||fe(),ie=()=>z==="rack"||z==="bench",ee=new ho,$=Cd({shift:i,modal:l,state:n,waterLab:()=>X.dosimetry(),blocked:()=>D,choose(){y.value="bb",E=V=null,K=!1,s()}}),ge=mo(),De=Jc(),le=ud({modal:l,water:g,shift:i,state:n,review:()=>X.dosimetry()}),X={meter:le.open,office:$.open,dosimetry:()=>Sd(ee,l,n(),g,i,le.open,()=>{y.value="assembly",se="",T?s():we(!0)}),planning:()=>Ad(De,l,n,o,i),simulation:()=>Ed(ge,l,s,i)},oe=new Ia,ce=Jf(i,l,X,A=>t.approach(A),oe,()=>{l("Afternoon \xB7 Measure a field profile",`
      <section class="study"><small>Sam \xB7 Dosimetry lab</small>
      <p>Use a connected, centered chamber in a full, level tank at 100 cm SSD. Use zero couch and collimator angles and retracted leaves.</p>
      <p>In Control choose Field survey at 5 cm. Use the next X button for a 10 \xD7 10 cm square. Each move changes the couch position. Enable and start each sample separately.</p>
      <p>Review the 50% width and the 80\u201320% penumbra on each side. Save the results to your shift. Return X to 0 before a depth measurement.</p>
      <button class="action" id="profileStart">Select water exposure</button>
      <button class="border" id="profileReview" ${g.logs.survey.length?"":"disabled"}>Review survey</button></section>`),L("profileStart").onclick=()=>{y.value="water",se="survey",L("dialog").close(),s()},L("profileReview").onclick=()=>g.review("survey")});L("shiftLog").onclick=ce.open,L("cartButton").onclick=()=>{let A=n(),G=Object.keys(A.carried).sort((he,xt)=>St[he].code.localeCompare(St[xt].code));z||!G.length||(l("Equipment cart",`<section class="study" id="cartContents">
      <small>${G.length} on cart \xB7 Bay numbers</small>
      ${G.map(he=>"<p>"+St[he].code+" \xB7 "+St[he].label+(he==="slabs"?" \xB7 "+On(A)+" plates":"")+"</p>").join("")}
      <p>${t.cart()?"The cart follows you. Turn or look down to see the handle while walking.":"Cart tucked away. Step into a wider space to see it."}</p>
      <p class="muted">Use the rack to return cases or the pendant to unload. Close views move the cart out of sight.</p>
    </section>`),s())};let be=L("staffTarget"),J=L("visitorTarget"),te=L("roomButton");J.onclick=()=>{!J.hidden&&oe.visit&&!z&&ce.talk(oe.visit.home)},te.onclick=()=>{if(!T||z||D)return;let A=Ve();if(Ne[A])return Md(A,oe,t.pose,l,s);let G=Yc(t.pose);G&&(oe.toggleDoor(G.id,t.pose)||(L("walkInfo").textContent="Clear the doorway first"),s())};let Q=!1;L("startShift").onclick=()=>{L("tools").click(),z&&Se("",!1);let A=!Q;if(A&&t.startShift(),we(!0),!A){let G=vs("office",t.pose.x,_.checked);if(t.approach("office"),G==="door"){l("Vault door closed","<p>Open the vault door with the interaction key or door prompt, then choose Studio \u2192 Start shift in Physics again.</p>");return}}i.onHandoff=G=>oe.send(G)},be.onclick=()=>{!D&&!z&&!be.hidden&&ce.talk(Ve())},L("studies").onclick=()=>{L("tools").click(),l("Phantom workstations",'<div class="study"><p>Open an experiment directly or visit its room in Department.</p>'+Bt.slice(1).map(A=>'<button class="border" data-study="'+A.id+'">'+A.name+" \xB7 "+A.action+"</button>").join("")+'<button class="border" data-study="meter">Instrument bench \xB7 Bias and polarity</button></div>');for(let A of document.querySelectorAll("[data-study]"))A.onclick=X[A.dataset.study]},L("workBoard").onclick=()=>ee.active&&fe()?X.dosimetry():$.open(),L("recenterBB").onclick=()=>{z==="pendant"&&!D&&$.job?.recenter(n())&&o()};let ue=new Ba,xe=()=>({setup:n(),meter:g.meter,activity:y.value,comparison:se,returned:K});function Fe(A){if(D||!ie())return;let G=ue.move(xe(),A);G&&(y.value=G.activity,se=G.comparison,K=G.returned,V=G.setup.objects.bb,ke.message="",h(G.setup,G.meter))}L("kitUndo").onclick=()=>Fe(!1),L("kitRedo").onclick=()=>Fe(!0);let He=Pd(gt,(A,G)=>{z!=="bench"||D||(ue.save(xe()),Object.hasOwn(Rt,A)&&(ke.message=""),a(A,G))});function Je(A){let G=L(A);G.className="stackControl",G.innerHTML='<button aria-label="Remove one slab">\u2212</button><output></output><button aria-label="Add one slab">+</button>';let[he,xt]=G.querySelectorAll("button");function Ae(ut){D||z!==(A==="kitStack"?"bench":"pendant")||!n().objects.slabs||(z==="bench"&&ue.save(xe()),a("slabs",On(n())+ut))}return he.onclick=()=>Ae(-1),xt.onclick=()=>Ae(1),ut=>{if(G.hidden=!ut.objects.slabs||A==="kitStack"&&z!=="bench",G.hidden)return;let pn=On(ut);G.querySelector("output").textContent=pn+" \xD7 2 cm \xB7 "+2*pn+" cm",he.disabled=pn<=1,xt.disabled=pn>=cs(ut)}}let mt=Je("pendantStack"),$e=Je("kitStack");function gt(A,G){function he(){D||!T||!ie()||z==="bench"&&!fe()||(z==="rack"?co(n(),A)!==G:!uo(n(),A).includes(G))||(ue.save(xe()),z==="rack"&&(A==="bb"&&(K=G==="return"&&!!E),G==="take"&&!fe()&&!(O()&&A==="bb")&&(y.value=A==="bb"?"bb":"assembly")),A==="bb"&&["take","place"].includes(G)&&(E=V=null),ke.message="",A==="water"&&["place","prepare"].includes(G)&&(se=""),d(A,G))}let xt=["slabs","bb"].find(Ae=>n().objects[Ae]);if(G!=="place"||!xt||A==="ruler")return he();l("Replace the couch setup?","<p>Return "+St[xt].label+" to storage and place "+St[A].label+' on the couch. Keep your readings.</p><div class="row"><button id="replaceBase">Replace</button><button id="keepBase">Cancel</button></div>'),L("keepBase").onclick=()=>L("dialog").close(),L("replaceBase").onclick=()=>{L("dialog").close(),he()}}let se="";function Dt(A){return O()?qc(A):fe()&&!ft(A)?kc(A):se==="survey"?hs(A).error:se==="pair"?gs(A).error:rn(A,Ge(A)).error}let Zt=()=>T&&z==="console"&&Pe()&&!D,ze=Id({station:()=>z,operating:Zt,refresh:s,audio:e,pose:()=>t.pose,equipmentError:()=>Dt(n()),acquire(){if(O())return U.acquire(n(),f);let A=g.acquire(se);return A&&fe()&&ee.active&&(se==="pair"?ee.observe(n(),"pair",g.logs.pairs.at(-1)):!se&&g.meter&&ee.observe(n(),"charge",g.logs.exposures.at(-1))),A}}),{exposure:ke,check:Dn,interrupt:Xt}=ze;L("waterLog").onclick=L("consoleReview").onclick=()=>O()?m():g.review(se);let qt=()=>Zt()&&ne()&&!ke.on;L("consoleSurvey").innerHTML=Dc(),L("consoleSurvey").onchange=A=>{let G=A.target;if(!qt()||se!=="survey"||(ze.disarm(),!G.validity.valid))return s();ke.message="",a(G.dataset.survey,+G.value)},L("nextProfile").onclick=()=>{if(!qt()||se!=="survey")return;let A=Ic(g.logs.survey)??0;ze.disarm(),ke.message="",a("width",10),a("position",A)},L("consoleMU").max=g.maxMU,L("consoleMode").onchange=A=>{if(!qt())return s();ze.disarm(),ke.message="",se=["pair","survey"].includes(A.target.value)?A.target.value:"",se?s():g.setMeter(A.target.value==="charge")};for(let[A,G]of[["consoleDepth","depth"],["consoleMU","mu"],["consoleDrift","refDrift"]])L(A).onchange=he=>{let xt=he.target;if(!qt()||(ze.disarm(),!xt.validity.valid||!Number.isFinite(xt.valueAsNumber)))return s();ke.message="",a(G,xt.valueAsNumber)};let Mt=L("ballAngle");for(let A of bs)Mt.add(new Option(A+"\xB0",A));Mt.onchange=()=>{if(!O()||z!=="console"||ke.on||D||!bs.includes(+Mt.value))return s();ze.disarm(),ke.message="",a("g",+Mt.value)},L("prepareBall").onclick=()=>{z!=="pendant"||!O()||D||vd(l,A=>{z!=="pendant"||!O()||D||!gd(n(),A)||(U.reset(),ke.message="",L("dialog").close(),o())})},L("waterPreset").onclick=()=>{z!=="pendant"||D||(l("Set up water scan?",'<p>Replace the couch setup with the tank and chamber, set gantry to 0\xB0, align the surface and set the chamber to 5 cm. Keep field settings and saved readings.</p><div class="row"><button id="placeTank">Set up tank</button><button id="cancelTank">Cancel</button></div>'),L("cancelTank").onclick=()=>L("dialog").close(),L("placeTank").onclick=()=>{L("dialog").close(),ke.message=se="",g.setup()})};function Me(){Z="",be.hidden=J.hidden=te.hidden=!0;for(let A of P)_s(A).hidden=!0}function Se(A,G=!0){if(Xt(),ue.clear(),z=A,t.hold(A,G),He.show(ie()),x.hidden=A!=="pendant",b.hidden=A!=="console",document.body.classList.toggle("operating",!!A),Me(),A){let he=ie()?He.panel:A==="pendant"?x:b;he.scrollTop=0,A==="console"&&(L("watch").scrollTop=L("desk").scrollTop=0),(A==="console"?L("leaveConsole"):he.querySelector("button")).focus({preventScroll:!0})}else v.focus({preventScroll:!0});s()}function we(A){T!==A&&(A&&(r(),Q=!0),z&&Se("",!1),T=A,Me(),L("departmentHud").hidden=!A,document.body.classList.toggle("department",A),L("labMode").setAttribute("aria-pressed",!A),L("departmentMode").setAttribute("aria-pressed",A),v.setAttribute("aria-label",A?"Department. Walk or select a station on the map. Press "+t.interact.toUpperCase()+" to interact.":Le),t.department(A),s())}function st(){t.inDoorway||_.click()}function kt(A){if(!(!T||z||!A||D&&A!=="door")){if(A==="visitor")return J.click();if(A==="suiteDoor")return te.click();if(A==="staff")return be.click();if(A!==Z&&!_s(A).classList.contains("near"))return t.approach(A);if(A==="door")return st();if(A==="rounds")return ce.board();if(X[A])return X[A]();if(A==="shelf")return Se("rack");if(fe()&&A==="pendant")return Se("bench");A==="console"&&!Pe()&&(y.value=Ge(n())?"water":"bb"),Se(A)}}L("labMode").onclick=()=>we(!1),L("departmentMode").onclick=()=>we(!0),L("approach").onclick=()=>{Z==="door"&&vs(H,t.pose.x,_.checked)==="door"?st():t.approach(H)},L("leaveKit").onclick=L("putDown").onclick=L("leaveConsole").onclick=()=>Se(""),L("consoleDoor").onclick=st,L("tripLog").onclick=()=>m(),y.onchange=()=>{ke.message="",z?Se(""):s(),v.focus({preventScroll:!0})},L("map").onclick=()=>{l("Department map",Og(Ve(),n(),_.checked,t.interact));for(let A of document.querySelectorAll("[data-stop]"))A.onclick=()=>{L("dialog").close(),t.approach(A.dataset.stop)}};for(let A of P)_s(A).onclick=()=>kt(A);L("bbTransfer").onclick=()=>{if(!(z!=="pendant"||D)){if(O()||(y.value="bb"),pt()==="couch")u("collect");else if(pt()==="carried"){let A=$.job&&!$.job.after?$.job:null;l(A?"Load the reported setup?":"Place BB at isocenter?",(A?"<p>Replace the couch setup and laser offsets with the reported 5 mm mismatch. Start a fresh comparison and keep your QA log.</p>":"<p>Replace the current couch setup and center the BB. Keep the laser offsets and all saved readings.</p>")+'<div class="row"><button id="placeBB">Place BB</button><button id="cancelBB">Cancel</button></div>'),L("cancelBB").onclick=()=>L("dialog").close(),L("placeBB").onclick=()=>{L("dialog").close(),E=V=null,u("place",A)}}}},L("consoleRecord").onclick=()=>{if(z!=="console"||D)return;let A=f();A&&($.job?.observe(n()),E=A,V=n().objects.bb,s())},document.addEventListener("keydown",A=>{!T||A.repeat||A.ctrlKey||A.metaKey||A.altKey||L("dialog").open||(A.key==="Escape"&&z&&(A.preventDefault(),Se("")),A.key.toLowerCase()===t.interact&&!A.target.matches?.("input,select,textarea")&&(z?Se(""):kt(Z)))});for(let A of B)A.onclick=()=>{a("z",et(n().z+Number(A.dataset.jog),q,C))};for(let A of N)A.onclick=()=>{let G=A.dataset.guide;a(G,!n()[G])};F.onchange=()=>{Number.isFinite(F.valueAsNumber)&&a("z",et(F.valueAsNumber,q,C)),F.value=Vt(n().z)};function Zn(A){let G=Ge(A),he=ke.on;if(L("ballControls").hidden=!O(),L("waterControls").hidden=O(),O()&&(Mt.value=A.g,Mt.disabled=he,L("ballTable").innerHTML=U.table(A,p)),L("consoleMode").value=se||(g.meter?"charge":"signal"),L("consoleMUrow").hidden=!!se||!g.meter,L("driftRow").hidden=se!=="pair",L("consoleDrift").value=Vt(A.refDrift??0),L("consoleDrift").disabled=he||!A.objects.water?.detector,L("consoleSurvey").hidden=se!=="survey",L("nextProfile").hidden=se!=="survey",!O()&&se==="survey"){Da(L("consoleSurvey"),A,he);let ut=Ic(g.logs.survey);L("nextProfile").disabled=he||!G||!!A.rot,L("nextProfile").textContent=ut==null?"Return to 10 \xD7 10 \xB7 X = 0":"Set 10 \xD7 10 \xB7 Next X = "+Vt(ut)+" cm"}L("consoleMU").value=g.mu,L("consoleDepth").value=G?.depth==null?"":Vt(G.depth),L("consoleDepth").disabled=he||!G,L("consoleMode").disabled=L("consoleMU").disabled=he;let xt=Dn();L("startBeam").disabled=!!xt,L("startBeam").hidden=he,L("stopBeam").hidden=!he,L("waterGuide").hidden=!fe()||!ee.active,L("waterGuide").hidden||(L("waterGuide").textContent=ee.next(A)[1]),L("conditions").textContent=nu(A)?"Simulated \xB7 "+nu(A):"",L("tankMonitor").textContent=G?"Water SSD "+(G.ssd==null?"\u2014":Vt(G.ssd)+" cm")+" \xB7 Gantry "+Vt(A.g)+"\xB0":"No water setup",L("exposureStatus").textContent=he?"Simulated beam on":xt||"Beam off \xB7 Door closed",L("exposureResult").textContent=ke.message;let Ae=O()?p.length:g.count(se);L("consoleReview").disabled=!Ae||he,L("consoleReview").textContent="Review "+Ae}function hn(A){if(L("delivery").hidden=!Pe(),L("laserStation").hidden=Pe(),L("stationTitle").textContent=O()?"Winston\u2013Lutz \xB7 mm":ne()?"Delivery \xB7 Water phantom":"Room laser check",L("consoleDoor").textContent=_.checked?"Close door":"Open door",Pe())return Zn(A);L("laserBrief").hidden=!$.job,$.job&&(L("jobReadings").innerHTML=tu($.job),L("jobNext").textContent=$.job.next(A)[1]);let G=Vn(A),he=G&&A.laser&&!D;L("consoleViews").innerHTML=G?Za(G,A.laser,"consoleGrid"):"",L("consoleDistance").textContent=he?Vt(G.distance)+" mm":"\u2014",L("consoleVector").textContent=G?A.laser?"Laser \u2212 BB (X, Y, Z) \xB7 "+G.residual.map(Vt).join(" / ")+" mm":"Room lasers are off. Turn them on at the pendant.":"Place the BB on the couch first.",L("consoleRecord").disabled=!he,L("consoleSaved").textContent=E?"Saved to QA log \xB7 "+Vt(E.metrics["Distance (mm)"])+" mm":"Esc to leave console"}function pr(A,G,he){if(D=he,L("studies").disabled=!!D||!!z,ke.on&&Dn())return Xt();ze.sync(),document.body.classList.toggle("beamOn",ke.on),L("beamStatus").textContent=ke.on?"Simulated beam on":"Beam off",y.disabled=ke.on;let xt=Number.isFinite(A)&&!D;for(let Pi of document.querySelectorAll("[data-act=saveODI]"))Pi.disabled=!xt;for(let Pi of document.querySelectorAll(".noteCount"))Pi.textContent=c.length;if(!T)return;let Ae=n(),ut=pt();E&&(!p.includes(E)||Ae.objects.bb&&Ae.objects.bb!==V)&&(E=V=null),(ut!=="shelf"||!E)&&(K=!1);let pn=Fd(c,On(Ae)),Ci=Ae.g%360===0&&G===at.slabs[0],Ri=y.value==="bb",di=ne()&&Ge(Ae)?ke.on?["Beam on","Simulated exposure in progress. Stop to interrupt.","console"]:["Delivery",z==="console"?Dn()||"Start the simulated beam to log a reading.":"Leave the vault and use the delivery console in Control.","console"]:["Setup","Use the pendant to set up the water phantom and chamber.","pendant"],Ps=se&&(z==="console"||!Dt(Ae)),Ce=fe()&&(ee.active?ee.next(Ae):!Ps&&Na(Ae)),vt=Ri&&$.job;L("workBoard").textContent=ee.active&&fe()?"Notebook \xB7 Water QA":$.job?"Notebook \xB7 Morning QA":"Work board";let Xr=Object.keys(Ae.carried).length;L("cartButton").hidden=!!z||!!D||!Xr,L("cartButton").textContent="Cart \xB7 "+Xr,L("shiftLog").hidden=L("workBoard").hidden=!!z||!!D;let[Fn,mr,gr]=O()&&U.next(Ae,p)||vt&&vt.next(Ae)||Ce||(ne()?di:Ri?sd(ut,E,K,Ae.laser):[Ci?["1 of 2","2 of 2","Recorded"][pn]:"Explore",Ci?Ng(pn,A):"Explore this setup or select solid water with the gantry overhead in Laboratory.","pendant"]);H=gr,L("taskStage").textContent=D?"Inspection":Fn,L("taskHint").textContent=D||mr,L("bbStatus").textContent=fe()?Object.keys(Ae.carried).length+" on cart":Nd[ut],L("waterLog").hidden=!ne()||!!D;let Po=g.count(se);if(L("waterLog").disabled=!Po||ke.on,L("waterLog").textContent="Review "+Po,L("waterPreset").hidden=y.value!=="water",L("tripLog").hidden=!(Ri||O())||!!D||ke.on,L("tripLog").textContent="QA log "+p.length,L("vaultTask").querySelector("[data-act=odiBook]").hidden=Ri||Pe(),L("approach").hidden=!!D,ie()&&($e(Ae),L("kitUndo").disabled=!ue.past.length,L("kitRedo").disabled=!ue.future.length),z==="rack"&&!fe())return He.sync(Ae,z,D||(O()?mr:"Select a case or use the list. Take the BB for the laser check or other equipment for manual setup."));if(ie())return He.sync(Ae,z,D||(gr==="pendant"&&z==="rack"?"Kit ready. Leave the rack and go to the couch.":gr==="console"?"Ready. Leave the vault and use the control console.":mr));if(z==="console")return hn(Ae);if(z!=="pendant")return;mt(Ae),L("recenterBB").hidden=!(vt&&vt.before&&Ae.objects.bb?.morningCheck),L("prepareBall").hidden=!O()||ut==="shelf",L("bbTransfer").hidden=ut==="shelf"||ne()||O()&&ut==="carried",L("bbTransfer").textContent=ut==="carried"?"Place BB on couch":"Collect BB from couch",L("pendantODI").textContent=xt?Vt(A)+" cm":"\u2014",L("hitSurface").textContent=(G||"No surface on axis")+" \xB7 SAD "+Vt(Ke)+" cm",document.activeElement!==F&&(F.value=Vt(Ae.z));for(let Pi of B)Pi.disabled=+Pi.dataset.jog<0?Ae.z<=q:Ae.z>=C;for(let Pi of N)Pi.setAttribute("aria-checked",Ae[Pi.dataset.guide]);let Io=c.at(-1);L("recordStatus").textContent=Io?"Last saved \xB7 "+Vt(Io.distance)+" cm":"Esc to put down"}function Ei(A){if(!T)return;let G=t.pose,he=Ve(),xt=n(),Ae=(Ce,vt)=>{Ce.textContent!==vt&&(Ce.textContent=vt)};if(Ae(L("vaultTask").querySelector(".zone"),Oa[he]),Ae(S,t.inDoorway?"Clear doorway":_.checked?"Door open":"Door closed"),ie())return He.draw(A);if(z)return;Z="";let ut=v.clientWidth,pn=v.clientHeight,Ci=he==="atrium"&&Yc(G);te.hidden=!!D||!Ne[he]&&!Ci,te.hidden||(Ae(te,Ci?(oe.closed.has(Ci.id)?"Open ":"Close ")+Ci.name+" door":"Room controls"),Ci&&oe.closed.has(Ci.id)&&(Z="suiteDoor"));let Ri=1/0;for(let Ce of P){let vt=_s(Ce);if(I[he]!==Ce||D&&Ce!=="door"||Ce==="door"&&t.inDoorway){vt.hidden=!0;continue}let Xr=Ce==="pendant"?Ld(G,xt):null,Fn=Xr?.point??Ze[Ce].clone(),mr=Math.hypot(Fn.x-G.x,Fn.z-G.z),gr=Xr?Xr.near:mr<=(Ne[Ce]?245:Ce==="console"||Ce==="rounds"?185:135);if(Ce==="rounds"&&mr>370){vt.hidden=!0;continue}if(Fn.project(A),vt.hidden=Math.abs(Fn.x)>=1||Math.abs(Fn.y)>=1||Math.abs(Fn.z)>=1,vt.hidden)continue;gr&&(Z=Ce,Ri=Math.hypot(Fn.x,Fn.y)),vt.style.left=et((1+Fn.x)*ut/2,98,ut-98)+"px",vt.style.top=et((1-Fn.y)*pn/2,60,pn-12)+"px",vt.classList.toggle("near",gr);let Po=Ne[Ce]?.action??{pendant:fe()?"Set up equipment":"Use pendant",door:_.checked?"Close door":"Open door",shelf:"Open rack",console:"Use console",rounds:"Today\u2019s rounds"}[Ce],Io=Ne[Ce]?.name??{pendant:"Couch pendant",door:"Vault door",shelf:"Equipment rack",console:"Console",rounds:"Rounds board"}[Ce];Ae(vt.lastElementChild,gr?Po:Io+" \xB7 "+Vt(mr/100)+" m")}let Wr=!D&&Zf(he,oe);if(be.hidden=!0,Wr&&Math.hypot(Wr.point.x-G.x,Wr.point.z-G.z)<335){let Ce=Wr.point.project(A);if(Math.abs(Ce.x)<1&&Math.abs(Ce.y)<1&&Math.abs(Ce.z)<1){let vt=Math.hypot(Ce.x,Ce.y)<Ri;vt&&(Z="staff",Ri=Math.hypot(Ce.x,Ce.y)),be.hidden=!1,be.classList.toggle("near",vt),be.style.left=et((1+Ce.x)*ut/2,68,ut-68)+"px",be.style.top=et((1-Ce.y)*pn/2+36,58,pn-40)+"px",Ae(be.lastElementChild,"Talk to "+Wr.name)}}J.hidden=!0;let di=oe.visit;if(di&&!D&&Ur(di.x,di.z)===he&&Math.hypot(di.x-G.x,di.z-G.z)<335){let Ce=new M(di.x,-15,di.z).project(A);if(Math.abs(Ce.x)<1&&Math.abs(Ce.y)<1&&Math.abs(Ce.z)<1){let vt=Math.hypot(Ce.x,Ce.y)<Ri;vt&&(Z="visitor",be.classList.remove("near")),J.hidden=!1,J.classList.toggle("near",vt),J.style.left=et((1+Ce.x)*ut/2,68,ut-68)+"px",J.style.top=et((1-Ce.y)*pn/2+36,58,pn-40)+"px",Ae(J.lastElementChild,"Talk to "+ps[di.home][0])}}L("departmentHud").classList.toggle("talkingRange",Z==="staff"||Z==="visitor");let Ps=vs(H,G.x,_.checked);Ae(L("approach"),Ps==="door"&&Z==="door"?"Open door":"Go to "+(fe()&&Ps==="pendant"?"couch":Bd[Ps]))}function Co(){we(!1),ze.reset(),U.reset(),oe.reset(),i.reset(),i.onHandoff=null,Q=!1,le.reset(),$.reset(),ee=new ho,Object.assign(ge,mo()),Object.assign(De,Jc()),V=E=null,K=!1,se="",y.value="odi",ke.message=""}function Ro(A){if(!T||z||document.hidden||L("dialog").open)return!1;let G=Ve(),he=oe.advance(G,t.pose,A),xt=(Ne[G]||G==="atrium")&&oe.advanceVisit(t.pose,A);return he||xt}return{draw:Ei,sync:pr,reset:Co,advanceStaff:Ro,interrupt:Xt,cameraStatus:ze.cameraStatus,get cameras(){return ze.cameras},get monitor(){return{...ze.monitor,simulation:ge,routes:oe,shiftMinutes:i.minutes,lastCharge:g.logs.exposures.at(-1)?.charge}},get beamOn(){return ke.on},get active(){return T}}}function zd(i,e,t,n){return`<section><details id="detectorPanel" ${i.objects.water.detector?"open":""}>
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
  </details></section>`}function Vd(i,e,t){let n=document.getElementById("detectorPanel"),r=m=>document.getElementById(m),s=i.objects.water.detector,{error:o,projection:a,depth:c,raw:l,reference:u,corrected:d}=gs(i),h=(m,g,x)=>{let v=n.querySelector('[data-act="'+m+'"]');v.disabled=g,x&&(v.textContent=x)};h("attachRef",e,s?"Remove":"Mount detector"),h("plugRef",e||!s,s?.connected?"Disconnect":"Connect cable"),h("homeRef",e),h("savePair",e||!!o),h("reviewPairs",!t,"Pairs ("+t+")"),r("refControls").hidden=!s,r("refState").textContent=s?s.connected?a?.open?"In field":"Outside field":"Unplugged":"Optional";let f=o||"Move the chamber in depth. The violet detector stays fixed above the water.";if(r("refHint").textContent!==f&&(r("refHint").textContent=f),!s)return;r("refProjection").textContent=a?a.u.toFixed(2)+" / "+a.v.toFixed(2)+" cm":"\u2014";let p=m=>m==null?"\u2014":m.toFixed(2)+" a.u.";r("refDepth").textContent=c==null?"Moving chamber":"Moving at "+c.toFixed(1)+" cm",r("refMoving").textContent=p(l),r("refFixed").textContent=p(u),r("refCorrected").textContent=p(d)}function Hd(i,e,t){return`<p>Each pair is a snapshot in arbitrary units. Corrected signal = moving signal \xD7 100 \xF7 fixed reference. The CSV includes detector positions in the tank and beam\u2019s-eye view.</p>
    ${t(e("exportPairs","Download CSV"),e("clearPairs","Clear pairs"))}
    <table id="samples" class="paired">
      <thead><tr><th>Depth (cm)</th><th>Change</th><th>Moving</th><th>Fixed</th><th>Corrected</th></tr></thead>
      <tbody>${i.map(n=>`<tr><td>${n.depth.toFixed(1)}</td><td>${n.drift.toFixed(1)}%</td>
        <td>${n.raw.toFixed(2)}</td><td>${n.reference.toFixed(2)}</td><td>${n.corrected.toFixed(2)}</td></tr>`).join("")}</tbody>
    </table>`}function zg(i,e,t){return[i.g,i.c,i.rot,i.x,i.y,i.z,e*60,t*60]}function Vg(i,e,t){if(!i)return null;let n=e.map((o,a)=>Math.abs(o-i[a])),r=Math.max(...n);if(r<1e-6)return null;let s=n.indexOf(r);return{name:s<2?"Head drive":s<6?"Couch drive":"Imager drive",speed:Math.min(1,r/Math.max(1,t)*7)}}function Hg(i,e){if((i.z+140)*(e.z+140)>=0)return!1;let t=(-140-i.z)/(e.z-i.z);return Math.abs(i.x+(e.x-i.x)*t)<85&&i.y+(e.y-i.y)*t<90}function Gd(i,e){let{x:t,y:n,z:r}=e;if(!i.positionX)return i.setPosition(t/100,n/100,r/100);i.positionX.value=t/100,i.positionY.value=n/100,i.positionZ.value=r/100}function Gg(i,e,t){if(!i.forwardX||!i.upX)return i.setOrientation(e.x,e.y,e.z,t.x,t.y,t.z);for(let n of["X","Y","Z"]){let r=n.toLowerCase();i["forward"+n].value=e[r],i["up"+n].value=t[r]}}var Wd={vault:{delay:.045,mix:.16,air:420},maze:{delay:.028,mix:.21,air:290},atrium:{delay:.048,mix:.15,air:430},hall:{delay:.035,mix:.12,air:360},storage:{delay:.017,mix:.07,air:240},simulation:{delay:.034,mix:.12,air:460},planning:{delay:.017,mix:.06,air:340},dosimetry:{delay:.024,mix:.08,air:380},office:{delay:.018,mix:.05,air:320},control:{delay:.021,mix:.06,air:540}};function Wg(i,e,t){return!t&&e.x!==Pt&&i.x<Pt!=e.x<Pt}function Xd(){let i=H=>document.getElementById(H),e=i("sound"),t=i("soundStatus"),n,r,s,o,a,c,l=!1,u=!1,d="vault",h=i("airLevel"),f,p,m,g,x;function v(){let H=Wd[d],E=n.currentTime;f.delayTime.setTargetAtTime(H.delay,E,.025),p.gain.setTargetAtTime(H.mix,E,.04),g?.frequency.setTargetAtTime(H.air,E,.1)}function b(){clearTimeout(c),+h.value||(c=setTimeout(()=>n.suspend().catch(()=>{}),1500))}function y(){if(!e.checked||!n||document.hidden)return;let H=+h.value/100;if(H&&!m){let E=n.createBuffer(1,32e3,16e3),V=E.getChannelData(0);for(let K=0;K<V.length;K++)V[K]=Math.random()*2-1;m=n.createBufferSource(),m.buffer=E,m.loop=!0,g=n.createBiquadFilter(),g.frequency.value=Wd[d].air,x=n.createGain(),x.gain.value=0,m.connect(g),g.connect(x),x.connect(r),m.start()}x?.gain.setTargetAtTime(H*.14,n.currentTime,.06),H&&n.resume().catch(C),b()}h.oninput=y;let _=new Map,S=new M,P=new M,I=new M,F=i("audioCue");function B(H){t.textContent=l?H:H+" \xB7 basic audio",F.textContent=H,F.hidden=!1,clearTimeout(a),a=setTimeout(()=>{F.hidden=!0},800)}function N(H,E,V,K){let Le=n.createOscillator(),Ve=n.createBiquadFilter(),pt=n.createGain(),fe;l&&H!=="Speaker test"&&(fe=n.createPanner(),fe.panningModel="equalpower",fe.refDistance=3,fe.rolloffFactor=.4,fe.connect(r)),pt.gain.value=0,Ve.frequency.value=850,Le.type=E,Le.frequency.value=V,Le.connect(Ve),Ve.connect(pt),pt.connect(fe??r),Le.start(),_.set(H,{osc:Le,filter:Ve,gain:pt,pan:fe,frequency:V,group:K})}function q(){if(clearTimeout(c),clearTimeout(a),s=null,n){for(let{gain:H}of _.values())H.gain.cancelScheduledValues(0),H.gain.value=0;x&&(x.gain.cancelScheduledValues(0),x.gain.value=0),n.suspend().catch(()=>{})}F.hidden=!0,t.textContent=e.checked?"Suspended":"Muted"}function C(H){e.checked=!1,q(),console.warn("MPVL sound initialization failed",H),n?.close().catch(()=>{}),n=m=g=x=null,_.clear(),t.textContent=H.name==="NotAllowedError"?"Playback blocked. Allow audio in your browser and try again.":"Audio unavailable \xB7 "+H.message}function T(H,E,V=0){if(!e.checked||!n||document.hidden)return;clearTimeout(c);let K=n;K.state!=="running"?(t.textContent="Starting audio\u2026",K.resume().then(()=>{n===K&&K.state==="running"&&D(H,E,V)}).catch(C)):D(H,E,V)}function D(H,E,V){if(!e.checked||document.hidden)return;let{osc:K,filter:Le,gain:Ve,pan:pt,frequency:fe,group:U}=_.get(H),O=H==="Speaker test",Pe=O||H==="Check",ne=+i(U).value/100,ie=n.currentTime,ee=!O&&(Hg(S,E)||u&&Wg(S,E,i("door").checked)),$=ee?180:U==="instrumentLevel"?2500:650;if(Le.frequency.setTargetAtTime($,ie,.02),pt&&Gd(pt,E),K.frequency.setTargetAtTime(fe*(1+.6*V),ie,.03),Ve.gain.cancelScheduledValues(ie),Ve.gain.setTargetAtTime(ne*(ee?.12:Pe?.6:.34),ie,.009),Ve.gain.setTargetAtTime(0,ie+(Pe?.75:.1),.035),(H==="Intercom"||H==="Emergency stop")&&(K.frequency.setTargetAtTime(H==="Intercom"?740:290,ie+.18,.01),Ve.gain.setTargetAtTime(ne*.27,ie+.22,.009),Ve.gain.setTargetAtTime(0,ie+.38,.035)),b(),!ne)return B("Raise the "+(U==="instrumentLevel"?"Instruments":"Equipment")+" slider");if(O)return B("Speaker test \xB7 direct output");B(H+" \xB7 "+(S.distanceTo(E)/100).toFixed(1)+" m"+(ee?" \xB7 muffled":""))}e.onchange=()=>{if(!e.checked)return q();try{if(!n){let H=window.AudioContext||window.webkitAudioContext;if(!H)throw new Error("Web Audio is disabled or unsupported.");n=new H;let E=n.listener;l=!!(n.createPanner&&E&&(E.positionX||E.setPosition)&&(E.forwardX&&E.upX||E.setOrientation)),r=n.createGain(),r.gain.value=.45,r.connect(n.destination),f=n.createDelay(.1),p=n.createGain(),p.gain.value=0,r.connect(f),f.connect(p),p.connect(n.destination),N("Head drive","triangle",87,"motorLevel"),N("Couch drive","triangle",66,"motorLevel"),N("Imager drive","triangle",112,"motorLevel"),N("Door","triangle",55,"motorLevel"),N("Connector","triangle",345,"instrumentLevel"),N("Pump","triangle",96,"motorLevel"),N("Placement","sine",175,"motorLevel"),N("Simulated beam on","triangle",535,"instrumentLevel"),N("Intercom","sine",610,"instrumentLevel"),N("Emergency stop","triangle",380,"instrumentLevel"),N("Reading","sine",720,"instrumentLevel"),N("Speaker test","sine",490,"instrumentLevel"),N("Check","sine",490,"instrumentLevel")}v(),y(),Z(),T("Speaker test",new M)}catch(H){C(H)}},i("speakerTest").onclick=()=>{e.checked?T("Speaker test",new M):t.textContent="Enable sound to test"},i("testSound").onclick=()=>{e.checked?T("Check",new M):t.textContent="Enable sound to test"},document.addEventListener("visibilitychange",()=>{document.hidden?q():e.checked&&(t.textContent="Ready",y())});function Z(){l&&(Gd(n.listener,S),Gg(n.listener,P,I))}function z(H,E,V,K,Le,Ve){S.copy(H.position),H.getWorldDirection(P),I.set(0,1,0).applyQuaternion(H.quaternion),u=Ve;let pt=u?Ur(S.x,S.z):"vault";if(pt!==d&&(d=pt,n&&v()),!e.checked||!n||document.hidden)return;Z();let fe=zg(E,V,K),U=Vg(s,fe,Le-o);if(s=fe,o=Le,!U)return;let O=U.name==="Head drive"?Rr(E):U.name==="Couch drive"?new M(0,-10,100).applyMatrix4(ni(E)):new M(0,0,-65);T(U.name,O,U.speed)}return{frame:z,forget(){s=null},odi:H=>T("Reading",xo(H)),reading:H=>T("Reading",bt(H,"chamber")),door:()=>T("Door",Ze.door),equipment(H,E){if(E==="take"||E==="return")return T("Placement",Ze.shelf);let V=H.objects.water?bt(H,"water"):new M;if(["connect","disconnect","plug","unplug"].includes(E))return T("Connector",V,E==="connect"||E==="plug"?1:0);if(E==="fill"||E==="drain")return T("Pump",V,E==="fill"?1:0);T(E==="read"?"Reading":"Placement",V)},transfer:H=>T("Placement",["take","return"].includes(H)?Ze.shelf:new M),intercom:()=>T("Intercom",Ze.console),emergency:H=>T("Emergency stop",H==="console"?Ze.console:new M(-68,-28,130)),beamStart:()=>T("Simulated beam on",Ze.console),consoleReading:()=>T("Reading",Ze.console),placement:H=>T("Placement",bt(H,H.active))}}function Xg(i,e,t,n){let r=new Zs;r.setFromCamera(e,i);let{ray:s}=r;if(Math.abs(s.direction.y)<.035)return null;let o=new ei(new M(0,1,0),-bt(t,n).y),a=s.intersectPlane(o,new M);if(!a)return null;let c=a.applyMatrix4(ni(t).invert());return{x:c.x,y:-c.z}}function iu(i,e,t,n=.1){i.x=et(Math.round(e/n)*n,-25,25),i.y=et(Math.round(t/n)*n,-100,50),i.x=Number(i.x.toFixed(1)),i.y=Number(i.y.toFixed(1))}function qd(i,e){let t=document.getElementById("grip"),n=document.getElementById("scene"),r,s,o=null,a=[],c=[];function l(){o=s=null,a.length=c.length=0,t.hidden=!0}function u(){for(let[v,b]of[["undo",a],["redo",c]]){let y=document.querySelector('[data-place="'+v+'"]');y&&(y.disabled=!b.length)}}function d(v){["x","y","r"].every(b=>o[b]===v[b])||(a.push(v),a.length>50&&a.shift(),c.length=0)}let h=()=>({x:o.x,y:o.y,r:o.r});function f(v){let b=i();if(v==="toggle")o?l():o=b.objects[b.active];else if(o){let y=h();if(v==="undo"||v==="redo"){let[_,S]=v==="undo"?[a,c]:[c,a];_.length&&(S.push(y),Object.assign(o,_.pop()))}else v==="snap"&&iu(o,0,0),v==="turn"&&(o.r=(o.r+270)%360-180),d(y)}e()}function p(v){if(r=v,!o)return;let b=i(),y=bt(b,b.active).project(v);t.hidden=Math.abs(y.z)>1||Math.abs(y.x)>.98||Math.abs(y.y)>.98,t.style.left=(y.x+1)*50+"%",t.style.top=(1-y.y)*50+"%",t.textContent=at[b.active][0]+" \xB7 "+o.x.toFixed(1)+" / "+o.y.toFixed(1)}function m(v){let b=n.getBoundingClientRect();return Xg(r,{x:2*(v.clientX-b.left)/b.width-1,y:1-2*(v.clientY-b.top)/b.height},i(),i().active)}t.onpointerdown=v=>{if(!o||s)return;let b=m(v);if(!b){t.textContent="Tilt view or use arrows";return}t.setPointerCapture(v.pointerId),s={start:b,before:h(),id:v.pointerId}},t.onpointermove=v=>{if(!s||s.id!==v.pointerId)return;let b=m(v);b&&(iu(o,s.before.x+b.x-s.start.x,s.before.y+b.y-s.start.y,v.shiftKey?1:.1),e(!0))},t.onlostpointercapture=()=>{s&&(d(s.before),s=null,e())},t.onkeydown=v=>{if(!o||!v.key.startsWith("Arrow"))return;v.preventDefault(),v.stopPropagation();let b=h(),y=v.shiftKey?1:.1;iu(o,o.x+y*((v.key==="ArrowRight")-(v.key==="ArrowLeft")),o.y+y*((v.key==="ArrowUp")-(v.key==="ArrowDown"))),d(b),e()};function g(){return`<div id="positionTool">
      <button class="action" data-place="toggle">Position in vault</button>
      <div id="moves" hidden>
        <p>Drag the mint handle on the horizontal plane or focus it and use arrow keys. Shift steps by 1 cm. Readout is local X / Y in cm.</p>
        <div class="row"><button data-place="snap">Center</button><button data-place="turn">Turn 90\xB0</button></div>
        <div class="row"><button data-place="undo">Undo</button><button data-place="redo">Redo</button></div>
      </div>
    </div>`}function x(v){let b=document.querySelector('[data-place="toggle"]');b&&(v&&l(),b.disabled=v,b.textContent=o?"Finish positioning":"Position in vault",document.getElementById("moves").hidden=!o,u())}return{panel:g,draw:p,reset:l,sync:x,act:f}}function $d(i,e){for(let t of[0,.65,-.65,1.3,-1.3,Math.PI]){let n=i.yaw+t,r=Math.sin(n),s=Math.cos(n),o=!0;for(let a of[28,55,86,116,144]){let c=i.x+r*a,l=i.z-s*a;if(e(c,l)||e(c+s*19,l+r*19)||e(c-s*19,l-r*19)){o=!1;break}}if(o)return{x:i.x+116*r,z:i.z-116*s,yaw:n}}return null}function Yd(i,{group:e,box:t,cyl:n,mesh:r,batchMarks:s,phantom:o}){let a=e(i),c=e(a);a.name="kit-cart";let l=12045781,u=1848391,d=1677198,h=15791860,f=16760937;for(let m of[-1,1]){for(let g of[-1,1]){let x=m*30,v=g*25;n(c,u,x,6,v,6,5,"x"),n(c,l,x,6,v,3,6,"x"),n(c,l,x,46,v,1.8,74)}n(c,l,m*30,95,25,1.7,28),t(c,d,m*32,81,0,2,6,57)}for(let m of[17,52,78])t(c,u,0,m,0,66,4,58,1),t(c,l,0,m+2,0,60,1,53),t(c,d,0,m,29,57,2,1);n(c,u,0,109,25,2.4,63,"x"),n(c,d,0,109,25,2.6,46,"x"),s(c,0);let p={};for(let m of Object.keys(St)){let g=p[m]=e(a);if(g.name="cart-"+m,m==="bb")o(g),g.position.set(21,81,-14);else if(m==="cable"){for(let x=0;x<3;x++)r(g,"torus",[8,.85,6,24],u,-16,82+x*1.6,9).rotation.x=Math.PI/2;t(g,f,-7,82,14,3,3,6)}else if(m==="ruler"){t(g,f,9,81,20,34,1,3);for(let x=0;x<16;x++)t(g,u,-6+2*x,81.6,20,.3,.3,1.7)}else{let[x,v,b,y,_,S,P]={water:[0,20,0,54,29,48,4489635],slabs:[0,55,0,37,20,37,h],chamber:[-11,81,-15,33,8,10,u],detector:[-11,81,-4,33,7,9,d],thermometer:[13,81,4,27,6,6,3700646],barometer:[13,81,12,27,6,7,u]}[m];t(g,P,x,v+_/2,b,y,_,S,1),t(g,l,x,v+_*.72,b,y+.5,1,S+.5),t(g,f,x-y*.33,v+_+.2,b,4,.5,S*.7),t(g,h,x+2,v+_+.2,b,y*.36,.5,S*.5),v<80&&(t(g,u,x,v+_*.52,b+S/2,17,5,2),t(g,l,x,v+_*.52,b+S/2+2,11,2,2))}s(g,0)}return(m,g)=>{if(a.visible=!!m,!!m){a.position.set(m.x,de,m.z),a.rotation.y=-m.yaw;for(let x in p)p[x].visible=!!g.carried[x];a.updateMatrixWorld(!0)}}}function jd(i){let e=i.toLowerCase();if(!/^[a-z0-9]{6}$/.test(e)||new Set(e).size!==6)return null;let[t,n,r,s,o,a]=e;return{move:[t,n,r,s],crouch:o,interact:a,label:(r+t+s+n).toUpperCase()}}function Zd(i){let e=o=>document.getElementById(o),t=e("layout"),n=[...e("customKeys").querySelectorAll("input")],r=jd("adwsce");function s(){i();let o=t.value==="custom";e("customKeys").hidden=!o;let a=jd(o?n.map(l=>l.value).join(""):t.value+"ce");if(e("keyStatus").textContent=a?"Changes apply for this session.":"Use six different letters or digits. Your last valid keys are still active.",!a)return;r=a,e("walkKeys").textContent=r.label;let c=r.interact.toUpperCase();for(let l of document.querySelectorAll(".stationTarget kbd, #actionKey"))l.textContent=c;e("stance").title="Toggle crouch ("+r.crouch.toUpperCase()+")",document.body.classList.contains("department")&&e("scene").setAttribute("aria-label","Department. Walk or select a station on the map. Press "+c+" to interact.")}t.onchange=s;for(let o of n)o.onfocus=()=>o.select(),o.oninput=s;return s(),()=>r}function Jd(i,e,t,n,r,s,o){return{x:i,y:e,z:t,fov:o,department:!0,yaw:Math.atan2(n-i,t-s),pitch:Math.atan2(r-e,Math.hypot(n-i,s-t))}}var Ka=[Jd(-334,147,372,50,-22,52,54),Jd(294,106,180,0,-12,25,40)],vo=[191,124],Qa=class{key="";lastMotion=-1/0;frames=0;constructor(e){this.draw=e}update(e,t,n,r,s,o,a,c){if(!e){this.key="";return}let l=n!==+t.mv||r!==+t.kv,u=JSON.stringify([t,o,a,s.beamOn,s.staffInside,s.vaultStop,!!e[1]]),d=this.key!==u;if(!(!d&&this.m===n&&this.k===r)&&!(!d&&l&&c-this.lastMotion<125)){for(let h=0;h<Ka.length;h++)e[h]&&(this.draw(e[h],Ka[h],t,n,r,s,o,a),this.frames++);this.lastMotion=c,this.key=u,this.m=n,this.k=r}}};function yo(i,e,t,n,r=!1,s){if(i>366&&n!==void 0)return rd(i,e,n,s);if(r&&Math.hypot(i-vo[0],e-vo[1])<45)return"Vault staff";if(i>366||i<-426||e<-345||e>540)return"Wall";if(i<-170&&e<-295||i>170&&e>490)return"Storage";if(Math.abs(i)<138&&e>-240&&e<-50)return"Gantry";if(Math.abs(i)<(t.kv||t.mv?185:145)&&e>=-50&&e<72)return"Treatment head and arms";let o=Math.cos(t.rot*re),a=Math.sin(t.rot*re),c=i*o-e*a,l=i*a+e*o;if(Math.hypot(c-Nr[0],l-Nr[2])<24)return"Couch pendant";if(Math.abs(c)<60&&Math.abs(l-115)<60)return"Couch base";if(Math.abs(c-t.x)<48&&Math.abs(l+t.y-52)<136)return"Couch";for(let u in t.objects){let d=t.objects[u],[,h,,f]=at[u],p=c-t.x-d.x,m=l+t.y+d.y,g=d.r*re,x=Math.cos(g),v=Math.sin(g),b=p*x-m*v-(u==="chamber"?6.5:0),y=p*v+m*x;if(Math.hypot(Math.max(0,Math.abs(b)-h/2),Math.max(0,Math.abs(y)-f/2))<22)return"Equipment"}return""}function qg(i,e,t,n,r,s=!1,o){let a=t*Math.cos(i.yaw)+n*Math.sin(i.yaw),c=t*Math.sin(i.yaw)-n*Math.cos(i.yaw),l=Math.max(1,Math.ceil(Math.hypot(a,c)/5)),u="";for(let d=0;d<l;d++){let h=yo(i.x+a/l,i.z,e,r,s,o);h||(i.x+=a/l);let f=yo(i.x,i.z+c/l,e,r,s,o);f||(i.z+=c/l),u=h||f}return u}function $g(i,e,t=!1){let n=xo(i);for(let r of[22,45,0,65,-25,-50,80,-75]){let s=(r+i.rot)*re,o=n.x-90*Math.cos(s),a=n.z+90*Math.sin(s);if(!yo(o,a,i,void 0,t))return{x:o,z:a,yaw:Math.atan2(n.x-o,a-n.z),pitch:Math.atan2(n.y-e,90)}}return null}var Kd=()=>({x:-205,z:240,yaw:.707,pitch:-.12}),ru=()=>({x:-279,z:315,yaw:.79,pitch:-.19,department:!0});function Qd(i,e,t,n={}){let r=E=>document.getElementById(E),s=new Set,o={...za("console",35.5),y:35.5,yaw:-1.51,pitch:0,fov:66,department:!0},a=()=>h?r("door").checked:void 0,c=()=>h&&n.staffInside,l=Kd(),u=ru(),d=!1,h=!1,f=!1,p=!1,m=0,g=()=>{s.clear(),m=0},x=(E,V)=>{l.yaw+=E,l.pitch=et(l.pitch-V,-1.42,1.42),t(!0)};function v(){l.height=+r("eyeHeight").value,l.y=de+(l.crouch?98:l.height),l.fov=+r("walkFov").value,r("stance").textContent=l.crouch?"Stand":"Crouch",r("walkInfo").textContent=Math.round(l.y-de)+" cm \xB7 "+l.fov+"\xB0",t()}let b=!1,y=!1;function _(){if(!(!d||p||r("dialog").open||document.hidden||!document.hasFocus()))try{i.requestPointerLock()?.catch(S)}catch{S()}}function S(){r("lock").textContent="Lock mouse",r("walkInfo").textContent=y?"Move to resume mouse lock":"Mouse unlocked \xB7 drag to look"}function P(E,V=!0){E&&I(),p=E,!E&&V&&F()}function I(){b||=document.pointerLockElement===i||y,y=!1,B()}function F(){!b||p||r("dialog").open||(b=!1,y=!0,navigator.userActivation?.isActive===!1?S():_())}function B(){g(),document.pointerLockElement===i&&document.exitPointerLock()}function N(E){if(E===h)return;E&&(f=d),b=y=!1,B(),p=!1,h=E;let V=l;l=u,u=V,r("eyeHeight").value=l.height??V.height??r("eyeHeight").value,r("walkFov").value=l.fov??V.fov??r("walkFov").value,q(E||f)}function q(E){d=E,g(),E||(b=y=!1,B()),r("walkBar").hidden=!E,r("walk").textContent=E?"Exit walk":"Walk",r("walk").setAttribute("aria-pressed",E),r("view").closest("label").hidden=E,r("fit").hidden=E,r("viewport").classList.toggle("walking",E),E&&i.focus({preventScroll:!0}),v()}v(),r("layout").onchange=g,r("walk").onclick=()=>{h||q(!d)},r("stance").onclick=()=>{l.crouch=!l.crouch,v()},r("eyeHeight").oninput=r("walkFov").oninput=v,r("lock").onclick=_,document.addEventListener("pointerlockerror",S),document.addEventListener("pointerlockchange",()=>{let E=document.pointerLockElement===i;if(r("lock").textContent=E?"Esc to unlock":"Lock mouse",!E)return g();if(!d||p||r("dialog").open||document.hidden||!document.hasFocus())return B();y=!1,r("walkInfo").textContent=Math.round(l.y-de)+" cm \xB7 "+l.fov+"\xB0"}),document.addEventListener("mousemove",E=>{d&&!p&&document.pointerLockElement===i&&x(E.movementX*.003,E.movementY*.003)});let C=Zd(g),T=()=>[...C().move,"arrowleft","arrowright","arrowup","arrowdown"];document.addEventListener("keydown",E=>{if(!d||p||E.ctrlKey||E.metaKey||E.altKey||document.querySelector("dialog[open]"))return;if(E.key==="Escape"&&(y=!1),!h&&E.key==="Escape"&&!document.pointerLockElement)return q(!1);if(E.target.matches?.("input,select,textarea"))return;let V=E.key.toLowerCase();V===C().crouch&&!E.repeat&&r("stance").click(),T().includes(V)&&(E.preventDefault(),y&&!E.repeat&&(y=!1,_()),s.add(V),t(!0))}),document.addEventListener("keyup",E=>s.delete(E.key.toLowerCase()));function D(){b=y=!1,g()}window.addEventListener("blur",D),window.addEventListener("pagehide",D),document.addEventListener("visibilitychange",D),document.addEventListener("focusin",E=>{E.target.matches?.("input,select")&&g()});function Z(E,V){let K=qg(l,e(),E,V,a(),c(),n.routes);r("walkInfo").textContent=K||Math.round(l.y-de)+" cm \xB7 "+l.fov+"\xB0"}for(let E of document.querySelectorAll("[data-step]"))E.onclick=()=>{let[V,K]=E.dataset.step.split(",").map(Number);Z(V*15,K*15),t()};function z(E){if(!d)return!1;if(yo(l.x,l.z,e(),a(),c(),n.routes)&&(l.x=-205,l.z=240,r("walkInfo").textContent="Repositioned"),p||!s.size||document.hidden||document.querySelector("dialog[open]"))return g(),!1;let V=m?Math.min(.1,(E-m)/1e3):1/60;m=E;let[K,Le,Ve,pt,fe,U,O,Pe]=T().map(ie=>Number(s.has(ie))),ne=V*+r("walkSpeed").value/Math.max(1,Math.hypot(Le-K,Ve-pt));return Z((Le-K)*ne,(Ve-pt)*ne),l.yaw+=(U-fe)*V*1.6,l.pitch=et(l.pitch+(O-Pe)*V*1.2,-1.42,1.42),!0}function H(){let E=e();return $d(l,(V,K)=>yo(V,K,E,a(),c(),n.routes))}return{cart:H,startShift(){h||(u={...ru(),...za("office",35.5)})},get interact(){return C().interact},get pose(){return d?l:null},get view(){let E=h&&r("roomPanel")?.dataset;if(E?.room&&i.clientWidth>760)return bd(E.room,E.view);if(h&&r("simulationView")&&i.clientWidth>760){let V=i.clientWidth/i.clientHeight;return{...Ut(Ne.simulation,270,0),y:16,yaw:.34,pitch:-.14,fov:Math.min(61,76/V),department:!0}}if(p==="rack"||p==="bench")return Rd(p,e(),i.clientWidth,i.clientHeight);if(d&&h&&!p&&Object.keys(e().carried).length){let V=H();return V&&r("cartContents")?{...l,cart:V,yaw:V.yaw,y:de+154,pitch:-.69,fov:65}:{...l,cart:V}}return p==="console"?o:d?l:null},advance:z,stop:g,suspend:I,resume:F,department:N,get inDoorway(){let E=h?l:u;return Oc(E.x,E.z)},get held(){return!!p},hold:P,approach(E="pendant"){E=vs(E,l.x,a());let V=E==="pendant"?$g(e(),l.y,c()):za(E,l.y,l.x);if(V){if(h&&n.routes)for(let K of[ri(l.x,l.z)?.id,E])Ne[K]&&n.routes.closed.delete(K);g(),Object.assign(l,V),i.focus({preventScroll:!0}),t()}},exit(){d&&q(!1)},drag(E,V){!p&&!document.pointerLockElement&&x(E*.004,V*.004)},reset(){N(!1),l=Kd(),u=ru(),q(!1)}}}function Yg(i){if(!i.length)return"Move camera to sample";let e=[...i].sort((r,s)=>r-s),t=i.reduce((r,s)=>r+s,0)/i.length,n=r=>e[Math.ceil(r*e.length)-1].toFixed(1);return(1e3/t).toFixed(1)+" FPS \xB7 "+t.toFixed(1)+` ms avg
P95 / P99  `+n(.95)+" / "+n(.99)+" ms"}function eh(i,e,t){let n=h=>document.getElementById(h),r=n("studio"),s=n("stats"),o,a,c=0,l=0,u=[];function d(){u.length=c=l=0,o=void 0,clearTimeout(a),e.enabled=n("diagnostics").checked&&!r.hidden,s.hidden=!e.enabled,t()}return n("tools").onclick=()=>{r.hidden=!r.hidden,n("tools").setAttribute("aria-expanded",!r.hidden),d()},n("profile").onchange=h=>{e.profile=h.target.value,d()},n("diagnostics").onchange=d,n("rendererMode").addEventListener("change",d),(h,f)=>{if(!e.enabled)return;c++,h>o&&h-o<500&&u.push(h-o),u.length>120&&u.shift(),o=h;function p(m){let g=e.textures;s.textContent=[i.dataset.renderer+" \xB7 "+e.profile+" \xB7 "+i.width+"\xD7"+i.height,m+" \xB7 "+c+" frames",Yg(u),"CPU draw  "+f.toFixed(1)+" ms","GPU       "+(e.gpu==null?"\u2014":e.gpu.toFixed(1)+" ms"),e.calls+(g?" calls":" batches")+" \xB7 "+e.triangles+" triangles",e.visible+" meshes \xB7 "+e.geometries+" geometries",e.textures+" textures"+(g?" \xB7 ~"+(e.bytes/1048576).toFixed(1)+" MiB GPU*":""),...e.feedFrames?["Vault cameras \xB7 "+e.feedFrames+" views drawn (CPU)"]:[],...g?["* Mesh buffers + depth mask"]:[]].join(`
`)}(!l||h-l>200)&&(p("Active"),l=h),clearTimeout(a),a=setTimeout(()=>p("Idle"),500)}}var W={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var su=["svg",W,[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]]];var ou=["svg",W,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];var au=["svg",W,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];var lu=["svg",W,[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]]];var cu=["svg",W,[["path",{d:"m6 9 6 6 6-6"}]]];var el=["svg",W,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]]];var uu=["svg",W,[["path",{d:"m20.9 18.55-8-15.98a1 1 0 0 0-1.8 0l-8 15.98"}],["ellipse",{cx:"12",cy:"19",rx:"9",ry:"3"}]]];var fu=["svg",W,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]]];var du=["svg",W,[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]]];var hu=["svg",W,[["path",{d:"m21 21-6-6m6 6v-4.8m0 4.8h-4.8"}],["path",{d:"M3 16.2V21m0 0h4.8M3 21l6-6"}],["path",{d:"M21 7.8V3m0 0h-4.8M21 3l-6 6"}],["path",{d:"M3 7.8V3m0 0h4.8M3 3l6 6"}]]];var pu=["svg",W,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var mu=["svg",W,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var gu=["svg",W,[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]]];var tl=["svg",W,[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]]];var bo=["svg",W,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];var xu=["svg",W,[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var vu=["svg",W,[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]];var yu=["svg",W,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var bu=["svg",W,[["path",{d:"M5 12h14"}]]];var _u=["svg",W,[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]]];var Mu=["svg",W,[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]]];var Su=["svg",W,[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]]];var wu=["svg",W,[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"}],["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]]];var Au=["svg",W,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];var Tu=["svg",W,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}]]];var Eu=["svg",W,[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"}],["path",{d:"m2.3 2.3 7.286 7.286"}],["circle",{cx:"11",cy:"11",r:"2"}]]];var Cu=["svg",W,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var nl=["svg",W,[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"}]]];var Ru=["svg",W,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var Pu=["svg",W,[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]]];var Iu=["svg",W,[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]]];var Lu=["svg",W,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 9h.01"}]]];var Du=["svg",W,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 12h10"}]]];var Fu=["svg",W,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Uu=["svg",W,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var Bu=["svg",W,[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]]];var il=["svg",W,[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]]];var ku=["svg",W,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];var Nu=["svg",W,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];function th(i,e,t){if(![i,e,t].every(a=>Number.isFinite(a)&&Number.isInteger(a*10)))return{error:"Enter all three settings in increments of 0.1 cm."};if(Math.min(i,e)<0||Math.max(i,e)>it)return{error:"Choose depths from 0 to "+it+" cm."};if(t<=0||t>it)return{error:"Choose a step from 0.1 to "+it+" cm."};if(i===e)return{error:"Choose different start and end depths."};let n=Math.sign(e-i),r=Math.abs(e*10-i*10),s=t*10,o=[];for(let a=0;a<r;a+=s)o.push((i*10+n*a)/10);return o.push(e),{depths:o,shortLastStep:r%s!==0}}var rl=class{status="idle";depths=[];count=0;timer=null;constructor(e,t){this.acquire=e,this.refresh=t}get active(){return this.status==="running"||this.status==="paused"}start(e){this.active||!e?.length||(this.depths=e,this.count=0,this.status="running",this.tick())}tick(){this.status==="running"&&(this.acquire(this.depths[this.count])?++this.count===this.depths.length?this.status="complete":this.timer=setTimeout(()=>this.tick(),350):this.status="stopped",this.refresh())}pause(){this.status==="running"&&(clearTimeout(this.timer),this.status="paused",this.refresh())}resume(){this.status==="paused"&&(this.status="running",this.tick())}stop(){clearTimeout(this.timer),this.status="stopped",this.refresh()}reset(){clearTimeout(this.timer),this.status="idle",this.depths=[],this.count=0}};var bi="#55e6d1",zi="#ffcb77",nh="#42556c",Ht=(i,e,t,n="#baccdf")=>`<text x="${i}" y="${e}" fill="${n}">${t}</text>`,oi=(i,e,t,n,r=nh,s=1)=>`<line x1="${i}" y1="${e}" x2="${t}" y2="${n}" stroke="${r}" stroke-width="${s}"/>`,sl=(i,e,t,n,r)=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" stroke="${r}" fill="none" stroke-width="2"/>`,Ou=(i,e,t)=>`<circle cx="${i}" cy="${e}" r="3" fill="${t}"/>`,Ms=(i,e=150)=>`<svg class="instrument" aria-hidden="true" viewBox="0 0 300 ${e}" text-anchor="middle">${i}</svg>`;function ih(i,e,t){let{plot:n,metrics:r,s}=t;if(i==="jaws"||i==="coincidence"){let u=104/e.size,d=i==="jaws"?s.x1:-e.size/2+e.dx/10,h=i==="jaws"?s.y2:e.size/2+e.dy/10;return Ms(oi(150,5,150,124)+oi(75,65,225,65)+sl(150+u*d,65-u*h,u*(s.x2-s.x1),u*(s.y2-s.y1),bi)+'<g stroke-dasharray="4 4">'+sl(98,13,104,104,zi)+"</g>"+Ht(85,142,i==="jaws"?"Target":"Light",zi)+Ht(215,142,i==="jaws"?"Jaw edges":"Radiation",bi))}if(i==="star"){let u=n.lines.map(({nx:d,ny:h,b:f,angle:p})=>{let m=150+d*f*7,g=65-h*f*7;return oi(m-h*61,g-d*61,m+h*61,g+d*61,p===e.view?bi:"#8199b6",p===e.view?2:1)});return Ms(u.join("")+Ou(150+n.x*7,65-n.y*7,zi)+Ht(76,143,"Selected axis",bi)+Ht(216,143,"Fitted center",zi))}if(i==="fence"){let u=n.shots.map(f=>f.tips.map(([p,m],g)=>{let[x,v]=Ft[g];return`<rect x="${150+p*13}" y="${72-v*3.3}" width="${(m-p)*13}"
        height="${(v-x)*3.3}" fill="${g+1===e.pair?zi:f.x===e.picket?bi:"#9fb2c6"}"/>`}).join("")).join(""),[d,h]=Ft[e.pair-1];return Ms(u+Ht(17,76-(d+h)*1.65,e.pair,zi)+Ht(150,155,"Five pickets \xB7 selected pair enlarged below")+sl(90,165,120,13,nh)+oi(90+e.bias*30,171,210,171,zi,7)+Ht(150,195,"Gold gap vs 4 mm reference"),203)}if(i==="wl")return Ms(sl(17,15,120,120,zi)+`<circle cx="${77+n.u*6}" cy="${75-n.v*6}" r="27" fill="#536d85" stroke="white"/>`+oi(77,13,77,137)+oi(15,75,139,75)+Ou(77+n.u*6,75-n.v*6,bi)+Ht(219,22,"Miss (mm)")+n.views.map((u,d)=>Ht(185,48+24*d,d*90+"\xB0")+Ht(248,48+24*d,u.distance.toFixed(2),bi)).join(""));if(i==="profile"){let u=n.points.map(([d,h])=>[150+300*d/e.size,64-(h-100)*4]);return Ms(oi(30,64,270,64)+oi(150,6,150,122)+`<polyline points="${u.map(d=>d.join(",")).join(" ")}" stroke="${bi}" stroke-width="2" fill="none"/>`+Ht(15,58,"100")+Ht(150,142,"Lateral (cm)")+Ht(30,142,(-e.size*.4).toFixed(1))+Ht(270,142,(e.size*.4).toFixed(1)))}let[o,a]=Object.entries(r).at(-1),c={output:100,odi:5,angles:5,couch:10}[i],l=150+125*a/c;return Ms(Ht(150,16,o)+oi(25,42,275,42)+oi(150,26,150,55,zi)+oi(150,42,l,42,bi,4)+Ou(l,42,bi)+Ht(25,68,-c)+Ht(150,68,0)+Ht(275,68,"+"+c),78)}var Vu=i=>(Math.abs(i)<.005?0:i).toFixed(2),zu=(i,e,t)=>`<option value="${i}" ${i===t?"selected":""}>${e}</option>`;function rh(i,e){return`<div class="qaMenu"><select id="procedure" aria-label="QA procedure">
    ${zu("laser","Room laser check",i)}
    ${Object.entries(si).map(([t,n])=>zu(t,n.title,i)).join("")}
    </select><button class="border" data-act="logQA">Log (${e})</button></div>`}function sh({id:i,values:e,hidden:t,seed:n},r,s,o){let{inputs:a,task:c}=si[i];function l([d,h]){return h.options?`<label class="line setting">${h.label}<select data-setting="${d}">${h.options.map(f=>zu(f,f,e[d])).join("")}</select></label>`:r("test."+d,h.label,h.min,h.max,h.unit,!1,h.step)}let u=Object.entries(a);return`<section class="bench">
    <p class="qaNote">Practice setup \xB7 Leave QA to restore your vault.</p>
    <p>${c}</p>
    <div id="instrument"></div>
    ${o(s("saveQA","Record"),t?s("revealQA","Reveal"):n?"":s("faultQA","Add fault"),n?"":s("resetQA","Reset test"))}
    ${t?"<p>One error is hidden. Change the setup to investigate, then reveal the setting.</p>":""}
    ${u.filter(([,d])=>d.fault==null).map(l).join("")}
    ${t?"":(n?"":s("hiddenQA","Try a hidden error","action"))+"<h3>Simulated errors</h3>"+u.filter(([,d])=>d.fault!=null).map(l).join("")}
  </section>`}function oh({id:i,values:e,result:t}){return`<div class="qaNote">Synthetic QA \xB7 Training only</div>
    ${ih(i,e,t)}
    ${Object.entries(t.metrics).map(([n,r])=>`<div class="line">${n}<output>${Vu(r)}</output></div>`).join("")}`}function ah({id:i,values:e,result:t,hidden:n,seed:r,index:s}){let{title:o,inputs:a}=si[i],c=Object.entries(e).filter(([u])=>!n||a[u].fault==null).map(([u,d])=>[a[u].label,d,a[u].unit].filter(h=>h!==void 0).join(" "));r&&c.unshift("Set "+r+" station "+(s+1)),n&&c.push("Hidden error");let l=c.join(" \xB7 ");return{title:o,setup:l,metrics:{...t.metrics}}}function lh(i,e,t){return i.length?t(e("csvQA","Download CSV"),e("clearQA","Clear log"))+i.map(({title:n,setup:r,metrics:s},o)=>`<article><h3>${o+1}. ${n}</h3><p>${r}</p>${Object.entries(s).map(([a,c])=>`<div class="line">${a}<output>${Vu(c)}</output></div>`).join("")}</article>`).reverse().join(""):"<p>Record a reading in a QA exercise to compare setups here.</p>"}function ch(i){let e=["record,synthetic_procedure,setup,metric,value"];return i.forEach(({title:t,setup:n,metrics:r},s)=>{for(let[o,a]of Object.entries(r))e.push([s+1,t,n,o,Vu(a)].map(c=>'"'+String(c).replaceAll('"','""')+'"').join(","))}),e.join(`\r
`)+`\r
`}function Hu(i,e=null){let t=i[0]?.pdd!=null,n=i[0]?.mu!=null,r=t?"PDD (%)":n?"Charge (nC/MU)":"Signal (a.u.)",s=t?100:n?Ec:250,o=u=>32+8.5*u,a=u=>129-100*u/s,l=(n?[...new Map(i.map(u=>[u.depth,u])).values()].sort((u,d)=>u.depth-d.depth):i).map(({depth:u,reading:d,pdd:h})=>{let f=h??d;return{x:o(u),y:a(f),title:u.toFixed(1)+" cm \xB7 "+f.toFixed(n&&!t?5:1)}});return`<svg class="plot" viewBox="0 0 302 168" role="img" aria-label="Synthetic ${r} by depth, ${l.length} recorded depths">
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
  </svg>`}function Pn(i,e,t,n){let r=i*i/(t*t)+e*e/(n*n);return 1/(1+r*r)}function uh(i,e,t,n){let r=i-Math.round(i/180)*180,s=e-Math.round(e/195)*195,o=.94+.115*Pn(r,s,74,85);if(e>=-745&&i<1005)return o;if(e>=-745)return o-.34*Pn(i-1155,e-55,80,135)-.38*Pn(i-1510,e+420,78,164)-.29*Pn(i-1104,e-139,40,34);n&&(o-=.36*Pn(i-n.x,e-n.z,39,39));let a=ri(i,e);if(!a)return o-.44*Pn(i-gn.x,e-gn.z,175,175)-.32*Pn(i-1945,e+802,320,55)-.32*Pn(i-991,e+1276,200,55);let{u:c,v:l}=ii(a,i,e),u=a.id==="simulation",d=t?.[a.index]??0;return o-(n?.home===a.id?0:.36*Pn(c-mi(d),l-gi(d),41,36))-.29*Pn(c-607,l-218,39,36)-.36*Pn(c-225,l+258,106,56)-(u?.39*Pn(c-443,l,132,99):.35*Pn(c-578,l,94,160))}var fh=`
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
  ${Bt.map(({x:i,z:e,dx:t,dz:n,index:r,id:s})=>`
  q = mat2(${t}.,${-n}.,${n}.,${t}.)*(p-vec2(${i}.,${e}.));
  if (q.x>=0. && q.x<=680. && abs(q.y)<=${580/2}.)
    return roomLightAt(light,q,visitor.z==${r}.?-1.:staffSteps[${r}],${s==="simulation"});`).join("")}
  return light-.44*pool(p-vec2(${gn.x}.,${gn.z}.),vec2(175.))
    -.32*pool(p-vec2(1945.,-802.),vec2(320.,55.))-.32*pool(p-vec2(991.,-1276.),vec2(200.,55.));
}`;function al(i,e){return i.geometry.attributes.position.usage===ki||e.intersectsObject(i)}function dh(i,e,t,n,r,s="standard"){let o=s==="low"?921600:s==="high"?3686400:18e5,a=r?o:n?3e5:s==="low"?o:23e5,l=Math.min(r?1.5:n?.78:2,t*1.3,Math.sqrt(a/Math.max(1,i*e)));return{width:Math.max(1,Math.round(i*l)),height:Math.max(1,Math.round(e*l)),scale:l}}function hh(i){return JSON.stringify([i.g,i.c,i.x,i.y,i.z,i.rot,i.objects,i.objects.slabs?i.slabCount??5:null])}function ph(i,e){for(let t of e){if(!i.length)break;let n=[],r=i.at(-1),s=t.distanceToPoint(r);for(let o of i){let a=t.distanceToPoint(o);s<0!=a<0&&n.push(r.clone().lerp(o,s/(s-a))),a>=0&&n.push(o),r=o,s=a}i=n}return i}function mh(i,e,t){let n=0,r=1;for(let s of t){let o=s.distanceToPoint(i),a=s.distanceToPoint(e);if(o<0&&a<0||(o<0&&(n=Math.max(n,o/(o-a))),a<0&&(r=Math.min(r,o/(o-a))),n>=r))return null}return[n?i.clone().lerp(e,n):i,r<1?i.clone().lerp(e,r):e]}var gh=`#version 300 es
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
}`,jg=`#version 300 es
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

${fh}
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
}`,Zg=`#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec4 tint;
layout(location=2) in float distanceAlong;
out vec4 color;
out float offset;
void main() {
  gl_Position = vec4(point,1.);
  color = tint;
  offset = distanceAlong;
}`,Jg=`#version 300 es
precision highp float;
in vec4 color;
in float offset;
out vec4 pixel;
void main() {
  if (mod(offset,10.) >= 5.) discard;
  pixel = color;
}`;function Gu(i,e,t){let n=i.createProgram();for(let[s,o]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,t]]){let a=i.createShader(s);i.shaderSource(a,o),i.compileShader(a),i.attachShader(n,a),i.deleteShader(a)}if(i.linkProgram(n),!i.getProgramParameter(n,i.LINK_STATUS)){let s=i.getAttachedShaders(n).map(o=>i.getShaderInfoLog(o));throw new Error(i.getProgramInfoLog(n)+s.join(`
`))}let r={};for(let s=0;s<i.getProgramParameter(n,i.ACTIVE_UNIFORMS);s++){let{name:o}=i.getActiveUniform(n,s);r[o.split("[")[0]]=i.getUniformLocation(n,o)}return{handle:n,uniforms:r}}function ll(i,e,t,n=0,r=0){i.enableVertexAttribArray(e),i.vertexAttribPointer(e,t,i.FLOAT,!1,n,r)}function Kg(i,e){let t=i.createVertexArray();i.bindVertexArray(t);let{position:n,normal:r}=e.attributes,s=[];for(let[a,c]of[n,r].entries()){let l=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,l),i.bufferData(i.ARRAY_BUFFER,c.array,c.usage),c.usage===ki&&s.push({data:c,buffer:l,version:c.version}),ll(i,a,3)}let o=e.index;return o?(i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ELEMENT_ARRAY_BUFFER,o.array,i.STATIC_DRAW),{vao:t,dynamic:s,count:o.count,type:o.array instanceof Uint32Array?i.UNSIGNED_INT:i.UNSIGNED_SHORT}):{vao:t,dynamic:s,count:n.count}}function Qg(i,e){let{handle:t}=Gu(i,Zg,Jg),n=i.createVertexArray(),r=i.createBuffer();i.bindVertexArray(n),i.bindBuffer(i.ARRAY_BUFFER,r),ll(i,0,3,32),ll(i,1,4,32,12),ll(i,2,1,32,28);let s=[];function o(c,l,u,d,h,f,p,m,g){let x=Math.hypot(d-c,h-l);if(!x)return;let v=Math.max(1,m)/2,b=(h-l)*v/x,y=(c-d)*v/x,_=(p.length===7?p+"ff":p).slice(1).match(/../g).map(S=>parseInt(S,16)/255);for(let S of[1,-1,2,2,-1,-2]){let P=Math.abs(S)===2,I=(P?d:c)+Math.sign(S)*b,F=(P?h:l)+Math.sign(S)*y,B=2400/2399*(1-1.002/(P?f:u));s.push(2*I/i.canvas.width-1,1-2*F/i.canvas.height,2*B-1,..._,g&&P?x:0)}}function a(){s.length&&(i.useProgram(t),i.bindVertexArray(n),i.bindBuffer(i.ARRAY_BUFFER,r),i.bufferData(i.ARRAY_BUFFER,new Float32Array(s),i.STREAM_DRAW),i.disable(i.CULL_FACE),i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.depthMask(!1),e.calls++,e.triangles+=s.length/24,i.drawArrays(i.TRIANGLES,0,s.length/8),i.depthMask(!0),i.disable(i.BLEND),i.enable(i.CULL_FACE),s.length=0)}return{line:o,flush:a}}function xh(i,e,t,n){let r=Gu(i,gh,jg),s=Gu(i,gh,`#version 300 es
void main() {}`),o=Qg(i,n),a=i.getExtension("EXT_disjoint_timer_query_webgl2"),c=null,l=!1;function u(){if(!(!a||!n.enabled)){if(c){let S=i.getParameter(a.GPU_DISJOINT_EXT);if(!S&&!i.getQueryParameter(c,i.QUERY_RESULT_AVAILABLE))return;n.gpu=S?null:i.getQueryParameter(c,i.QUERY_RESULT)/1e6,i.deleteQuery(c)}c=i.createQuery(),i.beginQuery(a.TIME_ELAPSED_EXT,c),l=!0}}let d=0,h=new Map,f=new Be,p=new Float32Array(120),m=768,g=i.createFramebuffer(),x=i.createTexture();if(i.bindTexture(i.TEXTURE_2D,x),i.texStorage2D(i.TEXTURE_2D,1,i.DEPTH_COMPONENT24,m,m),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST),i.bindFramebuffer(i.FRAMEBUFFER,g),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,x,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw new Error("Optical depth buffer unavailable");i.enable(i.DEPTH_TEST),i.enable(i.CULL_FACE),i.clearColor(38/255,51/255,69/255,1);function v(S,P,I){S.traverseVisible(F=>{if(!F.isMesh||I&&!al(F,I))return;let{geometry:B,userData:N}=F;h.has(B)||(h.set(B,Kg(i,B)),d+=B.attributes.position.array.byteLength+B.attributes.normal.array.byteLength+(B.index?.array.byteLength??0));let q=h.get(B);for(let C of q.dynamic)C.version!==C.data.version&&(i.bindBuffer(i.ARRAY_BUFFER,C.buffer),i.bufferSubData(i.ARRAY_BUFFER,0,C.data.array),C.version=C.data.version);if(n.calls++,n.triangles+=q.count/3,P.material&&n.visible++,i.bindVertexArray(q.vao),i.uniformMatrix4fv(P.model,!1,F.matrixWorld.elements),P.material){let C=N.c;i.uniform4f(P.material,C>>16,C>>8&255,C&255,t[N.tag]||0)}q.type?i.drawElements(i.TRIANGLES,q.count,q.type,0):i.drawArrays(i.TRIANGLES,0,q.count)})}let b;function y(S,P,I,F,B,N){u();let{width:q,height:C}=i.canvas;S.light&&b!==F&&(i.bindFramebuffer(i.FRAMEBUFFER,g),i.viewport(0,0,m,m),i.clear(i.DEPTH_BUFFER_BIT),i.useProgram(s.handle),f.makePerspective(-.21,.21,.21,-.21,1,2400).multiply(B),i.uniformMatrix4fv(s.uniforms.projectionView,!1,f.elements),v(e.setup,s.uniforms),b=F),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,q,C),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.useProgram(r.handle);let T=r.uniforms;f.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),i.uniformMatrix4fv(T.projectionView,!1,f.elements),i.uniformMatrix4fv(T.inverseBeam,!1,zt(S).invert().elements),i.uniform2f(T.viewport,q,C),i.uniform2f(T.yaw,Math.cos(S.rot*re),Math.sin(S.rot*re)),i.uniform1f(T.focal,I),i.uniform1f(T.sad,Ke),i.uniform1f(T.floorY,de),i.uniform1f(T.roomLight,n.lighting);let D=n.visitor;i.uniform3f(T.visitor,D?.x??0,D?.z??0,D?Ne[D.home].index:-1),n.steps&&i.uniform4fv(T.staffSteps,n.steps),i.uniform3fv(T.laser,to(S).toArray()),i.uniform1i(T.lasersOn,S.laser),i.uniform1i(T.lightOn,S.light),i.uniform4f(T.jaws,S.x1,S.x2,S.y1,S.y2),S.leaves.forEach((Z,z)=>p.set(Z,z*2)),i.uniform2fv(T.tips,p),v(e.root,T,N)}function _(){o.flush(),n.bytes=d+m*m*4,l&&i.endQuery(a.TIME_ELAPSED_EXT),l=!1}return{render:y,line:o.line,flush:_}}var ex={A:"062046 1333",B:"06003041423303 3344453606",C:"4130100105163645",D:"06002041453606",E:"40000646 0333",F:"060040 0333",G:"41301001051636454323",H:"0006 4046 0343",I:"0040 2026 0646",J:"4045361605",K:"0006 4004 2246",L:"000646",n:"0206 0312324346",M:"0600234046",N:"06004640",O:"103041453616050110",P:"06003041423303",Q:"103041453616050110 2446",R:"06003041423303 2346",S:"413010010213334445361605",T:"0040 2026",U:"000516364540",V:"002640",W:"0016233640",X:"0046 4006",Y:"002340 2326",Z:"00400646",0:"103041453616050110",1:"112026 0646",2:"01103041420646",3:"004023334445361605",4:"36300444",5:"400003334445361605",6:"413010010516364544331303",7:"004016",8:"13334241301001021304051636454433",9:"051636454130100102133342","<":"300336 0343",">":"104316 0343"};function dt(i,e){let t=[];for(let[s,o,a,c,l,u=1]of e)for(let d=0;d<s.length;d++){if(s[d]===" ")continue;let h=6*d-s.length*3+1;for(let f of ex[s[d]].split(" "))for(let p=2;p<f.length;p+=2){let y=function(_,S){let P=_+(2*_-1)*b*.6;t.push(o,a+l*(3-g-P*v-S*b*x),c+l*u*(h+m+P*x-S*b*v))},m=+f[p-2],g=+f[p-1],x=f[p]-m,v=f[p+1]-g,b=.46/Math.hypot(x,v);y(0,-1),y(0,1),y(1,1),y(0,-1),y(1,1),y(1,-1)}}let n=new yt;n.setAttribute("position",new Ye(t,3)),n.computeVertexNormals();let r=new Ot(n,null);return r.userData={c:15727871,tag:"lit"},i.add(r),r}function _i(i,{box:e,cyl:t,group:n,batchMarks:r},s,o,a,c,l=240){let u=n(i),d=n(u);e(d,5662568,0,0,0,248,114,5),e(d,14265978,0,0,2,246,112,4),e(d,11985649,0,0,4,238,104,1),t(d,16768154,53,21,5,19,1,"z");for(let f=-1;f<=1;f++)e(d,16773851,-62+23*f,28-f*6,5,38-f*10,2,1),e(d,14727046,f*81,0,10,2,108,2);r(d,0);let h=[[8367296,[9,17,7,12,30,20,10,4,9,-2,1,11,19]],[5409688,[17,7,2,-5,3,11,2,-5,-10,1,3,8,2]],[2975090,[-4,-2,-7,-12,-15,-14,-8,-11,-14,-9,-6,3,7]],[7716798,Array(13).fill(-17)],[2578272,[-22,-24,-28,-34,-37,-42,-46,-43,-33,-28,-23,-16,-8]]];for(let[f,[p,m]]of h.entries()){let g=[];for(let b=0;b<12;b++){let y=-119+238*b/12,_=y+238/12,S=6+f*.5;g.push(y,-52,S,_,-52,S,y,m[b],S,_,-52,S,_,m[b+1],S,y,m[b],S)}let x=new yt;x.setAttribute("position",new Ye(g,3)),x.computeVertexNormals();let v=new Ot(x,null);v.userData.c=p,u.add(v)}u.scale.setScalar(l/240),u.rotation.y=c,u.position.set(s,o,a)}function Ss(i,{group:e,cyl:t,mesh:n,batchMarks:r},s,o){let a=e(i);t(a,14537920,0,24,0,17,48,"y",23),t(a,5067072,0,48,0,21,1);for(let c=0;c<15;c++){let l=c%3,u=c*2.4,d=9+l*5,h=n(a,"sphere",[1,6,4],[4621176,6658401,3503464][l],d*Math.cos(u),85-l*6,d*Math.sin(u));h.scale.set(2,43-l*5,10),h.rotation.set(0,-u,-.24-l*.22,"YXZ")}r(a,0),a.position.set(s,de,o)}function cl(i,e,t,n,r,s=320){e(i,9203288,t,30,n,4,s,r);for(let o=5;o<r;o+=10)e(i,14727562,t-3,30,n+o-r/2,4,s,7)}function Wu(i,e,t){let n=[],r=[];for(let[c,l,u,d=0,h=0]of t)for(let f=0;f<16;f++){let p=f*2*Math.PI/16,m=n.length/3;if(n.push(d+l*Math.sin(p),c,h+u*Math.cos(p)),m<16)continue;let g=f===15?m-f:m+1;r.push(m-16,g-16,m,m,g-16,g)}let o=new yt;o.setAttribute("position",new Ye(n,3)),o.setIndex(r),o.computeVertexNormals();let a=new Ot(o,null);a.userData={c:e},i.add(a)}var ul=16120057,vh=2111048,_o=1057841;function fl(i,{group:e,box:t,cyl:n,mesh:r,batchMarks:s},o,a,c,l=-.91,u){let d=e(i),h=e(d),f=e(d),p=u==="office"?vh:3167334,m={planning:9526853,office:14196599,dosimetry:15580048}[u]??12222297,g={office:7432548,dosimetry:7882539}[u]??3548714;function x(S,P,I,F,B,N,q,C){let T=r(S,"sphere",[1,12,8],P,I,F,B);return T.scale.set(N,q,C),T}function v(S,P,I,F){let B=new M(...P).sub(new M(...S)),N=new M(...S).addScaledVector(B,.5);n(h,m,...N.toArray(),I,B.length(),"y",F).quaternion.setFromUnitVectors(new M(0,1,0),B.normalize())}let b=[],y=u==="office"||u==="planning";Wu(h,c,[[78,1,1],[79,21,14],[86,21,14],[106,17,12],[122,21,14],[130,22,12],[135,21,11],[140,7,7],[141,1,1]]),n(h,m,0,141,0,6,11);for(let S of[-1,1]){let P=e(d);b.push(P);let I=S*12,F=S*3;t(P,9216426,I,2.5-83,4+F,13,4,26,1.8),x(P,ul,I,-77,4+F,7,6,13),Wu(P,p,[[-75,7,8,I,F],[-70,8,9,I,F],[-39,7,9,S*10,1],[-34,8,10,S*10,1],[0,10,12,S*10]]),s(P,0),P.position.y=83;let B=[S*24,105,y?5:0],N=y?[S*15,106,26]:[S*22,83,5];v([S*21,128,0],B,6,5),x(h,m,...B,5.1,5.1,5.1),v(B,N,5,3.6),x(h,m,N[0],N[1]-(y?0:5),N[2],3.6,6,4),Wu(h,c,[[115,7,8,S*23,2],[129,8,9,S*21],[135,6,7,S*20],[137,1,1,S*18]]),t(h,vh,S*4,132,11.8,2,15,2).rotation.z=-S*.6,t(h,c,S*10,94,11,12,13,2,1).rotation.y=S*.35,t(h,p,S*10,100,12,12,1,1).rotation.y=S*.35,x(f,m,S*9,1,0,2,3,2),x(f,_o,S*3.95,3.2,9.25,1,.99,.78),t(f,g,S*4,5.6,9,4.6,.68,.8).rotation.z=-S*.1,t(f,ul,S*8,-1,6,1,1.4,11).rotation.y=-S*.31}if(y){let S=e(h,0,111,27);S.rotation.x=.42,t(S,_o,0,0,0,29,19,2,1),t(S,5203577,0,0,1,27,17,1),t(S,ul,0,0,2,5,3,.2)}if(t(h,ul,-10,120,13,7,10,1,.4).rotation.y=-.32,t(h,15313994,-10,123,13.6,7,2,1).rotation.y=-.32,x(f,m,0,0,0,10,13,10.6),x(f,g,0,6,-2,10.7,9,11),x(f,g,-4,10,4,6.5,4.2,6).rotation.z=.25,(u==="simulation"||u==="dosimetry")&&x(f,g,0,12,-9,7,7,7),y){t(f,_o,0,5,10.6,18,.7,.74);for(let S of[-1,1]){for(let P of[1,9])t(f,_o,S*P,3,10.6,.7,4,.74);t(f,_o,S*5,1,10.6,8,.7,.74)}}x(f,13362413,0,-4,7,9,6,5.4);for(let S of[-3,-5])t(f,10076110,0,S,12.2,10,.45,.3);s(h,0),s(f,0),f.position.y=157,d.position.set(o,de,a),d.rotation.y=l;let _=new M;return d.userData.lookAtVisitor=(S,P)=>{let I=P?.phase??0,F=P?.travel!=null&&!P.arrived?1:Math.min(1,5*I,5*(1-I)),B=Math.max(0,Math.min(1,(I-.2)/.6)),N=P?.travel!=null?P.arrived||P.blocked?0:.29*Math.sin(P.travel*.056):.29*Math.sin(2*Math.PI*B);b[0].rotation.x=N,b[1].rotation.x=-N;let q=P&&P.to>P.from?2.06:-1.08;d.rotation.y=P?.heading??l+F*(q-l),d.position.y=de-83*(1-Math.cos(N)),_.copy(S).sub(d.position);let C=Math.atan2(_.x,_.z)-d.rotation.y,T=Math.atan2(Math.sin(C),Math.cos(C)),D=_.length(),Z=(1-F)*Math.min(1,Math.max(0,(420-D)/160))*Math.min(1,Math.max(0,2.3-Math.abs(T)));f.rotation.y=Math.max(-.75,Math.min(.75,T))*Z,f.rotation.x=(y?.34:0)*(1-Z)+Z*Math.atan2(157-_.y,Math.max(100,Math.hypot(_.x,_.z))),d.updateMatrixWorld()},d}var Wn=15134703,Vi=2176587,Xn=14858635,bh=7967128,Or=2262655;function tx(i,{group:e,cyl:t,mesh:n,batchMarks:r}){let s=e(i),o=gn.radius;t(s,Vi,0,17,0,o-16,34),t(s,Xn,0,38,0,o,10),t(s,Wn,0,57,0,94,32,"y",101),t(s,5457468,0,74,0,94,3),t(s,7885884,0,149,0,14,156,"y",8);for(let a=0;a<9;a++){let c=a*2.4,l=232+a%3*31,u=e(s,0,l-82,0);u.rotation.y=c;let d=t(u,7885884,40,32,0,6,111,"y",3);d.rotation.z=-.9;for(let h=0;h<4;h++){let f=n(u,"sphere",[1,9,6],[3307874,5149799,8632675,6465897][h],65+24*Math.cos(a+h*2),65+11*h,35*Math.sin(h*2));f.scale.set(61-h*4,35,45),f.rotation.z=.28}}for(let a=0;a<26;a++){let c=a*2.4,l=n(s,"sphere",[1,6,4],a%2?3703664:8827998,65*Math.cos(c),87,65*Math.sin(c));l.scale.set(11,25+a%4*4,18),l.rotation.set(0,-c,-.64,"YXZ")}r(s,0),s.position.set(gn.x,de,gn.z)}function yh(i,{box:e,group:t},n,r,s,o){let a=t(i,n,de,r);a.rotation.y=o,e(a,Vi,0,15,0,s*64,30,59),e(a,Xn,0,31,0,s*64+4,7,65);for(let c=0;c<s;c++){let l=64*(c-(s-1)/2);e(a,Or,l,42,4,63,16,58,3),e(a,5285528,l,67,-24,63,65,15,3)}for(let c of[-1,1])e(a,Xn,c*(s*32+3),46,0,6,33,65)}function _h(i,e,t,n){let{group:r,box:s,batchMarks:o}=n,a=r(e);s(i,13885146,1940,de-.9,-1665,2530,2,1840,0,"floor"),s(a,Wn,1020,202,-1035,690,8,580),s(a,Wn,675,35,-1035,10,330,580),s(a,Wn,1020,35,-1318,690,330,4),s(a,Wn,1765,35,-751,1520,330,10),s(a,Or,1765,-86,-758,1520,86,6),s(a,Xn,1765,-42,-763,1520,6,12);let c=r(t);for(let m of[-1760,-890]){s(c,Wn,2525,35,m,10,330,290),s(c,Or,2518,-86,m,6,86,290),s(c,Xn,2513,-42,m,9,6,290);for(let g=-11;g<=11;g++)s(c,Xn,2517,76,m+g*11,8,229,6)}yh(a,n,991,-1276,6,0),_i(e,n,1123,37,-1316,0,288),yh(c,n,1945,-802,10,Math.PI);for(let m=-3;m<=3;m++){let g=1945+145*m;s(c,bh,g,57,-758,145,194,6),s(c,12051707,g,57,-763,137,186,5,0,"fixture"),s(c,14742779,g,30,-766,137,124,3,0,"fixture");for(let x=0;x<6;x++){let v=22+(x*29+m*37+125)%52;s(c,x%2?10206674:12113119,g+x*22.5-56,-35+v/2,-769,22.5,v,3,0,"fixture")}s(c,Wn,g,88,-772,141,5,4),s(c,Xn,g,-36,-775,145,5,17)}let l=r(c,gn.x,0,gn.z);s(l,13036281,0,328,0,1160,8,1160,0,"fixture");for(let m of[-1,1]){s(l,Wn,m*580,261,0,10,130,1160),s(l,Wn,0,261,m*580,1160,130,10),s(l,Vi,m*565,201,0,32,15,1160),s(l,Vi,0,201,m*565,1160,15,32),s(l,16772296,m*548,201,0,5,6,1100,0,"fixture"),s(l,16772296,0,201,m*548,1100,6,5,0,"fixture");for(let g=-10;g<=10;g++)s(l,Xn,m*570,266,g*54,14,115,12),s(l,Xn,g*54,266,m*570,12,115,14)}for(let m=-4;m<=4;m++)s(l,Xn,136*m,306,0,18,38,1160),s(l,Wn,0,319,136*m,1160,8,8),s(l,16774363,136*m,286,0,7,3,1070,0,"fixture");for(let m=0;m<8;m++)s(a,Xn,712+m*86,187,-1035,13,22,580),s(a,16774363,712+m*86,174,-1035,8,4,548,0,"fixture");let u=(m,g,x,v)=>s(a,Or,m,de+.26,g,x,.18,v);u(813,-870,6,250),u(1524,-995,1428,6),u(1945,-1615,1160,6);for(let m of[1655,2235])u(m,-1450,6,904);u(2380,-1325,290,6);let d=r(a,844,44,-1312);d.rotation.y=Math.PI/2,s(d,Vi,0,0,0,9,112,228),s(d,Or,-6,48,0,3,8,228),dt(d,[["ATRIUM  >",-6,15,0,3.3],["04 TO 07",-6,-24,0,2.1]]),s(a,Vi,1359,128,-1035,9,52,261),dt(a,[["< 01 TO 03",1365,128,-1035,3.2,-1]]),o(a,0),o(c,0),tx(t,n);let h=nx(e,n),f=c.children.filter(m=>[13036281,12051707,14742779].includes(m.userData.c)),p=f.map(m=>m.userData.c);return(m=480)=>{h(m);let g=m>=930,x=m<570;f.forEach((v,b)=>{let y=p[b]===13036281;v.userData.c=g?y?16764062:16636098:x?y?16180683:12836592:p[b]})}}function nx(i,{group:e,box:t,cyl:n,batchMarks:r}){let s=e(i,1190,44,-769);s.rotation.y=Math.PI;let o=e(s);t(o,Vi,0,0,0,253,148,7),t(o,Xn,-48,-13,5,138,98,4);for(let h=0;h<3;h++){let f=-92+h*44;t(o,Wn,f,-13,9,38,74,2),t(o,Or,f,12,11,29,8,2);for(let p=0;p<5;p++)t(o,bh,f,-1-p*8,11,29,2,2)}let a=e(o,-48,53,5);a.rotation.y=Math.PI/2,dt(a,[["ROUNDS",0,0,0,3]]),n(o,Wn,72,0,7,45,6,"z");for(let h=0;h<12;h++){let f=e(o,72,0,11);f.rotation.z=h*Math.PI/6,t(f,Vi,0,38,0,2,7,1)}r(o,0);function c(h,f,p){let m=e(s,72,0,p);return t(m,f,0,h/2,0,4,h,2),m}let l=c(23,Vi,13),u=c(34,Or,16);l.name="round-hour",u.name="round-minute";let d;return(h=480)=>{h!==d&&(d=h,l.rotation.z=-h*Math.PI/360,u.rotation.z=-h*Math.PI/30,l.updateMatrixWorld(!0),u.updateMatrixWorld(!0))}}var Gt=15134703,ln=2176587,Hi=14858635,cn=7967128,dl=927287;function ix(i,{box:e,cyl:t,group:n,batchMarks:r,display:s},{id:o,color:a}){let c,l=n(i);e(l,ln,585,-87,0,96,84,256),e(l,o==="planning"?cn:o==="dosimetry"?Gt:Hi,579,-50,0,110,7,266);for(let u of[-89,89]){for(let h=0;h<3;h++)h===0&&u===89||(e(l,Gt,536,-68-h*24,u,4,22,66),e(l,cn,533,-62-h*24,u,3,3,22));e(l,cn,578,-45,u,30,3,45),e(l,ln,584,-31,u,5,28,10);let d=o==="planning";if(e(l,ln,576,-3,u,7,d?69:49,d?114:78),e(l,dl,572,-3,u,2,d?64:44,d?108:72),o==="planning"){for(let f=-3;f<=3;f++)e(l,ln,571,-3+8*f,u,1,.75,102),e(l,ln,571,-3,u+12*f,1,58,.75);t(l,cn,570,-4,u+4,15,1,"x"),t(l,dl,569,-4,u+4,13,1,"x");let h=n(l,568,-4,u);h.rotation.x=u>0?Math.PI/3:0;for(let f of[-1,1])e(h,8451547,0,12*f,0,1,1,28),e(h,8451547,0,0,14*f,1,25,1);e(l,Hi,567,-4,u,1,1,50),e(l,Hi,567,-4,u,1,34,1)}else if(o==="dosimetry"&&u<0){dt(i,[["CHARGE",570,10,u,1.15],["nC",570,-18,u,1]]);let h=n(i,570,-20,u);h.rotation.y=-Math.PI/2,h.scale.setScalar(3);let f=s(h);c=p=>f(p.lastCharge)}else if(e(l,a,570,14,u,2,4,68),o==="office")for(let h=0;h<4;h++)e(l,h===0?Hi:6540481,570,6-8*h,u-28,1,5,5),e(l,cn,570,6-8*h,u-1-3*h,1,3,40-6*h);else for(let h=0;h<11;h++){let f=6+20*Math.sin((h+1)*.25);e(l,h===4?Hi:6540481,570,-21+f*.5,u-29+5.8*h,1,f,4)}}e(l,ln,544,-45,0,19,3,55);for(let u=-2;u<=2;u++)e(l,cn,544+u*3,-43,0,2,1,51);e(l,cn,605,-39,0,42,15,53),e(l,dl,583,-39,-6,3,10,33);for(let u=0;u<3;u++)e(l,a,581,-39,14+u*4,2,4,2);if(o==="office")for(let u of[-1,1]){let d=n(l,548,-43,50*u);d.rotation.y=u*.12,e(d,ln,0,0,0,27,6,32),e(d,Gt,0,3,0,24,2,29),e(d,a,8,4,0,3,1,26);for(let h=0;h<4;h++)e(d,cn,4-h*3,4,0,1,1,23)}if(e(l,ln,609,7,-125,4,108,4),e(l,Gt,579,60,-125,65,6,12),e(l,16774868,579,56,-125,60,2,10,0,"fixture"),o==="dosimetry")for(let u=0;u<2;u++){let d=-22+20*u;e(l,Gt,604,d,0,42,19,58),e(l,ln,582,d,-7,2,12,34),t(l,cn,580,d,18,6,8,"x");for(let h=0;h<4;h++)t(l,h%2?dl:a,580,d,-19+h*8,2,5,"x")}return r(l,0),c}function rx(i,e,t,n){let{group:r,box:s,batchMarks:o}=e,a=r(i,t.x,0,t.z);a.rotation.y=Math.atan2(-t.dz,t.dx),a.name=t.id;let c=r(a),l=r(c),u=r(a),d=new An().setFromCenterAndSize(new M(t.x,-10,t.z),new M(t.dx?26:232,250,t.dz?26:232)),{color:h,sign:f}=t;s(l,Gt,340,35,-290,680,330,8),s(l,Gt,340,35,284,680,330,2),s(l,10337727,340,-90,282,680,80,2),s(l,Gt,680,35,0,8,330,580);for(let b of[-1,1])s(l,Hi,340,-48,b*279,680,6,5),s(l,ln,340,-122,b*279,680,12,6),s(l,cn,340,174,b*279,680,9,6),s(l,16774111,340,176,b*275,680,5,3,0,"fixture");s(l,10337727,340,-90,-284,680,80,6),s(l,Gt,340,202,0,680,8,580);for(let b of[-1,1])s(u,Gt,0,35,b*201,10,330,180),s(u,10074810,0,-90,b*201,13,80,180),s(u,ln,0,-122,b*201,14,14,180),s(u,h,0,-9,b*111,19,241,9);s(u,Gt,0,154,0,10,91,222),s(u,ln,0,107,0,19,10,231),s(u,h,0,132,0,15,33,230),o(u,0);for(let b of[110,340,570])for(let y of[-175,0,175])s(l,cn,b,196,y,115,4,58),s(l,16776694,b,193,y,110,3,54,0,"fixture");for(let b=-2;b<=2;b++)s(l,12898512,340,197,116*b,680,2,1),s(l,12898512,340+136*b,197,0,1,2,580);if(t.id!=="simulation")for(let b of[-1,1]){let y=b*223;s(l,cn,673,44,y,7,196,89),s(l,13429498,668,44,y,4,188,82,0,"fixture"),s(l,15398647,666,2,y,2,104,82,0,"fixture");for(let _=0;_<7;_++){let S=19+(_*19+b*7+17)%46;s(l,_%2?11389916:12704226,664,-49+S/2,y-34+_*11,2,S,11,0,"fixture")}s(l,Gt,662,53,y,3,4,83),s(l,Gt,661,42,y,4,185,3);for(let _=0;_<5;_++)s(l,Gt,662,136-_*9,y,7,5,82);s(l,Hi,661,-53,y,25,6,94)}let p=t.id==="simulation"||t.id==="dosimetry"?154:107;if(t.id==="planning"){s(l,ln,672,30,0,6,320,350);for(let b=-7;b<=7;b++)s(l,cn,668,30,b*22,2,320,1);s(l,15071743,664,74,0,4,4,308,0,"fixture")}else if(t.id==="dosimetry"){s(l,cn,672,30,0,6,320,350);for(let b=0;b<2;b++){s(l,Gt,640,12+b*49,0,62,5,315);for(let y=0;y<7;y++){let _=y*44-132,S=29+b*49;s(l,ln,643,S,_,53,30,41),s(l,Gt,616,S,_,2,9,25),s(l,h,615,S,_-9,2,9,7)}}}else cl(l,s,674,0,350);s(l,h,665,p,0,6,40,308),s(l,Hi,225,-32,-258,176,194,46);for(let b=0;b<4;b++){let y=-102+b*46;s(l,ln,225,y,-234,167,40,3);for(let _=0;_<15;_++){let S=22+(b*3+_*7)%16;_%6!==5&&(s(l,[cn,Gt,h,Hi][(b+_)%4],149+_*11,y-20+S/2,-229,10,S,11),s(l,Gt,149+_*11,y-10,-223,6,3,2))}}o(l,0),dt(a,[[f,-8,132,0,2.6]]),dt(c,[[f,661,p,0,3.2]]);let m=r(c);m.name=t.id+"-contents",Ss(m,e,607,218),_i(m,e,494,38,-281,0,265);let g;if(t.id==="simulation"){let b=Td(m,e);g=y=>b(y.simulation)}else g=ix(m,e,t);let x=_d(a,c,e,t),v=n(m,e,mi(0),gi(0),h,-.91,t.id);return{room:a,inside:c,doorway:d,contents:m,colleague:v,update:g,fittings:x}}function Mh(i,e,t){let n=e.group(i),r=e.group(n),s=e.group(n);s.name="atrium-court";let o=_h(n,r,s,e),a=Bt.map(l=>rx(n,e,l,t)),c=new M;return(l,u,d)=>{let h=l.z<-265?-520:-225;if(n.visible=l.z<-745||l.x<1005||(l.x-1005)*(h- -745)<=(l.z-h)*330,!n.visible)return;let f=ri(l.x,l.z),p=f&&d&&!d.intersectsBox(a[f.index].doorway);r.visible=!p,r.visible&&o(u.shiftMinutes),s.visible=!p&&(l.z<-745||(1005-l.x)*580>=(l.z- -745)*360);for(let m=0;m<a.length;m++){let{u:g,v:x}=ii(Bt[m],l.x,l.z),{room:v,inside:b,doorway:y,contents:_,colleague:S,update:P,fittings:I}=a[m],F=u.routes?.visit,B=F?.home===v.name,N=B?n:_;if(S.parent!==N&&N.add(S),B){let C=ri(F.x,F.z);S.visible=!p||C===f,S.position.set(F.x,de,F.z),S.userData.lookAtVisitor(l,F)}else S.visible=!0;if(v.visible=s.visible||f===Bt[m],!v.visible||(I(u.routes),b.visible=f===Bt[m]||!u.routes?.closed.has(v.name)&&(!d||d.intersectsBox(y)),!b.visible))continue;let q=116+(116+580/2)*Math.max(0,-g)/250;if(_.visible=Math.abs(x)<=(g>=0?580/2:q),_.visible&&P?.(u),_.visible&&!B){let C=u.routes?.position(v.name)??0,T=u.routes?.trip;S.position.set(mi(C),de,gi(C)),S.userData.lookAtVisitor(c.set(g,l.y,x),T?.room===v.name?T:null)}}return p}}var Xe=1584192,In=793643,vn=5203577,Gi=8625069,qn=14872306,Si=14871528,un=1215894,As=5435343,Mi=14721098,ws=4423343,ai=-90,We=215,Xu=65,Mo=745;function Sh(i,e){let{group:t,box:n,batchMarks:r,phantom:s,display:o,cyl:a}=e,c=t(i,sn,0,wt);n(c,13162197,855,de-.9,110.5,900,2,1051,0,"floor");let l=t(c);n(l,15069167,855,202,110.5,900,8,1051);let u=Mh(i,e,fl),d=fl(c,e,844,469,5729702,-2.85),h=new M;n(l,Si,1085,35,-415,680,330,8),n(l,9812154,1085,-89,-415,680,81,12);for(let C of[636])n(l,Si,855,35,C,900,330,8),n(l,9812154,855,-89,C,900,81,12),n(l,un,855,-49,C,900,5,13),n(l,Xe,855,de+6,C,900,12,14);n(l,Si,1305,35,110.5,8,330,1051),n(l,Si,1025,35,Xu,560,330,9),n(l,10534080,1025,-90,Xu,560,80,14),n(l,qn,1025,-48,Xu,560,4,15);function f(C,T,D){let Z=(T+D)/2,z=D-T;n(l,Si,C,35,Z,8,330,z),n(l,9156025,C,-89,Z,10,81,z),n(l,qn,C,-48,Z,13,5,z),n(l,Xe,C,-124,Z,14,11,z),n(l,vn,C,174,Z,10,11,z)}f(416,-415,127.5),f(416,297.5,636),f(Mo,-415,-190),f(Mo,10,115),f(Mo,315,636);for(let[C,T,D,Z]of[[416,212.5,170,un],[Mo,ai,200,Mi],[Mo,We,200,ws]]){n(l,Si,C,147,T,8,106,D),n(l,Xe,C,96,T,14,10,D+14),n(l,Z,C,116,T,14,25,D+14);for(let z of[-1,1])n(l,Xe,C,-18,T+z*D/2,14,222,9),n(l,Z,C,-18,T+z*D/2,15,222,3)}n(l,Xe,738,24,61,7,93,99),n(l,Xe,738,90,61,7,31,99),n(l,1410174,734,90,19,2,18,6),n(l,1410174,553,de+.22,-254,6,.18,322);for(let[C,T]of[[52,Mi],[24,ws],[-4,un]])n(l,T,734,C,19,2,18,6);for(let[C,T,D]of[[547,ai,Mi],[580,We,ws]])n(l,D,C,de+.22,(T+164)/2,6,.18,Math.abs(T-164)+6),n(l,D,(C+928)/2,de+.22,T,928-C,.18,6),n(l,D,925,de+.22,T,5,.18,38);n(l,un,492,de+.22,187,174,.18,6);for(let C=0;C<8;C++){let T=-350+C*133;n(l,Gi,855,197,T,900,2,1.2);for(let D of[575,882,1163])n(l,Gi,D,196,T,67,4,84),n(l,16777215,D,193,T,62,3,78,0,"fixture")}for(let C of[450,705,982,1240])n(l,Gi,C,197,110,1.2,2,1051);cl(l,n,1295,477,260);for(let C=0;C<4;C++){let T=840+C*115;n(l,14861988,T,-86,603,114,83,52),n(l,qn,T,-43,602,115,4,56);for(let D of[-1,1])n(l,13015150,T+D*28,-86,576,55,79,2),n(l,Xe,T+D*7,-68,574,2,15,3)}r(l,0),_i(c,e,1010,49,626,Math.PI,335);let p=t(c);n(p,Xe,751,42,459,4,97,178),n(p,12094564,754,42,459,3,91,172);for(let[C,T]of[qn,16772538,13430258,qn].entries()){let D=399+C*40,Z=C%2?49:36;n(p,T,756,Z,D,1,48,33),n(p,un,757,Z+17,D,1,4,27);for(let z=0;z<5;z++)n(p,Gi,757,Z+9-z*5,D+z%2*3,1,1,26-z%2*6);n(p,Xe,758,Z+24,D,3,5,7)}r(p,0),_i(c,e,1138,54,-404,0,195),_i(c,e,570,27,624,Math.PI,236),Ss(c,e,1243,558),Ss(c,e,476,570),Ss(c,e,1248,-355),dt(c,[["< 04 TO 07",733,90,66,1.28],["02  STORAGE",737,116,ai,1.86],["03  CONTROL",737,116,We,1.86],["< STORAGE",733,52,67,1.35],["CONTROL >",733,24,67,1.35],["01 VAULT",733,-4,67,1.35]]);let m=t(c,260,0,0),g=t(m);for(let C of[-181,ai,1]){n(g,3690594,1031,2,C,12,259,89);for(let T of[-109,-64,-18,43,99])if(n(g,Gi,997,T,C,77,4,88),n(g,Xe,957,T,C,3,5,88),T===-109)for(let D of[-20,20])n(g,T===43?4217193:vn,995,T+18,C+D,55,31,37),n(g,Xe,967,T+23,C+D,2,3,37),n(g,qn,966,T+11,C+D,1,7,18),n(g,T===43?Mi:un,965,T+11,C+D-5,1,7,6),n(g,In,966,T+22,C+D,2,5,12);for(let T of[-1,1])n(g,Xe,958,-13,C+T*43,5,232,4)}n(g,Xe,1011,11,ai,6,56,80),n(g,un,1007,14,ai,3,2,77),n(g,Mi,957,-18,ai,4,9,82),n(g,In,983,-15.5,ai,31,2,36),n(g,Mi,983,-14.4,ai,17,.5,17),n(g,qn,972,40,ai,26,2,69);for(let C of[550,631,712]){n(g,Gi,C,-9,-378,78,240,66);for(let T of[-345,-342])n(g,T===-345?Xe:vn,C,-10,T,76,232,4);n(g,qn,C,59,-339,49,12,2),n(g,In,C+26,-14,-338,4,30,4);for(let T=0;T<4;T++)n(g,Xe,C,-73-T*6,-339,45,2,2)}let x=[["BB  01",1005,26,ai,1.63]],v={};for(let[C,{y:T,z:D,code:Z}]of Object.entries(St)){let z=v[C]=t(m,983,T+4,D);z.name="bay-"+C;let H=T===43?un:T===-18?Mi:ws;if(n(g,H,955,T,D,3,9,80),C==="bb"){s(z);continue}let E=C==="water"?39:T===43?25:22,V=C==="slabs"||C==="water"?60:48;n(z,vn,10,E/2-2,0,51,E,V),n(z,Xe,-16,E*.62,0,2,3,V),n(z,In,-17,E*.62,0,2,6,14);for(let K of[-1,1])n(z,qn,-17,E*.62,K*(V/2-6),2,7,4);n(z,H,-16,E*.24,0,2,4,V-8),r(z,0),x.push([Z,953,T,D,.97])}r(g,0),dt(m,x);let b=t(c,260,0,0);n(b,3298917,1036,12,We,10,285,280);for(let C=-6;C<=6;C++)n(b,6194834,1030,12,We+C*21,2,282,1);n(b,ws,1028,85,We,3,21,279),r(b,0);let y=t(c,1880,0,600);y.rotation.y=Math.PI;let _=t(y);n(_,Xe,980,-57,We,105,8,218),n(_,qn,978,-52,We,106,4,220);for(let C of[-1,1]){let T=We+C*84;n(_,vn,985,-95,T,86,68,48);for(let D=0;D<3;D++)n(_,Gi,941,-73-D*22,T,2,20,46),n(_,In,939,-67-D*22,T,2,3,22)}for(let[C,T]of[[We,102],[We-88,65]])n(_,Xe,985,-34,C,6,34,9),n(_,Xe,980,-48,C,27,3,42),n(_,In,973,0,C,9,66,T),n(_,1323841,968,0,C,2,59,T-6),n(_,un,966,17,C,2,2,T-7);for(let C=0;C<5;C++)n(_,vn,966,6-C*6,We-89,2,2,44),n(_,ws,964,6-C*6,We-97+C*2,2,2,28+C*4);n(_,Xe,945,-48,We,21,3,60);for(let C=0;C<5;C++)for(let T=0;T<13;T++)n(_,C===4?Gi:vn,937+C*3.7,-46,We-25+T*4.1,3,1.5,3.5);n(_,vn,945,-48,We+47,22,2,21),n(_,qn,945,-45,We+47,11,4,7),n(_,Xe,957,-42,We+82,38,16,34),n(_,vn,957,-32,We+82,37,4,32),n(_,In,954,-29,We+82,23,3,19),r(_,0),dt(b,[["03  CONTROL",1026,85,We,2]]),dt(y,[["DOOR",964,23,We-88,1.15]]);let S=dt(y,[["LASER   MM",964,23,We,1.1]]),P=dt(y,[["DEPTH   CM",964,23,We,1.1]]),I=n(y,vn,954,-26,We+82,17,4,13,0,"lit");a(y,16761937,957,-29,We+70,5,1);let F=a(y,16201539,957,-26,We+70,3.6,4,"y",4,"lit"),B=n(y,As,964,10,We-88,2,5,43,0,"lit"),N=t(y,964,-20,We);N.rotation.y=-Math.PI/2,N.scale.setScalar(3);let q=o(N);return(C,T,D,Z,z)=>{let H=u(Z,D,z);if(c.visible=!H&&ri(Z.x,Z.z)?.id!=="office"&&(Z.x<=1365||(Z.x-675)*580>=(-745-Z.z)*690),!!c.visible){d.userData.lookAtVisitor(h.copy(Z).sub(c.position));for(let E in v)v[E].visible=Hn(C,E)==="shelf";B.userData.c=T?Mi:As,I.userData.c=D.beamOn?16730169:D.enabled?Mi:vn,F.position.y=D.consoleStop?-28:-26,F.updateMatrixWorld(),S.visible=!D.water,P.visible=!!D.water,q(D.reading)}}}function wh(i,{group:e,box:t,batchMarks:n}){let r=e(i),s=e(i);t(r,12768469,537,de-.9,45,270,2,548,0,"floor");let o=e(r);t(o,15003631,537,202,45,270,8,548);for(let x of[-227,316])t(o,Si,536,35,x,267,330,6),t(o,9746875,536,-91,x,267,80,9),t(o,un,536,-48,x,267,6,10),t(o,Xe,536,-124,x,267,11,11);for(let[x,v,b]of[[411,-227,127.5],[411,297.5,316],[660,-227,-202.5],[660,-32.5,316]]){let y=(v+b)/2,_=b-v;t(o,Si,x,35,y,9,330,_),t(o,9746875,x,-91,y,11,80,_),t(o,un,x,-48,y,12,6,_),t(o,Xe,x,-124,y,13,11,_)}t(o,Si,411,150,212.5,9,98,170),t(o,Xe,410,105,212.5,18,10,183);for(let x of[128,297])t(o,Xe,410,-13,x,18,232,9);for(let x of[-159,-27,105,237])t(o,vn,536,196,x,104,4,49),t(o,14219007,536,193,x,98,3,43,0,"fixture");t(o,un,535,de+.22,47,7,.2,335),t(o,un,468,de+.22,212.5,135,.2,7),t(o,un,601,de+.22,-117.5,129,.2,7),t(o,Xe,651,34,212,6,39,132),t(o,Xe,420,34,-117,7,39,134),n(o,0),dt(r,[["< EXIT",647,34,212,2.65],["< VAULT",425,34,-117,2.5,-1]]);let a=e(s),c=e(s),l=Ze.door.x,u=Ze.door.z;t(a,Si,l,150,u,12,99,174),t(a,Xe,l,102,u,19,10,182);for(let x of[-1,1])t(a,Xe,l,-14,u+x*85,21,234,8),t(a,In,l+x*21,116,u,4,23,158),t(c,16499532,l+x*16,32,u+49,4,38,36),t(c,In,l+x*16,32,u-19,4,38,99);n(a,0);let d=[],h=[];for(let x of[-1,1]){let v=l-19*x;h.push(["01 BEAM OFF",l-24*x,116,u,1.85,x]),d.push(["RADIATION",v,40,u-19,1.37,x],["RESTRICTED",v,24,u-19,1.37,x]);let b=[],y=(P,I)=>[v,32+I*Math.sin(P),u+49+x*I*Math.cos(P)];for(let P=0;P<48;P++){let I=P*Math.PI/24,F=(P+1)*Math.PI/24;b.push(...y(I,0),...y(I,2.5),...y(F,2.5)),!(P%16>=8)&&b.push(...y(I,4),...y(I,15),...y(F,15),...y(I,4),...y(F,15),...y(F,4))}let _=new yt;_.setAttribute("position",new Ye(b,3)),_.computeVertexNormals();let S=new Ot(_,null);S.userData={c:In},c.add(S)}let f=e(s,l,-14,u);t(f,Gi,0,0,0,14,232,170),t(f,un,0,-41,0,15,38,170),t(f,vn,0,-94,0,15,44,170);let p=dt(s,h),m=dt(s,h.map(([,...x])=>["01 BEAM ON",...x]));m.userData.c=16737886,dt(c,d);let g=t(s,As,l,100,u,49,5,56,0,"lit");return(x,v,b)=>{r.visible=v||x,m.visible=!!b,p.visible=!b,g.userData.c=b?16730169:x?Mi:As,f.position.z=u+(x?172:0),c.position.z=x?172:0}}function Ah(i,{group:e,box:t,cyl:n,mesh:r,batchMarks:s}){let o=e(i),a=e(o);for(let{x:h,y:f,z:p,pitch:m,yaw:g}of Ka){let x=e(a,h,f,p);x.rotation.set(m,-g,0,"YXZ"),t(x,qn,0,0,15,15,13,19,2),n(x,In,0,0,4,5,8,"z"),n(x,vn,0,0,1,3,1,"z");let v=x.localToWorld(new M(0,0,15));n(a,In,v.x,(209+v.y)/2,v.z,2,209-v.y)}s(a,0);let c=fl(o,{group:e,box:t,cyl:n,mesh:r,batchMarks:s},...vo,1551528,-.65);c.name="vault-assistant";let l=[];for(let h of[-1,1]){let f=e(o,h<0?-455:395,68,4);h<0&&(f.rotation.y=Math.PI),t(f,In,0,0,0,6,28,104);let p=t(f,As,-3.2,10,0,1,3,98,0,"lit"),m=dt(f,[["BEAM ON",-3.5,-2,0,1.9]]),g=dt(f,[["BEAM OFF",-3.5,-2,0,1.9]]);m.name="vault-warning",m.userData.c=16741208,l.push({light:p,on:m,off:g})}let u=e(o);n(u,16761937,-68,-28,128,5.2,2,"z");let d=n(u,16201539,-68,-28,130,3.5,3,"z",4,"lit");return(h,f,p)=>{o.visible=f,c.visible=!!p.staffInside,u.rotation.y=h.rot*Math.PI/180,d.position.z=p.vaultStop?129:130;for(let{light:m,on:g,off:x}of l)g.visible=!!p.beamOn,x.visible=!g.visible,m.userData.c=g.visible?16730169:As}}function Eh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new yt,l=0;for(let u=0;u<i.length;++u){let d=i[u],h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(let u in s){let d=Th(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let m=0;m<o[u].length;++m)f.push(o[u][m][h]);let p=Th(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Th(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new tn(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let m=u.getComponent(h,p);a.setComponent(h+d,p,m)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var So=new M;function $n(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;So.copy(e),So[n]=0,So.normalize();let l=.5*o/(o+a),u=1-So.angleTo(i)/c;return Math.sign(So[t])===1?u*l:a/(o+a)+l+l*(1-u)}var pl=class i extends wr{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new M,l=new M,u=new M(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,m=new M,g=.5/o;for(let x=0,v=0;x<d.length;x+=3,v+=2)switch(c.fromArray(d,x),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[x+0]=u.x*Math.sign(c.x)+l.x*s,d[x+1]=u.y*Math.sign(c.y)+l.y*s,d[x+2]=u.z*Math.sign(c.z)+l.z*s,h[x+0]=l.x,h[x+1]=l.y,h[x+2]=l.z,Math.floor(x/p)){case 0:m.set(1,0,0),f[v+0]=$n(m,l,"z","y",s,n),f[v+1]=1-$n(m,l,"y","z",s,t);break;case 1:m.set(-1,0,0),f[v+0]=1-$n(m,l,"z","y",s,n),f[v+1]=1-$n(m,l,"y","z",s,t);break;case 2:m.set(0,1,0),f[v+0]=1-$n(m,l,"x","z",s,e),f[v+1]=$n(m,l,"z","x",s,n);break;case 3:m.set(0,-1,0),f[v+0]=1-$n(m,l,"x","z",s,e),f[v+1]=1-$n(m,l,"z","x",s,n);break;case 4:m.set(0,0,1),f[v+0]=1-$n(m,l,"x","y",s,e),f[v+1]=1-$n(m,l,"y","x",s,t);break;case 5:m.set(0,0,-1),f[v+0]=$n(m,l,"x","y",s,e),f[v+1]=1-$n(m,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ht=15068402,qe=10202811,At=6583682,ve=2635847,Tt=1055526,en=1478299,zr=5373935,ml=Math.PI,lr=ml/2,qu=new Map;function Ee(i,e=0,t=0,n=0){let r=new os;return i.add(r),r.position.set(e,t,n),r}function Wi(i,e,t,n,r,s,o,a){let c=e+":"+t;qu.has(c)||qu.set(c,e==="cyl"?new Ws(...t):e==="round"?new pl(...t):e==="box"?new wr(...t):e==="sphere"?new $s(...t):new Ys(...t));let l=new Ot(qu.get(c),null);return l.userData={c:n,tag:a},i.add(l),l.position.set(r,s,o),l}function R(i,e,t,n,r,s,o,a,c=0,l){return Wi(i,c?"round":"box",c?[s,o,a,c>=5?3:1,c]:[s,o,a],e,t,n,r,l)}function pe(i,e,t,n,r,s,o,a="y",c=s,l){let u=Wi(i,"cyl",[c,s,o,s>18?64:24],e,t,n,r,l);return a==="z"&&(u.rotation.x=lr),a==="x"&&(u.rotation.z=-lr),u}function Yu(i,e,t,n,r,s,o,a="z"){let c=Wi(i,"torus",[s,o,8,80],e,t,n,r);return a==="y"&&(c.rotation.x=lr),c}var wo=(i,e)=>{i.matrixAutoUpdate=!1,i.matrix.copy(e),i.matrixWorldNeedsUpdate=!0};function li(i,e){let t=new Map;for(let n of i.children.slice(e))n.updateMatrixWorld(!0),n.traverse(r=>{if(!r.isMesh)return;let{c:s,tag:o}=r.userData,a=s+(o??"")+(r.geometry.index?"i":"v");t.has(a)||t.set(a,{c:s,tag:o,parts:[]}),t.get(a).parts.push(r.geometry.clone().deleteAttribute("uv").applyMatrix4(r.matrixWorld))}),n.removeFromParent();for(let{c:n,tag:r,parts:s}of t.values()){let o=new Ot(Eh(s),null);o.userData={c:n,tag:r},i.add(o)}}function sx(i){R(i,10072250,-30,de-1,97,880,2,975,0,"floor");let e=Ee(i);R(e,15134708,-30,212,97,872,8,968);for(let a=-4;a<=3;a++){R(e,At,a*108,207,97,1,2,968),R(e,At,-30,207,97+a*108,872,2,1);for(let c of[-224,-10,204,418])R(e,qe,a*108+45,206,c,42,3,95),R(e,16777215,a*108+45,204,c,38,2,91,0,"fixture")}li(e,0);let t,n,r,s=[];for(let a=0;a<4;a++){let c=Ee(i);c.rotation.y=a*lr;let l=[385,465,580,405][a];s.push([c,l]),a===3?(R(c,2569800,-186.25,55,-l-3,627.5,420,5),R(c,2569800,448.75,55,-l-3,302.5,420,5)):R(c,2569800,0,55,-l-3,1250,420,5);for(let u=-7;u<=7;u++){let d=u*85;if(a===3&&(u===2||u===3)){R(c,11584978,d,166,-l,85,120,1);continue}R(c,12767962,d,53,-l,84.4,350,1),R(c,8232365,d,-70,-l+1,84.5,99,2),R(c,ve,d,-124,-l+2,85,11,3),R(c,11255499,d,151,-l+1,85,2,2),R(c,qe,d,-19,-l+2,85,3,2),R(c,en,d,105,-l+1,85,5,1),Math.abs(u)%3===2&&(R(c,ve,d,55,-l+1,6,142,2),R(c,14744319,d,56,-l+2.1,2.8,136,.4,0,"lit"))}R(c,ve,0,184,-l+5,1160,10,8),R(c,16774105,0,181,-l+10,1160,4,3,0,"fixture");for(let u of[-85,85]){R(c,ve,u,125,-l+2,57,16,2);for(let d=-2;d<=2;d++)R(c,At,u,125+d*3,-l+3,55,1,1);R(c,ht,u,-48,-l+3,26,10,2);for(let d=-1;d<=1;d++)R(c,ve,u+8*d,-48,-l+4,5,6,2)}if(a===0||a===2){for(let u of[-310,-255,-200]){R(c,2570054,u,-83,-l+29,55,92,54);for(let d of[-106,-72,-48])R(c,d===-48?qe:7440797,u,d,-l+57,54,d===-106?42:22,2),R(c,Tt,u,d+6,-l+59,23,2,3);R(c,ht,u,-35,-l+31,55,4,60),R(c,ve,u,40,-l+4,53,80,6),R(c,6785681,u,40,-l+9,52,78,5),R(c,qe,u,8,-l+13,24,2,3)}for(let u=0;u<6;u++){let d=-302+u*6;R(c,qe,d,-28,-l+36,5,12,19),R(c,u%2?en:ve,d,-26,-l+46,4,5,2)}R(c,16774105,-255,-2,-l+11,162,2,7,0,"fixture"),R(c,Tt,-238,-31,-l+24,9,8,16),R(c,ve,-238,-8,-l+19,42,29,4),R(c,1520963,-238,-8,-l+22,39,26,2);for(let u=0;u<4;u++)R(c,en,-248+u*2,-2-u*4,-l+24,12+u*4,1,1)}li(c,0),a===3&&_i(c,{box:R,cyl:pe,group:Ee,batchMarks:li},-233,41,-l+10,0,212),a===3&&(r=Ee(c),R(r,Tt,212.5,-12,-l+1,172,236,2),R(r,qe,212.5,108,-l+5,185,9,12),t=Ee(r,0,0,-l+9),R(t,ve,212.5,-12,0,170,232,8),R(t,9151925,212.5,-10,5,165,220,2),R(t,en,212.5,42,7,165,10,2),R(t,At,212.5,-97,7,165,46,2),R(t,Tt,145,-13,9,5,42,5,1),R(r,ve,212.5,123,-l+4,48,14,8),n=R(r,zr,212.5,123,-l+9,40,7,2,0,"lit")),R(c,Tt,0,0,-l+3,12,23,5,1),R(c,4784025,0,0,-l+6,6,1.2,1,0,"lit"),R(c,4784025,0,0,-l+6,1.2,6,1,0,"lit")}pe(i,2635847,0,de+.2,0,178,.6),pe(i,6781320,0,de+.55,0,176,.4),pe(i,5333362,0,de+.8,0,173,.3);for(let a of[132,133,164,170])Yu(i,a===133?qe:ve,0,de+1,0,a,.26,"y");let o=i.children.length;for(let a=0;a<120;a++){let c=Ee(i);c.rotation.y=a*ml/60,R(c,a%5?At:qe,0,de+1.1,167,.45,.1,a%5?1.7:4)}return li(i,o),(a,c,l)=>{r.visible=!l,e.visible=a.y<203&&(l||a.x>-465&&a.x<405&&a.z>-385&&a.z<580);for(let[u,d]of s)u.visible=a.x*Math.sin(u.rotation.y)+a.z*Math.cos(u.rotation.y)>-d;t.position.x=c?172:0,n.userData.c=c?16759908:zr}}function ox(i){let e=Ee(i);R(e,ve,0,-119,-156,171,20,118,6),R(e,qe,0,-45,-162,164,142,98,16),R(e,ht,0,0,-175,155,194,81,24);for(let p of[-1,1]){R(e,At,p*80,-62,-162,5,70,69,2);for(let m=0;m<12;m++)R(e,ve,p*83,-90+m*3,-160,1,1.2,49)}pe(e,ve,0,0,-132,105,31,"z");let t=Ee(i);pe(t,At,0,0,-111,112,30,"z",115),pe(t,ht,0,0,-93,115,9,"z",114),pe(t,qe,0,0,-87,114,4,"z",111),pe(t,ht,0,0,-83,111,5,"z",106),pe(t,ve,0,0,-80,93,2,"z"),Yu(t,3658959,0,0,-78.6,92,1),pe(t,5532025,0,0,-78,89,3,"z",87),pe(t,3557720,0,0,-76,79,3,"z"),pe(t,2176067,0,0,-74,60,3,"z"),Yu(t,At,0,0,-72,53,.6);let n=t.children.length;for(let p=0;p<72;p++){let m=Ee(t);m.rotation.z=p*ml/36,R(m,p%3?qe:ve,0,100,-80.1,p%3?.43:1,.5+(p%3?2:5),1)}li(t,n),R(t,qe,0,-86,-75,74,38,27,10),R(t,ht,0,-84,-70,67,35,28,8),R(t,At,0,-85,-55,45,12,3,1);for(let p=-1;p<=1;p++)R(t,Tt,0,-85+p*3,-53,39,1,1);R(t,qe,0,73,-60,78,81,52,15),R(t,ht,0,93,-38,80,53,130,15),R(t,12109777,0,83,-22,81,39,100,12),R(t,ve,0,79,-23,79,36,96,10),R(t,ht,0,98,-13,82,42,102,14),R(t,ht,0,90,1,82,52,78,14),R(t,qe,0,83,1,83,40,79,12),R(t,ht,0,85,2,83.4,38,79,12),R(t,ve,0,89,40.8,49,20,3,1.4),R(t,1187626,0,89,42.4,45,17,.7),R(t,zr,0,76.7,41.7,33,.9,.6,0,"lit");for(let p of[-1,1]){R(t,ve,p*41.6,87,1,1.5,17,34,.7),R(t,en,p*42.45,87,1,.4,14,31);for(let m=0;m<7;m++)R(t,qe,p*42.7,87,-10+m*3.3,.4,9,.65);for(let m=0;m<10;m++)R(t,At,p*40,96,-47+m*2,.7,11,.85);pe(t,ve,p*30,84,40,2,2,"z")}let r=[-10.4,10.4].map(p=>{let m=Ee(t,p,80,41);return m.scale.setScalar(1.72),ju(m)}),s=Ee(t,0,0,43.2);s.rotation.y=lr,dt(s,[["G",0,95,-15,.67],["C",0,95,5,.67]]),R(t,At,0,89,43,.6,12,.5);for(let p of[-19,2])R(t,en,p+10,95,43,6,1,.5,0,"lit"),pe(t,zr,p+16,92,43,.8,.3,"z",.8,"lit");pe(t,ve,0,67,0,34,8,"y",38),pe(t,qe,0,63,0,33,4);let o=t.children.slice(t.children.findIndex(p=>p.position.y===73)),a=Ee(i);pe(a,ht,0,58,0,30,8,"y",33),pe(a,At,0,53,0,28,3),pe(a,Tt,0,50,0,26,4),pe(a,9149604,0,48,0,22,1),R(a,Tt,0,47.3,0,21,.8,21);let c=a.children.length;for(let p=0;p<36;p++){let m=Ee(a);m.rotation.y=p*ml/18,R(m,p===0?en:At,0,57,31.5,p===0?2.7:.65,p%3?2:5,1)}li(a,c);let l=R(a,16772527,0,46.8,0,5,.2,5,0,"lit"),u=Ee(i),d=["y1","y2","x1","x2"].map((p,m)=>{let g=m>1,x=g?36:29,v=m%2?1:-1,b=R(u,g?7639464:11848413,0,100-x,0,g?12:32,5,g?32:12,.3);return y=>{b.position[g?"x":"z"]=(g?1:-1)*(y[p]*x/100+v*6)}}),h=Ft.flatMap(([p,m],g)=>[0,1].map(x=>{let v=R(u,x?6998978:13940862,0,57,-(p+m)*.215,12,5,(m-p)*.43-.015);return b=>{v.position.x=b.leaves[g][x]*.43+(x?6:-6)}}));function f(p){r[0](p.g),r[1](p.c),a.visible=!p.cut;for(let m of o)m.visible=!p.cut;if(u.visible=!!p.cut,p.cut){wo(u,zt(p));for(let m of[...d,...h])m(p)}}return{g:t,col:a,lamp:l,cut:f}}function $u(i,e){let t=e==="tube",n=e==="mv",r=Ee(i);r.rotation.z=n?0:t?-lr:lr;let s=t?100:50;R(r,At,0,-75,-71,28,31,18,5);let o=Ee(r);R(o,ve,0,-78,-46,13,15,54,4),R(o,qe,0,-78,-49,15,16,42,3);let a=Ee(r);return R(a,ht,0,-78,-22,12,12,49,3),pe(a,At,0,-78,-4,9,15,"x"),pe(a,ve,0,-78,-4,6,16,"x"),R(a,qe,0,(-78-s)/2,-4,11,Math.abs(78-s),11,3),t?(R(a,ht,0,-107,0,34,24,37,7),R(a,ve,0,-95,0,26,6,24,2),pe(a,At,0,-91,0,9,5),R(a,Tt,0,-88,0,12,2,12)):(R(a,At,0,-57,0,51,9,47,4),R(a,ht,0,-53.5,0,55,7,51,3),R(a,Tt,0,-50,0,47,.5,43),R(a,3754844,0,-49.7,0,44,.3,40),R(a,en,0,-53,25.5,26,1.4,.5)),c=>{a.position.z=-49*(1-c),o.position.z=-21*(1-c),a.position.y=(t?9:-14)*(1-c)}}function ju(i){let e=new yt,t=new tn(new Float32Array(522),3).setUsage(ki),n=new tn(new Float32Array(t.array.length),3);for(let a=0;a<n.count;a++)n.setZ(a,1);e.setAttribute("position",t),e.setAttribute("normal",n);let r=new Ot(e,null);r.userData={c:zr,tag:"lit"},r.position.set(0,5,2.72),i.add(r);let s=[[0,2,1.8,.36],[.86,1,.36,1.9],[.86,-1,.36,1.9],[0,-2,1.8,.36],[-.86,-1,.36,1.9],[-.86,1,.36,1.9],[0,0,1.8,.36]],o=[63,6,91,79,102,109,125,7,127,111];return a=>{let c=Number.isFinite(a)?a.toFixed(a>=999.95?0:1):"";if(r.name===c)return;r.name=c,t.array.fill(0);let l=0;function u(d,h,f,p){for(let[m,g]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])t.setXYZ(l++,d+m*f/2,h+g*p/2,0)}if(c){let d=c.replace(".","").padStart(4);for(let h=0;h<4;h++){let f=[-4.2,-1.6,1,4.2][h];s.forEach(([p,m,g,x],v)=>{o[d[h]]&1<<v&&u(f+p,m,g,x)})}c.includes(".")&&u(2.6,-2,.53,.53)}t.needsUpdate=!0}}function ax(i){let[e,t,n]=Nr;R(i,ve,(e-25)/2,-99,n,-25-e,5,7),pe(i,qe,e,-60,n,1.9,82),pe(i,ve,e,-26,n,2.7,14);let r=Ee(i);R(r,ve,0,0,0,15,24,4,1.5),R(r,4413803,0,0,1.85,13.8,22.5,1,.45),R(r,Tt,0,5,2.4,11.8,8,.4);for(let s of[-1,1])R(r,en,s*3,-3,2.6,5,4.2,.8),R(r,ht,s*3,-3,3.05,2.5,.45,.12);return R(r,ht,3,-3,3.05,.45,2.5,.12),R(r,zr,0,-8,2.6,10.5,2,.6),li(r,2),r.position.set(e,t,n),r.rotation.set(-.55,-1.05,0,"YXZ"),ju(r)}function lx(i){let e=Ee(i),t=Ee(e),n=Ee(i),r=ax(e);pe(e,ve,0,-126,115,40,6),R(e,qe,0,-119,115,64,13,71,6),R(e,ht,0,-99,115,54,38,57,8),R(e,At,0,-80,115,51,5,54,2);let s=R(e,8821417,0,0,115,43,1,47);R(t,ve,0,-25,115,47,24,56,4),R(t,ht,0,-18,115,56,21,68,6),R(t,At,0,-8,115,51,6,65,2);for(let l of[-1,1]){R(t,ve,l*28,-17,115,2,10,41,.9),R(t,en,l*29,-17,115,.8,7,19);for(let u=0;u<4;u++)R(t,qe,l*29.2,-17,126+u*2,.85,3,.8)}R(n,1121319,0,-2.6,52,52,4.8,228,1.7),R(n,3294034,0,-.45,52,51.8,.9,227,.4);let o=Ee(n),a=Ee(n);for(let l of[-1,1]){for(let u of Lr)R(o,qe,l*24,.06,u,2.7,.08,.5);R(a,16758094,l*24,.25,0,4.2,.4,1.8)}li(o,0),li(a,0);for(let l of[-1,1]){R(n,qe,l*26,-2,77,.25,1.4,170);for(let u=0;u<16;u++)R(n,Tt,l*26.2,-2,5+u*10,.3,1,2.8);R(n,en,l*24,.01,58,.3,.05,204)}function c(l){e.rotation.y=l.rot*re,t.position.y=l.z,s.scale.y=l.z+65,s.position.y=-80+s.scale.y/2,a.visible=ft(l)&&Lr.includes(-l.objects.water.y),a.visible&&(a.position.z=-l.objects.water.y),wo(n,ni(l))}return{updateTable:c,indicate:r}}function cx(i){let e=Ee(i);R(e,qe,15,33,0,2.5,2,43),R(e,ve,15,17,0,1,32,1),R(e,At,15,17,21.5,1.2,34,.7);let t=Ee(e,15);R(t,en,0,0,0,3,1.3,2),R(t,qe,-3.5,0,0,7,.6,.7),pe(t,en,-7.4,0,0,.7,1,"x"),R(t,16763507,1,0,22,3.4,.5,.6),R(e,ve,15,35,19,9,5,5,.45),R(e,Tt,14,35,21.54,5,2.6,.12);let n=R(e,At,14,35,21.64,4,.65,.12);pe(e,qe,18,35,21.6,.75,.4,"z");let r=Ee(e),s=pe(r,Tt,16,0,0,.25,1),o=new Ar([[16,34,0],[16,36,3],[16,36,10],[17,39,17],[18,39,23],[18,35.5,24.5],[18,35,22.5]].map(c=>new M(...c))),a=new Ot(new as(o,24,.25,6),null);return a.userData={c:Tt},r.add(a),pe(r,en,18,35,22.3,.45,1.6,"z"),c=>{let{water:l,chamber:u}=c.objects;if(e.visible=ft(c),!e.visible||(t.visible=!!u?.mounted,r.visible=t.visible&&u.connected,n.userData.c=r.visible?zr:16756307,!t.visible))return;let d=u.h+at.chamber[4]-l.h;t.position.y=d,s.position.y=(34+d)/2,s.scale.y=34-d}}function ux(i){let e=new yt,t=new tn(new Float32Array(144),3).setUsage(ki);e.setAttribute("position",t);let n=new Ot(e,null);n.userData={c:4375779,tag:"water"},i.add(n);let r;return s=>{if(n.visible=ot(s)&&je(s)>0,!n.visible)return;let o=s.objects.water,a=[o.fill,o.riseX,o.riseY].join();if(a===r)return;r=a;let c=Hf(o),l=c.map(f=>[f.x,$t+f.h,f.z]),u=c.map(f=>[f.x,$t,f.z]),d=0,h=(f,p,m)=>{t.setXYZ(d++,...f),t.setXYZ(d++,...p),t.setXYZ(d++,...m)};for(let f=0;f<c.length;f++){let p=(f+1)%c.length;f>=2&&(h(l[0],l[f-1],l[f]),h(u[0],u[f],u[f-1])),h(u[f],u[p],l[p]),h(u[f],l[p],l[f])}for(;d<t.count;)t.setXYZ(d++,...u[0]);t.needsUpdate=!0,e.computeVertexNormals(),e.attributes.normal.setUsage(ki)}}function fx(i){let e=Ee(i),t=Ee(e,...Aa);Wi(t,"cyl",[3.7,3.7,1,48],ve,0,-.6,0),Wi(t,"cyl",[3.2,3.2,.15,48],10145651,0,-.05,0),pe(t,Tt,0,.04,0,1,.06),pe(t,10145651,0,.075,0,.89,.025);for(let s of[-1,1])R(t,ve,s*2.5,.05,0,1.4,.04,.065),R(t,ve,0,.05,s*2.5,.065,.04,1.4);let n=Wi(t,"sphere",[.7,24,12],16318418,0,.11,0);n.scale.y=.32;let r=[];for(let s of[-20,20])for(let o of[-20,20]){let a=pe(e,ve,s,0,o,.95,1);r.push(a)}return s=>{if(e.visible=ft(s),!e.visible)return;let o=s.objects.water;n.position.x=.55*o.riseX,n.position.z=-.55*o.riseY;let a=Cr(o);for(let c of r){let{x:l,z:u}=c.position,d=$t-($t+l*a.x+u*a.z)/a.y;c.scale.y=.45-d,c.position.y=d+c.scale.y/2}}}function dx(i){let e=Ee(i),t=12355071;R(e,ve,-20.7,32,0,2.6,1.9,2.8),R(e,qe,-20.7,33.7,0,1.3,3.6,1.6);let n=pe(e,ve,0,ms,0,.26,1,"x"),r=Ee(e,0,ms);pe(r,ht,-1.35,0,0,.43,1.8,"x"),pe(r,t,-2.25,0,0,.48,.4,"x"),Wi(r,"sphere",[.65,16,10],t,0,0,0,"lit"),pe(e,Tt,-21.55,ms,0,.42,.6,"x");let s=Ee(e);pe(s,t,-22.4,ms,0,.52,1.4,"x");let o=new Ar([[-23,35,0],[-25,34,0],[-25,29,0],[-23,29,0],[-22,32,0]].map(c=>new M(...c))),a=new Ot(new as(o,16,.21,6),null);return a.userData={c:Tt},s.add(a),c=>{let l=c.objects.water?.detector;e.visible=!!l,l&&(e.position.z=-l.y,r.position.x=l.x,n.scale.y=l.x+20.7,n.position.x=(l.x-20.7)/2,s.visible=l.connected)}}function Ch(i){R(i,9284284,0,5,0,10,10,10,.4,"glass"),Wi(i,"sphere",[.45,16,12],11582148,0,5,0);for(let e=0;e<2;e++){let t=Ee(i,0,5,0);t.rotation.y=e*lr,R(t,ve,0,0,5,.07,9,.05),R(t,ve,0,0,5,9,.07,.05)}}function hx(i){let e={};for(let p in at)e[p]=Ee(i);let{slabs:t,bb:n,chamber:r,water:s,ruler:o}=e,a=Array.from({length:10},(p,m)=>{let g=Ee(t);return g.name="slab-"+(m+1),R(g,m%2?13031906:15265521,0,1+m*2,0,30,1.99,30,.19,"target"),R(g,en,0,1+m*2,15,.3,1.8,.08),g});Ch(n);let c=R(s,ht,0,.5,0,42,1,42),l=fx(s),u=ux(s),d=cx(s),h=dx(s),f=R(s,4375779,0,at.water[4]-it/2,0,pi,it,pi,0,"water");for(let p of[-1,1]){R(s,qe,p*20.8,16.3,p*20.8,.6,31.4,.6),R(s,qe,p*20.8,16.3,-p*20.8,.6,31.4,.6),R(s,ht,p*20.8,31.7,0,.6,.6,42),R(s,ht,0,31.7,p*20.8,42,.6,.6);for(let m=0;m<30;m++)R(s,Tt,18,1+m,p*20.55,m%5?.7:1.5,.12,.1)}pe(r,Tt,0,.4,0,.32,4,"x"),pe(r,ht,5,.4,0,.4,6,"x"),pe(r,en,2,.4,0,.42,.5,"x"),pe(r,ve,11.5,.4,0,.16,7,"x"),R(o,16764513,0,.15,0,30,.3,3,0,"target");for(let p=0;p<301;p++)R(o,Tt,-15+p*.1,.31,-1,.034,.025,p%10?p%5?.5:.8:1.5);return li(o,1),p=>{let m=je(p);a.forEach((g,x)=>{g.visible=x<On(p)}),c.scale.y=ft(p)?.55:1,c.position.y=$t-c.scale.y/2,l(p),u(p),f.visible=m>0&&!ot(p),f.scale.y=m/it,f.position.y=1+m/2,d(p),h(p);for(let g in e)e[g].visible=!!p.objects[g],p.objects[g]&&wo(e[g],Qt(p,g))}}function Rh(){let i=new os,e=Ee(i),t={group:Ee,box:R,cyl:pe,mesh:Wi,batchMarks:li,phantom:Ch,display:ju},n=Yd(i,t),r=Ee(i),s=Ah(e,t),o=wh(r,t),a=Ee(i),c=Sh(a,t);a.updateMatrixWorld(!0);let l=sx(e),{g:u,col:d,lamp:h,cut:f}=ox(e),p=$u(u,"mv"),m=$u(u,"tube"),g=$u(u,"panel"),x=Ee(e),{updateTable:v,indicate:b}=lx(x),y=hx(x);return{root:i,setup:x,indicate:b,update(_,S,P,I,F=!1,B=!1,N={},q,C){n(B&&C,N.inventory??_);let T=S.x<Pt,D=B&&F&&id(S);e.visible=!B||T||D,r.visible=B,a.visible=B&&(!T||D),B&&(o(F,T,N.beamOn),a.visible&&c(N.inventory??_,F,N,S,q),r.updateMatrixWorld()),e.visible&&(l(S,F,B),s(_,B,N),f(_),wo(u,us(_)),wo(d,zt(_)),h.visible=_.light,h.scale.set((_.x2-_.x1)*.532/5,1,(_.y2-_.y1)*.532/5),h.position.set((_.x2+_.x1)*.266,46.8,-(_.y2+_.y1)*.266),p(P),m(I),g(I),v(_),y(_),e.updateMatrixWorld(!0))}}}var wi=(...i)=>new M(...i),Ph={floor:1,lit:2,water:3,glass:4,target:5,fixture:6},gl=i=>Math.max(0,Math.min(1,i));function Zu(i,e,t){let n=i.getContext("2d"),r=t??Rh(),s=new Hs(33,1,1,2400),o=document.createElement("canvas");t||(o.id="vaultGL",o.setAttribute("aria-hidden","true"),i.before(o));let a=new Set;r.root.traverse(U=>{U.isMesh&&a.add(U.geometry)});let c={lighting:1,geometries:a.size,profile:"standard",enabled:!1},l=null,u=!1;function d(){u=!0,l=null,h("cpu"),e()}function h(U){c.gpu=null;let O=U==="smooth";if(U!=="cpu"&&!u&&l?.smooth!==O){let Pe=o.cloneNode(!1),ne;try{if(ne=Pe.getContext("webgl2",{alpha:!1,antialias:O,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0}),!ne)throw new Error("WebGL 2 unavailable");let ie=xh(ne,r,Ph,c),ee=ne.getContextAttributes().antialias;o.removeEventListener("webglcontextlost",d),o.replaceWith(Pe),o=Pe,o.addEventListener("webglcontextlost",d),l?.gl.getExtension("WEBGL_lose_context")?.loseContext(),l={...ie,gl:ne,smooth:O,aa:ee}}catch(ie){ne?.getExtension("WEBGL_lose_context")?.loseContext(),u=!l,console.warn("Unable to initialize requested WebGL mode.",ie)}}o.hidden=U==="cpu"||!l,i.dataset.renderer=o.hidden?"CPU":l.aa?"WebGL 2 + AA":"WebGL 2"}h(t?"cpu":"auto");let f,p,m,g,x,v,b,y,_,S,P=new Float32Array(3e4),I=new Be,F,B=s.position;function N(U,O){if(!(U===p&&O===m&&(o.hidden?S:!S))){if(p=i.width=U,m=i.height=O,!o.hidden){o.width=U,o.height=O,S=_=f=x=b=y=v=null;return}S=n.createImageData(U,O),_=S.data,f=new Uint8Array(U*O),x=new Float32Array(U*O),b=new Uint32Array(U*O),y=new Uint8Array(U*O),v=new Float32Array(U*O)}}let q=s.matrixWorldInverse;function C(U){let{position:O,normal:Pe}=U.geometry.attributes,ne=U.geometry.index?.array;c.calls++,c.triangles+=(ne?.length??O.count)/3,P.length<O.count*4+8&&(P=new Float32Array(O.count*4+8));let ie=O.array,ee=Pe.array,$=U.matrixWorld.elements,ge=I.multiplyMatrices(q,U.matrixWorld).elements,De=U.userData.c,le=Ph[U.userData.tag]||0,X=P;for(let J=0,te=0;J<ie.length;J+=3,te+=4){let Q=ie[J],ue=ie[J+1],xe=ie[J+2],Fe=-(ge[2]*Q+ge[6]*ue+ge[10]*xe+ge[14]);Math.abs(Fe)<1e-5&&(Fe=-1e-5),X[te]=p/2+g*(ge[0]*Q+ge[4]*ue+ge[8]*xe+ge[12])/Fe,X[te+1]=m/2-g*(ge[1]*Q+ge[5]*ue+ge[9]*xe+ge[13])/Fe,X[te+2]=1/Fe,Q=ee[J],ue=ee[J+1],xe=ee[J+2];let He=$[0]*Q+$[4]*ue+$[8]*xe,Je=$[1]*Q+$[5]*ue+$[9]*xe,mt=$[2]*Q+$[6]*ue+$[10]*xe,$e=1/(Math.sqrt(He*He+Je*Je+mt*mt)||1);He*=$e,Je*=$e,mt*=$e;let gt=Math.max(0,-.45*He+.81*Je+.37*mt),se=Math.max(0,.7*He+.44*Je-.55*mt),Dt=Math.max(0,-.65*He+.62*Je+.44*mt);X[te+3]=le===2?1:.7+.115*Je+.35*gt+.27*se+.26*Dt**20}let oe=ne?ne.length:O.count;for(let J=0;J<oe;J+=3){let te=ne?ne[J]*4:J*4,Q=ne?ne[J+1]*4:te+4,ue=ne?ne[J+2]*4:Q+4;if(ce(te)&&ce(Q)&&ce(ue))continue;let xe=te/4*3,Fe=Q/4*3,He=ue/4*3,Je=ie[Fe]-ie[xe],mt=ie[Fe+1]-ie[xe+1],$e=ie[Fe+2]-ie[xe+2],gt=ie[He]-ie[xe],se=ie[He+1]-ie[xe+1],Dt=ie[He+2]-ie[xe+2],Zt=mt*Dt-$e*se,ze=$e*gt-Je*Dt,ke=Je*se-mt*gt,Dn=Math.abs($[0]*Zt+$[4]*ze+$[8]*ke),Xt=Math.abs($[1]*Zt+$[5]*ze+$[9]*ke),qt=Math.abs($[2]*Zt+$[6]*ze+$[10]*ke),Mt=Dn>100*(Xt+qt)?1:Xt>100*(Dn+qt)?2:qt>100*(Dn+Xt)?3:0;if(!ce(te)&&!ce(Q)&&!ce(ue)){be(te,Q,ue,Mt);continue}let Me=[],Se=O.count*4;for(let[we,st]of[[te,Q],[Q,ue],[ue,te]]){if(ce(we)||Me.push(we),ce(we)===ce(st))continue;let kt=1/X[we+2],Zn=1/X[st+2],hn=(1-kt)/(Zn-kt);X[Se]=X[we]*kt*(1-hn)+X[st]*Zn*hn,X[Se+1]=X[we+1]*kt*(1-hn)+X[st+1]*Zn*hn,X[Se+2]=1,X[Se+3]=X[we+3]*(1-hn)+X[st+3]*hn,Me.push(Se),Se+=4}for(let we=2;we<Me.length;we++)be(Me[0],Me[we-1],Me[we],Mt)}function ce(J){return X[J+2]<0||X[J+2]>1}function be(J,te,Q,ue){let xe=X[J],Fe=X[J+1],He=X[te],Je=X[te+1],mt=X[Q],$e=X[Q+1],gt=(mt-xe)*(Je-Fe)-($e-Fe)*(He-xe);if(gt<=1e-5)return;let se=Math.max(0,Math.ceil(Math.min(xe,He,mt))),Dt=Math.min(p-1,Math.max(xe,He,mt)),Zt=Math.max(0,Math.ceil(Math.min(Fe,Je,$e))),ze=Math.min(m-1,Math.max(Fe,Je,$e));if(se>Dt||Zt>ze)return;let ke=(Fe-$e)/gt,Dn=(Je-Fe)/gt,Xt=(mt-xe)/gt,qt=(xe-He)/gt,Mt=X[J+2],Me=X[te+2]-Mt,Se=X[Q+2]-Mt,we=X[J+3],st=X[te+3]-we,kt=X[Q+3]-we;for(let Zn=Zt;Zn<=ze;Zn++){let hn=ke*(se-xe)+Xt*(Zn-Fe),pr=Dn*(se-xe)+qt*(Zn-Fe),Ei=Zn*p+se;for(let Co=se;Co<=Dt;Co++,Ei++,hn+=ke,pr+=Dn){if(hn<-1e-5||pr<-1e-5||hn+pr>1.00001)continue;let Ro=Mt+Me*hn+Se*pr;Ro<=x[Ei]||(x[Ei]=Ro,x!==Z&&(f[Ei]=ue,y[Ei]=le,v[Ei]=we+st*hn+kt*pr,b[Ei]=De))}}}}let T=t?192:768,D,Z;function z(U,O){if(D===U)return;D=U,Z??=new Float32Array(T*T);let Pe=[p,m,g,x,q];p=m=T,g=T/.42,x=Z,Z.fill(0),q=O,r.setup.traverseVisible(ne=>{ne.isMesh&&C(ne)}),[p,m,g,x,q]=Pe}function H(U,O){let Pe=to(U),{x:ne,y:ie,z:ee}=B,$=F,ge=zt(U).invert().elements,De=Ks(U),le=Math.min(1.5,p/1e3),X=Math.max(1,Math.round(3*le)),oe=Math.round(11*le)||2,ce=[X,-X,X*p,-X*p,oe,-oe,oe*p,-oe*p],be=Math.cos(U.rot*re),J=Math.sin(U.rot*re);for(let te=0,Q=0;te<m;te++){let ue=(m/2-te)/g;for(let xe=0;xe<p;xe++,Q++){let Fe=Q*4,He=x[Q];if(_[Fe+3]=255,!He){_[Fe]=38,_[Fe+1]=51,_[Fe+2]=69;continue}let Je=1/He,mt=(xe-p/2)/g,$e=ne+Je*($[0]*mt+$[4]*ue-$[8]),gt=ie+Je*($[1]*mt+$[5]*ue-$[9]),se=ee+Je*($[2]*mt+$[6]*ue-$[10]),Dt=y[Q],Zt=b[Q],ze=v[Q]*c.lighting,ke=0;if(!O&&Dt!==2){for(let Me=0;Me<8;Me++){let Se=(x[Q+ce[Me]]-He)*Je*Je;Se>0&&Se<60&&(ke+=Math.min(1,Se/(Me<4?4:12))*(1-Se/60))}ze*=1-ke*.087}if(gt<de+2){let Me=$e*be-se*J,Se=$e*J+se*be-114,we=$e*$e*6e-5+(se+119)*(se+119)*1e-4,st=(Me*Me+Se*Se)*26e-5;if(ze*=1-.54/(1+we*we)-.56/(1+st*st)-.14/(1+(Me*Me+Se*Se*.1)*32e-5),ze*=1-.1*gl(($e*$e+se*se)/12e4),Dt===1){ze*=uh($e,se,fe.monitor.routes?.positions,fe.monitor.routes?.visit);let kt=Math.min(Math.abs($e-Math.round($e/60)*60),Math.abs(se-Math.round(se/60)*60));ze*=1-.095*gl(1-kt/(.25+.9*Je/g))}}let Dn=mt*mt+ue*ue;if(ze*=1-Math.min(.13,.065*Dn),Dt===6)ze=c.lighting;else if(gt>148&&gt<212){let Me=gl((gt-148)/37);ze+=.21*c.lighting*Me*Me*(3-2*Me)}let Xt=(Zt>>16)*ze,qt=(Zt>>8&255)*ze,Mt=(Zt&255)*ze;if(Dt===2&&(Xt=Zt>>16,qt=Zt>>8&255,Mt=Zt&255),Dt===3||Dt===4){let Me=Dt===3?.56:.65;Xt+=Me*74,qt+=Me*36,Mt+=Me*42}if(U.light){let Me=Ke-(ge[1]*$e+ge[5]*gt+ge[9]*se);if(Me>54&&Me<220){let Se=(ge[0]*$e+ge[4]*gt+ge[8]*se)*100/Me,we=-(ge[2]*$e+ge[6]*gt+ge[10]*se)*100/Me;if(Se>=U.x1&&Se<=U.x2&&we>=U.y1&&we<=U.y2&&Z[Math.round(T*(.5-we/42))*T+Math.round(T*(.5+Se/42))]*(Me-.23)<=1){let st=Math.min(59,Math.floor(we<-10?we+20:we<10?30+we*2:we+40));if(st>=0&&Se>=U.leaves[st][0]&&Se<=U.leaves[st][1]){let kt=Math.min(Math.abs(Se),Math.abs(we))<Math.max(.05,.48*Je/g)?.52:1;Xt=(Xt*.35+210)*kt,qt=(qt*.32+128)*kt,Mt=(Mt*.23+10)*kt}}}}if(U.laser&&$e<=Ni&&gt>de+2&&Dt!==2){let Me=f[Q],Se=Math.min(Me===1?1e3:Math.abs($e-Pe.x),Me===2?1e3:Math.abs(gt-Pe.y),Me===3?1e3:Math.abs(se-Pe.z)),we=Math.max(.055,Je/g);if(Se<we*5){let st=gl(1.22-Se/we),kt=.55/(1+2*(Se/we)**2);Xt=Xt*(1-.86*st)+12*st,qt+=200*(st+kt),Mt=Mt*(1-.45*st)+88*(st+kt)}}_[Fe]=Xt,_[Fe+1]=qt,_[Fe+2]=Mt}}n.putImageData(S,0,0)}let E=new Gs,V=new Be;function K(U){let O=U.clone().applyMatrix4(s.matrixWorldInverse);return[p/2-g*O.x/O.z,m/2+g*O.y/O.z,-O.z]}function Le(U,O,Pe,ne=1,ie=!1,ee=!1){let $=mh(U,O,E.planes);if(!$)return;let[ge,De,le]=K($[0]),[X,oe,ce]=K($[1]);if(!o.hidden&&!ee)return l.line(ge,De,le,X,oe,ce,Pe,ne,ie);let be=Math.min(2500,Math.ceil(Math.hypot(X-ge,oe-De)/2))||1;n.beginPath(),n.lineWidth=ne,n.strokeStyle=Pe;let J=!1;for(let te=0;te<=be;te++){let Q=te/be,ue=ge+(X-ge)*Q,xe=De+(oe-De)*Q,Fe=(1-Q)/le+Q/ce,He=ee||Fe*1.002>=x[Math.round(xe)*p+Math.round(ue)];He&&J?n.lineTo(ue,xe):n.moveTo(ue,xe),J=He}ie&&n.setLineDash([5,5]),n.stroke(),n.setLineDash([])}function Ve(U,O,Pe,ne){n.strokeStyle="#182631",n.lineWidth=2*Pe,n.beginPath(),n.arc(U,O,6*Pe,0,Math.PI*2),n.stroke(),n.fillStyle=ne,n.beginPath(),n.arc(U,O,4.5*Pe,0,Math.PI*2),n.fill()}function pt(U,O){if(U.laser){let{x:De,y:le,z:X}=to(U);for(let[oe,ce]of[[wi(-405,le,X),wi(405,le,X)],[wi(De,le,495),wi(De,le,-300)],[wi(De,250,X),wi(De,le,X)]])Le(oe,ce,"#39ff9320",4*O),Le(oe,ce,"#46ff9caa",1.15*O)}let Pe=zt(U),ne=Rr(U),{distance:ie}=rr(U),ee=Math.min(155,ie),$=(De,le,X)=>wi(De*X/100,100-X,-le*X/100).applyMatrix4(Pe);if(U.beam){let De=Ks(U),le=[];for(let oe=0;oe<De.length;oe++){let[ce,be,J,te]=De[oe],Q=De[oe-1],ue=De[oe+1];for(let[xe,Fe]of[[0,ce],[1,be]])(!Q||Q[3]!==J||Q[xe]!==Fe)&&le.push([Fe,J]),(!ue||ue[2]!==te||ue[xe]!==Fe)&&le.push([Fe,te]);Le($(ce,J,ee),$(ce,te,ee),"#ffe29a",1.2*O),Le($(be,J,ee),$(be,te,ee),"#ffe29a",1.2*O),(!Q||Q[3]!==J)&&Le($(ce,J,ee),$(be,J,ee),"#ffe29a",1.2*O),(!ue||ue[2]!==te)&&Le($(ce,te,ee),$(be,te,ee),"#ffe29a",1.2*O)}let X=le;if(le.length>8){X=[];for(let oe=0;oe<8;oe++){let ce=oe*Math.PI/4,be=([te,Q])=>te*Math.cos(ce)+Q*Math.sin(ce),J=le.reduce((te,Q)=>be(te)>be(Q)?te:Q);X.includes(J)||X.push(J)}}for(let[oe,ce]of X)Le($(oe,ce,U.cut?0:53.3),$(oe,ce,ee),"#ffcf69aa",O);if(le.length===4&&ee>53.3&&!U.cut){let oe=[le[0],le[1],le[3],le[2]];n.fillStyle="#ffcb5620";for(let ce=0;ce<4;ce++){let be=oe[ce],J=oe[(ce+1)%4],te=ph([$(...be,53.3),$(...J,53.3),$(...J,ee),$(...be,ee)],E.planes);if(!(te.length<3)){n.beginPath();for(let Q of te){let[ue,xe]=K(Q);n.lineTo(ue,xe)}n.fill()}}}Le(ne,$(0,0,164),"#ffda85",1.35*O,!0)}if(U.objects.chamber){let De=Ge(U),le=De?.center??bt(U,"chamber"),X=De?.submerged;if(X){let J=le.clone().setY(De.surface.y);Le(J,le,"#132839",3*O,!1,!0),Le(J,le,"#f7faff",1.5*O,!0,!0);let te=wi(1,0,0).transformDirection(Qt(U,"chamber")),Q=ue=>le.clone().addScaledVector(te,ue);Le(Q(-2),Q(15),"#182631",4*O,!1,!0),Le(Q(2),Q(8),"#edf3fb",2.5*O,!1,!0)}let[oe,ce,be]=K(le);be>0&&(X||!o.hidden||be*x[Math.round(ce)*p+Math.round(oe)]>1.01)&&Ve(oe,ce,O,"#ffca73")}let ge=oo(U);if(ge&&E.containsPoint(ge)){let[De,le]=K(ge);Ve(De,le,O,"#ce97ff")}if(U.objects.bb){let[De,le,X]=K(bt(U,"bb"));X>0&&(n.fillStyle="#253344",n.strokeStyle="#f8fafa",n.lineWidth=O,n.beginPath(),n.arc(De,le,Math.max(2,g*.45/X),0,Math.PI*2),n.fill(),n.stroke())}if(U.markers||U.cut){Le(ne,wi(),"#ffce71",1.4*O,!0,!0);for(let[De,le,X]of[[ne,"MV source","#ffd580"],[wi(),"Isocenter","#7dfbe9"]]){let[oe,ce,be]=K(De);be<1||(n.save(),n.translate(oe,ce),n.scale(O,O),n.strokeStyle=X,n.lineWidth=1.5,n.beginPath(),n.arc(0,0,6,0,Math.PI*2),n.stroke(),n.fillStyle=X,n.beginPath(),n.arc(0,0,2,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(5,-5),n.lineTo(32,-28),n.lineTo(42,-28),n.stroke(),n.fillStyle="#0a1727e6",n.fillRect(42,-41,87,26),n.fillStyle=X,n.font="600 13px Inter, sans-serif",n.fillText(le,50,-23),n.restore())}}}function fe(U,O,Pe,ne,ie,ee){let{clientWidth:$,clientHeight:ge}=i;c.calls=c.triangles=c.visible=0,c.textures=o.hidden?0:1;let{width:De,height:le,scale:X}=t?i:dh($,ge,devicePixelRatio,ie,!o.hidden,c.profile);if(N(De,le),s.fov=ee?.fov??33,s.aspect=p/m,s.far=ee?.department&&ee.x>=Pt?4200:2400,s.updateProjectionMatrix(),g=m/(2*Math.tan(s.fov*re*.5)),ee)B.set(ee.x,ee.y,ee.z),s.rotation.set(ee.pitch,-ee.yaw,0,"YXZ");else{let{az:J,el:te,dist:Q,target:ue}=O;B.set(Math.sin(J)*Math.cos(te),Math.sin(te),Math.cos(J)*Math.cos(te)).multiplyScalar(Q).add(ue),s.lookAt(ue)}s.updateMatrixWorld(),E.setFromProjectionMatrix(V.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),F=s.matrixWorld.elements,c.steps=fe.monitor.routes?.positions,c.visitor=fe.monitor.routes?.visit,r.update(U,B,Pe,ne,c.door,ee?.department,fe.monitor,E,ee?.cart),ee?.department&&B.x>=Pt&&(U={...U,light:!1,laser:!1});let ce=U.light&&hh(U),be=U.light&&zt(U).multiply(new Be().makeTranslation(0,Ke,0)).multiply(new Be().makeRotationX(-Math.PI/2)).invert();if(o.hidden?(U.light&&z(ce,be),x.fill(0),r.root.traverseVisible(J=>{J.isMesh&&al(J,E)&&(c.visible++,C(J))}),H(U,ie)):(n.clearRect(0,0,p,m),l.render(U,s,g,ce,be,E)),!t)return ee?.department?B.x<Ni&&pt({...U,beam:!1},X):pt(U,X),o.hidden||l.flush(),s}if(!t){let U,O,Pe=new Qa((ne,ie,ee,$,ge,De,le,X)=>{U||(O=document.createElement("canvas"),O.width=ne.width,O.height=ne.height,U=Zu(O,null,r)),Object.assign(U.stats,{lighting:le,door:X}),U.monitor=De,U(ee,null,$,ge,!0,ie),ne.getContext("2d").drawImage(O,0,0)});fe.capture=(ne,ie,ee,$,ge)=>{Pe.update(ne,ie,ee,$,fe.monitor,c.lighting,c.door,ge),c.feedFrames=Pe.frames}}return fe.monitor={},fe.indicate=r.indicate,fe.stats=c,fe.setMode=h,fe}var px={cut:bo,box:au,book:ou,walk:gu,notebook:wu,reset:Ru,down:cu,focus:Fu,expand:hu,plus:Cu,minus:bu,wide:yu,orbit:Au,move:Su,mouse:Mu,info:el,Machine:nl,Field:Du,Couch:su,Equipment:lu,QA:il,rotation:Pu,imaging:_u,eye:pu,mv:Tu,kv:Lu,laser:fu,light:Bu,beam:uu,markers:vu,slabs:bo,water:du,chamber:Eu,bb:il,ruler:Iu,close:Nu,slider:Uu,mlc:tl,iso:mu,locate:xu,remove:ku},k=i=>document.querySelector(i),vl=i=>[...document.querySelectorAll(i)],ur=i=>'<b data-icon="'+i+'"></b>';function Fh(){for(let i of vl("b[data-icon]:empty")){let[e,t,n]=px[i.dataset.icon];i.innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+n.map(([r,s])=>"<"+r+" "+Object.entries(s).map(([o,a])=>o+'="'+a+'"').join(" ")+"/>").join("")+"</svg>"}}var Qe=k("#scene"),Yt=Zu(Qe,()=>{nf(),Mn()}),ci=k("#panel"),Ln=k("dialog"),fi=new Map,jn=[],Ti=[],ui=[],Cs=[],fr=[],Oe=!1,Hr=100,bn=null,Uh={start:0,end:it,step:1},Rs={...Uh},me=new rl(i=>Ai!=="Equipment"||rn(w,Ge(w)).error?!1:(Pr(w,i),sf()),()=>Wt()),w=ir(),Ai="Machine",_t=null,ye={},yl=0,Bh=0,Ts=0,Es=0,Ju=0,Ku=!1,Qu=i=>+i.toFixed(2),Lt=i=>i.toFixed(1),dn=Xd(),Gr=qd(()=>w,i=>{me.reset(),eo(w),Wt(i),i&&dn.placement(w)}),_n=Qd(Qe,()=>w,Mn,Yt.monitor),kh=new La,jt=Od({shift:kh,audio:dn,walk:_n,state:()=>hr?.state??w,pause:()=>me.pause(),refresh:Wt,rebuild:It,notes:Cs,modal:fn,log:fr,review:()=>Ao("logQA"),water:{logs:{exposures:jn,pairs:Ti,survey:ui},exportBench(i){dr("mpvl-instrument-bench.csv",i)},exportCharge(){dr("mpvl-synthetic-charge.csv",Cc(sr(jn)))},get meter(){return Oe},get mu(){return Hr},count(i){return i==="survey"?ui.length:i==="pair"?Ti.length:Oe?jn.length:fi.size},maxMU:no,review(i){if(i==="survey")return Ao("surveyReview");if(i==="pair")return Ao("reviewPairs");ef()},setup(){ae||_t||me.active||(Qs(w),Oe=!0,It())},setMeter(i){Oe=i,Wt()},acquire(i){if(!jt.active||me.active||ae||_t)return;if(i==="survey")return Hh();if(i==="pair"){let t=Vh();return t?"Saved pair \xB7 Moving "+Lt(t.raw)+" \xB7 Fixed "+Lt(t.reference)+" \xB7 Corrected "+Lt(t.corrected)+" a.u.":void 0}if(!sf())return;let e=rn(w,Ge(w)).depth;return"Saved at "+Lt(e)+" cm \xB7 "+(Oe?bn.charge.toFixed(3)+" nC":Lt(fi.get(e))+" a.u.")}},transfer(i,e){ae||_t||me.active||(e?!e.place(w):!Va(w,i))||(dn.transfer(i),It())},restoreKit(i,e){w=i,Oe=e,It()},equipment(i,e){ae||_t||me.active||!ka(w,i,e)||(i==="water"&&["place","prepare"].includes(e)&&(Oe=!0),dn.equipment(w,e),It())},record(i){if(ae||_t||me.active)return;let e=qh(i);return e&&dn.consoleReading(),e},edit(i,e){if(!(ae||me.active||!_n.held)){if(i==="width"||i==="position")return Gh(i,e);if(Object.hasOwn(Rt,i))return td(w,i,e),Wt();if(i==="slabs")return Sc(w,e)&&dn.placement(w),Wt();if(i==="index")return Wf(w,e)?(dn.placement(w),It()):void 0;["z","depth","mu","riseX","riseY","refDrift"].includes(i)?Eo(i,e):w[i]=e,Wt()}}}),mx=eh(Qe,Yt.stats,Mn);k("#lighting").onchange=i=>{Yt.stats.lighting=+i.target.value,Mn()};k("#door").onchange=i=>{if(!i.target.checked&&_n.inDoorway){i.target.checked=!0;return}Yt.stats.door=i.target.checked,Wt(),dn.door()};function nf(){k("#rendererStatus").textContent=Qe.dataset.renderer}k("#rendererMode").onchange=i=>{Yt.setMode(i.target.value),nf(),Mn()};nf();function Yn(i="Perspective"){let e=Qe.clientWidth/Qe.clientHeight,[t,n,r,s]={Perspective:[-48,18,635,7],Front:[0,5,640,0],Side:[-90,4,608,0],Overhead:[0,89.99,655,0],Isocenter:[-35,25,145,0],Head:[-25,-19,125,0]}[i]||[-48,18,635,7];ye={az:t*re,el:n*re,dist:r*Math.max(1,1.19/e),target:new M(0,i==="Perspective"?-9:i==="Head"?65:0,s)},k("#view").value=i,Mn()}function Mn(i=!1){Ku=i,clearTimeout(Bh),yl||(yl=requestAnimationFrame(Nh))}function Nh(i){if(i-Ju<15){yl=requestAnimationFrame(Nh);return}k("#view").value==="Head"&&(ye.target.set(65*Math.sin(w.g*re),65*Math.cos(w.g*re),0),ye.az=Math.atan2(-.41*Math.cos(w.g*re)-.33*Math.sin(w.g*re),.85),ye.el=Math.asin(.41*Math.sin(w.g*re)-.33*Math.cos(w.g*re))),yl=0;let e=Math.min(.18,(i-Ju)/470);Ju=i,Ts+=et(+w.mv-Ts,-e,e),Es+=et(+w.kv-Es,-e,e);let t=Ts!==+w.mv||Es!==+w.kv,n=_n.advance(i),r=jt.advanceStaff(i);t||=r;let s=performance.now(),o=jt.cameras,a=!!o?.[1];try{Yt.capture(o,w,Ts,Es,i)}catch(l){console.warn("Vault camera unavailable",l),Yt.capture(null),a=null}o&&jt.cameraStatus(a);let c=Yt(w,ye,Ts,Es,Ku||t,_n.view);dn.frame(c,w,Ts,Es,i,jt.active),jt.active?jt.draw(c):(Gr.draw(c),gx(c)),mx(i,performance.now()-s),n?Mn(!0):t?Mn():Ku&&Qe.dataset.renderer==="CPU"&&(Bh=setTimeout(()=>Mn(),240))}function gx(i){let e=k("#axis").getContext("2d");e.clearRect(0,0,210,210),e.save(),e.translate(105,105);let t=[[1,0,0,"X","#ff797c"],[0,0,-1,"Y","#61e2a8"],[0,1,0,"Z","#75b5ff"]];for(let[n,r,s,o,a]of t){let c=new M(n,r,s).transformDirection(i.matrixWorldInverse),l=c.x*64,u=-c.y*64;e.beginPath(),e.moveTo(-l*.6,-u*.6),e.lineTo(0,0),e.lineWidth=4,e.strokeStyle=a+"66",e.stroke(),e.beginPath(),e.moveTo(0,0),e.lineTo(l,u),e.strokeStyle=a,e.stroke(),e.fillStyle=a,e.beginPath(),e.arc(l,u,18,0,Math.PI*2),e.fill(),e.fillStyle="#112130",e.font="bold 23px Inter, sans-serif",e.textAlign="center",e.fillText(o,l,u+8)}e.restore()}function Ih(i,e=!1){let t=i.getContext("2d"),n=i.width,r=n/46;t.save(),t.fillStyle="#0a1320",t.fillRect(0,0,n,n),t.translate(n/2,n/2),t.scale(r,-r),e||t.rotate(w.c*re),!e&&w.c%90!==0&&t.scale(.76,.76);let s=(a,c,l,u,d)=>{t.fillStyle=d,t.fillRect(a,c,l,u)};e&&Ft.forEach(([a,c],l)=>{let[u,d]=w.leaves[l],h=l===w.pair;s(-20,a,u+20,c-a-.04,h?"#21978b":"#355564"),s(d,a,20-d,c-a-.04,h?"#21978b":"#46556b"),h&&s(-20,a,40,c-a,"#5eeeda44")});for(let[a,c,l,u]of Ks(w))s(a,l,c-a,u-l,"#f4c96799");for(let a=-20;a<=20;a+=e?1:5){let c=a===0?"#b3d5e8aa":a%5?"#7499ba1a":"#7499ba40";s(a,-20,1.5/r,40,c),s(-20,a,40,1.5/r,c)}t.strokeStyle="#ffda83",t.lineWidth=e?.105:.31,t.strokeRect(w.x1,w.y1,w.x2-w.x1,w.y2-w.y1),t.fillStyle="#f9fbff",t.beginPath(),t.arc(0,0,e?.14:.46,0,Math.PI*2),t.fill();let o=Fc(w);o&&(t.beginPath(),t.arc(o.u,o.v,e?.42:.93,0,Math.PI*2),t.fillStyle="#ce97ff",t.fill(),t.lineWidth=e?.12:.3,t.strokeStyle="#241434",t.stroke()),t.scale(1,-1),t.font="600 "+(e?1.05:3.1)+"px Inter, sans-serif",t.textAlign="center",t.fillStyle="#adbfce";for(let[a,c,l]of[["Y",0,-20.2],["X",21,1]])t.fillText(a,c,l);if(e)for(let a=-20;a<=20;a+=5)t.fillText(a,a,21.6),t.fillText(a,-21.5,-a+.3);t.restore()}function Wt(i=!1){let{distance:e,name:t}=rr(w),n=ae?.id==="odi";Yt.indicate(ae?null:e),n&&(e=ae.result.indicated),ae&&(k("#instrument").innerHTML=oh(ae)),k("#bev").disabled=!!ae,k("#bev").title=ae?"Field controlled by QA setup":"Expand beam\u2019s-eye view",k("#odi").innerHTML=Number.isFinite(e)?e.toFixed(n?2:1)+" <em>cm</em>":"\u2014",k("#odiRow").title=t?"Optical distance to "+t:"Central axis misses all setup surfaces",k("#dims").innerHTML=Qu(w.x2-w.x1)+" \xD7 "+Qu(w.y2-w.y1)+" <em>cm</em>",jt.active||Ih(k("#field")),k("#editor")&&Ih(k("#editor"),!0);for(let r of vl("[data-key]")){let s=r.dataset.key,o=Oh(s);s==="slabs"&&(r.max=cs(w)),s==="o.h"&&w.active==="slabs"&&(r.max=60-zn(w,"slabs")),s==="depth"&&(r.max=je(w)||it),r.type==="range"?(r.value=o,r.style.setProperty("--val",(o-r.min)/(r.max-r.min)*100+"%")):r.type==="number"&&document.activeElement!==r?r.value=r.step==="1"?o:Lt(o):r.getAttribute("role")==="switch"&&r.setAttribute("aria-checked",o)}if(k("#laserWarning").hidden=Ai==="QA"||!Object.values(w.laserMm).some(Boolean),k("#qaReadout")&&Cx(),k("#scan")&&Ax(),k("#tankSetup")&&(yx(),Vd(w,me.active,Ti.length)),k("#surveyPanel")&&Da(k("#surveyPanel"),w,me.active,ui.length),k("#tankReference")&&(k("#tankReference").textContent=je(w)?"water surface":"tank floor"),jt.beamOn&&!Yt.monitor.beamOn&&dn.beamStart(),Yt.monitor.beamOn=jt.beamOn,Object.assign(Yt.monitor,jt.monitor),Yt.monitor.inventory=hr?.state??w,Yt.monitor.water=!!w.objects.water,Yt.monitor.reading=ae||_t||me.active?null:w.objects.water?Ge(w)?.depth:w.laser?Vn(w)?.distance:null,jt.sync(e,t,_t?"Finish the unknown shift in Laboratory to use the equipment.":ae?"Temporary QA station. Return to Laboratory to operate it.":me.active?"Scan paused. Return to Laboratory to resume or stop it.":""),Gr.sync(me.active),k("#offset")){let r=bt(w,w.active);k("#offset").textContent=[r.x,-r.z,r.y].map(Lt).join(" / ")+" cm"}for(let r of vl(".rowInfo"))r.textContent="Y from "+Ft[w.pair].join(" to ")+" cm";Mn(i)}function Oh(i){return i==="slabs"?On(w):i.startsWith("ref.")?(w.objects.water.detector??so)[i.slice(4)]:i==="riseX"||i==="riseY"?w.objects.water[i]:i==="fill"?je(w):i==="mu"?Hr:i.startsWith("test.")?ae.values[i.slice(5)]:i.startsWith("laser.")?w.laserMm[i.slice(6)]:i==="depth"?Qu(Ge(w).depth??0):i==="pair"?w.pair+1:i==="A"||i==="B"?w.leaves[w.pair][+(i==="B")]:i.startsWith("o.")?w.objects[w.active][i.slice(2)]:w[i]}function Eo(i,e){if(me.reset(),e=Math.round(e*10)/10,i.startsWith("o.")&&Gr.reset(),i==="slabs")Sc(w,Math.round(e));else if(i==="mu")Hr=Math.round(e);else if(i.startsWith("test.")){let t=i.slice(5);ae.values[t]=si[ae.id].inputs[t].step===1?Math.round(e):e,To()}else if(i.startsWith("laser."))w.laserMm[i.slice(6)]=e;else if(i==="riseX"||i==="riseY")w.objects.water[i]=e;else if(i.startsWith("ref."))w.objects.water.detector[i.slice(4)]=e;else if(i==="fill")Uc(w,e);else if(i==="depth")Pr(w,e);else if(i==="pair")w.pair=Math.round(e)-1;else if(i==="A"||i==="B"){let t=w.leaves[w.pair];i==="A"?t[0]=Math.min(t[1],e):t[1]=Math.max(t[0],e)}else if(i.startsWith("o.")){let t=w.objects[w.active],n=i==="o.h"?e-t.h:0;t[i.slice(2)]=e,eo(w,n)}else/^[xy][12]$/.test(i)?w[i]=i[1]==="1"?Math.min(e,w[i[0]+"2"]):Math.max(e,w[i[0]+"1"]):w[i]=e}function rt(i,e,t,n,r="cm",s=!1,o=.1){let a=' data-key="'+i+'" aria-label="'+e+'" min="'+t+'" max="'+n+'" step="'+(i==="pair"?1:o)+'"';return'<div class="control"><div class="line">'+e+'<div class="numbers"><input type="number"'+a+"><em>"+r+'</em></div></div><input type="range"'+a+">"+(s?'<div class="ticks">'+[0,90,180,270,360].map(c=>"<span>"+c+"\xB0</span>").join("")+"</div>":"")+"</div>"}var cr=(i,e)=>'<button class="switch" role="switch" data-key="'+i+'">'+ur(i)+e+"</button>",yn=(i,e,t)=>"<section><h2>"+ur(i)+e+"</h2>"+t+"</section>",j=(i,e,t="")=>'<button class="'+t+'" data-act="'+i+'">'+e+"</button>",tt=(...i)=>'<div class="row">'+i.join("")+"</div>";function zh(){return rt("pair","Leaf pair",1,60,"/ 60")+'<p class="rowInfo"></p>'+rt("A","Bank A tip",-20,20)+rt("B","Bank B tip",-20,20)+tt(j("open","Retract all"),j("round","Circle"),j("close","Close all"))}function xx(){return yn("water","Chamber depth in water","<p>Replace the couch setup. Start with an empty tank or jump to a full tank at 5 cm depth and 100 cm water SSD.</p>"+j("buildTank","Build water setup","action")+j("scan","Set up water scan","action"))}function vx(){return`<section><details id="tankSetup" open>
    <summary>Tank setup <span id="volume"></span></summary>
    <p id="tankHint" role="status"></p>
    <details id="tankLevel"${ot(w)?" open":""}>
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
      ${tt(j("inspectLevel","Inspect vial"),j("tank","Tank view"))}
      <p>Center the bubble. Each screw pair sets the height difference across 40 cm in the tank\u2019s own axes.</p>
      ${rt("riseX","X screw pair",-nr,nr,"mm")}
      ${rt("riseY","Y screw pair",-nr,nr,"mm")}
      ${tt(j("tiltTank","Add tilt"),j("levelTank","Auto level"))}
    </details>
    ${rt("fill","Water column",0,it)}
    ${tt(j("drain","Drain"),j("fillTank","Fill to 30 cm"))}
    ${tt(j("mount","Mount chamber"),j("plug","Connect cable"))}
    ${j("alignTank","Align surface to iso","action")}
    ${w.objects.chamber?"":tt(j("tank","Inspect tank"),j("scan","Quick setup"))}
  </details></section>`}function yx(){let i=je(w),e=w.objects.chamber,t=e?.mounted,n=t&&e.connected;k("#volume").textContent=Lt(pi**2*i/1e3)+" L";let r=(f,p,m)=>{let g=k('#tankSetup [data-act="'+f+'"]');g.disabled=me.active||!!p,m&&(g.textContent=m)},{riseX:s,riseY:o}=w.objects.water,a=Math.acos(Cr(w.objects.water).y)/re;k("#levelStatus").textContent=ot(w)?a.toFixed(3)+"\xB0 tilt":"Level",k("#levelStatus").classList.toggle("warning",ot(w)),k("#bubble").setAttribute("cx",8*s),k("#bubble").setAttribute("cy",-8*o);let c=(f,p)=>f?(f>0?"+":"\u2212")+p:"";k("#highSide").textContent=[c(s,"X"),c(o,"Y")].filter(Boolean).join(" and ")||"None";let l=Ge(w);k("#levelOffset").textContent=l?.offset!=null?"Axis offset "+(Math.round(l.offset*1e3+1e-8)/100).toFixed(2)+" mm":"Bubble moves uphill",r("tiltTank",!1),r("levelTank",!ot(w)),r("drain",!i),r("fillTank",i===it),r("mount",!1,t?"Unmount":"Mount chamber"),r("plug",!t,n?"Disconnect":"Connect cable"),r("alignTank",!i||ot(w));let{error:u}=rn(w,l),d=k("#tankHint"),h=u||"Ready to measure. Adjust cavity depth below.";d.textContent!==h&&(d.textContent=h)}function rf(){jt.active?dn.consoleReading():dn.reading(w)}function Vh(){let i=gs(w);if(!i.error)return Ti.push(i),rf(),i}function Hh(){let i=hs(w);if(!i.error)return ui.push(i),rf(),"Saved "+i.width+" \xD7 "+i.width+" cm \xB7 X "+Lt(i.x)+" cm \xB7 "+i.reading.toFixed(2)+" a.u."}function Gh(i,e){!me.active&&!ae&&!_t&&$f(w,i,e)&&me.reset(),Wt()}function sf(){let i=Ge(w),e=Oe?qf(w,i,Hr):rn(w,i);return e.error?!1:(Oe?(bn=e,jn.push(e)):fi.set(e.depth,e.reading),rf(),!0)}function bx(){let i=(e,t)=>`
    <label>${t} (cm)
      <input type="number" data-scan="${e}" min="${e==="step"?.1:0}"
        max="${it}" step="0.1" value="${Rs[e]??""}" required>
    </label>`;return`<details id="autoScan">
    <summary>Auto scan <span id="runState"></span></summary>
    <div class="scanInputs">
      ${i("start","Start")}${i("end","End")}${i("step","Step")}
    </div>
    <p id="planHint"></p>
    <progress id="scanProgress" aria-label="Depths sampled" hidden></progress>
    ${tt(j("runScan","Start scan"),j("stopScan","Stop"))}
  </details>`}function Wh(){return th(Rs.start,Rs.end,Rs.step)}function _x(i,e){let{depths:t,shortLastStep:n,error:r}=Wh(),{active:s,status:o,count:a}=me;for(let f of vl("#autoScan input, #panel [data-key]"))f.disabled=s;let c=k('[data-act="runScan"]');c.disabled=!!(r||i),c.textContent=o==="running"?"Pause":o==="paused"?"Resume":"Start scan",k('[data-act="stopScan"]').hidden=!s;let l=k("#scanProgress");l.hidden=o==="idle",l.max=t?.length||1,l.value=a;let u={running:"Running",paused:"Paused",complete:"Complete",stopped:"Stopped"};k("#runState").textContent=o==="idle"?"":u[o]+" \xB7 "+a+" / "+me.depths.length;let d=k("#planHint");if(d.classList.toggle("warning",!!(r||i)),r||i){d.textContent=r||i;return}if(a){let f=me.depths[a-1],p=Oe?e.at(-1):e.find(g=>g.depth===f),m=[Lt(f)+" cm"];p.pdd!=null?m.push(Lt(p.pdd)+"% PDD"):m.push(Oe?p.charge.toFixed(3)+" nC":Lt(p.reading)+" a.u."),Oe&&m.push(a*Hr+" MU logged"),d.textContent=m.join(" \xB7 ");return}let h=[t.length+" depths"];Oe&&h.push(t.length*Hr+" MU total"),n&&h.push("shorter final step"),e[0]?.pdd==null&&!t.includes(io)&&h.push("no 2 cm point for PDD"),d.textContent=h.join(" \xB7 ")}function Mx(){return`<div id="meter">
    <div class="row" role="group" aria-label="Measurement mode">
      <button data-act="signalMode">Signal</button>
      <button data-act="chargeMode">Electrometer</button>
    </div>
    <div id="liveSignal" class="line"><strong>Synthetic signal</strong><output id="signal"></output></div>
    <div id="electrometer" hidden>
      ${rt("mu","Monitor units",1,no,"MU",!1,1)}
      <div class="chargeDisplay" aria-live="polite">
        <div class="line"><strong>Simulated charge</strong><output id="charge"></output></div>
        <div id="held"></div>
      </div>
      ${tt(j("expose","Expose & log"),j("zeroMeter","Zero display"))}
    </div>
    ${tt(j("record","Record point"),j("review","Review"))}
    <p id="recordHint"></p>
    ${bx()}
    <div id="trace"></div>
  </div>`}function Xh(i){let{error:e,depth:t,reading:n}=rn(w,i),r=Oe?sr(jn):Ca(fi);for(let[l,u]of[["chargeMode",Oe],["signalMode",!Oe]]){let d=k('[data-act="'+l+'"]');d.disabled=me.active,d.classList.toggle("on",u),d.setAttribute("aria-pressed",u)}k("#electrometer").hidden=!Oe,k("#liveSignal").hidden=Oe;let s=k('[data-act="record"]');s.hidden=Oe;let o=r[0]?.pdd!=null,a;if(Oe)k("#charge").textContent=(bn?.charge??0).toFixed(3)+" nC",k("#held").textContent=bn?"Held \xB7 "+Lt(bn.depth)+" cm \xB7 "+bn.mu+" MU \xB7 "+(bn.charge/bn.mu).toFixed(5)+" nC/MU":"Each exposure starts at zero.",k('[data-act="expose"]').disabled=me.active||!!e,k('[data-act="zeroMeter"]').disabled=me.active||!bn,a=o?"PDD uses charge per MU. Try doubling the monitor units at the same depth.":"Expose at 2 cm to normalize charge per MU to 100%.";else{k("#signal").textContent=e?"\u2014":Lt(n)+" a.u.";let l=fi.has(t);s.disabled=me.active||!!e||l,s.textContent=l?"Recorded \u2713":"Record point",a=o?"PDD normalized at 2 cm. Try depths of 0, 1, 5, 10, 20 and 30 cm.":"Record the peak at 2 cm to normalize your readings to 100%."}let c=k('[data-act="review"]');c.disabled=!r.length,c.textContent="Review ("+r.length+")",k("#recordHint").textContent=e||a,k("#recordHint").hidden=me.active,_x(e,r),k("#trace").innerHTML=r.length?Hu(r,t):""}function ef(){let i=Oe?sr(jn):Ca(fi);fn(Oe?"Simulated electrometer log":"Synthetic depth scan",`<p>100 cm water SSD \xB7 10 \xD7 10 cm field \xB7 On axis<br>
      ${Oe?"Each row is a separate exposure. The plot combines repeats at the same depth. PDD uses charge per MU relative to 2 cm.":"PDD (%) = 100 \xD7 signal at depth / signal at 2 cm."}
      ${i[0]?.pdd==null?"Record the peak at 2 cm to calculate PDD.":""}</p>
    ${Hu(i)}
    ${tt(j("export","Download CSV"),j("clear","Clear readings"))}
    <table id="samples">
      <thead><tr><th>Depth (cm)</th>
        ${Oe?"<th>MU</th><th>nC</th><th>nC/MU</th>":"<th>Signal (a.u.)</th>"}
        <th>PDD (%)</th><th></th></tr></thead>
      <tbody>${i.map(({depth:t,reading:n,pdd:r,mu:s,charge:o},a)=>`
        <tr><td>${Lt(t)}</td>
          ${Oe?`<td>${s}</td><td>${o.toFixed(3)}</td><td>${n.toFixed(5)}</td>`:`<td>${Lt(n)}</td>`}
          <td>${r==null?"\u2014":Lt(r)}</td>
          <td><button data-act="drop-${Oe?a:t}" aria-label="Delete reading ${a+1} at ${t} cm">${ur("remove")}</button></td></tr>`).join("")}
      </tbody>
    </table>`)}function Sx(){if(Oe)return dr("mpvl-synthetic-charge.csv",Cc(sr(jn)));dr("mpvl-synthetic-depth-scan.csv",Xf(Ca(fi)))}function dr(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([e],{type:"text/csv"})),t.download=i,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)}function wx(){return yn("water","Chamber depth in water",`<div id="scan">
      <div class="line">Water SSD <output id="ssd"></output></div>
      <div class="line">Central axis offset <output id="axisOffset"></output></div>
      <p id="scanStatus"></p>
      <div id="depthControl">${rt("depth","Cavity depth",0,it)}</div>
      ${j("immerse","Move cavity to 5 cm depth","action")}
      ${Mx()}
      ${tt(j("tank","Inspect tank"),j("scan","Reset scan"))}
    </div>`)}function Ax(){let i=Ge(w);Xh(i);let{vertical:e,ssd:t,offset:n,depth:r,submerged:s}=i,o=u=>u==null?"\u2014":Lt(u)+" cm";k("#ssd").textContent=o(t),k("#axisOffset").textContent=o(n),k("#depthControl").hidden=!s||ot(w);let a=je(w),c=k('[data-act="immerse"]');if(c.hidden=s||r==null||ot(w),c.hidden||(c.textContent="Move cavity to "+Math.min(5,a)+" cm depth"),!a){k("#scanStatus").textContent="Tank empty. The chamber stays at its current height during filling.";return}if(ot(w)){k("#scanStatus").textContent="Water stays horizontal. Vertical depth = "+o(r)+". Level the tank to use the depth control.";return}let l=[];e?t==null&&l.push("The central axis misses the water surface."):l.push("Set gantry to 0\xB0 for the fixed-SSD exercise. Depth is vertical."),r==null?l.push("Cavity outside the tank footprint. Adjust X or Y."):s?n>1e-7?l.push("Cavity off axis. Check the chamber and couch offsets."):e&&t!=null&&l.push("On axis. Source to cavity = water SSD + depth = "+o(t+r)+"."):l.push(r<0?o(-r)+" above water.":o(r-a)+" below the water volume."),k("#scanStatus").textContent=l.join(" ")}var ae=null,hr=null;function To(){ae.result=hd(ae.id,ae.values),w=ae.result.s}function tf(){ae&&(w=hr.state,ye=hr.camera,k("#view").value=hr.view,ae=hr=null)}function xl(i,e){_t=null,i==="laser"?tf():(hr||(hr={state:w,camera:ye,view:k("#view").value}),ae=e??{id:i,values:Gc(i)},To(),Yn(["angles","wl"].includes(i)?"Perspective":"Isocenter"),i==="output"&&(ye.target.y=-15,ye.el=12*re)),It(),ci.scrollTop=0}function Tx(){return ae?.seed?`<div id="practice">Set ${ae.seed} \xB7 Station ${ae.index+1} / ${Br.length}
    ${tt(j("retrySet","Retry"),j("endSet","End set"),!ae.hidden&&ae.index+1<Br.length?j("nextSet","Next \u2192","on"):"")}
    ${ae.hidden?"Investigate the reading, then reveal the error.":"Record the result before leaving this station."}
  </div>`:`<details id="practice">
    <summary>Repeatable QA practice</summary>
    <p>Investigate one hidden fault at each of ${Br.length} stations. Share the set number to repeat the same sequence.</p>
    <label class="line">Set number <span class="numbers"><input id="setNumber" type="number" min="1" max="999999" step="1" required value="${1+Math.floor(Math.random()*999999)}"></span></label>
    ${j("startSet","Start practice","action")}
  </details>`}function qh(i){let e=i??(ae?ah(ae):od(w));if(!e)return;fr.push(e);let t=k('[data-act="logQA"]');return t&&(t.textContent="Log ("+fr.length+")"),e}function Ex(){let i=tt(j("qa-couch","Couch shift"),j("qa-laser","Laser shift"))+j("qa-unknown","Try an unknown shift","action");return w.objects.bb?yn("QA","Room laser check",`<div id="qaReadout">
      <div class="line">Laser to BB distance <output id="qaDistance"></output></div>
      <div id="qaViews"></div>
      <div class="qaLegend"><span>\uFF0B Lasers</span><span>\u25CB BB center</span><span>\u25CF Iso</span></div>
      <table id="qaVectors">
        <thead><tr><th>Room (mm)</th><th>X</th><th>Y</th><th>Z</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>
    <p id="qaHint"></p>
    ${_t?"":j("saveQA","Record laser check","action")}
    ${tt(j("bbIso","BB to iso"),j("inspectBB","Inspect BB"))}
    ${_t?tt(j("guess-couch","Couch moved"),j("guess-laser","Lasers moved")):'<p class="qaNote">Each example replaces the couch setup and resets the lasers.</p>'+i}`)+(_t?"":Lh()):yn("QA","Room laser check","<p>Compare the room lasers with the center of a ball-bearing (BB) phantom at mechanical isocenter.</p><p>Replace the couch setup with the BB phantom. Start centered or choose a 5 mm mismatch to investigate.</p>"+j("qa-baseline","Set up laser check","action")+i)+Lh()}function Lh(){return yn("laser","Laser offsets from iso",cr("laser","Room lasers")+"<p>Shift the simulated laser planes in room coordinates. Offsets stay active across tabs.</p>"+rt("laser.x","Lateral \xB7 X",-5,5,"mm")+rt("laser.y","Longitudinal \xB7 Y",-5,5,"mm")+rt("laser.z","Vertical \xB7 Z",-5,5,"mm")+j("zeroLasers","Zero laser offsets","action"))}function Cx(){let i=Vn(w);_t||(k('[data-act="saveQA"]').disabled=!w.laser);let{ball:e,laser:t,residual:n,distance:r}=i;k("#qaViews").innerHTML=Za(i,w.laser),k("#qaDistance").textContent=w.laser?Lt(r)+" mm":"\u2014";let s=(c,l)=>{let u=l.map(d=>{let h=Math.round(d*10)/10;return"<td>"+(h>0?"+":"")+Lt(h)+"</td>"});return"<tr><th>"+c+"</th>"+u.join("")+"</tr>"};if(_t){k("#qaVectors tbody").innerHTML=s("Laser \u2212 BB",n),k("#qaHint").textContent="What shifted at the start? Choose BB to iso to test whether recentering removes the mismatch.";return}k("#qaVectors tbody").innerHTML=s("BB \u2212 iso",e)+(w.laser?s("Laser \u2212 iso",t)+s("Laser \u2212 BB",n):"");let o=Math.hypot(...e)>1e-8,a="All three centers coincide. Compare the two 5 mm examples below.";w.laser?o&&r<1e-8?a="The lasers meet the ball away from isocenter. Choose BB to iso to expose the offset.":o?a="The ball is off isocenter. Choose BB to iso and check whether the mismatch remains.":r>1e-8&&(a="The ball is at isocenter. The remaining difference comes from the lasers. Try zeroing their offsets below."):a="Turn on Room lasers below to compare the centers.",k("#qaHint").textContent=a}var $h=["Machine","Field","Couch","Equipment","QA"];function It(){if(dn.forget(),Gr.reset(),me.reset(),k("nav").innerHTML=$h.map(e=>j(e,ur(e)+e,Ai===e?"on":"")).join(""),Ai==="QA"&&(ci.innerHTML=rh(ae?.id??"laser",fr.length)+Tx()+(ae?sh(ae,rt,j,tt):Ex()),k("#procedure").onchange=e=>xl(e.target.value)),Ai==="Machine"&&(ci.innerHTML=yn("rotation","Rotation",rt("g","Gantry",0,360,"\xB0",!0)+rt("c","Collimator",0,360,"\xB0",!0))+yn("imaging","Imaging",cr("mv","MV EPID")+cr("kv","kV source & detector"))+yn("eye","Visualization",cr("laser","Room lasers")+cr("light","Light field")+cr("beam","Beam path")+cr("markers","Source & isocenter"))),Ai==="Field"&&(ci.innerHTML=yn("slider","Jaw positions",cr("cut","Head cutaway")+tt(...[5,10,20,40].map(e=>j("jaw"+e,e+" \xD7 "+e)))+["x1","x2","y1","y2"].map(e=>rt(e,e.toUpperCase(),-20,20)).join("")+"<p>Signed edges at isocenter in cm.</p>")+yn("mlc","Multileaf collimator",j("edit",ur("expand")+"Open leaf editor","action")+zh())),Ai==="Couch"&&(ci.innerHTML=yn("move","Couch position",rt("x","Lateral \xB7 X",-30,30)+rt("y","Longitudinal \xB7 Y",-100,100)+rt("z","Vertical \xB7 Z",...Ja)+rt("rot","Rotation",-90,90,"\xB0")+tt(j("home","Home couch"),j("surface","Top to iso"))+tt(j("saveODI","Record ODI"),j("odiBook",'Notes <span class="noteCount"></span>'))+"<p>Z is the tabletop height relative to isocenter. Positive Y moves toward the gantry at 0\xB0.</p>")+yn("locate","Alignment","<p>"+(w.active?at[w.active][0]+' \xB7 X / Y / Z<br><span id="offset"></span>':"Place equipment to track a reference point.")+"</p>"+(w.active?j("align","Align with isocenter","action"):"")+j("iso","Inspect isocenter","action"))),Ai==="Equipment"){let e=w.active,t=w.objects[e],n=ft(w),r=w.objects.water&&w.objects.chamber;ci.innerHTML=(e?Gr.panel():"")+(n?vx()+zd(w,rt,j,tt):Ti.length?j("reviewPairs","Reference pairs ("+Ti.length+")","action"):"")+(r?wx()+Kf(j,tt):ui.length?j("surveyReview","Field survey ("+ui.length+")","action"):"")+yn("Equipment","Equipment tray",Object.entries(at).map(([s,[o]])=>j("add-"+s,ur(s)+o+"<span>"+(w.carried[s]?"Carried \xB7 place":s===e?"Selected":w.objects[s]?"On couch":["slabs","bb","water"].includes(s)&&["slabs","bb","water"].some(a=>w.objects[a])?"Replace":"+ Add")+"</span>","equip "+(e===s?"on":""))).join(""))+(n?"":r?j("buildTank","Build water setup","action"):xx())+(t?yn("move",at[e][0],"<p>Room X / Y / Z at "+{water:'<span id="tankReference"></span>',slabs:"top center",bb:"ball center",chamber:"cavity center",ruler:"top center"}[e]+'<br><span id="offset"></span></p>'+tt(j("align","Align to iso"),j("center","Center"),j("remove",ur("remove")+"Remove"))+(e==="slabs"?rt("slabs","Solid water \xB7 2 cm each",1,cs(w),"slabs",!1,1):"")+rt("o.x","Lateral offset",-25,25)+rt("o.y","Longitudinal offset",-100,50)+rt("o.h","Base above couch",0,60-zn(w,e))+rt("o.r","Rotation",-180,180,"\xB0")+j("iso","Inspect isocenter","action")):"")}let i=k("#autoScan");i&&(i.ontoggle=()=>{!i.open&&i.isConnected&&me.pause()}),Fh(),Wt()}function fn(i,e){jt.interrupt(),me.pause(),_n.suspend(),k("#content").innerHTML="<h2>"+i+'<div class="push"></div><button id="dismiss" aria-label="Close">'+ur("close")+"</button></h2>"+e,k("#dismiss").onclick=()=>Ln.close(),Fh(),Ln.showModal(),Ln.scrollTop=0}Ln.onclose=()=>{Ln.open||(k("#content").innerHTML="",_n.resume(),Wt())};function Yh(){fn("Beam\u2019s eye view",'<canvas width="1024" height="1024" id="editor"></canvas><p>Collimator coordinates at isocenter (cm). Click a row to select it. Drag from the left or right half to move that bank\u2019s tip. Gold outlines the jaws.</p>'+zh());let i=k("#editor"),e=null;function t(n){let r=i.getBoundingClientRect(),s=Math.min(r.height,r.width),o=(n.clientX-r.left-r.width/2)*46/s,a=(r.top+r.height/2-n.clientY)*46/s;if(n.type==="pointerdown"){let c=Ft.findIndex(([l,u])=>a>=l&&a<u);if(c<0)return;w.pair=c,e={x:o,key:o<0?"A":"B"},i.setPointerCapture(n.pointerId)}else if(e&&Math.abs(e.x-o)>.06)Eo(e.key,et(o,-20,20));else return;Wt(!0)}i.onpointerdown=i.onpointermove=t,i.onlostpointercapture=()=>e=null,Wt()}function Ao(i){if(i==="saveODI"){if(ae||me.active)return;let e=Dd(w);e&&(Cs.push(e),dn.odi(w))}if(i==="odiBook")return fn("Optical distance notes",kd(Cs,tt,j));if(i==="exportODI")return dr("mpvl-optical-distance.csv",Ud(Cs));if(i==="clearODI")return fn("Clear optical distance notes?","<p>Keep the current couch position and all other records.</p>"+j("confirmODI","Clear notes","action"));if(i==="confirmODI"&&(Cs.length=0,Ln.close()),i==="endSet")return xl("laser");if(["startSet","retrySet","nextSet"].includes(i)){let e=k("#setNumber");if(e&&!e.reportValidity())return;let t=e?e.valueAsNumber:ae.seed,n=e?0:ae.index+ +(i==="nextSet");return xl(Br[n],pd(t,n))}if(i==="saveQA")return qh();if(i==="logQA")return fn("Synthetic QA log",lh(fr,j,tt));if(i==="csvQA")return dr("mpvl-synthetic-qa.csv",ch(fr));if(i==="clearQA")return fn("Clear all QA records?",j("confirmClearQA","Clear records","action"));if(i==="confirmClearQA"){fr.length=0,Ln.close(),It();return}if(i==="resetQA")return xl(ae.id);if(i==="hiddenQA"||i==="revealQA"){ae.hidden=i==="hiddenQA",ae.hidden&&Xc(ae.id,ae.values),To(),It(),ci.scrollTop=0;return}if(i==="faultQA"&&(Wc(ae.id,ae.values,!0),To()),$h.includes(i)){i!=="QA"&&(tf(),_t=null),Ai=i,It(),ci.scrollTop=0;return}if(i.startsWith("qa-")&&(_t=i==="qa-unknown"?Math.random()<.5?"couch":"laser":null,Ir(w,_t??i.slice(3)),It(),ci.scrollTop=0),i.startsWith("guess-")&&_t){let e=i.slice(6)===_t,t=_t==="couch"?"The couch moved the ball \u22123 mm in X and +4 mm in Y. Returning the ball to isocenter removes the full 5 mm mismatch.":"The lasers moved +3 mm in X and \u22124 mm in Y. The ball started at isocenter, so recentering leaves the 5 mm mismatch unchanged.";_t=null,It(),fn(e?"Correct diagnosis":"Review the shift","<p>"+t+"</p>");return}if(i==="bbIso"&&Cn(w,"bb"),i==="zeroLasers"&&(w.laserMm={x:0,y:0,z:0}),(i==="inspectBB"||i.startsWith("qa-"))&&(Yn("Custom"),ye.target=bt(w,"bb"),ye.az=33*re,ye.el=21*re,ye.dist=34*Math.max(1,Qe.clientHeight/Qe.clientWidth)),i.startsWith("jaw")){let e=+i.slice(3)/2;w.x1=w.y1=-e,w.x2=w.y2=e}if(i==="edit"){Yh();return}if(i==="runScan"){me.status==="running"?me.pause():me.status==="paused"?me.resume():(me.start(Wh().depths),k("#autoScan").scrollIntoView({block:"center"}));return}if(i==="stopScan")return me.stop();if((["chargeMode","signalMode","align","center","immerse","clearConfirmed"].includes(i)||i.startsWith("drop-"))&&me.reset(),(i==="chargeMode"||i==="signalMode")&&(Oe=i==="chargeMode"),i==="zeroMeter"&&(bn=null),(i==="expose"||i==="record")&&(me.reset(),sf()),i==="surveySave"&&!me.active&&Hh(),i==="surveyReview"){fn("Profiles &amp; output factors",Qf(ui,j,tt));let e=k("#logProfile");e&&(e.onclick=()=>{kh.save("profile",Pa(ui)),e.textContent="Saved to shift"});return}if(i==="surveyExport")return dr("mpvl-synthetic-survey.csv",Yf(ui));if(i==="surveyClear")return fn("Clear the field survey?",j("clearSurveyConfirmed","Clear survey","action"));if(i==="clearSurveyConfirmed"&&(ui.length=0,Ln.close(),k("#surveyPanel")||It()),i==="reviewPairs")return fn("Reference detector pairs",Hd(Ti,j,tt));if(i==="exportPairs")return dr("mpvl-synthetic-reference.csv",ed(Ti));if(i==="clearPairs")return fn("Clear reference pairs?","<p>The signal and exposure logs will stay unchanged.</p>"+j("confirmPairs","Clear pairs","action"));if(i==="confirmPairs"&&(Ti.length=0,Ln.close(),ft(w)||It()),i==="review")return ef();if(i==="export")return Sx();if(i.startsWith("drop-")){let e=Number(i.slice(5));if(Oe?(jn[e]===bn&&(bn=null),jn.splice(e,1)):fi.delete(e),Oe?jn.length:fi.size)return ef();Ln.close()}if(i==="clear"){fn(Oe?"Clear electrometer log?":"Clear signal readings?","<p>The other measurement mode and tank setup will stay unchanged.</p>"+j("clearConfirmed","Clear readings","action"));return}if(i==="clearConfirmed"&&(Oe?(jn.length=0,bn=null):fi.clear(),Ln.close()),["attachRef","plugRef","homeRef","savePair"].includes(i)){if(me.active)return;let e=w.objects.water;i==="attachRef"&&Ua(w,!e.detector),i==="plugRef"&&(e.detector.connected=!e.detector.connected),i==="homeRef"&&Object.assign(e.detector,so),i==="savePair"&&Vh()}if(["drain","fillTank","mount","plug","alignTank","tiltTank","levelTank"].includes(i)){if(me.active)return;if(me.reset(),(i==="drain"||i==="fillTank")&&Eo("fill",i==="drain"?0:it),i==="tiltTank"||i==="levelTank"){let e=i==="tiltTank";Object.assign(w.objects.water,{riseX:e?2.4:0,riseY:e?-1.8:0})}i==="alignTank"&&Cn(w,"water"),i==="plug"&&Fa(w,!w.objects.chamber.connected),i==="mount"&&(w.objects.chamber?.mounted?delete w.objects.chamber:Ea(w),w.active="water",It())}(i==="scan"||i==="buildTank")&&(i==="scan"?Qs(w):Ta(w),It(),ci.scrollTop=0),(i==="inspectRef"||i==="inspectLevel"||i==="tank")&&_n.exit(),i==="inspectRef"&&(Yn("Custom"),ye.target=oo(w),ye.az=(w.rot+w.objects.water.r-20)*re,ye.el=29*re,ye.dist=72*Math.max(1,Qe.clientHeight/Qe.clientWidth)),i==="inspectLevel"&&(Yn("Custom"),ye.target=new M(...Aa).applyMatrix4(Qt(w,"water")),ye.az=(w.rot+w.objects.water.r)*re,ye.el=85*re,ye.dist=24*Math.max(1,Qe.clientHeight/Qe.clientWidth)),(i==="scan"||i==="buildTank"||i==="tank")&&(Yn("Custom"),ye.target=bt(w,"water"),ye.target.y+=it/2-je(w),ye.az=-18*re,ye.el=12*re,ye.dist=(ft(w)?138:118)*Math.max(1,Qe.clientHeight/Qe.clientWidth)),i==="immerse"&&Pr(w,5),i==="iso"&&Yn("Isocenter"),i==="home"&&Object.assign(w,{x:0,y:0,z:-10,rot:0}),i==="surface"&&(w.z=0),i==="align"&&Cn(w,w.active),i==="center"&&(Gr.reset(),Object.assign(w.objects[w.active],{x:0,y:0,r:0}),eo(w)),i==="remove"&&(lo(w,w.active),It()),i.startsWith("add-")&&(Bc(w,i.slice(4)),It()),["round","open","close"].includes(i)&&(w.leaves=Ft.map(([e,t])=>{let n=i==="open"?20:i==="close"?0:Math.round(10*Math.sqrt(Math.max(0,25-((e+t)/2)**2)))/10;return[-n,n]})),i==="confirm"&&(Ln.close(),fi.clear(),jn.length=0,ui.length=0,Ti.length=0,bn=null,Hr=100,Rs={...Uh},Oe=!1,fr.length=0,Cs.length=0,jt.reset(),tf(),_t=null,k("#door").checked=Yt.stats.door=!1,k("#lighting").value=Yt.stats.lighting=1,_n.reset(),w=ir(),Ai="Machine",It(),Yn(),ci.scrollTop=0),Wt()}document.addEventListener("click",i=>{let e=i.target.closest("button");if(e){if(e.dataset.place){Gr.act(e.dataset.place),e.dataset.place!=="toggle"&&dn.placement(w);return}e.dataset.act&&Ao(e.dataset.act),e.dataset.key&&(w[e.dataset.key]=!w[e.dataset.key],e.dataset.key==="cut"&&Yn(w.cut?"Head":"Perspective"),Wt())}});document.addEventListener("input",i=>{let e=i.target;if(e.dataset.scan){me.reset(),Rs[e.dataset.scan]=Number.isFinite(e.valueAsNumber)?e.valueAsNumber:null,Xh(Ge(w));return}e.type!=="range"||!e.dataset.key||(Eo(e.dataset.key,+e.value),Wt(!0))});document.addEventListener("change",i=>{let e=i.target;if(e.dataset.survey&&e.closest("#surveyPanel"))return Gh(e.dataset.survey,e.value===""?NaN:+e.value);if(e.dataset.setting){let t=e.dataset.setting;ae.values[t]=si[ae.id].inputs[t].options[e.selectedIndex],To(),Wt();return}e.type!=="number"||!e.dataset.key||(e.value!==""&&Eo(e.dataset.key,et(+e.value,+e.min,+e.max)),e.value=Oh(e.dataset.key),Wt())});document.addEventListener("keydown",i=>{i.key==="Enter"&&i.target.type==="number"&&i.target.blur(),!jt.active&&i.key==="Escape"&&!Ln.open&&document.body.classList.remove("wide")});k("#laserWarning").onclick=()=>Ao("QA");k("#help").onclick=()=>fn("Lab guide",`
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
<p>Choose BB phantom round trip in the activity list. Follow the maze to the door. Click its prompt or press E to open it, then follow the signs to Storage. Map and Go to offer assisted travel. If stopped at the closed vault door, open it and choose your destination again.</p>
<p>Take the BB from its shelf and place it using the couch pendant. Compare the ball center with the room lasers at the control console and record the difference in the QA log. The beam stays off. Collect the phantom at the pendant and return it to storage.</p>
<p>When carrying equipment, look down or open Cart to check the load. With solid water on the couch, use the pendant to add a 2 cm slab at fixed couch height. At the default setup the ODI drops from 100 to 98 cm.</p>
<p>For Winston\u2013Lutz \xB7 Four views, take the BB and choose Prepare Winston\u2013Lutz at the pendant. In Control, close the door, inspect both feeds and confirm room clearance. At each cardinal angle enable and start a separate simulated exposure. Compare the U and V offsets in mm. Review opens the shared QA log.</p>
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
<a target="_blank" rel="noopener" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5651554/">Millennium 120 leaf geometry</a> \xB7 40 inner 5 mm pairs and 20 outer 10 mm pairs at isocenter</p>`);k("#reset").onclick=()=>fn("Reset lab?","<p>Clear all readings, optical distance notes and QA records and restore the initial machine, field, camera and solid water setup.</p>"+j("confirm","Reset lab","action"));k("#bev").onclick=Yh;k("#fit").onclick=()=>Yn();k("#view").onchange=i=>Yn(i.target.value);k("#full").onclick=()=>{document.body.classList.toggle("wide")&&me.pause()};document.addEventListener("visibilitychange",()=>{document.hidden&&me.pause()});function of(i){if(!_n.held){if(_n.pose){k("#walkFov").value=Math.round(_n.pose.fov*i),k("#walkFov").oninput();return}ye.dist=et(ye.dist*i,24,1480),Mn(!0)}}k("#plus").onclick=()=>of(.8);k("#minus").onclick=()=>of(1.25);Qe.onwheel=i=>{i.preventDefault(),of(Math.exp(et(i.deltaY,-180,180)*.0014))};Qe.oncontextmenu=i=>i.preventDefault();var Vr;Qe.onpointerdown=i=>{document.pointerLockElement||(Qe.setPointerCapture(i.pointerId),Vr=i)};Qe.onlostpointercapture=()=>Vr=null;Qe.onpointermove=i=>{if(!Vr||!(i.buttons&3))return;let e=i.clientX-Vr.clientX,t=i.clientY-Vr.clientY;if(_n.pose)return Vr=i,_n.drag(e,t);if(i.buttons===2||i.shiftKey){let n=ye.dist*.59/Qe.clientHeight;ye.target.addScaledVector(new M(Math.cos(ye.az),0,-Math.sin(ye.az)),-e*n),ye.target.addScaledVector(new M(-Math.sin(ye.el)*Math.sin(ye.az),Math.cos(ye.el),-Math.sin(ye.el)*Math.cos(ye.az)),t*n)}else ye.az-=e*.008,ye.el=et(ye.el+t*.008,-.23,1.569);Vr=i,k("#view").value="Custom",Mn(!0)};var Dh=Qe.clientWidth/Qe.clientHeight;new ResizeObserver(()=>{if(jt.active)return Mn();let i=Qe.clientWidth/Qe.clientHeight;i!==Dh&&k("#view").value!=="Custom"?Yn(k("#view").value):Mn(),Dh=i}).observe(Qe);Yn();It();})();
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
