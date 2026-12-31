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
(()=>{var Ds=0,Ac=1;var ro=1;var so=100;var ao=204,oo=205;var So=0,wo=1,To=2,Tr=3,Ao=4,Eo=5,Co=6,Ro=7,Ec=0;var Po=300;var lo=1e3,Mr=1001,co=1002;var Cc=1006;var Rc=1008;var Pc=1009;var Ic=1015;var Dc=1023;var Ar=2300,Ls=2301,Ps=2302,uo=2400,fo=2401,ho=2402;var Io="",on="srgb",po="srgb-linear",mo="linear",Is="srgb";var _i=7680;var go=519;var xo=35044,Hn=35048;var ni=2e3,Fs=2001;var bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Da=Math.PI/180,vo=180/Math.PI;function Nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(St[i&255]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]+"-"+St[e&255]+St[e>>8&255]+"-"+St[e>>16&15|64]+St[e>>24&255]+"-"+St[t&63|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[n&255]+St[n>>8&255]+St[n>>16&255]+St[n>>24&255]).toLowerCase()}function xe(i,e,t){return Math.max(e,Math.min(t,i))}function _f(i,e){return(i%e+e)%e}function La(i,e,t){return(1-t)*i+t*e}function xr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Nt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xe(this.x,e.x,t.x),this.y=xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xe(this.x,e,t),this.y=xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],d=s[o+0],f=s[o+1],p=s[o+2],m=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(h!==m||c!==d||l!==f||u!==p){let g=1-a,x=c*d+l*f+u*p+h*m,b=x>=0?1:-1,A=1-x*x;if(A>Number.EPSILON){let y=Math.sqrt(A),M=Math.atan2(y,x*b);g=Math.sin(g*M)/y,a=Math.sin(a*M)/y}let w=a*b;if(c=c*g+d*w,l=l*g+f*w,u=u*g+p*w,h=h*g+m*w,g===1-a){let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],d=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*h+c*f-l*d,e[t+1]=c*p+u*d+l*h-a*f,e[t+2]=l*p+u*f+a*d-c*h,e[t+3]=u*p-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),d=c(n/2),f=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},v=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ac.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ac.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xe(this.x,e.x,t.x),this.y=xe(this.y,e.y,t.y),this.z=xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xe(this.x,e,t),this.y=xe(this.y,e,t),this.z=xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fa.copy(this).projectOnVector(e),this.sub(Fa)}reflect(e){return this.sub(Fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fa=new v,ac=new gn,de=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],m=r[0],g=r[3],x=r[6],b=r[1],A=r[4],w=r[7],y=r[2],M=r[5],C=r[8];return s[0]=o*m+a*b+c*y,s[3]=o*g+a*A+c*M,s[6]=o*x+a*w+c*C,s[1]=l*m+u*b+h*y,s[4]=l*g+u*A+h*M,s[7]=l*x+u*w+h*C,s[2]=d*m+f*b+p*y,s[5]=d*g+f*A+p*M,s[8]=d*x+f*w+p*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*s,f=l*s-o*c,p=t*h+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=h*m,e[1]=(r*l-u*n)*m,e[2]=(a*n-r*o)*m,e[3]=d*m,e[4]=(u*t-r*c)*m,e[5]=(r*s-a*t)*m,e[6]=f*m,e[7]=(n*c-l*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ua.makeScale(e,t)),this}rotate(e){return this.premultiply(Ua.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ua=new de;function Lc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var oc={};function _o(i){i in oc||(oc[i]=!0,console.warn(i))}var lc=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bf(){let i={enabled:!0,workingColorSpace:po,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Is&&(r.r=Vn(r.r),r.g=Vn(r.g),r.b=Vn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Is&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Io?mo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return _o("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return _o("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[po]:{primaries:e,whitePoint:n,transfer:mo,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:Is,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var an=bf();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vi,Us=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vi===void 0&&(Vi=yo("canvas")),Vi.width=e.width,Vi.height=e.height;let r=Vi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Vi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=yo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Vn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mf=0,Bs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ba(r[o].image)):s.push(Ba(r[o]))}else s=Ba(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Us.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sf=0,Na=new v,Ki=class i extends bi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mr,r=Mr,s=Cc,o=Rc,a=Dc,c=Pc,l=i.DEFAULT_ANISOTROPY,u=Io){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Nr(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Na).x}get height(){return this.source.getSize(Na).y}get depth(){return this.source.getSize(Na).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Po)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lo:e.x=e.x-Math.floor(e.x);break;case Mr:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lo:e.y=e.y-Math.floor(e.y);break;case Mr:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ki.DEFAULT_IMAGE=null;Ki.DEFAULT_MAPPING=Po;Ki.DEFAULT_ANISOTROPY=1;var Qi=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],m=c[2],g=c[6],x=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(l+1)/2,w=(f+1)/2,y=(x+1)/2,M=(u+d)/4,C=(h+m)/4,S=(p+g)/4;return A>w&&A>y?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=M/n,s=C/n):w>y?w<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),n=M/r,s=S/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=C/s,r=S/s),this.set(n,r,s,t),this}let b=Math.sqrt((g-p)*(g-p)+(h-m)*(h-m)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(h-m)/b,this.z=(d-u)/b,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xe(this.x,e.x,t.x),this.y=xe(this.y,e.y,t.y),this.z=xe(this.z,e.z,t.z),this.w=xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xe(this.x,e,t),this.y=xe(this.y,e,t),this.z=xe(this.z,e,t),this.w=xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var xn=class{constructor(e=new v(1/0,1/0,1/0),t=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,dn):dn.fromBufferAttribute(s,o),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fs.copy(n.boundingBox)),fs.applyMatrix4(e.matrixWorld),this.union(fs)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),ds.subVectors(this.max,vr),Hi.subVectors(e.a,vr),Gi.subVectors(e.b,vr),Wi.subVectors(e.c,vr),jn.subVectors(Gi,Hi),Zn.subVectors(Wi,Gi),gi.subVectors(Hi,Wi);let t=[0,-jn.z,jn.y,0,-Zn.z,Zn.y,0,-gi.z,gi.y,jn.z,0,-jn.x,Zn.z,0,-Zn.x,gi.z,0,-gi.x,-jn.y,jn.x,0,-Zn.y,Zn.x,0,-gi.y,gi.x,0];return!Oa(t,Hi,Gi,Wi,ds)||(t=[1,0,0,0,1,0,0,0,1],!Oa(t,Hi,Gi,Wi,ds))?!1:(hs.crossVectors(jn,Zn),t=[hs.x,hs.y,hs.z],Oa(t,Hi,Gi,Wi,ds))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bn=[new v,new v,new v,new v,new v,new v,new v,new v],dn=new v,fs=new xn,Hi=new v,Gi=new v,Wi=new v,jn=new v,Zn=new v,gi=new v,vr=new v,ds=new v,hs=new v,xi=new v;function Oa(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){xi.fromArray(i,s);let a=r.x*Math.abs(xi.x)+r.y*Math.abs(xi.y)+r.z*Math.abs(xi.z),c=e.dot(xi),l=t.dot(xi),u=n.dot(xi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var wf=new xn,yr=new v,ka=new v,er=class{constructor(e=new v,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(yr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(ka)),this.expandByPoint(yr.copy(e.center).sub(ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nn=new v,za=new v,ps=new v,Jn=new v,Va=new v,ms=new v,Ha=new v,Mi=class{constructor(e=new v,t=new v(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){za.copy(e).add(t).multiplyScalar(.5),ps.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(za);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ps),a=Jn.dot(this.direction),c=-Jn.dot(ps),l=Jn.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*c-a,d=o*a-c,p=s*u,h>=0)if(d>=-p)if(d<=p){let m=1/u;h*=m,d*=m,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+d*(d+2*c)+l);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(za).addScaledVector(ps,d),f}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);let n=Nn.dot(this.direction),r=Nn.dot(Nn)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,r,s){Va.subVectors(t,e),ms.subVectors(n,e),Ha.crossVectors(Va,ms);let o=this.direction.dot(Ha),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,e);let c=a*this.direction.dot(ms.crossVectors(Jn,ms));if(c<0)return null;let l=a*this.direction.dot(Va.cross(Jn));if(l<0||c+l>o)return null;let u=-a*Jn.dot(Ha);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,d,f,p,m,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,d,f,p,m,g)}set(e,t,n,r,s,o,a,c,l,u,h,d,f,p,m,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=s,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=h,x[14]=d,x[3]=f,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Xi.setFromMatrixColumn(e,0).length(),s=1/Xi.setFromMatrixColumn(e,1).length(),o=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,m=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=d-m*l,t[9]=-a*c,t[2]=m-d*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,p=l*u,m=l*h;t[0]=d+m*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=m+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,p=l*u,m=l*h;t[0]=d-m*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=m-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,m=a*h;t[0]=c*u,t[4]=p*l-f,t[8]=d*l+m,t[1]=c*h,t[5]=m*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,p=a*c,m=a*l;t[0]=c*u,t[4]=m-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+p,t[10]=d-m*h}else if(e.order==="XZY"){let d=o*c,f=o*l,p=a*c,m=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+m,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=m*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tf,e,Af)}lookAt(e,t,n){let r=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Kn.crossVectors(n,qt),Kn.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Kn.crossVectors(n,qt)),Kn.normalize(),gs.crossVectors(qt,Kn),r[0]=Kn.x,r[4]=gs.x,r[8]=qt.x,r[1]=Kn.y,r[5]=gs.y,r[9]=qt.y,r[2]=Kn.z,r[6]=gs.z,r[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],m=n[6],g=n[10],x=n[14],b=n[3],A=n[7],w=n[11],y=n[15],M=r[0],C=r[4],S=r[8],R=r[12],N=r[1],B=r[5],G=r[9],U=r[13],W=r[2],oe=r[6],Ie=r[10],pt=r[14],k=r[3],X=r[7],K=r[11],$=r[15];return s[0]=o*M+a*N+c*W+l*k,s[4]=o*C+a*B+c*oe+l*X,s[8]=o*S+a*G+c*Ie+l*K,s[12]=o*R+a*U+c*pt+l*$,s[1]=u*M+h*N+d*W+f*k,s[5]=u*C+h*B+d*oe+f*X,s[9]=u*S+h*G+d*Ie+f*K,s[13]=u*R+h*U+d*pt+f*$,s[2]=p*M+m*N+g*W+x*k,s[6]=p*C+m*B+g*oe+x*X,s[10]=p*S+m*G+g*Ie+x*K,s[14]=p*R+m*U+g*pt+x*$,s[3]=b*M+A*N+w*W+y*k,s[7]=b*C+A*B+w*oe+y*X,s[11]=b*S+A*G+w*Ie+y*K,s[15]=b*R+A*U+w*pt+y*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],m=e[7],g=e[11],x=e[15];return p*(+s*c*h-r*l*h-s*a*d+n*l*d+r*a*f-n*c*f)+m*(+t*c*f-t*l*d+s*o*d-r*o*f+r*l*u-s*c*u)+g*(+t*l*h-t*a*f-s*o*h+n*o*f+s*a*u-n*l*u)+x*(-r*a*u-t*c*h+t*a*d+r*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],m=e[13],g=e[14],x=e[15],b=h*g*l-m*d*l+m*c*f-a*g*f-h*c*x+a*d*x,A=p*d*l-u*g*l-p*c*f+o*g*f+u*c*x-o*d*x,w=u*m*l-p*h*l+p*a*f-o*m*f-u*a*x+o*h*x,y=p*h*c-u*m*c-p*a*d+o*m*d+u*a*g-o*h*g,M=t*b+n*A+r*w+s*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return e[0]=b*C,e[1]=(m*d*s-h*g*s-m*r*f+n*g*f+h*r*x-n*d*x)*C,e[2]=(a*g*s-m*c*s+m*r*l-n*g*l-a*r*x+n*c*x)*C,e[3]=(h*c*s-a*d*s-h*r*l+n*d*l+a*r*f-n*c*f)*C,e[4]=A*C,e[5]=(u*g*s-p*d*s+p*r*f-t*g*f-u*r*x+t*d*x)*C,e[6]=(p*c*s-o*g*s-p*r*l+t*g*l+o*r*x-t*c*x)*C,e[7]=(o*d*s-u*c*s+u*r*l-t*d*l-o*r*f+t*c*f)*C,e[8]=w*C,e[9]=(p*h*s-u*m*s-p*n*f+t*m*f+u*n*x-t*h*x)*C,e[10]=(o*m*s-p*a*s+p*n*l-t*m*l-o*n*x+t*a*x)*C,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*f-t*a*f)*C,e[12]=y*C,e[13]=(u*m*r-p*h*r+p*n*d-t*m*d-u*n*g+t*h*g)*C,e[14]=(p*a*r-o*m*r-p*n*c+t*m*c+o*n*g-t*a*g)*C,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,d=s*l,f=s*u,p=s*h,m=o*u,g=o*h,x=a*h,b=c*l,A=c*u,w=c*h,y=n.x,M=n.y,C=n.z;return r[0]=(1-(m+x))*y,r[1]=(f+w)*y,r[2]=(p-A)*y,r[3]=0,r[4]=(f-w)*M,r[5]=(1-(d+x))*M,r[6]=(g+b)*M,r[7]=0,r[8]=(p+A)*C,r[9]=(g-b)*C,r[10]=(1-(d+m))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Xi.set(r[0],r[1],r[2]).length(),o=Xi.set(r[4],r[5],r[6]).length(),a=Xi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],hn.copy(this);let l=1/s,u=1/o,h=1/a;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=u,hn.elements[5]*=u,hn.elements[6]*=u,hn.elements[8]*=h,hn.elements[9]*=h,hn.elements[10]*=h,t.setFromRotationMatrix(hn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=ni,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(c)p=s/(o-s),m=o*s/(o-s);else if(a===ni)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Fs)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ni,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(c)p=1/(o-s),m=o/(o-s);else if(a===ni)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===Fs)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xi=new v,hn=new Me,Tf=new v(0,0,0),Af=new v(1,1,1),Kn=new v,gs=new v,qt=new v,uc=new Me,fc=new gn,ii=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fc.setFromEuler(this),this.setFromQuaternion(fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ef=0,dc=new v,qi=new gn,On=new Me,xs=new v,_r=new v,Cf=new v,Rf=new gn,hc=new v(1,0,0),pc=new v(0,1,0),mc=new v(0,0,1),gc={type:"added"},Pf={type:"removed"},Yi={type:"childadded",child:null},Ga={type:"childremoved",child:null},wn=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new v,t=new ii,n=new gn,r=new v(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Me},normalMatrix:{value:new de}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(hc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return dc.copy(e).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xs.copy(e):xs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(_r,xs,this.up):On.lookAt(xs,_r,this.up),this.quaternion.setFromRotationMatrix(On),r&&(On.extractRotation(r.matrixWorld),qi.setFromRotationMatrix(On),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pf),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,Cf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};wn.DEFAULT_UP=new v(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new v,kn=new v,Wa=new v,zn=new v,$i=new v,ji=new v,xc=new v,Xa=new v,qa=new v,Ya=new v,$a=new Qi,ja=new Qi,Za=new Qi,ti=class i{constructor(e=new v,t=new v,n=new v){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pn.subVectors(e,t),r.cross(pn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){pn.subVectors(r,t),kn.subVectors(n,t),Wa.subVectors(e,t);let o=pn.dot(pn),a=pn.dot(kn),c=pn.dot(Wa),l=kn.dot(kn),u=kn.dot(Wa),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,p=(o*u-a*c)*d;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,zn.x),c.addScaledVector(o,zn.y),c.addScaledVector(a,zn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return $a.setScalar(0),ja.setScalar(0),Za.setScalar(0),$a.fromBufferAttribute(e,t),ja.fromBufferAttribute(e,n),Za.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector($a,s.x),o.addScaledVector(ja,s.y),o.addScaledVector(Za,s.z),o}static isFrontFacing(e,t,n,r){return pn.subVectors(n,t),kn.subVectors(e,t),pn.cross(kn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),pn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;$i.subVectors(r,n),ji.subVectors(s,n),Xa.subVectors(e,n);let c=$i.dot(Xa),l=ji.dot(Xa);if(c<=0&&l<=0)return t.copy(n);qa.subVectors(e,r);let u=$i.dot(qa),h=ji.dot(qa);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector($i,o);Ya.subVectors(e,s);let f=$i.dot(Ya),p=ji.dot(Ya);if(p>=0&&f<=p)return t.copy(s);let m=f*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(ji,a);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return xc.subVectors(s,r),a=(h-u)/(h-u+(f-p)),t.copy(r).addScaledVector(xc,a);let x=1/(g+m+d);return o=m*x,a=d*x,t.copy(n).addScaledVector($i,o).addScaledVector(ji,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},vs={h:0,s:0,l:0};function Ja(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,an.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=an.workingColorSpace){return this.r=e,this.g=t,this.b=n,an.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=an.workingColorSpace){if(e=_f(e,1),t=xe(t,0,1),n=xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ja(o,s,e+1/3),this.g=Ja(o,s,e),this.b=Ja(o,s,e-1/3)}return an.colorSpaceToWorking(this,r),this}setStyle(e,t=on){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=Fc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return an.workingToColorSpace(wt.copy(this),e),Math.round(xe(wt.r*255,0,255))*65536+Math.round(xe(wt.g*255,0,255))*256+Math.round(xe(wt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=an.workingColorSpace){an.workingToColorSpace(wt.copy(this),t);let n=wt.r,r=wt.g,s=wt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=an.workingColorSpace){return an.workingToColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=on){an.workingToColorSpace(wt.copy(this),e);let t=wt.r,n=wt.g,r=wt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(vs);let n=La(Qn.h,vs.h,t),r=La(Qn.s,vs.s,t),s=La(Qn.l,vs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wt=new ot;ot.NAMES=Fc;var If=0,Ns=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=ro,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=oo,this.blendEquation=so,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=go,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ro&&(n.blending=this.blending),this.side!==Ds&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ao&&(n.blendSrc=this.blendSrc),this.blendDst!==oo&&(n.blendDst=this.blendDst),this.blendEquation!==so&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==go&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Os=class extends Ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var at=new v,ys=new ge,Df=0,Lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xo,this.updateRanges=[],this.gpuType=Ic,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix3(e),this.setXY(t,ys.x,ys.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyMatrix3(e),this.setXYZ(t,at.x,at.y,at.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyMatrix4(e),this.setXYZ(t,at.x,at.y,at.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.applyNormalMatrix(e),this.setXYZ(t,at.x,at.y,at.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)at.fromBufferAttribute(this,t),at.transformDirection(e),this.setXYZ(t,at.x,at.y,at.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Nt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),n=Nt(n,this.array),r=Nt(r,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xo&&(e.usage=this.usage),e}};var ks=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zs=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lf=0,sn=new Me,Ka=new wn,Zi=new v,Yt=new xn,br=new xn,mt=new v,_t=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lc(e)?zs:ks)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new de().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return Ka.lookAt(e),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Yt.setFromBufferAttribute(s),this.morphTargetsRelative?(mt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(mt),mt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(mt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new v,1/0);return}if(e){let n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];br.setFromBufferAttribute(a),this.morphTargetsRelative?(mt.addVectors(Yt.min,br.min),Yt.expandByPoint(mt),mt.addVectors(Yt.max,br.max),Yt.expandByPoint(mt)):(Yt.expandByPoint(br.min),Yt.expandByPoint(br.max))}Yt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)mt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(mt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)mt.fromBufferAttribute(a,l),c&&(Zi.fromBufferAttribute(e,l),mt.add(Zi)),r=Math.max(r,n.distanceToSquared(mt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new v,c[S]=new v;let l=new v,u=new v,h=new v,d=new ge,f=new ge,p=new ge,m=new v,g=new v;function x(S,R,N){l.fromBufferAttribute(n,S),u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,N),d.fromBufferAttribute(s,S),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,N),u.sub(l),h.sub(l),f.sub(d),p.sub(d);let B=1/(f.x*p.y-p.x*f.y);isFinite(B)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(B),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(B),a[S].add(m),a[R].add(m),a[N].add(m),c[S].add(g),c[R].add(g),c[N].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let S=0,R=b.length;S<R;++S){let N=b[S],B=N.start,G=N.count;for(let U=B,W=B+G;U<W;U+=3)x(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let A=new v,w=new v,y=new v,M=new v;function C(S){y.fromBufferAttribute(r,S),M.copy(y);let R=a[S];A.copy(R),A.sub(y.multiplyScalar(y.dot(R))).normalize(),w.crossVectors(M,R);let B=w.dot(c[S])<0?-1:1;o.setXYZW(S,A.x,A.y,A.z,B)}for(let S=0,R=b.length;S<R;++S){let N=b[S],B=N.start,G=N.count;for(let U=B,W=B+G;U<W;U+=3)C(e.getX(U+0)),C(e.getX(U+1)),C(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new v,s=new v,o=new v,a=new v,c=new v,l=new v,u=new v,h=new v;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),m=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mt.fromBufferAttribute(e,t),mt.normalize(),e.setXYZ(t,mt.x,mt.y,mt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,p=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?f=c[m]*a.data.stride+a.offset:f=c[m]*u;for(let x=0;x<u;x++)d[p++]=l[f++]}return new Lt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vc=new Me,vi=new Mi,_s=new er,yc=new v,bs=new v,Ms=new v,Ss=new v,Qa=new v,ws=new v,_c=new v,Ts=new v,$t=class extends wn{constructor(e=new _t,t=new Os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ws.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(Qa.fromBufferAttribute(h,e),o?ws.addScaledVector(Qa,u):ws.addScaledVector(Qa.sub(t),u))}t.add(ws)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_s.copy(n.boundingSphere),_s.applyMatrix4(s),vi.copy(e.ray).recast(e.near),!(_s.containsPoint(vi.origin)===!1&&(vi.intersectSphere(_s,yc)===null||vi.origin.distanceToSquared(yc)>(e.far-e.near)**2))&&(vc.copy(s).invert(),vi.copy(e.ray).applyMatrix4(vc),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=o[g.materialIndex],b=Math.max(g.start,f.start),A=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let w=b,y=A;w<y;w+=3){let M=a.getX(w),C=a.getX(w+1),S=a.getX(w+2);r=As(this,x,e,n,l,u,h,M,C,S),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let b=a.getX(g),A=a.getX(g+1),w=a.getX(g+2);r=As(this,o,e,n,l,u,h,b,A,w),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,m=d.length;p<m;p++){let g=d[p],x=o[g.materialIndex],b=Math.max(g.start,f.start),A=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let w=b,y=A;w<y;w+=3){let M=w,C=w+1,S=w+2;r=As(this,x,e,n,l,u,h,M,C,S),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let b=g,A=g+1,w=g+2;r=As(this,o,e,n,l,u,h,b,A,w),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Ff(i,e,t,n,r,s,o,a){let c;if(e.side===Ac?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Ds,a),c===null)return null;Ts.copy(a),Ts.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ts);return l<t.near||l>t.far?null:{distance:l,point:Ts.clone(),object:i}}function As(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,bs),i.getVertexPosition(c,Ms),i.getVertexPosition(l,Ss);let u=Ff(i,e,t,n,bs,Ms,Ss,_c);if(u){let h=new v;ti.getBarycoord(_c,bs,Ms,Ss,h),r&&(u.uv=ti.getInterpolatedAttribute(r,a,c,l,h,new ge)),s&&(u.uv1=ti.getInterpolatedAttribute(s,a,c,l,h,new ge)),o&&(u.normal=ti.getInterpolatedAttribute(o,a,c,l,h,new v),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new v,materialIndex:0};ti.getNormal(bs,Ms,Ss,d.normal),u.face=d,u.barycoord=h}return u}var Si=class i extends _t{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(h,2));function p(m,g,x,b,A,w,y,M,C,S,R){let N=w/C,B=y/S,G=w/2,U=y/2,W=M/2,oe=C+1,Ie=S+1,pt=0,k=0,X=new v;for(let K=0;K<Ie;K++){let $=K*B-U;for(let Ae=0;Ae<oe;Ae++){let Xe=Ae*N-G;X[m]=Xe*b,X[g]=$*A,X[x]=W,l.push(X.x,X.y,X.z),X[m]=0,X[g]=0,X[x]=M>0?1:-1,u.push(X.x,X.y,X.z),h.push(Ae/C),h.push(1-K/S),pt+=1}}for(let K=0;K<S;K++)for(let $=0;$<C;$++){let Ae=d+$+oe*K,Xe=d+$+oe*(K+1),qe=d+($+1)+oe*(K+1),I=d+($+1)+oe*K;c.push(Ae,Xe,I),c.push(Xe,qe,I),k+=6}a.addGroup(f,k,R),f+=k,d+=pt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Uc(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ft(i){let e={};for(let t=0;t<i.length;t++){let n=Uc(i[t]);for(let r in n)e[r]=n[r]}return e}var Vs=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=new v,bc=new ge,Mc=new ge,Cr=class extends Vs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(Da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,bc,Mc),t.subVectors(Mc,bc)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Da*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var tr=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var eo=new v,Uf=new v,Bf=new de,mn=class{constructor(e=new v(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=eo.subVectors(n,t).cross(Uf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(eo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bf.getNormalMatrix(e),r=this.coplanarPoint(eo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yi=new er,Nf=new ge(.5,.5),Es=new v,Rr=class{constructor(e=new mn,t=new mn,n=new mn,r=new mn,s=new mn,o=new mn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],d=s[6],f=s[7],p=s[8],m=s[9],g=s[10],x=s[11],b=s[12],A=s[13],w=s[14],y=s[15];if(r[0].setComponents(l-o,f-u,x-p,y-b).normalize(),r[1].setComponents(l+o,f+u,x+p,y+b).normalize(),r[2].setComponents(l+a,f+h,x+m,y+A).normalize(),r[3].setComponents(l-a,f-h,x-m,y-A).normalize(),n)r[4].setComponents(c,d,g,w).normalize(),r[5].setComponents(l-c,f-d,x-g,y-w).normalize();else if(r[4].setComponents(l-c,f-d,x-g,y-w).normalize(),t===ni)r[5].setComponents(l+c,f+d,x+g,y+w).normalize();else if(t===Fs)r[5].setComponents(c,d,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);let t=Nf.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Es.x=r.normal.x>0?e.max.x:e.min.x,Es.y=r.normal.y>0?e.max.y:e.min.y,Es.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Es)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Pr=class i extends _t{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],f=[],p=0,m=[],g=n/2,x=0;b(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function b(){let w=new v,y=new v,M=0,C=(t-e)/n;for(let S=0;S<=s;S++){let R=[],N=S/s,B=N*(t-e)+e;for(let G=0;G<=r;G++){let U=G/r,W=U*c+a,oe=Math.sin(W),Ie=Math.cos(W);y.x=B*oe,y.y=-N*n+g,y.z=B*Ie,h.push(y.x,y.y,y.z),w.set(oe,C,Ie).normalize(),d.push(w.x,w.y,w.z),f.push(U,1-N),R.push(p++)}m.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){let N=m[R][S],B=m[R+1][S],G=m[R+1][S+1],U=m[R][S+1];(e>0||R!==0)&&(u.push(N,B,U),M+=3),(t>0||R!==s-1)&&(u.push(B,G,U),M+=3)}l.addGroup(x,M,0),x+=M}function A(w){let y=p,M=new ge,C=new v,S=0,R=w===!0?e:t,N=w===!0?1:-1;for(let G=1;G<=r;G++)h.push(0,g*N,0),d.push(0,N,0),f.push(.5,.5),p++;let B=p;for(let G=0;G<=r;G++){let W=G/r*c+a,oe=Math.cos(W),Ie=Math.sin(W);C.x=R*Ie,C.y=g*N,C.z=R*oe,h.push(C.x,C.y,C.z),d.push(0,N,0),M.x=oe*.5+.5,M.y=Ie*.5*N+.5,f.push(M.x,M.y),p++}for(let G=0;G<r;G++){let U=y+G,W=B+G;w===!0?u.push(W,W+1,U):u.push(W+1,W,U),S+=3}l.addGroup(x,S,w===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],d=n[r+1]-u,f=(o-u)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ge:new v);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new v,r=[],s=[],o=[],a=new v,c=new Me;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new v)}s[0]=new v,o[0]=new v;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(xe(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(xe(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ir=class extends ln{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ge){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hs=class extends Ir{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Do(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Cs=new v,to=new Do,no=new Do,io=new Do,wi=class extends ln{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new v){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Cs.subVectors(r[0],r[1]).add(r[0]),l=Cs);let h=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Cs.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Cs),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),to.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,m,g),no.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,m,g),io.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,m,g)}else this.curveType==="catmullrom"&&(to.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),no.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),io.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(to.calc(c),no.calc(c),io.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new v().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sc(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Of(i,e){let t=1-i;return t*t*e}function kf(i,e){return 2*(1-i)*i*e}function zf(i,e){return i*i*e}function Sr(i,e,t,n){return Of(i,e)+kf(i,t)+zf(i,n)}function Vf(i,e){let t=1-i;return t*t*t*e}function Hf(i,e){let t=1-i;return 3*t*t*i*e}function Gf(i,e){return 3*(1-i)*i*i*e}function Wf(i,e){return i*i*i*e}function wr(i,e,t,n,r){return Vf(i,e)+Hf(i,t)+Gf(i,n)+Wf(i,r)}var Gs=class extends ln{constructor(e=new ge,t=new ge,n=new ge,r=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ge){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(wr(e,r.x,s.x,o.x,a.x),wr(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ws=class extends ln{constructor(e=new v,t=new v,n=new v,r=new v){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new v){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(wr(e,r.x,s.x,o.x,a.x),wr(e,r.y,s.y,o.y,a.y),wr(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xs=class extends ln{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qs=class extends ln{constructor(e=new v,t=new v){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new v){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new v){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends ln{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Sr(e,r.x,s.x,o.x),Sr(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dr=class extends ln{constructor(e=new v,t=new v,n=new v){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new v){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Sr(e,r.x,s.x,o.x),Sr(e,r.y,s.y,o.y),Sr(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Sc(a,c.x,l.x,u.x,h.x),Sc(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ge().fromArray(r))}return this}},Xf=Object.freeze({__proto__:null,ArcCurve:Hs,CatmullRomCurve3:wi,CubicBezierCurve:Gs,CubicBezierCurve3:Ws,EllipseCurve:Ir,LineCurve:Xs,LineCurve3:qs,QuadraticBezierCurve:Ys,QuadraticBezierCurve3:Dr,SplineCurve:$s});var Lr=class i extends _t{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new v,d=new v,f=[],p=[],m=[],g=[];for(let x=0;x<=n;x++){let b=[],A=x/n,w=0;x===0&&o===0?w=.5/t:x===n&&c===Math.PI&&(w=-.5/t);for(let y=0;y<=t;y++){let M=y/t;h.x=-e*Math.cos(r+M*s)*Math.sin(o+A*a),h.y=e*Math.cos(o+A*a),h.z=e*Math.sin(r+M*s)*Math.sin(o+A*a),p.push(h.x,h.y,h.z),d.copy(h).normalize(),m.push(d.x,d.y,d.z),g.push(M+w,1-A),b.push(l++)}u.push(b)}for(let x=0;x<n;x++)for(let b=0;b<t;b++){let A=u[x][b+1],w=u[x][b],y=u[x+1][b],M=u[x+1][b+1];(x!==0||o>0)&&f.push(A,w,M),(x!==n-1||c<Math.PI)&&f.push(w,y,M)}this.setIndex(f),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(m,3)),this.setAttribute("uv",new Je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fr=class i extends _t{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new v,h=new v,d=new v;for(let f=0;f<=n;f++)for(let p=0;p<=r;p++){let m=p/r*s,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(m),h.y=(e+t*Math.cos(g))*Math.sin(m),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(m),u.y=e*Math.sin(m),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(p/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=r;p++){let m=(r+1)*f+p-1,g=(r+1)*(f-1)+p-1,x=(r+1)*(f-1)+p,b=(r+1)*f+p;o.push(m,g,b),o.push(g,x,b)}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var nr=class i extends _t{constructor(e=new Dr(new v(-1,-1,0),new v(-1,1,0),new v(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new v,c=new v,l=new ge,u=new v,h=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(f,2));function m(){for(let A=0;A<t;A++)g(A);g(s===!1?t:0),b(),x()}function g(A){u=e.getPointAt(A/t,u);let w=o.normals[A],y=o.binormals[A];for(let M=0;M<=r;M++){let C=M/r*Math.PI*2,S=Math.sin(C),R=-Math.cos(C);c.x=R*w.x+S*y.x,c.y=R*w.y+S*y.y,c.z=R*w.z+S*y.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function x(){for(let A=1;A<=t;A++)for(let w=1;w<=r;w++){let y=(r+1)*(A-1)+(w-1),M=(r+1)*A+(w-1),C=(r+1)*A+w,S=(r+1)*(A-1)+w;p.push(y,M,S),p.push(M,C,S)}}function b(){for(let A=0;A<=t;A++)for(let w=0;w<=r;w++)l.x=A/t,l.y=w/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Xf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Rs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function qf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ti=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},js=class extends Ti{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uo,endingEnd:uo}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case fo:s=e,a=2*t-n;break;case ho:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fo:o=e,c=2*n-t;break;case ho:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,g=m*p,x=-d*g+2*d*m-d*p,b=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*p+1,A=(-1-f)*g+(1.5+f)*m+.5*p,w=f*g-f*m;for(let y=0;y!==a;++y)s[y]=x*o[u+y]+b*o[l+y]+A*o[c+y]+w*o[h+y];return s}},Zs=class extends Ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*h+o[c+d]*u;return s}},Js=class extends Ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},jt=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rs(t,this.TimeBufferType),this.values=Rs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rs(e.times,Array),values:Rs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Js(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new js(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ar:t=this.InterpolantFactoryMethodDiscrete;break;case Ls:t=this.InterpolantFactoryMethodLinear;break;case Ps:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Ls;case this.InterpolantFactoryMethodSmooth:return Ps}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&qf(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ps,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[d+p]||m!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};jt.prototype.ValueTypeName="";jt.prototype.TimeBufferType=Float32Array;jt.prototype.ValueBufferType=Float32Array;jt.prototype.DefaultInterpolation=Ls;var ri=class extends jt{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Ar;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends jt{constructor(e,t,n,r){super(e,t,n,r)}};Ks.prototype.ValueTypeName="color";var Qs=class extends jt{constructor(e,t,n,r){super(e,t,n,r)}};Qs.prototype.ValueTypeName="number";var ea=class extends Ti{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)gn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ur=class extends jt{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ea(this.times,this.values,this.getValueSize(),e)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends jt{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Ar;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends jt{constructor(e,t,n,r){super(e,t,n,r)}};ta.prototype.ValueTypeName="vector";var na=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Bc=new na,ia=class{constructor(e){this.manager=e!==void 0?e:Bc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lo="\\[\\]\\.:\\/",Yf=new RegExp("["+Lo+"]","g"),Fo="[^"+Lo+"]",$f="[^"+Lo.replace("\\.","")+"]",jf=/((?:WC+[\/:])*)/.source.replace("WC",Fo),Zf=/(WCOD+)?/.source.replace("WCOD",$f),Jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fo),Kf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fo),Qf=new RegExp("^"+jf+Zf+Jf+Kf+"$"),ed=["material","materials","bones","map"],bo=class{constructor(e,t,n){let r=n||He.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},He=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yf,"")}static parseTrackName(e){let t=Qf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ed.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=bo;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Om=new Float32Array(1);var wc=new Me,Br=class{constructor(e,t,n=0,r=1/0){this.ray=new Mi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wc),this}intersectObject(e,t=!0,n=[]){return Mo(e,this,n,t),n.sort(Tc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Mo(e[r],this,n,t);return n.sort(Tc),n}};function Tc(i,e){return i.distance-e.distance}function Mo(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Mo(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ld=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hd=`#ifdef USE_AOMAP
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
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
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
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_d=`#ifdef USE_IRIDESCENCE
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
#endif`,bd=`#ifdef USE_BUMPMAP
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pd=`#define PI 3.141592653589793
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dd=`vec3 transformedNormal = objectNormal;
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
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$d=`#ifdef USE_GRADIENTMAP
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
}`,jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kd=`uniform bool receiveShadow;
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
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,eh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,th=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ih=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rh=`PhysicalMaterial material;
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
#endif`,sh=`struct PhysicalMaterial {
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
}`,ah=`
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
#endif`,oh=`#if defined( RE_IndirectDiffuse )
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
#endif`,lh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ch=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ph=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gh=`#if defined( USE_POINTS_UV )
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
#endif`,xh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_h=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mh=`#ifdef USE_MORPHTARGETS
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
#endif`,Sh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Th=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ah=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ch=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rh=`#ifdef USE_NORMALMAP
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
#endif`,Ph=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ih=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bh=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Oh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xh=`float getShadowMask() {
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
}`,qh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yh=`#ifdef USE_SKINNING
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
#endif`,$h=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jh=`#ifdef USE_SKINNING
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
#endif`,Zh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,op=`uniform sampler2D t2D;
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`#include <common>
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
}`,hp=`#if DEPTH_PACKING == 3200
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
}`,pp=`#define DISTANCE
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
}`,mp=`#define DISTANCE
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`uniform float scale;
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
}`,yp=`uniform vec3 diffuse;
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
}`,_p=`#include <common>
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
}`,bp=`uniform vec3 diffuse;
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
}`,Mp=`#define LAMBERT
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
}`,Sp=`#define LAMBERT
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
}`,wp=`#define MATCAP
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
}`,Tp=`#define MATCAP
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
}`,Ap=`#define NORMAL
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
}`,Ep=`#define NORMAL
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
}`,Cp=`#define PHONG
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
}`,Rp=`#define PHONG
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
}`,Pp=`#define STANDARD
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
}`,Ip=`#define STANDARD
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
}`,Dp=`#define TOON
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
}`,Lp=`#define TOON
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
}`,Fp=`uniform float size;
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
}`,Up=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,Np=`uniform vec3 color;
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
}`,Op=`uniform float rotation;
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
}`,kp=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:od,alphahash_pars_fragment:ld,alphamap_fragment:cd,alphamap_pars_fragment:ud,alphatest_fragment:fd,alphatest_pars_fragment:dd,aomap_fragment:hd,aomap_pars_fragment:pd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:xd,beginnormal_vertex:vd,bsdfs:yd,iridescence_fragment:_d,bumpmap_pars_fragment:bd,clipping_planes_fragment:Md,clipping_planes_pars_fragment:Sd,clipping_planes_pars_vertex:wd,clipping_planes_vertex:Td,color_fragment:Ad,color_pars_fragment:Ed,color_pars_vertex:Cd,color_vertex:Rd,common:Pd,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Dd,displacementmap_pars_vertex:Ld,displacementmap_vertex:Fd,emissivemap_fragment:Ud,emissivemap_pars_fragment:Bd,colorspace_fragment:Nd,colorspace_pars_fragment:Od,envmap_fragment:kd,envmap_common_pars_fragment:zd,envmap_pars_fragment:Vd,envmap_pars_vertex:Hd,envmap_physical_pars_fragment:Qd,envmap_vertex:Gd,fog_vertex:Wd,fog_pars_vertex:Xd,fog_fragment:qd,fog_pars_fragment:Yd,gradientmap_pars_fragment:$d,lightmap_pars_fragment:jd,lights_lambert_fragment:Zd,lights_lambert_pars_fragment:Jd,lights_pars_begin:Kd,lights_toon_fragment:eh,lights_toon_pars_fragment:th,lights_phong_fragment:nh,lights_phong_pars_fragment:ih,lights_physical_fragment:rh,lights_physical_pars_fragment:sh,lights_fragment_begin:ah,lights_fragment_maps:oh,lights_fragment_end:lh,logdepthbuf_fragment:ch,logdepthbuf_pars_fragment:uh,logdepthbuf_pars_vertex:fh,logdepthbuf_vertex:dh,map_fragment:hh,map_pars_fragment:ph,map_particle_fragment:mh,map_particle_pars_fragment:gh,metalnessmap_fragment:xh,metalnessmap_pars_fragment:vh,morphinstance_vertex:yh,morphcolor_vertex:_h,morphnormal_vertex:bh,morphtarget_pars_vertex:Mh,morphtarget_vertex:Sh,normal_fragment_begin:wh,normal_fragment_maps:Th,normal_pars_fragment:Ah,normal_pars_vertex:Eh,normal_vertex:Ch,normalmap_pars_fragment:Rh,clearcoat_normal_fragment_begin:Ph,clearcoat_normal_fragment_maps:Ih,clearcoat_pars_fragment:Dh,iridescence_pars_fragment:Lh,opaque_fragment:Fh,packing:Uh,premultiplied_alpha_fragment:Bh,project_vertex:Nh,dithering_fragment:Oh,dithering_pars_fragment:kh,roughnessmap_fragment:zh,roughnessmap_pars_fragment:Vh,shadowmap_pars_fragment:Hh,shadowmap_pars_vertex:Gh,shadowmap_vertex:Wh,shadowmask_pars_fragment:Xh,skinbase_vertex:qh,skinning_pars_vertex:Yh,skinning_vertex:$h,skinnormal_vertex:jh,specularmap_fragment:Zh,specularmap_pars_fragment:Jh,tonemapping_fragment:Kh,tonemapping_pars_fragment:Qh,transmission_fragment:ep,transmission_pars_fragment:tp,uv_pars_fragment:np,uv_pars_vertex:ip,uv_vertex:rp,worldpos_vertex:sp,background_vert:ap,background_frag:op,backgroundCube_vert:lp,backgroundCube_frag:cp,cube_vert:up,cube_frag:fp,depth_vert:dp,depth_frag:hp,distanceRGBA_vert:pp,distanceRGBA_frag:mp,equirect_vert:gp,equirect_frag:xp,linedashed_vert:vp,linedashed_frag:yp,meshbasic_vert:_p,meshbasic_frag:bp,meshlambert_vert:Mp,meshlambert_frag:Sp,meshmatcap_vert:wp,meshmatcap_frag:Tp,meshnormal_vert:Ap,meshnormal_frag:Ep,meshphong_vert:Cp,meshphong_frag:Rp,meshphysical_vert:Pp,meshphysical_frag:Ip,meshtoon_vert:Dp,meshtoon_frag:Lp,points_vert:Fp,points_frag:Up,shadow_vert:Bp,shadow_frag:Np,sprite_vert:Op,sprite_frag:kp},z={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Nc={basic:{uniforms:Ft([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Ft([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new ot(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Ft([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Ft([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Ft([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new ot(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Ft([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Ft([z.points,z.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Ft([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Ft([z.common,z.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Ft([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Ft([z.sprite,z.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Ft([z.common,z.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Ft([z.lights,z.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Nc.physical={uniforms:Ft([Nc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Ai=(1+Math.sqrt(5))/2,ir=1/Ai,w_=[new v(-Ai,ir,0),new v(Ai,ir,0),new v(-ir,0,Ai),new v(ir,0,Ai),new v(0,Ai,-ir),new v(0,Ai,ir),new v(-1,1,-1),new v(1,1,-1),new v(-1,1,1),new v(1,1,1)];var T_=new Float32Array(16),A_=new Float32Array(9),E_=new Float32Array(4);var C_={[So]:wo,[To]:Co,[Ao]:Ro,[Tr]:Eo,[wo]:So,[Co]:To,[Ro]:Ao,[Eo]:Tr};var Tn=41,bt=1,Oc=400,ai=3,ra=[-16,32.6,19],$e=i=>!!(i.objects.water?.riseX||i.objects.water?.riseY);function Ei(i){let e=i.riseX/Oc,t=-i.riseY/Oc;return{x:e,y:Math.sqrt(1-e*e-t*t),z:t}}function kc(i){let{x:e,y:t,z:n}=Ei(i),r=new gn().setFromUnitVectors(new v(e,t,n),new v(0,1,0));return new Me().makeTranslation(0,bt,0).multiply(new Me().makeRotationFromQuaternion(r)).multiply(new Me().makeTranslation(0,-bt,0))}function zc(i,e){let t=Tn/2,n=[],r=[[-t,-t],[-t,t],[t,t],[t,-t]].map(([o,a])=>({x:o,z:a,h:(e-i.x*o-i.z*a)/i.y})),s=r.at(-1);for(let o of r){if(s.h*o.h<0){let a=s.h/(s.h-o.h);n.push({x:s.x+a*(o.x-s.x),z:s.z+a*(o.z-s.z),h:0})}o.h>=0&&n.push(o),s=o}return n}function zp(i){let e=i[0],t=0;for(let n=2;n<i.length;n++){let r=i[n-1],s=i[n],o=(r.z-e.z)*(s.x-e.x)-(r.x-e.x)*(s.z-e.z);t+=o*(e.h+r.h+s.h)/6}return t}function Uo(i){if(!i.fill)return 0;let e=Ei(i),t=i.fill*e.y,n=(Math.abs(e.x)+Math.abs(e.z))*Tn/2;if(t>=n)return t;let r=-n,s=Tn**2*i.fill;for(let o=0;o<36;o++){let a=(r+t)/2;zp(zc(e,a))<s?r=a:t=a}return t}function Vc(i){return i.fill?zc(Ei(i),Uo(i)):[]}var ie=Math.PI/180,lt=100,Ne=-129.5,Pe={slabs:["Solid water",30,10,30,10],water:["Water phantom",42,32,42,31],chamber:["Farmer chamber",17,.8,.8,.4],bb:["Ball-bearing phantom",10,10,10,5],ruler:["Ruler",30,.3,3,.3]};var Ge=30,At=Array.from({length:60},(i,e)=>{let t=e<10?e-20:e<50?(e-30)/2:e-40;return[t,t+(e<10||e>=50?1:.5)]});function Or(){return{g:0,c:0,rot:0,x:0,y:0,z:-10,x1:-5,x2:5,y1:-5,y2:5,leaves:At.map(()=>[-20,20]),pair:30,laser:!0,laserMm:{x:0,y:0,z:0},light:!0,beam:!0,markers:!1,cut:!1,mv:!1,kv:!1,carried:{},objects:{slabs:{x:0,y:0,h:0,r:0}},active:"slabs"}}var et=(i,e,t)=>Math.min(t,Math.max(e,i));function kr(i){return At.map(([e,t],n)=>[Math.max(i.x1,i.leaves[n][0]),Math.min(i.x2,i.leaves[n][1]),Math.max(i.y1,e),Math.min(i.y2,t)]).filter(([e,t,n,r])=>e<t&&n<r)}var Zt=(...i)=>new v(...i),rr=i=>new Me().makeRotationZ(-ie*i.g),Ot=i=>rr(i).multiply(new Me().makeRotationY(-ie*i.c)),vn=i=>new Me().makeRotationY(ie*i.rot).multiply(new Me().makeTranslation(i.x,i.z,-i.y)),Tt=(i,e)=>{let t=i.objects[e];if(e==="chamber"&&t.mounted&&$e(i))return Tt(i,"water").multiply(new Me().makeTranslation(0,t.h-i.objects.water.h,0));let n=vn(i).multiply(new Me().makeTranslation(t.x,t.h,-t.y)).multiply(new Me().makeRotationY(ie*t.r));return e==="water"&&$e(i)?n.multiply(kc(t)):n},ct=i=>i.objects.water?.fill!=null,Ue=i=>i.objects.water?i.objects.water.fill??Ge:0;function Qe(i,e){let t=Tt(i,e);if(e!=="water")return Zt(0,Pe[e][4],0).applyMatrix4(t);let n=Zt(0,bt,0).applyMatrix4(t);return n.y+=$e(i)?Uo(i.objects.water):Ue(i),n}function Gn(i,e){let t=i.objects[e];if($e(i)&&(e==="water"||e==="chamber"&&t.mounted)){let n=Qe(i,e).applyMatrix4(vn(i).invert());i.x=-n.x,i.y=n.z,i.z=-n.y;return}i.x=-t.x,i.y=-t.y,i.z=-t.h-(e==="water"?bt+Ue(i):Pe[e][4])}function Ci(i){return Zt(0,lt,0).applyMatrix4(rr(i))}function oi(i){let e=Ci(i);Math.abs(e.x)<1e-10&&(e.x=0),Math.abs(e.y)<1e-10&&(e.y=0);let t=new Mi(e,e.clone().normalize().negate()),n=1/0,r="";function s(o,a,c,l,u=1/0){let h=t.clone().applyMatrix4(o.clone().invert()).intersectBox(new xn(a,c),Zt());if(!h||(h.applyMatrix4(o),h.y>u&&(t.direction.y>=0||(t.at((u-e.y)/t.direction.y,h),!new xn(a,c).containsPoint(h.clone().applyMatrix4(o.clone().invert()))))))return;let d=h.distanceTo(e);d<n&&(n=d,r=l)}s(vn(i),Zt(-26,-5,-62),Zt(26,0,166),"Couch");for(let o in i.objects){let[a,c,l,u]=Pe[o];if(o==="water"&&(l=bt+Ue(i),$e(i))){let d=Tt(i,o),f=Zt(-c/2,0,-u/2);s(d,f,Zt(c/2,bt,u/2),a),Ue(i)&&s(d,f,Zt(c/2,Pe.water[2],u/2),a,Qe(i,o).y);continue}let h=o==="chamber"?-2:-c/2;s(Tt(i,o),Zt(h,0,-u/2),Zt(h+c,l,u/2),a)}return{distance:n,name:r}}function Ri(i,e){if($e(i))return;let t=i.objects.water.h+bt+Ue(i);i.objects.chamber.h=t-et(e,0,Ue(i))-Pe.chamber[4]}function Hc(i){delete i.carried.water,i.g=0,i.objects={water:{x:0,y:0,h:0,r:0}},Gn(i,"water")}function zr(i){Hc(i),delete i.carried.chamber,i.objects.chamber={x:0,y:0,h:0,r:0},i.active="chamber",Ri(i,5)}function sa(i){Hc(i),i.active="water",i.refDrift=0,Object.assign(i.objects.water,{fill:0,riseX:0,riseY:0}),i.z-=5}function aa(i){delete i.carried.chamber;let{x:e,y:t,h:n,r}=i.objects.water;i.objects.chamber={x:e,y:t,h:n+Pe.water[4]-5-Pe.chamber[4],r,mounted:!0,connected:!1}}function Vr(i,e=0){let{water:t,chamber:n}=i.objects;if(t?.fill==null||!n?.mounted)return;i.active==="water"&&Object.assign(n,{x:t.x,y:t.y,r:t.r,h:n.h+e});let r=n.h+Pe.chamber[4]-t.h;(r<bt-1e-9||r>Pe.water[4]+1e-9||["x","y","r"].some(s=>n[s]!==t[s]))&&(n.mounted=n.connected=!1)}function Fe(i){if(!i.objects.water||!i.objects.chamber)return null;let e=Ue(i),t=Qe(i,"water"),n=Qe(i,"chamber"),r=Tt(i,"water").invert(),s=n.clone().applyMatrix4(r);function o(u){return Math.max(Math.abs(u.x),Math.abs(u.z))<=Tn/2+1e-9}let a=i.g%360===0,c=Zt(0,t.y,0).applyMatrix4(r),l=e&&o(s)?t.y-n.y:null;return{vertical:a,ssd:e&&a&&o(c)&&c.y>=bt-1e-9?lt-t.y:null,offset:a?Math.hypot(n.x,n.z):null,depth:l,submerged:l!=null&&l>=-1e-9&&s.y>=bt-1e-9,center:n,surface:t}}function Hr(i){let{x:e,y:t,z:n}=i.laserMm;return Zt(e/10,n/10,-t/10)}function Pi(i){if(!i.objects.bb)return null;let e=Qe(i,"bb"),t=[e.x*10,-e.z*10,e.y*10],{x:n,y:r,z:s}=i.laserMm,o=[n,r,s],a=o.map((c,l)=>c-t[l]);return{ball:t,laser:o,residual:a,distance:Math.hypot(...a)}}function Gr(i,e="baseline"){delete i.carried.bb,i.objects={bb:{x:0,y:0,h:0,r:0}},i.active="bb",i.rot=0,Gn(i,"bb"),Object.assign(i,{laser:!0,beam:!1,light:!1,markers:!1,cut:!1}),i.laserMm={x:0,y:0,z:0},e==="laser"&&(i.laserMm={x:3,y:-4,z:0}),e==="couch"&&(i.x=-.3,i.y=.4)}var Ii=Array.from({length:10},(i,e)=>5+10*e);function Gc(i,e){return!ct(i)||e!==0&&!Ii.includes(e)?!1:(i.active="water",i.objects.water.y=e?-e:0,Vr(i),!0)}var Bo=[[0,50],[.5,175],[1,225],[1.5,245],[2,250],[3,244],[5,220],[10,170],[15,130],[20,100],[25,77],[30,59]],Xr=2;function sr(i){if(!Number.isFinite(i)||i<0||i>30)return null;for(let e=1;e<Bo.length;e++){let[t,n]=Bo[e];if(i<=t){let[r,s]=Bo[e-1];return s+(i-r)*(n-s)/(t-r)}}}function No(i,e){if(ct(i)){if($e(i))return{error:"Level the tank using the X and Y screw pairs before recording."};if(Ue(i)!==Ge)return{error:"Fill the tank to 30 cm for the synthetic profile."};if(!i.objects.chamber?.mounted)return{error:"Mount the chamber on the scanning rail."};if(!i.objects.chamber.connected)return{error:"Connect the chamber cable to the meter."}}return e?.vertical?e.submerged?null:{error:"Move the cavity center into the water."}:{error:"Use the tank and chamber at gantry 0\xB0."}}function Ut(i,e){let t=No(i,e);if(t)return t;if(e.offset>1e-7)return{error:"Center the cavity on the beam axis."};if(e.ssd==null||Math.abs(e.ssd-100)>1e-7)return{error:"Align the water surface to isocenter for 100 cm SSD."};if(i.objects.ruler)return{error:"Remove the ruler for this exercise."};if(i.x1!==-5||i.x2!==5||i.y1!==-5||i.y2!==5)return{error:"In Field, select the 10 \xD7 10 cm jaw preset."};if(i.leaves.some(([r,s])=>r!==-20||s!==20))return{error:"In Field, choose Retract all under Multileaf collimator."};let n=Math.max(0,Math.round(e.depth*10)/10);return{depth:n,reading:sr(n)}}function oa(i){let e=i.get(Xr);return[...i].sort(([t],[n])=>t-n).map(([t,n])=>({depth:t,reading:n,pdd:e==null?null:100*n/e}))}function Wc(i){return["depth_cm,synthetic_signal_au,synthetic_pdd_percent,ssd_cm,field_width_cm,field_height_cm",...i.map(({depth:e,reading:t,pdd:n})=>[e.toFixed(1),t.toFixed(2),n?.toFixed(2)??"",100,10,10].join(","))].join(`\r
`)+`\r
`}var Oo=.2,Wr=500;function Xc(i,e,t){if(!Number.isInteger(t)||t<1||t>Wr)return{error:"Select 1\u2013"+Wr+" whole monitor units."};let n=Ut(i,e);if(n.error)return n;let r=Oo*n.reading/sr(Xr);return{depth:n.depth,mu:t,charge:t*r}}function la(i){let e=i.find(n=>n.depth===Xr),t=e&&e.charge/e.mu;return i.map(({depth:n,mu:r,charge:s})=>{let o=s/r;return{depth:n,mu:r,charge:s,reading:o,pdd:t==null?null:100*(o/t)}})}function qc(i){return["exposure,depth_cm,mu,synthetic_charge_nc,synthetic_nc_per_mu,synthetic_pdd_percent,ssd_cm,field_width_cm,field_height_cm",...i.map(({depth:e,mu:t,charge:n,reading:r,pdd:s},o)=>[o+1,e.toFixed(1),t,n.toFixed(6),r.toFixed(6),s?.toFixed(2)??"",100,10,10].join(","))].join(`\r
`)+`\r
`}var qr=[5,10,15,20];function ko(i){return qr.find(e=>i.x1===-e/2&&i.y1===-e/2&&i.x2===e/2&&i.y2===e/2)}function Yc(i,e,t){if(!i.objects.chamber||!i.objects.water)return!1;if(e==="width"&&qr.includes(t))i.x1=i.y1=-t/2,i.x2=i.y2=t/2;else if(e==="position"&&!i.rot&&Number.isFinite(t)&&Math.abs(t)<=12){let n=t-i.objects.chamber.x;if(Math.abs(n)>30)return!1;i.x=Math.round(n*10)/10}else return!1;return!0}function ar(i,e=Fe(i)){let t=No(i,e);if(t)return t;if(i.rot||i.c%360)return{error:"Use zero couch and collimator angles."};if(i.objects.ruler)return{error:"Remove the ruler."};if(i.leaves.some(([a,c])=>a!==-20||c!==20))return{error:"Retract all leaves in Field."};if(Math.abs(e.center.z)>1e-7)return{error:"Align the chamber in Y."};if(e.ssd==null||Math.abs(e.ssd-100)>1e-7)return{error:"Align the tank for 100 cm SSD."};if(Math.abs(e.depth-5)>1e-7)return{error:"Select a cavity depth of 5 cm."};let n=ko(i);if(!n)return{error:"Select a square field for the survey."};let r=Math.round(e.center.x*10)/10;if(Math.abs(r)>12||Math.abs(r-e.center.x)>1e-7)return{error:"Set chamber X between \u221212 and +12 cm in 0.1 cm steps."};let s=n/2*(lt+5)/lt,o=et(.5+s-Math.abs(r),0,1);return{width:n,x:r,reading:sr(5)*(1+.006*(n-10))*o}}function zo(i){let e=i.find(t=>t.width===10&&t.x===0);return i.map(t=>({...t,factor:t.x===0&&e?t.reading/e.reading:null}))}function $c(i){return["square_cm,chamber_x_cm,depth_cm,ssd_cm,synthetic_signal_au,synthetic_output_factor",...zo(i).map(e=>[e.width,e.x.toFixed(1),5,100,e.reading.toFixed(3),e.factor?.toFixed(4)??""].join(","))].join(`\r
`)+`\r
`}function Vo(){return`<div class="fieldSurvey">
    <label class="line">Square at iso (cm)<select data-survey="width">
      <option value="" disabled>Custom</option>
      ${qr.map(i=>'<option value="'+i+'">'+i+" \xD7 "+i+"</option>").join("")}
    </select></label>
    <label class="line">Chamber X (cm)<input type="number" min="-12" max="12" step="0.1" data-survey="position" required></label>
    <p>Use 5 cm depth. Changing X moves the couch. Record each field at X = 0. Restore X = 0 and 10 \xD7 10 for depth scans.</p>
  </div>`}function jc(i,e){return`<section><details id="surveyPanel"><summary>Profiles &amp; output factors</summary>
    ${Vo()}<p role="status" id="surveyHint"></p>
    ${e(i("surveySave","Record point"),i("surveyReview","Review"))}
  </details></section>`}function ca(i,e,t,n){let r=i.querySelector("[data-survey=width]"),s=i.querySelector("[data-survey=position]"),o=Fe(e);r.value=ko(e)??"",s.value=o?o.center.x.toFixed(1):"",r.disabled=t||!o,s.disabled=t||!o||!!e.rot;let a=i.querySelector("[data-act=surveySave]");if(!a)return;let c=ar(e,o);i.querySelector("#surveyHint").textContent=c.error||"Synthetic signal \xB7 "+c.reading.toFixed(2)+" a.u.",a.disabled=t||!!c.error;let l=i.querySelector("[data-act=surveyReview]");l.disabled=!n,l.textContent="Review "+n}function Zc(i,e,t){let n=zo(i),r=c=>30+(c+12)*10,s=c=>122-c*.4,o=["#ffca73","#5ae8d0","#9ac3ff","#edacff"],a=qr.map((c,l)=>{let u=n.filter(h=>h.width===c).sort((h,d)=>h.x-d.x);return u.length?`<g fill="${o[l]}"><text x="${30+64*l}" y="14">${c} cm</text>
      <polyline fill="none" stroke="${o[l]}" points="${u.map(h=>r(h.x)+","+s(h.reading)).join(" ")}"/>
      ${u.map(h=>'<circle cx="'+r(h.x)+'" cy="'+s(h.reading)+'" r="2.5"/>').join("")}</g>`:""}).join("");return`<p>5 cm depth \xB7 100 cm SSD. Each line joins recorded signals in a.u. for one square field. Output factor uses only central readings divided by the 10 \xD7 10 cm center.</p>
    <svg class="plot" viewBox="0 0 302 161" role="img" aria-label="Synthetic signal by chamber X and field size">
      ${[0,125,250].map(c=>'<path stroke="#384963" d="M30 '+s(c)+'h240"/><text x="26" text-anchor="end" y="'+(s(c)+3)+'">'+c+"</text>").join("")}
      ${[-12,-6,0,6,12].map(c=>'<text text-anchor="middle" x="'+r(c)+'" y="137">'+c+"</text>").join("")}
      <text text-anchor="middle" x="150" y="156">Chamber X (cm)</text>${a}
    </svg>
    ${t(e("surveyExport","Download CSV"),e("surveyClear","Clear survey"))}
    <table id="samples"><thead><tr><th>Side (cm)</th><th>X (cm)</th><th>a.u.</th><th>Factor</th></tr></thead><tbody>
    ${n.map(c=>"<tr><td>"+c.width+"</td><td>"+c.x.toFixed(1)+"</td><td>"+c.reading.toFixed(2)+"</td><td>"+(c.factor?.toFixed(4)??"\u2014")+"</td></tr>").join("")}
    </tbody></table>`}var or=35,Yr={x:-3,y:2};function $r(i){let e=i.objects.water?.detector;return e?new v(e.x,or,-e.y).applyMatrix4(Tt(i,"water")):null}function Ho(i){let e=$r(i);if(!e||(e.applyMatrix4(Ot(i).invert()),e.y>=lt))return null;let t=lt/(lt-e.y),n=e.x*t,r=-e.z*t,s=Math.round(n*1e9)/1e9,o=Math.round(r*1e9)/1e9,a=At.findIndex(([u,h])=>o>=u&&o<h);if(a<0||i.y1>=i.y2||o<i.y1||o>i.y2)return{u:n,v:r,open:!1};let c=Math.max(i.x1,i.leaves[a][0]),l=Math.min(i.x2,i.leaves[a][1]);return{u:n,v:r,open:c<l&&s>=c&&s<=l}}function lr(i){let e=i.objects.water?.detector;if(!e)return{error:"Mount the detector on the left rim."};let t=Ho(i),n=i.refDrift,r=1+n/100,s=Ut(i,Fe(i)),o=s.error?null:s.reading*r,a={projection:t,raw:o,depth:s.depth};if(!e.connected)return{...a,error:"Connect the reference cable."};if(i.g%360!==0)return{...a,error:"Set the gantry to 0\xB0 for the reference exercise."};if(!t?.open)return{...a,error:"Move the violet point inside the open field."};let c=100*r;return s.error?{...a,reference:c,error:s.error}:{...a,x:e.x,y:e.y,drift:n,reference:c,corrected:o*100/c}}function Jc(i){return["pair,depth_cm,detector_x_cm,detector_y_cm,projected_u_cm,projected_v_cm,output_change_percent,synthetic_moving_au,synthetic_reference_au,synthetic_corrected_au",...i.map(({depth:e,x:t,y:n,projection:r,drift:s,raw:o,reference:a,corrected:c},l)=>[l+1,e,t,n,r.u.toFixed(5),r.v.toFixed(5),s,o.toFixed(5),a.toFixed(5),c.toFixed(5)].join(","))].join(`\r
`)+`\r
`}var Jt={water:{label:"Water tank",code:"02",y:43,z:-181},chamber:{label:"Farmer chamber",code:"03",y:43,z:-90},cable:{label:"Chamber cable",code:"04",y:43,z:1},detector:{label:"Reference detector",code:"05",y:-18,z:-181},bb:{label:"BB phantom",code:"01",y:-18,z:-90},ruler:{label:"Ruler",code:"06",y:-18,z:1},thermometer:{label:"Thermometer",code:"07",y:-64,z:-181},slabs:{label:"Solid water",code:"08",y:-64,z:-90},barometer:{label:"Barometer",code:"09",y:-64,z:1}},Go=["water","chamber","cable"],Di=["water","slabs","bb"];function An(i,e){return(e==="detector"?i.objects.water?.detector:e==="cable"?i.objects.chamber?.connected:i.objects[e])?"couch":i.carried[e]?"carried":"shelf"}function Wo(i,e){let t=i.objects.water;e!==Ue(i)&&delete t.temperature,t.fill=e}function ua(i,e){e&&delete i.carried.cable,i.objects.chamber.connected=e}function fa(i,e){let t=i.objects.water;e?(delete i.carried.detector,t.detector={...Yr,connected:!1}):delete t.detector,i.refDrift=0}function Xo(i,e){if(delete i.carried[e],i.active=e,i.objects[e])return;if(Di.includes(e)){ct(i)&&i.objects.chamber&&(delete i.objects.chamber.mounted,delete i.objects.chamber.connected);for(let n of Di)delete i.objects[n];i.z=-Pe[e][4];for(let n of Object.values(i.objects))n.h=Pe[e][4]}let t=Di.find(n=>i.objects[n]);i.objects[e]={x:0,y:0,h:t?Pe[t][4]:0,r:0}}function jr(i,e){if(e==="water"&&i.objects.chamber&&(delete i.objects.chamber.mounted,delete i.objects.chamber.connected),delete i.objects[e],Di.includes(e))for(let t of Object.values(i.objects))t.h=0;i.active===e&&(i.active=Object.keys(i.objects)[0]??null)}function Zr(i,e){let t=An(i,e);return t==="shelf"?"take":t==="carried"?"return":null}function Jr(i,e){let t=An(i,e),{water:n,chamber:r,ruler:s}=i.objects,o=ct(i);if(t==="shelf")return[];if(t==="carried")return Di.includes(e)?n||r||s?[]:["place"]:e==="chamber"?o?["mount"]:[]:e==="detector"?o?["attach"]:[]:e==="cable"?r?.mounted?["connect"]:[]:e==="thermometer"?o&&Ue(i)?["read"]:[]:e==="barometer"?o?["read"]:[]:e==="ruler"?["place"]:[];if(e==="cable")return["disconnect"];if(e==="detector")return n.detector.connected?["unplug"]:["plug","detach"];if(e==="chamber")return r.connected?[]:o&&!r.mounted?["mount","collect"]:["collect"];if(e==="water"){if(!o)return["prepare"];let a=[];return Ue(i)<Ge&&a.push("fill"),Ue(i)?a.push("drain"):!r&&!s&&!n.detector&&a.push("collect"),Ue(i)&&!$e(i)&&a.push("align"),a}return Di.includes(e)&&(r||s)?[]:["collect"]}function da(i,e,t){if(!Object.hasOwn(Jt,e))return!1;if(t==="take"||t==="return")return t!==Zr(i,e)?!1:(t==="take"?i.carried[e]=!0:delete i.carried[e],!0);if(!Jr(i,e).includes(t))return!1;let n=i.objects.water;switch(t){case"prepare":Object.assign(n,{fill:0,riseX:0,riseY:0}),i.refDrift=0,i.active="water";break;case"place":e==="water"?sa(i):(Xo(i,e),Di.includes(e)&&Gn(i,e));break;case"collect":jr(i,e),i.carried[e]=!0;break;case"mount":aa(i),i.active="water";break;case"connect":ua(i,!0);break;case"disconnect":ua(i,!1),i.carried.cable=!0;break;case"attach":fa(i,!0);break;case"detach":fa(i,!1),i.carried.detector=!0;break;case"plug":case"unplug":n.detector.connected=t==="plug";break;case"fill":case"drain":Wo(i,t==="fill"?Ge:0);break;case"align":Gn(i,"water");break;case"read":e==="thermometer"?n.temperature=21.4:n.pressure=99.8;break;default:return!1}return!0}function qo(i){return ct(i)?Ut(i,Fe(i)).error||"":"Prepare the empty tank at the couch."}function Kc(i){let e=Go.filter(r=>An(i,r)==="shelf");if(e.length)return["Storage","Collect "+e.map(r=>Jt[r].label.toLowerCase()).join(", ")+" from the rack.","shelf"];if(!i.objects.water&&(i.objects.ruler||i.objects.chamber))return["Setup","Collect loose items before placing the tank.","pendant"];let t=qo(i),n=i.objects.chamber;return t&&n?.mounted&&n.connected&&Ue(i)===Ge&&!$e(i)&&Fe(i).offset>1e-7?["Setup","Use Align to move the couch and center the chamber on the beam axis.","pendant"]:t?["Setup",t,"pendant"]:null}var $o={vault:"LINAC vault",maze:"Vault maze",hall:"Staff corridor",storage:"Equipment storage",control:"Control room"},Et=260,Ct=-330,Wn=405,ht=Et+405,cr=Et+645,Yo=Ct+65,je={door:new v(ht,10,Ct+212.5),shelf:new v(Et+983,-10,Ct-90),console:new v(Et+785,1,Ct+350)},Vp={maze:[535,212.5],door:[553,je.door.z],hall:[Et+484,Ct+122],shelf:[Et+892,je.shelf.z],console:[Et+895,Ct+210]};function ur(i,e){return i<Wn?"vault":i<ht?"maze":i<cr?"hall":e<Yo?"storage":"control"}function jo(i,e){return Math.abs(i-ht)<=39&&Math.abs(e-je.door.z)<=62}function Qc({x:i,z:e}){if(i>Wn&&i<ht)return!0;let t=i<=Wn,n=t?je.door.z:212.5,r=t?212.5:je.door.z,s=Math.abs(i-(t?Wn:ht))/(ht-Wn),o=r+s*(r-n);return Math.abs(e-o)<=85*(1+2*s)}function eu(i,e,t){return i<=Wn+30?Math.abs(e-212.5)<=62?"":"Maze wall":i<ht-39?e<-193||e>281?"Maze wall":"":i<=ht+39?jo(i,e)?t?"":"Vault door closed":"Wall":i>Et+1010||e<Ct-230||e>Ct+431||i>=cr-26&&i<=cr+26&&Math.abs(e-je.shelf.z)>52&&Math.abs(e-je.door.z)>52||i>cr&&Math.abs(e-Yo)<26?"Wall":i>=cr&&e<Yo&&(i>Et+927||e<Ct-168)?"Storage rack":i>=Et+686&&i<=Et+853&&e>Ct+216?"Control desk":""}function Qr(i,e,t){return i==="door"?i:!t&&(i==="pendant"||i==="maze")!==e<ht?"door":i}function Zo(i,e,t){let[n,r]=i==="door"&&t>=ht?[ht+117,je.door.z]:Vp[i],s=i==="hall"?new v(cr,18,Ct+41):i==="maze"?je.door:je[i];return{x:n,z:r,yaw:Math.atan2(s.x-n,r-s.z),pitch:Math.atan2(s.y-e,Math.hypot(s.x-n,s.z-r))}}function tu(i,e,t,n){return i==="shelf"?t?["Returned","BB back in storage. Review your measurements in the QA log.","shelf"]:["1 of 5","Collect the ball-bearing (BB) phantom from bay BB 01.","shelf"]:i==="carried"?e?["5 of 5","Return the BB phantom to its marked shelf.","shelf"]:["2 of 5","Carrying BB. Use the couch pendant to place it at isocenter.","pendant"]:e?["4 of 5","Collect the BB at the pendant or repeat the measurement.","pendant"]:n?["3 of 5","Record the laser offset at the control console.","console"]:["3 of 5","Turn on the room lasers at the pendant.","pendant"]}var Kr=i=>An(i,"bb");function nu(i,e){return e==="place"&&Kr(i)==="carried"&&(i.objects={}),e==="collect"&&Kr(i)==="couch"?(jr(i,"bb"),i.carried.bb=!0,!0):da(i,"bb",e)}function iu(i){if(!i.laser||!i.objects.bb)return null;let{residual:e,distance:t,ball:n}=Pi(i);return{title:"Room laser check",setup:"BB XYZ (mm) "+n.map(r=>r.toFixed(1)).join(" / "),metrics:{"\u0394X (mm)":e[0],"\u0394Y (mm)":e[1],"\u0394Z (mm)":e[2],"Distance (mm)":t}}}var Hp=Object.keys(Jt),ha={take:"Take",return:"Return",place:"Place",mount:"Mount",collect:"Collect",align:"Align",connect:"Connect",disconnect:"Disconnect",fill:"Fill",drain:"Drain",read:"Read",prepare:"Drain for assembly",attach:"Attach",detach:"Detach",plug:"Plug in",unplug:"Unplug"},Kt=i=>document.getElementById(i),Gp=(i,e)=>e.objects[i]?Tt(e,i):vn(e);function ru(i,e,t,n){let r=i==="rack",s=t<=740,o=s?0:366,a=s?n*.5:0,c=r?238:116,l=Math.max((r?296:100)/(t-o),(r?195:94)/(n-a)),u=r?Math.PI/2:.38,h=r?0:-.38,d=r?new v(Et+955,16,Ct-90):new v(0,e.objects.water?17:5,0).applyMatrix4(Gp(e.objects.water?"water":e.active,e)),f=new v(o*l/2,-a*l/2,c).applyEuler(new ii(h,-u,0,"YXZ")).add(d);return{x:f.x,y:f.y,z:f.z,yaw:u,pitch:h,fov:2*Math.atan(n*l/(2*c))*180/Math.PI,department:!0}}function Wp(i,e){let{water:t,chamber:n}=i.objects,r=An(i,e);return e==="thermometer"&&t?.temperature!=null?t.temperature.toFixed(1)+" \xB0C":e==="barometer"&&t?.pressure!=null?t.pressure.toFixed(1)+" kPa":r!=="couch"?r==="shelf"?"In storage":"On cart":e==="water"?Ue(i).toFixed(1)+" cm water":e==="chamber"&&n.mounted?"On rail":e==="detector"?t.detector.connected?"Connected":"On rim":e==="cable"?"Connected":"On couch"}function Jo(i){let e=i.objects.water;return[e?.temperature!=null&&e.temperature.toFixed(1)+" \xB0C",e?.pressure!=null&&e.pressure.toFixed(1)+" kPa"].filter(Boolean).join(" \xB7 ")}function su(i,e){let t=Kt("kitPanel"),n=Kt("kitList"),r=Kt("kitPins"),s=new Map,o="",a=(d,f)=>'<button data-item="'+d+'" data-move="'+f+'" aria-label="'+ha[f]+" "+Jt[d].label+'">'+ha[f]+"</button>";function c(d){let f=d.target.closest("[data-move]");f&&i(f.dataset.item,f.dataset.move)}n.onclick=r.onclick=c;for(let d of["X","Y"]){let f=Kt("screw"+d);f.min=-ai,f.max=ai,f.onchange=()=>{f.validity.valid&&Number.isFinite(f.valueAsNumber)?e("rise"+d,f.valueAsNumber):f.value=f.defaultValue}}let l=Kt("railSlot");for(let[d,f]of Ii.entries())l.add(new Option("Slot "+(d+1)+" \xB7 Y \u2212"+f+" cm",f));l.onchange=()=>e("index",Number(l.value)),Kt("kitTilt").onclick=()=>{e("riseX",2.4),e("riseY",-1.8)};function u(d,f,p,m){let g=document.createElement("button");g.dataset.item=d,g.dataset.move=f,g.textContent=p,g.tabIndex=-1,g.title=ha[f]+" "+Jt[d].label,r.append(g),s.set(g,m)}function h(d,f,p){let m=f==="rack";Kt("kitTitle").textContent=m?"02 \xB7 Equipment storage":"01 \xB7 Couch setup",Kt("kitHint").textContent=p,Kt("kitCount").textContent=Object.keys(d.carried).length+" on cart";let g=[];r.replaceChildren(),s.clear();for(let w of Hp){let{label:y,code:M,y:C,z:S}=Jt[w],R=An(d,w);if(!m&&R==="shelf")continue;let N=m?[Zr(d,w)].filter(Boolean):Jr(d,w);m&&N.length&&u(w,N[0],(R==="shelf"?"+ ":"\u21A9 ")+y,new v(Et+952,C+19,Ct+S)),!m&&w==="cable"&&N.length&&u(w,N[0],ha[N[0]]+" cable",new v(18,35,22).applyMatrix4(Tt(d,"water"))),g.push('<div class="kitRow '+R+'"><span class="bayCode">'+M+"</span><div>"+y+"<small>"+(m&&R==="shelf"?Go.includes(w)?"Water kit":"In storage":Wp(d,w))+'</small></div><div class="kitActions">'+N.map(B=>a(w,B)).join("")+"</div></div>")}let x=document.activeElement,b=g.join("")||"<p>Collect equipment in Storage.</p>";o!==b&&(o=b,n.innerHTML=b,x.dataset.item&&n.querySelector('[data-item="'+x.dataset.item+'"]')?.focus({preventScroll:!0}));let A=d.objects.water;if(Kt("kitLevel").hidden=m||!ct(d),!Kt("kitLevel").hidden){l.value=A.y===0||Ii.includes(-A.y)?String(-A.y):"free";for(let M of["X","Y"]){let C=Kt("screw"+M);C.defaultValue=A["rise"+M].toFixed(1),document.activeElement!==C&&(C.value=C.defaultValue)}let w=Fe(d),y=M=>M==null?"\u2014":M.toFixed(1)+" cm";Kt("kitDepth").textContent="SSD "+y(w?.ssd)+" \xB7 Depth "+y(w?.depth)}}return{panel:t,sync:h,show(d){t.hidden=r.hidden=!d,document.body.classList.toggle("usingKit",d)},draw(d){for(let[f,p]of s){let m=p.clone().project(d);f.hidden=Math.abs(m.z)>1||Math.abs(m.x)>1||Math.abs(m.y)>1,f.style.left=(1+m.x)*50+"%",f.style.top=(1-m.y)*50+"%"}}}}function au({pose:i,operating:e,open:t,hidden:n,error:r}){let s=i?.department&&ur(i.x,i.z)==="control"&&Math.hypot(i.x-je.console.x,i.z-je.console.z)<=185;return!e||!s?"Use the delivery console outside the vault.":n?"Return to the active console.":t?"Close the vault door before starting.":r||""}var pa=class{timer=null;message="";constructor(e,t,n){this.check=e,this.acquire=t,this.refresh=n}get on(){return this.timer!==null}start(){if(this.on||this.check())return;this.message="";let e=setTimeout(()=>{if(this.timer===e){if(this.check())return this.stop();this.timer=null,this.message=this.acquire()||"Setup changed. No reading saved.",this.refresh()}},2500);this.timer=e,this.refresh()}stop(){this.on&&(clearTimeout(this.timer),this.timer=null,this.message="Interrupted. No reading saved. Start again when ready.",this.refresh())}};function ma({ball:i,laser:e},t,n="qaGrid"){let r=Math.max(5,...i.map(Math.abs),...e.map(Math.abs)),s=Math.ceil(r/5),o=c=>10*c/s;function a(c,l,u,h){let d=o(e[0]),f=-o(e[u]);return`<g transform="translate(${h} 80)">
      <text y="-64">${c}</text>
      <rect x="-55" y="-55" width="110" height="110" fill="url(#${n})" stroke="#344658"/>
      <path d="M-55 0H55 M0 -55V55" stroke="#8399ae"/>
      <text x="68" y="4">+X</text><text x="14" y="-42">+${l}</text>
      <circle r="3" fill="#ffca73"/>
      <circle cx="${o(i[0])}" cy="${-o(i[u])}" r="6" fill="none" stroke="white"/>
      ${t?`<path transform="translate(${d} ${f})" d="M-10 0H10 M0 -10V10" stroke="#46ff9c"/>`:""}
    </g>`}return`<svg viewBox="0 0 304 158" class="qaPlot" aria-hidden="true" text-anchor="middle">
    <defs><pattern id="${n}" width="10" height="10" patternUnits="userSpaceOnUse">
      <path d="M10 0H0V10" fill="none" stroke="#293b4a" stroke-width="1"/>
    </pattern></defs>
    ${a("Front","Z",2,68)}
    ${a("Overhead","Y",1,222)}
    <text x="152" y="151">${s} mm per square</text>
  </svg>`}var Li=[-68,-12,126],ga=[-60,30],Xp=new v(0,1,0);function es(i){return new v(...Li).applyAxisAngle(Xp,i.rot*ie)}function ou(i,e){let t=es(e),n=Math.hypot(t.x-i.x,t.z-i.z),r=i.x*Math.cos(e.rot*ie)-i.z*Math.sin(e.rot*ie);return{point:t,distance:n,near:n<=110&&r<=Li[0]+10}}function lu(i){let{name:e,distance:t}=oi(i);return Number.isFinite(t)?{name:e,distance:t,x:i.x,y:i.y,z:i.z,rot:i.rot,gantry:i.g}:null}function cu(i){let e=null;for(let t of i)if(!(t.gantry%360||t.name!==Pe.slabs[0])&&(Math.abs(t.distance-100)<1e-7&&(e=t),e&&Math.abs(t.distance-105)<1e-7&&Math.abs(e.z-t.z-5)<1e-7))return 2;return e?1:0}function uu(i){return["reading,surface,gantry_deg,couch_yaw_deg,couch_x_cm,couch_y_cm,couch_z_cm,geometric_odi_cm",...i.map(({name:e,gantry:t,rot:n,x:r,y:s,z:o,distance:a},c)=>[c+1,e,t,n,r,s,o,a.toFixed(4)].join(","))].join(`\r
`)+`\r
`}var Mt=i=>i.toFixed(1),D=i=>document.getElementById(i);function qp(i,e){if(i===2)return"Compare both distances in Notes. Did SAD change?";let t=i?105:100;return Math.abs(e-t)<1e-7?i?"Record the new distance of 105.0 cm.":"Record 100.0 cm over solid water.":(e<t?"Lower":"Raise")+" the couch to reach "+Mt(t)+" cm."}function fu(i,e,t){let n=e(t("exportODI","Download CSV"),t("clearODI","Clear notes"));return`<p>The optical distance indicator (ODI) measures from the source to the first surface on the central axis. Record a reading from the pendant or Laboratory \u2192 Couch.</p>
    <p>With the gantry overhead and solid water on the couch, record 100.0 cm. Lower the couch 5 cm and record again. Which distance stayed fixed, SAD or ODI?</p>
    ${i.length?n:"<p>No readings yet.</p>"}
    <table id="odiNotes">
      <thead><tr><th>Surface</th><th>Gantry</th><th>Z (cm)</th><th>ODI (cm)</th></tr></thead>
      <tbody>${i.map(r=>`<tr><td>${r.name}</td><td>${Mt(r.gantry)}\xB0</td>
        <td>${Mt(r.z)}</td><td>${Mt(r.distance)}</td></tr>`).join("")}</tbody>
    </table>`}var Yp={pendant:"pendant",door:"door",shelf:"storage",console:"console",hall:"corridor",maze:"maze"},du={carried:"Carrying BB",shelf:"BB in storage",couch:"BB on couch"},Ko=i=>D(i+"Target");function $p(i,e,t,n){let r=Object.keys(e.carried).map(o=>Jt[o].label),s=[["pendant","vault","01 \xB7 Vault","Couch pendant"],["maze","maze","Maze","Turn toward exit"],["door","access","Access door",t?"Open":"Closed"],["hall","hall","Staff corridor","Directory"],["shelf","storage","02 \xB7 Storage","Equipment rack"],["console","control","03 \xB7 Control","Delivery console"]];return`<p>${$o[i]} \xB7 ${du[Kr(e)]} \xB7 Beam off</p>
    ${r.length?"<p>On cart \xB7 "+r.join(" \xB7 ")+"</p>":""}
    <div class="floorPlan">${s.map(([o,a,c,l])=>`<button data-stop="${o}" aria-current="${i===a?"location":"false"}"><strong>${c}</strong><small>${l}</small></button>`).join("")}</div>
    <p>Select a station for assisted travel or walk there. At a closed door, click the marker or press ${n.toUpperCase()} to open it. Continue on foot or select the destination again.</p>
    <p>This fictional staff area illustrates access and sightlines. The door interlock is illustrative. No shielding calculation or clinical delivery is simulated.</p>`}function hu({walk:i,state:e,pause:t,refresh:n,edit:r,notes:s,modal:o,transfer:a,equipment:c,record:l,log:u,review:h,water:d}){let f=D("pendant"),p=D("scene"),m=D("consolePanel"),g=D("activity"),x=D("door"),b=D("doorStatus"),A=["pendant","door","shelf","console"],w={vault:"pendant",maze:"door",hall:"door",storage:"shelf",control:"console"},y=D("pendantZ"),M=f.querySelectorAll("[data-jog]"),C=f.querySelectorAll("[data-guide]"),[S,R]=ga;y.min=S,y.max=R;let N=!1,B="",G="",U="",W="pendant",oe=null,Ie=null,pt=!1,k=p.getAttribute("aria-label"),X=()=>ur(i.pose.x,i.pose.z),K=()=>Kr(e()),$=()=>g.value==="assembly",Ae=()=>g.value==="water"||$(),Xe=()=>U==="rack"||U==="bench",qe=su(I,(T,L)=>{U==="bench"&&!B&&r(T,L)});function I(T,L){function q(){B||!N||!Xe()||!$()||(U==="rack"?Zr(e(),T)!==L:!Jr(e(),T).includes(L))||(T==="bb"&&["take","place"].includes(L)&&(oe=Ie=null),j.message="",T==="water"&&["place","prepare"].includes(L)&&(F=""),c(T,L))}let ee=["slabs","bb"].find(ne=>e().objects[ne]);if(L!=="place"||!ee||T==="ruler")return q();o("Replace the couch setup?","<p>Return "+Jt[ee].label+" to storage and place "+Jt[T].label+' on the couch. Keep your readings.</p><div class="row"><button id="replaceBase">Replace</button><button id="keepBase">Cancel</button></div>'),D("keepBase").onclick=()=>D("dialog").close(),D("replaceBase").onclick=()=>{D("dialog").close(),q()}}let F="";function Ee(T){return $()&&!ct(T)?qo(T):F==="survey"?ar(T).error:F==="pair"?lr(T).error:Ut(T,Fe(T)).error}let pe=()=>au({pose:i.pose,operating:N&&U==="console"&&Ae()&&!B,open:x.checked,hidden:document.hidden||D("dialog").open,error:Ee(e())}),j=new pa(pe,()=>d.acquire(F),n),J=()=>j.stop();window.addEventListener("blur",J),window.addEventListener("pagehide",J),document.addEventListener("visibilitychange",()=>{document.hidden&&J()}),x.addEventListener("change",J,!0),D("tools").addEventListener("click",J),D("startBeam").onclick=()=>j.start(),D("stopBeam").onclick=J,D("waterLog").onclick=()=>d.review(F),D("consoleSurvey").innerHTML=Vo(),D("consoleSurvey").onchange=T=>{let L=T.target;if(U!=="console"||j.on||F!=="survey"||!L.validity.valid)return n();j.message="",r(L.dataset.survey,+L.value)},D("consoleMU").max=d.maxMU,D("consoleMode").onchange=T=>{if(j.on||U!=="console"||B)return n();j.message="",F=["pair","survey"].includes(T.target.value)?T.target.value:"",F?n():d.setMeter(T.target.value==="charge")};for(let[T,L]of[["consoleDepth","depth"],["consoleMU","mu"],["consoleDrift","refDrift"]])D(T).onchange=q=>{let ee=q.target;if(U!=="console"||j.on||!ee.validity.valid||!Number.isFinite(ee.valueAsNumber))return n();j.message="",r(L,ee.valueAsNumber)};D("waterPreset").onclick=()=>{U!=="pendant"||B||(o("Set up water scan?",'<p>Replace the couch setup with the tank and chamber, set gantry to 0\xB0, align the surface and set the chamber to 5 cm. Keep field settings and saved readings.</p><div class="row"><button id="placeTank">Set up tank</button><button id="cancelTank">Cancel</button></div>'),D("cancelTank").onclick=()=>D("dialog").close(),D("placeTank").onclick=()=>{D("dialog").close(),j.message=F="",d.setup()})};function Y(){G="";for(let T of A)Ko(T).hidden=!0}function le(T){if(J(),U=T,i.hold(T),qe.show(Xe()),f.hidden=T!=="pendant",m.hidden=T!=="console",document.body.classList.toggle("operating",!!T),Y(),T){let L=Xe()?qe.panel:T==="pendant"?f:m;L.scrollTop=0,L.querySelector("button").focus({preventScroll:!0})}else p.focus({preventScroll:!0});n()}function be(T){N!==T&&(T&&t(),U&&le(""),N=T,Y(),D("departmentHud").hidden=!T,document.body.classList.toggle("department",T),D("labMode").setAttribute("aria-pressed",!T),D("departmentMode").setAttribute("aria-pressed",T),p.setAttribute("aria-label",T?"Department. Walk or select a station on the map. Press "+i.interact.toUpperCase()+" to interact.":k),i.department(T),n())}function re(){i.inDoorway||x.click()}function H(T){if(!(!N||U||!T||B&&T!=="door")){if(T!==G)return i.approach(T);if(T==="door")return re();if($()&&T==="shelf")return le("rack");if($()&&T==="pendant")return le("bench");if(T==="shelf"){if(K()==="couch")return;g.value="bb";let L=K()==="carried"?"return":"take";pt=L==="return"&&!!oe,L==="take"&&(oe=Ie=null),a(L);return}T==="console"&&!Ae()&&(g.value=Fe(e())?"water":"bb"),le(T)}}D("labMode").onclick=()=>be(!1),D("departmentMode").onclick=()=>be(!0),D("approach").onclick=()=>{G==="door"&&Qr(W,i.pose.x,x.checked)==="door"?re():i.approach(W)},D("leaveKit").onclick=D("putDown").onclick=D("leaveConsole").onclick=()=>le(""),D("consoleDoor").onclick=re,D("tripLog").onclick=()=>h(),g.onchange=()=>{U?le(""):n(),p.focus({preventScroll:!0})},D("map").onclick=()=>{o("Department map",$p(X(),e(),x.checked,i.interact));for(let T of document.querySelectorAll("[data-stop]"))T.onclick=()=>{D("dialog").close(),i.approach(T.dataset.stop)}};for(let T of A)Ko(T).onclick=()=>H(T);D("bbTransfer").onclick=()=>{U!=="pendant"||B||(g.value="bb",K()==="couch"?a("collect"):K()==="carried"&&(o("Place BB at isocenter?",'<p>Replace the current couch setup and center the BB. Keep the laser offsets and all saved readings.</p><div class="row"><button id="placeBB">Place BB</button><button id="cancelBB">Cancel</button></div>'),D("cancelBB").onclick=()=>D("dialog").close(),D("placeBB").onclick=()=>{D("dialog").close(),oe=Ie=null,a("place")}))},D("consoleRecord").onclick=()=>{if(U!=="console"||B)return;let T=l();T&&(oe=T,Ie=e().objects.bb,n())},document.addEventListener("keydown",T=>{!N||T.repeat||T.ctrlKey||T.metaKey||T.altKey||D("dialog").open||(T.key==="Escape"&&U&&(T.preventDefault(),le("")),T.key.toLowerCase()===i.interact&&!T.target.matches?.("input,select,textarea")&&H(G))});for(let T of M)T.onclick=()=>{r("z",et(e().z+Number(T.dataset.jog),S,R))};for(let T of C)T.onclick=()=>{let L=T.dataset.guide;r(L,!e()[L])};y.onchange=()=>{Number.isFinite(y.valueAsNumber)&&r("z",et(y.valueAsNumber,S,R)),y.value=Mt(e().z)};function me(T){let L=Fe(T),q=j.on;D("consoleMode").value=F||(d.meter?"charge":"signal"),D("consoleMUrow").hidden=!!F||!d.meter,D("driftRow").hidden=F!=="pair",D("consoleDrift").value=Mt(T.refDrift??0),D("consoleDrift").disabled=q||!T.objects.water?.detector,D("consoleSurvey").hidden=F!=="survey",F==="survey"&&ca(D("consoleSurvey"),T,q),D("consoleMU").value=d.mu,D("consoleDepth").value=L?.depth==null?"":Mt(L.depth),D("consoleDepth").disabled=q||!L,D("consoleMode").disabled=D("consoleMU").disabled=q;let ee=pe();D("startBeam").disabled=!!ee,D("startBeam").hidden=q,D("stopBeam").hidden=!q,D("conditions").textContent=Jo(T)?"Simulated \xB7 "+Jo(T):"",D("tankMonitor").textContent=L?"Water SSD "+(L.ssd==null?"\u2014":Mt(L.ssd)+" cm")+" \xB7 Gantry "+Mt(T.g)+"\xB0":"No water setup",D("exposureStatus").textContent=q?"Simulated beam on":ee||"Beam off \xB7 Door closed",D("exposureResult").textContent=j.message}function se(T){if(D("delivery").hidden=!Ae(),D("laserStation").hidden=Ae(),D("stationTitle").textContent=Ae()?"Delivery \xB7 Water phantom":"Room laser check",D("consoleDoor").textContent=x.checked?"Close door":"Open door",Ae())return me(T);let L=Pi(T),q=L&&T.laser&&!B;D("consoleViews").innerHTML=L?ma(L,T.laser,"consoleGrid"):"",D("consoleDistance").textContent=q?Mt(L.distance)+" mm":"\u2014",D("consoleVector").textContent=L?T.laser?"Laser \u2212 BB (X, Y, Z) \xB7 "+L.residual.map(Mt).join(" / ")+" mm":"Room lasers are off. Turn them on at the pendant.":"Place the BB on the couch first.",D("consoleRecord").disabled=!q,D("consoleSaved").textContent=oe?"Saved to QA log \xB7 "+Mt(oe.metrics["Distance (mm)"])+" mm":"Esc to leave console"}function De(T,L,q){if(B=q,j.on&&pe())return J();document.body.classList.toggle("beamOn",j.on),D("beamStatus").textContent=j.on?"Simulated beam on":"Beam off",g.disabled=j.on;let ee=Number.isFinite(T)&&!B;for(let ce of document.querySelectorAll("[data-act=saveODI]"))ce.disabled=!ee;for(let ce of document.querySelectorAll(".noteCount"))ce.textContent=s.length;if(!N)return;let ne=e(),we=K();oe&&(!u.includes(oe)||ne.objects.bb&&ne.objects.bb!==Ie)&&(oe=Ie=null),(we!=="shelf"||!oe)&&(pt=!1);let ze=cu(s),Ce=ne.g%360===0&&L===Pe.slabs[0],ve=g.value==="bb",nt=Ae()&&Fe(ne)?j.on?["Beam on","Simulated exposure in progress. Stop to interrupt.","console"]:["Delivery",U==="console"?x.checked?"Close the door before starting a simulated exposure.":Ee(ne)||"Start the simulated beam to log a reading. Stop cancels it.":"Leave the vault and use the delivery console in Control.","console"]:["Setup","Use the pendant to set up the water phantom and chamber.","pendant"],Ye=F&&(U==="console"||!Ee(ne)),rt=$()&&!Ye&&Kc(ne),[Pt,Xt,dt]=rt||(Ae()?nt:ve?tu(we,oe,pt,ne.laser):[Ce?["1 of 2","2 of 2","Recorded"][ze]:"Explore",Ce?qp(ze,T):"Explore this setup or select solid water with the gantry overhead in Laboratory.","pendant"]);W=dt,D("taskStage").textContent=B?"Inspection":Pt,D("taskHint").textContent=B||Xt,D("bbStatus").textContent=$()?Object.keys(ne.carried).length+" on cart":du[we],D("waterLog").hidden=!Ae()||!!B;let It=d.count(F);if(D("waterLog").disabled=!It||j.on,D("waterLog").textContent="Review "+It,D("waterPreset").hidden=g.value!=="water",D("tripLog").hidden=!ve||!!B,D("tripLog").textContent="QA log "+u.length,D("vaultTask").querySelector("[data-act=odiBook]").hidden=ve||Ae(),D("approach").hidden=!!B,Xe())return qe.sync(ne,U,B||(dt==="pendant"&&U==="rack"?"Kit ready. Leave the rack and go to the couch.":dt==="console"?"Ready. Leave the vault and use the control console.":Xt));if(U==="console")return se(ne);if(U!=="pendant")return;D("bbTransfer").hidden=we==="shelf"||Ae(),D("bbTransfer").textContent=we==="carried"?"Place BB on couch":"Collect BB from couch",D("pendantODI").textContent=ee?Mt(T)+" cm":"\u2014",D("hitSurface").textContent=(L||"No surface on axis")+" \xB7 SAD "+Mt(lt)+" cm",document.activeElement!==y&&(y.value=Mt(ne.z));for(let ce of M)ce.disabled=+ce.dataset.jog<0?ne.z<=S:ne.z>=R;for(let ce of C)ce.setAttribute("aria-checked",ne[ce.dataset.guide]);let yt=s.at(-1);D("recordStatus").textContent=yt?"Last saved \xB7 "+Mt(yt.distance)+" cm":"Esc to put down"}function Z(T){if(!N)return;let L=i.pose,q=X(),ee=e(),ne=(ve,ye)=>{ve.textContent!==ye&&(ve.textContent=ye)};if(ne(D("vaultTask").querySelector(".zone"),$o[q]),ne(b,i.inDoorway?"Clear doorway":x.checked?"Door open":"Door closed"),Xe())return qe.draw(T);if(U)return;G="";let we=p.clientWidth,ze=p.clientHeight;for(let ve of A){let ye=Ko(ve);if(w[q]!==ve||B&&ve!=="door"||ve==="door"&&i.inDoorway){ye.hidden=!0;continue}let nt=ve==="pendant"?ou(L,ee):null,Ye=nt?.point??je[ve].clone(),rt=Math.hypot(Ye.x-L.x,Ye.z-L.z),Pt=nt?nt.near:rt<=(ve==="console"?185:135);if(Ye.project(T),ye.hidden=Math.abs(Ye.x)>=1||Math.abs(Ye.y)>=1||Math.abs(Ye.z)>=1,ye.hidden)continue;Pt&&(G=ve),ye.style.left=et((1+Ye.x)*we/2,98,we-98)+"px",ye.style.top=et((1-Ye.y)*ze/2,60,ze-12)+"px",ye.classList.toggle("near",Pt);let Xt={pendant:$()?"Set up equipment":"Use pendant",door:x.checked?"Close door":"Open door",shelf:$()?"Open rack":{carried:"Return BB",couch:"BB on couch",shelf:"Take BB"}[K()],console:"Use console"}[ve];ye.disabled=!$()&&ve==="shelf"&&K()==="couch";let dt={pendant:"Couch pendant",door:"Vault door",shelf:"Equipment rack",console:"Console"}[ve];ne(ye.lastElementChild,Pt?Xt:dt+" \xB7 "+Mt(rt/100)+" m")}let Ce=Qr(W,L.x,x.checked);ne(D("approach"),Ce==="door"&&G==="door"?"Open door":"Go to "+($()&&Ce==="pendant"?"couch":Yp[Ce]))}function te(){be(!1),Ie=oe=null,pt=!1,F="",g.value="odi",j.message=""}return{draw:Z,sync:De,reset:te,interrupt:J,get beamOn(){return j.on},get active(){return N}}}function pu(i,e,t,n){return`<section><details id="detectorPanel" ${i.objects.water.detector?"open":""}>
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
  </details></section>`}function mu(i,e,t){let n=document.getElementById("detectorPanel"),r=m=>document.getElementById(m),s=i.objects.water.detector,{error:o,projection:a,depth:c,raw:l,reference:u,corrected:h}=lr(i),d=(m,g,x)=>{let b=n.querySelector('[data-act="'+m+'"]');b.disabled=g,x&&(b.textContent=x)};d("attachRef",e,s?"Remove":"Mount detector"),d("plugRef",e||!s,s?.connected?"Disconnect":"Connect cable"),d("homeRef",e),d("savePair",e||!!o),d("reviewPairs",!t,"Pairs ("+t+")"),r("refControls").hidden=!s,r("refState").textContent=s?s.connected?a?.open?"In field":"Outside field":"Unplugged":"Optional";let f=o||"Move the chamber in depth. The violet detector stays fixed above the water.";if(r("refHint").textContent!==f&&(r("refHint").textContent=f),!s)return;r("refProjection").textContent=a?a.u.toFixed(2)+" / "+a.v.toFixed(2)+" cm":"\u2014";let p=m=>m==null?"\u2014":m.toFixed(2)+" a.u.";r("refDepth").textContent=c==null?"Moving chamber":"Moving at "+c.toFixed(1)+" cm",r("refMoving").textContent=p(l),r("refFixed").textContent=p(u),r("refCorrected").textContent=p(h)}function gu(i,e,t){return`<p>Each pair is a snapshot in arbitrary units. Corrected signal = moving signal \xD7 100 \xF7 fixed reference. The CSV includes detector positions in the tank and beam\u2019s-eye view.</p>
    ${t(e("exportPairs","Download CSV"),e("clearPairs","Clear pairs"))}
    <table id="samples" class="paired">
      <thead><tr><th>Depth (cm)</th><th>Change</th><th>Moving</th><th>Fixed</th><th>Corrected</th></tr></thead>
      <tbody>${i.map(n=>`<tr><td>${n.depth.toFixed(1)}</td><td>${n.drift.toFixed(1)}%</td>
        <td>${n.raw.toFixed(2)}</td><td>${n.reference.toFixed(2)}</td><td>${n.corrected.toFixed(2)}</td></tr>`).join("")}</tbody>
    </table>`}function jp(i,e,t){return[i.g,i.c,i.rot,i.x,i.y,i.z,e*60,t*60]}function Zp(i,e,t){if(!i)return null;let n=e.map((o,a)=>Math.abs(o-i[a])),r=Math.max(...n);if(r<1e-6)return null;let s=n.indexOf(r);return{name:s<2?"Head drive":s<6?"Couch drive":"Imager drive",speed:Math.min(1,r/Math.max(1,t)*7)}}function Jp(i,e){if((i.z+140)*(e.z+140)>=0)return!1;let t=(-140-i.z)/(e.z-i.z);return Math.abs(i.x+(e.x-i.x)*t)<85&&i.y+(e.y-i.y)*t<90}function xu(i,e){let{x:t,y:n,z:r}=e;if(!i.positionX)return i.setPosition(t/100,n/100,r/100);i.positionX.value=t/100,i.positionY.value=n/100,i.positionZ.value=r/100}function Kp(i,e,t){if(!i.forwardX||!i.upX)return i.setOrientation(e.x,e.y,e.z,t.x,t.y,t.z);for(let n of["X","Y","Z"]){let r=n.toLowerCase();i["forward"+n].value=e[r],i["up"+n].value=t[r]}}var vu={vault:{delay:.045,mix:.16,air:420},maze:{delay:.028,mix:.21,air:290},hall:{delay:.035,mix:.12,air:360},storage:{delay:.017,mix:.07,air:240},control:{delay:.021,mix:.06,air:540}};function Qp(i,e,t){return!t&&e.x!==ht&&i.x<ht!=e.x<ht}function yu(){let i=k=>document.getElementById(k),e=i("sound"),t=i("soundStatus"),n,r,s,o,a,c,l=!1,u=!1,h="vault",d=i("airLevel"),f,p,m,g,x;function b(){let k=vu[h],X=n.currentTime;f.delayTime.setTargetAtTime(k.delay,X,.025),p.gain.setTargetAtTime(k.mix,X,.04),g?.frequency.setTargetAtTime(k.air,X,.1)}function A(){clearTimeout(c),+d.value||(c=setTimeout(()=>n.suspend().catch(()=>{}),1500))}function w(){if(!e.checked||!n||document.hidden)return;let k=+d.value/100;if(k&&!m){let X=n.createBuffer(1,32e3,16e3),K=X.getChannelData(0);for(let $=0;$<K.length;$++)K[$]=Math.random()*2-1;m=n.createBufferSource(),m.buffer=X,m.loop=!0,g=n.createBiquadFilter(),g.frequency.value=vu[h].air,x=n.createGain(),x.gain.value=0,m.connect(g),g.connect(x),x.connect(r),m.start()}x?.gain.setTargetAtTime(k*.14,n.currentTime,.06),k&&n.resume().catch(U),A()}d.oninput=w;let y=new Map,M=new v,C=new v,S=new v,R=i("audioCue");function N(k){t.textContent=l?k:k+" \xB7 basic audio",R.textContent=k,R.hidden=!1,clearTimeout(a),a=setTimeout(()=>{R.hidden=!0},800)}function B(k,X,K,$){let Ae=n.createOscillator(),Xe=n.createBiquadFilter(),qe=n.createGain(),I;l&&k!=="Speaker test"&&(I=n.createPanner(),I.panningModel="equalpower",I.refDistance=3,I.rolloffFactor=.4,I.connect(r)),qe.gain.value=0,Xe.frequency.value=850,Ae.type=X,Ae.frequency.value=K,Ae.connect(Xe),Xe.connect(qe),qe.connect(I??r),Ae.start(),y.set(k,{osc:Ae,filter:Xe,gain:qe,pan:I,frequency:K,group:$})}function G(){if(clearTimeout(c),clearTimeout(a),s=null,n){for(let{gain:k}of y.values())k.gain.cancelScheduledValues(0),k.gain.value=0;x&&(x.gain.cancelScheduledValues(0),x.gain.value=0),n.suspend().catch(()=>{})}R.hidden=!0,t.textContent=e.checked?"Suspended":"Muted"}function U(k){e.checked=!1,G(),console.warn("MPVL sound initialization failed",k),n?.close().catch(()=>{}),n=m=g=x=null,y.clear(),t.textContent=k.name==="NotAllowedError"?"Playback blocked. Allow audio in your browser and try again.":"Audio unavailable \xB7 "+k.message}function W(k,X,K=0){if(!e.checked||!n||document.hidden)return;clearTimeout(c);let $=n;$.state!=="running"?(t.textContent="Starting audio\u2026",$.resume().then(()=>{n===$&&$.state==="running"&&oe(k,X,K)}).catch(U)):oe(k,X,K)}function oe(k,X,K){if(!e.checked||document.hidden)return;let{osc:$,filter:Ae,gain:Xe,pan:qe,frequency:I,group:F}=y.get(k),Ee=k==="Speaker test",pe=Ee||k==="Check",j=+i(F).value/100,J=n.currentTime,Y=!Ee&&(Jp(M,X)||u&&Qp(M,X,i("door").checked)),le=Y?180:F==="instrumentLevel"?2500:650;if(Ae.frequency.setTargetAtTime(le,J,.02),qe&&xu(qe,X),$.frequency.setTargetAtTime(I*(1+.6*K),J,.03),Xe.gain.cancelScheduledValues(J),Xe.gain.setTargetAtTime(j*(Y?.12:pe?.6:.34),J,.009),Xe.gain.setTargetAtTime(0,J+(pe?.75:.1),.035),A(),!j)return N("Raise the "+(F==="instrumentLevel"?"Instruments":"Equipment")+" slider");if(Ee)return N("Speaker test \xB7 direct output");N(k+" \xB7 "+(M.distanceTo(X)/100).toFixed(1)+" m"+(Y?" \xB7 muffled":""))}e.onchange=()=>{if(!e.checked)return G();try{if(!n){let k=window.AudioContext||window.webkitAudioContext;if(!k)throw new Error("Web Audio is disabled or unsupported.");n=new k;let X=n.listener;l=!!(n.createPanner&&X&&(X.positionX||X.setPosition)&&(X.forwardX&&X.upX||X.setOrientation)),r=n.createGain(),r.gain.value=.45,r.connect(n.destination),f=n.createDelay(.1),p=n.createGain(),p.gain.value=0,r.connect(f),f.connect(p),p.connect(n.destination),B("Head drive","triangle",87,"motorLevel"),B("Couch drive","triangle",66,"motorLevel"),B("Imager drive","triangle",112,"motorLevel"),B("Door","triangle",55,"motorLevel"),B("Connector","triangle",345,"instrumentLevel"),B("Pump","triangle",96,"motorLevel"),B("Placement","sine",175,"motorLevel"),B("Simulated beam on","triangle",535,"instrumentLevel"),B("Reading","sine",720,"instrumentLevel"),B("Speaker test","sine",490,"instrumentLevel"),B("Check","sine",490,"instrumentLevel")}b(),w(),Ie(),W("Speaker test",new v)}catch(k){U(k)}},i("speakerTest").onclick=()=>{e.checked?W("Speaker test",new v):t.textContent="Enable sound to test"},i("testSound").onclick=()=>{e.checked?W("Check",new v):t.textContent="Enable sound to test"},document.addEventListener("visibilitychange",()=>{document.hidden?G():e.checked&&(t.textContent="Ready",w())});function Ie(){l&&(xu(n.listener,M),Kp(n.listener,C,S))}function pt(k,X,K,$,Ae,Xe){M.copy(k.position),k.getWorldDirection(C),S.set(0,1,0).applyQuaternion(k.quaternion),u=Xe;let qe=u?ur(M.x,M.z):"vault";if(qe!==h&&(h=qe,n&&b()),!e.checked||!n||document.hidden)return;Ie();let I=jp(X,K,$),F=Zp(s,I,Ae-o);if(s=I,o=Ae,!F)return;let Ee=F.name==="Head drive"?Ci(X):F.name==="Couch drive"?new v(0,-10,100).applyMatrix4(vn(X)):new v(0,0,-65);W(F.name,Ee,F.speed)}return{frame:pt,forget(){s=null},odi:k=>W("Reading",es(k)),reading:k=>W("Reading",Qe(k,"chamber")),door:()=>W("Door",je.door),equipment(k,X){if(X==="take"||X==="return")return W("Placement",je.shelf);let K=k.objects.water?Qe(k,"water"):new v;if(["connect","disconnect","plug","unplug"].includes(X))return W("Connector",K,X==="connect"||X==="plug"?1:0);if(X==="fill"||X==="drain")return W("Pump",K,X==="fill"?1:0);W(X==="read"?"Reading":"Placement",K)},transfer:k=>W("Placement",["take","return"].includes(k)?je.shelf:new v),beamStart:()=>W("Simulated beam on",je.console),consoleReading:()=>W("Reading",je.console),placement:k=>W("Placement",Qe(k,k.active))}}function em(i,e,t,n){let r=new Br;r.setFromCamera(e,i);let{ray:s}=r;if(Math.abs(s.direction.y)<.035)return null;let o=new mn(new v(0,1,0),-Qe(t,n).y),a=s.intersectPlane(o,new v);if(!a)return null;let c=a.applyMatrix4(vn(t).invert());return{x:c.x,y:-c.z}}function Qo(i,e,t,n=.1){i.x=et(Math.round(e/n)*n,-25,25),i.y=et(Math.round(t/n)*n,-100,50),i.x=Number(i.x.toFixed(1)),i.y=Number(i.y.toFixed(1))}function _u(i,e){let t=document.getElementById("grip"),n=document.getElementById("scene"),r,s,o=null,a=[],c=[];function l(){o=s=null,a.length=c.length=0,t.hidden=!0}function u(){for(let[b,A]of[["undo",a],["redo",c]]){let w=document.querySelector('[data-place="'+b+'"]');w&&(w.disabled=!A.length)}}function h(b){["x","y","r"].every(A=>o[A]===b[A])||(a.push(b),a.length>50&&a.shift(),c.length=0)}let d=()=>({x:o.x,y:o.y,r:o.r});function f(b){let A=i();if(b==="toggle")o?l():o=A.objects[A.active];else if(o){let w=d();if(b==="undo"||b==="redo"){let[y,M]=b==="undo"?[a,c]:[c,a];y.length&&(M.push(w),Object.assign(o,y.pop()))}else b==="snap"&&Qo(o,0,0),b==="turn"&&(o.r=(o.r+270)%360-180),h(w)}e()}function p(b){if(r=b,!o)return;let A=i(),w=Qe(A,A.active).project(b);t.hidden=Math.abs(w.z)>1||Math.abs(w.x)>.98||Math.abs(w.y)>.98,t.style.left=(w.x+1)*50+"%",t.style.top=(1-w.y)*50+"%",t.textContent=Pe[A.active][0]+" \xB7 "+o.x.toFixed(1)+" / "+o.y.toFixed(1)}function m(b){let A=n.getBoundingClientRect();return em(r,{x:2*(b.clientX-A.left)/A.width-1,y:1-2*(b.clientY-A.top)/A.height},i(),i().active)}t.onpointerdown=b=>{if(!o||s)return;let A=m(b);if(!A){t.textContent="Tilt view or use arrows";return}t.setPointerCapture(b.pointerId),s={start:A,before:d(),id:b.pointerId}},t.onpointermove=b=>{if(!s||s.id!==b.pointerId)return;let A=m(b);A&&(Qo(o,s.before.x+A.x-s.start.x,s.before.y+A.y-s.start.y,b.shiftKey?1:.1),e(!0))},t.onlostpointercapture=()=>{s&&(h(s.before),s=null,e())},t.onkeydown=b=>{if(!o||!b.key.startsWith("Arrow"))return;b.preventDefault(),b.stopPropagation();let A=d(),w=b.shiftKey?1:.1;Qo(o,o.x+w*((b.key==="ArrowRight")-(b.key==="ArrowLeft")),o.y+w*((b.key==="ArrowUp")-(b.key==="ArrowDown"))),h(A),e()};function g(){return`<div id="positionTool">
      <button class="action" data-place="toggle">Position in vault</button>
      <div id="moves" hidden>
        <p>Drag the mint handle on the horizontal plane or focus it and use arrow keys. Shift steps by 1 cm. Readout is local X / Y in cm.</p>
        <div class="row"><button data-place="snap">Center</button><button data-place="turn">Turn 90\xB0</button></div>
        <div class="row"><button data-place="undo">Undo</button><button data-place="redo">Redo</button></div>
      </div>
    </div>`}function x(b){let A=document.querySelector('[data-place="toggle"]');A&&(b&&l(),A.disabled=b,A.textContent=o?"Finish positioning":"Position in vault",document.getElementById("moves").hidden=!o,u())}return{panel:g,draw:p,reset:l,sync:x,act:f}}function bu(i){let e=i.toLowerCase();if(!/^[a-z0-9]{6}$/.test(e)||new Set(e).size!==6)return null;let[t,n,r,s,o,a]=e;return{move:[t,n,r,s],crouch:o,interact:a,label:(r+t+s+n).toUpperCase()}}function Mu(i){let e=o=>document.getElementById(o),t=e("layout"),n=[...e("customKeys").querySelectorAll("input")],r=bu("adwsce");function s(){i();let o=t.value==="custom";e("customKeys").hidden=!o;let a=bu(o?n.map(l=>l.value).join(""):t.value+"ce");if(e("keyStatus").textContent=a?"Changes apply for this session.":"Use six different letters or digits. Your last valid keys are still active.",!a)return;r=a,e("walkKeys").textContent=r.label;let c=r.interact.toUpperCase();for(let l of document.querySelectorAll(".stationTarget kbd, #actionKey"))l.textContent=c;e("stance").title="Toggle crouch ("+r.crouch.toUpperCase()+")",document.body.classList.contains("department")&&e("scene").setAttribute("aria-label","Department. Walk or select a station on the map. Press "+c+" to interact.")}t.onchange=s;for(let o of n)o.onfocus=()=>o.select(),o.oninput=s;return s(),()=>r}function xa(i,e,t,n){if(i>366&&n!==void 0)return eu(i,e,n);if(Math.abs(i)>366||e<-260||e>455)return"Wall";if(i<-170&&e<-210||i>170&&e>405)return"Storage";if(Math.abs(i)<138&&e>-240&&e<-50)return"Gantry";if(Math.abs(i)<(t.kv||t.mv?185:145)&&e>=-50&&e<72)return"Treatment head and arms";let r=Math.cos(t.rot*ie),s=Math.sin(t.rot*ie),o=i*r-e*s,a=i*s+e*r;if(Math.hypot(o-Li[0],a-Li[2])<24)return"Couch pendant";if(Math.abs(o)<60&&Math.abs(a-115)<60)return"Couch base";if(Math.abs(o-t.x)<48&&Math.abs(a+t.y-52)<136)return"Couch";for(let c in t.objects){let l=t.objects[c],[,u,,h]=Pe[c],d=o-t.x-l.x,f=a+t.y+l.y,p=l.r*ie,m=Math.cos(p),g=Math.sin(p),x=d*m-f*g-(c==="chamber"?6.5:0),b=d*g+f*m;if(Math.hypot(Math.max(0,Math.abs(x)-u/2),Math.max(0,Math.abs(b)-h/2))<22)return"Equipment"}return""}function tm(i,e,t,n,r){let s=t*Math.cos(i.yaw)+n*Math.sin(i.yaw),o=t*Math.sin(i.yaw)-n*Math.cos(i.yaw),a=Math.max(1,Math.ceil(Math.hypot(s,o)/5)),c="";for(let l=0;l<a;l++){let u=xa(i.x+s/a,i.z,e,r);u||(i.x+=s/a);let h=xa(i.x,i.z+o/a,e,r);h||(i.z+=o/a),c=u||h}return c}function nm(i,e){let t=es(i);for(let n of[22,45,0,65,-25,-50,80,-75]){let r=(n+i.rot)*ie,s=t.x-90*Math.cos(r),o=t.z+90*Math.sin(r);if(!xa(s,o,i))return{x:s,z:o,yaw:Math.atan2(t.x-s,o-t.z),pitch:Math.atan2(t.y-e,90)}}return null}var Su=()=>({x:-205,z:240,yaw:.707,pitch:-.12}),wu=()=>({x:-217,z:235,yaw:.87,pitch:-.19,department:!0});function Tu(i,e,t){let n=S=>document.getElementById(S),r=new Set,s={...Zo("console",35.5),y:35.5,yaw:-1.66,pitch:0,fov:66,department:!0},o=()=>u?n("door").checked:void 0,a=Su(),c=wu(),l=!1,u=!1,h=!1,d=!1,f=0,p=()=>{r.clear(),f=0},m=(S,R)=>{a.yaw+=S,a.pitch=et(a.pitch-R,-1.42,1.42),t(!0)};function g(){a.height=+n("eyeHeight").value,a.y=Ne+(a.crouch?98:a.height),a.fov=+n("walkFov").value,n("stance").textContent=a.crouch?"Stand":"Crouch",n("walkInfo").textContent=Math.round(a.y-Ne)+" cm \xB7 "+a.fov+"\xB0",t()}function x(){p(),document.pointerLockElement===i&&document.exitPointerLock()}function b(S){if(S===u)return;S&&(h=l),x(),d=!1,u=S;let R=a;a=c,c=R,n("eyeHeight").value=a.height??R.height??n("eyeHeight").value,n("walkFov").value=a.fov??R.fov??n("walkFov").value,A(S||h)}function A(S){l=S,p(),!S&&document.pointerLockElement===i&&document.exitPointerLock(),n("walkBar").hidden=!S,n("walk").textContent=S?"Exit walk":"Walk",n("walk").setAttribute("aria-pressed",S),n("view").closest("label").hidden=S,n("fit").hidden=S,n("viewport").classList.toggle("walking",S),S&&i.focus({preventScroll:!0}),g()}g(),n("layout").onchange=p,n("walk").onclick=()=>{u||A(!l)},n("stance").onclick=()=>{a.crouch=!a.crouch,g()},n("eyeHeight").oninput=n("walkFov").oninput=g,n("lock").onclick=async()=>{try{await i.requestPointerLock()}catch{n("lock").textContent="Drag to look"}},document.addEventListener("pointerlockerror",()=>{n("lock").textContent="Drag to look"}),document.addEventListener("pointerlockchange",()=>{n("lock").textContent=document.pointerLockElement===i?"Esc to unlock":"Lock mouse",p()}),document.addEventListener("mousemove",S=>{l&&!d&&document.pointerLockElement===i&&m(S.movementX*.003,S.movementY*.003)});let w=Mu(p),y=()=>[...w().move,"arrowleft","arrowright","arrowup","arrowdown"];document.addEventListener("keydown",S=>{if(!l||d||S.ctrlKey||S.metaKey||S.altKey||document.querySelector("dialog[open]"))return;if(!u&&S.key==="Escape"&&!document.pointerLockElement)return A(!1);if(S.target.matches?.("input,select,textarea"))return;let R=S.key.toLowerCase();R===w().crouch&&!S.repeat&&n("stance").click(),y().includes(R)&&(S.preventDefault(),r.add(R),t(!0))}),document.addEventListener("keyup",S=>r.delete(S.key.toLowerCase())),window.addEventListener("blur",p),document.addEventListener("visibilitychange",p),document.addEventListener("focusin",S=>{S.target.matches?.("input,select")&&p()});function M(S,R){let N=tm(a,e(),S,R,o());n("walkInfo").textContent=N||Math.round(a.y-Ne)+" cm \xB7 "+a.fov+"\xB0"}for(let S of document.querySelectorAll("[data-step]"))S.onclick=()=>{let[R,N]=S.dataset.step.split(",").map(Number);M(R*15,N*15),t()};function C(S){if(!l)return!1;if(xa(a.x,a.z,e(),o())&&(a.x=-205,a.z=240,n("walkInfo").textContent="Repositioned"),d||!r.size||document.hidden||document.querySelector("dialog[open]"))return p(),!1;let R=f?Math.min(.1,(S-f)/1e3):1/60;f=S;let[N,B,G,U,W,oe,Ie,pt]=y().map(X=>Number(r.has(X))),k=R*+n("walkSpeed").value/Math.max(1,Math.hypot(B-N,G-U));return M((B-N)*k,(G-U)*k),a.yaw+=(oe-W)*R*1.6,a.pitch=et(a.pitch+(Ie-pt)*R*1.2,-1.42,1.42),!0}return{get interact(){return w().interact},get pose(){return l?a:null},get view(){return d==="rack"||d==="bench"?ru(d,e(),i.clientWidth,i.clientHeight):d==="console"?s:l?a:null},advance:C,stop:p,release:x,department:b,get inDoorway(){let S=u?a:c;return jo(S.x,S.z)},get held(){return!!d},hold(S){x(),d=S},approach(S="pendant"){S=Qr(S,a.x,o());let R=S==="pendant"?nm(e(),a.y):Zo(S,a.y,a.x);R&&(p(),Object.assign(a,R),i.focus({preventScroll:!0}),t())},exit(){l&&A(!1)},drag(S,R){!d&&!document.pointerLockElement&&m(S*.004,R*.004)},reset(){b(!1),a=Su(),c=wu(),A(!1)}}}function im(i){if(!i.length)return"Move camera to sample";let e=[...i].sort((r,s)=>r-s),t=i.reduce((r,s)=>r+s,0)/i.length,n=r=>e[Math.ceil(r*e.length)-1].toFixed(1);return(1e3/t).toFixed(1)+" FPS \xB7 "+t.toFixed(1)+` ms avg
P95 / P99  `+n(.95)+" / "+n(.99)+" ms"}function Au(i,e,t){let n=d=>document.getElementById(d),r=n("studio"),s=n("stats"),o,a,c=0,l=0,u=[];function h(){u.length=c=l=0,o=void 0,clearTimeout(a),e.enabled=n("diagnostics").checked&&!r.hidden,s.hidden=!e.enabled,t()}return n("tools").onclick=()=>{r.hidden=!r.hidden,n("tools").setAttribute("aria-expanded",!r.hidden),h()},n("profile").onchange=d=>{e.profile=d.target.value,h()},n("diagnostics").onchange=h,n("rendererMode").addEventListener("change",h),(d,f)=>{if(!e.enabled)return;c++,d>o&&d-o<500&&u.push(d-o),u.length>120&&u.shift(),o=d;function p(m){let g=e.textures;s.textContent=[i.dataset.renderer+" \xB7 "+e.profile+" \xB7 "+i.width+"\xD7"+i.height,m+" \xB7 "+c+" frames",im(u),"CPU draw  "+f.toFixed(1)+" ms","GPU       "+(e.gpu==null?"\u2014":e.gpu.toFixed(1)+" ms"),e.calls+(g?" calls":" batches")+" \xB7 "+e.triangles+" triangles",e.visible+" meshes \xB7 "+e.geometries+" geometries",e.textures+" textures"+(g?" \xB7 ~"+(e.bytes/1048576).toFixed(1)+" MiB GPU*":""),...g?["* Mesh buffers + depth mask"]:[]].join(`
`)}(!l||d-l>200)&&(p("Active"),l=d),clearTimeout(a),a=setTimeout(()=>p("Idle"),500)}}var O={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var el=["svg",O,[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]]];var tl=["svg",O,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];var nl=["svg",O,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];var il=["svg",O,[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]]];var rl=["svg",O,[["path",{d:"m6 9 6 6 6-6"}]]];var va=["svg",O,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]]];var sl=["svg",O,[["path",{d:"m20.9 18.55-8-15.98a1 1 0 0 0-1.8 0l-8 15.98"}],["ellipse",{cx:"12",cy:"19",rx:"9",ry:"3"}]]];var al=["svg",O,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]]];var ol=["svg",O,[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]]];var ll=["svg",O,[["path",{d:"m21 21-6-6m6 6v-4.8m0 4.8h-4.8"}],["path",{d:"M3 16.2V21m0 0h4.8M3 21l6-6"}],["path",{d:"M21 7.8V3m0 0h-4.8M21 3l-6 6"}],["path",{d:"M3 7.8V3m0 0h4.8M3 3l6 6"}]]];var cl=["svg",O,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var ul=["svg",O,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var fl=["svg",O,[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]]];var ya=["svg",O,[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]]];var ts=["svg",O,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];var dl=["svg",O,[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var hl=["svg",O,[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]];var pl=["svg",O,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var ml=["svg",O,[["path",{d:"M5 12h14"}]]];var gl=["svg",O,[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]]];var xl=["svg",O,[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]]];var vl=["svg",O,[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]]];var yl=["svg",O,[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"}],["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]]];var _l=["svg",O,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];var bl=["svg",O,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}]]];var Ml=["svg",O,[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"}],["path",{d:"m2.3 2.3 7.286 7.286"}],["circle",{cx:"11",cy:"11",r:"2"}]]];var Sl=["svg",O,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var _a=["svg",O,[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"}]]];var wl=["svg",O,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var Tl=["svg",O,[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]]];var Al=["svg",O,[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]]];var El=["svg",O,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 9h.01"}]]];var Cl=["svg",O,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 12h10"}]]];var Rl=["svg",O,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Pl=["svg",O,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var Il=["svg",O,[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]]];var ba=["svg",O,[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]]];var Dl=["svg",O,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];var Ll=["svg",O,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];function Eu(i,e,t){if(![i,e,t].every(a=>Number.isFinite(a)&&Number.isInteger(a*10)))return{error:"Enter all three settings in increments of 0.1 cm."};if(Math.min(i,e)<0||Math.max(i,e)>Ge)return{error:"Choose depths from 0 to "+Ge+" cm."};if(t<=0||t>Ge)return{error:"Choose a step from 0.1 to "+Ge+" cm."};if(i===e)return{error:"Choose different start and end depths."};let n=Math.sign(e-i),r=Math.abs(e*10-i*10),s=t*10,o=[];for(let a=0;a<r;a+=s)o.push((i*10+n*a)/10);return o.push(e),{depths:o,shortLastStep:r%s!==0}}var Ma=class{status="idle";depths=[];count=0;timer=null;constructor(e,t){this.acquire=e,this.refresh=t}get active(){return this.status==="running"||this.status==="paused"}start(e){this.active||!e?.length||(this.depths=e,this.count=0,this.status="running",this.tick())}tick(){this.status==="running"&&(this.acquire(this.depths[this.count])?++this.count===this.depths.length?this.status="complete":this.timer=setTimeout(()=>this.tick(),350):this.status="stopped",this.refresh())}pause(){this.status==="running"&&(clearTimeout(this.timer),this.status="paused",this.refresh())}resume(){this.status==="paused"&&(this.status="running",this.tick())}stop(){clearTimeout(this.timer),this.status="stopped",this.refresh()}reset(){clearTimeout(this.timer),this.status="idle",this.depths=[],this.count=0}};var kt=(i,e,t,n,r,s,o=.1)=>({label:i,unit:e,min:t,max:n,start:r,fault:s,step:o}),ns=(i,e,t=e[0])=>({label:i,options:e,start:t}),li=(i,e)=>kt(i,"mm",-5,5,0,e),Fl=kt("Square field","cm",5,20,10),rm=kt("Gantry","\xB0",0,360,0),Ru=[0,30,60,90,120,150],Pu=[-80,-40,0,40,80],yn={odi:{title:"ODI accuracy",task:"Move the solid water surface. Compare its geometric distance with the optical distance indicator.",inputs:{ssd:kt("Surface distance","cm",90,110,100),bias:li("ODI bias",3)}},jaws:{title:"Jaw positions & field size",task:"Select a jaw. Compare its edge and the opening at isocenter with the requested square.",inputs:{size:Fl,edge:ns("Test jaw",["X1","X2","Y1","Y2"],"X2"),bias:li("Jaw shift",3)}},angles:{title:"Gantry & collimator angles",task:"Rotate one axis. Compare the dial with the orientation of the source or aperture. Try crossing 0\xB0.",inputs:{axis:ns("Axis",["Gantry","Collimator"]),dial:kt("Dial","\xB0",0,360,90),bias:kt("Rotation error","\xB0",-5,5,0,2)}},couch:{title:"Couch travel",task:"Track the ball from isocenter. Reverse the travel and compare the signed displacement error.",inputs:{axis:ns("Room axis",["X","Y","Z"]),travel:kt("Command","cm",-10,10,5),gain:kt("Travel scale error","%",-10,10,0,4)}},coincidence:{title:"Light & radiation fields",task:"Compare the geometric light field with a synthetic radiation outline on the isocenter plane.",inputs:{size:Fl,dx:li("Radiation X shift",3),dy:li("Radiation Y shift",-2)}},star:{title:"Star shot \xB7 collimator",task:"Inspect six collimator slit axes. Shift the 60\xB0 slit and compare its miss with the fitted center.",inputs:{view:ns("Slit angle (\xB0)",Ru,60),bias:li("60\xB0 slit shift",3)}},fence:{title:"MLC picket fence",task:"Inspect five slit exposures. Shift one bank A tip across all five and compare the gap with 4 mm.",inputs:{pair:kt("Leaf pair","",1,60,31,void 0,1),picket:ns("Picket X (mm)",Pu,0),bias:kt("Bank A shift","mm",-3,3,0,2)}},wl:{title:"Winston\u2013Lutz",task:"Project the ball into a 2 \xD7 2 cm field. Rotate the gantry and compare the current miss with four cardinal views.",inputs:{angle:rm,dx:li("Ball X",3),dy:li("Ball Y",1),dz:li("Ball Z",-2)}},output:{title:"Output constancy",task:"Compare the chamber signal with the stored 5 cm reference. Return to 5 cm to separate depth error from output drift.",inputs:{depth:kt("Cavity depth","cm",0,30,5),drift:kt("Signal drift","%",-10,10,0,-3)}},profile:{title:"Flatness & symmetry",task:"Scan the synthetic lateral profile. Compare opposite points across the central 80% of the field.",inputs:{size:Fl,horns:kt("Edge curvature","%",-10,10,0,5),tilt:kt("Linear tilt","%",-10,10,0,3)}}};function Bl(i){return Object.fromEntries(Object.entries(yn[i].inputs).map(([e,t])=>[e,t.start]))}function Nl(i,e,t){for(let[n,r]of Object.entries(yn[i].inputs))r.fault!=null&&(e[n]=t?r.fault:r.start)}function Ol(i,e,t=Math.random){Nl(i,e,!1);let n=Object.entries(yn[i].inputs).filter(([,a])=>a.fault!=null),[r,s]=n[Math.floor(t()*n.length)],o=1+Math.floor(t()*s.max);e[r]=t()<.5?-o:o}var Ul=i=>(i%360+360)%360;function Cu(i){let e=Qe(i,"bb").applyMatrix4(Ot(i).invert()),t=10*lt/(lt-e.y),n=e.x*t,r=-e.z*t;return{u:n,v:r,distance:Math.hypot(n,r)}}function sm(i,e){let t=Ru.map(a=>({angle:a,nx:Math.cos(a*ie),ny:-Math.sin(a*ie),b:a===60?e.bias:0}));i.c=e.view;let n=t.find(a=>a.angle===e.view).b/10;i.x1=n-.1,i.x2=n+.1;let r=2*t.reduce((a,c)=>a+c.nx*c.b,0)/t.length,s=2*t.reduce((a,c)=>a+c.ny*c.b,0)/t.length,o=Math.max(...t.map(a=>Math.abs(r*a.nx+s*a.ny-a.b)));return{metrics:{"Fit X (mm)":r,"Fit Y (mm)":s,"Largest miss from fit (mm)":o},plot:{lines:t,x:r,y:s}}}function am(i,e){i.x1=-10,i.x2=10,i.y1=-20,i.y2=20;let t=Pu.map(s=>({x:s,tips:At.map((o,a)=>[(s-2+(a+1===e.pair?e.bias:0))/10,(s+2)/10])}));i.leaves=t.find(s=>s.x===e.picket).tips;let[n,r]=i.leaves[e.pair-1];return{metrics:{"Gap (mm)":(r-n)*10,"Center error (mm)":(n+r)*5-e.picket,"A tip error (mm)":n*10-(e.picket-2)},plot:{shots:t}}}function om(i){let e=a=>100+i.horns*a*a+i.tilt*a,t=Array.from({length:81},(a,c)=>{let l=(c-40)/50;return[l*i.size/2,e(l)]}),n=t.map(a=>a[1]),r=Math.max(...n),s=Math.min(...n),o=Math.max(...n.map((a,c)=>Math.abs(a-n[80-c])));return{metrics:{"Central signal (%)":e(0),"Flatness (%)":100*(r-s)/(r+s),"Symmetry difference (%)":100*o/e(0)},plot:{points:t}}}function Iu(i,e){let t=Or();switch(t.laser=!1,e.size&&(t.x1=t.y1=-e.size/2,t.x2=t.y2=e.size/2),i){case"odi":{t.z+=lt-e.ssd;let n=oi(t).distance,r=n+e.bias/10;return{s:t,indicated:r,metrics:{"Geometry (cm)":n,"ODI (cm)":r,"ODI \u2212 geometry (mm)":10*(r-n)}}}case"jaws":{let n=e.edge.toLowerCase(),r=t[n];return t[n]+=e.bias/10,{s:t,metrics:{"Edge (cm)":t[n],"Width (cm)":t.x2-t.x1,"Height (cm)":t.y2-t.y1,"Edge error (mm)":10*(t[n]-r)}}}case"angles":{let n=e.axis==="Gantry";t[n?"g":"c"]=Ul(e.dial+e.bias),t.x1=-2,t.x2=7;let r=Ci(t),s=rr(t).invert().multiply(Ot(t)).elements,o=Ul((n?Math.atan2(r.x,r.y):Math.atan2(s[2],s[0]))/ie);return{s:t,metrics:{"Dial (\xB0)":e.dial,"Orientation (\xB0)":o,"Shortest error (\xB0)":Ul(o-e.dial+180)-180},plot:{actual:o}}}case"couch":{Gr(t);let n=e.axis.toLowerCase();t[n]+=e.travel*(1+e.gain/100);let r=Qe(t,"bb"),s={X:r.x,Y:-r.z,Z:r.y}[e.axis];return{s:t,metrics:{"Command (cm)":e.travel,"BB travel (cm)":s,"Travel error (mm)":10*(s-e.travel)}}}case"coincidence":return{s:t,metrics:{"\u0394X (mm)":e.dx,"\u0394Y (mm)":e.dy,"Center distance (mm)":Math.hypot(e.dx,e.dy)}};case"star":return{s:t,...sm(t,e)};case"fence":return{s:t,...am(t,e)};case"wl":{Gr(t),t.laser=!1,t.mv=t.beam=!0,t.x1=t.y1=-1,t.x2=t.y2=1,t.g=e.angle,t.x=e.dx/10,t.y=e.dy/10,t.z+=e.dz/10;let n=Cu(t),r=[0,90,180,270].map(s=>Cu({...t,g:s}));return{s:t,metrics:{"Ball U (mm)":n.u,"Ball V (mm)":n.v,"Current miss (mm)":n.distance,"Max of 4 views (mm)":Math.max(...r.map(s=>s.distance))},plot:{...n,views:r}}}case"output":{zr(t),Ri(t,e.depth);let n=Ut(t,Fe(t)).reading*(1+e.drift/100),r=sr(5);return{s:t,metrics:{"Reference (a.u.)":r,"Signal (a.u.)":n,"Change (%)":100*(n/r-1)}}}case"profile":return{s:t,...om(e)};default:throw new Error("Unknown QA procedure")}}var Fi=Object.keys(yn);function Du(i,e){if(!Number.isInteger(i)||i<1||i>999999||!Number.isInteger(e)||!Fi[e])throw new RangeError("Invalid practice station");let t=Fi[e],n=Bl(t),r=i+1e6*e;function s(){return r=r*48271%2147483647,r/2147483647}return s(),Ol(t,n,s),{id:t,values:n,hidden:!0,seed:i,index:e}}var En="#55e6d1",Xn="#ffcb77",Lu="#42556c",gt=(i,e,t,n="#baccdf")=>`<text x="${i}" y="${e}" fill="${n}">${t}</text>`,_n=(i,e,t,n,r=Lu,s=1)=>`<line x1="${i}" y1="${e}" x2="${t}" y2="${n}" stroke="${r}" stroke-width="${s}"/>`,Sa=(i,e,t,n,r)=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" stroke="${r}" fill="none" stroke-width="2"/>`,kl=(i,e,t)=>`<circle cx="${i}" cy="${e}" r="3" fill="${t}"/>`,fr=(i,e=150)=>`<svg class="instrument" aria-hidden="true" viewBox="0 0 300 ${e}" text-anchor="middle">${i}</svg>`;function Fu(i,e,t){let{plot:n,metrics:r,s}=t;if(i==="jaws"||i==="coincidence"){let u=104/e.size,h=i==="jaws"?s.x1:-e.size/2+e.dx/10,d=i==="jaws"?s.y2:e.size/2+e.dy/10;return fr(_n(150,5,150,124)+_n(75,65,225,65)+Sa(150+u*h,65-u*d,u*(s.x2-s.x1),u*(s.y2-s.y1),En)+'<g stroke-dasharray="4 4">'+Sa(98,13,104,104,Xn)+"</g>"+gt(85,142,i==="jaws"?"Target":"Light",Xn)+gt(215,142,i==="jaws"?"Jaw edges":"Radiation",En))}if(i==="star"){let u=n.lines.map(({nx:h,ny:d,b:f,angle:p})=>{let m=150+h*f*7,g=65-d*f*7;return _n(m-d*61,g-h*61,m+d*61,g+h*61,p===e.view?En:"#8199b6",p===e.view?2:1)});return fr(u.join("")+kl(150+n.x*7,65-n.y*7,Xn)+gt(76,143,"Selected axis",En)+gt(216,143,"Fitted center",Xn))}if(i==="fence"){let u=n.shots.map(f=>f.tips.map(([p,m],g)=>{let[x,b]=At[g];return`<rect x="${150+p*13}" y="${72-b*3.3}" width="${(m-p)*13}"
        height="${(b-x)*3.3}" fill="${g+1===e.pair?Xn:f.x===e.picket?En:"#9fb2c6"}"/>`}).join("")).join(""),[h,d]=At[e.pair-1];return fr(u+gt(17,76-(h+d)*1.65,e.pair,Xn)+gt(150,155,"Five pickets \xB7 selected pair enlarged below")+Sa(90,165,120,13,Lu)+_n(90+e.bias*30,171,210,171,Xn,7)+gt(150,195,"Gold gap vs 4 mm reference"),203)}if(i==="wl")return fr(Sa(17,15,120,120,Xn)+`<circle cx="${77+n.u*6}" cy="${75-n.v*6}" r="27" fill="#536d85" stroke="white"/>`+_n(77,13,77,137)+_n(15,75,139,75)+kl(77+n.u*6,75-n.v*6,En)+gt(219,22,"Miss (mm)")+n.views.map((u,h)=>gt(185,48+24*h,h*90+"\xB0")+gt(248,48+24*h,u.distance.toFixed(2),En)).join(""));if(i==="profile"){let u=n.points.map(([h,d])=>[150+300*h/e.size,64-(d-100)*4]);return fr(_n(30,64,270,64)+_n(150,6,150,122)+`<polyline points="${u.map(h=>h.join(",")).join(" ")}" stroke="${En}" stroke-width="2" fill="none"/>`+gt(15,58,"100")+gt(150,142,"Lateral (cm)")+gt(30,142,(-e.size*.4).toFixed(1))+gt(270,142,(e.size*.4).toFixed(1)))}let[o,a]=Object.entries(r).at(-1),c={output:100,odi:5,angles:5,couch:10}[i],l=150+125*a/c;return fr(gt(150,16,o)+_n(25,42,275,42)+_n(150,26,150,55,Xn)+_n(150,42,l,42,En,4)+kl(l,42,En)+gt(25,68,-c)+gt(150,68,0)+gt(275,68,"+"+c),78)}var Vl=i=>(Math.abs(i)<.005?0:i).toFixed(2),zl=(i,e,t)=>`<option value="${i}" ${i===t?"selected":""}>${e}</option>`;function Uu(i,e){return`<div class="qaMenu"><select id="procedure" aria-label="QA procedure">
    ${zl("laser","Room laser check",i)}
    ${Object.entries(yn).map(([t,n])=>zl(t,n.title,i)).join("")}
    </select><button class="border" data-act="logQA">Log (${e})</button></div>`}function Bu({id:i,values:e,hidden:t,seed:n},r,s,o){let{inputs:a,task:c}=yn[i];function l([h,d]){return d.options?`<label class="line setting">${d.label}<select data-setting="${h}">${d.options.map(f=>zl(f,f,e[h])).join("")}</select></label>`:r("test."+h,d.label,d.min,d.max,d.unit,!1,d.step)}let u=Object.entries(a);return`<section class="bench">
    <p class="qaNote">Practice setup \xB7 Leave QA to restore your vault.</p>
    <p>${c}</p>
    <div id="instrument"></div>
    ${o(s("saveQA","Record"),t?s("revealQA","Reveal"):n?"":s("faultQA","Add fault"),n?"":s("resetQA","Reset test"))}
    ${t?"<p>One error is hidden. Change the setup to investigate, then reveal the setting.</p>":""}
    ${u.filter(([,h])=>h.fault==null).map(l).join("")}
    ${t?"":(n?"":s("hiddenQA","Try a hidden error","action"))+"<h3>Simulated errors</h3>"+u.filter(([,h])=>h.fault!=null).map(l).join("")}
  </section>`}function Nu({id:i,values:e,result:t}){return`<div class="qaNote">Synthetic QA \xB7 Training only</div>
    ${Fu(i,e,t)}
    ${Object.entries(t.metrics).map(([n,r])=>`<div class="line">${n}<output>${Vl(r)}</output></div>`).join("")}`}function Ou({id:i,values:e,result:t,hidden:n,seed:r,index:s}){let{title:o,inputs:a}=yn[i],c=Object.entries(e).filter(([u])=>!n||a[u].fault==null).map(([u,h])=>[a[u].label,h,a[u].unit].filter(d=>d!==void 0).join(" "));r&&c.unshift("Set "+r+" station "+(s+1)),n&&c.push("Hidden error");let l=c.join(" \xB7 ");return{title:o,setup:l,metrics:{...t.metrics}}}function ku(i,e,t){return i.length?t(e("csvQA","Download CSV"),e("clearQA","Clear log"))+i.map(({title:n,setup:r,metrics:s},o)=>`<article><h3>${o+1}. ${n}</h3><p>${r}</p>${Object.entries(s).map(([a,c])=>`<div class="line">${a}<output>${Vl(c)}</output></div>`).join("")}</article>`).reverse().join(""):"<p>Record a reading in a QA exercise to compare setups here.</p>"}function zu(i){let e=["record,synthetic_procedure,setup,metric,value"];return i.forEach(({title:t,setup:n,metrics:r},s)=>{for(let[o,a]of Object.entries(r))e.push([s+1,t,n,o,Vl(a)].map(c=>'"'+String(c).replaceAll('"','""')+'"').join(","))}),e.join(`\r
`)+`\r
`}function Hl(i,e=null){let t=i[0]?.pdd!=null,n=i[0]?.mu!=null,r=t?"PDD (%)":n?"Charge (nC/MU)":"Signal (a.u.)",s=t?100:n?Oo:250,o=u=>32+8.5*u,a=u=>129-100*u/s,l=(n?[...new Map(i.map(u=>[u.depth,u])).values()].sort((u,h)=>u.depth-h.depth):i).map(({depth:u,reading:h,pdd:d})=>{let f=d??h;return{x:o(u),y:a(f),title:u.toFixed(1)+" cm \xB7 "+f.toFixed(n&&!t?5:1)}});return`<svg class="plot" viewBox="0 0 302 168" role="img" aria-label="Synthetic ${r} by depth, ${l.length} recorded depths">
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
  </svg>`}function wa(i,e){return i.geometry.attributes.position.usage===Hn||e.intersectsObject(i)}function Vu(i,e,t,n,r,s="standard"){let o=s==="low"?921600:s==="high"?3686400:18e5,a=r?o:n?3e5:s==="low"?o:23e5,l=Math.min(r?1.5:n?.78:2,t*1.3,Math.sqrt(a/Math.max(1,i*e)));return{width:Math.max(1,Math.round(i*l)),height:Math.max(1,Math.round(e*l)),scale:l}}function Hu(i){return JSON.stringify([i.g,i.c,i.x,i.y,i.z,i.rot,i.objects])}function Gu(i,e){for(let t of e){if(!i.length)break;let n=[],r=i.at(-1),s=t.distanceToPoint(r);for(let o of i){let a=t.distanceToPoint(o);s<0!=a<0&&n.push(r.clone().lerp(o,s/(s-a))),a>=0&&n.push(o),r=o,s=a}i=n}return i}function Wu(i,e,t){let n=0,r=1;for(let s of t){let o=s.distanceToPoint(i),a=s.distanceToPoint(e);if(o<0&&a<0||(o<0&&(n=Math.max(n,o/(o-a))),a<0&&(r=Math.min(r,o/(o-a))),n>=r))return null}return[n?i.clone().lerp(e,n):i,r<1?i.clone().lerp(e,r):e]}var Xu=`#version 300 es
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
  shade = .64 + .115*n.y + .35*key + .27*rim + .26*pow(spec,20.);
}`,lm=`#version 300 es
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
  float light = roomLight * shade * (1. - .42*dot(screen,screen));
  vec2 xz = world.xz;
  if (world.y < floorY + 2.) {
    vec2 local = mat2(yaw.x,yaw.y,-yaw.y,yaw.x)*xz - vec2(0.,114.);
    vec2 base = xz + vec2(0.,119.);
    float b = dot(base*base,vec2(.00006,.0001));
    float c = dot(local,local)*.00026;
    light *= 1. - .54/(1.+b*b) - .56/(1.+c*c) - .14/(1.+dot(local*local,vec2(1.,.1))*.00032);
    light *= 1. - .18*min(1.,dot(xz,xz)/120000.);
    if (tag == 1.) {
      vec2 grid = abs(xz - round(xz/60.)*60.);
      light *= 1. - .21*max(0.,1.-min(grid.x,grid.y)/(.25+.9*unit));
    }
  }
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
}`,cm=`#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec4 tint;
layout(location=2) in float distanceAlong;
out vec4 color;
out float offset;
void main() {
  gl_Position = vec4(point,1.);
  color = tint;
  offset = distanceAlong;
}`,um=`#version 300 es
precision highp float;
in vec4 color;
in float offset;
out vec4 pixel;
void main() {
  if (mod(offset,10.) >= 5.) discard;
  pixel = color;
}`;function Gl(i,e,t){let n=i.createProgram();for(let[s,o]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,t]]){let a=i.createShader(s);i.shaderSource(a,o),i.compileShader(a),i.attachShader(n,a),i.deleteShader(a)}if(i.linkProgram(n),!i.getProgramParameter(n,i.LINK_STATUS)){let s=i.getAttachedShaders(n).map(o=>i.getShaderInfoLog(o));throw new Error(i.getProgramInfoLog(n)+s.join(`
`))}let r={};for(let s=0;s<i.getProgramParameter(n,i.ACTIVE_UNIFORMS);s++){let{name:o}=i.getActiveUniform(n,s);r[o.split("[")[0]]=i.getUniformLocation(n,o)}return{handle:n,uniforms:r}}function Ta(i,e,t,n=0,r=0){i.enableVertexAttribArray(e),i.vertexAttribPointer(e,t,i.FLOAT,!1,n,r)}function fm(i,e){let t=i.createVertexArray();i.bindVertexArray(t);let{position:n,normal:r}=e.attributes,s=[];for(let[a,c]of[n,r].entries()){let l=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,l),i.bufferData(i.ARRAY_BUFFER,c.array,c.usage),c.usage===Hn&&s.push({data:c,buffer:l,version:c.version}),Ta(i,a,3)}let o=e.index;return o?(i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ELEMENT_ARRAY_BUFFER,o.array,i.STATIC_DRAW),{vao:t,dynamic:s,count:o.count,type:o.array instanceof Uint32Array?i.UNSIGNED_INT:i.UNSIGNED_SHORT}):{vao:t,dynamic:s,count:n.count}}function dm(i,e){let{handle:t}=Gl(i,cm,um),n=i.createVertexArray(),r=i.createBuffer();i.bindVertexArray(n),i.bindBuffer(i.ARRAY_BUFFER,r),Ta(i,0,3,32),Ta(i,1,4,32,12),Ta(i,2,1,32,28);let s=[];function o(c,l,u,h,d,f,p,m,g){let x=Math.hypot(h-c,d-l);if(!x)return;let b=Math.max(1,m)/2,A=(d-l)*b/x,w=(c-h)*b/x,y=(p.length===7?p+"ff":p).slice(1).match(/../g).map(M=>parseInt(M,16)/255);for(let M of[1,-1,2,2,-1,-2]){let C=Math.abs(M)===2,S=(C?h:c)+Math.sign(M)*A,R=(C?d:l)+Math.sign(M)*w,N=2400/2399*(1-1.002/(C?f:u));s.push(2*S/i.canvas.width-1,1-2*R/i.canvas.height,2*N-1,...y,g&&C?x:0)}}function a(){s.length&&(i.useProgram(t),i.bindVertexArray(n),i.bindBuffer(i.ARRAY_BUFFER,r),i.bufferData(i.ARRAY_BUFFER,new Float32Array(s),i.STREAM_DRAW),i.disable(i.CULL_FACE),i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.depthMask(!1),e.calls++,e.triangles+=s.length/24,i.drawArrays(i.TRIANGLES,0,s.length/8),i.depthMask(!0),i.disable(i.BLEND),i.enable(i.CULL_FACE),s.length=0)}return{line:o,flush:a}}function qu(i,e,t,n){let r=Gl(i,Xu,lm),s=Gl(i,Xu,`#version 300 es
void main() {}`),o=dm(i,n),a=i.getExtension("EXT_disjoint_timer_query_webgl2"),c=null,l=!1;function u(){if(!(!a||!n.enabled)){if(c){let M=i.getParameter(a.GPU_DISJOINT_EXT);if(!M&&!i.getQueryParameter(c,i.QUERY_RESULT_AVAILABLE))return;n.gpu=M?null:i.getQueryParameter(c,i.QUERY_RESULT)/1e6,i.deleteQuery(c)}c=i.createQuery(),i.beginQuery(a.TIME_ELAPSED_EXT,c),l=!0}}let h=0,d=new Map,f=new Me,p=new Float32Array(120),m=768,g=i.createFramebuffer(),x=i.createTexture();if(i.bindTexture(i.TEXTURE_2D,x),i.texStorage2D(i.TEXTURE_2D,1,i.DEPTH_COMPONENT24,m,m),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST),i.bindFramebuffer(i.FRAMEBUFFER,g),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,x,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw new Error("Optical depth buffer unavailable");i.enable(i.DEPTH_TEST),i.enable(i.CULL_FACE),i.clearColor(38/255,51/255,69/255,1);function b(M,C,S){M.traverseVisible(R=>{if(!R.isMesh||S&&!wa(R,S))return;let{geometry:N,userData:B}=R;d.has(N)||(d.set(N,fm(i,N)),h+=N.attributes.position.array.byteLength+N.attributes.normal.array.byteLength+(N.index?.array.byteLength??0));let G=d.get(N);for(let U of G.dynamic)U.version!==U.data.version&&(i.bindBuffer(i.ARRAY_BUFFER,U.buffer),i.bufferSubData(i.ARRAY_BUFFER,0,U.data.array),U.version=U.data.version);if(n.calls++,n.triangles+=G.count/3,C.material&&n.visible++,i.bindVertexArray(G.vao),i.uniformMatrix4fv(C.model,!1,R.matrixWorld.elements),C.material){let U=B.c;i.uniform4f(C.material,U>>16,U>>8&255,U&255,t[B.tag]||0)}G.type?i.drawElements(i.TRIANGLES,G.count,G.type,0):i.drawArrays(i.TRIANGLES,0,G.count)})}let A;function w(M,C,S,R,N,B){u();let{width:G,height:U}=i.canvas;M.light&&A!==R&&(i.bindFramebuffer(i.FRAMEBUFFER,g),i.viewport(0,0,m,m),i.clear(i.DEPTH_BUFFER_BIT),i.useProgram(s.handle),f.makePerspective(-.21,.21,.21,-.21,1,2400).multiply(N),i.uniformMatrix4fv(s.uniforms.projectionView,!1,f.elements),b(e.setup,s.uniforms),A=R),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,G,U),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.useProgram(r.handle);let W=r.uniforms;f.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),i.uniformMatrix4fv(W.projectionView,!1,f.elements),i.uniformMatrix4fv(W.inverseBeam,!1,Ot(M).invert().elements),i.uniform2f(W.viewport,G,U),i.uniform2f(W.yaw,Math.cos(M.rot*ie),Math.sin(M.rot*ie)),i.uniform1f(W.focal,S),i.uniform1f(W.sad,lt),i.uniform1f(W.floorY,Ne),i.uniform1f(W.roomLight,n.lighting),i.uniform3fv(W.laser,Hr(M).toArray()),i.uniform1i(W.lasersOn,M.laser),i.uniform1i(W.lightOn,M.light),i.uniform4f(W.jaws,M.x1,M.x2,M.y1,M.y2),M.leaves.forEach((oe,Ie)=>p.set(oe,Ie*2)),i.uniform2fv(W.tips,p),b(e.root,W,B)}function y(){o.flush(),n.bytes=h+m*m*4,l&&i.endQuery(a.TIME_ELAPSED_EXT),l=!1}return{render:w,line:o.line,flush:y}}var hm={F:[31,16,16,30,16,16,16],A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],G:[15,16,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[14,4,4,4,4,4,14],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,25,21,19,19,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],X:[17,17,10,4,10,17,17],0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,2,4,8,31],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[14,16,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,1,14],3:[30,1,1,14,1,1,30],"<":[0,4,8,31,8,4,0],">":[0,4,2,31,2,4,0]};function Rn(i,e){let t=[];for(let[s,o,a,c,l,u=1]of e)for(let h=0;h<s.length;h++)s[h]!==" "&&hm[s[h]].forEach((d,f)=>{for(let p=0;p<5;p++){if(!(d&16>>p))continue;let m=p;for(;p<4&&d&8>>p;)p++;let g=c+u*(6*h+m-s.length*3+.5)*l,x=g+u*(p-m+1)*l,b=a+(3.5-f)*l,A=b-l;t.push(o,A,g,o,A,x,o,b,x,o,A,g,o,b,x,o,b,g)}});let n=new _t;n.setAttribute("position",new Je(t,3)),n.computeVertexNormals();let r=new $t(n,null);return r.userData={c:15727871,tag:"lit"},i.add(r),r}var We=1584192,Cn=793643,xt=5203577,Ui=8625069,ci=14872306,Pn=10926277,zt=1215894,Aa=5435343,qn=14721098,dr=4423343,bn=-90,Oe=215,Wl=65,is=645;function Yu(i,{group:e,box:t,batchMarks:n,phantom:r,display:s}){let o=e(i,Et,0,Ct);t(o,7637401,723,Ne-.9,103,636,2,726,0,"floor");let a=e(o);t(a,10926536,723,159,103,636,8,726);for(let y of[-260,466])t(a,Pn,723,13,y,636,286,8),t(a,xt,723,-89,y,636,81,12),t(a,zt,723,-49,y,636,6,13),t(a,We,723,Ne+6,y,636,12,14);t(a,Pn,1044,13,103,8,286,726),t(a,Pn,843,13,Wl,392,286,9),t(a,xt,843,-90,Wl,392,80,14),t(a,ci,843,-48,Wl,392,4,15);function c(y,M,C){let S=(M+C)/2,R=C-M;t(a,Pn,y,13,S,8,286,R),t(a,5336706,y,-89,S,10,81,R),t(a,ci,y,-48,S,13,5,R),t(a,We,y,-124,S,14,11,R),t(a,xt,y,143,S,10,11,R)}c(416,-260,127.5),c(416,297.5,466),c(is,-260,-165),c(is,-15,140),c(is,290,466);for(let[y,M,C,S]of[[416,212.5,170,zt],[is,bn,150,qn],[is,Oe,150,dr]]){t(a,Pn,y,125,M,8,61,C),t(a,We,y,96,M,14,10,C+14),t(a,S,y,116,M,14,25,C+14);for(let R of[-1,1])t(a,We,y,-18,M+R*C/2,14,222,9),t(a,S,y,-18,M+R*C/2,15,222,3)}t(a,We,638,24,61,7,93,99);for(let[y,M]of[[52,qn],[24,dr],[-4,zt]])t(a,M,634,y,19,2,18,6);for(let[y,M,C]of[[512,bn,qn],[538,Oe,dr]])t(a,C,y,Ne+.22,(M+164)/2,6,.18,Math.abs(M-164)+6),t(a,C,(y+827)/2,Ne+.22,M,827-y,.18,6),t(a,C,825,Ne+.22,M,5,.18,38);t(a,zt,458,Ne+.22,187,106,.18,6);for(let y=0;y<6;y++){let M=-211+y*122;t(a,Ui,723,154,M,636,2,1.2);for(let C of[525,815,977])t(a,xt,C,153,M,57,4,84),t(a,14875903,C,150,M,52,3,78)}for(let y of[462,589,730,909])t(a,Ui,y,154,103,1.2,2,726);n(a,0),Rn(o,[["02  STORAGE",637,116,bn,1.86],["03  CONTROL",637,116,Oe,1.86],["< STORAGE",633,52,67,1.35],["CONTROL >",633,24,67,1.35],["01 VAULT",633,-4,67,1.35]]);let l=e(o);for(let y of[-181,bn,1]){t(l,3690594,1031,2,y,12,259,89);for(let M of[-109,-64,-18,43,99])if(t(l,Ui,997,M,y,77,4,88),t(l,We,957,M,y,3,5,88),M===-109)for(let C of[-20,20])t(l,M===43?4217193:xt,995,M+18,y+C,55,31,37),t(l,We,967,M+23,y+C,2,3,37),t(l,ci,966,M+11,y+C,1,7,18),t(l,M===43?qn:zt,965,M+11,y+C-5,1,7,6),t(l,Cn,966,M+22,y+C,2,5,12);for(let M of[-1,1])t(l,We,958,-13,y+M*43,5,232,4)}t(l,We,1011,11,bn,6,56,80),t(l,zt,1007,14,bn,3,2,77),t(l,qn,957,-18,bn,4,9,82),t(l,Cn,983,-15.5,bn,31,2,36),t(l,qn,983,-14.4,bn,17,.5,17),t(l,ci,972,40,bn,26,2,69);for(let y of[725,806,887]){t(l,Ui,y,-9,-223,78,240,66);for(let M of[-190,-187])t(l,M===-190?We:xt,y,-10,M,76,232,4);t(l,ci,y,59,-184,49,12,2),t(l,Cn,y+26,-14,-183,4,30,4);for(let M=0;M<4;M++)t(l,We,y,-73-M*6,-184,45,2,2)}let u=[["BB  01",1005,26,bn,1.63]],h={};for(let[y,{y:M,z:C,code:S}]of Object.entries(Jt)){let R=h[y]=e(o,983,M+4,C);R.name="bay-"+y;let N=M===43?zt:M===-18?qn:dr;if(t(l,N,955,M,C,3,9,80),y==="bb"){r(R);continue}let B=y==="water"?39:M===43?25:22,G=y==="slabs"||y==="water"?60:48;t(R,xt,10,B/2-2,0,51,B,G),t(R,We,-16,B*.62,0,2,3,G),t(R,Cn,-17,B*.62,0,2,6,14);for(let U of[-1,1])t(R,ci,-17,B*.62,U*(G/2-6),2,7,4);t(R,N,-16,B*.24,0,2,4,G-8),n(R,0),u.push([S,953,M,C,.97])}n(l,0),Rn(o,u);let d=e(o);t(d,3493475,1036,12,Oe,10,285,280);for(let y=-6;y<=6;y++)t(d,5334914,1030,12,Oe+y*21,2,282,1);t(d,dr,1028,85,Oe,3,21,279),n(d,0);let f=e(o,1750,0,565);f.rotation.y=Math.PI;let p=e(f);t(p,We,980,-57,Oe,105,8,218),t(p,ci,978,-52,Oe,106,4,220);for(let y of[-1,1]){let M=Oe+y*84;t(p,xt,985,-95,M,86,68,48);for(let C=0;C<3;C++)t(p,Ui,941,-73-C*22,M,2,20,46),t(p,Cn,939,-67-C*22,M,2,3,22)}for(let[y,M]of[[Oe,102],[Oe-88,65]])t(p,We,985,-34,y,6,34,9),t(p,We,980,-48,y,27,3,42),t(p,Cn,973,0,y,9,66,M),t(p,1323841,968,0,y,2,59,M-6),t(p,zt,966,17,y,2,2,M-7);for(let y=0;y<5;y++)t(p,xt,966,6-y*6,Oe-89,2,2,44),t(p,dr,964,6-y*6,Oe-97+y*2,2,2,28+y*4);t(p,We,945,-48,Oe,21,3,60);for(let y=0;y<5;y++)for(let M=0;M<13;M++)t(p,y===4?Ui:xt,937+y*3.7,-46,Oe-25+M*4.1,3,1.5,3.5);t(p,xt,945,-48,Oe+47,22,2,21),t(p,ci,945,-45,Oe+47,11,4,7),t(p,We,957,-42,Oe+82,38,16,34),t(p,xt,957,-32,Oe+82,37,4,32),t(p,Cn,954,-29,Oe+82,23,3,19),n(p,0),Rn(o,[["03  CONTROL",1026,85,Oe,2]]),Rn(f,[["DOOR",964,23,Oe-88,1.15]]);let m=Rn(f,[["LASER   MM",964,23,Oe,1.1]]),g=Rn(f,[["DEPTH   CM",964,23,Oe,1.1]]),x=t(f,xt,954,-26,Oe+82,17,4,13,0,"lit"),b=t(f,Aa,964,10,Oe-88,2,5,43,0,"lit"),A=e(f,964,-20,Oe);A.rotation.y=-Math.PI/2,A.scale.setScalar(3);let w=s(A);return(y,M,C,S)=>{if(o.visible=M,!!M){for(let R in h)h[R].visible=An(y,R)==="shelf";b.userData.c=C?qn:Aa,x.userData.c=S.beamOn?16730169:xt,m.visible=!S.water,g.visible=!!S.water,w(S.reading)}}}function $u(i,{group:e,box:t,batchMarks:n}){let r=e(i),s=e(i);t(r,6453129,537,Ne-.9,45,270,2,548,0,"floor");let o=e(r);t(o,Pn,537,154,45,270,8,548);for(let x of[-227,316])t(o,Pn,536,12,x,267,288,6),t(o,xt,536,-91,x,267,80,9),t(o,zt,536,-48,x,267,6,10),t(o,We,536,-124,x,267,11,11);for(let[x,b,A]of[[411,-227,127.5],[411,297.5,316],[660,-227,-202.5],[660,-32.5,316]]){let w=(b+A)/2,y=A-b;t(o,Pn,x,12,w,9,288,y),t(o,xt,x,-91,w,11,80,y),t(o,zt,x,-48,w,12,6,y),t(o,We,x,-124,w,13,11,y)}t(o,Pn,411,128,212.5,9,54,170),t(o,We,410,105,212.5,18,10,183);for(let x of[128,297])t(o,We,410,-13,x,18,232,9);for(let x of[-159,-27,105,237])t(o,xt,536,147,x,104,4,49),t(o,14219007,536,144,x,98,3,43);t(o,zt,535,Ne+.22,47,7,.2,335),t(o,zt,468,Ne+.22,212.5,135,.2,7),t(o,zt,601,Ne+.22,-117.5,129,.2,7),t(o,We,651,34,212,6,39,132),t(o,We,420,34,-117,7,39,134),n(o,0),Rn(r,[["< EXIT",647,34,212,2.65],["< VAULT",425,34,-117,2.5,-1]]);let a=e(s),c=e(s),l=je.door.x,u=je.door.z;t(a,Pn,l,128,u,12,55,174),t(a,We,l,102,u,19,10,182);for(let x of[-1,1])t(a,We,l,-14,u+x*85,21,234,8),t(a,Cn,l+x*21,116,u,4,23,158),t(c,16499532,l+x*16,32,u+49,4,38,36),t(c,Cn,l+x*16,32,u-19,4,38,99);n(a,0);let h=[],d=[];for(let x of[-1,1]){let b=l-19*x;d.push(["01 BEAM OFF",l-24*x,116,u,1.85,x]),h.push(["RADIATION",b,40,u-19,1.37,x],["RESTRICTED",b,24,u-19,1.37,x]);let A=[],w=(C,S)=>[b,32+S*Math.sin(C),u+49+x*S*Math.cos(C)];for(let C=0;C<48;C++){let S=C*Math.PI/24,R=(C+1)*Math.PI/24;A.push(...w(S,0),...w(S,2.5),...w(R,2.5)),!(C%16>=8)&&A.push(...w(S,4),...w(S,15),...w(R,15),...w(S,4),...w(R,15),...w(R,4))}let y=new _t;y.setAttribute("position",new Je(A,3)),y.computeVertexNormals();let M=new $t(y,null);M.userData={c:Cn},c.add(M)}let f=e(s,l,-14,u);t(f,Ui,0,0,0,14,232,170),t(f,zt,0,-41,0,15,38,170),t(f,xt,0,-94,0,15,44,170);let p=Rn(s,d),m=Rn(s,d.map(([,...x])=>["01 BEAM ON",...x]));m.userData.c=16737886,Rn(c,h);let g=t(s,Aa,l,100,u,49,5,56,0,"lit");return(x,b,A)=>{r.visible=b||x,m.visible=!!A,p.visible=!A,g.userData.c=A?16730169:x?qn:Aa,f.position.z=u+(x?172:0),c.position.z=x?172:0}}function Zu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new _t,l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in s){let h=ju(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let m=0;m<o[u].length;++m)f.push(o[u][m][d]);let p=ju(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function ju(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Lt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){let m=u.getComponent(d,p);a.setComponent(d+h,p,m)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var rs=new v;function cn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;rs.copy(e),rs[n]=0,rs.normalize();let l=.5*o/(o+a),u=1-rs.angleTo(i)/c;return Math.sign(rs[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Ea=class i extends Si{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new v,l=new v,u=new v(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,m=new v,g=.5/o;for(let x=0,b=0;x<h.length;x+=3,b+=2)switch(c.fromArray(h,x),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[x+0]=u.x*Math.sign(c.x)+l.x*s,h[x+1]=u.y*Math.sign(c.y)+l.y*s,h[x+2]=u.z*Math.sign(c.z)+l.z*s,d[x+0]=l.x,d[x+1]=l.y,d[x+2]=l.z,Math.floor(x/p)){case 0:m.set(1,0,0),f[b+0]=cn(m,l,"z","y",s,n),f[b+1]=1-cn(m,l,"y","z",s,t);break;case 1:m.set(-1,0,0),f[b+0]=1-cn(m,l,"z","y",s,n),f[b+1]=1-cn(m,l,"y","z",s,t);break;case 2:m.set(0,1,0),f[b+0]=1-cn(m,l,"x","z",s,e),f[b+1]=cn(m,l,"z","x",s,n);break;case 3:m.set(0,-1,0),f[b+0]=1-cn(m,l,"x","z",s,e),f[b+1]=1-cn(m,l,"z","x",s,n);break;case 4:m.set(0,0,1),f[b+0]=1-cn(m,l,"x","y",s,e),f[b+1]=1-cn(m,l,"y","x",s,t);break;case 5:m.set(0,0,-1),f[b+0]=cn(m,l,"x","y",s,e),f[b+1]=1-cn(m,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ke=15068402,Be=10202811,ut=6583682,he=2635847,it=1055526,Vt=1478299,Bi=5373935,Ca=Math.PI,Ni=Ca/2,Xl=new Map;function Se(i,e=0,t=0,n=0){let r=new tr;return i.add(r),r.position.set(e,t,n),r}function ui(i,e,t,n,r,s,o,a){let c=e+":"+t;Xl.has(c)||Xl.set(c,e==="cyl"?new Pr(...t):e==="round"?new Ea(...t):e==="box"?new Si(...t):e==="sphere"?new Lr(...t):new Fr(...t));let l=new $t(Xl.get(c),null);return l.userData={c:n,tag:a},i.add(l),l.position.set(r,s,o),l}function E(i,e,t,n,r,s,o,a,c=0,l){return ui(i,c?"round":"box",c?[s,o,a,c>=5?3:1,c]:[s,o,a],e,t,n,r,l)}function ue(i,e,t,n,r,s,o,a="y",c=s,l){let u=ui(i,"cyl",[c,s,o,s>18?64:24],e,t,n,r,l);return a==="z"&&(u.rotation.x=Ni),a==="x"&&(u.rotation.z=-Ni),u}function Yl(i,e,t,n,r,s,o,a="z"){let c=ui(i,"torus",[s,o,8,80],e,t,n,r);return a==="y"&&(c.rotation.x=Ni),c}var ss=(i,e)=>{i.matrixAutoUpdate=!1,i.matrix.copy(e),i.matrixWorldNeedsUpdate=!0};function In(i,e){let t=new Map;for(let n of i.children.slice(e))n.updateMatrixWorld(!0),n.traverse(r=>{if(!r.isMesh)return;let{c:s}=r.userData;t.has(s)||t.set(s,[]),t.get(s).push(r.geometry.clone().applyMatrix4(r.matrixWorld))}),n.removeFromParent();for(let[n,r]of t){let s=new $t(Zu(r),null);s.userData.c=n,i.add(s)}}function pm(i){E(i,5399671,0,Ne-1,60,850,2,950,0,"floor");let e=Se(i);E(e,8623527,0,185,97,810,8,796);for(let a=-3;a<=3;a++){E(e,ut,a*108,180,97,1,2,796),E(e,ut,0,180,97+a*108,810,2,1);for(let c of[-140,95,328])E(e,he,a*108+45,179,c,42,3,95),E(e,14022655,a*108+45,177,c,38,2,91)}In(e,0);let t,n,r,s=[];for(let a=0;a<4;a++){let c=Se(i);c.rotation.y=a*Ni;let l=[300,405,495,405][a];s.push([c,l]),a===3?(E(c,2569800,-186.25,55,-l-3,627.5,420,5),E(c,2569800,398.75,55,-l-3,202.5,420,5)):E(c,2569800,0,55,-l-3,1e3,420,5);for(let u=-6;u<=6;u++){let h=u*85;if(a===3&&(u===2||u===3)){E(c,5465976,h,166,-l,85,120,1);continue}E(c,7506331,h,53,-l,84.4,350,1),E(c,4215913,h,-70,-l+1,84.5,99,2),E(c,he,h,-124,-l+2,85,11,3),E(c,11255499,h,151,-l+1,85,2,2),E(c,Be,h,-19,-l+2,85,3,2),E(c,Vt,h,105,-l+1,85,5,1),Math.abs(u)%3===2&&(E(c,he,h,55,-l+1,6,142,2),E(c,14744319,h,56,-l+2.1,2.8,136,.4,0,"lit"))}for(let u of[-85,85]){E(c,he,u,125,-l+2,57,16,2);for(let h=-2;h<=2;h++)E(c,ut,u,125+h*3,-l+3,55,1,1);E(c,Ke,u,-48,-l+3,26,10,2);for(let h=-1;h<=1;h++)E(c,he,u+8*h,-48,-l+4,5,6,2)}if(a===0||a===2){for(let u of[-310,-255,-200]){E(c,2570054,u,-83,-l+29,55,92,54);for(let h of[-106,-72,-48])E(c,h===-48?Be:7440797,u,h,-l+57,54,h===-106?42:22,2),E(c,it,u,h+6,-l+59,23,2,3);E(c,Ke,u,-35,-l+31,55,4,60),E(c,he,u,40,-l+4,53,80,6),E(c,4547697,u,40,-l+9,52,78,5),E(c,Be,u,8,-l+13,24,2,3)}E(c,it,-238,-31,-l+24,9,8,16),E(c,he,-238,-8,-l+19,42,29,4),E(c,1520963,-238,-8,-l+22,39,26,2);for(let u=0;u<4;u++)E(c,Vt,-248+u*2,-2-u*4,-l+24,12+u*4,1,1)}In(c,0),a===3&&(r=Se(c),E(r,it,212.5,-12,-l+1,172,236,2),E(r,Be,212.5,108,-l+5,185,9,12),t=Se(r,0,0,-l+9),E(t,he,212.5,-12,0,170,232,8),E(t,9151925,212.5,-10,5,165,220,2),E(t,Vt,212.5,42,7,165,10,2),E(t,ut,212.5,-97,7,165,46,2),E(t,it,145,-13,9,5,42,5,1),E(r,he,212.5,123,-l+4,48,14,8),n=E(r,Bi,212.5,123,-l+9,40,7,2,0,"lit")),E(c,it,0,0,-l+3,12,23,5,1),E(c,4784025,0,0,-l+6,6,1.2,1,0,"lit"),E(c,4784025,0,0,-l+6,1.2,6,1,0,"lit")}ue(i,2635847,0,Ne+.2,0,178,.6),ue(i,6781320,0,Ne+.55,0,176,.4),ue(i,5333362,0,Ne+.8,0,173,.3);for(let a of[132,133,164,170])Yl(i,a===133?Be:he,0,Ne+1,0,a,.26,"y");let o=i.children.length;for(let a=0;a<120;a++){let c=Se(i);c.rotation.y=a*Ca/60,E(c,a%5?ut:Be,0,Ne+1.1,167,.45,.1,a%5?1.7:4)}return In(i,o),(a,c,l)=>{r.visible=!l,e.visible=a.y<176&&(l||Math.abs(a.x)<405)&&a.z>-300&&a.z<495;for(let[u,h]of s)u.visible=a.x*Math.sin(u.rotation.y)+a.z*Math.cos(u.rotation.y)>-h;t.position.x=c?172:0,n.userData.c=c?16759908:Bi}}function mm(i){let e=Se(i);E(e,he,0,-119,-156,171,20,118,6),E(e,Be,0,-45,-162,164,142,98,16),E(e,Ke,0,0,-175,155,194,81,24);for(let d of[-1,1]){E(e,ut,d*80,-62,-162,5,70,69,2);for(let f=0;f<12;f++)E(e,he,d*83,-90+f*3,-160,1,1.2,49)}ue(e,he,0,0,-132,105,31,"z");let t=Se(i);ue(t,ut,0,0,-111,112,30,"z",115),ue(t,Ke,0,0,-93,115,9,"z",114),ue(t,Be,0,0,-87,114,4,"z",111),ue(t,Ke,0,0,-83,111,5,"z",106),ue(t,he,0,0,-80,93,2,"z"),Yl(t,3658959,0,0,-78.6,92,1),ue(t,5532025,0,0,-78,89,3,"z",87),ue(t,3557720,0,0,-76,79,3,"z"),ue(t,2176067,0,0,-74,60,3,"z"),Yl(t,ut,0,0,-72,53,.6);let n=t.children.length;for(let d=0;d<72;d++){let f=Se(t);f.rotation.z=d*Ca/36,E(f,d%3?Be:he,0,100,-80.1,d%3?.43:1,.5+(d%3?2:5),1)}In(t,n),E(t,Be,0,-86,-75,74,38,27,10),E(t,Ke,0,-84,-70,67,35,28,8),E(t,ut,0,-85,-55,45,12,3,1);for(let d=-1;d<=1;d++)E(t,it,0,-85+d*3,-53,39,1,1);E(t,Be,0,73,-60,78,81,52,15),E(t,Ke,0,93,-38,80,53,130,15),E(t,12109777,0,83,-22,81,39,100,12),E(t,he,0,79,-23,79,36,96,10),E(t,Ke,0,98,-13,82,42,102,14),E(t,Ke,0,90,1,82,52,78,14),E(t,Be,0,83,1,83,40,79,12),E(t,Ke,0,85,2,83.4,38,79,12),E(t,he,0,89,40.8,49,20,3,1.4),E(t,1187626,0,89,42.4,45,17,.7),E(t,Bi,0,76.7,41.7,33,.9,.6,0,"lit");for(let d of[-1,1]){E(t,he,d*41.6,87,1,1.5,17,34,.7),E(t,Vt,d*42.45,87,1,.4,14,31);for(let f=0;f<7;f++)E(t,Be,d*42.7,87,-10+f*3.3,.4,9,.65);for(let f=0;f<10;f++)E(t,ut,d*40,96,-47+f*2,.7,11,.85);ue(t,he,d*30,84,40,2,2,"z")}for(let d=0;d<3;d++)E(t,Bi,-14+d*14,91,42.9,8,1,.2,0,"lit"),E(t,Be,-14+d*14,86,42.9,5,1.1,.2);ue(t,he,0,67,0,34,8,"y",38),ue(t,Be,0,63,0,33,4);let r=t.children.slice(t.children.findIndex(d=>d.position.y===73)),s=Se(i);ue(s,Ke,0,58,0,30,8,"y",33),ue(s,ut,0,53,0,28,3),ue(s,it,0,50,0,26,4),ue(s,9149604,0,48,0,22,1),E(s,it,0,47.3,0,21,.8,21);let o=s.children.length;for(let d=0;d<36;d++){let f=Se(s);f.rotation.y=d*Ca/18,E(f,d===0?Vt:ut,0,57,31.5,d===0?2.7:.65,d%3?2:5,1)}In(s,o);let a=E(s,16772527,0,46.8,0,5,.2,5,0,"lit"),c=Se(i),l=["y1","y2","x1","x2"].map((d,f)=>{let p=f>1,m=p?36:29,g=f%2?1:-1,x=E(c,p?7639464:11848413,0,100-m,0,p?12:32,5,p?32:12,.3);return b=>{x.position[p?"x":"z"]=(p?1:-1)*(b[d]*m/100+g*6)}}),u=At.flatMap(([d,f],p)=>[0,1].map(m=>{let g=E(c,m?6998978:13940862,0,57,-(d+f)*.215,12,5,(f-d)*.43-.015);return x=>{g.position.x=x.leaves[p][m]*.43+(m?6:-6)}}));function h(d){s.visible=!d.cut;for(let f of r)f.visible=!d.cut;if(c.visible=!!d.cut,d.cut){ss(c,Ot(d));for(let f of[...l,...u])f(d)}}return{g:t,col:s,lamp:a,cut:h}}function ql(i,e){let t=e==="tube",n=e==="mv",r=Se(i);r.rotation.z=n?0:t?-Ni:Ni;let s=t?100:50;E(r,ut,0,-75,-71,28,31,18,5);let o=Se(r);E(o,he,0,-78,-46,13,15,54,4),E(o,Be,0,-78,-49,15,16,42,3);let a=Se(r);return E(a,Ke,0,-78,-22,12,12,49,3),ue(a,ut,0,-78,-4,9,15,"x"),ue(a,he,0,-78,-4,6,16,"x"),E(a,Be,0,(-78-s)/2,-4,11,Math.abs(78-s),11,3),t?(E(a,Ke,0,-107,0,34,24,37,7),E(a,he,0,-95,0,26,6,24,2),ue(a,ut,0,-91,0,9,5),E(a,it,0,-88,0,12,2,12)):(E(a,ut,0,-57,0,51,9,47,4),E(a,Ke,0,-53.5,0,55,7,51,3),E(a,it,0,-50,0,47,.5,43),E(a,3754844,0,-49.7,0,44,.3,40),E(a,Vt,0,-53,25.5,26,1.4,.5)),c=>{a.position.z=-49*(1-c),o.position.z=-21*(1-c),a.position.y=(t?9:-14)*(1-c)}}function Ju(i){let e=new _t,t=new Lt(new Float32Array(522),3).setUsage(Hn),n=new Lt(new Float32Array(t.array.length),3);for(let a=0;a<n.count;a++)n.setZ(a,1);e.setAttribute("position",t),e.setAttribute("normal",n);let r=new $t(e,null);r.userData={c:Bi,tag:"lit"},r.position.set(0,5,2.72),i.add(r);let s=[[0,2,1.8,.36],[.86,1,.36,1.9],[.86,-1,.36,1.9],[0,-2,1.8,.36],[-.86,-1,.36,1.9],[-.86,1,.36,1.9],[0,0,1.8,.36]],o=[63,6,91,79,102,109,125,7,127,111];return a=>{let c=Number.isFinite(a)?a.toFixed(a>=999.95?0:1):"";if(r.name===c)return;r.name=c,t.array.fill(0);let l=0;function u(h,d,f,p){for(let[m,g]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])t.setXYZ(l++,h+m*f/2,d+g*p/2,0)}if(c){let h=c.replace(".","").padStart(4);for(let d=0;d<4;d++){let f=[-4.2,-1.6,1,4.2][d];s.forEach(([p,m,g,x],b)=>{o[h[d]]&1<<b&&u(f+p,m,g,x)})}c.includes(".")&&u(2.6,-2,.53,.53)}t.needsUpdate=!0}}function gm(i){let[e,t,n]=Li;E(i,he,(e-25)/2,-99,n,-25-e,5,7),ue(i,Be,e,-60,n,1.9,82),ue(i,he,e,-26,n,2.7,14);let r=Se(i);E(r,he,0,0,0,15,24,4,1.5),E(r,4413803,0,0,1.85,13.8,22.5,1,.45),E(r,it,0,5,2.4,11.8,8,.4);for(let s of[-1,1])E(r,Vt,s*3,-3,2.6,5,4.2,.8),E(r,Ke,s*3,-3,3.05,2.5,.45,.12);return E(r,Ke,3,-3,3.05,.45,2.5,.12),E(r,Bi,0,-8,2.6,10.5,2,.6),In(r,2),r.position.set(e,t,n),r.rotation.set(-.55,-1.05,0,"YXZ"),Ju(r)}function xm(i){let e=Se(i),t=Se(e),n=Se(i),r=gm(e);ue(e,he,0,-126,115,40,6),E(e,Be,0,-119,115,64,13,71,6),E(e,Ke,0,-99,115,54,38,57,8),E(e,ut,0,-80,115,51,5,54,2);let s=E(e,8821417,0,0,115,43,1,47);E(t,he,0,-25,115,47,24,56,4),E(t,Ke,0,-18,115,56,21,68,6),E(t,ut,0,-8,115,51,6,65,2);for(let l of[-1,1]){E(t,he,l*28,-17,115,2,10,41,.9),E(t,Vt,l*29,-17,115,.8,7,19);for(let u=0;u<4;u++)E(t,Be,l*29.2,-17,126+u*2,.85,3,.8)}E(n,1121319,0,-2.6,52,52,4.8,228,1.7),E(n,3294034,0,-.45,52,51.8,.9,227,.4);let o=Se(n),a=Se(n);for(let l of[-1,1]){for(let u of Ii)E(o,Be,l*24,.06,u,2.7,.08,.5);E(a,16758094,l*24,.25,0,4.2,.4,1.8)}In(o,0),In(a,0);for(let l of[-1,1]){E(n,Be,l*26,-2,77,.25,1.4,170);for(let u=0;u<16;u++)E(n,it,l*26.2,-2,5+u*10,.3,1,2.8);E(n,Vt,l*24,.01,58,.3,.05,204)}function c(l){e.rotation.y=l.rot*ie,t.position.y=l.z,s.scale.y=l.z+65,s.position.y=-80+s.scale.y/2,a.visible=ct(l)&&Ii.includes(-l.objects.water.y),a.visible&&(a.position.z=-l.objects.water.y),ss(n,vn(l))}return{updateTable:c,indicate:r}}function vm(i){let e=Se(i);E(e,Be,15,33,0,2.5,2,43),E(e,he,15,17,0,1,32,1),E(e,ut,15,17,21.5,1.2,34,.7);let t=Se(e,15);E(t,Vt,0,0,0,3,1.3,2),E(t,Be,-3.5,0,0,7,.6,.7),ue(t,Vt,-7.4,0,0,.7,1,"x"),E(t,16763507,1,0,22,3.4,.5,.6),E(e,he,15,35,19,9,5,5,.45),E(e,it,14,35,21.54,5,2.6,.12);let n=E(e,ut,14,35,21.64,4,.65,.12);ue(e,Be,18,35,21.6,.75,.4,"z");let r=Se(e),s=ue(r,it,16,0,0,.25,1),o=new wi([[16,34,0],[16,36,3],[16,36,10],[17,39,17],[18,39,23],[18,35.5,24.5],[18,35,22.5]].map(c=>new v(...c))),a=new $t(new nr(o,24,.25,6),null);return a.userData={c:it},r.add(a),ue(r,Vt,18,35,22.3,.45,1.6,"z"),c=>{let{water:l,chamber:u}=c.objects;if(e.visible=ct(c),!e.visible||(t.visible=!!u?.mounted,r.visible=t.visible&&u.connected,n.userData.c=r.visible?Bi:16756307,!t.visible))return;let h=u.h+Pe.chamber[4]-l.h;t.position.y=h,s.position.y=(34+h)/2,s.scale.y=34-h}}function ym(i){let e=new _t,t=new Lt(new Float32Array(144),3).setUsage(Hn);e.setAttribute("position",t);let n=new $t(e,null);n.userData={c:4375779,tag:"water"},i.add(n);let r;return s=>{if(n.visible=$e(s)&&Ue(s)>0,!n.visible)return;let o=s.objects.water,a=[o.fill,o.riseX,o.riseY].join();if(a===r)return;r=a;let c=Vc(o),l=c.map(f=>[f.x,bt+f.h,f.z]),u=c.map(f=>[f.x,bt,f.z]),h=0,d=(f,p,m)=>{t.setXYZ(h++,...f),t.setXYZ(h++,...p),t.setXYZ(h++,...m)};for(let f=0;f<c.length;f++){let p=(f+1)%c.length;f>=2&&(d(l[0],l[f-1],l[f]),d(u[0],u[f],u[f-1])),d(u[f],u[p],l[p]),d(u[f],l[p],l[f])}for(;h<t.count;)t.setXYZ(h++,...u[0]);t.needsUpdate=!0,e.computeVertexNormals(),e.attributes.normal.setUsage(Hn)}}function _m(i){let e=Se(i),t=Se(e,...ra);ui(t,"cyl",[3.7,3.7,1,48],he,0,-.6,0),ui(t,"cyl",[3.2,3.2,.15,48],10145651,0,-.05,0),ue(t,it,0,.04,0,1,.06),ue(t,10145651,0,.075,0,.89,.025);for(let s of[-1,1])E(t,he,s*2.5,.05,0,1.4,.04,.065),E(t,he,0,.05,s*2.5,.065,.04,1.4);let n=ui(t,"sphere",[.7,24,12],16318418,0,.11,0);n.scale.y=.32;let r=[];for(let s of[-20,20])for(let o of[-20,20]){let a=ue(e,he,s,0,o,.95,1);r.push(a)}return s=>{if(e.visible=ct(s),!e.visible)return;let o=s.objects.water;n.position.x=.55*o.riseX,n.position.z=-.55*o.riseY;let a=Ei(o);for(let c of r){let{x:l,z:u}=c.position,h=bt-(bt+l*a.x+u*a.z)/a.y;c.scale.y=.45-h,c.position.y=h+c.scale.y/2}}}function bm(i){let e=Se(i),t=12355071;E(e,he,-20.7,32,0,2.6,1.9,2.8),E(e,Be,-20.7,33.7,0,1.3,3.6,1.6);let n=ue(e,he,0,or,0,.26,1,"x"),r=Se(e,0,or);ue(r,Ke,-1.35,0,0,.43,1.8,"x"),ue(r,t,-2.25,0,0,.48,.4,"x"),ui(r,"sphere",[.65,16,10],t,0,0,0,"lit"),ue(e,it,-21.55,or,0,.42,.6,"x");let s=Se(e);ue(s,t,-22.4,or,0,.52,1.4,"x");let o=new wi([[-23,35,0],[-25,34,0],[-25,29,0],[-23,29,0],[-22,32,0]].map(c=>new v(...c))),a=new $t(new nr(o,16,.21,6),null);return a.userData={c:it},s.add(a),c=>{let l=c.objects.water?.detector;e.visible=!!l,l&&(e.position.z=-l.y,r.position.x=l.x,n.scale.y=l.x+20.7,n.position.x=(l.x-20.7)/2,s.visible=l.connected)}}function Ku(i){E(i,9284284,0,5,0,10,10,10,.4,"glass"),ui(i,"sphere",[.45,16,12],11582148,0,5,0);for(let e=0;e<2;e++){let t=Se(i,0,5,0);t.rotation.y=e*Ni,E(t,he,0,0,5,.07,9,.05),E(t,he,0,0,5,9,.07,.05)}}function Mm(i){let e={};for(let f in Pe)e[f]=Se(i);let{slabs:t,bb:n,chamber:r,water:s,ruler:o}=e;for(let f=0;f<5;f++)E(t,f%2?13031906:15265521,0,1+f*2,0,30,1.99,30,.19,"target"),E(t,Vt,0,1+f*2,15,.3,1.8,.08);Ku(n);let a=E(s,Ke,0,.5,0,42,1,42),c=_m(s),l=ym(s),u=vm(s),h=bm(s),d=E(s,4375779,0,Pe.water[4]-Ge/2,0,Tn,Ge,Tn,0,"water");for(let f of[-1,1]){E(s,Be,f*20.8,16.3,f*20.8,.6,31.4,.6),E(s,Be,f*20.8,16.3,-f*20.8,.6,31.4,.6),E(s,Ke,f*20.8,31.7,0,.6,.6,42),E(s,Ke,0,31.7,f*20.8,42,.6,.6);for(let p=0;p<30;p++)E(s,it,18,1+p,f*20.55,p%5?.7:1.5,.12,.1)}ue(r,it,0,.4,0,.32,4,"x"),ue(r,Ke,5,.4,0,.4,6,"x"),ue(r,Vt,2,.4,0,.42,.5,"x"),ue(r,he,11.5,.4,0,.16,7,"x"),E(o,16764513,0,.15,0,30,.3,3,0,"target");for(let f=0;f<301;f++)E(o,it,-15+f*.1,.31,-1,.034,.025,f%10?f%5?.5:.8:1.5);return In(o,1),f=>{let p=Ue(f);a.scale.y=ct(f)?.55:1,a.position.y=bt-a.scale.y/2,c(f),l(f),d.visible=p>0&&!$e(f),d.scale.y=p/Ge,d.position.y=1+p/2,u(f),h(f);for(let m in e)e[m].visible=!!f.objects[m],f.objects[m]&&ss(e[m],Tt(f,m))}}function Qu(){let i=new tr,e=Se(i),t={group:Se,box:E,batchMarks:In,phantom:Ku,display:Ju},n=Se(i),r=$u(n,t),s=Yu(n,t),o=pm(e),{g:a,col:c,lamp:l,cut:u}=mm(e),h=ql(a,"mv"),d=ql(a,"tube"),f=ql(a,"panel"),p=Se(e),{updateTable:m,indicate:g}=xm(p),x=Mm(p);return{root:i,setup:p,indicate:g,update(b,A,w,y,M=!1,C=!1,S={}){let R=A.x<ht,N=C&&M&&Qc(A);e.visible=!C||R||N,n.visible=C,C&&(r(M,R,S.beamOn),s(S.inventory??b,!R||N,M,S),n.updateMatrixWorld()),e.visible&&(o(A,M,C),u(b),ss(a,rr(b)),ss(c,Ot(b)),l.visible=b.light,l.scale.set((b.x2-b.x1)*.532/5,1,(b.y2-b.y1)*.532/5),l.position.set((b.x2+b.x1)*.266,46.8,-(b.y2+b.y1)*.266),h(w),d(y),f(y),m(b),x(b),e.updateMatrixWorld(!0))}}}var Dn=(...i)=>new v(...i),ef={floor:1,lit:2,water:3,glass:4,target:5},$l=i=>Math.max(0,Math.min(1,i));function tf(i,e){let t=i.getContext("2d"),n=Qu(),r=new Cr(33,1,1,2400),s=document.createElement("canvas");s.id="vaultGL",s.setAttribute("aria-hidden","true"),i.before(s);let o=new Set;n.root.traverse(I=>{I.isMesh&&o.add(I.geometry)});let a={lighting:1,geometries:o.size,profile:"standard",enabled:!1},c=null,l=!1;function u(){l=!0,c=null,h("cpu"),e()}function h(I){a.gpu=null;let F=I==="smooth";if(I!=="cpu"&&!l&&c?.smooth!==F){let Ee=s.cloneNode(!1),pe;try{if(pe=Ee.getContext("webgl2",{alpha:!1,antialias:F,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0}),!pe)throw new Error("WebGL 2 unavailable");let j=qu(pe,n,ef,a),J=pe.getContextAttributes().antialias;s.removeEventListener("webglcontextlost",u),s.replaceWith(Ee),s=Ee,s.addEventListener("webglcontextlost",u),c?.gl.getExtension("WEBGL_lose_context")?.loseContext(),c={...j,gl:pe,smooth:F,aa:J}}catch(j){pe?.getExtension("WEBGL_lose_context")?.loseContext(),l=!c,console.warn("Unable to initialize requested WebGL mode.",j)}}s.hidden=I==="cpu"||!c,i.dataset.renderer=s.hidden?"CPU":c.aa?"WebGL 2 + AA":"WebGL 2"}h("auto");let d,f,p,m,g,x,b,A,w,y,M=new Float32Array(3e4),C=new Me,S,R=r.position;function N(I,F){if(!(I===f&&F===p&&(s.hidden?y:!y))){if(f=i.width=I,p=i.height=F,!s.hidden){s.width=I,s.height=F,y=w=d=g=b=A=x=null;return}y=t.createImageData(I,F),w=y.data,d=new Uint8Array(I*F),g=new Float32Array(I*F),b=new Uint32Array(I*F),A=new Uint8Array(I*F),x=new Float32Array(I*F)}}let B=r.matrixWorldInverse;function G(I){let{position:F,normal:Ee}=I.geometry.attributes,pe=I.geometry.index?.array;a.calls++,a.triangles+=(pe?.length??F.count)/3,M.length<F.count*4+8&&(M=new Float32Array(F.count*4+8));let j=F.array,J=Ee.array,Y=I.matrixWorld.elements,le=C.multiplyMatrices(B,I.matrixWorld).elements,be=I.userData.c,re=ef[I.userData.tag]||0,H=M;for(let Z=0,te=0;Z<j.length;Z+=3,te+=4){let T=j[Z],L=j[Z+1],q=j[Z+2],ee=-(le[2]*T+le[6]*L+le[10]*q+le[14]);Math.abs(ee)<1e-5&&(ee=-1e-5),H[te]=f/2+m*(le[0]*T+le[4]*L+le[8]*q+le[12])/ee,H[te+1]=p/2-m*(le[1]*T+le[5]*L+le[9]*q+le[13])/ee,H[te+2]=1/ee,T=J[Z],L=J[Z+1],q=J[Z+2];let ne=Y[0]*T+Y[4]*L+Y[8]*q,we=Y[1]*T+Y[5]*L+Y[9]*q,ze=Y[2]*T+Y[6]*L+Y[10]*q,Ce=1/(Math.sqrt(ne*ne+we*we+ze*ze)||1);ne*=Ce,we*=Ce,ze*=Ce;let ve=Math.max(0,-.45*ne+.81*we+.37*ze),ye=Math.max(0,.7*ne+.44*we-.55*ze),nt=Math.max(0,-.65*ne+.62*we+.44*ze);H[te+3]=re===2?1:.64+.115*we+.35*ve+.27*ye+.26*nt**20}let me=pe?pe.length:F.count;for(let Z=0;Z<me;Z+=3){let te=pe?pe[Z]*4:Z*4,T=pe?pe[Z+1]*4:te+4,L=pe?pe[Z+2]*4:T+4;if(se(te)&&se(T)&&se(L))continue;let q=te/4*3,ee=T/4*3,ne=L/4*3,we=j[ee]-j[q],ze=j[ee+1]-j[q+1],Ce=j[ee+2]-j[q+2],ve=j[ne]-j[q],ye=j[ne+1]-j[q+1],nt=j[ne+2]-j[q+2],Ye=ze*nt-Ce*ye,rt=Ce*ve-we*nt,Pt=we*ye-ze*ve,Xt=Math.abs(Y[0]*Ye+Y[4]*rt+Y[8]*Pt),dt=Math.abs(Y[1]*Ye+Y[5]*rt+Y[9]*Pt),It=Math.abs(Y[2]*Ye+Y[6]*rt+Y[10]*Pt),yt=Xt>100*(dt+It)?1:dt>100*(Xt+It)?2:It>100*(Xt+dt)?3:0;if(!se(te)&&!se(T)&&!se(L)){De(te,T,L,yt);continue}let ce=[],Le=F.count*4;for(let[Te,st]of[[te,T],[T,L],[L,te]]){if(se(Te)||ce.push(Te),se(Te)===se(st))continue;let Dt=1/H[Te+2],Un=1/H[st+2],rn=(1-Dt)/(Un-Dt);H[Le]=H[Te]*Dt*(1-rn)+H[st]*Un*rn,H[Le+1]=H[Te+1]*Dt*(1-rn)+H[st+1]*Un*rn,H[Le+2]=1,H[Le+3]=H[Te+3]*(1-rn)+H[st+3]*rn,ce.push(Le),Le+=4}for(let Te=2;Te<ce.length;Te++)De(ce[0],ce[Te-1],ce[Te],yt)}function se(Z){return H[Z+2]<0||H[Z+2]>1}function De(Z,te,T,L){let q=H[Z],ee=H[Z+1],ne=H[te],we=H[te+1],ze=H[T],Ce=H[T+1],ve=(ze-q)*(we-ee)-(Ce-ee)*(ne-q);if(ve<=1e-5)return;let ye=Math.max(0,Math.ceil(Math.min(q,ne,ze))),nt=Math.min(f-1,Math.max(q,ne,ze)),Ye=Math.max(0,Math.ceil(Math.min(ee,we,Ce))),rt=Math.min(p-1,Math.max(ee,we,Ce));if(ye>nt||Ye>rt)return;let Pt=(ee-Ce)/ve,Xt=(we-ee)/ve,dt=(ze-q)/ve,It=(q-ne)/ve,yt=H[Z+2],ce=H[te+2]-yt,Le=H[T+2]-yt,Te=H[Z+3],st=H[te+3]-Te,Dt=H[T+3]-Te;for(let Un=Ye;Un<=rt;Un++){let rn=Pt*(ye-q)+dt*(Un-ee),gr=Xt*(ye-q)+It*(Un-ee),mi=Un*f+ye;for(let rc=ye;rc<=nt;rc++,mi++,rn+=Pt,gr+=Xt){if(rn<-1e-5||gr<-1e-5||rn+gr>1.00001)continue;let sc=yt+ce*rn+Le*gr;sc<=g[mi]||(g[mi]=sc,g!==oe&&(d[mi]=L,A[mi]=re,x[mi]=Te+st*rn+Dt*gr,b[mi]=be))}}}}let U=768,W,oe;function Ie(I,F){if(W===I)return;W=I,oe??=new Float32Array(U*U);let Ee=[f,p,m,g,B];f=p=U,m=U/.42,g=oe,oe.fill(0),B=F,n.setup.traverseVisible(pe=>{pe.isMesh&&G(pe)}),[f,p,m,g,B]=Ee}function pt(I,F){let Ee=Hr(I),{x:pe,y:j,z:J}=R,Y=S,le=Ot(I).invert().elements,be=kr(I),re=Math.min(1.5,f/1e3),H=Math.max(1,Math.round(3*re)),me=Math.round(11*re)||2,se=[H,-H,H*f,-H*f,me,-me,me*f,-me*f],De=Math.cos(I.rot*ie),Z=Math.sin(I.rot*ie);for(let te=0,T=0;te<p;te++){let L=(p/2-te)/m;for(let q=0;q<f;q++,T++){let ee=T*4,ne=g[T];if(w[ee+3]=255,!ne){w[ee]=38,w[ee+1]=51,w[ee+2]=69;continue}let we=1/ne,ze=(q-f/2)/m,Ce=pe+we*(Y[0]*ze+Y[4]*L-Y[8]),ve=j+we*(Y[1]*ze+Y[5]*L-Y[9]),ye=J+we*(Y[2]*ze+Y[6]*L-Y[10]),nt=A[T],Ye=b[T],rt=x[T]*a.lighting,Pt=0;if(!F&&nt!==2){for(let ce=0;ce<8;ce++){let Le=(g[T+se[ce]]-ne)*we*we;Le>0&&Le<60&&(Pt+=Math.min(1,Le/(ce<4?4:12))*(1-Le/60))}rt*=1-Pt*.087}if(ve<Ne+2){let ce=Ce*De-ye*Z,Le=Ce*Z+ye*De-114,Te=Ce*Ce*6e-5+(ye+119)*(ye+119)*1e-4,st=(ce*ce+Le*Le)*26e-5;if(rt*=1-.54/(1+Te*Te)-.56/(1+st*st)-.14/(1+(ce*ce+Le*Le*.1)*32e-5),rt*=1-.18*$l((Ce*Ce+ye*ye)/12e4),nt===1){let Dt=Math.min(Math.abs(Ce-Math.round(Ce/60)*60),Math.abs(ye-Math.round(ye/60)*60));rt*=1-.21*$l(1-Dt/(.25+.9*we/m))}}let Xt=ze*ze+L*L;rt*=1-.42*Xt;let dt=(Ye>>16)*rt,It=(Ye>>8&255)*rt,yt=(Ye&255)*rt;if(nt===2&&(dt=Ye>>16,It=Ye>>8&255,yt=Ye&255),nt===3||nt===4){let ce=nt===3?.56:.65;dt+=ce*74,It+=ce*36,yt+=ce*42}if(I.light){let ce=lt-(le[1]*Ce+le[5]*ve+le[9]*ye);if(ce>54&&ce<220){let Le=(le[0]*Ce+le[4]*ve+le[8]*ye)*100/ce,Te=-(le[2]*Ce+le[6]*ve+le[10]*ye)*100/ce;if(Le>=I.x1&&Le<=I.x2&&Te>=I.y1&&Te<=I.y2&&oe[Math.round(U*(.5-Te/42))*U+Math.round(U*(.5+Le/42))]*(ce-.23)<=1){let st=Math.min(59,Math.floor(Te<-10?Te+20:Te<10?30+Te*2:Te+40));if(st>=0&&Le>=I.leaves[st][0]&&Le<=I.leaves[st][1]){let Dt=Math.min(Math.abs(Le),Math.abs(Te))<Math.max(.05,.48*we/m)?.52:1;dt=(dt*.35+210)*Dt,It=(It*.32+128)*Dt,yt=(yt*.23+10)*Dt}}}}if(I.laser&&Ce<=Wn&&ve>Ne+2&&nt!==2){let ce=d[T],Le=Math.min(ce===1?1e3:Math.abs(Ce-Ee.x),ce===2?1e3:Math.abs(ve-Ee.y),ce===3?1e3:Math.abs(ye-Ee.z)),Te=Math.max(.055,we/m);if(Le<Te*5){let st=$l(1.22-Le/Te),Dt=.55/(1+2*(Le/Te)**2);dt=dt*(1-.86*st)+12*st,It+=200*(st+Dt),yt=yt*(1-.45*st)+88*(st+Dt)}}w[ee]=dt,w[ee+1]=It,w[ee+2]=yt}}t.putImageData(y,0,0)}let k=new Rr,X=new Me;function K(I){let F=I.clone().applyMatrix4(r.matrixWorldInverse);return[f/2-m*F.x/F.z,p/2+m*F.y/F.z,-F.z]}function $(I,F,Ee,pe=1,j=!1,J=!1){let Y=Wu(I,F,k.planes);if(!Y)return;let[le,be,re]=K(Y[0]),[H,me,se]=K(Y[1]);if(!s.hidden&&!J)return c.line(le,be,re,H,me,se,Ee,pe,j);let De=Math.min(2500,Math.ceil(Math.hypot(H-le,me-be)/2))||1;t.beginPath(),t.lineWidth=pe,t.strokeStyle=Ee;let Z=!1;for(let te=0;te<=De;te++){let T=te/De,L=le+(H-le)*T,q=be+(me-be)*T,ee=(1-T)/re+T/se,ne=J||ee*1.002>=g[Math.round(q)*f+Math.round(L)];ne&&Z?t.lineTo(L,q):t.moveTo(L,q),Z=ne}j&&t.setLineDash([5,5]),t.stroke(),t.setLineDash([])}function Ae(I,F,Ee,pe){t.strokeStyle="#182631",t.lineWidth=2*Ee,t.beginPath(),t.arc(I,F,6*Ee,0,Math.PI*2),t.stroke(),t.fillStyle=pe,t.beginPath(),t.arc(I,F,4.5*Ee,0,Math.PI*2),t.fill()}function Xe(I,F){if(I.laser){let{x:be,y:re,z:H}=Hr(I);for(let[me,se]of[[Dn(-405,re,H),Dn(405,re,H)],[Dn(be,re,495),Dn(be,re,-300)],[Dn(be,250,H),Dn(be,re,H)]])$(me,se,"#39ff9320",4*F),$(me,se,"#46ff9caa",1.15*F)}let Ee=Ot(I),pe=Ci(I),{distance:j}=oi(I),J=Math.min(155,j),Y=(be,re,H)=>Dn(be*H/100,100-H,-re*H/100).applyMatrix4(Ee);if(I.beam){let be=kr(I),re=[];for(let me=0;me<be.length;me++){let[se,De,Z,te]=be[me],T=be[me-1],L=be[me+1];for(let[q,ee]of[[0,se],[1,De]])(!T||T[3]!==Z||T[q]!==ee)&&re.push([ee,Z]),(!L||L[2]!==te||L[q]!==ee)&&re.push([ee,te]);$(Y(se,Z,J),Y(se,te,J),"#ffe29a",1.2*F),$(Y(De,Z,J),Y(De,te,J),"#ffe29a",1.2*F),(!T||T[3]!==Z)&&$(Y(se,Z,J),Y(De,Z,J),"#ffe29a",1.2*F),(!L||L[2]!==te)&&$(Y(se,te,J),Y(De,te,J),"#ffe29a",1.2*F)}let H=re;if(re.length>8){H=[];for(let me=0;me<8;me++){let se=me*Math.PI/4,De=([te,T])=>te*Math.cos(se)+T*Math.sin(se),Z=re.reduce((te,T)=>De(te)>De(T)?te:T);H.includes(Z)||H.push(Z)}}for(let[me,se]of H)$(Y(me,se,I.cut?0:53.3),Y(me,se,J),"#ffcf69aa",F);if(re.length===4&&J>53.3&&!I.cut){let me=[re[0],re[1],re[3],re[2]];t.fillStyle="#ffcb5620";for(let se=0;se<4;se++){let De=me[se],Z=me[(se+1)%4],te=Gu([Y(...De,53.3),Y(...Z,53.3),Y(...Z,J),Y(...De,J)],k.planes);if(!(te.length<3)){t.beginPath();for(let T of te){let[L,q]=K(T);t.lineTo(L,q)}t.fill()}}}$(pe,Y(0,0,164),"#ffda85",1.35*F,!0)}if(I.objects.chamber){let be=Fe(I),re=be?.center??Qe(I,"chamber"),H=be?.submerged;if(H){let Z=re.clone().setY(be.surface.y);$(Z,re,"#132839",3*F,!1,!0),$(Z,re,"#f7faff",1.5*F,!0,!0);let te=Dn(1,0,0).transformDirection(Tt(I,"chamber")),T=L=>re.clone().addScaledVector(te,L);$(T(-2),T(15),"#182631",4*F,!1,!0),$(T(2),T(8),"#edf3fb",2.5*F,!1,!0)}let[me,se,De]=K(re);De>0&&(H||!s.hidden||De*g[Math.round(se)*f+Math.round(me)]>1.01)&&Ae(me,se,F,"#ffca73")}let le=$r(I);if(le&&k.containsPoint(le)){let[be,re]=K(le);Ae(be,re,F,"#ce97ff")}if(I.objects.bb){let[be,re,H]=K(Qe(I,"bb"));H>0&&(t.fillStyle="#253344",t.strokeStyle="#f8fafa",t.lineWidth=F,t.beginPath(),t.arc(be,re,Math.max(2,m*.45/H),0,Math.PI*2),t.fill(),t.stroke())}if(I.markers||I.cut){$(pe,Dn(),"#ffce71",1.4*F,!0,!0);for(let[be,re,H]of[[pe,"MV source","#ffd580"],[Dn(),"Isocenter","#7dfbe9"]]){let[me,se,De]=K(be);De<1||(t.save(),t.translate(me,se),t.scale(F,F),t.strokeStyle=H,t.lineWidth=1.5,t.beginPath(),t.arc(0,0,6,0,Math.PI*2),t.stroke(),t.fillStyle=H,t.beginPath(),t.arc(0,0,2,0,Math.PI*2),t.fill(),t.beginPath(),t.moveTo(5,-5),t.lineTo(32,-28),t.lineTo(42,-28),t.stroke(),t.fillStyle="#0a1727e6",t.fillRect(42,-41,87,26),t.fillStyle=H,t.font="600 13px Inter, sans-serif",t.fillText(re,50,-23),t.restore())}}}function qe(I,F,Ee,pe,j,J){let{clientWidth:Y,clientHeight:le}=i;a.calls=a.triangles=a.visible=0,a.textures=s.hidden?0:1;let{width:be,height:re,scale:H}=Vu(Y,le,devicePixelRatio,j,!s.hidden,a.profile);N(be,re),r.fov=J?.fov??33,r.aspect=f/p,r.updateProjectionMatrix(),m=p/(2*Math.tan(r.fov*ie*.5));let{az:me,el:se,dist:De,target:Z}=F;R.set(Math.sin(me)*Math.cos(se),Math.sin(se),Math.cos(me)*Math.cos(se)).multiplyScalar(De).add(Z),J?(R.set(J.x,J.y,J.z),r.rotation.set(J.pitch,-J.yaw,0,"YXZ")):r.lookAt(Z),r.updateMatrixWorld(),k.setFromProjectionMatrix(X.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)),S=r.matrixWorld.elements,n.update(I,R,Ee,pe,a.door,J?.department,qe.monitor),J?.department&&R.x>=ht&&(I={...I,light:!1,laser:!1});let T=I.light&&Hu(I),L=I.light&&Ot(I).multiply(new Me().makeTranslation(0,lt,0)).multiply(new Me().makeRotationX(-Math.PI/2)).invert();return s.hidden?(I.light&&Ie(T,L),g.fill(0),n.root.traverseVisible(q=>{q.isMesh&&wa(q,k)&&(a.visible++,G(q))}),pt(I,j)):(t.clearRect(0,0,f,p),c.render(I,r,m,T,L,k)),J?.department?R.x<Wn&&Xe({...I,beam:!1},H):Xe(I,H),s.hidden||c.flush(),r}return qe.monitor={},qe.indicate=n.indicate,qe.stats=a,qe.setMode=h,qe}var Sm={cut:ts,box:nl,book:tl,walk:fl,notebook:yl,reset:wl,down:rl,focus:Rl,expand:ll,plus:Sl,minus:ml,wide:pl,orbit:_l,move:vl,mouse:xl,info:va,Machine:_a,Field:Cl,Couch:el,Equipment:il,QA:ba,rotation:Tl,imaging:gl,eye:cl,mv:bl,kv:El,laser:al,light:Il,beam:sl,markers:hl,slabs:ts,water:ol,chamber:Ml,bb:ba,ruler:Al,close:Ll,slider:Pl,mlc:ya,iso:ul,locate:dl,remove:Dl},P=i=>document.querySelector(i),Pa=i=>[...document.querySelectorAll(i)],di=i=>'<b data-icon="'+i+'"></b>';function af(){for(let i of Pa("b[data-icon]:empty")){let[e,t,n]=Sm[i.dataset.icon];i.innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+n.map(([r,s])=>"<"+r+" "+Object.entries(s).map(([o,a])=>o+'="'+a+'"').join(" ")+"/>").join("")+"</svg>"}}var ke=P("#scene"),Qt=tf(ke,()=>{ec(),Wt()}),Mn=P("#panel"),un=P("dialog"),Sn=new Map,Fn=[],Yn=[],$n=[],hr=[],hi=[],Re=!1,ki=100,Gt=null,of={start:0,end:Ge,step:1},mr={...of},ae=new Ma(i=>Ln!=="Equipment"||Ut(_,Fe(_)).error?!1:(Ri(_,i),nc()),()=>Rt()),_=Or(),Ln="Machine",tt=null,fe={},Ia=0,lf=0,as=0,os=0,jl=0,Zl=!1,Jl=i=>+i.toFixed(2),ft=i=>i.toFixed(1),en=yu(),zi=_u(()=>_,i=>{ae.reset(),Vr(_),Rt(i),i&&en.placement(_)}),nn=Tu(ke,()=>_,Wt),tn=hu({walk:nn,state:()=>pi?.state??_,pause:()=>ae.pause(),refresh:Rt,notes:hr,modal:Bt,log:hi,review:()=>ls("logQA"),water:{get meter(){return Re},get mu(){return ki},count(i){return i==="survey"?$n.length:i==="pair"?Yn.length:Re?Fn.length:Sn.size},maxMU:Wr,review(i){if(i==="survey")return ls("surveyReview");if(i==="pair")return ls("reviewPairs");Kl()},setup(){Q||tt||ae.active||(zr(_),Re=!0,vt())},setMeter(i){Re=i,Rt()},acquire(i){if(!tn.active||ae.active||Q||tt)return;if(i==="survey")return hf();if(i==="pair"){let t=df();return t?"Saved pair \xB7 Moving "+ft(t.raw)+" \xB7 Fixed "+ft(t.reference)+" \xB7 Corrected "+ft(t.corrected)+" a.u.":void 0}if(!nc())return;let e=Ut(_,Fe(_)).depth;return"Saved at "+ft(e)+" cm \xB7 "+(Re?Gt.charge.toFixed(3)+" nC":ft(Sn.get(e))+" a.u.")}},transfer(i){Q||tt||ae.active||!nu(_,i)||(en.transfer(i),vt())},equipment(i,e){Q||tt||ae.active||!da(_,i,e)||(i==="water"&&["place","prepare"].includes(e)&&(Re=!0),en.equipment(_,e),vt())},record(){if(Q||tt||ae.active)return;let i=xf();return i&&en.consoleReading(),i},edit(i,e){if(!(Q||ae.active||!nn.held)){if(i==="width"||i==="position")return pf(i,e);if(i==="index")return Gc(_,e)?(en.placement(_),vt()):void 0;["z","depth","mu","riseX","riseY","refDrift"].includes(i)?us(i,e):_[i]=e,Rt()}}}),wm=Au(ke,Qt.stats,Wt);P("#lighting").onchange=i=>{Qt.stats.lighting=+i.target.value,Wt()};P("#door").onchange=i=>{if(!i.target.checked&&nn.inDoorway){i.target.checked=!0;return}Qt.stats.door=i.target.checked,Rt(),en.door()};function ec(){P("#rendererStatus").textContent=ke.dataset.renderer}P("#rendererMode").onchange=i=>{Qt.setMode(i.target.value),ec(),Wt()};ec();function fn(i="Perspective"){let e=ke.clientWidth/ke.clientHeight,[t,n,r,s]={Perspective:[-48,18,635,7],Front:[0,5,640,0],Side:[-90,4,608,0],Overhead:[0,89.99,655,0],Isocenter:[-35,25,145,0],Head:[-25,-19,125,0]}[i]||[-48,18,635,7];fe={az:t*ie,el:n*ie,dist:r*Math.max(1,1.19/e),target:new v(0,i==="Perspective"?-9:i==="Head"?65:0,s)},P("#view").value=i,Wt()}function Wt(i=!1){Zl=i,clearTimeout(lf),Ia||(Ia=requestAnimationFrame(cf))}function cf(i){if(i-jl<15){Ia=requestAnimationFrame(cf);return}P("#view").value==="Head"&&(fe.target.set(65*Math.sin(_.g*ie),65*Math.cos(_.g*ie),0),fe.az=Math.atan2(-.41*Math.cos(_.g*ie)-.33*Math.sin(_.g*ie),.85),fe.el=Math.asin(.41*Math.sin(_.g*ie)-.33*Math.cos(_.g*ie))),Ia=0;let e=Math.min(.18,(i-jl)/470);jl=i,as+=et(+_.mv-as,-e,e),os+=et(+_.kv-os,-e,e);let t=as!==+_.mv||os!==+_.kv,n=nn.advance(i),r=performance.now(),s=Qt(_,fe,as,os,Zl||t,nn.view);en.frame(s,_,as,os,i,tn.active),tn.active?tn.draw(s):(zi.draw(s),Tm(s)),wm(i,performance.now()-r),n?Wt(!0):t?Wt():Zl&&ke.dataset.renderer==="CPU"&&(lf=setTimeout(()=>Wt(),240))}function Tm(i){let e=P("#axis").getContext("2d");e.clearRect(0,0,210,210),e.save(),e.translate(105,105);let t=[[1,0,0,"X","#ff797c"],[0,0,-1,"Y","#61e2a8"],[0,1,0,"Z","#75b5ff"]];for(let[n,r,s,o,a]of t){let c=new v(n,r,s).transformDirection(i.matrixWorldInverse),l=c.x*64,u=-c.y*64;e.beginPath(),e.moveTo(-l*.6,-u*.6),e.lineTo(0,0),e.lineWidth=4,e.strokeStyle=a+"66",e.stroke(),e.beginPath(),e.moveTo(0,0),e.lineTo(l,u),e.strokeStyle=a,e.stroke(),e.fillStyle=a,e.beginPath(),e.arc(l,u,18,0,Math.PI*2),e.fill(),e.fillStyle="#112130",e.font="bold 23px Inter, sans-serif",e.textAlign="center",e.fillText(o,l,u+8)}e.restore()}function nf(i,e=!1){let t=i.getContext("2d"),n=i.width,r=n/46;t.save(),t.fillStyle="#0a1320",t.fillRect(0,0,n,n),t.translate(n/2,n/2),t.scale(r,-r),e||t.rotate(_.c*ie),!e&&_.c%90!==0&&t.scale(.76,.76);let s=(a,c,l,u,h)=>{t.fillStyle=h,t.fillRect(a,c,l,u)};e&&At.forEach(([a,c],l)=>{let[u,h]=_.leaves[l],d=l===_.pair;s(-20,a,u+20,c-a-.04,d?"#21978b":"#355564"),s(h,a,20-h,c-a-.04,d?"#21978b":"#46556b"),d&&s(-20,a,40,c-a,"#5eeeda44")});for(let[a,c,l,u]of kr(_))s(a,l,c-a,u-l,"#f4c96799");for(let a=-20;a<=20;a+=e?1:5){let c=a===0?"#b3d5e8aa":a%5?"#7499ba1a":"#7499ba40";s(a,-20,1.5/r,40,c),s(-20,a,40,1.5/r,c)}t.strokeStyle="#ffda83",t.lineWidth=e?.105:.31,t.strokeRect(_.x1,_.y1,_.x2-_.x1,_.y2-_.y1),t.fillStyle="#f9fbff",t.beginPath(),t.arc(0,0,e?.14:.46,0,Math.PI*2),t.fill();let o=Ho(_);o&&(t.beginPath(),t.arc(o.u,o.v,e?.42:.93,0,Math.PI*2),t.fillStyle="#ce97ff",t.fill(),t.lineWidth=e?.12:.3,t.strokeStyle="#241434",t.stroke()),t.scale(1,-1),t.font="600 "+(e?1.05:3.1)+"px Inter, sans-serif",t.textAlign="center",t.fillStyle="#adbfce";for(let[a,c,l]of[["Y",0,-20.2],["X",21,1]])t.fillText(a,c,l);if(e)for(let a=-20;a<=20;a+=5)t.fillText(a,a,21.6),t.fillText(a,-21.5,-a+.3);t.restore()}function Rt(i=!1){let{distance:e,name:t}=oi(_),n=Q?.id==="odi";Qt.indicate(Q?null:e),n&&(e=Q.result.indicated),Q&&(P("#instrument").innerHTML=Nu(Q)),P("#bev").disabled=!!Q,P("#bev").title=Q?"Field controlled by QA setup":"Expand beam\u2019s-eye view",P("#odi").innerHTML=Number.isFinite(e)?e.toFixed(n?2:1)+" <em>cm</em>":"\u2014",P("#odiRow").title=t?"Optical distance to "+t:"Central axis misses all setup surfaces",P("#dims").innerHTML=Jl(_.x2-_.x1)+" \xD7 "+Jl(_.y2-_.y1)+" <em>cm</em>",tn.active||nf(P("#field")),P("#editor")&&nf(P("#editor"),!0);for(let r of Pa("[data-key]")){let s=r.dataset.key,o=uf(s);s==="depth"&&(r.max=Ue(_)||Ge),r.type==="range"?(r.value=o,r.style.setProperty("--val",(o-r.min)/(r.max-r.min)*100+"%")):r.type==="number"&&document.activeElement!==r?r.value=r.step==="1"?o:ft(o):r.getAttribute("role")==="switch"&&r.setAttribute("aria-checked",o)}if(P("#laserWarning").hidden=Ln==="QA"||!Object.values(_.laserMm).some(Boolean),P("#qaReadout")&&Nm(),P("#scan")&&Fm(),P("#tankSetup")&&(Cm(),mu(_,ae.active,Yn.length)),P("#surveyPanel")&&ca(P("#surveyPanel"),_,ae.active,$n.length),P("#tankReference")&&(P("#tankReference").textContent=Ue(_)?"water surface":"tank floor"),tn.beamOn&&!Qt.monitor.beamOn&&en.beamStart(),Qt.monitor.beamOn=tn.beamOn,Qt.monitor.inventory=pi?.state??_,Qt.monitor.water=!!_.objects.water,Qt.monitor.reading=Q||tt||ae.active?null:_.objects.water?Fe(_)?.depth:_.laser?Pi(_)?.distance:null,tn.sync(e,t,tt?"Finish the unknown shift in Laboratory to use the equipment.":Q?"Temporary QA station. Return to Laboratory to operate it.":ae.active?"Scan paused. Return to Laboratory to resume or stop it.":""),zi.sync(ae.active),P("#offset")){let r=Qe(_,_.active);P("#offset").textContent=[r.x,-r.z,r.y].map(ft).join(" / ")+" cm"}for(let r of Pa(".rowInfo"))r.textContent="Y from "+At[_.pair].join(" to ")+" cm";Wt(i)}function uf(i){return i.startsWith("ref.")?(_.objects.water.detector??Yr)[i.slice(4)]:i==="riseX"||i==="riseY"?_.objects.water[i]:i==="fill"?Ue(_):i==="mu"?ki:i.startsWith("test.")?Q.values[i.slice(5)]:i.startsWith("laser.")?_.laserMm[i.slice(6)]:i==="depth"?Jl(Fe(_).depth??0):i==="pair"?_.pair+1:i==="A"||i==="B"?_.leaves[_.pair][+(i==="B")]:i.startsWith("o.")?_.objects[_.active][i.slice(2)]:_[i]}function us(i,e){if(ae.reset(),e=Math.round(e*10)/10,i.startsWith("o.")&&zi.reset(),i==="mu")ki=Math.round(e);else if(i.startsWith("test.")){let t=i.slice(5);Q.values[t]=yn[Q.id].inputs[t].step===1?Math.round(e):e,cs()}else if(i.startsWith("laser."))_.laserMm[i.slice(6)]=e;else if(i==="riseX"||i==="riseY")_.objects.water[i]=e;else if(i.startsWith("ref."))_.objects.water.detector[i.slice(4)]=e;else if(i==="fill")Wo(_,e);else if(i==="depth")Ri(_,e);else if(i==="pair")_.pair=Math.round(e)-1;else if(i==="A"||i==="B"){let t=_.leaves[_.pair];i==="A"?t[0]=Math.min(t[1],e):t[1]=Math.max(t[0],e)}else if(i.startsWith("o.")){let t=_.objects[_.active],n=i==="o.h"?e-t.h:0;t[i.slice(2)]=e,Vr(_,n)}else/^[xy][12]$/.test(i)?_[i]=i[1]==="1"?Math.min(e,_[i[0]+"2"]):Math.max(e,_[i[0]+"1"]):_[i]=e}function Ze(i,e,t,n,r="cm",s=!1,o=.1){let a=' data-key="'+i+'" aria-label="'+e+'" min="'+t+'" max="'+n+'" step="'+(i==="pair"?1:o)+'"';return'<div class="control"><div class="line">'+e+'<div class="numbers"><input type="number"'+a+"><em>"+r+'</em></div></div><input type="range"'+a+">"+(s?'<div class="ticks">'+[0,90,180,270,360].map(c=>"<span>"+c+"\xB0</span>").join("")+"</div>":"")+"</div>"}var fi=(i,e)=>'<button class="switch" role="switch" data-key="'+i+'">'+di(i)+e+"</button>",Ht=(i,e,t)=>"<section><h2>"+di(i)+e+"</h2>"+t+"</section>",V=(i,e,t="")=>'<button class="'+t+'" data-act="'+i+'">'+e+"</button>",Ve=(...i)=>'<div class="row">'+i.join("")+"</div>";function ff(){return Ze("pair","Leaf pair",1,60,"/ 60")+'<p class="rowInfo"></p>'+Ze("A","Bank A tip",-20,20)+Ze("B","Bank B tip",-20,20)+Ve(V("open","Retract all"),V("round","Circle"),V("close","Close all"))}function Am(){return Ht("water","Chamber depth in water","<p>Replace the couch setup. Start with an empty tank or jump to a full tank at 5 cm depth and 100 cm water SSD.</p>"+V("buildTank","Build water setup","action")+V("scan","Set up water scan","action"))}function Em(){return`<section><details id="tankSetup" open>
    <summary>Tank setup <span id="volume"></span></summary>
    <p id="tankHint" role="status"></p>
    <details id="tankLevel"${$e(_)?" open":""}>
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
      ${Ve(V("inspectLevel","Inspect vial"),V("tank","Tank view"))}
      <p>Center the bubble. Each screw pair sets the height difference across 40 cm in the tank\u2019s own axes.</p>
      ${Ze("riseX","X screw pair",-ai,ai,"mm")}
      ${Ze("riseY","Y screw pair",-ai,ai,"mm")}
      ${Ve(V("tiltTank","Add tilt"),V("levelTank","Auto level"))}
    </details>
    ${Ze("fill","Water column",0,Ge)}
    ${Ve(V("drain","Drain"),V("fillTank","Fill to 30 cm"))}
    ${Ve(V("mount","Mount chamber"),V("plug","Connect cable"))}
    ${V("alignTank","Align surface to iso","action")}
    ${_.objects.chamber?"":Ve(V("tank","Inspect tank"),V("scan","Quick setup"))}
  </details></section>`}function Cm(){let i=Ue(_),e=_.objects.chamber,t=e?.mounted,n=t&&e.connected;P("#volume").textContent=ft(Tn**2*i/1e3)+" L";let r=(f,p,m)=>{let g=P('#tankSetup [data-act="'+f+'"]');g.disabled=ae.active||!!p,m&&(g.textContent=m)},{riseX:s,riseY:o}=_.objects.water,a=Math.acos(Ei(_.objects.water).y)/ie;P("#levelStatus").textContent=$e(_)?a.toFixed(3)+"\xB0 tilt":"Level",P("#levelStatus").classList.toggle("warning",$e(_)),P("#bubble").setAttribute("cx",8*s),P("#bubble").setAttribute("cy",-8*o);let c=(f,p)=>f?(f>0?"+":"\u2212")+p:"";P("#highSide").textContent=[c(s,"X"),c(o,"Y")].filter(Boolean).join(" and ")||"None";let l=Fe(_);P("#levelOffset").textContent=l?.offset!=null?"Axis offset "+(Math.round(l.offset*1e3+1e-8)/100).toFixed(2)+" mm":"Bubble moves uphill",r("tiltTank",!1),r("levelTank",!$e(_)),r("drain",!i),r("fillTank",i===Ge),r("mount",!1,t?"Unmount":"Mount chamber"),r("plug",!t,n?"Disconnect":"Connect cable"),r("alignTank",!i||$e(_));let{error:u}=Ut(_,l),h=P("#tankHint"),d=u||"Ready to measure. Adjust cavity depth below.";h.textContent!==d&&(h.textContent=d)}function tc(){tn.active?en.consoleReading():en.reading(_)}function df(){let i=lr(_);if(!i.error)return Yn.push(i),tc(),i}function hf(){let i=ar(_);if(!i.error)return $n.push(i),tc(),"Saved "+i.width+" \xD7 "+i.width+" cm \xB7 X "+ft(i.x)+" cm \xB7 "+i.reading.toFixed(2)+" a.u."}function pf(i,e){!ae.active&&!Q&&!tt&&Yc(_,i,e)&&ae.reset(),Rt()}function nc(){let i=Fe(_),e=Re?Xc(_,i,ki):Ut(_,i);return e.error?!1:(Re?(Gt=e,Fn.push(e)):Sn.set(e.depth,e.reading),tc(),!0)}function Rm(){let i=(e,t)=>`
    <label>${t} (cm)
      <input type="number" data-scan="${e}" min="${e==="step"?.1:0}"
        max="${Ge}" step="0.1" value="${mr[e]??""}" required>
    </label>`;return`<details id="autoScan">
    <summary>Auto scan <span id="runState"></span></summary>
    <div class="scanInputs">
      ${i("start","Start")}${i("end","End")}${i("step","Step")}
    </div>
    <p id="planHint"></p>
    <progress id="scanProgress" aria-label="Depths sampled" hidden></progress>
    ${Ve(V("runScan","Start scan"),V("stopScan","Stop"))}
  </details>`}function mf(){return Eu(mr.start,mr.end,mr.step)}function Pm(i,e){let{depths:t,shortLastStep:n,error:r}=mf(),{active:s,status:o,count:a}=ae;for(let f of Pa("#autoScan input, #panel [data-key]"))f.disabled=s;let c=P('[data-act="runScan"]');c.disabled=!!(r||i),c.textContent=o==="running"?"Pause":o==="paused"?"Resume":"Start scan",P('[data-act="stopScan"]').hidden=!s;let l=P("#scanProgress");l.hidden=o==="idle",l.max=t?.length||1,l.value=a;let u={running:"Running",paused:"Paused",complete:"Complete",stopped:"Stopped"};P("#runState").textContent=o==="idle"?"":u[o]+" \xB7 "+a+" / "+ae.depths.length;let h=P("#planHint");if(h.classList.toggle("warning",!!(r||i)),r||i){h.textContent=r||i;return}if(a){let f=ae.depths[a-1],p=Re?e.at(-1):e.find(g=>g.depth===f),m=[ft(f)+" cm"];p.pdd!=null?m.push(ft(p.pdd)+"% PDD"):m.push(Re?p.charge.toFixed(3)+" nC":ft(p.reading)+" a.u."),Re&&m.push(a*ki+" MU logged"),h.textContent=m.join(" \xB7 ");return}let d=[t.length+" depths"];Re&&d.push(t.length*ki+" MU total"),n&&d.push("shorter final step"),e[0]?.pdd==null&&!t.includes(Xr)&&d.push("no 2 cm point for PDD"),h.textContent=d.join(" \xB7 ")}function Im(){return`<div id="meter">
    <div class="row" role="group" aria-label="Measurement mode">
      <button data-act="signalMode">Signal</button>
      <button data-act="chargeMode">Electrometer</button>
    </div>
    <div id="liveSignal" class="line"><strong>Synthetic signal</strong><output id="signal"></output></div>
    <div id="electrometer" hidden>
      ${Ze("mu","Monitor units",1,Wr,"MU",!1,1)}
      <div class="chargeDisplay" aria-live="polite">
        <div class="line"><strong>Simulated charge</strong><output id="charge"></output></div>
        <div id="held"></div>
      </div>
      ${Ve(V("expose","Expose & log"),V("zeroMeter","Zero display"))}
    </div>
    ${Ve(V("record","Record point"),V("review","Review"))}
    <p id="recordHint"></p>
    ${Rm()}
    <div id="trace"></div>
  </div>`}function gf(i){let{error:e,depth:t,reading:n}=Ut(_,i),r=Re?la(Fn):oa(Sn);for(let[l,u]of[["chargeMode",Re],["signalMode",!Re]]){let h=P('[data-act="'+l+'"]');h.disabled=ae.active,h.classList.toggle("on",u),h.setAttribute("aria-pressed",u)}P("#electrometer").hidden=!Re,P("#liveSignal").hidden=Re;let s=P('[data-act="record"]');s.hidden=Re;let o=r[0]?.pdd!=null,a;if(Re)P("#charge").textContent=(Gt?.charge??0).toFixed(3)+" nC",P("#held").textContent=Gt?"Held \xB7 "+ft(Gt.depth)+" cm \xB7 "+Gt.mu+" MU \xB7 "+(Gt.charge/Gt.mu).toFixed(5)+" nC/MU":"Each exposure starts at zero.",P('[data-act="expose"]').disabled=ae.active||!!e,P('[data-act="zeroMeter"]').disabled=ae.active||!Gt,a=o?"PDD uses charge per MU. Try doubling the monitor units at the same depth.":"Expose at 2 cm to normalize charge per MU to 100%.";else{P("#signal").textContent=e?"\u2014":ft(n)+" a.u.";let l=Sn.has(t);s.disabled=ae.active||!!e||l,s.textContent=l?"Recorded \u2713":"Record point",a=o?"PDD normalized at 2 cm. Try depths of 0, 1, 5, 10, 20 and 30 cm.":"Record the peak at 2 cm to normalize your readings to 100%."}let c=P('[data-act="review"]');c.disabled=!r.length,c.textContent="Review ("+r.length+")",P("#recordHint").textContent=e||a,P("#recordHint").hidden=ae.active,Pm(e,r),P("#trace").innerHTML=r.length?Hl(r,t):""}function Kl(){let i=Re?la(Fn):oa(Sn);Bt(Re?"Simulated electrometer log":"Synthetic depth scan",`<p>100 cm water SSD \xB7 10 \xD7 10 cm field \xB7 On axis<br>
      ${Re?"Each row is a separate exposure. The plot combines repeats at the same depth. PDD uses charge per MU relative to 2 cm.":"PDD (%) = 100 \xD7 signal at depth / signal at 2 cm."}
      ${i[0]?.pdd==null?"Record the peak at 2 cm to calculate PDD.":""}</p>
    ${Hl(i)}
    ${Ve(V("export","Download CSV"),V("clear","Clear readings"))}
    <table id="samples">
      <thead><tr><th>Depth (cm)</th>
        ${Re?"<th>MU</th><th>nC</th><th>nC/MU</th>":"<th>Signal (a.u.)</th>"}
        <th>PDD (%)</th><th></th></tr></thead>
      <tbody>${i.map(({depth:t,reading:n,pdd:r,mu:s,charge:o},a)=>`
        <tr><td>${ft(t)}</td>
          ${Re?`<td>${s}</td><td>${o.toFixed(3)}</td><td>${n.toFixed(5)}</td>`:`<td>${ft(n)}</td>`}
          <td>${r==null?"\u2014":ft(r)}</td>
          <td><button data-act="drop-${Re?a:t}" aria-label="Delete reading ${a+1} at ${t} cm">${di("remove")}</button></td></tr>`).join("")}
      </tbody>
    </table>`)}function Dm(){if(Re)return pr("mpvl-synthetic-charge.csv",qc(la(Fn)));pr("mpvl-synthetic-depth-scan.csv",Wc(oa(Sn)))}function pr(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([e],{type:"text/csv"})),t.download=i,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)}function Lm(){return Ht("water","Chamber depth in water",`<div id="scan">
      <div class="line">Water SSD <output id="ssd"></output></div>
      <div class="line">Central axis offset <output id="axisOffset"></output></div>
      <p id="scanStatus"></p>
      <div id="depthControl">${Ze("depth","Cavity depth",0,Ge)}</div>
      ${V("immerse","Move cavity to 5 cm depth","action")}
      ${Im()}
      ${Ve(V("tank","Inspect tank"),V("scan","Reset scan"))}
    </div>`)}function Fm(){let i=Fe(_);gf(i);let{vertical:e,ssd:t,offset:n,depth:r,submerged:s}=i,o=u=>u==null?"\u2014":ft(u)+" cm";P("#ssd").textContent=o(t),P("#axisOffset").textContent=o(n),P("#depthControl").hidden=!s||$e(_);let a=Ue(_),c=P('[data-act="immerse"]');if(c.hidden=s||r==null||$e(_),c.hidden||(c.textContent="Move cavity to "+Math.min(5,a)+" cm depth"),!a){P("#scanStatus").textContent="Tank empty. The chamber stays at its current height during filling.";return}if($e(_)){P("#scanStatus").textContent="Water stays horizontal. Vertical depth = "+o(r)+". Level the tank to use the depth control.";return}let l=[];e?t==null&&l.push("The central axis misses the water surface."):l.push("Set gantry to 0\xB0 for the fixed-SSD exercise. Depth is vertical."),r==null?l.push("Cavity outside the tank footprint. Adjust X or Y."):s?n>1e-7?l.push("Cavity off axis. Check the chamber and couch offsets."):e&&t!=null&&l.push("On axis. Source to cavity = water SSD + depth = "+o(t+r)+"."):l.push(r<0?o(-r)+" above water.":o(r-a)+" below the water volume."),P("#scanStatus").textContent=l.join(" ")}var Q=null,pi=null;function cs(){Q.result=Iu(Q.id,Q.values),_=Q.result.s}function Ql(){Q&&(_=pi.state,fe=pi.camera,P("#view").value=pi.view,Q=pi=null)}function Ra(i,e){tt=null,i==="laser"?Ql():(pi||(pi={state:_,camera:fe,view:P("#view").value}),Q=e??{id:i,values:Bl(i)},cs(),fn(["angles","wl"].includes(i)?"Perspective":"Isocenter"),i==="output"&&(fe.target.y=-15,fe.el=12*ie)),vt(),Mn.scrollTop=0}function Um(){return Q?.seed?`<div id="practice">Set ${Q.seed} \xB7 Station ${Q.index+1} / ${Fi.length}
    ${Ve(V("retrySet","Retry"),V("endSet","End set"),!Q.hidden&&Q.index+1<Fi.length?V("nextSet","Next \u2192","on"):"")}
    ${Q.hidden?"Investigate the reading, then reveal the error.":"Record the result before leaving this station."}
  </div>`:`<details id="practice">
    <summary>Repeatable QA practice</summary>
    <p>Investigate one hidden fault at each of ${Fi.length} stations. Share the set number to repeat the same sequence.</p>
    <label class="line">Set number <span class="numbers"><input id="setNumber" type="number" min="1" max="999999" step="1" required value="${1+Math.floor(Math.random()*999999)}"></span></label>
    ${V("startSet","Start practice","action")}
  </details>`}function xf(){let i=Q?Ou(Q):iu(_);if(!i)return;hi.push(i);let e=P('[data-act="logQA"]');return e&&(e.textContent="Log ("+hi.length+")"),i}function Bm(){let i=Ve(V("qa-couch","Couch shift"),V("qa-laser","Laser shift"))+V("qa-unknown","Try an unknown shift","action");return _.objects.bb?Ht("QA","Room laser check",`<div id="qaReadout">
      <div class="line">Laser to BB distance <output id="qaDistance"></output></div>
      <div id="qaViews"></div>
      <div class="qaLegend"><span>\uFF0B Lasers</span><span>\u25CB BB center</span><span>\u25CF Iso</span></div>
      <table id="qaVectors">
        <thead><tr><th>Room (mm)</th><th>X</th><th>Y</th><th>Z</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>
    <p id="qaHint"></p>
    ${tt?"":V("saveQA","Record laser check","action")}
    ${Ve(V("bbIso","BB to iso"),V("inspectBB","Inspect BB"))}
    ${tt?Ve(V("guess-couch","Couch moved"),V("guess-laser","Lasers moved")):'<p class="qaNote">Each example replaces the couch setup and resets the lasers.</p>'+i}`)+(tt?"":rf()):Ht("QA","Room laser check","<p>Compare the room lasers with the center of a ball-bearing (BB) phantom at mechanical isocenter.</p><p>Replace the couch setup with the BB phantom. Start centered or choose a 5 mm mismatch to investigate.</p>"+V("qa-baseline","Set up laser check","action")+i)+rf()}function rf(){return Ht("laser","Laser offsets from iso",fi("laser","Room lasers")+"<p>Shift the simulated laser planes in room coordinates. Offsets stay active across tabs.</p>"+Ze("laser.x","Lateral \xB7 X",-5,5,"mm")+Ze("laser.y","Longitudinal \xB7 Y",-5,5,"mm")+Ze("laser.z","Vertical \xB7 Z",-5,5,"mm")+V("zeroLasers","Zero laser offsets","action"))}function Nm(){let i=Pi(_);tt||(P('[data-act="saveQA"]').disabled=!_.laser);let{ball:e,laser:t,residual:n,distance:r}=i;P("#qaViews").innerHTML=ma(i,_.laser),P("#qaDistance").textContent=_.laser?ft(r)+" mm":"\u2014";let s=(c,l)=>{let u=l.map(h=>{let d=Math.round(h*10)/10;return"<td>"+(d>0?"+":"")+ft(d)+"</td>"});return"<tr><th>"+c+"</th>"+u.join("")+"</tr>"};if(tt){P("#qaVectors tbody").innerHTML=s("Laser \u2212 BB",n),P("#qaHint").textContent="What shifted at the start? Choose BB to iso to test whether recentering removes the mismatch.";return}P("#qaVectors tbody").innerHTML=s("BB \u2212 iso",e)+(_.laser?s("Laser \u2212 iso",t)+s("Laser \u2212 BB",n):"");let o=Math.hypot(...e)>1e-8,a="All three centers coincide. Compare the two 5 mm examples below.";_.laser?o&&r<1e-8?a="The lasers meet the ball away from isocenter. Choose BB to iso to expose the offset.":o?a="The ball is off isocenter. Choose BB to iso and check whether the mismatch remains.":r>1e-8&&(a="The ball is at isocenter. The remaining difference comes from the lasers. Try zeroing their offsets below."):a="Turn on Room lasers below to compare the centers.",P("#qaHint").textContent=a}var vf=["Machine","Field","Couch","Equipment","QA"];function vt(){if(en.forget(),zi.reset(),ae.reset(),P("nav").innerHTML=vf.map(e=>V(e,di(e)+e,Ln===e?"on":"")).join(""),Ln==="QA"&&(Mn.innerHTML=Uu(Q?.id??"laser",hi.length)+Um()+(Q?Bu(Q,Ze,V,Ve):Bm()),P("#procedure").onchange=e=>Ra(e.target.value)),Ln==="Machine"&&(Mn.innerHTML=Ht("rotation","Rotation",Ze("g","Gantry",0,360,"\xB0",!0)+Ze("c","Collimator",0,360,"\xB0",!0))+Ht("imaging","Imaging",fi("mv","MV EPID")+fi("kv","kV source & detector"))+Ht("eye","Visualization",fi("laser","Room lasers")+fi("light","Light field")+fi("beam","Beam path")+fi("markers","Source & isocenter"))),Ln==="Field"&&(Mn.innerHTML=Ht("slider","Jaw positions",fi("cut","Head cutaway")+Ve(...[5,10,20,40].map(e=>V("jaw"+e,e+" \xD7 "+e)))+["x1","x2","y1","y2"].map(e=>Ze(e,e.toUpperCase(),-20,20)).join("")+"<p>Signed edges at isocenter in cm.</p>")+Ht("mlc","Multileaf collimator",V("edit",di("expand")+"Open leaf editor","action")+ff())),Ln==="Couch"&&(Mn.innerHTML=Ht("move","Couch position",Ze("x","Lateral \xB7 X",-30,30)+Ze("y","Longitudinal \xB7 Y",-100,100)+Ze("z","Vertical \xB7 Z",...ga)+Ze("rot","Rotation",-90,90,"\xB0")+Ve(V("home","Home couch"),V("surface","Top to iso"))+Ve(V("saveODI","Record ODI"),V("odiBook",'Notes <span class="noteCount"></span>'))+"<p>Z is the tabletop height relative to isocenter. Positive Y moves toward the gantry at 0\xB0.</p>")+Ht("locate","Alignment","<p>"+(_.active?Pe[_.active][0]+' \xB7 X / Y / Z<br><span id="offset"></span>':"Place equipment to track a reference point.")+"</p>"+(_.active?V("align","Align with isocenter","action"):"")+V("iso","Inspect isocenter","action"))),Ln==="Equipment"){let e=_.active,t=_.objects[e],n=ct(_),r=_.objects.water&&_.objects.chamber;Mn.innerHTML=(e?zi.panel():"")+(n?Em()+pu(_,Ze,V,Ve):Yn.length?V("reviewPairs","Reference pairs ("+Yn.length+")","action"):"")+(r?Lm()+jc(V,Ve):$n.length?V("surveyReview","Field survey ("+$n.length+")","action"):"")+Ht("Equipment","Equipment tray",Object.entries(Pe).map(([s,[o]])=>V("add-"+s,di(s)+o+"<span>"+(_.carried[s]?"Carried \xB7 place":s===e?"Selected":_.objects[s]?"On couch":["slabs","bb","water"].includes(s)&&["slabs","bb","water"].some(a=>_.objects[a])?"Replace":"+ Add")+"</span>","equip "+(e===s?"on":""))).join(""))+(n?"":r?V("buildTank","Build water setup","action"):Am())+(t?Ht("move",Pe[e][0],"<p>Room X / Y / Z at "+{water:'<span id="tankReference"></span>',slabs:"top center",bb:"ball center",chamber:"cavity center",ruler:"top center"}[e]+'<br><span id="offset"></span></p>'+Ve(V("align","Align to iso"),V("center","Center"),V("remove",di("remove")+"Remove"))+Ze("o.x","Lateral offset",-25,25)+Ze("o.y","Longitudinal offset",-100,50)+Ze("o.h","Base above couch",0,60-Pe[e][4])+Ze("o.r","Rotation",-180,180,"\xB0")+V("iso","Inspect isocenter","action")):"")}let i=P("#autoScan");i&&(i.ontoggle=()=>{!i.open&&i.isConnected&&ae.pause()}),af(),Rt()}function Bt(i,e){tn.interrupt(),ae.pause(),nn.release(),P("#content").innerHTML="<h2>"+i+'<div class="push"></div><button id="dismiss" aria-label="Close">'+di("close")+"</button></h2>"+e,P("#dismiss").onclick=()=>un.close(),af(),un.showModal(),un.scrollTop=0}un.onclose=()=>{P("#content").innerHTML="",Rt()};function yf(){Bt("Beam\u2019s eye view",'<canvas width="1024" height="1024" id="editor"></canvas><p>Collimator coordinates at isocenter (cm). Click a row to select it. Drag from the left or right half to move that bank\u2019s tip. Gold outlines the jaws.</p>'+ff());let i=P("#editor"),e=null;function t(n){let r=i.getBoundingClientRect(),s=Math.min(r.height,r.width),o=(n.clientX-r.left-r.width/2)*46/s,a=(r.top+r.height/2-n.clientY)*46/s;if(n.type==="pointerdown"){let c=At.findIndex(([l,u])=>a>=l&&a<u);if(c<0)return;_.pair=c,e={x:o,key:o<0?"A":"B"},i.setPointerCapture(n.pointerId)}else if(e&&Math.abs(e.x-o)>.06)us(e.key,et(o,-20,20));else return;Rt(!0)}i.onpointerdown=i.onpointermove=t,i.onlostpointercapture=()=>e=null,Rt()}function ls(i){if(i==="saveODI"){if(Q||ae.active)return;let e=lu(_);e&&(hr.push(e),en.odi(_))}if(i==="odiBook")return Bt("Optical distance notes",fu(hr,Ve,V));if(i==="exportODI")return pr("mpvl-optical-distance.csv",uu(hr));if(i==="clearODI")return Bt("Clear optical distance notes?","<p>Keep the current couch position and all other records.</p>"+V("confirmODI","Clear notes","action"));if(i==="confirmODI"&&(hr.length=0,un.close()),i==="endSet")return Ra("laser");if(["startSet","retrySet","nextSet"].includes(i)){let e=P("#setNumber");if(e&&!e.reportValidity())return;let t=e?e.valueAsNumber:Q.seed,n=e?0:Q.index+ +(i==="nextSet");return Ra(Fi[n],Du(t,n))}if(i==="saveQA")return xf();if(i==="logQA")return Bt("Synthetic QA log",ku(hi,V,Ve));if(i==="csvQA")return pr("mpvl-synthetic-qa.csv",zu(hi));if(i==="clearQA")return Bt("Clear all QA records?",V("confirmClearQA","Clear records","action"));if(i==="confirmClearQA"){hi.length=0,un.close(),vt();return}if(i==="resetQA")return Ra(Q.id);if(i==="hiddenQA"||i==="revealQA"){Q.hidden=i==="hiddenQA",Q.hidden&&Ol(Q.id,Q.values),cs(),vt(),Mn.scrollTop=0;return}if(i==="faultQA"&&(Nl(Q.id,Q.values,!0),cs()),vf.includes(i)){i!=="QA"&&(Ql(),tt=null),Ln=i,vt(),Mn.scrollTop=0;return}if(i.startsWith("qa-")&&(tt=i==="qa-unknown"?Math.random()<.5?"couch":"laser":null,Gr(_,tt??i.slice(3)),vt(),Mn.scrollTop=0),i.startsWith("guess-")&&tt){let e=i.slice(6)===tt,t=tt==="couch"?"The couch moved the ball \u22123 mm in X and +4 mm in Y. Returning the ball to isocenter removes the full 5 mm mismatch.":"The lasers moved +3 mm in X and \u22124 mm in Y. The ball started at isocenter, so recentering leaves the 5 mm mismatch unchanged.";tt=null,vt(),Bt(e?"Correct diagnosis":"Review the shift","<p>"+t+"</p>");return}if(i==="bbIso"&&Gn(_,"bb"),i==="zeroLasers"&&(_.laserMm={x:0,y:0,z:0}),(i==="inspectBB"||i.startsWith("qa-"))&&(fn("Custom"),fe.target=Qe(_,"bb"),fe.az=33*ie,fe.el=21*ie,fe.dist=34*Math.max(1,ke.clientHeight/ke.clientWidth)),i.startsWith("jaw")){let e=+i.slice(3)/2;_.x1=_.y1=-e,_.x2=_.y2=e}if(i==="edit"){yf();return}if(i==="runScan"){ae.status==="running"?ae.pause():ae.status==="paused"?ae.resume():(ae.start(mf().depths),P("#autoScan").scrollIntoView({block:"center"}));return}if(i==="stopScan")return ae.stop();if((["chargeMode","signalMode","align","center","immerse","clearConfirmed"].includes(i)||i.startsWith("drop-"))&&ae.reset(),(i==="chargeMode"||i==="signalMode")&&(Re=i==="chargeMode"),i==="zeroMeter"&&(Gt=null),(i==="expose"||i==="record")&&(ae.reset(),nc()),i==="surveySave"&&!ae.active&&hf(),i==="surveyReview")return Bt("Profiles &amp; output factors",Zc($n,V,Ve));if(i==="surveyExport")return pr("mpvl-synthetic-survey.csv",$c($n));if(i==="surveyClear")return Bt("Clear the field survey?",V("clearSurveyConfirmed","Clear survey","action"));if(i==="clearSurveyConfirmed"&&($n.length=0,un.close(),P("#surveyPanel")||vt()),i==="reviewPairs")return Bt("Reference detector pairs",gu(Yn,V,Ve));if(i==="exportPairs")return pr("mpvl-synthetic-reference.csv",Jc(Yn));if(i==="clearPairs")return Bt("Clear reference pairs?","<p>The signal and exposure logs will stay unchanged.</p>"+V("confirmPairs","Clear pairs","action"));if(i==="confirmPairs"&&(Yn.length=0,un.close(),ct(_)||vt()),i==="review")return Kl();if(i==="export")return Dm();if(i.startsWith("drop-")){let e=Number(i.slice(5));if(Re?(Fn[e]===Gt&&(Gt=null),Fn.splice(e,1)):Sn.delete(e),Re?Fn.length:Sn.size)return Kl();un.close()}if(i==="clear"){Bt(Re?"Clear electrometer log?":"Clear signal readings?","<p>The other measurement mode and tank setup will stay unchanged.</p>"+V("clearConfirmed","Clear readings","action"));return}if(i==="clearConfirmed"&&(Re?(Fn.length=0,Gt=null):Sn.clear(),un.close()),["attachRef","plugRef","homeRef","savePair"].includes(i)){if(ae.active)return;let e=_.objects.water;i==="attachRef"&&fa(_,!e.detector),i==="plugRef"&&(e.detector.connected=!e.detector.connected),i==="homeRef"&&Object.assign(e.detector,Yr),i==="savePair"&&df()}if(["drain","fillTank","mount","plug","alignTank","tiltTank","levelTank"].includes(i)){if(ae.active)return;if(ae.reset(),(i==="drain"||i==="fillTank")&&us("fill",i==="drain"?0:Ge),i==="tiltTank"||i==="levelTank"){let e=i==="tiltTank";Object.assign(_.objects.water,{riseX:e?2.4:0,riseY:e?-1.8:0})}i==="alignTank"&&Gn(_,"water"),i==="plug"&&ua(_,!_.objects.chamber.connected),i==="mount"&&(_.objects.chamber?.mounted?delete _.objects.chamber:aa(_),_.active="water",vt())}(i==="scan"||i==="buildTank")&&(i==="scan"?zr(_):sa(_),vt(),Mn.scrollTop=0),(i==="inspectRef"||i==="inspectLevel"||i==="tank")&&nn.exit(),i==="inspectRef"&&(fn("Custom"),fe.target=$r(_),fe.az=(_.rot+_.objects.water.r-20)*ie,fe.el=29*ie,fe.dist=72*Math.max(1,ke.clientHeight/ke.clientWidth)),i==="inspectLevel"&&(fn("Custom"),fe.target=new v(...ra).applyMatrix4(Tt(_,"water")),fe.az=(_.rot+_.objects.water.r)*ie,fe.el=85*ie,fe.dist=24*Math.max(1,ke.clientHeight/ke.clientWidth)),(i==="scan"||i==="buildTank"||i==="tank")&&(fn("Custom"),fe.target=Qe(_,"water"),fe.target.y+=Ge/2-Ue(_),fe.az=-18*ie,fe.el=12*ie,fe.dist=(ct(_)?138:118)*Math.max(1,ke.clientHeight/ke.clientWidth)),i==="immerse"&&Ri(_,5),i==="iso"&&fn("Isocenter"),i==="home"&&Object.assign(_,{x:0,y:0,z:-10,rot:0}),i==="surface"&&(_.z=0),i==="align"&&Gn(_,_.active),i==="center"&&(zi.reset(),Object.assign(_.objects[_.active],{x:0,y:0,r:0}),Vr(_)),i==="remove"&&(jr(_,_.active),vt()),i.startsWith("add-")&&(Xo(_,i.slice(4)),vt()),["round","open","close"].includes(i)&&(_.leaves=At.map(([e,t])=>{let n=i==="open"?20:i==="close"?0:Math.round(10*Math.sqrt(Math.max(0,25-((e+t)/2)**2)))/10;return[-n,n]})),i==="confirm"&&(un.close(),Sn.clear(),Fn.length=0,$n.length=0,Yn.length=0,Gt=null,ki=100,mr={...of},Re=!1,hi.length=0,hr.length=0,tn.reset(),Ql(),tt=null,P("#door").checked=Qt.stats.door=!1,P("#lighting").value=Qt.stats.lighting=1,nn.reset(),_=Or(),Ln="Machine",vt(),fn(),Mn.scrollTop=0),Rt()}document.addEventListener("click",i=>{let e=i.target.closest("button");if(e){if(e.dataset.place){zi.act(e.dataset.place),e.dataset.place!=="toggle"&&en.placement(_);return}e.dataset.act&&ls(e.dataset.act),e.dataset.key&&(_[e.dataset.key]=!_[e.dataset.key],e.dataset.key==="cut"&&fn(_.cut?"Head":"Perspective"),Rt())}});document.addEventListener("input",i=>{let e=i.target;if(e.dataset.scan){ae.reset(),mr[e.dataset.scan]=Number.isFinite(e.valueAsNumber)?e.valueAsNumber:null,gf(Fe(_));return}e.type!=="range"||!e.dataset.key||(us(e.dataset.key,+e.value),Rt(!0))});document.addEventListener("change",i=>{let e=i.target;if(e.dataset.survey&&e.closest("#surveyPanel"))return pf(e.dataset.survey,e.value===""?NaN:+e.value);if(e.dataset.setting){let t=e.dataset.setting;Q.values[t]=yn[Q.id].inputs[t].options[e.selectedIndex],cs(),Rt();return}e.type!=="number"||!e.dataset.key||(e.value!==""&&us(e.dataset.key,et(+e.value,+e.min,+e.max)),e.value=uf(e.dataset.key),Rt())});document.addEventListener("keydown",i=>{i.key==="Enter"&&i.target.type==="number"&&i.target.blur(),!tn.active&&i.key==="Escape"&&!un.open&&document.body.classList.remove("wide")});P("#laserWarning").onclick=()=>ls("QA");P("#help").onclick=()=>Bt("Lab guide",`
<h3>Educational and clinical disclaimer</h3>
<p>MPVL is an independent educational and research project. It is not affiliated with, endorsed by, or sponsored by any medical equipment manufacturer or commercial simulation provider.</p>
<p>All equipment representations are illustrative.</p>
<p>The software is not intended for clinical treatment, patient-specific decision-making, clinical commissioning, clinical quality assurance, or any other activity requiring a validated medical device.</p>
<p>Simulation results may contain approximations and must not be relied upon for patient care.</p>
<p>Explore a generic C-arm LINAC. Drag to orbit, right-drag or Shift-drag to pan, and scroll to zoom. Use the camera menu for a close view. Type a value and press Enter for precise motion.</p>
<p><a href="LINAC-Vault.html" download="LINAC-Vault.html" class="offline">Download offline lab</a></p>
<h3>Try the couch pendant</h3>
<p>Laboratory opens with the camera menu and full controls. Choose Department for a first-person view of the same experiment. Walk up to the couch pendant or select Go to pendant. Click Use pendant or press E. Record the initial optical distance (ODI), then lower the couch 5 cm with the buttons or enter \u221215 cm for Couch Z. Record again. How does ODI compare with the source-to-axis distance (SAD)?</p>
<p>Press Escape to put the pendant down. Open Notes here or under Laboratory \u2192 Couch to compare readings and download a CSV. Switching modes keeps your setup and notes. A running scan pauses until you resume it in Laboratory. Temporary QA stations are view-only in Department.</p>
<h3>Explore the department</h3>
<p>Choose BB phantom round trip in the activity list. Follow the maze to the door. Click its prompt or press E to open it, then follow the signs to Storage. Map and Go to offer assisted travel. If stopped at a closed door, open it and choose your destination again.</p>
<p>Take the BB from its shelf and place it using the couch pendant. Compare the ball center with the room lasers at the control console and record the difference in the QA log. The beam stays off. Collect the phantom at the pendant and return it to storage.</p>
<h3>Assemble water kit</h3>
<p>Open the storage rack and take the water tank, chamber and cable. Leave with Esc. At the couch, place and fill the tank, mount the chamber, connect the cable and align the surface. Try Tilt and zero both screw rises. Optional instruments give illustrative temperature and pressure readings. Leave the vault to take a sample in Control. Disconnect the cable and collect the chamber before packing up the drained tank.</p>
<h3>Compare water readings</h3>
<p>Readout \u2192 Reference pair needs the optional rim detector and cable. Vary Output change and compare the two channels. Field survey uses 5 cm depth and 100 cm SSD. Record X = 0 at 10 \xD7 10 cm first. Change the square size and sample both sides of the field. Review plots each width separately. Restore X = 0 and 10 \xD7 10 cm for a depth scan.</p>
<h3>Make a simulated exposure</h3>
<p>Choose Water exposure. Use the pendant to set up the water scan or keep an existing tank and chamber. Leave the vault, go to Control and use the delivery console outside the maze. Close the door. With the default field, select Electrometer, 5 cm depth and 100 MU. Start simulated beam. Review the completed 17.600 nC reading here or in Laboratory.</p>
<p>Opening the door, pressing Stop beam or leaving the console interrupts the reading. Closing the door never restarts it. The layout, timing and access check are illustrative. MPVL does not model shielding or establish safe clinical procedures.</p>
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
<a target="_blank" rel="noopener" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5651554/">Millennium 120 leaf geometry</a> \xB7 40 inner 5 mm pairs and 20 outer 10 mm pairs at isocenter</p>`);P("#reset").onclick=()=>Bt("Reset lab?","<p>Clear all readings, optical distance notes and QA records and restore the initial machine, field, camera and solid water setup.</p>"+V("confirm","Reset lab","action"));P("#bev").onclick=yf;P("#fit").onclick=()=>fn();P("#view").onchange=i=>fn(i.target.value);P("#full").onclick=()=>{document.body.classList.toggle("wide")&&ae.pause()};document.addEventListener("visibilitychange",()=>{document.hidden&&ae.pause()});function ic(i){if(!nn.held){if(nn.pose){P("#walkFov").value=Math.round(nn.pose.fov*i),P("#walkFov").oninput();return}fe.dist=et(fe.dist*i,24,1480),Wt(!0)}}P("#plus").onclick=()=>ic(.8);P("#minus").onclick=()=>ic(1.25);ke.onwheel=i=>{i.preventDefault(),ic(Math.exp(et(i.deltaY,-180,180)*.0014))};ke.oncontextmenu=i=>i.preventDefault();var Oi;ke.onpointerdown=i=>{document.pointerLockElement||(ke.setPointerCapture(i.pointerId),Oi=i)};ke.onlostpointercapture=()=>Oi=null;ke.onpointermove=i=>{if(!Oi||!(i.buttons&3))return;let e=i.clientX-Oi.clientX,t=i.clientY-Oi.clientY;if(nn.pose)return Oi=i,nn.drag(e,t);if(i.buttons===2||i.shiftKey){let n=fe.dist*.59/ke.clientHeight;fe.target.addScaledVector(new v(Math.cos(fe.az),0,-Math.sin(fe.az)),-e*n),fe.target.addScaledVector(new v(-Math.sin(fe.el)*Math.sin(fe.az),Math.cos(fe.el),-Math.sin(fe.el)*Math.cos(fe.az)),t*n)}else fe.az-=e*.008,fe.el=et(fe.el+t*.008,-.23,1.569);Oi=i,P("#view").value="Custom",Wt(!0)};var sf=ke.clientWidth/ke.clientHeight;new ResizeObserver(()=>{if(tn.active)return Wt();let i=ke.clientWidth/ke.clientHeight;i!==sf&&P("#view").value!=="Custom"?fn(P("#view").value):Wt(),sf=i}).observe(ke);fn();vt();})();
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
