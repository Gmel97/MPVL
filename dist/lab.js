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
(()=>{var So=0,ku=1;var ll=1;var cl=100;var ul=204,fl=205;var Tl=0,El=1,Cl=2,fs=3,Rl=4,Pl=5,Il=6,Ll=7,Ou=0;var Dl=300;var dl=1e3,ls=1001,hl=1002;var zu=1006;var Vu=1008;var Hu=1009;var Gu=1015;var Wu=1023;var ds=2300,wo=2301,bo=2302,pl=2400,ml=2401,gl=2402;var Fl="",wn="srgb",xl="srgb-linear",vl="linear",Mo="srgb";var Qi=7680;var yl=519;var _l=35044,mi=35048;var Di=2e3,Ao=2001;var er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ba=Math.PI/180,bl=180/Math.PI;function Ss(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Ee(i,e,t){return Math.max(e,Math.min(t,i))}function jd(i,e){return(i%e+e)%e}function Na(i,e,t){return(1-t)*i+t*e}function is(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ee(this.x,e.x,t.x),this.y=Ee(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ee(this.x,e,t),this.y=Ee(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ee(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],p=s[o+0],f=s[o+1],h=s[o+2],m=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=h,e[t+3]=m;return}if(d!==m||l!==p||c!==f||u!==h){let g=1-a,x=l*p+c*f+u*h+d*m,y=x>=0?1:-1,b=1-x*x;if(b>Number.EPSILON){let S=Math.sqrt(b),w=Math.atan2(S,x*y);g=Math.sin(g*w)/S,a=Math.sin(a*w)/S}let v=a*y;if(l=l*g+p*v,c=c*g+f*v,u=u*g+h*v,d=d*g+m*v,g===1-a){let S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[o],p=s[o+1],f=s[o+2],h=s[o+3];return e[t]=a*h+u*d+l*f-c*p,e[t+1]=l*h+u*p+c*d-a*f,e[t+2]=c*h+u*f+a*p-l*d,e[t+3]=u*h-a*d-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),d=a(s/2),p=l(n/2),f=l(r/2),h=l(s/2);switch(o){case"XYZ":this._x=p*u*d+c*f*h,this._y=c*f*d-p*u*h,this._z=c*u*h+p*f*d,this._w=c*u*d-p*f*h;break;case"YXZ":this._x=p*u*d+c*f*h,this._y=c*f*d-p*u*h,this._z=c*u*h-p*f*d,this._w=c*u*d+p*f*h;break;case"ZXY":this._x=p*u*d-c*f*h,this._y=c*f*d+p*u*h,this._z=c*u*h+p*f*d,this._w=c*u*d-p*f*h;break;case"ZYX":this._x=p*u*d-c*f*h,this._y=c*f*d+p*u*h,this._z=c*u*h-p*f*d,this._w=c*u*d+p*f*h;break;case"YZX":this._x=p*u*d+c*f*h,this._y=c*f*d+p*u*h,this._z=c*u*h-p*f*d,this._w=c*u*d-p*f*h;break;case"XZY":this._x=p*u*d-c*f*h,this._y=c*f*d-p*u*h,this._z=c*u*h+p*f*d,this._w=c*u*d+p*f*h;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],p=n+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ee(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=r*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},_=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ee(this.x,e.x,t.x),this.y=Ee(this.y,e.y,t.y),this.z=Ee(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ee(this.x,e,t),this.y=Ee(this.y,e,t),this.z=Ee(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ka.copy(this).projectOnVector(e),this.sub(ka)}reflect(e){return this.sub(ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ee(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ka=new _,vu=new On,be=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],p=n[2],f=n[5],h=n[8],m=r[0],g=r[3],x=r[6],y=r[1],b=r[4],v=r[7],S=r[2],w=r[5],I=r[8];return s[0]=o*m+a*y+l*S,s[3]=o*g+a*b+l*w,s[6]=o*x+a*v+l*I,s[1]=c*m+u*y+d*S,s[4]=c*g+u*b+d*w,s[7]=c*x+u*v+d*I,s[2]=p*m+f*y+h*S,s[5]=p*g+f*b+h*w,s[8]=p*x+f*v+h*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,p=a*l-u*s,f=c*s-o*l,h=t*d+n*p+r*f;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/h;return e[0]=d*m,e[1]=(r*c-u*n)*m,e[2]=(a*n-r*o)*m,e[3]=p*m,e[4]=(u*t-r*l)*m,e[5]=(r*s-a*t)*m,e[6]=f*m,e[7]=(n*l-c*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Oa.makeScale(e,t)),this}rotate(e){return this.premultiply(Oa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Oa=new be;function Xu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ml(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var yu={};function Sl(i){i in yu||(yu[i]=!0,console.warn(i))}var _u=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){let i={enabled:!0,workingColorSpace:xl,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mo&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mo&&(r.r=Pr(r.r),r.g=Pr(r.g),r.b=Pr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fl?vl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Sl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Sl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xl]:{primaries:e,whitePoint:n,transfer:vl,toXYZ:_u,fromXYZ:bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:n,transfer:Mo,toXYZ:_u,fromXYZ:bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}var Sn=Zd();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,To=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=Ml("canvas")),_r.width=e.width,_r.height=e.height;let r=_r.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ml("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jd=0,Eo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(za(r[o].image)):s.push(za(r[o]))}else s=za(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kd=0,Va=new _,Ir=class i extends er{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ls,r=ls,s=zu,o=Vu,a=Wu,l=Hu,c=i.DEFAULT_ANISOTROPY,u=Fl){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Ss(),this.name="",this.source=new Eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Va).x}get height(){return this.source.getSize(Va).y}get depth(){return this.source.getSize(Va).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dl:e.x=e.x-Math.floor(e.x);break;case ls:e.x=e.x<0?0:1;break;case hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dl:e.y=e.y-Math.floor(e.y);break;case ls:e.y=e.y<0?0:1;break;case hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ir.DEFAULT_IMAGE=null;Ir.DEFAULT_MAPPING=Dl;Ir.DEFAULT_ANISOTROPY=1;var Lr=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],p=l[1],f=l[5],h=l[9],m=l[2],g=l[6],x=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-m)<.01&&Math.abs(h-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+m)<.1&&Math.abs(h+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(f+1)/2,S=(x+1)/2,w=(u+p)/4,I=(d+m)/4,C=(h+g)/4;return b>v&&b>S?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=w/n,s=I/n):v>S?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=w/r,s=C/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=I/s,r=C/s),this.set(n,r,s,t),this}let y=Math.sqrt((g-h)*(g-h)+(d-m)*(d-m)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(g-h)/y,this.y=(d-m)/y,this.z=(p-u)/y,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ee(this.x,e.x,t.x),this.y=Ee(this.y,e.y,t.y),this.z=Ee(this.z,e.z,t.z),this.w=Ee(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ee(this.x,e,t),this.y=Ee(this.y,e,t),this.z=Ee(this.z,e,t),this.w=Ee(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var zn=class{constructor(e=new _(1/0,1/0,1/0),t=new _(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(s,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),to.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(e.matrixWorld),this.union(to)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),no.subVectors(this.max,rs),br.subVectors(e.a,rs),Mr.subVectors(e.b,rs),Sr.subVectors(e.c,rs),Ti.subVectors(Mr,br),Ei.subVectors(Sr,Mr),ji.subVectors(br,Sr);let t=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-ji.z,ji.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,ji.z,0,-ji.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-ji.y,ji.x,0];return!Ha(t,br,Mr,Sr,no)||(t=[1,0,0,0,1,0,0,0,1],!Ha(t,br,Mr,Sr,no))?!1:(io.crossVectors(Ti,Ei),t=[io.x,io.y,io.z],Ha(t,br,Mr,Sr,no))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ci=[new _,new _,new _,new _,new _,new _,new _,new _],Un=new _,to=new zn,br=new _,Mr=new _,Sr=new _,Ti=new _,Ei=new _,ji=new _,rs=new _,no=new _,io=new _,Zi=new _;function Ha(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Zi.fromArray(i,s);let a=r.x*Math.abs(Zi.x)+r.y*Math.abs(Zi.y)+r.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),u=n.dot(Zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Qd=new zn,ss=new _,Ga=new _,Dr=class{constructor(e=new _,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ss.subVectors(e,this.center);let t=ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ss,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ss.copy(e.center).add(Ga)),this.expandByPoint(ss.copy(e.center).sub(Ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ui=new _,Wa=new _,ro=new _,Ci=new _,Xa=new _,so=new _,qa=new _,tr=class{constructor(e=new _,t=new _(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wa.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(Wa);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ro),a=Ci.dot(this.direction),l=-Ci.dot(ro),c=Ci.lengthSq(),u=Math.abs(1-o*o),d,p,f,h;if(u>0)if(d=o*l-a,p=o*a-l,h=s*u,d>=0)if(p>=-h)if(p<=h){let m=1/u;d*=m,p*=m,f=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;else p=-s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;else p<=-h?(d=Math.max(0,-(-o*s+a)),p=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+p*(p+2*l)+c):p<=h?(d=0,p=Math.min(Math.max(-s,-l),s),f=p*(p+2*l)+c):(d=Math.max(0,-(o*s+a)),p=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+p*(p+2*l)+c);else p=o>0?-s:s,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Wa).addScaledVector(ro,p),f}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),r=ui.dot(ui)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-p.z)*d,l=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,l=(e.min.z-p.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,r,s){Xa.subVectors(t,e),so.subVectors(n,e),qa.crossVectors(Xa,so);let o=this.direction.dot(qa),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,e);let l=a*this.direction.dot(so.crossVectors(Ci,so));if(l<0)return null;let c=a*this.direction.dot(Xa.cross(Ci));if(c<0||l+c>o)return null;let u=-a*Ci.dot(qa);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class i{constructor(e,t,n,r,s,o,a,l,c,u,d,p,f,h,m,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,d,p,f,h,m,g)}set(e,t,n,r,s,o,a,l,c,u,d,p,f,h,m,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=s,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=d,x[14]=p,x[3]=f,x[7]=h,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/wr.setFromMatrixColumn(e,0).length(),s=1/wr.setFromMatrixColumn(e,1).length(),o=1/wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let p=o*u,f=o*d,h=a*u,m=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+h*c,t[5]=p-m*c,t[9]=-a*l,t[2]=m-p*c,t[6]=h+f*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*u,f=l*d,h=c*u,m=c*d;t[0]=p+m*a,t[4]=h*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-h,t[6]=m+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*u,f=l*d,h=c*u,m=c*d;t[0]=p-m*a,t[4]=-o*d,t[8]=h+f*a,t[1]=f+h*a,t[5]=o*u,t[9]=m-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*u,f=o*d,h=a*u,m=a*d;t[0]=l*u,t[4]=h*c-f,t[8]=p*c+m,t[1]=l*d,t[5]=m*c+p,t[9]=f*c-h,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,f=o*c,h=a*l,m=a*c;t[0]=l*u,t[4]=m-p*d,t[8]=h*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+h,t[10]=p-m*d}else if(e.order==="XZY"){let p=o*l,f=o*c,h=a*l,m=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=p*d+m,t[5]=o*u,t[9]=f*d-h,t[2]=h*d-f,t[6]=a*u,t[10]=m*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eh,e,th)}lookAt(e,t,n){let r=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Ri.crossVectors(n,hn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Ri.crossVectors(n,hn)),Ri.normalize(),oo.crossVectors(hn,Ri),r[0]=Ri.x,r[4]=oo.x,r[8]=hn.x,r[1]=Ri.y,r[5]=oo.y,r[9]=hn.y,r[2]=Ri.z,r[6]=oo.z,r[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],p=n[9],f=n[13],h=n[2],m=n[6],g=n[10],x=n[14],y=n[3],b=n[7],v=n[11],S=n[15],w=r[0],I=r[4],C=r[8],F=r[12],O=r[1],z=r[5],q=r[9],R=r[13],T=r[2],B=r[6],j=r[10],G=r[14],P=r[3],D=r[7],ee=r[11],se=r[15];return s[0]=o*w+a*O+l*T+c*P,s[4]=o*I+a*z+l*B+c*D,s[8]=o*C+a*q+l*j+c*ee,s[12]=o*F+a*R+l*G+c*se,s[1]=u*w+d*O+p*T+f*P,s[5]=u*I+d*z+p*B+f*D,s[9]=u*C+d*q+p*j+f*ee,s[13]=u*F+d*R+p*G+f*se,s[2]=h*w+m*O+g*T+x*P,s[6]=h*I+m*z+g*B+x*D,s[10]=h*C+m*q+g*j+x*ee,s[14]=h*F+m*R+g*G+x*se,s[3]=y*w+b*O+v*T+S*P,s[7]=y*I+b*z+v*B+S*D,s[11]=y*C+b*q+v*j+S*ee,s[15]=y*F+b*R+v*G+S*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],p=e[10],f=e[14],h=e[3],m=e[7],g=e[11],x=e[15];return h*(+s*l*d-r*c*d-s*a*p+n*c*p+r*a*f-n*l*f)+m*(+t*l*f-t*c*p+s*o*p-r*o*f+r*c*u-s*l*u)+g*(+t*c*d-t*a*f-s*o*d+n*o*f+s*a*u-n*c*u)+x*(-r*a*u-t*l*d+t*a*p+r*o*d-n*o*p+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],p=e[10],f=e[11],h=e[12],m=e[13],g=e[14],x=e[15],y=d*g*c-m*p*c+m*l*f-a*g*f-d*l*x+a*p*x,b=h*p*c-u*g*c-h*l*f+o*g*f+u*l*x-o*p*x,v=u*m*c-h*d*c+h*a*f-o*m*f-u*a*x+o*d*x,S=h*d*l-u*m*l-h*a*p+o*m*p+u*a*g-o*d*g,w=t*y+n*b+r*v+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/w;return e[0]=y*I,e[1]=(m*p*s-d*g*s-m*r*f+n*g*f+d*r*x-n*p*x)*I,e[2]=(a*g*s-m*l*s+m*r*c-n*g*c-a*r*x+n*l*x)*I,e[3]=(d*l*s-a*p*s-d*r*c+n*p*c+a*r*f-n*l*f)*I,e[4]=b*I,e[5]=(u*g*s-h*p*s+h*r*f-t*g*f-u*r*x+t*p*x)*I,e[6]=(h*l*s-o*g*s-h*r*c+t*g*c+o*r*x-t*l*x)*I,e[7]=(o*p*s-u*l*s+u*r*c-t*p*c-o*r*f+t*l*f)*I,e[8]=v*I,e[9]=(h*d*s-u*m*s-h*n*f+t*m*f+u*n*x-t*d*x)*I,e[10]=(o*m*s-h*a*s+h*n*c-t*m*c-o*n*x+t*a*x)*I,e[11]=(u*a*s-o*d*s-u*n*c+t*d*c+o*n*f-t*a*f)*I,e[12]=S*I,e[13]=(u*m*r-h*d*r+h*n*p-t*m*p-u*n*g+t*d*g)*I,e[14]=(h*a*r-o*m*r-h*n*l+t*m*l+o*n*g-t*a*g)*I,e[15]=(o*d*r-u*a*r+u*n*l-t*d*l-o*n*p+t*a*p)*I,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,p=s*c,f=s*u,h=s*d,m=o*u,g=o*d,x=a*d,y=l*c,b=l*u,v=l*d,S=n.x,w=n.y,I=n.z;return r[0]=(1-(m+x))*S,r[1]=(f+v)*S,r[2]=(h-b)*S,r[3]=0,r[4]=(f-v)*w,r[5]=(1-(p+x))*w,r[6]=(g+y)*w,r[7]=0,r[8]=(h+b)*I,r[9]=(g-y)*I,r[10]=(1-(p+m))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=wr.set(r[0],r[1],r[2]).length(),o=wr.set(r[4],r[5],r[6]).length(),a=wr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Bn.copy(this);let c=1/s,u=1/o,d=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,t.setFromRotationMatrix(Bn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Di,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(n-r),p=(t+e)/(t-e),f=(n+r)/(n-r),h,m;if(l)h=s/(o-s),m=o*s/(o-s);else if(a===Di)h=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Ao)h=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Di,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-r),p=-(t+e)/(t-e),f=-(n+r)/(n-r),h,m;if(l)h=1/(o-s),m=o/(o-s);else if(a===Di)h=-2/(o-s),m=-(o+s)/(o-s);else if(a===Ao)h=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=h,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wr=new _,Bn=new Le,eh=new _(0,0,0),th=new _(1,1,1),Ri=new _,oo=new _,hn=new _,Mu=new Le,Su=new On,Fi=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Su.setFromEuler(this),this.setFromQuaternion(Su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nh=0,wu=new _,Ar=new On,fi=new Le,ao=new _,os=new _,ih=new _,rh=new On,Au=new _(1,0,0),Tu=new _(0,1,0),Eu=new _(0,0,1),Cu={type:"added"},sh={type:"removed"},Tr={type:"childadded",child:null},Ya={type:"childremoved",child:null},Qn=class i extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new _,t=new Fi,n=new On,r=new _(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new be}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(Au,e)}rotateY(e){return this.rotateOnAxis(Tu,e)}rotateZ(e){return this.rotateOnAxis(Eu,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Au,e)}translateY(e){return this.translateOnAxis(Tu,e)}translateZ(e){return this.translateOnAxis(Eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(os,ao,this.up):fi.lookAt(ao,os,this.up),this.quaternion.setFromRotationMatrix(fi),r&&(fi.extractRotation(r.matrixWorld),Ar.setFromRotationMatrix(fi),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sh),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cu),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,e,ih),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,rh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),p=o(e.skeletons),f=o(e.animations),h=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),h.length>0&&(n.nodes=h)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Qn.DEFAULT_UP=new _(0,1,0);Qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new _,di=new _,$a=new _,hi=new _,Er=new _,Cr=new _,Ru=new _,ja=new _,Za=new _,Ja=new _,Ka=new Lr,Qa=new Lr,el=new Lr,Li=class i{constructor(e=new _,t=new _,n=new _){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Nn.subVectors(e,t),r.cross(Nn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Nn.subVectors(r,t),di.subVectors(n,t),$a.subVectors(e,t);let o=Nn.dot(Nn),a=Nn.dot(di),l=Nn.dot($a),c=di.dot(di),u=di.dot($a),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let p=1/d,f=(c*l-a*u)*p,h=(o*u-a*l)*p;return s.set(1-f-h,h,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ka.setScalar(0),Qa.setScalar(0),el.setScalar(0),Ka.fromBufferAttribute(e,t),Qa.fromBufferAttribute(e,n),el.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ka,s.x),o.addScaledVector(Qa,s.y),o.addScaledVector(el,s.z),o}static isFrontFacing(e,t,n,r){return Nn.subVectors(n,t),di.subVectors(e,t),Nn.cross(di).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Nn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Nn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Er.subVectors(r,n),Cr.subVectors(s,n),ja.subVectors(e,n);let l=Er.dot(ja),c=Cr.dot(ja);if(l<=0&&c<=0)return t.copy(n);Za.subVectors(e,r);let u=Er.dot(Za),d=Cr.dot(Za);if(u>=0&&d<=u)return t.copy(r);let p=l*d-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Er,o);Ja.subVectors(e,s);let f=Er.dot(Ja),h=Cr.dot(Ja);if(h>=0&&f<=h)return t.copy(s);let m=f*c-l*h;if(m<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Cr,a);let g=u*h-f*d;if(g<=0&&d-u>=0&&f-h>=0)return Ru.subVectors(s,r),a=(d-u)/(d-u+(f-h)),t.copy(r).addScaledVector(Ru,a);let x=1/(g+m+p);return o=m*x,a=p*x,t.copy(n).addScaledVector(Er,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},lo={h:0,s:0,l:0};function tl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var vt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Sn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Sn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Sn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Sn.workingColorSpace){if(e=jd(e,1),t=Ee(t,0,1),n=Ee(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=tl(o,s,e+1/3),this.g=tl(o,s,e),this.b=tl(o,s,e-1/3)}return Sn.colorSpaceToWorking(this,r),this}setStyle(e,t=wn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let n=qu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return Sn.workingToColorSpace(Vt.copy(this),e),Math.round(Ee(Vt.r*255,0,255))*65536+Math.round(Ee(Vt.g*255,0,255))*256+Math.round(Ee(Vt.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Sn.workingColorSpace){Sn.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,r=Vt.g,s=Vt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Sn.workingColorSpace){return Sn.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=wn){Sn.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,r=Vt.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(lo);let n=Na(Pi.h,lo.h,t),r=Na(Pi.s,lo.s,t),s=Na(Pi.l,lo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new vt;vt.NAMES=qu;var oh=0,Co=class extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=ll,this.side=So,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=fl,this.blendEquation=cl,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ll&&(n.blending=this.blending),this.side!==So&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ul&&(n.blendSrc=this.blendSrc),this.blendDst!==fl&&(n.blendDst=this.blendDst),this.blendEquation!==cl&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ro=class extends Co{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xt=new _,co=new Se,ah=0,jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ah++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_l,this.updateRanges=[],this.gpuType=Gu,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=is(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=is(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=is(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=is(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=is(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),n=rn(n,this.array),r=rn(r,this.array),s=rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_l&&(e.usage=this.usage),e}};var Po=class extends jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Io=class extends jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},lh=0,Mn=new Le,nl=new Qn,Rr=new _,pn=new zn,as=new zn,Et=new _,ct=class i extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xu(e)?Io:Po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new be().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return nl.lookAt(e),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new _(-1/0,-1/0,-1/0),new _(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new _,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];as.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(pn.min,as.min),pn.expandByPoint(Et),Et.addVectors(pn.max,as.max),pn.expandByPoint(Et)):(pn.expandByPoint(as.min),pn.expandByPoint(as.max))}pn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Et.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Et));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Et.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(e,c),Et.add(Rr)),r=Math.max(r,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new _,l[C]=new _;let c=new _,u=new _,d=new _,p=new Se,f=new Se,h=new Se,m=new _,g=new _;function x(C,F,O){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,F),d.fromBufferAttribute(n,O),p.fromBufferAttribute(s,C),f.fromBufferAttribute(s,F),h.fromBufferAttribute(s,O),u.sub(c),d.sub(c),f.sub(p),h.sub(p);let z=1/(f.x*h.y-h.x*f.y);isFinite(z)&&(m.copy(u).multiplyScalar(h.y).addScaledVector(d,-f.y).multiplyScalar(z),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-h.x).multiplyScalar(z),a[C].add(m),a[F].add(m),a[O].add(m),l[C].add(g),l[F].add(g),l[O].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,F=y.length;C<F;++C){let O=y[C],z=O.start,q=O.count;for(let R=z,T=z+q;R<T;R+=3)x(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new _,v=new _,S=new _,w=new _;function I(C){S.fromBufferAttribute(r,C),w.copy(S);let F=a[C];b.copy(F),b.sub(S.multiplyScalar(S.dot(F))).normalize(),v.crossVectors(w,F);let z=v.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,z)}for(let C=0,F=y.length;C<F;++C){let O=y[C],z=O.start,q=O.count;for(let R=z,T=z+q;R<T;R+=3)I(e.getX(R+0)),I(e.getX(R+1)),I(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let r=new _,s=new _,o=new _,a=new _,l=new _,c=new _,u=new _,d=new _;if(e)for(let p=0,f=e.count;p<f;p+=3){let h=e.getX(p+0),m=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,h),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,h),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(h,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,p=new c.constructor(l.length*u),f=0,h=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*u;for(let x=0;x<u;x++)p[h++]=c[f++]}return new jt(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let p=c[u],f=e(p,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let p=0,f=d.length;p<f;p++)u.push(d[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pu=new Le,Ji=new tr,uo=new Dr,Iu=new _,fo=new _,ho=new _,po=new _,il=new _,mo=new _,Lu=new _,go=new _,Ct=class extends Qn{constructor(e=new ct,t=new Ro){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){mo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(il.fromBufferAttribute(d,e),o?mo.addScaledVector(il,u):mo.addScaledVector(il.sub(t),u))}t.add(mo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(s),Ji.copy(e.ray).recast(e.near),!(uo.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(uo,Iu)===null||Ji.origin.distanceToSquared(Iu)>(e.far-e.near)**2))&&(Pu.copy(s).invert(),Ji.copy(e.ray).applyMatrix4(Pu),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,p=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let h=0,m=p.length;h<m;h++){let g=p[h],x=o[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,S=b;v<S;v+=3){let w=a.getX(v),I=a.getX(v+1),C=a.getX(v+2);r=xo(this,x,e,n,c,u,d,w,I,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let h=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=h,x=m;g<x;g+=3){let y=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);r=xo(this,o,e,n,c,u,d,y,b,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let h=0,m=p.length;h<m;h++){let g=p[h],x=o[g.materialIndex],y=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,S=b;v<S;v+=3){let w=v,I=v+1,C=v+2;r=xo(this,x,e,n,c,u,d,w,I,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let h=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let g=h,x=m;g<x;g+=3){let y=g,b=g+1,v=g+2;r=xo(this,o,e,n,c,u,d,y,b,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function ch(i,e,t,n,r,s,o,a){let l;if(e.side===ku?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===So,a),l===null)return null;go.copy(a),go.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(go);return c<t.near||c>t.far?null:{distance:c,point:go.clone(),object:i}}function xo(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,fo),i.getVertexPosition(l,ho),i.getVertexPosition(c,po);let u=ch(i,e,t,n,fo,ho,po,Lu);if(u){let d=new _;Li.getBarycoord(Lu,fo,ho,po,d),r&&(u.uv=Li.getInterpolatedAttribute(r,a,l,c,d,new Se)),s&&(u.uv1=Li.getInterpolatedAttribute(s,a,l,c,d,new Se)),o&&(u.normal=Li.getInterpolatedAttribute(o,a,l,c,d,new _),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new _,materialIndex:0};Li.getNormal(fo,ho,po,p.normal),u.face=p,u.barycoord=d}return u}var nr=class i extends ct{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],p=0,f=0;h("z","y","x",-1,-1,n,t,e,o,s,0),h("z","y","x",1,-1,n,t,-e,o,s,1),h("x","z","y",1,1,e,n,t,r,o,2),h("x","z","y",1,-1,e,n,-t,r,o,3),h("x","y","z",1,-1,e,t,n,r,s,4),h("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(d,2));function h(m,g,x,y,b,v,S,w,I,C,F){let O=v/I,z=S/C,q=v/2,R=S/2,T=w/2,B=I+1,j=C+1,G=0,P=0,D=new _;for(let ee=0;ee<j;ee++){let se=ee*z-R;for(let Ce=0;Ce<B;Ce++){let He=Ce*O-q;D[m]=He*y,D[g]=se*b,D[x]=T,c.push(D.x,D.y,D.z),D[m]=0,D[g]=0,D[x]=w>0?1:-1,u.push(D.x,D.y,D.z),d.push(Ce/I),d.push(1-ee/C),G+=1}}for(let ee=0;ee<C;ee++)for(let se=0;se<I;se++){let Ce=p+se+B*ee,He=p+se+B*(ee+1),dt=p+(se+1)+B*(ee+1),ge=p+(se+1)+B*ee;l.push(Ce,He,ge),l.push(He,dt,ge),P+=6}a.addGroup(f,P,F),f+=P,p+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yu(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=Yu(i[t]);for(let r in n)e[r]=n[r]}return e}var Lo=class extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new _,Du=new Se,Fu=new Se,ps=class extends Lo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bl*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Du,Fu),t.subVectors(Fu,Du)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Fr=class extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var rl=new _,uh=new _,fh=new be,kn=class{constructor(e=new _(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rl.subVectors(n,t).cross(uh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(rl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fh.getNormalMatrix(e),r=this.coplanarPoint(rl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Dr,dh=new Se(.5,.5),vo=new _,ms=class{constructor(e=new kn,t=new kn,n=new kn,r=new kn,s=new kn,o=new kn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],p=s[6],f=s[7],h=s[8],m=s[9],g=s[10],x=s[11],y=s[12],b=s[13],v=s[14],S=s[15];if(r[0].setComponents(c-o,f-u,x-h,S-y).normalize(),r[1].setComponents(c+o,f+u,x+h,S+y).normalize(),r[2].setComponents(c+a,f+d,x+m,S+b).normalize(),r[3].setComponents(c-a,f-d,x-m,S-b).normalize(),n)r[4].setComponents(l,p,g,v).normalize(),r[5].setComponents(c-l,f-p,x-g,S-v).normalize();else if(r[4].setComponents(c-l,f-p,x-g,S-v).normalize(),t===Di)r[5].setComponents(c+l,f+p,x+g,S+v).normalize();else if(t===Ao)r[5].setComponents(l,p,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);let t=dh.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vo.x=r.normal.x>0?e.max.x:e.min.x,vo.y=r.normal.y>0?e.max.y:e.min.y,vo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var gs=class i extends ct{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],p=[],f=[],h=0,m=[],g=n/2,x=0;y(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(p,3)),this.setAttribute("uv",new Xe(f,2));function y(){let v=new _,S=new _,w=0,I=(t-e)/n;for(let C=0;C<=s;C++){let F=[],O=C/s,z=O*(t-e)+e;for(let q=0;q<=r;q++){let R=q/r,T=R*l+a,B=Math.sin(T),j=Math.cos(T);S.x=z*B,S.y=-O*n+g,S.z=z*j,d.push(S.x,S.y,S.z),v.set(B,I,j).normalize(),p.push(v.x,v.y,v.z),f.push(R,1-O),F.push(h++)}m.push(F)}for(let C=0;C<r;C++)for(let F=0;F<s;F++){let O=m[F][C],z=m[F+1][C],q=m[F+1][C+1],R=m[F][C+1];(e>0||F!==0)&&(u.push(O,z,R),w+=3),(t>0||F!==s-1)&&(u.push(z,q,R),w+=3)}c.addGroup(x,w,0),x+=w}function b(v){let S=h,w=new Se,I=new _,C=0,F=v===!0?e:t,O=v===!0?1:-1;for(let q=1;q<=r;q++)d.push(0,g*O,0),p.push(0,O,0),f.push(.5,.5),h++;let z=h;for(let q=0;q<=r;q++){let T=q/r*l+a,B=Math.cos(T),j=Math.sin(T);I.x=F*j,I.y=g*O,I.z=F*B,d.push(I.x,I.y,I.z),p.push(0,O,0),w.x=B*.5+.5,w.y=j*.5*O+.5,f.push(w.x,w.y),h++}for(let q=0;q<r;q++){let R=S+q,T=z+q;v===!0?u.push(T,T+1,R):u.push(T+1,T,R),C+=3}c.addGroup(x,C,v===!0?1:2),x+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var An=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],p=n[r+1]-u,f=(o-u)/p;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Se:new _);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new _,r=[],s=[],o=[],a=new _,l=new Le;for(let f=0;f<=e;f++){let h=f/e;r[f]=this.getTangentAt(h,new _)}s[0]=new _,o[0]=new _;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let h=Math.acos(Ee(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,h))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Ee(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let h=1;h<=e;h++)s[h].applyMatrix4(l.makeRotationAxis(r[h],f*h)),o[h].crossVectors(r[h],s[h])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xs=class extends An{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Se){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*u-f*d+this.aX,c=p*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Do=class extends xs{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ul(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let p=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;p*=u,f*=u,r(o,a,p,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var yo=new _,sl=new Ul,ol=new Ul,al=new Ul,ir=class extends An{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new _){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(yo.subVectors(r[0],r[1]).add(r[0]),c=yo);let d=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(yo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=yo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,h=Math.pow(c.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(u),f);m<1e-4&&(m=1),h<1e-4&&(h=m),g<1e-4&&(g=m),sl.initNonuniformCatmullRom(c.x,d.x,p.x,u.x,h,m,g),ol.initNonuniformCatmullRom(c.y,d.y,p.y,u.y,h,m,g),al.initNonuniformCatmullRom(c.z,d.z,p.z,u.z,h,m,g)}else this.curveType==="catmullrom"&&(sl.initCatmullRom(c.x,d.x,p.x,u.x,this.tension),ol.initCatmullRom(c.y,d.y,p.y,u.y,this.tension),al.initCatmullRom(c.z,d.z,p.z,u.z,this.tension));return n.set(sl.calc(l),ol.calc(l),al.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new _().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uu(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function hh(i,e){let t=1-i;return t*t*e}function ph(i,e){return 2*(1-i)*i*e}function mh(i,e){return i*i*e}function cs(i,e,t,n){return hh(i,e)+ph(i,t)+mh(i,n)}function gh(i,e){let t=1-i;return t*t*t*e}function xh(i,e){let t=1-i;return 3*t*t*i*e}function vh(i,e){return 3*(1-i)*i*i*e}function yh(i,e){return i*i*i*e}function us(i,e,t,n,r){return gh(i,e)+xh(i,t)+vh(i,n)+yh(i,r)}var Fo=class extends An{constructor(e=new Se,t=new Se,n=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Se){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(us(e,r.x,s.x,o.x,a.x),us(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends An{constructor(e=new _,t=new _,n=new _,r=new _){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new _){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(us(e,r.x,s.x,o.x,a.x),us(e,r.y,s.y,o.y,a.y),us(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends An{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends An{constructor(e=new _,t=new _){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new _){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends An{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(cs(e,r.x,s.x,o.x),cs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vs=class extends An{constructor(e=new _,t=new _,n=new _){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(cs(e,r.x,s.x,o.x),cs(e,r.y,s.y,o.y),cs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Uu(a,l.x,c.x,u.x,d.x),Uu(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Se().fromArray(r))}return this}},_h=Object.freeze({__proto__:null,ArcCurve:Do,CatmullRomCurve3:ir,CubicBezierCurve:Fo,CubicBezierCurve3:Uo,EllipseCurve:xs,LineCurve:Bo,LineCurve3:No,QuadraticBezierCurve:ko,QuadraticBezierCurve3:vs,SplineCurve:Oo});var ys=class i extends ct{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new _,p=new _,f=[],h=[],m=[],g=[];for(let x=0;x<=n;x++){let y=[],b=x/n,v=0;x===0&&o===0?v=.5/t:x===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let w=S/t;d.x=-e*Math.cos(r+w*s)*Math.sin(o+b*a),d.y=e*Math.cos(o+b*a),d.z=e*Math.sin(r+w*s)*Math.sin(o+b*a),h.push(d.x,d.y,d.z),p.copy(d).normalize(),m.push(p.x,p.y,p.z),g.push(w+v,1-b),y.push(c++)}u.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let b=u[x][y+1],v=u[x][y],S=u[x+1][y],w=u[x+1][y+1];(x!==0||o>0)&&f.push(b,v,w),(x!==n-1||l<Math.PI)&&f.push(v,S,w)}this.setIndex(f),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(m,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _s=class i extends ct{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new _,d=new _,p=new _;for(let f=0;f<=n;f++)for(let h=0;h<=r;h++){let m=h/r*s,g=f/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(m),d.y=(e+t*Math.cos(g))*Math.sin(m),d.z=t*Math.sin(g),a.push(d.x,d.y,d.z),u.x=e*Math.cos(m),u.y=e*Math.sin(m),p.subVectors(d,u).normalize(),l.push(p.x,p.y,p.z),c.push(h/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let h=1;h<=r;h++){let m=(r+1)*f+h-1,g=(r+1)*(f-1)+h-1,x=(r+1)*(f-1)+h,y=(r+1)*f+h;o.push(m,g,y),o.push(g,x,y)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ur=class i extends ct{constructor(e=new vs(new _(-1,-1,0),new _(-1,1,0),new _(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new _,l=new _,c=new Se,u=new _,d=[],p=[],f=[],h=[];m(),this.setIndex(h),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(p,3)),this.setAttribute("uv",new Xe(f,2));function m(){for(let b=0;b<t;b++)g(b);g(s===!1?t:0),y(),x()}function g(b){u=e.getPointAt(b/t,u);let v=o.normals[b],S=o.binormals[b];for(let w=0;w<=r;w++){let I=w/r*Math.PI*2,C=Math.sin(I),F=-Math.cos(I);l.x=F*v.x+C*S.x,l.y=F*v.y+C*S.y,l.z=F*v.z+C*S.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function x(){for(let b=1;b<=t;b++)for(let v=1;v<=r;v++){let S=(r+1)*(b-1)+(v-1),w=(r+1)*b+(v-1),I=(r+1)*b+v,C=(r+1)*(b-1)+v;h.push(S,w,C),h.push(w,I,C)}}function y(){for(let b=0;b<=t;b++)for(let v=0;v<=r;v++)c.x=b/t,c.y=v/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new _h[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function _o(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zo=class extends rr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pl,endingEnd:pl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ml:s=e,a=2*t-n;break;case gl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ml:o=e,l=2*n-t;break;case gl:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,h=(n-t)/(r-t),m=h*h,g=m*h,x=-p*g+2*p*m-p*h,y=(1+p)*g+(-1.5-2*p)*m+(-.5+p)*h+1,b=(-1-f)*g+(1.5+f)*m+.5*h,v=f*g-f*m;for(let S=0;S!==a;++S)s[S]=x*o[u+S]+y*o[c+S]+b*o[l+S]+v*o[d+S];return s}},Vo=class extends rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),d=1-u;for(let p=0;p!==a;++p)s[p]=o[c+p]*d+o[l+p]*u;return s}},Ho=class extends rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_o(t,this.TimeBufferType),this.values=_o(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_o(e.times,Array),values:_o(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ds:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case bo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ds;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&bh(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===bo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*n,p=d-n,f=d+n;for(let h=0;h!==n;++h){let m=t[d+h];if(m!==t[p+h]||m!==t[f+h]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=wo;var Ui=class extends mn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=ds;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}};Go.prototype.ValueTypeName="color";var Wo=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}};Wo.prototype.ValueTypeName="number";var Xo=class extends rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)On.slerpFlat(s,0,o,c-a,o,c,l);return s}},bs=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Xo(this.times,this.values,this.getValueSize(),e)}};bs.prototype.ValueTypeName="quaternion";bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends mn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=ds;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends mn{constructor(e,t,n,r){super(e,t,n,r)}};qo.prototype.ValueTypeName="vector";var Yo=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=c.length;d<p;d+=2){let f=c[d],h=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return h}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},$u=new Yo,$o=class{constructor(e){this.manager=e!==void 0?e:$u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bl="\\[\\]\\.:\\/",Mh=new RegExp("["+Bl+"]","g"),Nl="[^"+Bl+"]",Sh="[^"+Bl.replace("\\.","")+"]",wh=/((?:WC+[\/:])*)/.source.replace("WC",Nl),Ah=/(WCOD+)?/.source.replace("WCOD",Sh),Th=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),Eh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),Ch=new RegExp("^"+wh+Ah+Th+Eh+"$"),Rh=["material","materials","bones","map"],wl=class{constructor(e,t,n){let r=n||Qe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qe=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mh,"")}static parseTrackName(e){let t=Ch.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Rh.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=wl;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sg=new Float32Array(1);var Bu=new Le,Ms=class{constructor(e,t,n=0,r=1/0){this.ray=new tr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bu),this}intersectObject(e,t=!0,n=[]){return Al(e,this,n,t),n.sort(Nu),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Al(e[r],this,n,t);return n.sort(Nu),n}};function Nu(i,e){return i.distance-e.distance}function Al(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Al(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Bh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nh=`#ifdef USE_ALPHAHASH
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
#endif`,kh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Oh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hh=`#ifdef USE_AOMAP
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
#endif`,Gh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wh=`#ifdef USE_BATCHING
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
#endif`,Xh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$h=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jh=`#ifdef USE_IRIDESCENCE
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
#endif`,Zh=`#ifdef USE_BUMPMAP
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
#endif`,Jh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sp=`#define PI 3.141592653589793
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
} // validated`,op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ep=`uniform bool receiveShadow;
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
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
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
#endif`,Fp=`struct PhysicalMaterial {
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
}`,Up=`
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_m=`float getShadowMask() {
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
}`,bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`#include <common>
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
}`,Hm=`#if DEPTH_PACKING == 3200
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
}`,Gm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,$m=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#define LAMBERT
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
}`,Km=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,e0=`#define MATCAP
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
}`,t0=`#define NORMAL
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
}`,n0=`#define NORMAL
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
}`,i0=`#define PHONG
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
}`,r0=`#define PHONG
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
}`,s0=`#define STANDARD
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
}`,o0=`#define STANDARD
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
}`,a0=`#define TOON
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
}`,l0=`#define TOON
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
}`,c0=`uniform float size;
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
}`,u0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,d0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,p0=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:Bh,alphahash_pars_fragment:Nh,alphamap_fragment:kh,alphamap_pars_fragment:Oh,alphatest_fragment:zh,alphatest_pars_fragment:Vh,aomap_fragment:Hh,aomap_pars_fragment:Gh,batching_pars_vertex:Wh,batching_vertex:Xh,begin_vertex:qh,beginnormal_vertex:Yh,bsdfs:$h,iridescence_fragment:jh,bumpmap_pars_fragment:Zh,clipping_planes_fragment:Jh,clipping_planes_pars_fragment:Kh,clipping_planes_pars_vertex:Qh,clipping_planes_vertex:ep,color_fragment:tp,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:rp,common:sp,cube_uv_reflection_fragment:op,defaultnormal_vertex:ap,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:up,emissivemap_pars_fragment:fp,colorspace_fragment:dp,colorspace_pars_fragment:hp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:xp,envmap_physical_pars_fragment:Cp,envmap_vertex:vp,fog_vertex:yp,fog_pars_vertex:_p,fog_fragment:bp,fog_pars_fragment:Mp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:wp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Tp,lights_pars_begin:Ep,lights_toon_fragment:Rp,lights_toon_pars_fragment:Pp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Lp,lights_physical_fragment:Dp,lights_physical_pars_fragment:Fp,lights_fragment_begin:Up,lights_fragment_maps:Bp,lights_fragment_end:Np,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:zp,logdepthbuf_vertex:Vp,map_fragment:Hp,map_pars_fragment:Gp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:$p,morphcolor_vertex:jp,morphnormal_vertex:Zp,morphtarget_pars_vertex:Jp,morphtarget_vertex:Kp,normal_fragment_begin:Qp,normal_fragment_maps:em,normal_pars_fragment:tm,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:am,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:um,premultiplied_alpha_fragment:fm,project_vertex:dm,dithering_fragment:hm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:vm,shadowmap_vertex:ym,shadowmask_pars_fragment:_m,skinbase_vertex:bm,skinning_pars_vertex:Mm,skinning_vertex:Sm,skinnormal_vertex:wm,specularmap_fragment:Am,specularmap_pars_fragment:Tm,tonemapping_fragment:Em,tonemapping_pars_fragment:Cm,transmission_fragment:Rm,transmission_pars_fragment:Pm,uv_pars_fragment:Im,uv_pars_vertex:Lm,uv_vertex:Dm,worldpos_vertex:Fm,background_vert:Um,background_frag:Bm,backgroundCube_vert:Nm,backgroundCube_frag:km,cube_vert:Om,cube_frag:zm,depth_vert:Vm,depth_frag:Hm,distanceRGBA_vert:Gm,distanceRGBA_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:Ym,linedashed_frag:$m,meshbasic_vert:jm,meshbasic_frag:Zm,meshlambert_vert:Jm,meshlambert_frag:Km,meshmatcap_vert:Qm,meshmatcap_frag:e0,meshnormal_vert:t0,meshnormal_frag:n0,meshphong_vert:i0,meshphong_frag:r0,meshphysical_vert:s0,meshphysical_frag:o0,meshtoon_vert:a0,meshtoon_frag:l0,points_vert:c0,points_frag:u0,shadow_vert:f0,shadow_frag:d0,sprite_vert:h0,sprite_frag:p0},Y={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},ju={basic:{uniforms:Zt([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:Zt([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new vt(0)}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:Zt([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:Zt([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:Zt([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new vt(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:Zt([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:Zt([Y.points,Y.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:Zt([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:Zt([Y.common,Y.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:Zt([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:Zt([Y.sprite,Y.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distanceRGBA:{uniforms:Zt([Y.common,Y.displacementmap,{referencePosition:{value:new _},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distanceRGBA_vert,fragmentShader:Pe.distanceRGBA_frag},shadow:{uniforms:Zt([Y.lights,Y.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};ju.physical={uniforms:Zt([ju.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var sr=(1+Math.sqrt(5))/2,Br=1/sr,cb=[new _(-sr,Br,0),new _(sr,Br,0),new _(-Br,0,sr),new _(Br,0,sr),new _(0,sr,-Br),new _(0,sr,Br),new _(-1,1,-1),new _(1,1,-1),new _(-1,1,1),new _(1,1,1)];var ub=new Float32Array(16),fb=new Float32Array(9),db=new Float32Array(4);var hb={[Tl]:El,[Cl]:Il,[Rl]:Ll,[fs]:Pl,[El]:Tl,[Il]:Cl,[Ll]:Rl,[Pl]:fs};var ei=41,Dt=1,Zu=400,Ni=3,jo=[-16,32.6,19],tt=i=>!!(i.objects.water?.riseX||i.objects.water?.riseY);function or(i){let e=i.riseX/Zu,t=-i.riseY/Zu;return{x:e,y:Math.sqrt(1-e*e-t*t),z:t}}function Ju(i){let{x:e,y:t,z:n}=or(i),r=new On().setFromUnitVectors(new _(e,t,n),new _(0,1,0));return new Le().makeTranslation(0,Dt,0).multiply(new Le().makeRotationFromQuaternion(r)).multiply(new Le().makeTranslation(0,-Dt,0))}function Ku(i,e){let t=ei/2,n=[],r=[[-t,-t],[-t,t],[t,t],[t,-t]].map(([o,a])=>({x:o,z:a,h:(e-i.x*o-i.z*a)/i.y})),s=r.at(-1);for(let o of r){if(s.h*o.h<0){let a=s.h/(s.h-o.h);n.push({x:s.x+a*(o.x-s.x),z:s.z+a*(o.z-s.z),h:0})}o.h>=0&&n.push(o),s=o}return n}function m0(i){let e=i[0],t=0;for(let n=2;n<i.length;n++){let r=i[n-1],s=i[n],o=(r.z-e.z)*(s.x-e.x)-(r.x-e.x)*(s.z-e.z);t+=o*(e.h+r.h+s.h)/6}return t}function kl(i){if(!i.fill)return 0;let e=or(i),t=i.fill*e.y,n=(Math.abs(e.x)+Math.abs(e.z))*ei/2;if(t>=n)return t;let r=-n,s=ei**2*i.fill;for(let o=0;o<36;o++){let a=(r+t)/2;m0(Ku(e,a))<s?r=a:t=a}return t}function Qu(i){return i.fill?Ku(or(i),kl(i)):[]}var re=Math.PI/180,je=100,we=-129.5,Ue={slabs:["Solid water",30,10,30,10],water:["Water phantom",42,32,42,31],chamber:["Farmer chamber",17,.8,.8,.4],bb:["Ball-bearing phantom",10,10,10,5],ruler:["Ruler",30,.3,3,.3]};var et=30,St=Array.from({length:60},(i,e)=>{let t=e<10?e-20:e<50?(e-30)/2:e-40;return[t,t+(e<10||e>=50?1:.5)]});function ki(){return{g:0,c:0,rot:0,x:0,y:0,z:-10,x1:-5,x2:5,y1:-5,y2:5,leaves:St.map(()=>[-20,20]),pair:30,laser:!0,laserMm:{x:0,y:0,z:0},light:!0,beam:!0,markers:!1,cut:!1,mv:!1,kv:!1,carried:{},objects:{slabs:{x:0,y:0,h:0,r:0}},active:"slabs"}}var nt=(i,e,t)=>Math.min(t,Math.max(e,i));function ws(i){return St.map(([e,t],n)=>[Math.max(i.x1,i.leaves[n][0]),Math.min(i.x2,i.leaves[n][1]),Math.max(i.y1,e),Math.min(i.y2,t)]).filter(([e,t,n,r])=>e<t&&n<r)}var gn=(...i)=>new _(...i),Nr=i=>new Le().makeRotationZ(-re*i.g),Rt=i=>Nr(i).multiply(new Le().makeRotationY(-re*i.c)),Vn=i=>new Le().makeRotationY(re*i.rot).multiply(new Le().makeTranslation(i.x,i.z,-i.y)),Ht=(i,e)=>{let t=i.objects[e];if(e==="chamber"&&t.mounted&&tt(i))return Ht(i,"water").multiply(new Le().makeTranslation(0,t.h-i.objects.water.h,0));let n=Vn(i).multiply(new Le().makeTranslation(t.x,t.h,-t.y)).multiply(new Le().makeRotationY(re*t.r));return e==="water"&&tt(i)?n.multiply(Ju(t)):n},ot=i=>i.objects.water?.fill!=null,qe=i=>i.objects.water?i.objects.water.fill??et:0;function ut(i,e){let t=Ht(i,e);if(e!=="water")return gn(0,Ue[e][4],0).applyMatrix4(t);let n=gn(0,Dt,0).applyMatrix4(t);return n.y+=tt(i)?kl(i.objects.water):qe(i),n}function Hn(i,e){let t=i.objects[e];if(tt(i)&&(e==="water"||e==="chamber"&&t.mounted)){let n=ut(i,e).applyMatrix4(Vn(i).invert());i.x=-n.x,i.y=n.z,i.z=-n.y;return}i.x=-t.x,i.y=-t.y,i.z=-t.h-(e==="water"?Dt+qe(i):Ue[e][4])}function ar(i){return gn(0,je,0).applyMatrix4(Nr(i))}function Oi(i){let e=ar(i);Math.abs(e.x)<1e-10&&(e.x=0),Math.abs(e.y)<1e-10&&(e.y=0);let t=new tr(e,e.clone().normalize().negate()),n=1/0,r="";function s(o,a,l,c,u=1/0){let d=t.clone().applyMatrix4(o.clone().invert()).intersectBox(new zn(a,l),gn());if(!d||(d.applyMatrix4(o),d.y>u&&(t.direction.y>=0||(t.at((u-e.y)/t.direction.y,d),!new zn(a,l).containsPoint(d.clone().applyMatrix4(o.clone().invert()))))))return;let p=d.distanceTo(e);p<n&&(n=p,r=c)}s(Vn(i),gn(-26,-5,-62),gn(26,0,166),"Couch");for(let o in i.objects){let[a,l,c,u]=Ue[o];if(o==="water"&&(c=Dt+qe(i),tt(i))){let p=Ht(i,o),f=gn(-l/2,0,-u/2);s(p,f,gn(l/2,Dt,u/2),a),qe(i)&&s(p,f,gn(l/2,Ue.water[2],u/2),a,ut(i,o).y);continue}let d=o==="chamber"?-2:-l/2;s(Ht(i,o),gn(d,0,-u/2),gn(d+l,c,u/2),a)}return{distance:n,name:r}}function lr(i,e){if(tt(i))return;let t=i.objects.water.h+Dt+qe(i);i.objects.chamber.h=t-nt(e,0,qe(i))-Ue.chamber[4]}function ef(i){delete i.carried.water,i.g=0,i.objects={water:{x:0,y:0,h:0,r:0}},Hn(i,"water")}function As(i){ef(i),delete i.carried.chamber,i.objects.chamber={x:0,y:0,h:0,r:0},i.active="chamber",lr(i,5)}function Zo(i){ef(i),i.active="water",i.refDrift=0,Object.assign(i.objects.water,{fill:0,riseX:0,riseY:0}),i.z-=5}function Jo(i){delete i.carried.chamber;let{x:e,y:t,h:n,r}=i.objects.water;i.objects.chamber={x:e,y:t,h:n+Ue.water[4]-5-Ue.chamber[4],r,mounted:!0,connected:!1}}function Ts(i,e=0){let{water:t,chamber:n}=i.objects;if(t?.fill==null||!n?.mounted)return;i.active==="water"&&Object.assign(n,{x:t.x,y:t.y,r:t.r,h:n.h+e});let r=n.h+Ue.chamber[4]-t.h;(r<Dt-1e-9||r>Ue.water[4]+1e-9||["x","y","r"].some(s=>n[s]!==t[s]))&&(n.mounted=n.connected=!1)}function ke(i){if(!i.objects.water||!i.objects.chamber)return null;let e=qe(i),t=ut(i,"water"),n=ut(i,"chamber"),r=Ht(i,"water").invert(),s=n.clone().applyMatrix4(r);function o(u){return Math.max(Math.abs(u.x),Math.abs(u.z))<=ei/2+1e-9}let a=i.g%360===0,l=gn(0,t.y,0).applyMatrix4(r),c=e&&o(s)?t.y-n.y:null;return{vertical:a,ssd:e&&a&&o(l)&&l.y>=Dt-1e-9?je-t.y:null,offset:a?Math.hypot(n.x,n.z):null,depth:c,submerged:c!=null&&c>=-1e-9&&s.y>=Dt-1e-9,center:n,surface:t}}function Es(i){let{x:e,y:t,z:n}=i.laserMm;return gn(e/10,n/10,-t/10)}function gi(i){if(!i.objects.bb)return null;let e=ut(i,"bb"),t=[e.x*10,-e.z*10,e.y*10],{x:n,y:r,z:s}=i.laserMm,o=[n,r,s],a=o.map((l,c)=>l-t[c]);return{ball:t,laser:o,residual:a,distance:Math.hypot(...a)}}function cr(i,e="baseline"){delete i.carried.bb,i.objects={bb:{x:0,y:0,h:0,r:0}},i.active="bb",i.rot=0,Hn(i,"bb"),Object.assign(i,{laser:!0,beam:!1,light:!1,markers:!1,cut:!1}),i.laserMm={x:0,y:0,z:0},e==="laser"&&(i.laserMm={x:3,y:-4,z:0}),e==="couch"&&(i.x=-.3,i.y=.4)}var ur=Array.from({length:10},(i,e)=>5+10*e);function tf(i,e){return!ot(i)||e!==0&&!ur.includes(e)?!1:(i.active="water",i.objects.water.y=e?-e:0,Ts(i),!0)}var Ol=[[0,50],[.5,175],[1,225],[1.5,245],[2,250],[3,244],[5,220],[10,170],[15,130],[20,100],[25,77],[30,59]],Rs=2;function kr(i){if(!Number.isFinite(i)||i<0||i>30)return null;for(let e=1;e<Ol.length;e++){let[t,n]=Ol[e];if(i<=t){let[r,s]=Ol[e-1];return s+(i-r)*(n-s)/(t-r)}}}function zl(i,e){if(ot(i)){if(tt(i))return{error:"Level the tank using the X and Y screw pairs before recording."};if(qe(i)!==et)return{error:"Fill the tank to 30 cm for the synthetic profile."};if(!i.objects.chamber?.mounted)return{error:"Mount the chamber on the scanning rail."};if(!i.objects.chamber.connected)return{error:"Connect the chamber cable to the meter."}}return e?.vertical?e.submerged?null:{error:"Move the cavity center into the water."}:{error:"Use the tank and chamber at gantry 0\xB0."}}function Vl(i){return i.x1!==-5||i.x2!==5||i.y1!==-5||i.y2!==5?{error:"In Field, select the 10 \xD7 10 cm jaw preset."}:i.leaves.some(([e,t])=>e!==-20||t!==20)?{error:"In Field, choose Retract all under Multileaf collimator."}:null}function Jt(i,e){let t=zl(i,e);if(t)return t;if(e.offset>1e-7)return{error:"Center the cavity on the beam axis."};if(e.ssd==null||Math.abs(e.ssd-100)>1e-7)return{error:"Align the water surface to isocenter for 100 cm SSD."};if(i.objects.ruler)return{error:"Remove the ruler for this exercise."};let n=Vl(i);if(n)return n;let r=Math.max(0,Math.round(e.depth*10)/10);return{depth:r,reading:kr(r)}}function Ko(i){let e=i.get(Rs);return[...i].sort(([t],[n])=>t-n).map(([t,n])=>({depth:t,reading:n,pdd:e==null?null:100*n/e}))}function nf(i){return["depth_cm,synthetic_signal_au,synthetic_pdd_percent,ssd_cm,field_width_cm,field_height_cm",...i.map(({depth:e,reading:t,pdd:n})=>[e.toFixed(1),t.toFixed(2),n?.toFixed(2)??"",100,10,10].join(","))].join(`\r
`)+`\r
`}var Hl=.2,Cs=500;function rf(i,e,t){if(!Number.isInteger(t)||t<1||t>Cs)return{error:"Select 1\u2013"+Cs+" whole monitor units."};let n=Jt(i,e);if(n.error)return n;let r=Hl*n.reading/kr(Rs);return{depth:n.depth,mu:t,charge:t*r}}function zi(i){let e=i.find(n=>n.depth===Rs),t=e&&e.charge/e.mu;return i.map(({depth:n,mu:r,charge:s})=>{let o=s/r;return{depth:n,mu:r,charge:s,reading:o,pdd:t==null?null:100*(o/t)}})}function Gl(i){return["exposure,depth_cm,mu,synthetic_charge_nc,synthetic_nc_per_mu,synthetic_pdd_percent,ssd_cm,field_width_cm,field_height_cm",...i.map(({depth:e,mu:t,charge:n,reading:r,pdd:s},o)=>[o+1,e.toFixed(1),t,n.toFixed(6),r.toFixed(6),s?.toFixed(2)??"",100,10,10].join(","))].join(`\r
`)+`\r
`}var Or=[5,10,15,20];function Wl(i){return Or.find(e=>i.x1===-e/2&&i.y1===-e/2&&i.x2===e/2&&i.y2===e/2)}function sf(i,e,t){if(!i.objects.chamber||!i.objects.water)return!1;if(e==="width"&&Or.includes(t))i.x1=i.y1=-t/2,i.x2=i.y2=t/2;else if(e==="position"&&!i.rot&&Number.isFinite(t)&&Math.abs(t)<=12){let n=t-i.objects.chamber.x;if(Math.abs(n)>30)return!1;i.x=Math.round(n*10)/10}else return!1;return!0}function zr(i,e=ke(i)){let t=zl(i,e);if(t)return t;if(i.rot||i.c%360)return{error:"Use zero couch and collimator angles."};if(i.objects.ruler)return{error:"Remove the ruler."};if(i.leaves.some(([a,l])=>a!==-20||l!==20))return{error:"Retract all leaves in Field."};if(Math.abs(e.center.z)>1e-7)return{error:"Align the chamber in Y."};if(e.ssd==null||Math.abs(e.ssd-100)>1e-7)return{error:"Align the tank for 100 cm SSD."};if(Math.abs(e.depth-5)>1e-7)return{error:"Select a cavity depth of 5 cm."};let n=Wl(i);if(!n)return{error:"Select a square field for the survey."};let r=Math.round(e.center.x*10)/10;if(Math.abs(r)>12||Math.abs(r-e.center.x)>1e-7)return{error:"Set chamber X between \u221212 and +12 cm in 0.1 cm steps."};let s=n/2*(je+5)/je,o=nt(.5+s-Math.abs(r),0,1);return{width:n,x:r,reading:kr(5)*(1+.006*(n-10))*o}}function Xl(i){let e=i.find(t=>t.width===10&&t.x===0);return i.map(t=>({...t,factor:t.x===0&&e?t.reading/e.reading:null}))}function of(i){return["square_cm,chamber_x_cm,depth_cm,ssd_cm,synthetic_signal_au,synthetic_output_factor",...Xl(i).map(e=>[e.width,e.x.toFixed(1),5,100,e.reading.toFixed(3),e.factor?.toFixed(4)??""].join(","))].join(`\r
`)+`\r
`}function Qo(i,e){let t=new Map(i.filter(l=>l.width===e).map(l=>[l.x,l.reading])),n=t.get(0);if(!(n>0))return null;function r(l){let c=[...t].filter(([h])=>l*h>=0).sort(([h],[m])=>l*(h-m));function u(h){let m=n*h;for(let g=1;g<c.length;g++){let[x,y]=c[g-1],[b,v]=c[g];if(v===m)return b;if(y>m&&v<m&&Math.abs(b-x)<=.500001)return x+(m-y)*(b-x)/(v-y)}return null}let d=u(.5),p=u(.8),f=u(.2);return{mid:d,inner:p,outer:f,penumbra:p==null||f==null?null:Math.abs(f-p)}}let s=r(-1),o=r(1),a=s.mid==null||o.mid==null?null:o.mid-s.mid;return{left:s,right:o,span:a}}var g0=[0,-4.9,-5.2,-5.6,4.9,5.2,5.6],ql=i=>g0.find(e=>!i.some(t=>t.width===10&&t.x===e));function ea(i){let e=Qo(i,10);return e?.span==null||e.left.penumbra==null||e.right.penumbra==null?"":"10 \xD7 10 cm \xB7 Width "+e.span.toFixed(2)+" cm \xB7 80\u201320% L / R "+e.left.penumbra.toFixed(2)+" / "+e.right.penumbra.toFixed(2)+" cm"}var sn=[{id:"office",name:"Physics office",action:"Work board",sign:"04  PHYSICS",color:1410174,accent:"#6ae7cf"},{id:"simulation",name:"Simulation room",action:"Align phantom",sign:"05  SIMULATION",color:3174054,accent:"#8dcfff"},{id:"planning",name:"Planning room",action:"Compare light fields",sign:"06  PLANNING",color:8413863,accent:"#c7b6f9"},{id:"dosimetry",name:"Dosimetry lab",action:"Review measurements",sign:"07  DOSIMETRY",color:11099960,accent:"#ffc78e"}].map((i,e)=>({...i,index:e,number:"0"+(4+e),z:-745-580*(e+.5)})),Vr=-745-sn.length*580,Ps=i=>sn[Math.floor((-745-i)/580)],Ft=Object.fromEntries(sn.map(i=>[i.id,i]));function af(i,e,t){if(i<705||i>1655||e<Vr+30)return"Wall";if(i<977)return"";let n=Ps(e);if(!n)return"Wall";let r=i-1005,s=e-n.z;if(Math.abs(s)>580/2-28||r<=28&&Math.abs(s)>84)return"Wall";let o=t?.position(n.id)??0;return Math.hypot(r-xi(o),s-vi(o))<52?"Staff":Math.hypot(r-607,s-218)<58?"Planter":n.id==="simulation"&&(r>282&&r<550&&Math.abs(s)<60||r>405&&r<550&&Math.abs(s)<130)?"Scanner":r>493&&Math.abs(s)<150?"Workstation":s<-202&&r>110&&r<346?"Bookcase":""}var xi=i=>372+90*i,vi=i=>-132-48*i,ta=class{positions=new Float32Array(sn.length);trip=null;reset(){this.positions.fill(0),this.trip=null}position(e){return this.positions[Ft[e].index]}start(e){if(!Ft[e])return;let t=this.position(e);this.trip={room:e,from:t,to:t<.5?1:0,phase:0}}advance(e,t,n){let r=this.trip;if(!r||r.room!==e)return!1;let s=r.last==null?0:Math.min(100,Math.max(0,n-r.last));r.last=n;let o=Math.min(1,r.phase+s/1850),a=Math.min(1,Math.max(0,(o-.2)/.6)),l=Math.fround(r.from+(r.to-r.from)*a),c=Ft[e],u=t.x-1005-xi(l),d=t.z-c.z-vi(l);return u*u+d*d<3025?!1:(this.positions[c.index]=l,r.phase=o,o===1&&(this.trip=null),!!this.trip)}};var lf=[["office","08:00","Investigate a laser discrepancy","Hand off the two measurements on the Work board."],["simulation","09:30","Inspect the sphere","Find its widest section and save an observation."],["planning","11:00","Compare apertures","Change field B and log the shared area. Restore the water field before leaving."],["dosimetry","13:00","Check chamber response","Finish the water assignment with two charges and a reference pair."],["profile","15:30","Measure the field edges","Collect a 10 cm square profile at 5 cm depth. Review the field survey."]],Yl={control:["Mira","Radiation therapist","I saw a 5 mm gap between the ball and the room lasers.","What did you move?","I left the room lasers alone. Check the ball against the mechanical reference before changing anything.","Where do I record it?","Start the investigation in Physics. Record each reading at this console with the beam off."],office:["Jo","Supervising physicist","We have two possible explanations for the same gap. I need a before and after measurement.","What is fixed?","Use mechanical isocenter as the independent reference. BB to iso moves the ball with the couch.","What goes in the handoff?","Compare the signed XYZ residuals. Describe what changed when you recentered the ball."],simulation:["Lea","Simulation technologist","A sphere can look too small if you section it off center.","How do I find the middle?","Slide the section along Y without moving the phantom. Look for the largest circle, then check the slices on either side.","What moves the marker?","Phantom X and Z move the table across the crosshair. Phantom Y moves the sphere along the bore."],planning:["Eli","Dosimetrist","Try shaping one opening and watch where the two light fields overlap.","What is the gold outline?","It is the section through the geometric insert. Both counts only the area inside both apertures on this slice.","Why change slices?","An aperture can illuminate the middle and miss another section. Compare the same fields at different Y positions."],dosimetry:["Sam","Lab physicist","I need two different measurements from the water setup.","How do I compare charge?","Divide each charge by its MU first. Compare the result at 5 cm with the result at 2 cm.","How do I measure the edges?","Use Field survey at the console. Measure the center, then sample both sides near half the central signal. Review the interpolated positions."]};function cf(i,e){let t=Ft[i];if(!Yl[i])return null;let n=t?e.position(i):0;return{name:Yl[i][0],point:t?new _(1005+xi(n),-15,t.z+vi(n)):new _(1104,-15,139)}}var na=class{records=new Map;note="";save(e,t){this.records.set(e,t)}reset(){this.records.clear(),this.note=""}report(){return["MPVL \xB7 Synthetic equipment observations",...lf.map(([e,t,n])=>t+"  "+n+`
`+(this.records.get(e)??"\u2014")),`Shift notes
`+this.note].join(`

`)}},xn=i=>document.getElementById(i);function uf(i,e,t,n,r,s){function o(){e("Physics shift",`
      <section class="study" id="shiftSheet">
        <small>Equipment rounds \xB7 Flexible schedule</small>
        <p>Work in any order. Visit a room on foot or open the activity here. A closed door stops travel. Open it and choose Visit again.</p>
        ${lf.map(([l,c,u,d])=>`<article>
          <time>${c}</time><div><b>${u}</b>
          <p>${d}</p><output data-entry="${l}"></output>
          <div class="row"><button class="border" data-visit="${l}">Visit ${l==="profile"?"03":Ft[l].number}</button>
          <button class="border" data-open="${l}">${l==="profile"?"Profile guide":"Open activity"}</button></div></div>
        </article>`).join("")}
        <label>Shift notes \xB7 This session<textarea id="shiftNotes" rows="3" maxlength="2000" placeholder="Equipment observations only"></textarea></label>
        <button class="action" id="saveShift">Download handoff \xB7 TXT</button>
        <p class="muted">The latest saved observation for each activity stays here until you reset or reload the lab. Times are illustrative.</p>
      </section>`),xn("shiftNotes").value=i.note,xn("shiftNotes").oninput=l=>{i.note=l.target.value};for(let l of xn("shiftSheet").querySelectorAll("output"))l.textContent=i.records.get(l.dataset.entry)??"";for(let l of xn("shiftSheet").querySelectorAll("[data-visit]"))l.onclick=()=>{xn("dialog").close(),n(l.dataset.visit==="profile"?"console":l.dataset.visit)};for(let l of xn("shiftSheet").querySelectorAll("[data-open]"))l.onclick=l.dataset.open==="profile"?s:t[l.dataset.open];xn("saveShift").onclick=()=>{let l=document.createElement("a");l.href=URL.createObjectURL(new Blob([i.report()],{type:"text/plain;charset=utf-8"})),l.download="mpvl-shift.txt",l.click(),setTimeout(()=>URL.revokeObjectURL(l.href),1e3)}}function a(l){let[c,u,d,p,f,h,m]=Yl[l],g=l==="control"?"office":l;e(c+" \xB7 "+u,`<section class="study staffChat">
      <small>Department \xB7 Staff conversation</small>
      <p>${d}</p>
      <output id="staffResult"></output>
      <details><summary>${p}</summary><p>${f}</p></details>
      <details><summary>${h}</summary><p>${m}</p></details>
      ${Ft[l]?'<button class="border" id="staffMove">'+(r.position(l)<.5?"Walk over to the equipment":"Step back from the equipment")+"</button>":""}
      <div class="row"><button class="action" id="staffTask">${Ft[g].action}</button>
      <button class="border" id="staffShift">Shift log</button></div>
    </section>`),xn("staffResult").textContent=i.records.has(g)?"Your last entry \xB7 "+i.records.get(g):"",xn("staffMove")&&(xn("staffMove").onclick=()=>{r.start(l),xn("dialog").close()}),xn("staffTask").onclick=t[g],xn("staffShift").onclick=o}return{open:o,talk:a}}function $l(){return`<div class="fieldSurvey">
    <label class="line">Square at iso (cm)<select data-survey="width">
      <option value="" disabled>Custom</option>
      ${Or.map(i=>'<option value="'+i+'">'+i+" \xD7 "+i+"</option>").join("")}
    </select></label>
    <label class="line">Chamber X (cm)<input type="number" min="-12" max="12" step="0.1" data-survey="position" required></label>
    <p>Use 5 cm depth. Changing X moves the couch. Record each field at X = 0. Restore X = 0 and 10 \xD7 10 for depth scans.</p>
  </div>`}function ff(i,e){return`<section><details id="surveyPanel"><summary>Profiles &amp; output factors</summary>
    ${$l()}<p role="status" id="surveyHint"></p>
    ${e(i("surveySave","Record point"),i("surveyReview","Review"))}
  </details></section>`}function ia(i,e,t,n){let r=i.querySelector("[data-survey=width]"),s=i.querySelector("[data-survey=position]"),o=ke(e);r.value=Wl(e)??"",s.value=o?o.center.x.toFixed(1):"",r.disabled=t||!o,s.disabled=t||!o||!!e.rot;let a=i.querySelector("[data-act=surveySave]");if(!a)return;let l=zr(e,o);i.querySelector("#surveyHint").textContent=l.error||"Synthetic signal \xB7 "+l.reading.toFixed(2)+" a.u.",a.disabled=t||!!l.error;let c=i.querySelector("[data-act=surveyReview]");c.disabled=!n,c.textContent="Review "+n}function df(i,e,t){let n=Xl(i),r=l=>30+(l+12)*10,s=l=>122-l*.4,o=["#ffca73","#5ae8d0","#9ac3ff","#edacff"],a=Or.map((l,c)=>{let u=n.filter(f=>f.width===l).sort((f,h)=>f.x-h.x);if(!u.length)return"";let d=Qo(u,l),p=d?.span==null?"":[d.left.mid,d.right.mid].map(f=>{let h=s(u.findLast(m=>m.x===0).reading/2);return'<path d="M'+r(f)+" "+h+'V122" stroke="currentColor" stroke-dasharray="2 2"/><circle cx="'+r(f)+'" cy="'+h+'" r="4" fill="none" stroke="currentColor"/>'}).join("");return`<g fill="${o[c]}" color="${o[c]}">${p}<text x="${30+64*c}" y="14">${l} cm</text>
      <polyline fill="none" stroke="${o[c]}" points="${u.map(f=>r(f.x)+","+s(f.reading)).join(" ")}"/>
      ${u.map(f=>'<circle cx="'+r(f.x)+'" cy="'+s(f.reading)+'" r="2.5"/>').join("")}</g>`}).join("");return`<p>5 cm depth \xB7 100 cm SSD. Each line joins recorded signals in a.u. for one square field. Output factor uses only central readings divided by the 10 \xD7 10 cm center.</p>
    <svg class="plot" viewBox="0 0 302 161" role="img" aria-label="Synthetic signal by chamber X and field size">
      ${[0,125,250].map(l=>'<path stroke="#384963" d="M30 '+s(l)+'h240"/><text x="26" text-anchor="end" y="'+(s(l)+3)+'">'+l+"</text>").join("")}
      ${[-12,-6,0,6,12].map(l=>'<text text-anchor="middle" x="'+r(l)+'" y="137">'+l+"</text>").join("")}
      <text text-anchor="middle" x="150" y="156">Chamber X (cm)</text>${a}
    </svg>
    ${x0(n)}
    ${t(e("surveyExport","Download CSV"),e("surveyClear","Clear survey"))}
    <table id="samples"><thead><tr><th>Side (cm)</th><th>X (cm)</th><th>a.u.</th><th>Factor</th></tr></thead><tbody>
    ${n.map(l=>"<tr><td>"+l.width+"</td><td>"+l.x.toFixed(1)+"</td><td>"+l.reading.toFixed(2)+"</td><td>"+(l.factor?.toFixed(4)??"\u2014")+"</td></tr>").join("")}
    </tbody></table>`}function x0(i){let e=n=>n==null?"\u2014":n.toFixed(2);return`<section class="gauge"><strong>Profile gauge \xB7 cm</strong>
    <table><thead><tr><th>Square</th><th>50% L / R</th><th>Width</th><th>80\u201320% L / R</th></tr></thead>
    <tbody>${Or.filter(n=>i.some(r=>r.width===n)).map(n=>{let r=Qo(i,n);return"<tr><td>"+n+"</td><td>"+e(r?.left.mid)+" / "+e(r?.right.mid)+"</td><td>"+e(r?.span)+"</td><td>"+e(r?.left.penumbra)+" / "+e(r?.right.penumbra)+"</td></tr>"}).join("")}</tbody></table>
    <p>Measure X = 0 first. Bracket 80%, 50% and 20% of the center signal on each side. Rings mark the paired 50% crossings on the plot. The gauge uses linear interpolation over gaps up to 0.5 cm and the latest reading at each X. A dash means more samples are needed.</p>
    <p>Try 10 \xD7 10 at X = 0 and \xB14.9, \xB15.2, \xB15.6 cm.</p>
    ${ea(i)?'<button id="logProfile" class="border">Save 10 cm profile to shift</button>':""}
  </section>`}var Hr=35,Is={x:-3,y:2};function Ls(i){let e=i.objects.water?.detector;return e?new _(e.x,Hr,-e.y).applyMatrix4(Ht(i,"water")):null}function jl(i){let e=Ls(i);if(!e||(e.applyMatrix4(Rt(i).invert()),e.y>=je))return null;let t=je/(je-e.y),n=e.x*t,r=-e.z*t,s=Math.round(n*1e9)/1e9,o=Math.round(r*1e9)/1e9,a=St.findIndex(([u,d])=>o>=u&&o<d);if(a<0||i.y1>=i.y2||o<i.y1||o>i.y2)return{u:n,v:r,open:!1};let l=Math.max(i.x1,i.leaves[a][0]),c=Math.min(i.x2,i.leaves[a][1]);return{u:n,v:r,open:l<c&&s>=l&&s<=c}}function Gr(i){let e=i.objects.water?.detector;if(!e)return{error:"Mount the detector on the left rim."};let t=jl(i),n=i.refDrift,r=1+n/100,s=Jt(i,ke(i)),o=s.error?null:s.reading*r,a={projection:t,raw:o,depth:s.depth};if(!e.connected)return{...a,error:"Connect the reference cable."};if(i.g%360!==0)return{...a,error:"Set the gantry to 0\xB0 for the reference exercise."};if(!t?.open)return{...a,error:"Move the violet point inside the open field."};let l=100*r;return s.error?{...a,reference:l,error:s.error}:{...a,x:e.x,y:e.y,drift:n,reference:l,corrected:o*100/l}}function hf(i){return["pair,depth_cm,detector_x_cm,detector_y_cm,projected_u_cm,projected_v_cm,output_change_percent,synthetic_moving_au,synthetic_reference_au,synthetic_corrected_au",...i.map(({depth:e,x:t,y:n,projection:r,drift:s,raw:o,reference:a,corrected:l},c)=>[c+1,e,t,n,r.u.toFixed(5),r.v.toFixed(5),s,o.toFixed(5),a.toFixed(5),l.toFixed(5)].join(","))].join(`\r
`)+`\r
`}var Kt={water:{label:"Water tank",code:"02",y:43,z:-181},chamber:{label:"Farmer chamber",code:"03",y:43,z:-90},cable:{label:"Chamber cable",code:"04",y:43,z:1},detector:{label:"Reference detector",code:"05",y:-18,z:-181},bb:{label:"BB phantom",code:"01",y:-18,z:-90},ruler:{label:"Ruler",code:"06",y:-18,z:1},thermometer:{label:"Thermometer",code:"07",y:-64,z:-181},slabs:{label:"Solid water",code:"08",y:-64,z:-90},barometer:{label:"Barometer",code:"09",y:-64,z:1}},Ds=["water","chamber","cable"],fr=["water","slabs","bb"];function Tn(i,e){return(e==="detector"?i.objects.water?.detector:e==="cable"?i.objects.chamber?.connected:i.objects[e])?"couch":i.carried[e]?"carried":"shelf"}function Zl(i,e){let t=i.objects.water;e!==qe(i)&&delete t.temperature,t.fill=e}function ra(i,e){e&&delete i.carried.cable,i.objects.chamber.connected=e}function sa(i,e){let t=i.objects.water;e?(delete i.carried.detector,t.detector={...Is,connected:!1}):delete t.detector,i.refDrift=0}function Jl(i,e){if(delete i.carried[e],i.active=e,i.objects[e])return;if(fr.includes(e)){ot(i)&&i.objects.chamber&&(delete i.objects.chamber.mounted,delete i.objects.chamber.connected);for(let n of fr)delete i.objects[n];i.z=-Ue[e][4];for(let n of Object.values(i.objects))n.h=Ue[e][4]}let t=fr.find(n=>i.objects[n]);i.objects[e]={x:0,y:0,h:t?Ue[t][4]:0,r:0}}function Fs(i,e){if(e==="water"&&i.objects.chamber&&(delete i.objects.chamber.mounted,delete i.objects.chamber.connected),delete i.objects[e],fr.includes(e))for(let t of Object.values(i.objects))t.h=0;i.active===e&&(i.active=Object.keys(i.objects)[0]??null)}function Us(i,e){let t=Tn(i,e);return t==="shelf"?"take":t==="carried"?"return":null}function Bs(i,e){let t=Tn(i,e),{water:n,chamber:r,ruler:s}=i.objects,o=ot(i);if(t==="shelf")return[];if(t==="carried")return fr.includes(e)?n||r||s?[]:["place"]:e==="chamber"?o?["mount"]:[]:e==="detector"?o?["attach"]:[]:e==="cable"?r?.mounted?["connect"]:[]:e==="thermometer"?o&&qe(i)?["read"]:[]:e==="barometer"?o?["read"]:[]:e==="ruler"?["place"]:[];if(e==="cable")return["disconnect"];if(e==="detector")return n.detector.connected?["unplug"]:["plug","detach"];if(e==="chamber")return r.connected?[]:o&&!r.mounted?["mount","collect"]:["collect"];if(e==="water"){if(!o)return["prepare"];let a=[];return qe(i)<et&&a.push("fill"),qe(i)?a.push("drain"):!r&&!s&&!n.detector&&a.push("collect"),qe(i)&&!tt(i)&&a.push("align"),a}return fr.includes(e)&&(r||s)?[]:["collect"]}function aa(i,e,t){if(!Object.hasOwn(Kt,e))return!1;if(t==="take"||t==="return")return t!==Us(i,e)?!1:(t==="take"?i.carried[e]=!0:delete i.carried[e],!0);if(!Bs(i,e).includes(t))return!1;let n=i.objects.water;switch(t){case"prepare":Object.assign(n,{fill:0,riseX:0,riseY:0}),i.refDrift=0,i.active="water";break;case"place":e==="water"?Zo(i):(Jl(i,e),fr.includes(e)&&Hn(i,e));break;case"collect":Fs(i,e),i.carried[e]=!0;break;case"mount":Jo(i),i.active="water";break;case"connect":ra(i,!0);break;case"disconnect":ra(i,!1),i.carried.cable=!0;break;case"attach":sa(i,!0);break;case"detach":sa(i,!1),i.carried.detector=!0;break;case"plug":case"unplug":n.detector.connected=t==="plug";break;case"fill":case"drain":Zl(i,t==="fill"?et:0);break;case"align":Hn(i,"water");break;case"read":{let r=e==="thermometer"?"temperature":"pressure";n[r]=n.ambient?.[r]??Gn[r].start;break}default:return!1}return!0}function Kl(i){return ot(i)?Jt(i,ke(i)).error||"":"Prepare the empty tank at the couch."}function la(i){let e=Ds.filter(r=>Tn(i,r)==="shelf");if(e.length)return["Storage","Collect "+e.map(r=>Kt[r].label.toLowerCase()).join(", ")+" from the rack.","shelf"];if(!i.objects.water&&(i.objects.ruler||i.objects.chamber))return["Setup","Collect loose items before placing the tank.","pendant"];let t=Kl(i),n=i.objects.chamber;return t&&n?.mounted&&n.connected&&qe(i)===et&&!tt(i)&&ke(i).offset>1e-7?["Setup","Use Align to move the couch and center the chamber on the beam axis.","pendant"]:t?["Setup",t,"pendant"]:null}var Gn={temperature:{start:21.4,min:10,max:35},pressure:{start:99.8,min:50,max:110}};function pf(i,e,t){if(!ot(i)||!Object.hasOwn(Gn,e))return!1;let n=i.objects.water,{start:r,min:s,max:o}=Gn[e];return!Number.isFinite(t)||t<s||t>o||!Number.isInteger(t*10)||(n.ambient?.[e]??r)===t?!1:(n.ambient??={},n.ambient[e]=t,delete n[e],!0)}var oa=class{past=[];future=[];clear(){this.past.length=this.future.length=0}save(e){this.past.push(structuredClone(e)),this.past.length>32&&this.past.shift(),this.future.length=0}move(e,t){let[n,r]=t?[this.future,this.past]:[this.past,this.future];if(n.length)return r.push(structuredClone(e)),n.pop()}};var ca={vault:"LINAC vault",maze:"Vault maze",hall:"Staff corridor",storage:"Equipment storage",control:"Control room"},Qt=260,ht=-330,yi=405,yt=Qt+405,Vi=1005,Ql=ht+65,Wr=Qt+1243,Ye={door:new _(yt,10,ht+212.5),shelf:new _(Wr,-10,ht-90),console:new _(Qt+915,1,ht+385)},mf={maze:[535,212.5],door:[553,Ye.door.z],hall:[Qt+510,ht+122],shelf:[Wr-91,Ye.shelf.z],console:[Qt+1025,ht+250]};for(let i of sn){let{id:e,name:t,z:n}=i;ca[e]=t,Ye[e]=new _(1445,15,n-25),mf[e]=[1211,n-25]}function Xr(i,e){return i<yi?"vault":i<yt?"maze":i<Vi?"hall":e<-745?Ps(e)?.id??"hall":e<Ql?"storage":"control"}function ec(i,e){return Math.abs(i-yt)<=39&&Math.abs(e-Ye.door.z)<=62}function gf({x:i,z:e}){if(i>yi&&i<yt)return!0;let t=i<=yi,n=t?Ye.door.z:212.5,r=t?212.5:Ye.door.z,s=Math.abs(i-(t?yi:yt))/(yt-yi),o=r+s*(r-n);return Math.abs(e-o)<=85*(1+2*s)}function xf(i,e,t,n){return i<=yi+30?Math.abs(e-212.5)<=62?"":"Maze wall":i<yt-39?e<-193||e>281?"Maze wall":"":i<=yt+39?ec(i,e)?t?"":"Vault door closed":"Wall":e<-745?af(i,e,n):e<-714&&i>Vi-28?"Wall":Math.hypot(i-Qt-844,e-ht-469)<52?"Staff":i>Qt+1270||e>ht+603?"Wall":e>ht+544&&i>Vi?"Worktop":Math.hypot(i-Qt-476,e-ht-570)<56||Math.hypot(i-Qt-1243,e-ht-558)<56||Math.hypot(i-Qt-1248,e-ht+355)<56?"Planter":i>=Vi-26&&i<=Vi+26&&Math.abs(e-Ye.shelf.z)>74&&Math.abs(e-Ye.door.z)>74||i>Vi&&Math.abs(e-Ql)<26?"Wall":i>=Vi&&e<Ql&&(i>Wr-56&&Math.abs(e-Ye.shelf.z)<160||i<Qt+1030&&e<ht-323)?"Storage rack":i>=Qt+816&&i<=Qt+983&&e>ht+251&&e<ht+519?"Control desk":""}function Ns(i,e,t){return i==="door"?i:!t&&(i==="pendant"||i==="maze")!==e<yt?"door":i}function tc(i,e,t){let[n,r]=i==="door"&&t>=yt?[yt+117,Ye.door.z]:mf[i],s=i==="hall"?new _(Vi,18,ht+41):i==="maze"?Ye.door:Ye[i];return{x:n,z:r,yaw:Math.atan2(s.x-n,r-s.z),pitch:Math.atan2(s.y-e,Math.hypot(s.x-n,s.z-r))}}function vf(i,e,t,n){return i==="shelf"?t?["Returned","BB back in storage. Review your measurements in the QA log.","shelf"]:["1 of 5","Collect the ball-bearing (BB) phantom from bay BB 01.","shelf"]:i==="carried"?e?["5 of 5","Return the BB phantom to its marked shelf.","shelf"]:["2 of 5","Carrying BB. Use the couch pendant to place it at isocenter.","pendant"]:e?["4 of 5","Collect the BB at the pendant or repeat the measurement.","pendant"]:n?["3 of 5","Record the laser offset at the control console.","console"]:["3 of 5","Turn on the room lasers at the pendant.","pendant"]}var Wn=i=>Tn(i,"bb");function yf(i,e){return e==="place"&&Wn(i)==="carried"&&(i.objects={}),e==="collect"&&Wn(i)==="couch"?(Fs(i,"bb"),i.carried.bb=!0,!0):aa(i,"bb",e)}function _f(i){if(!i.laser||!i.objects.bb)return null;let{residual:e,distance:t,ball:n}=gi(i);return{title:"Room laser check",setup:"BB XYZ (mm) "+n.map(r=>r.toFixed(1)).join(" / "),metrics:{"\u0394X (mm)":e[0],"\u0394Y (mm)":e[1],"\u0394Z (mm)":e[2],"Distance (mm)":t}}}var v0=[...Ds,"thermometer","barometer","detector"],ks=class{active=!1;points={};start(){this.active=!0,this.points={}}get ready(){return!!(this.points.peak&&this.points.deep&&this.points.pair)}get pdd(){let{peak:e,deep:t}=this.points;return e&&t?zi([e,t])[1].pdd:null}setupHint(e){if(e.g%360||Vl(e))return["Field","Choose Restore water field in Planning to set the open 10 \xD7 10 cm field at 0\xB0.","planning"];let t=v0.filter(s=>Tn(e,s)==="shelf");if(t.length)return["Storage","Take "+t.map(s=>Kt[s].label).join(", ")+".","shelf"];let n=la(e);if(n)return n;let r=e.objects.water;if(!r.detector?.connected)return["Reference","Attach the reference detector and plug it in.","pendant"];if(r.temperature==null||r.pressure==null)return["Conditions","Read the thermometer and barometer at the couch.","pendant"]}next(e){return this.ready?["Compare","Review the charge ratio and reference pair in Dosimetry.","dosimetry"]:this.setupHint(e)||["Water QA",this.points.peak?this.points.deep?"Reference pair \xB7 record at 5 cm. Try +5% output change.":"Electrometer \xB7 record a point at 5 cm.":"Electrometer \xB7 record a point at 2 cm.","console"]}observe(e,t,n){if(!this.active||this.ready||!n||!ot(e)||this.setupHint(e))return;let{temperature:r,pressure:s}=e.objects.water;t==="pair"&&n.depth===5&&Number.isFinite(n.corrected)&&(this.points.pair={...n,temperature:r,pressure:s}),t==="charge"&&[2,5].includes(n.depth)&&n.mu>0&&(this.points[n.depth===2?"peak":"deep"]={...n,temperature:r,pressure:s})}},_i=i=>document.getElementById(i),En=(i,e=1)=>i==null?"\u2014":i.toFixed(e);function nc(i){return"Moving "+En(i.raw)+" \xB7 Fixed "+En(i.reference)+" \xB7 Corrected "+En(i.corrected)+" a.u."}function y0(i,e){let t=i.getContext("2d");t.scale(2,2);let n=o=>40+o*13,r=o=>142-o*600;t.fillStyle="#091725",t.fillRect(0,0,450,172),t.font="11px Inter, sans-serif",t.fillStyle="#a9bccb",t.strokeStyle="#2e4556";for(let o=0;o<=6;o++){let a=n(o*5);t.fillText(o*5,a-4,158),t.beginPath(),t.moveTo(a,16),t.lineTo(a,142),t.stroke()}for(let o=0;o<=4;o++){let a=r(.05*o);t.fillText((.05*o).toFixed(2),6,a+3),t.beginPath(),t.moveTo(40,a),t.lineTo(430,a),t.stroke()}let s=[...e].sort((o,a)=>o.depth-a.depth);t.strokeStyle="#5addce",t.lineWidth=2,t.beginPath();for(let o of s)t.lineTo(n(o.depth),r(o.reading));t.stroke(),t.fillStyle="#fdc77c";for(let o of s)t.beginPath(),t.arc(n(o.depth),r(o.reading),3,0,Math.PI*2),t.fill()}function bf(i,e,t,n,r,s){let{peak:o,deep:a,pair:l}=i.points,{exposures:c,pairs:u}=n.logs,d=zi(c),p=(f,h)=>'<div class="line">'+f+"<output>"+(h?En(h.charge,3)+" nC / "+h.mu+" MU":"Pending")+"</output></div>"+(h?"<small>"+En(h.temperature)+" \xB0C \xB7 "+En(h.pressure)+" kPa</small>":"");e("Dosimetry \xB7 Water measurements",`
    <section class="study">
      <small>Manual assignment \xB7 Compare two depths</small>
      <details><summary>Ask Sam \xB7 Lab physicist</summary>
        <p>Assemble the tank and chamber. Connect both detectors. Record temperature and pressure, take charge readings at 2 and 5 cm, then take a reference pair at 5 cm. Use the same open 10 \xD7 10 cm field. Why divide each charge by its MU before comparing depths?</p>
      </details>
      ${i.active||i.ready?`<div class="observations">
        ${p("2 cm",o)}${p("5 cm",a)}
        <p>${l?nc(l):"Reference pair at 5 cm pending"}</p>
        <strong>5 cm relative to 2 cm \xB7 ${En(i.pdd)}${i.pdd===null?"":"%"}</strong>
      </div>`:""}
      ${i.active?'<p id="waterNext">'+i.next(t)[1]+"</p>":"<p>Start with a manual kit or continue an existing setup. Only new Department samples with both instruments read and both detectors connected count toward this assignment.</p>"}
      <div class="row">${i.active&&!i.ready?'<button class="border" id="endWater">End assignment</button>':""}
        <button class="action" id="waterJob">${i.active?i.ready?"Finish review":"Resume in Department":i.ready?"Repeat in Department":"Start in Department"}</button>
      </div>
      <small>Shared session \xB7 Both modes</small>
      ${d.length?'<p>Chamber response (nC/MU) by depth (cm)</p><canvas id="responsePlot" width="900" height="344" aria-label="Charge per MU against water depth"></canvas>':"<p>No charge samples yet.</p>"}
      ${u.length?"<p>Last saved pair \xB7 "+En(u.at(-1).depth)+" cm<br>"+nc(u.at(-1))+"</p>":""}
      <div class="row">
        <button class="border" id="labCharge" ${d.length?"":"disabled"}>Charge CSV \xB7 ${d.length}</button>
        <button class="border" id="labPairs" ${u.length?"":"disabled"}>Pair log \xB7 ${u.length}</button>
      </div>
      <p class="muted">PDD = 100 \xD7 (Q\u2085 / MU\u2085) \xF7 (Q\u2082 / MU\u2082). The ideal model leaves response unchanged by temperature and pressure. Repeat with different conditions to compare. Assignment snapshots stay separate from the editable logs.</p>
    </section>`),d.length&&y0(_i("responsePlot"),d),_i("labCharge").onclick=()=>n.exportCharge(),_i("labPairs").onclick=()=>n.review("pair"),_i("endWater")&&(_i("endWater").onclick=()=>{i.active=!1,i.points={},_i("dialog").close()}),_i("waterJob").onclick=()=>{if(i.active&&i.ready){let f=h=>h.depth+" cm \xB7 "+En(h.charge,3)+" nC / "+h.mu+" MU \xB7 "+En(h.temperature)+" \xB0C \xB7 "+En(h.pressure)+" kPa";r.save("dosimetry",[f(o),f(a),"5 / 2 cm \xB7 "+En(i.pdd)+"% \xB7 "+nc(l)].join(`
`)),i.active=!1,_i("dialog").close();return}i.active||i.start(),_i("dialog").close(),s()}}var ua=()=>({x:3,z:0,rx:4,ry:4,rz:4,y:0,angle:0});function ic({x:i,z:e,rx:t,ry:n,rz:r,y:s,angle:o}){let a=Math.sqrt(Math.max(0,1-(s/n)**2)),l=Math.cos(o*re),c=Math.sin(o*re),u=t*a,d=r*a;return{x:i,z:e,w:u,h:d,angle:o,area:Math.PI*u*d,inside(p,f){let h=p-i,m=f-e;return a>0&&((h*l+m*c)/u)**2+((m*l-h*c)/d)**2<=1}}}function Mf(i,e,t,n){let r=i.getContext("2d");r.setTransform(2,0,0,2,300,194),r.fillStyle="#0b1723",r.fillRect(-150,-97,300,194);let s=Math.cos(n*re),o=Math.sin(n*re),a=1,l=[];function c(h,m,g=!1){let x=h.map(({x:y,y:b,z:v})=>[4*(y*s+v*o),-3.4*b+2*(v*s-y*o)]);for(let[y,b]of x)a=Math.max(a,Math.abs(y)/140,Math.abs(b)/90);l.push({coordinates:x,color:m,closed:g})}function u({coordinates:h,color:m,closed:g}){r.strokeStyle=m,r.beginPath();for(let[x,y]of h)r.lineTo(x/a,y/a);g&&r.closePath(),r.stroke()}let d=h=>[[-15,-15],[15,-15],[15,15],[-15,15]].map(([m,g])=>new _(m,g,-h));function p(h,m,g){c(h,g,!0),c(m,g,!0);for(let x=0;x<4;x++)c([h[x],m[x]],g)}p(d(-15),d(15),"#415468"),c(d(t.y),"#e9f3ff",!0),e.forEach((h,m)=>{let g=Rt(h),x=y=>[[h.x1,h.y1],[h.x2,h.y1],[h.x2,h.y2],[h.x1,h.y2]].map(([b,v])=>{let S=(je-y)/je;return new _(b*S,y,-v*S).applyMatrix4(g)});p(x(11),x(-11),m?"#78afff":"#41d7bb")});function f(h,m){let g=ic({...t,y:h});if(!g.w)return;let x=Math.cos(t.angle*re),y=Math.sin(t.angle*re),b=Array.from({length:48},(v,S)=>{let w=Math.PI*S/24,I=g.w*Math.cos(w),C=g.h*Math.sin(w);return new _(t.x+I*x-C*y,t.z+I*y+C*x,-h)});c(b,m,!0)}for(let h of[-.9,-.6,0,.6,.9])f(t.ry*h,"#d6ac5980");f(t.y,"#ffd77d"),l.forEach(u)}function Os({g:i,c:e,x1:t,x2:n,y1:r,y2:s,leaves:o}){return{g:i,c:e,x1:t,x2:n,y1:r,y2:s,leaves:o.map(a=>a.slice())}}function rc(){let i=Os(ki()),e={...Os(i),g:90,x1:-3,x2:3};return{slots:[i,e],selected:0,insert:ua(),leaf:31,azimuth:30}}function _0(i){let e=Rt(i).invert().elements;return(t,n,r=0)=>{let s=je-(e[1]*t+e[5]*n-e[9]*r);if(s<=0)return!1;let o=(e[0]*t+e[4]*n-e[8]*r)*je/s,a=-(e[2]*t+e[6]*n-e[10]*r)*je/s;if(o<i.x1||o>=i.x2||a<i.y1||a>=i.y2)return!1;let l=Math.floor(a<-10?a+20:a<10?30+2*a:a+40),c=i.leaves[l];return!!c&&o>=c[0]&&o<c[1]}}function b0(i,e=ua()){let t=ic(e),[n,r]=i.map(_0),s=new Uint8Array(300*300),o=[0,0,0,0];for(let d=0;d<300;d++){let p=(149.5-d)/10;for(let f=0;f<300;f++){let h=(f-149.5)/10,m=+n(h,p,e.y)+2*r(h,p,e.y);s[d*300+f]=m,t.inside(h,p)&&o[m]++}}let a=o.reduce((d,p)=>d+p,0);if(!a)return{grid:s,section:t,a:null,b:null,both:null};let[l,c,u]=o.slice(1).map(d=>100*d/a);return{grid:s,section:t,a:l+u,b:c+u,both:u}}var M0=[[21,37,53],[26,135,130],[61,109,183],[165,220,222]];function S0(i,e){let t=i.getContext("2d"),n=t.createImageData(300,300);for(let c=0;c<e.grid.length;c++){let u=M0[e.grid[c]];for(let d=0;d<3;d++)n.data[c*4+d]=u[d];n.data[c*4+3]=255}t.putImageData(n,0,0),t.fillStyle="#ffffff45";for(let c=0;c<300;c+=50)t.fillRect(c,0,1,300),t.fillRect(0,c,300,1);t.beginPath();let{x:r,z:s,w:o,h:a,angle:l}=e.section;o&&t.ellipse(150+r*10,150-s*10,o*10,a*10,-l*Math.PI/180,0,Math.PI*2),t.strokeStyle="#ffd682",t.lineWidth=2,t.stroke(),t.fillStyle="white",t.fillRect(141,149,18,2),t.fillRect(149,141,2,18),t.fillText("+X",280,143),t.fillText("+Z",156,15),t.fillText("5 cm",12,292)}function Sf(i,e,t,n,r){let s=f=>document.getElementById(f),o=()=>i.slots[i.selected];e("Planning room \xB7 Light fields",`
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
          ${["g","c","x1","x2","y1","y2"].map((f,h)=>`<label class="line">${h===0?"Gantry \xB0":h===1?"Collimator \xB0":f.toUpperCase()+" cm"} <input type="number" data-edge="${f}" min="${h<2?0:-20}" max="${h<2?360:20}" step="0.1" required></label>`).join("")}
          <label class="line">Leaf pair<input id="leafIndex" type="number" min="1" max="60" required></label>
          <span id="leafRange"></span>
          ${["Left","Right"].map((f,h)=>`<label class="line">${f} tip (cm)<input type="number" data-tip="${h}" min="-20" max="20" step=".1" required></label>`).join("")}
          <button class="border" id="resetLeaves">Retract leaves</button>
        </div>
      </div>
      <details id="shapeControls">
        <summary>3D geometry \xB7 Shape and move the insert</summary>
        <div class="geometryStudy">
          <div><canvas id="fieldVolume" width="600" height="388" aria-label="Oblique view of jaw boundaries and slice"></canvas>
          <label class="line">View \xB0<input type="range" id="volumeAngle" min="-180" max="180"><output id="angleLabel"></output></label>
          <p>White marks the section. Teal and blue outline the divergent jaws of A and B. Leaf clipping is shown in the section above.</p></div>
          <div>${[["x","X center",-6,6],["z","Z center",-6,6],["rx","X radius",1,8],["ry","Y radius",1,8],["rz","Z radius",1,8],["angle","Rotation",0,180]].map(([f,h,m,g])=>`<label class="line">${h} ${f==="angle"?"\xB0":"cm"}<input type="number" data-insert="${f}" min="${m}" max="${g}" step="0.1" required></label>`).join("")}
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
    </section>`);let a=s("fieldsView"),l=a.querySelectorAll("[data-edge]"),c=a.querySelectorAll("[data-tip]"),u=a.querySelectorAll("[data-insert]");function d(){s("volumeAngle").value=i.azimuth,s("angleLabel").textContent=i.azimuth,Mf(s("fieldVolume"),i.slots,i.insert,i.azimuth)}s("volumeAngle").oninput=f=>{i.azimuth=f.target.valueAsNumber,d()};function p(f=""){for(let y of l)y.value=o()[y.dataset.edge];let h=i.insert,m=o().leaves[i.leaf-1];s("leafIndex").value=i.leaf,s("leafRange").textContent="Leaf Y "+St[i.leaf-1].join(" to ")+" cm";for(let y of c)y.value=m[y.dataset.tip];for(let y of u)y.value=h[y.dataset.insert];s("fieldPlane").value=h.y,s("planeValue").textContent=h.y.toFixed(1);let g=b0(i.slots,h);d(),s("insertArea").textContent=g.section.area?"Section area "+g.section.area.toFixed(2)+" cm\xB2":"No insert area on this slice",s("logField").disabled=g.both==null,s("logField").textContent="Save comparison to shift",s("logField").onclick=()=>{let y=["A","B","Both"].map(v=>v+" "+g[v.toLowerCase()].toFixed(1)+"%"),b="Center X/Z "+h.x+"/"+h.z+" cm \xB7 Radii "+[h.rx,h.ry,h.rz].join("/")+" cm \xB7 "+h.angle+"\xB0";r.save("planning","Slice Y "+h.y+" cm \xB7 Section "+g.section.area.toFixed(2)+" cm\xB2 \xB7 "+y.join(" \xB7 ")+`
`+b),s("logField").textContent="Saved to shift"},S0(s("fieldSection"),g),s("fieldKey").innerHTML=["a","b","both"].map((y,b)=>"<span>"+["A","B","Both"][b]+" "+(g[y]==null?"\u2014":g[y].toFixed(1)+"%")+"</span>").join(""),s("fieldA").setAttribute("aria-pressed",i.selected===0),s("fieldB").setAttribute("aria-pressed",i.selected===1);let x=o().leaves.some(([y,b])=>y!==-20||b!==20);s("resetLeaves").disabled=!x,s("fieldNote").textContent=f||(x?"Leaf shaping active in this field.":"All leaf pairs retracted.")}s("fieldPlane").oninput=f=>{i.insert.y=f.target.valueAsNumber,p()},s("resetInsert").onclick=()=>{i.insert=ua(),p()};for(let f of[...c,...u,s("leafIndex")])f.onchange=()=>{if(!f.validity.valid)return p("Check the input range.");let h=f.valueAsNumber;if(f.id==="leafIndex")i.leaf=h;else if(f.dataset.insert)i.insert[f.dataset.insert]=h;else{let m=o().leaves[i.leaf-1].slice();if(m[f.dataset.tip]=h,m[0]>m[1])return p("The left tip cannot cross the right tip.");o().leaves[i.leaf-1]=m}p()};for(let f of l)f.onchange=()=>{let h={...o(),[f.dataset.edge]:f.valueAsNumber};if(!f.validity.valid||h.x1>h.x2||h.y1>h.y2)return p("Check the range and keep each lower jaw \u2264 its upper jaw.");i.slots[i.selected]=h,p()};s("fieldA").onclick=()=>{i.selected=0,p()},s("fieldB").onclick=()=>{i.selected=1,p()},s("resetLeaves").onclick=()=>{o().leaves=St.map(()=>[-20,20]),p()},s("captureField").onclick=()=>{i.slots[i.selected]=Os(t()),p("Vault field copied.")},s("restoreWaterField").onclick=()=>{Object.assign(t(),Os(ki())),n(),p("Vault set for water measurements. Fields A and B are unchanged.")},s("applyField").onclick=()=>{Object.assign(t(),Os(o()),{light:!0}),n(),p("Light field "+(i.selected?"B":"A")+" set in the vault. Inspect it in Laboratory \u2192 Field.")},p()}var zs=()=>({x:12,y:-8,z:6,slice:0});function sc({x:i,y:e,z:t,slice:n}){let r=n-e,s=Math.sqrt(Math.max(0,12**2-r**2));return{x:i,z:t,inside:Math.abs(r)<=60,radius:s,diameter:2*s}}function wf(i,{box:e,cyl:t,mesh:n,group:r,batchMarks:s}){let o=r(i),a=r(o);for(let[c,u,d,p]of[[73,30,15133677,0],[73,29,6462634,-16],[48,4,1477268,14],[48,2,6614498,19]])n(a,"torus",[c,u,12,64],d,0,0,p);e(a,4290950,0,-94,-4,161,44,71),e(a,14478064,0,-109,76,70,14,165),e(a,5469826,0,-63,87,38,79,86);for(let c of[-1,1]){e(a,1322555,c*76,0,30,23,36,5),e(a,6938833,c*76,8,33,17,7,1);for(let u=0;u<3;u++)t(a,11324640,c*76+6*(u-1),-7,33,2,2,"z")}s(a,0);let l=r(o);l.name="simulation-table",e(l,16185336,0,-15,55,54,8,186,3),e(l,4546938,0,-11,55,52,1,182),t(l,13146455,0,-10,0,4,1),t(l,16243867,0,0,0,10,12,"z"),t(l,2442587,0,0,6,1.2,.4,"z");for(let c of["x","y"])e(l,7553817,0,0,6.3,c==="x"?19:.32,c==="y"?19:.32,.1),e(o,1372589,0,0,10,c==="x"?39:.18,c==="y"?39:.18,.12,0,"lit");return o.rotation.y=-Math.PI/2,o.position.set(478,-13,0),({x:c,y:u,z:d}=zs())=>{l.position.set(c/10,d/10,-u/10),l.updateMatrixWorld(!0)}}function w0(i,e){let{inside:t,radius:n,x:r,z:s}=sc(e),o=i.getContext("2d");o.setTransform(3,0,0,3,414,342),o.fillStyle="#07131e",o.fillRect(-138,-114,276,228);function a(l,c,u,d){o.fillStyle=d,o.beginPath(),o.arc(l,-c,u,0,2*Math.PI),o.fill()}if(t){a(r,s,100,"#dedfd8"),a(r,s,97,"#9fabb8");for(let l of[-1,1])a(r+l*68,s,8,"#53697c"),a(r,s+l*68,8,"#d8e6e8");n&&a(r,s,n,"#ffe88b")}o.fillStyle="#92afc333";for(let l=-100;l<=100;l+=10)o.fillRect(l,-110,.32,220),o.fillRect(-130,l,260,.32);o.fillStyle="#0afac4",o.fillRect(-130,-.32,260,.64),o.fillRect(-.32,-110,.64,220),o.fillStyle="#fff",o.font="6px Inter, sans-serif",o.fillText("+Z",4,-101),o.fillText("+X",121,-4),o.fillRect(-127,95,20,1),o.fillText("20 mm",-127,104),t||o.fillText("Outside phantom",-125,-99)}function Af(i,e,t,n){let r=l=>document.getElementById(l);e("Simulation \xB7 Phantom alignment",`
    <div class="study" id="simulationView">
      <details><summary>Lea \xB7 Simulation technologist</summary>
        <p>Move the gold marker to the green cross. Sweep Y slices until the sphere looks widest. Its center is at that slice. Then move the phantom to center it on all three axes.</p>
      </details>
      <p>\xD8 200 mm cylinder \xB7 \xD8 24 mm central sphere \xB7 10 mm grid</p>
      <canvas width="828" height="684" id="sectionView" aria-label="Geometric XZ section"></canvas>
      <p class="result" id="sectionResult" role="status"></p>
      <label>Slice Y (mm) <input type="range" min="-90" max="90" step="1" id="sliceY"><output id="sliceLabel"></output></label>
      ${["x","y","z"].map(l=>`<label class="line">Phantom ${l.toUpperCase()} (mm)<input type="number" data-axis="${l}" min="-25" max="25" step="1" required></label>`).join("")}
      <div class="row"><button class="border" id="offsetCase">Offset example</button><button class="action" id="centerSection">Center all</button></div>
      <button id="logSection" class="border">Save section to shift</button>
      <small>Geometric section \xB7 No X-rays or HU</small>
    </div>`);let s=r("simulationView").querySelectorAll("[data-axis]");function o(){r("logSection").textContent="Save section to shift",w0(r("sectionView"),i);let{inside:l,radius:c,diameter:u}=sc(i);r("sectionResult").textContent=l?"Center X "+i.x+" \xB7 Z "+i.z+" mm \xB7 "+(c?"Sphere \xD8 "+u.toFixed(1)+" mm":"No sphere in slice"):"Outside cylinder \xB7 move the slice toward the center.",r("sliceLabel").textContent=r("sliceY").value=i.slice;for(let d of s)d.value=i[d.dataset.axis]}function a(l){Object.assign(i,l),o(),t()}for(let l of s)l.onchange=()=>{l.validity.valid?a({[l.dataset.axis]:l.valueAsNumber}):o()};r("sliceY").oninput=l=>{i.slice=+l.target.value,o()},r("logSection").onclick=()=>{let l=sc(i);n.save("simulation","XYZ "+[i.x,i.y,i.z].join(" / ")+" mm \xB7 Slice Y "+i.slice+" mm \xB7 "+(l.radius?"Sphere \xD8 "+l.diameter.toFixed(1)+" mm":l.inside?"No sphere in slice":"Outside cylinder")),r("logSection").textContent="Saved to shift"},r("offsetCase").onclick=()=>a(zs()),r("centerSection").onclick=()=>a({x:0,y:0,z:0,slice:0}),o(),t()}var oc=class{constructor(e){this.example=e,this.note="",this.before=this.after=null,this.centered=!1,this.done=!1}place(e){return this.done||this.after||Wn(e)!=="carried"?!1:(cr(e,this.example),e.objects.bb.morningCheck=!0,this.before=null,this.centered=!1,!0)}recenter(e){return!e.objects.bb?.morningCheck||!this.before||this.done?!1:(Hn(e,"bb"),this.centered=!0,!0)}observe(e){if(this.done||!e.objects.bb?.morningCheck||!e.laser)return;let t=gi(e);this.centered?this.after=t:this.before=t}next(e){let t=Wn(e);return this.after?t==="shelf"?["Handoff","Compare both readings on the work board and leave a handoff note.","office"]:t==="couch"?["Pack up","Collect the BB at the pendant.","pendant"]:["Return","Return the BB to bay 01 in Storage.","shelf"]:t==="shelf"?["Morning QA","Open Storage and take the BB from bay 01.","shelf"]:t==="carried"?["Setup","Place the BB at the pendant to load the reported setup.","pendant"]:e.objects.bb.morningCheck?this.before&&!this.centered?["Recenter","Use BB to iso at the pendant. Leave the lasers fixed.","pendant"]:e.laser?[this.before?"Repeat":"Observe","Record the signed offset at the laser console.","console"]:["Lasers","Switch the lasers on at the pendant.","pendant"]:["Setup","Collect the BB and place it again to load this exercise.","pendant"]}finish(e){return!this.after||Wn(e)!=="shelf"||this.done?!1:(this.done=!0,!0)}},ti=i=>document.getElementById(i),ac=i=>i?i.residual.map(e=>(e>0?"+":"")+e.toFixed(1)).join(" / "):"\u2014";function lc(i){return'<div class="observations"><strong>Laser \u2212 BB \xB7 XYZ (mm)</strong>'+["before","after"].map(e=>'<div class="line">'+(e==="before"?"As found":"After BB to iso")+"<output>"+ac(i[e])+"</output></div>").join("")+"</div>"}function Tf({modal:i,state:e,choose:t,blocked:n,waterLab:r,shift:s}){let o,a;function l(){let c=o??a,u=o?.after&&Wn(e())==="shelf",d=c?.done?c.example==="couch"?"couch displacement":"laser displacement":"",p=!n()&&Wn(e())==="shelf";if(i("Physics office \xB7 Work board",`
      <section class="study">
        <small>Morning QA \xB7 Optical check</small>
        <h3>Why does the laser cross miss the ball?</h3>
        <p><b>Mira \xB7 Therapist</b> I saw a 5 mm gap. I returned the phantom to storage. Can you reproduce it and check what moves?</p>
        <details><summary>Ask Jo \xB7 Supervising physicist</summary>
          <p>The centered baseline is 0 / 0 / 0 mm. Record the signed difference, center the ball at the mechanical reference, then repeat. Which component stayed displaced?</p>
        </details>
        ${c?lc(c):""}
        ${o?"<p>"+o.next(e())[1]+"</p>":""}
        ${c?'<label for="handoff">Handoff note \xB7 local to this session</label><textarea id="handoff" maxlength="800" rows="3" placeholder="What changed after recentering?"></textarea>':""}
        ${d?'<p class="result">Handoff saved \xB7 Jo received both observations. The example used a '+d+".</p>":""}
        ${o?'<div class="row"><button id="resumeJob" class="border">Resume</button><button id="handOff" class="action" '+(u?"":"disabled")+'>Hand off</button></div><button id="endJob">End exercise</button>':"<p>Take the BB from Storage. Confirming placement at the pendant will replace the couch setup and laser offsets with the exercise. Keep existing logs.</p>"+(p?'<button id="startJob" class="action">'+(a?"Try the other setup":"Start investigation")+"</button>":"<p>Finish any temporary QA or scan and return the BB to Storage to begin.</p>")}
        <button class="border" id="openWaterLab">Dosimetry \xB7 Water assignment</button>
        <p class="muted">Beam off \xB7 Scripted exchanges \xB7 No scoring. Ending keeps your current equipment settings.</p>
      </section>`),ti("openWaterLab").onclick=r,c){let f=ti("handoff");f.value=c.note,f.readOnly=c.done,f.oninput=()=>{c.note=f.value}}ti("startJob")&&(ti("startJob").onclick=()=>{o=new oc(a?.example==="couch"?"laser":"couch"),ti("dialog").close(),t()}),o&&(ti("resumeJob").onclick=()=>{ti("dialog").close(),t()},ti("endJob").onclick=()=>{o=null,ti("dialog").close()},ti("handOff").onclick=()=>{o.finish(e())&&(s.save("office","Laser \u2212 BB (mm) \xB7 "+ac(o.before)+" \u2192 "+ac(o.after)+`
`+o.note),a=o,o=null,l())})}return{open:l,get job(){return o},reset(){o=a=null}}}var A0=Object.keys(Kt),fa={take:"Take",return:"Return",place:"Place",mount:"Mount",collect:"Collect",align:"Align",connect:"Connect",disconnect:"Disconnect",fill:"Fill",drain:"Drain",read:"Read",prepare:"Drain for assembly",attach:"Attach",detach:"Detach",plug:"Plug in",unplug:"Unplug"},vn=i=>document.getElementById(i),T0=(i,e)=>e.objects[i]?Ht(e,i):Vn(e);function Ef(i,e,t,n){let r=i==="rack",s=t<=740,o=s?0:366,a=s?n*.5:0,l=r?238:116,c=Math.max((r?296:100)/(t-o),(r?195:94)/(n-a)),u=r?Math.PI/2:.38,d=r?0:-.38,p=r?new _(Wr-28,16,ht-90):new _(0,e.objects.water?17:5,0).applyMatrix4(T0(e.objects.water?"water":e.active,e)),f=new _(o*c/2,-a*c/2,l).applyEuler(new Fi(d,-u,0,"YXZ")).add(p);return{x:f.x,y:f.y,z:f.z,yaw:u,pitch:d,fov:2*Math.atan(n*c/(2*l))*180/Math.PI,department:!0}}function E0(i,e){let{water:t,chamber:n}=i.objects,r=Tn(i,e);return e==="thermometer"&&t?.temperature!=null?t.temperature.toFixed(1)+" \xB0C":e==="barometer"&&t?.pressure!=null?t.pressure.toFixed(1)+" kPa":r!=="couch"?r==="shelf"?"In storage":"On cart":e==="water"?qe(i).toFixed(1)+" cm water":e==="chamber"&&n.mounted?"On rail":e==="detector"?t.detector.connected?"Connected":"On rim":e==="cable"?"Connected":"On couch"}function cc(i){let e=i.objects.water;return[e?.temperature!=null&&e.temperature.toFixed(1)+" \xB0C",e?.pressure!=null&&e.pressure.toFixed(1)+" kPa"].filter(Boolean).join(" \xB7 ")}function Cf(i,e){let t=vn("kitPanel"),n=vn("kitList"),r=vn("kitPins"),s=new Map,o="",a=(f,h)=>'<button data-item="'+f+'" data-move="'+h+'" aria-label="'+fa[h]+" "+Kt[f].label+'">'+fa[h]+"</button>";function l(f){let h=f.target.closest("[data-move]");h&&i(h.dataset.item,h.dataset.move)}n.onclick=r.onclick=l;for(let f of["X","Y"]){let h=vn("screw"+f);h.min=-Ni,h.max=Ni,h.onchange=()=>{h.validity.valid&&Number.isFinite(h.valueAsNumber)?e("rise"+f,h.valueAsNumber):h.value=h.defaultValue}}let c=t.querySelectorAll("[data-condition]");for(let f of c){let h=f.dataset.condition;f.min=Gn[h].min,f.max=Gn[h].max,f.onchange=()=>{f.validity.valid&&f.value!==f.defaultValue?e(h,f.valueAsNumber):f.value=f.defaultValue}}let u=vn("railSlot");for(let[f,h]of ur.entries())u.add(new Option("Slot "+(f+1)+" \xB7 Y \u2212"+h+" cm",h));u.onchange=()=>e("index",Number(u.value)),vn("kitTilt").onclick=()=>{e("riseX",2.4),e("riseY",-1.8)};function d(f,h,m,g){let x=document.createElement("button");x.dataset.item=f,x.dataset.move=h,x.textContent=m,x.tabIndex=-1,x.title=fa[h]+" "+Kt[f].label,r.append(x),s.set(x,g)}function p(f,h,m){let g=h==="rack";vn("kitTitle").textContent=g?"02 \xB7 Equipment storage":"01 \xB7 Couch setup",vn("kitHint").textContent=m,vn("kitCount").textContent=Object.keys(f.carried).length+" on cart";let x=[];r.replaceChildren(),s.clear();for(let S of A0){let{label:w,code:I,y:C,z:F}=Kt[S],O=Tn(f,S);if(!g&&O==="shelf")continue;let z=g?[Us(f,S)].filter(Boolean):Bs(f,S);g&&z.length&&d(S,z[0],(O==="shelf"?"+ ":"\u21A9 ")+w,new _(Wr-31,C+19,ht+F)),!g&&S==="cable"&&z.length&&d(S,z[0],fa[z[0]]+" cable",new _(18,35,22).applyMatrix4(Ht(f,"water"))),x.push('<div class="kitRow '+O+'"><span class="bayCode">'+I+"</span><div>"+w+"<small>"+(g&&O==="shelf"?Ds.includes(S)?"Water kit":"In storage":E0(f,S))+'</small></div><div class="kitActions">'+z.map(q=>a(S,q)).join("")+"</div></div>")}let y=document.activeElement,b=x.join("")||"<p>Collect equipment in Storage.</p>";o!==b&&(o=b,n.innerHTML=b,y.dataset.item&&n.querySelector('[data-item="'+y.dataset.item+'"]')?.focus({preventScroll:!0}));let v=f.objects.water;if(vn("kitLevel").hidden=g||!ot(f),!vn("kitLevel").hidden){for(let I of c){let C=I.dataset.condition;I.value=I.defaultValue=(v.ambient?.[C]??Gn[C].start).toFixed(1)}u.value=v.y===0||ur.includes(-v.y)?String(-v.y):"free";for(let I of["X","Y"]){let C=vn("screw"+I);C.defaultValue=v["rise"+I].toFixed(1),document.activeElement!==C&&(C.value=C.defaultValue)}let S=ke(f),w=I=>I==null?"\u2014":I.toFixed(1)+" cm";vn("kitDepth").textContent="SSD "+w(S?.ssd)+" \xB7 Depth "+w(S?.depth)}}return{panel:t,sync:p,show(f){t.hidden=r.hidden=!f,document.body.classList.toggle("usingKit",f)},draw(f){for(let[h,m]of s){let g=m.clone().project(f);h.hidden=Math.abs(g.z)>1||Math.abs(g.x)>1||Math.abs(g.y)>1,h.style.left=(1+g.x)*50+"%",h.style.top=(1-g.y)*50+"%"}}}}function C0({pose:i,operating:e,open:t,hidden:n,error:r}){let s=i?.department&&Xr(i.x,i.z)==="control"&&Math.hypot(i.x-Ye.console.x,i.z-Ye.console.z)<=185;return!e||!s?"Use the delivery console outside the vault.":n?"Return to the active console.":t?"Close the vault door before starting.":r||""}var da=class{timer=null;message="";constructor(e,t,n){this.check=e,this.acquire=t,this.refresh=n}get on(){return this.timer!==null}start(){if(this.on||this.check())return;this.message="";let e=setTimeout(()=>{if(this.timer===e){if(this.check())return this.stop();this.timer=null,this.message=this.acquire()||"Setup changed. No reading saved.",this.refresh()}},2500);this.timer=e,this.refresh()}stop(){this.on&&(clearTimeout(this.timer),this.timer=null,this.message="Interrupted. No reading saved. Start again when ready.",this.refresh())}},Vs=class{staffInside=!1;cameraFault=!1;camerasReady=!1;checked=!1;enabled=!1;stops=new Set;resetRequired=!1;revoke(){this.checked=this.enabled=!1}setCameras(e){this.camerasReady=e,e||this.revoke()}changeOccupancy(e){return e?(this.staffInside=!this.staffInside,this.setCameras(!1),!0):!1}toggleCameraFault(){this.cameraFault=!this.cameraFault,this.setCameras(!1)}emergencyStop(e){this.stops.add(e),this.resetRequired=!0,this.revoke()}release(e){this.stops.delete(e)}resetStop(){return!this.resetRequired||this.stops.size?!1:(this.resetRequired=!1,this.revoke(),!0)}roomBlock(e){if(this.stops.size)return"Release the stop at the "+[...this.stops].join(" and ")+" first.";if(this.resetRequired)return"Reset the emergency stop at the console.";if(this.staffInside)return e.open?"Ask staff to exit over the intercom.":"Staff inside. Open the door and request exit.";if(this.cameraFault)return"Restore camera B and check both views.";let t=C0({...e,error:""});return t||(this.camerasReady?"":"Waiting for both vault cameras.")}confirm(e){this.checked=!this.roomBlock(e),this.enabled=!1}enableBlock(e){return this.roomBlock(e)||!this.checked&&"Inspect both views and confirm the room is clear."||e.error||""}enable(e){this.enabled=!this.enableBlock(e)}startBlock(e){return this.enableBlock(e)||!this.enabled&&"Enable the beam for one sample."||""}};var Ae=i=>document.getElementById(i);function Rf({station:i,operating:e,pose:t,equipmentError:n,acquire:r,refresh:s,audio:o}){let a=new Vs,l=!1,c=()=>a.startBlock(x()),u=new da(c,r,()=>{u.on||(a.enabled=!1),s()}),d=[Ae("cameraA"),Ae("cameraB")],p=document.querySelectorAll("[data-emergency]"),f=Ae("door"),h=()=>i()==="console",m=()=>["bench","pendant"].includes(i()),g=()=>document.hidden||Ae("dialog").open||!document.hasFocus(),x=()=>({pose:t(),operating:e(),open:f.checked,hidden:g()||!Ae("studio").hidden,error:n()});function y(){u.on?u.stop():s()}function b(){let C=a.camerasReady||a.checked||u.on;a.setCameras(!1),C&&y()}function v(){e()&&s()}window.addEventListener("blur",b),window.addEventListener("focus",v),window.addEventListener("pagehide",b),window.addEventListener("pageshow",v),document.addEventListener("visibilitychange",()=>document.hidden?b():v()),f.addEventListener("change",b,!0),Ae("tools").addEventListener("click",b),Ae("confirmClear").onclick=()=>{u.on||(a.confirm(x()),s())},Ae("enableBeam").onclick=()=>{u.on||(a.enabled?a.enabled=!1:a.enable(x()),s())},Ae("startBeam").onclick=()=>u.start(),Ae("stopBeam").onclick=()=>u.stop(),Ae("cameraFault").onclick=()=>{e()&&(l?l=!1:a.toggleCameraFault(),y())};function S(C,F){Ae("request").textContent="Control \xB7 "+C,Ae("reply").textContent=F,o.intercom()}Ae("intercomCheck").onclick=()=>S("Radio check.",a.staffInside?"Staff \xB7 I\u2019m in the vault.":"Vault station \xB7 Signal received."),Ae("staffCall").onclick=()=>{!e()||!a.changeOccupancy(f.checked)||(a.staffInside?S("Please enter the vault.","Staff \xB7 Inside, by the couch."):S("Please exit the vault.","Staff \xB7 Back in the corridor."),y())};function w(C){a.stops.has(C)||o.emergency(C),a.emergencyStop(C),y()}for(let C of p){let F=C.dataset.emergency;C.onclick=()=>{if(!(F==="console"?!h():!m())){if(!a.stops.has(F))return w(F);a.release(F),s()}}}document.addEventListener("keydown",C=>{C.key!=="F8"||C.repeat||C.ctrlKey||C.altKey||C.metaKey||Ae("dialog").open||!h()&&!m()||(C.preventDefault(),w(h()?"console":"vault"))}),Ae("resetStop").onclick=()=>{h()&&a.resetRequired&&a.resetStop()&&s()};function I(){let C=e();if(!i()&&Ae("watch").hidden)return;document.body.classList.toggle("atDelivery",C),Ae("watch").hidden=!C,C||a.setCameras(!1);for(let z of p){z.hidden=z.dataset.emergency==="vault"&&!m();let q=a.stops.has(z.dataset.emergency);z.textContent=q?"Release "+z.dataset.emergency+" stop":"Emergency stop",z.setAttribute("aria-pressed",q)}if(!h())return;let F=Ae("consoleLamp");if(F.textContent=a.resetRequired?"Stop latched":u.on?"Beam on":a.enabled?"Enabled":"Beam off",F.classList.toggle("warning",a.resetRequired||u.on),F.classList.toggle("armed",a.enabled&&!u.on),Ae("resetStop").hidden=!a.resetRequired,Ae("resetStop").disabled=!!a.stops.size,Ae("doorLabel").textContent=f.checked?"Door open":"Door closed",!C)return;let O=x();Ae("cameraFault").textContent=l?"Retry cameras":a.cameraFault?"Restore camera B":"Test camera loss",Ae("staffCall").disabled=!O.open,Ae("staffCall").textContent=a.staffInside?"Request exit":"Call staff inside",Ae("staffCall").title=O.open?"":"Open the door to move staff",Ae("watch").classList.toggle("signalLost",a.cameraFault),Ae("watch").classList.toggle("waiting",l||!a.camerasReady&&!a.cameraFault),Ae("feedState").textContent=l?"Offline":a.cameraFault?"B offline":a.camerasReady?"Live":"Standby",Ae("confirmClear").disabled=!!a.roomBlock(O)||a.checked,Ae("confirmClear").textContent=a.checked?"Room checked":"Confirm room clear",Ae("enableBeam").disabled=!!a.enableBlock(O)||u.on,Ae("enableBeam").textContent=a.enabled?"Disarm":"Enable beam",Ae("equipmentStatus").textContent=O.error||"Equipment ready",Ae("equipmentStatus").classList.toggle("issue",!!O.error)}return{exposure:u,check:c,sync:I,interrupt:b,disarm(){a.enabled=!1},reset(){a=new Vs,l=!1,Ae("request").textContent="Control \xB7 Standby",Ae("reply").textContent="Open the door to invite staff."},get monitor(){return{staffInside:a.staffInside,enabled:a.enabled,consoleStop:a.stops.has("console"),vaultStop:a.stops.has("vault")}},get cameras(){return!e()||g()||l?null:a.cameraFault?[d[0],null]:d},cameraStatus(C){C!==a.camerasReady&&(l=C===null,a.setCameras(!!C),y())}}}function ha({ball:i,laser:e},t,n="qaGrid"){let r=Math.max(5,...i.map(Math.abs),...e.map(Math.abs)),s=Math.ceil(r/5),o=l=>10*l/s;function a(l,c,u,d){let p=o(e[0]),f=-o(e[u]);return`<g transform="translate(${d} 80)">
      <text y="-64">${l}</text>
      <rect x="-55" y="-55" width="110" height="110" fill="url(#${n})" stroke="#344658"/>
      <path d="M-55 0H55 M0 -55V55" stroke="#8399ae"/>
      <text x="68" y="4">+X</text><text x="14" y="-42">+${c}</text>
      <circle r="3" fill="#ffca73"/>
      <circle cx="${o(i[0])}" cy="${-o(i[u])}" r="6" fill="none" stroke="white"/>
      ${t?`<path transform="translate(${p} ${f})" d="M-10 0H10 M0 -10V10" stroke="#46ff9c"/>`:""}
    </g>`}return`<svg viewBox="0 0 304 158" class="qaPlot" aria-hidden="true" text-anchor="middle">
    <defs><pattern id="${n}" width="10" height="10" patternUnits="userSpaceOnUse">
      <path d="M10 0H0V10" fill="none" stroke="#293b4a" stroke-width="1"/>
    </pattern></defs>
    ${a("Front","Z",2,68)}
    ${a("Overhead","Y",1,222)}
    <text x="152" y="151">${s} mm per square</text>
  </svg>`}var dr=[-68,-12,126],pa=[-60,30],R0=new _(0,1,0);function Hs(i){return new _(...dr).applyAxisAngle(R0,i.rot*re)}function Pf(i,e){let t=Hs(e),n=Math.hypot(t.x-i.x,t.z-i.z),r=i.x*Math.cos(e.rot*re)-i.z*Math.sin(e.rot*re);return{point:t,distance:n,near:n<=110&&r<=dr[0]+10}}function If(i){let{name:e,distance:t}=Oi(i);return Number.isFinite(t)?{name:e,distance:t,x:i.x,y:i.y,z:i.z,rot:i.rot,gantry:i.g}:null}function Lf(i){let e=null;for(let t of i)if(!(t.gantry%360||t.name!==Ue.slabs[0])&&(Math.abs(t.distance-100)<1e-7&&(e=t),e&&Math.abs(t.distance-105)<1e-7&&Math.abs(e.z-t.z-5)<1e-7))return 2;return e?1:0}function Df(i){return["reading,surface,gantry_deg,couch_yaw_deg,couch_x_cm,couch_y_cm,couch_z_cm,geometric_odi_cm",...i.map(({name:e,gantry:t,rot:n,x:r,y:s,z:o,distance:a},l)=>[l+1,e,t,n,r,s,o,a.toFixed(4)].join(","))].join(`\r
`)+`\r
`}var Pt=i=>i.toFixed(1),L=i=>document.getElementById(i);function P0(i,e){if(i===2)return"Compare both distances in Notes. Did SAD change?";let t=i?105:100;return Math.abs(e-t)<1e-7?i?"Record the new distance of 105.0 cm.":"Record 100.0 cm over solid water.":(e<t?"Lower":"Raise")+" the couch to reach "+Pt(t)+" cm."}function Uf(i,e,t){let n=e(t("exportODI","Download CSV"),t("clearODI","Clear notes"));return`<p>The optical distance indicator (ODI) measures from the source to the first surface on the central axis. Record a reading from the pendant or Laboratory \u2192 Couch.</p>
    <p>With the gantry overhead and solid water on the couch, record 100.0 cm. Lower the couch 5 cm and record again. Which distance stayed fixed, SAD or ODI?</p>
    ${i.length?n:"<p>No readings yet.</p>"}
    <table id="odiNotes">
      <thead><tr><th>Surface</th><th>Gantry</th><th>Z (cm)</th><th>ODI (cm)</th></tr></thead>
      <tbody>${i.map(r=>`<tr><td>${r.name}</td><td>${Pt(r.gantry)}\xB0</td>
        <td>${Pt(r.z)}</td><td>${Pt(r.distance)}</td></tr>`).join("")}</tbody>
    </table>`}var Ff={pendant:"pendant",door:"door",shelf:"storage",console:"console",hall:"corridor",maze:"maze"},Bf={carried:"Carrying BB",shelf:"BB in storage",couch:"BB on couch"},qr=i=>L(i+"Target");function I0(i,e,t,n){let r=Object.keys(e.carried).map(o=>Kt[o].label),s=[["pendant","vault","01 \xB7 Vault","Couch pendant"],["maze","maze","Maze","Turn toward exit"],["door","access","Access door",t?"Open":"Closed"],["hall","hall","Staff corridor","Directory"],["shelf","storage","02 \xB7 Storage","Equipment rack"],["console","control","03 \xB7 Control","Delivery console"]];return`<p>${ca[i]} \xB7 ${Bf[Wn(e)]} \xB7 Beam off</p>
    ${r.length?"<p>On cart \xB7 "+r.join(" \xB7 ")+"</p>":""}
    <div class="floorPlan">${s.map(([o,a,l,c])=>`<button data-stop="${o}" aria-current="${i===a?"location":"false"}"><strong>${l}</strong><small>${c}</small></button>`).join("")}</div>
    <div class="workspaceMap">${sn.map(o=>`<button data-stop="${o.id}" aria-current="${i===o.id?"location":"false"}" style="--accent:${o.accent}"><strong>${o.number} \xB7 ${o.name}</strong><small>${o.action}</small></button>`).join("")}</div>
    <p>Select a station for assisted travel or walk there. At a closed door, click the marker or press ${n.toUpperCase()} to open it. Continue on foot or select the destination again.</p>
    <p>This fictional staff area illustrates access and sightlines. The door interlock is illustrative. No shielding calculation or clinical delivery is simulated.</p>`}function Nf({shift:i,audio:e,walk:t,state:n,pause:r,refresh:s,rebuild:o,edit:a,notes:l,modal:c,transfer:u,equipment:d,restoreKit:p,record:f,log:h,review:m,water:g}){let x=L("pendant"),y=L("scene"),b=L("consolePanel"),v=L("activity"),S=L("door"),w=L("doorStatus"),I=["pendant","door","shelf","console"],C={vault:"pendant",maze:"door",hall:"door",storage:"shelf",control:"console"};for(let{id:A,name:k}of sn){let K=qr("console").cloneNode(!0);K.id=A+"Target",qr("console").after(K),I.push(A),C[A]=A,Ff[A]=k}let F=L("pendantZ"),O=x.querySelectorAll("[data-jog]"),z=x.querySelectorAll("[data-guide]"),[q,R]=pa;F.min=q,F.max=R;let T=!1,B="",j="",G="",P="pendant",D=null,ee=null,se=!1,Ce=y.getAttribute("aria-label"),He=()=>Xr(t.pose.x,t.pose.z),dt=()=>Wn(n()),ge=()=>v.value==="assembly",U=()=>v.value==="water"||ge(),V=()=>G==="rack"||G==="bench",xe=new ks,J=Tf({shift:i,modal:c,state:n,waterLab:()=>Z.dosimetry(),blocked:()=>B,choose(){v.value="bb",D=ee=null,se=!1,s()}}),ce=zs(),ue=rc(),Z={office:J.open,dosimetry:()=>bf(xe,c,n(),g,i,()=>{v.value="assembly",X="",T?s():Ke(!0)}),planning:()=>Sf(ue,c,n,o,i),simulation:()=>Af(ce,c,s,i)},he=new ta,Re=uf(i,c,Z,A=>t.approach(A),he,()=>{c("Afternoon \xB7 Measure a field profile",`
      <section class="study"><small>Sam \xB7 Dosimetry lab</small>
      <p>Use a connected, centered chamber in a full, level tank at 100 cm SSD. Use zero couch and collimator angles and retracted leaves.</p>
      <p>In Control choose Field survey at 5 cm. Use the next X button for a 10 \xD7 10 cm square. Each move changes the couch position. Enable and start each sample separately.</p>
      <p>Review the 50% width and the 80\u201320% penumbra on each side. Save the results to your shift. Return X to 0 before a depth measurement.</p>
      <button class="action" id="profileStart">Select water exposure</button>
      <button class="border" id="profileReview" ${g.logs.survey.length?"":"disabled"}>Review survey</button></section>`),L("profileStart").onclick=()=>{v.value="water",X="survey",L("dialog").close(),s()},L("profileReview").onclick=()=>g.review("survey")});L("shiftLog").onclick=Re.open;let ie=L("staffTarget");ie.onclick=()=>{!B&&!G&&!ie.hidden&&Re.talk(He())},L("studies").onclick=()=>{L("tools").click(),c("Phantom workstations",'<div class="study"><p>Open an experiment directly or visit its room in Department.</p>'+sn.slice(1).map(A=>'<button class="border" data-study="'+A.id+'">'+A.name+" \xB7 "+A.action+"</button>").join("")+"</div>");for(let A of document.querySelectorAll("[data-study]"))A.onclick=Z[A.dataset.study]},L("workBoard").onclick=()=>xe.active&&ge()?Z.dosimetry():J.open(),L("recenterBB").onclick=()=>{G==="pendant"&&!B&&J.job?.recenter(n())&&o()};let W=new oa,Me=()=>({setup:n(),meter:g.meter,activity:v.value,comparison:X,returned:se});function de(A){if(B||!V())return;let k=W.move(Me(),A);k&&(v.value=k.activity,X=k.comparison,se=k.returned,ee=k.setup.objects.bb,te.message="",p(k.setup,k.meter))}L("kitUndo").onclick=()=>de(!1),L("kitRedo").onclick=()=>de(!0);let De=Cf(ne,(A,k)=>{G!=="bench"||B||(W.save(Me()),Object.hasOwn(Gn,A)&&(te.message=""),a(A,k))});function ne(A,k){function K(){B||!T||!V()||G==="bench"&&!ge()||(G==="rack"?Us(n(),A)!==k:!Bs(n(),A).includes(k))||(W.save(Me()),G==="rack"&&(A==="bb"&&(se=k==="return"&&!!D),k==="take"&&!ge()&&(v.value=A==="bb"?"bb":"assembly")),A==="bb"&&["take","place"].includes(k)&&(D=ee=null),te.message="",A==="water"&&["place","prepare"].includes(k)&&(X=""),d(A,k))}let ae=["slabs","bb"].find(oe=>n().objects[oe]);if(k!=="place"||!ae||A==="ruler")return K();c("Replace the couch setup?","<p>Return "+Kt[ae].label+" to storage and place "+Kt[A].label+' on the couch. Keep your readings.</p><div class="row"><button id="replaceBase">Replace</button><button id="keepBase">Cancel</button></div>'),L("keepBase").onclick=()=>L("dialog").close(),L("replaceBase").onclick=()=>{L("dialog").close(),K()}}let X="";function Q(A){return ge()&&!ot(A)?Kl(A):X==="survey"?zr(A).error:X==="pair"?Gr(A).error:Jt(A,ke(A)).error}let ve=()=>T&&G==="console"&&U()&&!B,fe=Rf({station:()=>G,operating:ve,refresh:s,audio:e,pose:()=>t.pose,equipmentError:()=>Q(n()),acquire(){let A=g.acquire(X);return A&&ge()&&xe.active&&(X==="pair"?xe.observe(n(),"pair",g.logs.pairs.at(-1)):!X&&g.meter&&xe.observe(n(),"charge",g.logs.exposures.at(-1))),A}}),{exposure:te,check:$e,interrupt:Ge}=fe;L("waterLog").onclick=L("consoleReview").onclick=()=>g.review(X),L("consoleSurvey").innerHTML=$l(),L("consoleSurvey").onchange=A=>{let k=A.target;if(G!=="console"||te.on||X!=="survey"||(fe.disarm(),!k.validity.valid))return s();te.message="",a(k.dataset.survey,+k.value)},L("nextProfile").onclick=()=>{if(!ve()||te.on||X!=="survey")return;let A=ql(g.logs.survey)??0;fe.disarm(),te.message="",a("width",10),a("position",A)},L("consoleMU").max=g.maxMU,L("consoleMode").onchange=A=>{if(te.on||G!=="console"||B)return s();fe.disarm(),te.message="",X=["pair","survey"].includes(A.target.value)?A.target.value:"",X?s():g.setMeter(A.target.value==="charge")};for(let[A,k]of[["consoleDepth","depth"],["consoleMU","mu"],["consoleDrift","refDrift"]])L(A).onchange=K=>{let ae=K.target;if(G!=="console"||te.on||(fe.disarm(),!ae.validity.valid||!Number.isFinite(ae.valueAsNumber)))return s();te.message="",a(k,ae.valueAsNumber)};L("waterPreset").onclick=()=>{G!=="pendant"||B||(c("Set up water scan?",'<p>Replace the couch setup with the tank and chamber, set gantry to 0\xB0, align the surface and set the chamber to 5 cm. Keep field settings and saved readings.</p><div class="row"><button id="placeTank">Set up tank</button><button id="cancelTank">Cancel</button></div>'),L("cancelTank").onclick=()=>L("dialog").close(),L("placeTank").onclick=()=>{L("dialog").close(),te.message=X="",g.setup()})};function st(){j="",ie.hidden=!0;for(let A of I)qr(A).hidden=!0}function Ie(A,k=!0){if(Ge(),W.clear(),G=A,t.hold(A,k),De.show(V()),x.hidden=A!=="pendant",b.hidden=A!=="console",document.body.classList.toggle("operating",!!A),st(),A){let K=V()?De.panel:A==="pendant"?x:b;K.scrollTop=0,A==="console"&&(L("watch").scrollTop=L("desk").scrollTop=0),(A==="console"?L("leaveConsole"):K.querySelector("button")).focus({preventScroll:!0})}else y.focus({preventScroll:!0});s()}function Ke(A){T!==A&&(A&&r(),G&&Ie("",!1),T=A,st(),L("departmentHud").hidden=!A,document.body.classList.toggle("department",A),L("labMode").setAttribute("aria-pressed",!A),L("departmentMode").setAttribute("aria-pressed",A),y.setAttribute("aria-label",A?"Department. Walk or select a station on the map. Press "+t.interact.toUpperCase()+" to interact.":Ce),t.department(A),s())}function We(){t.inDoorway||S.click()}function Mt(A){if(!(!T||G||!A||B&&A!=="door")){if(A==="staff")return ie.click();if(A!==j&&!qr(A).classList.contains("near"))return t.approach(A);if(A==="door")return We();if(Z[A])return Z[A]();if(A==="shelf")return Ie("rack");if(ge()&&A==="pendant")return Ie("bench");A==="console"&&!U()&&(v.value=ke(n())?"water":"bb"),Ie(A)}}L("labMode").onclick=()=>Ke(!1),L("departmentMode").onclick=()=>Ke(!0),L("approach").onclick=()=>{j==="door"&&Ns(P,t.pose.x,S.checked)==="door"?We():t.approach(P)},L("leaveKit").onclick=L("putDown").onclick=L("leaveConsole").onclick=()=>Ie(""),L("consoleDoor").onclick=We,L("tripLog").onclick=()=>m(),v.onchange=()=>{G?Ie(""):s(),y.focus({preventScroll:!0})},L("map").onclick=()=>{c("Department map",I0(He(),n(),S.checked,t.interact));for(let A of document.querySelectorAll("[data-stop]"))A.onclick=()=>{L("dialog").close(),t.approach(A.dataset.stop)}};for(let A of I)qr(A).onclick=()=>Mt(A);L("bbTransfer").onclick=()=>{if(!(G!=="pendant"||B)){if(v.value="bb",dt()==="couch")u("collect");else if(dt()==="carried"){let A=J.job&&!J.job.after?J.job:null;c(A?"Load the reported setup?":"Place BB at isocenter?",(A?"<p>Replace the couch setup and laser offsets with the reported 5 mm mismatch. Start a fresh comparison and keep your QA log.</p>":"<p>Replace the current couch setup and center the BB. Keep the laser offsets and all saved readings.</p>")+'<div class="row"><button id="placeBB">Place BB</button><button id="cancelBB">Cancel</button></div>'),L("cancelBB").onclick=()=>L("dialog").close(),L("placeBB").onclick=()=>{L("dialog").close(),D=ee=null,u("place",A)}}}},L("consoleRecord").onclick=()=>{if(G!=="console"||B)return;let A=f();A&&(J.job?.observe(n()),D=A,ee=n().objects.bb,s())},document.addEventListener("keydown",A=>{!T||A.repeat||A.ctrlKey||A.metaKey||A.altKey||L("dialog").open||(A.key==="Escape"&&G&&(A.preventDefault(),Ie("")),A.key.toLowerCase()===t.interact&&!A.target.matches?.("input,select,textarea")&&(G?Ie(""):Mt(j)))});for(let A of O)A.onclick=()=>{a("z",nt(n().z+Number(A.dataset.jog),q,R))};for(let A of z)A.onclick=()=>{let k=A.dataset.guide;a(k,!n()[k])};F.onchange=()=>{Number.isFinite(F.valueAsNumber)&&a("z",nt(F.valueAsNumber,q,R)),F.value=Pt(n().z)};function qt(A){let k=ke(A),K=te.on;if(L("consoleMode").value=X||(g.meter?"charge":"signal"),L("consoleMUrow").hidden=!!X||!g.meter,L("driftRow").hidden=X!=="pair",L("consoleDrift").value=Pt(A.refDrift??0),L("consoleDrift").disabled=K||!A.objects.water?.detector,L("consoleSurvey").hidden=X!=="survey",L("nextProfile").hidden=X!=="survey",X==="survey"){ia(L("consoleSurvey"),A,K);let Be=ql(g.logs.survey);L("nextProfile").disabled=K||!k||!!A.rot,L("nextProfile").textContent=Be==null?"Return to 10 \xD7 10 \xB7 X = 0":"Set 10 \xD7 10 \xB7 Next X = "+Pt(Be)+" cm"}L("consoleMU").value=g.mu,L("consoleDepth").value=k?.depth==null?"":Pt(k.depth),L("consoleDepth").disabled=K||!k,L("consoleMode").disabled=L("consoleMU").disabled=K;let ae=$e();L("startBeam").disabled=!!ae,L("startBeam").hidden=K,L("stopBeam").hidden=!K,L("waterGuide").hidden=!ge()||!xe.active,L("waterGuide").hidden||(L("waterGuide").textContent=xe.next(A)[1]),L("conditions").textContent=cc(A)?"Simulated \xB7 "+cc(A):"",L("tankMonitor").textContent=k?"Water SSD "+(k.ssd==null?"\u2014":Pt(k.ssd)+" cm")+" \xB7 Gantry "+Pt(A.g)+"\xB0":"No water setup",L("exposureStatus").textContent=K?"Simulated beam on":ae||"Beam off \xB7 Door closed",L("exposureResult").textContent=te.message;let oe=g.count(X);L("consoleReview").disabled=!oe||K,L("consoleReview").textContent="Review "+oe}function gt(A){if(L("delivery").hidden=!U(),L("laserStation").hidden=U(),L("stationTitle").textContent=U()?"Delivery \xB7 Water phantom":"Room laser check",L("consoleDoor").textContent=S.checked?"Close door":"Open door",U())return qt(A);L("laserBrief").hidden=!J.job,J.job&&(L("jobReadings").innerHTML=lc(J.job),L("jobNext").textContent=J.job.next(A)[1]);let k=gi(A),K=k&&A.laser&&!B;L("consoleViews").innerHTML=k?ha(k,A.laser,"consoleGrid"):"",L("consoleDistance").textContent=K?Pt(k.distance)+" mm":"\u2014",L("consoleVector").textContent=k?A.laser?"Laser \u2212 BB (X, Y, Z) \xB7 "+k.residual.map(Pt).join(" / ")+" mm":"Room lasers are off. Turn them on at the pendant.":"Place the BB on the couch first.",L("consoleRecord").disabled=!K,L("consoleSaved").textContent=D?"Saved to QA log \xB7 "+Pt(D.metrics["Distance (mm)"])+" mm":"Esc to leave console"}function Fn(A,k,K){if(B=K,L("studies").disabled=!!B||!!G,te.on&&$e())return Ge();fe.sync(),document.body.classList.toggle("beamOn",te.on),L("beamStatus").textContent=te.on?"Simulated beam on":"Beam off",v.disabled=te.on;let ae=Number.isFinite(A)&&!B;for(let li of document.querySelectorAll("[data-act=saveODI]"))li.disabled=!ae;for(let li of document.querySelectorAll(".noteCount"))li.textContent=l.length;if(!T)return;let oe=n(),Be=dt();D&&(!h.includes(D)||oe.objects.bb&&oe.objects.bb!==ee)&&(D=ee=null),(Be!=="shelf"||!D)&&(se=!1);let Lt=Lf(l),At=oe.g%360===0&&k===Ue.slabs[0],Ot=v.value==="bb",Ne=U()&&ke(oe)?te.on?["Beam on","Simulated exposure in progress. Stop to interrupt.","console"]:["Delivery",G==="console"?$e()||"Start the simulated beam to log a reading.":"Leave the vault and use the delivery console in Control.","console"]:["Setup","Use the pendant to set up the water phantom and chamber.","pendant"],Tt=X&&(G==="console"||!Q(oe)),ts=ge()&&(xe.active?xe.next(oe):!Tt&&la(oe)),$t=Ot&&J.job;L("workBoard").textContent=xe.active&&ge()?"Notebook \xB7 Water QA":J.job?"Notebook \xB7 Morning QA":"Work board",L("shiftLog").hidden=L("workBoard").hidden=!!G||!!B;let[Qs,yr,ns]=$t&&$t.next(oe)||ts||(U()?Ne:Ot?vf(Be,D,se,oe.laser):[At?["1 of 2","2 of 2","Recorded"][Lt]:"Explore",At?P0(Lt,A):"Explore this setup or select solid water with the gantry overhead in Laboratory.","pendant"]);P=ns,L("taskStage").textContent=B?"Inspection":Qs,L("taskHint").textContent=B||yr,L("bbStatus").textContent=ge()?Object.keys(oe.carried).length+" on cart":Bf[Be],L("waterLog").hidden=!U()||!!B;let eo=g.count(X);if(L("waterLog").disabled=!eo||te.on,L("waterLog").textContent="Review "+eo,L("waterPreset").hidden=v.value!=="water",L("tripLog").hidden=!Ot||!!B,L("tripLog").textContent="QA log "+h.length,L("vaultTask").querySelector("[data-act=odiBook]").hidden=Ot||U(),L("approach").hidden=!!B,V()&&(L("kitUndo").disabled=!W.past.length,L("kitRedo").disabled=!W.future.length),G==="rack"&&!ge())return De.sync(oe,G,B||"Select a case or use the list. Take the BB for the laser check or other equipment for manual setup.");if(V())return De.sync(oe,G,B||(ns==="pendant"&&G==="rack"?"Kit ready. Leave the rack and go to the couch.":ns==="console"?"Ready. Leave the vault and use the control console.":yr));if(G==="console")return gt(oe);if(G!=="pendant")return;L("recenterBB").hidden=!($t&&$t.before&&oe.objects.bb?.morningCheck),L("bbTransfer").hidden=Be==="shelf"||U(),L("bbTransfer").textContent=Be==="carried"?"Place BB on couch":"Collect BB from couch",L("pendantODI").textContent=ae?Pt(A)+" cm":"\u2014",L("hitSurface").textContent=(k||"No surface on axis")+" \xB7 SAD "+Pt(je)+" cm",document.activeElement!==F&&(F.value=Pt(oe.z));for(let li of O)li.disabled=+li.dataset.jog<0?oe.z<=q:oe.z>=R;for(let li of z)li.setAttribute("aria-checked",oe[li.dataset.guide]);let xu=l.at(-1);L("recordStatus").textContent=xu?"Last saved \xB7 "+Pt(xu.distance)+" cm":"Esc to put down"}function Kn(A){if(!T)return;let k=t.pose,K=He(),ae=n(),oe=(Ne,Tt)=>{Ne.textContent!==Tt&&(Ne.textContent=Tt)};if(oe(L("vaultTask").querySelector(".zone"),ca[K]),oe(w,t.inDoorway?"Clear doorway":S.checked?"Door open":"Door closed"),V())return De.draw(A);if(G)return;j="";let Be=y.clientWidth,Lt=y.clientHeight,At=1/0;for(let Ne of I){let Tt=qr(Ne);if(C[K]!==Ne||B&&Ne!=="door"||Ne==="door"&&t.inDoorway){Tt.hidden=!0;continue}let ts=Ne==="pendant"?Pf(k,ae):null,$t=ts?.point??Ye[Ne].clone(),Qs=Math.hypot($t.x-k.x,$t.z-k.z),yr=ts?ts.near:Qs<=(Ft[Ne]?245:Ne==="console"?185:135);if($t.project(A),Tt.hidden=Math.abs($t.x)>=1||Math.abs($t.y)>=1||Math.abs($t.z)>=1,Tt.hidden)continue;yr&&(j=Ne,At=Math.hypot($t.x,$t.y)),Tt.style.left=nt((1+$t.x)*Be/2,98,Be-98)+"px",Tt.style.top=nt((1-$t.y)*Lt/2,60,Lt-12)+"px",Tt.classList.toggle("near",yr);let ns=Ft[Ne]?.action??{pendant:ge()?"Set up equipment":"Use pendant",door:S.checked?"Close door":"Open door",shelf:"Open rack",console:"Use console"}[Ne],eo=Ft[Ne]?.name??{pendant:"Couch pendant",door:"Vault door",shelf:"Equipment rack",console:"Console"}[Ne];oe(Tt.lastElementChild,yr?ns:eo+" \xB7 "+Pt(Qs/100)+" m")}let Ot=!B&&cf(K,he);if(ie.hidden=!0,Ot&&Math.hypot(Ot.point.x-k.x,Ot.point.z-k.z)<335){let Ne=Ot.point.project(A);if(Math.abs(Ne.x)<1&&Math.abs(Ne.y)<1&&Math.abs(Ne.z)<1){let Tt=Math.hypot(Ne.x,Ne.y)<At;Tt&&(j="staff"),ie.hidden=!1,ie.classList.toggle("near",Tt),ie.style.left=nt((1+Ne.x)*Be/2,68,Be-68)+"px",ie.style.top=nt((1-Ne.y)*Lt/2+36,58,Lt-40)+"px",oe(ie.lastElementChild,"Talk to "+Ot.name)}}L("departmentHud").classList.toggle("talkingRange",j==="staff");let bn=Ns(P,k.x,S.checked);oe(L("approach"),bn==="door"&&j==="door"?"Open door":"Go to "+(ge()&&bn==="pendant"?"couch":Ff[bn]))}function Yt(){Ke(!1),fe.reset(),he.reset(),i.reset(),J.reset(),xe=new ks,Object.assign(ce,zs()),Object.assign(ue,rc()),ee=D=null,se=!1,X="",v.value="odi",te.message=""}function nn(A){return!T||G||!he.trip||document.hidden||L("dialog").open?!1:he.advance(He(),t.pose,A)}return{draw:Kn,sync:Fn,reset:Yt,advanceStaff:nn,interrupt:Ge,cameraStatus:fe.cameraStatus,get cameras(){return fe.cameras},get monitor(){return{...fe.monitor,simulation:ce,routes:he,lastCharge:g.logs.exposures.at(-1)?.charge}},get beamOn(){return te.on},get active(){return T}}}function kf(i,e,t,n){return`<section><details id="detectorPanel" ${i.objects.water.detector?"open":""}>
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
  </details></section>`}function Of(i,e,t){let n=document.getElementById("detectorPanel"),r=m=>document.getElementById(m),s=i.objects.water.detector,{error:o,projection:a,depth:l,raw:c,reference:u,corrected:d}=Gr(i),p=(m,g,x)=>{let y=n.querySelector('[data-act="'+m+'"]');y.disabled=g,x&&(y.textContent=x)};p("attachRef",e,s?"Remove":"Mount detector"),p("plugRef",e||!s,s?.connected?"Disconnect":"Connect cable"),p("homeRef",e),p("savePair",e||!!o),p("reviewPairs",!t,"Pairs ("+t+")"),r("refControls").hidden=!s,r("refState").textContent=s?s.connected?a?.open?"In field":"Outside field":"Unplugged":"Optional";let f=o||"Move the chamber in depth. The violet detector stays fixed above the water.";if(r("refHint").textContent!==f&&(r("refHint").textContent=f),!s)return;r("refProjection").textContent=a?a.u.toFixed(2)+" / "+a.v.toFixed(2)+" cm":"\u2014";let h=m=>m==null?"\u2014":m.toFixed(2)+" a.u.";r("refDepth").textContent=l==null?"Moving chamber":"Moving at "+l.toFixed(1)+" cm",r("refMoving").textContent=h(c),r("refFixed").textContent=h(u),r("refCorrected").textContent=h(d)}function zf(i,e,t){return`<p>Each pair is a snapshot in arbitrary units. Corrected signal = moving signal \xD7 100 \xF7 fixed reference. The CSV includes detector positions in the tank and beam\u2019s-eye view.</p>
    ${t(e("exportPairs","Download CSV"),e("clearPairs","Clear pairs"))}
    <table id="samples" class="paired">
      <thead><tr><th>Depth (cm)</th><th>Change</th><th>Moving</th><th>Fixed</th><th>Corrected</th></tr></thead>
      <tbody>${i.map(n=>`<tr><td>${n.depth.toFixed(1)}</td><td>${n.drift.toFixed(1)}%</td>
        <td>${n.raw.toFixed(2)}</td><td>${n.reference.toFixed(2)}</td><td>${n.corrected.toFixed(2)}</td></tr>`).join("")}</tbody>
    </table>`}function L0(i,e,t){return[i.g,i.c,i.rot,i.x,i.y,i.z,e*60,t*60]}function D0(i,e,t){if(!i)return null;let n=e.map((o,a)=>Math.abs(o-i[a])),r=Math.max(...n);if(r<1e-6)return null;let s=n.indexOf(r);return{name:s<2?"Head drive":s<6?"Couch drive":"Imager drive",speed:Math.min(1,r/Math.max(1,t)*7)}}function F0(i,e){if((i.z+140)*(e.z+140)>=0)return!1;let t=(-140-i.z)/(e.z-i.z);return Math.abs(i.x+(e.x-i.x)*t)<85&&i.y+(e.y-i.y)*t<90}function Vf(i,e){let{x:t,y:n,z:r}=e;if(!i.positionX)return i.setPosition(t/100,n/100,r/100);i.positionX.value=t/100,i.positionY.value=n/100,i.positionZ.value=r/100}function U0(i,e,t){if(!i.forwardX||!i.upX)return i.setOrientation(e.x,e.y,e.z,t.x,t.y,t.z);for(let n of["X","Y","Z"]){let r=n.toLowerCase();i["forward"+n].value=e[r],i["up"+n].value=t[r]}}var Hf={vault:{delay:.045,mix:.16,air:420},maze:{delay:.028,mix:.21,air:290},hall:{delay:.035,mix:.12,air:360},storage:{delay:.017,mix:.07,air:240},simulation:{delay:.034,mix:.12,air:460},planning:{delay:.017,mix:.06,air:340},dosimetry:{delay:.024,mix:.08,air:380},office:{delay:.018,mix:.05,air:320},control:{delay:.021,mix:.06,air:540}};function B0(i,e,t){return!t&&e.x!==yt&&i.x<yt!=e.x<yt}function Gf(){let i=P=>document.getElementById(P),e=i("sound"),t=i("soundStatus"),n,r,s,o,a,l,c=!1,u=!1,d="vault",p=i("airLevel"),f,h,m,g,x;function y(){let P=Hf[d],D=n.currentTime;f.delayTime.setTargetAtTime(P.delay,D,.025),h.gain.setTargetAtTime(P.mix,D,.04),g?.frequency.setTargetAtTime(P.air,D,.1)}function b(){clearTimeout(l),+p.value||(l=setTimeout(()=>n.suspend().catch(()=>{}),1500))}function v(){if(!e.checked||!n||document.hidden)return;let P=+p.value/100;if(P&&!m){let D=n.createBuffer(1,32e3,16e3),ee=D.getChannelData(0);for(let se=0;se<ee.length;se++)ee[se]=Math.random()*2-1;m=n.createBufferSource(),m.buffer=D,m.loop=!0,g=n.createBiquadFilter(),g.frequency.value=Hf[d].air,x=n.createGain(),x.gain.value=0,m.connect(g),g.connect(x),x.connect(r),m.start()}x?.gain.setTargetAtTime(P*.14,n.currentTime,.06),P&&n.resume().catch(R),b()}p.oninput=v;let S=new Map,w=new _,I=new _,C=new _,F=i("audioCue");function O(P){t.textContent=c?P:P+" \xB7 basic audio",F.textContent=P,F.hidden=!1,clearTimeout(a),a=setTimeout(()=>{F.hidden=!0},800)}function z(P,D,ee,se){let Ce=n.createOscillator(),He=n.createBiquadFilter(),dt=n.createGain(),ge;c&&P!=="Speaker test"&&(ge=n.createPanner(),ge.panningModel="equalpower",ge.refDistance=3,ge.rolloffFactor=.4,ge.connect(r)),dt.gain.value=0,He.frequency.value=850,Ce.type=D,Ce.frequency.value=ee,Ce.connect(He),He.connect(dt),dt.connect(ge??r),Ce.start(),S.set(P,{osc:Ce,filter:He,gain:dt,pan:ge,frequency:ee,group:se})}function q(){if(clearTimeout(l),clearTimeout(a),s=null,n){for(let{gain:P}of S.values())P.gain.cancelScheduledValues(0),P.gain.value=0;x&&(x.gain.cancelScheduledValues(0),x.gain.value=0),n.suspend().catch(()=>{})}F.hidden=!0,t.textContent=e.checked?"Suspended":"Muted"}function R(P){e.checked=!1,q(),console.warn("MPVL sound initialization failed",P),n?.close().catch(()=>{}),n=m=g=x=null,S.clear(),t.textContent=P.name==="NotAllowedError"?"Playback blocked. Allow audio in your browser and try again.":"Audio unavailable \xB7 "+P.message}function T(P,D,ee=0){if(!e.checked||!n||document.hidden)return;clearTimeout(l);let se=n;se.state!=="running"?(t.textContent="Starting audio\u2026",se.resume().then(()=>{n===se&&se.state==="running"&&B(P,D,ee)}).catch(R)):B(P,D,ee)}function B(P,D,ee){if(!e.checked||document.hidden)return;let{osc:se,filter:Ce,gain:He,pan:dt,frequency:ge,group:U}=S.get(P),V=P==="Speaker test",xe=V||P==="Check",J=+i(U).value/100,ce=n.currentTime,ue=!V&&(F0(w,D)||u&&B0(w,D,i("door").checked)),Z=ue?180:U==="instrumentLevel"?2500:650;if(Ce.frequency.setTargetAtTime(Z,ce,.02),dt&&Vf(dt,D),se.frequency.setTargetAtTime(ge*(1+.6*ee),ce,.03),He.gain.cancelScheduledValues(ce),He.gain.setTargetAtTime(J*(ue?.12:xe?.6:.34),ce,.009),He.gain.setTargetAtTime(0,ce+(xe?.75:.1),.035),(P==="Intercom"||P==="Emergency stop")&&(se.frequency.setTargetAtTime(P==="Intercom"?740:290,ce+.18,.01),He.gain.setTargetAtTime(J*.27,ce+.22,.009),He.gain.setTargetAtTime(0,ce+.38,.035)),b(),!J)return O("Raise the "+(U==="instrumentLevel"?"Instruments":"Equipment")+" slider");if(V)return O("Speaker test \xB7 direct output");O(P+" \xB7 "+(w.distanceTo(D)/100).toFixed(1)+" m"+(ue?" \xB7 muffled":""))}e.onchange=()=>{if(!e.checked)return q();try{if(!n){let P=window.AudioContext||window.webkitAudioContext;if(!P)throw new Error("Web Audio is disabled or unsupported.");n=new P;let D=n.listener;c=!!(n.createPanner&&D&&(D.positionX||D.setPosition)&&(D.forwardX&&D.upX||D.setOrientation)),r=n.createGain(),r.gain.value=.45,r.connect(n.destination),f=n.createDelay(.1),h=n.createGain(),h.gain.value=0,r.connect(f),f.connect(h),h.connect(n.destination),z("Head drive","triangle",87,"motorLevel"),z("Couch drive","triangle",66,"motorLevel"),z("Imager drive","triangle",112,"motorLevel"),z("Door","triangle",55,"motorLevel"),z("Connector","triangle",345,"instrumentLevel"),z("Pump","triangle",96,"motorLevel"),z("Placement","sine",175,"motorLevel"),z("Simulated beam on","triangle",535,"instrumentLevel"),z("Intercom","sine",610,"instrumentLevel"),z("Emergency stop","triangle",380,"instrumentLevel"),z("Reading","sine",720,"instrumentLevel"),z("Speaker test","sine",490,"instrumentLevel"),z("Check","sine",490,"instrumentLevel")}y(),v(),j(),T("Speaker test",new _)}catch(P){R(P)}},i("speakerTest").onclick=()=>{e.checked?T("Speaker test",new _):t.textContent="Enable sound to test"},i("testSound").onclick=()=>{e.checked?T("Check",new _):t.textContent="Enable sound to test"},document.addEventListener("visibilitychange",()=>{document.hidden?q():e.checked&&(t.textContent="Ready",v())});function j(){c&&(Vf(n.listener,w),U0(n.listener,I,C))}function G(P,D,ee,se,Ce,He){w.copy(P.position),P.getWorldDirection(I),C.set(0,1,0).applyQuaternion(P.quaternion),u=He;let dt=u?Xr(w.x,w.z):"vault";if(dt!==d&&(d=dt,n&&y()),!e.checked||!n||document.hidden)return;j();let ge=L0(D,ee,se),U=D0(s,ge,Ce-o);if(s=ge,o=Ce,!U)return;let V=U.name==="Head drive"?ar(D):U.name==="Couch drive"?new _(0,-10,100).applyMatrix4(Vn(D)):new _(0,0,-65);T(U.name,V,U.speed)}return{frame:G,forget(){s=null},odi:P=>T("Reading",Hs(P)),reading:P=>T("Reading",ut(P,"chamber")),door:()=>T("Door",Ye.door),equipment(P,D){if(D==="take"||D==="return")return T("Placement",Ye.shelf);let ee=P.objects.water?ut(P,"water"):new _;if(["connect","disconnect","plug","unplug"].includes(D))return T("Connector",ee,D==="connect"||D==="plug"?1:0);if(D==="fill"||D==="drain")return T("Pump",ee,D==="fill"?1:0);T(D==="read"?"Reading":"Placement",ee)},transfer:P=>T("Placement",["take","return"].includes(P)?Ye.shelf:new _),intercom:()=>T("Intercom",Ye.console),emergency:P=>T("Emergency stop",P==="console"?Ye.console:new _(-68,-28,130)),beamStart:()=>T("Simulated beam on",Ye.console),consoleReading:()=>T("Reading",Ye.console),placement:P=>T("Placement",ut(P,P.active))}}function N0(i,e,t,n){let r=new Ms;r.setFromCamera(e,i);let{ray:s}=r;if(Math.abs(s.direction.y)<.035)return null;let o=new kn(new _(0,1,0),-ut(t,n).y),a=s.intersectPlane(o,new _);if(!a)return null;let l=a.applyMatrix4(Vn(t).invert());return{x:l.x,y:-l.z}}function uc(i,e,t,n=.1){i.x=nt(Math.round(e/n)*n,-25,25),i.y=nt(Math.round(t/n)*n,-100,50),i.x=Number(i.x.toFixed(1)),i.y=Number(i.y.toFixed(1))}function Wf(i,e){let t=document.getElementById("grip"),n=document.getElementById("scene"),r,s,o=null,a=[],l=[];function c(){o=s=null,a.length=l.length=0,t.hidden=!0}function u(){for(let[y,b]of[["undo",a],["redo",l]]){let v=document.querySelector('[data-place="'+y+'"]');v&&(v.disabled=!b.length)}}function d(y){["x","y","r"].every(b=>o[b]===y[b])||(a.push(y),a.length>50&&a.shift(),l.length=0)}let p=()=>({x:o.x,y:o.y,r:o.r});function f(y){let b=i();if(y==="toggle")o?c():o=b.objects[b.active];else if(o){let v=p();if(y==="undo"||y==="redo"){let[S,w]=y==="undo"?[a,l]:[l,a];S.length&&(w.push(v),Object.assign(o,S.pop()))}else y==="snap"&&uc(o,0,0),y==="turn"&&(o.r=(o.r+270)%360-180),d(v)}e()}function h(y){if(r=y,!o)return;let b=i(),v=ut(b,b.active).project(y);t.hidden=Math.abs(v.z)>1||Math.abs(v.x)>.98||Math.abs(v.y)>.98,t.style.left=(v.x+1)*50+"%",t.style.top=(1-v.y)*50+"%",t.textContent=Ue[b.active][0]+" \xB7 "+o.x.toFixed(1)+" / "+o.y.toFixed(1)}function m(y){let b=n.getBoundingClientRect();return N0(r,{x:2*(y.clientX-b.left)/b.width-1,y:1-2*(y.clientY-b.top)/b.height},i(),i().active)}t.onpointerdown=y=>{if(!o||s)return;let b=m(y);if(!b){t.textContent="Tilt view or use arrows";return}t.setPointerCapture(y.pointerId),s={start:b,before:p(),id:y.pointerId}},t.onpointermove=y=>{if(!s||s.id!==y.pointerId)return;let b=m(y);b&&(uc(o,s.before.x+b.x-s.start.x,s.before.y+b.y-s.start.y,y.shiftKey?1:.1),e(!0))},t.onlostpointercapture=()=>{s&&(d(s.before),s=null,e())},t.onkeydown=y=>{if(!o||!y.key.startsWith("Arrow"))return;y.preventDefault(),y.stopPropagation();let b=p(),v=y.shiftKey?1:.1;uc(o,o.x+v*((y.key==="ArrowRight")-(y.key==="ArrowLeft")),o.y+v*((y.key==="ArrowUp")-(y.key==="ArrowDown"))),d(b),e()};function g(){return`<div id="positionTool">
      <button class="action" data-place="toggle">Position in vault</button>
      <div id="moves" hidden>
        <p>Drag the mint handle on the horizontal plane or focus it and use arrow keys. Shift steps by 1 cm. Readout is local X / Y in cm.</p>
        <div class="row"><button data-place="snap">Center</button><button data-place="turn">Turn 90\xB0</button></div>
        <div class="row"><button data-place="undo">Undo</button><button data-place="redo">Redo</button></div>
      </div>
    </div>`}function x(y){let b=document.querySelector('[data-place="toggle"]');b&&(y&&c(),b.disabled=y,b.textContent=o?"Finish positioning":"Position in vault",document.getElementById("moves").hidden=!o,u())}return{panel:g,draw:h,reset:c,sync:x,act:f}}function Xf(i){let e=i.toLowerCase();if(!/^[a-z0-9]{6}$/.test(e)||new Set(e).size!==6)return null;let[t,n,r,s,o,a]=e;return{move:[t,n,r,s],crouch:o,interact:a,label:(r+t+s+n).toUpperCase()}}function qf(i){let e=o=>document.getElementById(o),t=e("layout"),n=[...e("customKeys").querySelectorAll("input")],r=Xf("adwsce");function s(){i();let o=t.value==="custom";e("customKeys").hidden=!o;let a=Xf(o?n.map(c=>c.value).join(""):t.value+"ce");if(e("keyStatus").textContent=a?"Changes apply for this session.":"Use six different letters or digits. Your last valid keys are still active.",!a)return;r=a,e("walkKeys").textContent=r.label;let l=r.interact.toUpperCase();for(let c of document.querySelectorAll(".stationTarget kbd, #actionKey"))c.textContent=l;e("stance").title="Toggle crouch ("+r.crouch.toUpperCase()+")",document.body.classList.contains("department")&&e("scene").setAttribute("aria-label","Department. Walk or select a station on the map. Press "+l+" to interact.")}t.onchange=s;for(let o of n)o.onfocus=()=>o.select(),o.oninput=s;return s(),()=>r}function Yf(i,e,t,n,r,s,o){return{x:i,y:e,z:t,fov:o,department:!0,yaw:Math.atan2(n-i,t-s),pitch:Math.atan2(r-e,Math.hypot(n-i,s-t))}}var ma=[Yf(-334,147,372,50,-22,52,54),Yf(294,106,180,0,-12,25,40)],Gs=[191,124],ga=class{key="";lastMotion=-1/0;frames=0;constructor(e){this.draw=e}update(e,t,n,r,s,o,a,l){if(!e){this.key="";return}let c=n!==+t.mv||r!==+t.kv,u=JSON.stringify([t,o,a,s.beamOn,s.staffInside,s.vaultStop,!!e[1]]),d=this.key!==u;if(!(!d&&this.m===n&&this.k===r)&&!(!d&&c&&l-this.lastMotion<125)){for(let p=0;p<ma.length;p++)e[p]&&(this.draw(e[p],ma[p],t,n,r,s,o,a),this.frames++);this.lastMotion=l,this.key=u,this.m=n,this.k=r}}};function xa(i,e,t,n,r=!1,s){if(i>366&&n!==void 0)return xf(i,e,n,s);if(r&&Math.hypot(i-Gs[0],e-Gs[1])<45)return"Vault staff";if(i>366||i<-426||e<-345||e>540)return"Wall";if(i<-170&&e<-295||i>170&&e>490)return"Storage";if(Math.abs(i)<138&&e>-240&&e<-50)return"Gantry";if(Math.abs(i)<(t.kv||t.mv?185:145)&&e>=-50&&e<72)return"Treatment head and arms";let o=Math.cos(t.rot*re),a=Math.sin(t.rot*re),l=i*o-e*a,c=i*a+e*o;if(Math.hypot(l-dr[0],c-dr[2])<24)return"Couch pendant";if(Math.abs(l)<60&&Math.abs(c-115)<60)return"Couch base";if(Math.abs(l-t.x)<48&&Math.abs(c+t.y-52)<136)return"Couch";for(let u in t.objects){let d=t.objects[u],[,p,,f]=Ue[u],h=l-t.x-d.x,m=c+t.y+d.y,g=d.r*re,x=Math.cos(g),y=Math.sin(g),b=h*x-m*y-(u==="chamber"?6.5:0),v=h*y+m*x;if(Math.hypot(Math.max(0,Math.abs(b)-p/2),Math.max(0,Math.abs(v)-f/2))<22)return"Equipment"}return""}function k0(i,e,t,n,r,s=!1,o){let a=t*Math.cos(i.yaw)+n*Math.sin(i.yaw),l=t*Math.sin(i.yaw)-n*Math.cos(i.yaw),c=Math.max(1,Math.ceil(Math.hypot(a,l)/5)),u="";for(let d=0;d<c;d++){let p=xa(i.x+a/c,i.z,e,r,s,o);p||(i.x+=a/c);let f=xa(i.x,i.z+l/c,e,r,s,o);f||(i.z+=l/c),u=p||f}return u}function O0(i,e,t=!1){let n=Hs(i);for(let r of[22,45,0,65,-25,-50,80,-75]){let s=(r+i.rot)*re,o=n.x-90*Math.cos(s),a=n.z+90*Math.sin(s);if(!xa(o,a,i,void 0,t))return{x:o,z:a,yaw:Math.atan2(n.x-o,a-n.z),pitch:Math.atan2(n.y-e,90)}}return null}var $f=()=>({x:-205,z:240,yaw:.707,pitch:-.12}),jf=()=>({x:-279,z:315,yaw:.79,pitch:-.19,department:!0});function Zf(i,e,t,n={}){let r=P=>document.getElementById(P),s=new Set,o={...tc("console",35.5),y:35.5,yaw:-1.51,pitch:0,fov:66,department:!0},a=()=>p?r("door").checked:void 0,l=()=>p&&n.staffInside,c=$f(),u=jf(),d=!1,p=!1,f=!1,h=!1,m=0,g=()=>{s.clear(),m=0},x=(P,D)=>{c.yaw+=P,c.pitch=nt(c.pitch-D,-1.42,1.42),t(!0)};function y(){c.height=+r("eyeHeight").value,c.y=we+(c.crouch?98:c.height),c.fov=+r("walkFov").value,r("stance").textContent=c.crouch?"Stand":"Crouch",r("walkInfo").textContent=Math.round(c.y-we)+" cm \xB7 "+c.fov+"\xB0",t()}let b=!1,v=!1;function S(){if(!(!d||h||r("dialog").open||document.hidden||!document.hasFocus()))try{i.requestPointerLock()?.catch(w)}catch{w()}}function w(){r("lock").textContent="Lock mouse",r("walkInfo").textContent=v?"Move to resume mouse lock":"Mouse unlocked \xB7 drag to look"}function I(P,D=!0){P&&C(),h=P,!P&&D&&F()}function C(){b||=document.pointerLockElement===i||v,v=!1,O()}function F(){!b||h||r("dialog").open||(b=!1,v=!0,navigator.userActivation?.isActive===!1?w():S())}function O(){g(),document.pointerLockElement===i&&document.exitPointerLock()}function z(P){if(P===p)return;P&&(f=d),b=v=!1,O(),h=!1,p=P;let D=c;c=u,u=D,r("eyeHeight").value=c.height??D.height??r("eyeHeight").value,r("walkFov").value=c.fov??D.fov??r("walkFov").value,q(P||f)}function q(P){d=P,g(),P||(b=v=!1,O()),r("walkBar").hidden=!P,r("walk").textContent=P?"Exit walk":"Walk",r("walk").setAttribute("aria-pressed",P),r("view").closest("label").hidden=P,r("fit").hidden=P,r("viewport").classList.toggle("walking",P),P&&i.focus({preventScroll:!0}),y()}y(),r("layout").onchange=g,r("walk").onclick=()=>{p||q(!d)},r("stance").onclick=()=>{c.crouch=!c.crouch,y()},r("eyeHeight").oninput=r("walkFov").oninput=y,r("lock").onclick=S,document.addEventListener("pointerlockerror",w),document.addEventListener("pointerlockchange",()=>{let P=document.pointerLockElement===i;if(r("lock").textContent=P?"Esc to unlock":"Lock mouse",!P)return g();if(!d||h||r("dialog").open||document.hidden||!document.hasFocus())return O();v=!1,r("walkInfo").textContent=Math.round(c.y-we)+" cm \xB7 "+c.fov+"\xB0"}),document.addEventListener("mousemove",P=>{d&&!h&&document.pointerLockElement===i&&x(P.movementX*.003,P.movementY*.003)});let R=qf(g),T=()=>[...R().move,"arrowleft","arrowright","arrowup","arrowdown"];document.addEventListener("keydown",P=>{if(!d||h||P.ctrlKey||P.metaKey||P.altKey||document.querySelector("dialog[open]"))return;if(P.key==="Escape"&&(v=!1),!p&&P.key==="Escape"&&!document.pointerLockElement)return q(!1);if(P.target.matches?.("input,select,textarea"))return;let D=P.key.toLowerCase();D===R().crouch&&!P.repeat&&r("stance").click(),T().includes(D)&&(P.preventDefault(),v&&!P.repeat&&(v=!1,S()),s.add(D),t(!0))}),document.addEventListener("keyup",P=>s.delete(P.key.toLowerCase()));function B(){b=v=!1,g()}window.addEventListener("blur",B),window.addEventListener("pagehide",B),document.addEventListener("visibilitychange",B),document.addEventListener("focusin",P=>{P.target.matches?.("input,select")&&g()});function j(P,D){let ee=k0(c,e(),P,D,a(),l(),n.routes);r("walkInfo").textContent=ee||Math.round(c.y-we)+" cm \xB7 "+c.fov+"\xB0"}for(let P of document.querySelectorAll("[data-step]"))P.onclick=()=>{let[D,ee]=P.dataset.step.split(",").map(Number);j(D*15,ee*15),t()};function G(P){if(!d)return!1;if(xa(c.x,c.z,e(),a(),l(),n.routes)&&(c.x=-205,c.z=240,r("walkInfo").textContent="Repositioned"),h||!s.size||document.hidden||document.querySelector("dialog[open]"))return g(),!1;let D=m?Math.min(.1,(P-m)/1e3):1/60;m=P;let[ee,se,Ce,He,dt,ge,U,V]=T().map(J=>Number(s.has(J))),xe=D*+r("walkSpeed").value/Math.max(1,Math.hypot(se-ee,Ce-He));return j((se-ee)*xe,(Ce-He)*xe),c.yaw+=(ge-dt)*D*1.6,c.pitch=nt(c.pitch+(U-V)*D*1.2,-1.42,1.42),!0}return{get interact(){return R().interact},get pose(){return d?c:null},get view(){if(p&&r("simulationView")&&i.clientWidth>760){let P=i.clientWidth/i.clientHeight;return{x:1275,y:16,z:Ft.simulation.z,yaw:Math.PI/2+.34,pitch:-.14,fov:Math.min(61,76/P),department:!0}}return h==="rack"||h==="bench"?Ef(h,e(),i.clientWidth,i.clientHeight):h==="console"?o:d?c:null},advance:G,stop:g,suspend:C,resume:F,department:z,get inDoorway(){let P=p?c:u;return ec(P.x,P.z)},get held(){return!!h},hold:I,approach(P="pendant"){P=Ns(P,c.x,a());let D=P==="pendant"?O0(e(),c.y,l()):tc(P,c.y,c.x);D&&(g(),Object.assign(c,D),i.focus({preventScroll:!0}),t())},exit(){d&&q(!1)},drag(P,D){!h&&!document.pointerLockElement&&x(P*.004,D*.004)},reset(){z(!1),c=$f(),u=jf(),q(!1)}}}function z0(i){if(!i.length)return"Move camera to sample";let e=[...i].sort((r,s)=>r-s),t=i.reduce((r,s)=>r+s,0)/i.length,n=r=>e[Math.ceil(r*e.length)-1].toFixed(1);return(1e3/t).toFixed(1)+" FPS \xB7 "+t.toFixed(1)+` ms avg
P95 / P99  `+n(.95)+" / "+n(.99)+" ms"}function Jf(i,e,t){let n=p=>document.getElementById(p),r=n("studio"),s=n("stats"),o,a,l=0,c=0,u=[];function d(){u.length=l=c=0,o=void 0,clearTimeout(a),e.enabled=n("diagnostics").checked&&!r.hidden,s.hidden=!e.enabled,t()}return n("tools").onclick=()=>{r.hidden=!r.hidden,n("tools").setAttribute("aria-expanded",!r.hidden),d()},n("profile").onchange=p=>{e.profile=p.target.value,d()},n("diagnostics").onchange=d,n("rendererMode").addEventListener("change",d),(p,f)=>{if(!e.enabled)return;l++,p>o&&p-o<500&&u.push(p-o),u.length>120&&u.shift(),o=p;function h(m){let g=e.textures;s.textContent=[i.dataset.renderer+" \xB7 "+e.profile+" \xB7 "+i.width+"\xD7"+i.height,m+" \xB7 "+l+" frames",z0(u),"CPU draw  "+f.toFixed(1)+" ms","GPU       "+(e.gpu==null?"\u2014":e.gpu.toFixed(1)+" ms"),e.calls+(g?" calls":" batches")+" \xB7 "+e.triangles+" triangles",e.visible+" meshes \xB7 "+e.geometries+" geometries",e.textures+" textures"+(g?" \xB7 ~"+(e.bytes/1048576).toFixed(1)+" MiB GPU*":""),...e.feedFrames?["Vault cameras \xB7 "+e.feedFrames+" views drawn (CPU)"]:[],...g?["* Mesh buffers + depth mask"]:[]].join(`
`)}(!c||p-c>200)&&(h("Active"),c=p),clearTimeout(a),a=setTimeout(()=>h("Idle"),500)}}var H={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var fc=["svg",H,[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]]];var dc=["svg",H,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];var hc=["svg",H,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];var pc=["svg",H,[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]]];var mc=["svg",H,[["path",{d:"m6 9 6 6 6-6"}]]];var va=["svg",H,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]]];var gc=["svg",H,[["path",{d:"m20.9 18.55-8-15.98a1 1 0 0 0-1.8 0l-8 15.98"}],["ellipse",{cx:"12",cy:"19",rx:"9",ry:"3"}]]];var xc=["svg",H,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]]];var vc=["svg",H,[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]]];var yc=["svg",H,[["path",{d:"m21 21-6-6m6 6v-4.8m0 4.8h-4.8"}],["path",{d:"M3 16.2V21m0 0h4.8M3 21l6-6"}],["path",{d:"M21 7.8V3m0 0h-4.8M21 3l-6 6"}],["path",{d:"M3 7.8V3m0 0h4.8M3 3l6 6"}]]];var _c=["svg",H,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var bc=["svg",H,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Mc=["svg",H,[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]]];var ya=["svg",H,[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]]];var Ws=["svg",H,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];var Sc=["svg",H,[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var wc=["svg",H,[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]];var Ac=["svg",H,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var Tc=["svg",H,[["path",{d:"M5 12h14"}]]];var Ec=["svg",H,[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]]];var Cc=["svg",H,[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]]];var Rc=["svg",H,[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]]];var Pc=["svg",H,[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"}],["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]]];var Ic=["svg",H,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];var Lc=["svg",H,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}]]];var Dc=["svg",H,[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"}],["path",{d:"m2.3 2.3 7.286 7.286"}],["circle",{cx:"11",cy:"11",r:"2"}]]];var Fc=["svg",H,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var _a=["svg",H,[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"}]]];var Uc=["svg",H,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var Bc=["svg",H,[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]]];var Nc=["svg",H,[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]]];var kc=["svg",H,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 9h.01"}]]];var Oc=["svg",H,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 12h10"}]]];var zc=["svg",H,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Vc=["svg",H,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var Hc=["svg",H,[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]]];var ba=["svg",H,[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]]];var Gc=["svg",H,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];var Wc=["svg",H,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];function Kf(i,e,t){if(![i,e,t].every(a=>Number.isFinite(a)&&Number.isInteger(a*10)))return{error:"Enter all three settings in increments of 0.1 cm."};if(Math.min(i,e)<0||Math.max(i,e)>et)return{error:"Choose depths from 0 to "+et+" cm."};if(t<=0||t>et)return{error:"Choose a step from 0.1 to "+et+" cm."};if(i===e)return{error:"Choose different start and end depths."};let n=Math.sign(e-i),r=Math.abs(e*10-i*10),s=t*10,o=[];for(let a=0;a<r;a+=s)o.push((i*10+n*a)/10);return o.push(e),{depths:o,shortLastStep:r%s!==0}}var Ma=class{status="idle";depths=[];count=0;timer=null;constructor(e,t){this.acquire=e,this.refresh=t}get active(){return this.status==="running"||this.status==="paused"}start(e){this.active||!e?.length||(this.depths=e,this.count=0,this.status="running",this.tick())}tick(){this.status==="running"&&(this.acquire(this.depths[this.count])?++this.count===this.depths.length?this.status="complete":this.timer=setTimeout(()=>this.tick(),350):this.status="stopped",this.refresh())}pause(){this.status==="running"&&(clearTimeout(this.timer),this.status="paused",this.refresh())}resume(){this.status==="paused"&&(this.status="running",this.tick())}stop(){clearTimeout(this.timer),this.status="stopped",this.refresh()}reset(){clearTimeout(this.timer),this.status="idle",this.depths=[],this.count=0}};var on=(i,e,t,n,r,s,o=.1)=>({label:i,unit:e,min:t,max:n,start:r,fault:s,step:o}),Xs=(i,e,t=e[0])=>({label:i,options:e,start:t}),Hi=(i,e)=>on(i,"mm",-5,5,0,e),Xc=on("Square field","cm",5,20,10),V0=on("Gantry","\xB0",0,360,0),ed=[0,30,60,90,120,150],td=[-80,-40,0,40,80],Xn={odi:{title:"ODI accuracy",task:"Move the solid water surface. Compare its geometric distance with the optical distance indicator.",inputs:{ssd:on("Surface distance","cm",90,110,100),bias:Hi("ODI bias",3)}},jaws:{title:"Jaw positions & field size",task:"Select a jaw. Compare its edge and the opening at isocenter with the requested square.",inputs:{size:Xc,edge:Xs("Test jaw",["X1","X2","Y1","Y2"],"X2"),bias:Hi("Jaw shift",3)}},angles:{title:"Gantry & collimator angles",task:"Rotate one axis. Compare the dial with the orientation of the source or aperture. Try crossing 0\xB0.",inputs:{axis:Xs("Axis",["Gantry","Collimator"]),dial:on("Dial","\xB0",0,360,90),bias:on("Rotation error","\xB0",-5,5,0,2)}},couch:{title:"Couch travel",task:"Track the ball from isocenter. Reverse the travel and compare the signed displacement error.",inputs:{axis:Xs("Room axis",["X","Y","Z"]),travel:on("Command","cm",-10,10,5),gain:on("Travel scale error","%",-10,10,0,4)}},coincidence:{title:"Light & radiation fields",task:"Compare the geometric light field with a synthetic radiation outline on the isocenter plane.",inputs:{size:Xc,dx:Hi("Radiation X shift",3),dy:Hi("Radiation Y shift",-2)}},star:{title:"Star shot \xB7 collimator",task:"Inspect six collimator slit axes. Shift the 60\xB0 slit and compare its miss with the fitted center.",inputs:{view:Xs("Slit angle (\xB0)",ed,60),bias:Hi("60\xB0 slit shift",3)}},fence:{title:"MLC picket fence",task:"Inspect five slit exposures. Shift one bank A tip across all five and compare the gap with 4 mm.",inputs:{pair:on("Leaf pair","",1,60,31,void 0,1),picket:Xs("Picket X (mm)",td,0),bias:on("Bank A shift","mm",-3,3,0,2)}},wl:{title:"Winston\u2013Lutz",task:"Project the ball into a 2 \xD7 2 cm field. Rotate the gantry and compare the current miss with four cardinal views.",inputs:{angle:V0,dx:Hi("Ball X",3),dy:Hi("Ball Y",1),dz:Hi("Ball Z",-2)}},output:{title:"Output constancy",task:"Compare the chamber signal with the stored 5 cm reference. Return to 5 cm to separate depth error from output drift.",inputs:{depth:on("Cavity depth","cm",0,30,5),drift:on("Signal drift","%",-10,10,0,-3)}},profile:{title:"Flatness & symmetry",task:"Scan the synthetic lateral profile. Compare opposite points across the central 80% of the field.",inputs:{size:Xc,horns:on("Edge curvature","%",-10,10,0,5),tilt:on("Linear tilt","%",-10,10,0,3)}}};function Yc(i){return Object.fromEntries(Object.entries(Xn[i].inputs).map(([e,t])=>[e,t.start]))}function $c(i,e,t){for(let[n,r]of Object.entries(Xn[i].inputs))r.fault!=null&&(e[n]=t?r.fault:r.start)}function jc(i,e,t=Math.random){$c(i,e,!1);let n=Object.entries(Xn[i].inputs).filter(([,a])=>a.fault!=null),[r,s]=n[Math.floor(t()*n.length)],o=1+Math.floor(t()*s.max);e[r]=t()<.5?-o:o}var qc=i=>(i%360+360)%360;function Qf(i){let e=ut(i,"bb").applyMatrix4(Rt(i).invert()),t=10*je/(je-e.y),n=e.x*t,r=-e.z*t;return{u:n,v:r,distance:Math.hypot(n,r)}}function H0(i,e){let t=ed.map(a=>({angle:a,nx:Math.cos(a*re),ny:-Math.sin(a*re),b:a===60?e.bias:0}));i.c=e.view;let n=t.find(a=>a.angle===e.view).b/10;i.x1=n-.1,i.x2=n+.1;let r=2*t.reduce((a,l)=>a+l.nx*l.b,0)/t.length,s=2*t.reduce((a,l)=>a+l.ny*l.b,0)/t.length,o=Math.max(...t.map(a=>Math.abs(r*a.nx+s*a.ny-a.b)));return{metrics:{"Fit X (mm)":r,"Fit Y (mm)":s,"Largest miss from fit (mm)":o},plot:{lines:t,x:r,y:s}}}function G0(i,e){i.x1=-10,i.x2=10,i.y1=-20,i.y2=20;let t=td.map(s=>({x:s,tips:St.map((o,a)=>[(s-2+(a+1===e.pair?e.bias:0))/10,(s+2)/10])}));i.leaves=t.find(s=>s.x===e.picket).tips;let[n,r]=i.leaves[e.pair-1];return{metrics:{"Gap (mm)":(r-n)*10,"Center error (mm)":(n+r)*5-e.picket,"A tip error (mm)":n*10-(e.picket-2)},plot:{shots:t}}}function W0(i){let e=a=>100+i.horns*a*a+i.tilt*a,t=Array.from({length:81},(a,l)=>{let c=(l-40)/50;return[c*i.size/2,e(c)]}),n=t.map(a=>a[1]),r=Math.max(...n),s=Math.min(...n),o=Math.max(...n.map((a,l)=>Math.abs(a-n[80-l])));return{metrics:{"Central signal (%)":e(0),"Flatness (%)":100*(r-s)/(r+s),"Symmetry difference (%)":100*o/e(0)},plot:{points:t}}}function nd(i,e){let t=ki();switch(t.laser=!1,e.size&&(t.x1=t.y1=-e.size/2,t.x2=t.y2=e.size/2),i){case"odi":{t.z+=je-e.ssd;let n=Oi(t).distance,r=n+e.bias/10;return{s:t,indicated:r,metrics:{"Geometry (cm)":n,"ODI (cm)":r,"ODI \u2212 geometry (mm)":10*(r-n)}}}case"jaws":{let n=e.edge.toLowerCase(),r=t[n];return t[n]+=e.bias/10,{s:t,metrics:{"Edge (cm)":t[n],"Width (cm)":t.x2-t.x1,"Height (cm)":t.y2-t.y1,"Edge error (mm)":10*(t[n]-r)}}}case"angles":{let n=e.axis==="Gantry";t[n?"g":"c"]=qc(e.dial+e.bias),t.x1=-2,t.x2=7;let r=ar(t),s=Nr(t).invert().multiply(Rt(t)).elements,o=qc((n?Math.atan2(r.x,r.y):Math.atan2(s[2],s[0]))/re);return{s:t,metrics:{"Dial (\xB0)":e.dial,"Orientation (\xB0)":o,"Shortest error (\xB0)":qc(o-e.dial+180)-180},plot:{actual:o}}}case"couch":{cr(t);let n=e.axis.toLowerCase();t[n]+=e.travel*(1+e.gain/100);let r=ut(t,"bb"),s={X:r.x,Y:-r.z,Z:r.y}[e.axis];return{s:t,metrics:{"Command (cm)":e.travel,"BB travel (cm)":s,"Travel error (mm)":10*(s-e.travel)}}}case"coincidence":return{s:t,metrics:{"\u0394X (mm)":e.dx,"\u0394Y (mm)":e.dy,"Center distance (mm)":Math.hypot(e.dx,e.dy)}};case"star":return{s:t,...H0(t,e)};case"fence":return{s:t,...G0(t,e)};case"wl":{cr(t),t.laser=!1,t.mv=t.beam=!0,t.x1=t.y1=-1,t.x2=t.y2=1,t.g=e.angle,t.x=e.dx/10,t.y=e.dy/10,t.z+=e.dz/10;let n=Qf(t),r=[0,90,180,270].map(s=>Qf({...t,g:s}));return{s:t,metrics:{"Ball U (mm)":n.u,"Ball V (mm)":n.v,"Current miss (mm)":n.distance,"Max of 4 views (mm)":Math.max(...r.map(s=>s.distance))},plot:{...n,views:r}}}case"output":{As(t),lr(t,e.depth);let n=Jt(t,ke(t)).reading*(1+e.drift/100),r=kr(5);return{s:t,metrics:{"Reference (a.u.)":r,"Signal (a.u.)":n,"Change (%)":100*(n/r-1)}}}case"profile":return{s:t,...W0(e)};default:throw new Error("Unknown QA procedure")}}var hr=Object.keys(Xn);function id(i,e){if(!Number.isInteger(i)||i<1||i>999999||!Number.isInteger(e)||!hr[e])throw new RangeError("Invalid practice station");let t=hr[e],n=Yc(t),r=i+1e6*e;function s(){return r=r*48271%2147483647,r/2147483647}return s(),jc(t,n,s),{id:t,values:n,hidden:!0,seed:i,index:e}}var ni="#55e6d1",bi="#ffcb77",rd="#42556c",It=(i,e,t,n="#baccdf")=>`<text x="${i}" y="${e}" fill="${n}">${t}</text>`,qn=(i,e,t,n,r=rd,s=1)=>`<line x1="${i}" y1="${e}" x2="${t}" y2="${n}" stroke="${r}" stroke-width="${s}"/>`,Sa=(i,e,t,n,r)=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" stroke="${r}" fill="none" stroke-width="2"/>`,Zc=(i,e,t)=>`<circle cx="${i}" cy="${e}" r="3" fill="${t}"/>`,Yr=(i,e=150)=>`<svg class="instrument" aria-hidden="true" viewBox="0 0 300 ${e}" text-anchor="middle">${i}</svg>`;function sd(i,e,t){let{plot:n,metrics:r,s}=t;if(i==="jaws"||i==="coincidence"){let u=104/e.size,d=i==="jaws"?s.x1:-e.size/2+e.dx/10,p=i==="jaws"?s.y2:e.size/2+e.dy/10;return Yr(qn(150,5,150,124)+qn(75,65,225,65)+Sa(150+u*d,65-u*p,u*(s.x2-s.x1),u*(s.y2-s.y1),ni)+'<g stroke-dasharray="4 4">'+Sa(98,13,104,104,bi)+"</g>"+It(85,142,i==="jaws"?"Target":"Light",bi)+It(215,142,i==="jaws"?"Jaw edges":"Radiation",ni))}if(i==="star"){let u=n.lines.map(({nx:d,ny:p,b:f,angle:h})=>{let m=150+d*f*7,g=65-p*f*7;return qn(m-p*61,g-d*61,m+p*61,g+d*61,h===e.view?ni:"#8199b6",h===e.view?2:1)});return Yr(u.join("")+Zc(150+n.x*7,65-n.y*7,bi)+It(76,143,"Selected axis",ni)+It(216,143,"Fitted center",bi))}if(i==="fence"){let u=n.shots.map(f=>f.tips.map(([h,m],g)=>{let[x,y]=St[g];return`<rect x="${150+h*13}" y="${72-y*3.3}" width="${(m-h)*13}"
        height="${(y-x)*3.3}" fill="${g+1===e.pair?bi:f.x===e.picket?ni:"#9fb2c6"}"/>`}).join("")).join(""),[d,p]=St[e.pair-1];return Yr(u+It(17,76-(d+p)*1.65,e.pair,bi)+It(150,155,"Five pickets \xB7 selected pair enlarged below")+Sa(90,165,120,13,rd)+qn(90+e.bias*30,171,210,171,bi,7)+It(150,195,"Gold gap vs 4 mm reference"),203)}if(i==="wl")return Yr(Sa(17,15,120,120,bi)+`<circle cx="${77+n.u*6}" cy="${75-n.v*6}" r="27" fill="#536d85" stroke="white"/>`+qn(77,13,77,137)+qn(15,75,139,75)+Zc(77+n.u*6,75-n.v*6,ni)+It(219,22,"Miss (mm)")+n.views.map((u,d)=>It(185,48+24*d,d*90+"\xB0")+It(248,48+24*d,u.distance.toFixed(2),ni)).join(""));if(i==="profile"){let u=n.points.map(([d,p])=>[150+300*d/e.size,64-(p-100)*4]);return Yr(qn(30,64,270,64)+qn(150,6,150,122)+`<polyline points="${u.map(d=>d.join(",")).join(" ")}" stroke="${ni}" stroke-width="2" fill="none"/>`+It(15,58,"100")+It(150,142,"Lateral (cm)")+It(30,142,(-e.size*.4).toFixed(1))+It(270,142,(e.size*.4).toFixed(1)))}let[o,a]=Object.entries(r).at(-1),l={output:100,odi:5,angles:5,couch:10}[i],c=150+125*a/l;return Yr(It(150,16,o)+qn(25,42,275,42)+qn(150,26,150,55,bi)+qn(150,42,c,42,ni,4)+Zc(c,42,ni)+It(25,68,-l)+It(150,68,0)+It(275,68,"+"+l),78)}var Kc=i=>(Math.abs(i)<.005?0:i).toFixed(2),Jc=(i,e,t)=>`<option value="${i}" ${i===t?"selected":""}>${e}</option>`;function od(i,e){return`<div class="qaMenu"><select id="procedure" aria-label="QA procedure">
    ${Jc("laser","Room laser check",i)}
    ${Object.entries(Xn).map(([t,n])=>Jc(t,n.title,i)).join("")}
    </select><button class="border" data-act="logQA">Log (${e})</button></div>`}function ad({id:i,values:e,hidden:t,seed:n},r,s,o){let{inputs:a,task:l}=Xn[i];function c([d,p]){return p.options?`<label class="line setting">${p.label}<select data-setting="${d}">${p.options.map(f=>Jc(f,f,e[d])).join("")}</select></label>`:r("test."+d,p.label,p.min,p.max,p.unit,!1,p.step)}let u=Object.entries(a);return`<section class="bench">
    <p class="qaNote">Practice setup \xB7 Leave QA to restore your vault.</p>
    <p>${l}</p>
    <div id="instrument"></div>
    ${o(s("saveQA","Record"),t?s("revealQA","Reveal"):n?"":s("faultQA","Add fault"),n?"":s("resetQA","Reset test"))}
    ${t?"<p>One error is hidden. Change the setup to investigate, then reveal the setting.</p>":""}
    ${u.filter(([,d])=>d.fault==null).map(c).join("")}
    ${t?"":(n?"":s("hiddenQA","Try a hidden error","action"))+"<h3>Simulated errors</h3>"+u.filter(([,d])=>d.fault!=null).map(c).join("")}
  </section>`}function ld({id:i,values:e,result:t}){return`<div class="qaNote">Synthetic QA \xB7 Training only</div>
    ${sd(i,e,t)}
    ${Object.entries(t.metrics).map(([n,r])=>`<div class="line">${n}<output>${Kc(r)}</output></div>`).join("")}`}function cd({id:i,values:e,result:t,hidden:n,seed:r,index:s}){let{title:o,inputs:a}=Xn[i],l=Object.entries(e).filter(([u])=>!n||a[u].fault==null).map(([u,d])=>[a[u].label,d,a[u].unit].filter(p=>p!==void 0).join(" "));r&&l.unshift("Set "+r+" station "+(s+1)),n&&l.push("Hidden error");let c=l.join(" \xB7 ");return{title:o,setup:c,metrics:{...t.metrics}}}function ud(i,e,t){return i.length?t(e("csvQA","Download CSV"),e("clearQA","Clear log"))+i.map(({title:n,setup:r,metrics:s},o)=>`<article><h3>${o+1}. ${n}</h3><p>${r}</p>${Object.entries(s).map(([a,l])=>`<div class="line">${a}<output>${Kc(l)}</output></div>`).join("")}</article>`).reverse().join(""):"<p>Record a reading in a QA exercise to compare setups here.</p>"}function fd(i){let e=["record,synthetic_procedure,setup,metric,value"];return i.forEach(({title:t,setup:n,metrics:r},s)=>{for(let[o,a]of Object.entries(r))e.push([s+1,t,n,o,Kc(a)].map(l=>'"'+String(l).replaceAll('"','""')+'"').join(","))}),e.join(`\r
`)+`\r
`}function Qc(i,e=null){let t=i[0]?.pdd!=null,n=i[0]?.mu!=null,r=t?"PDD (%)":n?"Charge (nC/MU)":"Signal (a.u.)",s=t?100:n?Hl:250,o=u=>32+8.5*u,a=u=>129-100*u/s,c=(n?[...new Map(i.map(u=>[u.depth,u])).values()].sort((u,d)=>u.depth-d.depth):i).map(({depth:u,reading:d,pdd:p})=>{let f=p??d;return{x:o(u),y:a(f),title:u.toFixed(1)+" cm \xB7 "+f.toFixed(n&&!t?5:1)}});return`<svg class="plot" viewBox="0 0 302 168" role="img" aria-label="Synthetic ${r} by depth, ${c.length} recorded depths">
    <text x="10" y="16">${r}</text>
    <text x="159" y="162" text-anchor="middle">Depth (cm)</text>
    ${[0,.5,1].map(u=>`
      <path d="M32 ${a(u*s)}h255" stroke="#35485b"/>
      <text x="26" y="${a(u*s)+4}" text-anchor="end">${u*s}</text>`).join("")}
    ${[0,5,10,15,20,25,30].map(u=>`
      <text x="${o(u)}" y="144" text-anchor="middle">${u}</text>`).join("")}
    ${e==null?"":`<path d="M${o(e)} 23v106" stroke="#ffca73" stroke-dasharray="4 3"/>`}
    <polyline points="${c.map(u=>u.x+","+u.y).join(" ")}" fill="none" stroke="currentColor" stroke-width="2"/>
    ${c.map(u=>`<circle cx="${u.x}" cy="${u.y}" r="3.3" fill="currentColor" stroke="#0c1722"><title>${u.title}</title></circle>`).join("")}
  </svg>`}function Mi(i,e,t,n){let r=i*i/(t*t)+e*e/(n*n);return 1/(1+r*r)}function dd(i,e,t){let n=i-Math.round(i/180)*180,r=e-Math.round(e/195)*195,s=.94+.115*Mi(n,r,74,85);if(i<1005)return s;if(e>=-745)return s-.34*Mi(i-1155,e-55,80,135)-.38*Mi(i-1510,e+420,78,164)-.29*Mi(i-1104,e-139,40,34);let o=i-1005,a=e- -745-(Math.floor((e- -745)/580)+.5)*580,l=Math.abs(e-Ft.simulation.z)<580/2,c=t?.[Math.floor((-745-e)/580)]??0;return s-.36*Mi(o-xi(c),a-vi(c),41,36)-.29*Mi(o-607,a-218,39,36)-.36*Mi(o-225,a+258,106,56)-(l?.39*Mi(o-443,a,132,99):.35*Mi(o-578,a,94,160))}var hd=`
uniform vec4 staffSteps;
float pool(vec2 delta, vec2 size) {
  vec2 uv = delta/size;
  float a = dot(uv,uv);
  return 1./(1.+a*a);
}
float interiorLight(vec2 p) {
  float light = .94+.115*pool(p-round(p/vec2(180.,195.))*vec2(180.,195.),vec2(74.,85.));
  if (p.x < ${1005}.) return light;
  if (p.y >= ${-745}.) return light-.34*pool(p-vec2(1155.,55.),vec2(80.,135.))
    -.38*pool(p-vec2(1510.,-420.),vec2(78.,164.))-.29*pool(p-vec2(1104.,139.),vec2(40.,34.));
  vec2 q = vec2(p.x-${1005}.,mod(p.y-(${-745}.),${580}.)-${580/2}.);
  bool sim = abs(p.y-(${Ft.simulation.z}.))<${580/2}.;
  float t = staffSteps[clamp(int(floor((${-745}.-p.y)/${580}.)),0,3)];
  return light-.36*pool(q-mix(vec2(372.,-132.),vec2(462.,-180.),t),vec2(41.,36.))-.29*pool(q-vec2(607.,218.),vec2(39.,36.))
    -.36*pool(q-vec2(225.,-258.),vec2(106.,56.))
    -(sim ? .39*pool(q-vec2(443.,0.),vec2(132.,99.)) : .35*pool(q-vec2(578.,0.),vec2(94.,160.)));
}`;function wa(i,e){return i.geometry.attributes.position.usage===mi||e.intersectsObject(i)}function pd(i,e,t,n,r,s="standard"){let o=s==="low"?921600:s==="high"?3686400:18e5,a=r?o:n?3e5:s==="low"?o:23e5,c=Math.min(r?1.5:n?.78:2,t*1.3,Math.sqrt(a/Math.max(1,i*e)));return{width:Math.max(1,Math.round(i*c)),height:Math.max(1,Math.round(e*c)),scale:c}}function md(i){return JSON.stringify([i.g,i.c,i.x,i.y,i.z,i.rot,i.objects])}function gd(i,e){for(let t of e){if(!i.length)break;let n=[],r=i.at(-1),s=t.distanceToPoint(r);for(let o of i){let a=t.distanceToPoint(o);s<0!=a<0&&n.push(r.clone().lerp(o,s/(s-a))),a>=0&&n.push(o),r=o,s=a}i=n}return i}function xd(i,e,t){let n=0,r=1;for(let s of t){let o=s.distanceToPoint(i),a=s.distanceToPoint(e);if(o<0&&a<0||(o<0&&(n=Math.max(n,o/(o-a))),a<0&&(r=Math.min(r,o/(o-a))),n>=r))return null}return[n?i.clone().lerp(e,n):i,r<1?i.clone().lerp(e,r):e]}var vd=`#version 300 es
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
}`,X0=`#version 300 es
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

${hd}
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
}`,q0=`#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec4 tint;
layout(location=2) in float distanceAlong;
out vec4 color;
out float offset;
void main() {
  gl_Position = vec4(point,1.);
  color = tint;
  offset = distanceAlong;
}`,Y0=`#version 300 es
precision highp float;
in vec4 color;
in float offset;
out vec4 pixel;
void main() {
  if (mod(offset,10.) >= 5.) discard;
  pixel = color;
}`;function eu(i,e,t){let n=i.createProgram();for(let[s,o]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,t]]){let a=i.createShader(s);i.shaderSource(a,o),i.compileShader(a),i.attachShader(n,a),i.deleteShader(a)}if(i.linkProgram(n),!i.getProgramParameter(n,i.LINK_STATUS)){let s=i.getAttachedShaders(n).map(o=>i.getShaderInfoLog(o));throw new Error(i.getProgramInfoLog(n)+s.join(`
`))}let r={};for(let s=0;s<i.getProgramParameter(n,i.ACTIVE_UNIFORMS);s++){let{name:o}=i.getActiveUniform(n,s);r[o.split("[")[0]]=i.getUniformLocation(n,o)}return{handle:n,uniforms:r}}function Aa(i,e,t,n=0,r=0){i.enableVertexAttribArray(e),i.vertexAttribPointer(e,t,i.FLOAT,!1,n,r)}function $0(i,e){let t=i.createVertexArray();i.bindVertexArray(t);let{position:n,normal:r}=e.attributes,s=[];for(let[a,l]of[n,r].entries()){let c=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,c),i.bufferData(i.ARRAY_BUFFER,l.array,l.usage),l.usage===mi&&s.push({data:l,buffer:c,version:l.version}),Aa(i,a,3)}let o=e.index;return o?(i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ELEMENT_ARRAY_BUFFER,o.array,i.STATIC_DRAW),{vao:t,dynamic:s,count:o.count,type:o.array instanceof Uint32Array?i.UNSIGNED_INT:i.UNSIGNED_SHORT}):{vao:t,dynamic:s,count:n.count}}function j0(i,e){let{handle:t}=eu(i,q0,Y0),n=i.createVertexArray(),r=i.createBuffer();i.bindVertexArray(n),i.bindBuffer(i.ARRAY_BUFFER,r),Aa(i,0,3,32),Aa(i,1,4,32,12),Aa(i,2,1,32,28);let s=[];function o(l,c,u,d,p,f,h,m,g){let x=Math.hypot(d-l,p-c);if(!x)return;let y=Math.max(1,m)/2,b=(p-c)*y/x,v=(l-d)*y/x,S=(h.length===7?h+"ff":h).slice(1).match(/../g).map(w=>parseInt(w,16)/255);for(let w of[1,-1,2,2,-1,-2]){let I=Math.abs(w)===2,C=(I?d:l)+Math.sign(w)*b,F=(I?p:c)+Math.sign(w)*v,O=2400/2399*(1-1.002/(I?f:u));s.push(2*C/i.canvas.width-1,1-2*F/i.canvas.height,2*O-1,...S,g&&I?x:0)}}function a(){s.length&&(i.useProgram(t),i.bindVertexArray(n),i.bindBuffer(i.ARRAY_BUFFER,r),i.bufferData(i.ARRAY_BUFFER,new Float32Array(s),i.STREAM_DRAW),i.disable(i.CULL_FACE),i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.depthMask(!1),e.calls++,e.triangles+=s.length/24,i.drawArrays(i.TRIANGLES,0,s.length/8),i.depthMask(!0),i.disable(i.BLEND),i.enable(i.CULL_FACE),s.length=0)}return{line:o,flush:a}}function yd(i,e,t,n){let r=eu(i,vd,X0),s=eu(i,vd,`#version 300 es
void main() {}`),o=j0(i,n),a=i.getExtension("EXT_disjoint_timer_query_webgl2"),l=null,c=!1;function u(){if(!(!a||!n.enabled)){if(l){let w=i.getParameter(a.GPU_DISJOINT_EXT);if(!w&&!i.getQueryParameter(l,i.QUERY_RESULT_AVAILABLE))return;n.gpu=w?null:i.getQueryParameter(l,i.QUERY_RESULT)/1e6,i.deleteQuery(l)}l=i.createQuery(),i.beginQuery(a.TIME_ELAPSED_EXT,l),c=!0}}let d=0,p=new Map,f=new Le,h=new Float32Array(120),m=768,g=i.createFramebuffer(),x=i.createTexture();if(i.bindTexture(i.TEXTURE_2D,x),i.texStorage2D(i.TEXTURE_2D,1,i.DEPTH_COMPONENT24,m,m),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST),i.bindFramebuffer(i.FRAMEBUFFER,g),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,x,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw new Error("Optical depth buffer unavailable");i.enable(i.DEPTH_TEST),i.enable(i.CULL_FACE),i.clearColor(38/255,51/255,69/255,1);function y(w,I,C){w.traverseVisible(F=>{if(!F.isMesh||C&&!wa(F,C))return;let{geometry:O,userData:z}=F;p.has(O)||(p.set(O,$0(i,O)),d+=O.attributes.position.array.byteLength+O.attributes.normal.array.byteLength+(O.index?.array.byteLength??0));let q=p.get(O);for(let R of q.dynamic)R.version!==R.data.version&&(i.bindBuffer(i.ARRAY_BUFFER,R.buffer),i.bufferSubData(i.ARRAY_BUFFER,0,R.data.array),R.version=R.data.version);if(n.calls++,n.triangles+=q.count/3,I.material&&n.visible++,i.bindVertexArray(q.vao),i.uniformMatrix4fv(I.model,!1,F.matrixWorld.elements),I.material){let R=z.c;i.uniform4f(I.material,R>>16,R>>8&255,R&255,t[z.tag]||0)}q.type?i.drawElements(i.TRIANGLES,q.count,q.type,0):i.drawArrays(i.TRIANGLES,0,q.count)})}let b;function v(w,I,C,F,O,z){u();let{width:q,height:R}=i.canvas;w.light&&b!==F&&(i.bindFramebuffer(i.FRAMEBUFFER,g),i.viewport(0,0,m,m),i.clear(i.DEPTH_BUFFER_BIT),i.useProgram(s.handle),f.makePerspective(-.21,.21,.21,-.21,1,2400).multiply(O),i.uniformMatrix4fv(s.uniforms.projectionView,!1,f.elements),y(e.setup,s.uniforms),b=F),i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,q,R),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.useProgram(r.handle);let T=r.uniforms;f.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),i.uniformMatrix4fv(T.projectionView,!1,f.elements),i.uniformMatrix4fv(T.inverseBeam,!1,Rt(w).invert().elements),i.uniform2f(T.viewport,q,R),i.uniform2f(T.yaw,Math.cos(w.rot*re),Math.sin(w.rot*re)),i.uniform1f(T.focal,C),i.uniform1f(T.sad,je),i.uniform1f(T.floorY,we),i.uniform1f(T.roomLight,n.lighting),n.steps&&i.uniform4fv(T.staffSteps,n.steps),i.uniform3fv(T.laser,Es(w).toArray()),i.uniform1i(T.lasersOn,w.laser),i.uniform1i(T.lightOn,w.light),i.uniform4f(T.jaws,w.x1,w.x2,w.y1,w.y2),w.leaves.forEach((B,j)=>h.set(B,j*2)),i.uniform2fv(T.tips,h),y(e.root,T,z)}function S(){o.flush(),n.bytes=d+m*m*4,c&&i.endQuery(a.TIME_ELAPSED_EXT),c=!1}return{render:v,line:o.line,flush:S}}var Z0={A:"062046 1333",B:"06003041423303 3344453606",C:"4130100105163645",D:"06002041453606",E:"40000646 0333",F:"060040 0333",G:"41301001051636454323",H:"0006 4046 0343",I:"0040 2026 0646",J:"4045361605",K:"0006 4004 2246",L:"000646",n:"0206 0312324346",M:"0600234046",N:"06004640",O:"103041453616050110",P:"06003041423303",Q:"103041453616050110 2446",R:"06003041423303 2346",S:"413010010213334445361605",T:"0040 2026",U:"000516364540",V:"002640",W:"0016233640",X:"0046 4006",Y:"002340 2326",Z:"00400646",0:"103041453616050110",1:"112026 0646",2:"01103041420646",3:"004023334445361605",4:"36300444",5:"400003334445361605",6:"413010010516364544331303",7:"004016",8:"13334241301001021304051636454433",9:"051636454130100102133342","<":"300336 0343",">":"104316 0343"};function wt(i,e){let t=[];for(let[s,o,a,l,c,u=1]of e)for(let d=0;d<s.length;d++){if(s[d]===" ")continue;let p=6*d-s.length*3+1;for(let f of Z0[s[d]].split(" "))for(let h=2;h<f.length;h+=2){let v=function(S,w){let I=S+(2*S-1)*b*.6;t.push(o,a+c*(3-g-I*y-w*b*x),l+c*u*(p+m+I*x-w*b*y))},m=+f[h-2],g=+f[h-1],x=f[h]-m,y=f[h+1]-g,b=.46/Math.hypot(x,y);v(0,-1),v(0,1),v(1,1),v(0,-1),v(1,1),v(1,-1)}}let n=new ct;n.setAttribute("position",new Xe(t,3)),n.computeVertexNormals();let r=new Ct(n,null);return r.userData={c:15727871,tag:"lit"},i.add(r),r}function Si(i,{box:e,cyl:t,group:n,batchMarks:r},s,o,a,l,c=240){let u=n(i),d=n(u);e(d,5662568,0,0,0,248,114,5),e(d,14265978,0,0,2,246,112,4),e(d,11985649,0,0,4,238,104,1),t(d,16768154,53,21,5,19,1,"z");for(let f=-1;f<=1;f++)e(d,16773851,-62+23*f,28-f*6,5,38-f*10,2,1),e(d,14727046,f*81,0,10,2,108,2);r(d,0);let p=[[8367296,[9,17,7,12,30,20,10,4,9,-2,1,11,19]],[5409688,[17,7,2,-5,3,11,2,-5,-10,1,3,8,2]],[2975090,[-4,-2,-7,-12,-15,-14,-8,-11,-14,-9,-6,3,7]],[7716798,Array(13).fill(-17)],[2578272,[-22,-24,-28,-34,-37,-42,-46,-43,-33,-28,-23,-16,-8]]];for(let[f,[h,m]]of p.entries()){let g=[];for(let b=0;b<12;b++){let v=-119+238*b/12,S=v+238/12,w=6+f*.5;g.push(v,-52,w,S,-52,w,v,m[b],w,S,-52,w,S,m[b+1],w,v,m[b],w)}let x=new ct;x.setAttribute("position",new Xe(g,3)),x.computeVertexNormals();let y=new Ct(x,null);y.userData.c=h,u.add(y)}u.scale.setScalar(c/240),u.rotation.y=l,u.position.set(s,o,a)}function $r(i,{group:e,cyl:t,mesh:n,batchMarks:r},s,o){let a=e(i);t(a,14537920,0,24,0,17,48,"y",23),t(a,5067072,0,48,0,21,1);for(let l=0;l<15;l++){let c=l%3,u=l*2.4,d=9+c*5,p=n(a,"sphere",[1,6,4],[4621176,6658401,3503464][c],d*Math.cos(u),85-c*6,d*Math.sin(u));p.scale.set(2,43-c*5,10),p.rotation.set(0,-u,-.24-c*.22,"YXZ")}r(a,0),a.position.set(s,we,o)}function Ta(i,e,t,n,r,s=320){e(i,9203288,t,30,n,4,s,r);for(let o=5;o<r;o+=10)e(i,14727562,t-3,30,n+o-r/2,4,s,7)}function tu(i,e,t){let n=[],r=[];for(let[l,c,u,d=0,p=0]of t)for(let f=0;f<16;f++){let h=f*2*Math.PI/16,m=n.length/3;if(n.push(d+c*Math.sin(h),l,p+u*Math.cos(h)),m<16)continue;let g=f===15?m-f:m+1;r.push(m-16,g-16,m,m,g-16,g)}let o=new ct;o.setAttribute("position",new Xe(n,3)),o.setIndex(r),o.computeVertexNormals();let a=new Ct(o,null);a.userData={c:e},i.add(a)}var Ea=16120057,_d=2111048,qs=1057841;function Ca(i,{group:e,box:t,cyl:n,mesh:r,batchMarks:s},o,a,l,c=-.91,u){let d=e(i),p=e(d),f=e(d),h=u==="office"?_d:3167334,m={planning:9526853,office:14196599,dosimetry:15580048}[u]??12222297,g={office:7432548,dosimetry:7882539}[u]??3548714;function x(w,I,C,F,O,z,q,R){let T=r(w,"sphere",[1,12,8],I,C,F,O);return T.scale.set(z,q,R),T}function y(w,I,C,F){let O=new _(...I).sub(new _(...w)),z=new _(...w).addScaledVector(O,.5);n(p,m,...z.toArray(),C,O.length(),"y",F).quaternion.setFromUnitVectors(new _(0,1,0),O.normalize())}let b=[],v=u==="office"||u==="planning";tu(p,l,[[78,1,1],[79,21,14],[86,21,14],[106,17,12],[122,21,14],[130,22,12],[135,21,11],[140,7,7],[141,1,1]]),n(p,m,0,141,0,6,11);for(let w of[-1,1]){let I=e(d);b.push(I);let C=w*12,F=w*3;t(I,9216426,C,2.5-83,4+F,13,4,26,1.8),x(I,Ea,C,-77,4+F,7,6,13),tu(I,h,[[-75,7,8,C,F],[-70,8,9,C,F],[-39,7,9,w*10,1],[-34,8,10,w*10,1],[0,10,12,w*10]]),s(I,0),I.position.y=83;let O=[w*24,105,v?5:0],z=v?[w*15,106,26]:[w*22,83,5];y([w*21,128,0],O,6,5),x(p,m,...O,5.1,5.1,5.1),y(O,z,5,3.6),x(p,m,z[0],z[1]-(v?0:5),z[2],3.6,6,4),tu(p,l,[[115,7,8,w*23,2],[129,8,9,w*21],[135,6,7,w*20],[137,1,1,w*18]]),t(p,_d,w*4,132,11.8,2,15,2).rotation.z=-w*.6,t(p,l,w*10,94,11,12,13,2,1).rotation.y=w*.35,t(p,h,w*10,100,12,12,1,1).rotation.y=w*.35,x(f,m,w*9,1,0,2,3,2),x(f,qs,w*3.95,3.2,9.25,1,.99,.78),t(f,g,w*4,5.6,9,4.6,.68,.8).rotation.z=-w*.1,t(f,Ea,w*8,-1,6,1,1.4,11).rotation.y=-w*.31}if(v){let w=e(p,0,111,27);w.rotation.x=.42,t(w,qs,0,0,0,29,19,2,1),t(w,5203577,0,0,1,27,17,1),t(w,Ea,0,0,2,5,3,.2)}if(t(p,Ea,-10,120,13,7,10,1,.4).rotation.y=-.32,t(p,15313994,-10,123,13.6,7,2,1).rotation.y=-.32,x(f,m,0,0,0,10,13,10.6),x(f,g,0,6,-2,10.7,9,11),x(f,g,-4,10,4,6.5,4.2,6).rotation.z=.25,(u==="simulation"||u==="dosimetry")&&x(f,g,0,12,-9,7,7,7),v){t(f,qs,0,5,10.6,18,.7,.74);for(let w of[-1,1]){for(let I of[1,9])t(f,qs,w*I,3,10.6,.7,4,.74);t(f,qs,w*5,1,10.6,8,.7,.74)}}x(f,13362413,0,-4,7,9,6,5.4);for(let w of[-3,-5])t(f,10076110,0,w,12.2,10,.45,.3);s(p,0),s(f,0),f.position.y=157,d.position.set(o,we,a),d.rotation.y=c;let S=new _;return d.userData.lookAtVisitor=(w,I)=>{let C=I?.phase??0,F=Math.min(1,5*C,5*(1-C)),O=Math.max(0,Math.min(1,(C-.2)/.6)),z=.29*Math.sin(2*Math.PI*O);b[0].rotation.x=z,b[1].rotation.x=-z;let q=I&&I.to>I.from?2.06:-1.08;d.rotation.y=c+F*(q-c),d.position.y=we-83*(1-Math.cos(z)),S.copy(w).sub(d.position);let R=Math.atan2(S.x,S.z)-d.rotation.y,T=Math.atan2(Math.sin(R),Math.cos(R)),B=S.length(),j=(1-F)*Math.min(1,Math.max(0,(420-B)/160))*Math.min(1,Math.max(0,2.3-Math.abs(T)));f.rotation.y=Math.max(-.75,Math.min(.75,T))*j,f.rotation.x=(v?.34:0)*(1-j)+j*Math.atan2(157-S.y,Math.max(100,Math.hypot(S.x,S.z))),d.updateMatrixWorld()},d}var at=15134703,Wt=2176587,Cn=14858635,Ut=7967128,Ra=927287;function J0(i,{box:e,cyl:t,group:n,batchMarks:r,display:s},{id:o,color:a}){let l,c=n(i);e(c,Wt,585,-87,0,96,84,256),e(c,o==="planning"?Ut:o==="dosimetry"?at:Cn,579,-50,0,110,7,266);for(let u of[-89,89]){for(let p=0;p<3;p++)e(c,at,536,-68-p*24,u,4,22,66),e(c,Ut,533,-62-p*24,u,3,3,22);e(c,Ut,578,-45,u,30,3,45),e(c,Wt,584,-31,u,5,28,10);let d=o==="planning";if(e(c,Wt,576,-3,u,7,d?69:49,d?114:78),e(c,Ra,572,-3,u,2,d?64:44,d?108:72),o==="planning"){for(let f=-3;f<=3;f++)e(c,Wt,571,-3+8*f,u,1,.75,102),e(c,Wt,571,-3,u+12*f,1,58,.75);t(c,Ut,570,-4,u+4,15,1,"x"),t(c,Ra,569,-4,u+4,13,1,"x");let p=n(c,568,-4,u);p.rotation.x=u>0?Math.PI/3:0;for(let f of[-1,1])e(p,8451547,0,12*f,0,1,1,28),e(p,8451547,0,0,14*f,1,25,1);e(c,Cn,567,-4,u,1,1,50),e(c,Cn,567,-4,u,1,34,1)}else if(o==="dosimetry"&&u<0){wt(i,[["CHARGE",570,10,u,1.15],["nC",570,-18,u,1]]);let p=n(i,570,-20,u);p.rotation.y=-Math.PI/2,p.scale.setScalar(3);let f=s(p);l=h=>f(h.lastCharge)}else if(e(c,a,570,14,u,2,4,68),o==="office")for(let p=0;p<4;p++)e(c,p===0?Cn:6540481,570,6-8*p,u-28,1,5,5),e(c,Ut,570,6-8*p,u-1-3*p,1,3,40-6*p);else for(let p=0;p<11;p++){let f=6+20*Math.sin((p+1)*.25);e(c,p===4?Cn:6540481,570,-21+f*.5,u-29+5.8*p,1,f,4)}}e(c,Wt,544,-45,0,19,3,55);for(let u=-2;u<=2;u++)e(c,Ut,544+u*3,-43,0,2,1,51);e(c,Ut,605,-39,0,42,15,53),e(c,Ra,583,-39,-6,3,10,33);for(let u=0;u<3;u++)e(c,a,581,-39,14+u*4,2,4,2);if(o==="office")for(let u of[-1,1]){let d=n(c,548,-43,50*u);d.rotation.y=u*.12,e(d,Wt,0,0,0,27,6,32),e(d,at,0,3,0,24,2,29),e(d,a,8,4,0,3,1,26);for(let p=0;p<4;p++)e(d,Ut,4-p*3,4,0,1,1,23)}if(e(c,Wt,609,7,-125,4,108,4),e(c,at,579,60,-125,65,6,12),e(c,16774868,579,56,-125,60,2,10,0,"fixture"),o==="dosimetry")for(let u=0;u<2;u++){let d=-22+20*u;e(c,at,604,d,0,42,19,58),e(c,Wt,582,d,-7,2,12,34),t(c,Ut,580,d,18,6,8,"x");for(let p=0;p<4;p++)t(c,p%2?Ra:a,580,d,-19+p*8,2,5,"x")}return r(c,0),l}function K0(i,e,t,n){let{group:r,box:s,batchMarks:o}=e,a=r(i,1005,0,t.z);a.name=t.id;let l=r(a),{color:c,sign:u}=t;s(l,at,340,35,-290,680,330,8),s(l,at,340,35,284,680,330,2),s(l,10337727,340,-90,282,680,80,2),s(l,at,680,35,0,8,330,580);for(let h of[-1,1])s(l,Cn,340,-48,h*279,680,6,5),s(l,Wt,340,-122,h*279,680,12,6),s(l,Ut,340,174,h*279,680,9,6),s(l,16774111,340,176,h*275,680,5,3,0,"fixture");s(l,10337727,340,-90,-284,680,80,6),s(l,at,340,202,0,680,8,580);for(let h of[-1,1])s(l,at,0,35,h*201,10,330,180),s(l,10074810,0,-90,h*201,13,80,180),s(l,Wt,0,-122,h*201,14,14,180),s(l,c,0,-9,h*111,19,241,9);s(l,at,0,154,0,10,91,222),s(l,Wt,0,107,0,19,10,231),s(l,c,0,132,0,15,33,230);for(let h of[110,340,570])for(let m of[-175,0,175])s(l,Ut,h,196,m,115,4,58),s(l,16776694,h,193,m,110,3,54,0,"fixture");for(let h=-2;h<=2;h++)s(l,12898512,340,197,116*h,680,2,1),s(l,12898512,340+136*h,197,0,1,2,580);if(t.id!=="simulation")for(let h of[-1,1]){let m=h*223;s(l,Ut,673,44,m,7,196,89),s(l,13429498,668,44,m,4,188,82,0,"fixture"),s(l,15398647,666,2,m,2,104,82,0,"fixture");for(let g=0;g<7;g++){let x=19+(g*19+h*7+17)%46;s(l,g%2?11389916:12704226,664,-49+x/2,m-34+g*11,2,x,11,0,"fixture")}s(l,at,662,53,m,3,4,83),s(l,at,661,42,m,4,185,3);for(let g=0;g<5;g++)s(l,at,662,136-g*9,m,7,5,82);s(l,Cn,661,-53,m,25,6,94)}let d=t.id==="simulation"||t.id==="dosimetry"?154:107;if(t.id==="planning"){s(l,Wt,672,30,0,6,320,350);for(let h=-7;h<=7;h++)s(l,Ut,668,30,h*22,2,320,1);s(l,15071743,664,74,0,4,4,308,0,"fixture")}else if(t.id==="dosimetry"){s(l,Ut,672,30,0,6,320,350);for(let h=0;h<2;h++){s(l,at,640,12+h*49,0,62,5,315);for(let m=0;m<7;m++){let g=m*44-132,x=29+h*49;s(l,Wt,643,x,g,53,30,41),s(l,at,616,x,g,2,9,25),s(l,c,615,x,g-9,2,9,7)}}}else Ta(l,s,674,0,350);s(l,c,665,d,0,6,40,308),s(l,Cn,225,-32,-258,176,194,46);for(let h=0;h<4;h++){let m=-102+h*46;s(l,Wt,225,m,-234,167,40,3);for(let g=0;g<15;g++){let x=22+(h*3+g*7)%16;g%6!==5&&(s(l,[Ut,at,c,Cn][(h+g)%4],149+g*11,m-20+x/2,-229,10,x,11),s(l,at,149+g*11,m-10,-223,6,3,2))}}o(l,0),wt(a,[[u,-8,132,0,2.6],[u,661,d,0,3.2]]);let p=r(a);p.name=t.id+"-contents",$r(p,e,607,218),Si(p,e,494,38,-281,0,265);let f=n(p,e,xi(0),vi(0),c,-.91,t.id);if(t.id==="simulation"){let h=wf(p,e);return{room:a,contents:p,colleague:f,update:m=>h(m.simulation)}}return{room:a,contents:p,colleague:f,update:J0(p,e,t)}}function Md(i,e,t){let{group:n,box:r,batchMarks:s}=e,o=n(i),a=n(o),l=-745-Vr,c=(Vr+-745)/2;r(o,13162197,2360/2,we-.9,c,1010,2,l,0,"floor"),r(a,at,840,202,c,330,8,l),r(a,at,675,35,c,10,330,l),r(a,at,840,35,Vr,330,330,10),r(a,10074810,681,-87,c,5,85,l),r(a,Cn,684,-40,c,5,7,l),Si(o,e,840,44,Vr+9,0,262);let u=[],d=new _;for(let p of sn){let{z:f,color:h}=p;for(let m of[-195,0,195])r(a,Ut,840,196,f+m,104,4,95),r(a,16449535,840,193,f+m,99,3,90,0,"fixture");for(let m of[-1,1])r(a,Cn,840,187,f+m*274,330,24,12),r(a,16774367,840,174,f+m*274,310,3,8,0,"fixture");r(a,h,840,we+.32,f,330,1,6),r(a,h,813,we+.3,f,6,.6,580),r(a,Wt,686,20,f,5,51,240),r(a,h,689,50,f,5,8,240);for(let m of[-1,1])r(a,Ut,683,35,f+m*206,6,176,108),r(a,13954549,687,35,f+m*206,5,168,100,0,"fixture"),r(a,at,690,70,f+m*206,4,5,103),r(a,at,690,35,f+m*206,4,172,4),r(a,Cn,691,-54,f+m*206,14,6,113);u.push(K0(o,e,p,t))}return s(a,0),wt(o,sn.map(({sign:p,z:f})=>[p+" >",689,20,f,2.5,-1])),(p,f)=>{if(o.visible=p.z<-265||p.x<1005||(p.x-1005)*520<=(p.z+225)*330,!!o.visible)for(let h=0;h<u.length;h++){let m=Math.abs(p.z-sn[h].z),{room:g,contents:x,colleague:y,update:b}=u[h];g.visible=p.x<1017||m<580/2+30;let v=116+(116+580/2)*Math.max(0,1005-p.x)/250;if(x.visible=g.visible&&m<=(p.x>=1005?580/2:v),x.visible){let S=f.routes?.position(g.name)??0,w=f.routes?.trip;y.position.set(xi(S),we,vi(S)),y.userData.lookAtVisitor(d.copy(p).sub(g.position),w?.room===g.name?w:null),b?.(f)}}}}var ze=1584192,_n=793643,an=5203577,wi=8625069,Rn=14872306,ri=14871528,en=1215894,Zr=5435343,ii=14721098,jr=4423343,Yn=-90,Oe=215,nu=65,Ys=745;function Sd(i,e){let{group:t,box:n,batchMarks:r,phantom:s,display:o,cyl:a}=e,l=t(i,Qt,0,ht);n(l,13162197,855,we-.9,110.5,900,2,1051,0,"floor");let c=t(l);n(c,15069167,855,202,110.5,900,8,1051);let u=Md(i,e,Ca),d=Ca(l,e,844,469,5729702,-2.85),p=new _;n(c,ri,1085,35,-415,680,330,8),n(c,9812154,1085,-89,-415,680,81,12);for(let R of[636])n(c,ri,855,35,R,900,330,8),n(c,9812154,855,-89,R,900,81,12),n(c,en,855,-49,R,900,5,13),n(c,ze,855,we+6,R,900,12,14);n(c,ri,1305,35,110.5,8,330,1051),n(c,ri,1025,35,nu,560,330,9),n(c,10534080,1025,-90,nu,560,80,14),n(c,Rn,1025,-48,nu,560,4,15);function f(R,T,B){let j=(T+B)/2,G=B-T;n(c,ri,R,35,j,8,330,G),n(c,9156025,R,-89,j,10,81,G),n(c,Rn,R,-48,j,13,5,G),n(c,ze,R,-124,j,14,11,G),n(c,an,R,174,j,10,11,G)}f(416,-415,127.5),f(416,297.5,636),f(Ys,-415,-190),f(Ys,10,115),f(Ys,315,636);for(let[R,T,B,j]of[[416,212.5,170,en],[Ys,Yn,200,ii],[Ys,Oe,200,jr]]){n(c,ri,R,147,T,8,106,B),n(c,ze,R,96,T,14,10,B+14),n(c,j,R,116,T,14,25,B+14);for(let G of[-1,1])n(c,ze,R,-18,T+G*B/2,14,222,9),n(c,j,R,-18,T+G*B/2,15,222,3)}n(c,ze,738,24,61,7,93,99),n(c,ze,738,90,61,7,31,99),n(c,1410174,734,90,19,2,18,6),n(c,1410174,553,we+.22,-254,6,.18,322);for(let[R,T]of[[52,ii],[24,jr],[-4,en]])n(c,T,734,R,19,2,18,6);for(let[R,T,B]of[[547,Yn,ii],[580,Oe,jr]])n(c,B,R,we+.22,(T+164)/2,6,.18,Math.abs(T-164)+6),n(c,B,(R+928)/2,we+.22,T,928-R,.18,6),n(c,B,925,we+.22,T,5,.18,38);n(c,en,492,we+.22,187,174,.18,6);for(let R=0;R<8;R++){let T=-350+R*133;n(c,wi,855,197,T,900,2,1.2);for(let B of[575,882,1163])n(c,wi,B,196,T,67,4,84),n(c,16777215,B,193,T,62,3,78,0,"fixture")}for(let R of[450,705,982,1240])n(c,wi,R,197,110,1.2,2,1051);Ta(c,n,1295,477,260);for(let R=0;R<4;R++){let T=840+R*115;n(c,14861988,T,-86,603,114,83,52),n(c,Rn,T,-43,602,115,4,56);for(let B of[-1,1])n(c,13015150,T+B*28,-86,576,55,79,2),n(c,ze,T+B*7,-68,574,2,15,3)}r(c,0),Si(l,e,1010,49,626,Math.PI,335);let h=t(l);n(h,ze,751,42,459,4,97,178),n(h,12094564,754,42,459,3,91,172);for(let[R,T]of[Rn,16772538,13430258,Rn].entries()){let B=399+R*40,j=R%2?49:36;n(h,T,756,j,B,1,48,33),n(h,en,757,j+17,B,1,4,27);for(let G=0;G<5;G++)n(h,wi,757,j+9-G*5,B+G%2*3,1,1,26-G%2*6);n(h,ze,758,j+24,B,3,5,7)}r(h,0),Si(l,e,1138,54,-404,0,195),Si(l,e,570,27,624,Math.PI,236),$r(l,e,1243,558),$r(l,e,476,570),$r(l,e,1248,-355),wt(l,[["< 04 TO 07",733,90,66,1.28],["02  STORAGE",737,116,Yn,1.86],["03  CONTROL",737,116,Oe,1.86],["< STORAGE",733,52,67,1.35],["CONTROL >",733,24,67,1.35],["01 VAULT",733,-4,67,1.35]]);let m=t(l,260,0,0),g=t(m);for(let R of[-181,Yn,1]){n(g,3690594,1031,2,R,12,259,89);for(let T of[-109,-64,-18,43,99])if(n(g,wi,997,T,R,77,4,88),n(g,ze,957,T,R,3,5,88),T===-109)for(let B of[-20,20])n(g,T===43?4217193:an,995,T+18,R+B,55,31,37),n(g,ze,967,T+23,R+B,2,3,37),n(g,Rn,966,T+11,R+B,1,7,18),n(g,T===43?ii:en,965,T+11,R+B-5,1,7,6),n(g,_n,966,T+22,R+B,2,5,12);for(let T of[-1,1])n(g,ze,958,-13,R+T*43,5,232,4)}n(g,ze,1011,11,Yn,6,56,80),n(g,en,1007,14,Yn,3,2,77),n(g,ii,957,-18,Yn,4,9,82),n(g,_n,983,-15.5,Yn,31,2,36),n(g,ii,983,-14.4,Yn,17,.5,17),n(g,Rn,972,40,Yn,26,2,69);for(let R of[550,631,712]){n(g,wi,R,-9,-378,78,240,66);for(let T of[-345,-342])n(g,T===-345?ze:an,R,-10,T,76,232,4);n(g,Rn,R,59,-339,49,12,2),n(g,_n,R+26,-14,-338,4,30,4);for(let T=0;T<4;T++)n(g,ze,R,-73-T*6,-339,45,2,2)}let x=[["BB  01",1005,26,Yn,1.63]],y={};for(let[R,{y:T,z:B,code:j}]of Object.entries(Kt)){let G=y[R]=t(m,983,T+4,B);G.name="bay-"+R;let P=T===43?en:T===-18?ii:jr;if(n(g,P,955,T,B,3,9,80),R==="bb"){s(G);continue}let D=R==="water"?39:T===43?25:22,ee=R==="slabs"||R==="water"?60:48;n(G,an,10,D/2-2,0,51,D,ee),n(G,ze,-16,D*.62,0,2,3,ee),n(G,_n,-17,D*.62,0,2,6,14);for(let se of[-1,1])n(G,Rn,-17,D*.62,se*(ee/2-6),2,7,4);n(G,P,-16,D*.24,0,2,4,ee-8),r(G,0),x.push([j,953,T,B,.97])}r(g,0),wt(m,x);let b=t(l,260,0,0);n(b,3298917,1036,12,Oe,10,285,280);for(let R=-6;R<=6;R++)n(b,6194834,1030,12,Oe+R*21,2,282,1);n(b,jr,1028,85,Oe,3,21,279),r(b,0);let v=t(l,1880,0,600);v.rotation.y=Math.PI;let S=t(v);n(S,ze,980,-57,Oe,105,8,218),n(S,Rn,978,-52,Oe,106,4,220);for(let R of[-1,1]){let T=Oe+R*84;n(S,an,985,-95,T,86,68,48);for(let B=0;B<3;B++)n(S,wi,941,-73-B*22,T,2,20,46),n(S,_n,939,-67-B*22,T,2,3,22)}for(let[R,T]of[[Oe,102],[Oe-88,65]])n(S,ze,985,-34,R,6,34,9),n(S,ze,980,-48,R,27,3,42),n(S,_n,973,0,R,9,66,T),n(S,1323841,968,0,R,2,59,T-6),n(S,en,966,17,R,2,2,T-7);for(let R=0;R<5;R++)n(S,an,966,6-R*6,Oe-89,2,2,44),n(S,jr,964,6-R*6,Oe-97+R*2,2,2,28+R*4);n(S,ze,945,-48,Oe,21,3,60);for(let R=0;R<5;R++)for(let T=0;T<13;T++)n(S,R===4?wi:an,937+R*3.7,-46,Oe-25+T*4.1,3,1.5,3.5);n(S,an,945,-48,Oe+47,22,2,21),n(S,Rn,945,-45,Oe+47,11,4,7),n(S,ze,957,-42,Oe+82,38,16,34),n(S,an,957,-32,Oe+82,37,4,32),n(S,_n,954,-29,Oe+82,23,3,19),r(S,0),wt(b,[["03  CONTROL",1026,85,Oe,2]]),wt(v,[["DOOR",964,23,Oe-88,1.15]]);let w=wt(v,[["LASER   MM",964,23,Oe,1.1]]),I=wt(v,[["DEPTH   CM",964,23,Oe,1.1]]),C=n(v,an,954,-26,Oe+82,17,4,13,0,"lit");a(v,16761937,957,-29,Oe+70,5,1);let F=a(v,16201539,957,-26,Oe+70,3.6,4,"y",4,"lit"),O=n(v,Zr,964,10,Oe-88,2,5,43,0,"lit"),z=t(v,964,-20,Oe);z.rotation.y=-Math.PI/2,z.scale.setScalar(3);let q=o(z);return(R,T,B,j)=>{u(j,B);let G=Ps(j.z),P=G?.z+120;if(l.visible=!G||j.x<=1005||(j.x-1005)*(-745-P)<=(P-j.z)*330,!!l.visible){d.userData.lookAtVisitor(p.copy(j).sub(l.position));for(let D in y)y[D].visible=Tn(R,D)==="shelf";O.userData.c=T?ii:Zr,C.userData.c=B.beamOn?16730169:B.enabled?ii:an,F.position.y=B.consoleStop?-28:-26,F.updateMatrixWorld(),w.visible=!B.water,I.visible=!!B.water,q(B.reading)}}}function wd(i,{group:e,box:t,batchMarks:n}){let r=e(i),s=e(i);t(r,12768469,537,we-.9,45,270,2,548,0,"floor");let o=e(r);t(o,15003631,537,202,45,270,8,548);for(let x of[-227,316])t(o,ri,536,35,x,267,330,6),t(o,9746875,536,-91,x,267,80,9),t(o,en,536,-48,x,267,6,10),t(o,ze,536,-124,x,267,11,11);for(let[x,y,b]of[[411,-227,127.5],[411,297.5,316],[660,-227,-202.5],[660,-32.5,316]]){let v=(y+b)/2,S=b-y;t(o,ri,x,35,v,9,330,S),t(o,9746875,x,-91,v,11,80,S),t(o,en,x,-48,v,12,6,S),t(o,ze,x,-124,v,13,11,S)}t(o,ri,411,150,212.5,9,98,170),t(o,ze,410,105,212.5,18,10,183);for(let x of[128,297])t(o,ze,410,-13,x,18,232,9);for(let x of[-159,-27,105,237])t(o,an,536,196,x,104,4,49),t(o,14219007,536,193,x,98,3,43,0,"fixture");t(o,en,535,we+.22,47,7,.2,335),t(o,en,468,we+.22,212.5,135,.2,7),t(o,en,601,we+.22,-117.5,129,.2,7),t(o,ze,651,34,212,6,39,132),t(o,ze,420,34,-117,7,39,134),n(o,0),wt(r,[["< EXIT",647,34,212,2.65],["< VAULT",425,34,-117,2.5,-1]]);let a=e(s),l=e(s),c=Ye.door.x,u=Ye.door.z;t(a,ri,c,150,u,12,99,174),t(a,ze,c,102,u,19,10,182);for(let x of[-1,1])t(a,ze,c,-14,u+x*85,21,234,8),t(a,_n,c+x*21,116,u,4,23,158),t(l,16499532,c+x*16,32,u+49,4,38,36),t(l,_n,c+x*16,32,u-19,4,38,99);n(a,0);let d=[],p=[];for(let x of[-1,1]){let y=c-19*x;p.push(["01 BEAM OFF",c-24*x,116,u,1.85,x]),d.push(["RADIATION",y,40,u-19,1.37,x],["RESTRICTED",y,24,u-19,1.37,x]);let b=[],v=(I,C)=>[y,32+C*Math.sin(I),u+49+x*C*Math.cos(I)];for(let I=0;I<48;I++){let C=I*Math.PI/24,F=(I+1)*Math.PI/24;b.push(...v(C,0),...v(C,2.5),...v(F,2.5)),!(I%16>=8)&&b.push(...v(C,4),...v(C,15),...v(F,15),...v(C,4),...v(F,15),...v(F,4))}let S=new ct;S.setAttribute("position",new Xe(b,3)),S.computeVertexNormals();let w=new Ct(S,null);w.userData={c:_n},l.add(w)}let f=e(s,c,-14,u);t(f,wi,0,0,0,14,232,170),t(f,en,0,-41,0,15,38,170),t(f,an,0,-94,0,15,44,170);let h=wt(s,p),m=wt(s,p.map(([,...x])=>["01 BEAM ON",...x]));m.userData.c=16737886,wt(l,d);let g=t(s,Zr,c,100,u,49,5,56,0,"lit");return(x,y,b)=>{r.visible=y||x,m.visible=!!b,h.visible=!b,g.userData.c=b?16730169:x?ii:Zr,f.position.z=u+(x?172:0),l.position.z=x?172:0}}function Ad(i,{group:e,box:t,cyl:n,mesh:r,batchMarks:s}){let o=e(i),a=e(o);for(let{x:p,y:f,z:h,pitch:m,yaw:g}of ma){let x=e(a,p,f,h);x.rotation.set(m,-g,0,"YXZ"),t(x,Rn,0,0,15,15,13,19,2),n(x,_n,0,0,4,5,8,"z"),n(x,an,0,0,1,3,1,"z");let y=x.localToWorld(new _(0,0,15));n(a,_n,y.x,(209+y.y)/2,y.z,2,209-y.y)}s(a,0);let l=Ca(o,{group:e,box:t,cyl:n,mesh:r,batchMarks:s},...Gs,1551528,-.65);l.name="vault-assistant";let c=[];for(let p of[-1,1]){let f=e(o,p<0?-455:395,68,4);p<0&&(f.rotation.y=Math.PI),t(f,_n,0,0,0,6,28,104);let h=t(f,Zr,-3.2,10,0,1,3,98,0,"lit"),m=wt(f,[["BEAM ON",-3.5,-2,0,1.9]]),g=wt(f,[["BEAM OFF",-3.5,-2,0,1.9]]);m.name="vault-warning",m.userData.c=16741208,c.push({light:h,on:m,off:g})}let u=e(o);n(u,16761937,-68,-28,128,5.2,2,"z");let d=n(u,16201539,-68,-28,130,3.5,3,"z",4,"lit");return(p,f,h)=>{o.visible=f,l.visible=!!h.staffInside,u.rotation.y=p.rot*Math.PI/180,d.position.z=h.vaultStop?129:130;for(let{light:m,on:g,off:x}of c)g.visible=!!h.beamOn,x.visible=!g.visible,m.userData.c=g.visible?16730169:Zr}}function Ed(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new ct,c=0;for(let u=0;u<i.length;++u){let d=i[u],p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,d=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let h=0;h<f.count;++h)d.push(f.getX(h)+u);u+=i[p].attributes.position.count}l.setIndex(d)}for(let u in s){let d=Td(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<d;++p){let f=[];for(let m=0;m<o[u].length;++m)f.push(o[u][m][p]);let h=Td(f);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(h)}}return l}function Td(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new jt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let p=0,f=u.count;p<f;p++)for(let h=0;h<t;h++){let m=u.getComponent(p,h);a.setComponent(p+d,h,m)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var $s=new _;function Pn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;$s.copy(e),$s[n]=0,$s.normalize();let c=.5*o/(o+a),u=1-$s.angleTo(i)/l;return Math.sign($s[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Pa=class i extends nr{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new _,c=new _,u=new _(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,h=d.length/6,m=new _,g=.5/o;for(let x=0,y=0;x<d.length;x+=3,y+=2)switch(l.fromArray(d,x),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),d[x+0]=u.x*Math.sign(l.x)+c.x*s,d[x+1]=u.y*Math.sign(l.y)+c.y*s,d[x+2]=u.z*Math.sign(l.z)+c.z*s,p[x+0]=c.x,p[x+1]=c.y,p[x+2]=c.z,Math.floor(x/h)){case 0:m.set(1,0,0),f[y+0]=Pn(m,c,"z","y",s,n),f[y+1]=1-Pn(m,c,"y","z",s,t);break;case 1:m.set(-1,0,0),f[y+0]=1-Pn(m,c,"z","y",s,n),f[y+1]=1-Pn(m,c,"y","z",s,t);break;case 2:m.set(0,1,0),f[y+0]=1-Pn(m,c,"x","z",s,e),f[y+1]=Pn(m,c,"z","x",s,n);break;case 3:m.set(0,-1,0),f[y+0]=1-Pn(m,c,"x","z",s,e),f[y+1]=1-Pn(m,c,"z","x",s,n);break;case 4:m.set(0,0,1),f[y+0]=1-Pn(m,c,"x","y",s,e),f[y+1]=1-Pn(m,c,"y","x",s,t);break;case 5:m.set(0,0,-1),f[y+0]=Pn(m,c,"x","y",s,e),f[y+1]=1-Pn(m,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var lt=15068402,Ve=10202811,pt=6583682,ye=2635847,mt=1055526,Xt=1478299,pr=5373935,Ia=Math.PI,Wi=Ia/2,iu=new Map;function Te(i,e=0,t=0,n=0){let r=new Fr;return i.add(r),r.position.set(e,t,n),r}function Ai(i,e,t,n,r,s,o,a){let l=e+":"+t;iu.has(l)||iu.set(l,e==="cyl"?new gs(...t):e==="round"?new Pa(...t):e==="box"?new nr(...t):e==="sphere"?new ys(...t):new _s(...t));let c=new Ct(iu.get(l),null);return c.userData={c:n,tag:a},i.add(c),c.position.set(r,s,o),c}function E(i,e,t,n,r,s,o,a,l=0,c){return Ai(i,l?"round":"box",l?[s,o,a,l>=5?3:1,l]:[s,o,a],e,t,n,r,c)}function pe(i,e,t,n,r,s,o,a="y",l=s,c){let u=Ai(i,"cyl",[l,s,o,s>18?64:24],e,t,n,r,c);return a==="z"&&(u.rotation.x=Wi),a==="x"&&(u.rotation.z=-Wi),u}function su(i,e,t,n,r,s,o,a="z"){let l=Ai(i,"torus",[s,o,8,80],e,t,n,r);return a==="y"&&(l.rotation.x=Wi),l}var js=(i,e)=>{i.matrixAutoUpdate=!1,i.matrix.copy(e),i.matrixWorldNeedsUpdate=!0};function $n(i,e){let t=new Map;for(let n of i.children.slice(e))n.updateMatrixWorld(!0),n.traverse(r=>{if(!r.isMesh)return;let{c:s,tag:o}=r.userData,a=s+(o??"")+(r.geometry.index?"i":"v");t.has(a)||t.set(a,{c:s,tag:o,parts:[]}),t.get(a).parts.push(r.geometry.clone().deleteAttribute("uv").applyMatrix4(r.matrixWorld))}),n.removeFromParent();for(let{c:n,tag:r,parts:s}of t.values()){let o=new Ct(Ed(s),null);o.userData={c:n,tag:r},i.add(o)}}function Q0(i){E(i,10072250,-30,we-1,97,880,2,975,0,"floor");let e=Te(i);E(e,15134708,-30,212,97,872,8,968);for(let a=-4;a<=3;a++){E(e,pt,a*108,207,97,1,2,968),E(e,pt,-30,207,97+a*108,872,2,1);for(let l of[-224,-10,204,418])E(e,Ve,a*108+45,206,l,42,3,95),E(e,16777215,a*108+45,204,l,38,2,91,0,"fixture")}$n(e,0);let t,n,r,s=[];for(let a=0;a<4;a++){let l=Te(i);l.rotation.y=a*Wi;let c=[385,465,580,405][a];s.push([l,c]),a===3?(E(l,2569800,-186.25,55,-c-3,627.5,420,5),E(l,2569800,448.75,55,-c-3,302.5,420,5)):E(l,2569800,0,55,-c-3,1250,420,5);for(let u=-7;u<=7;u++){let d=u*85;if(a===3&&(u===2||u===3)){E(l,11584978,d,166,-c,85,120,1);continue}E(l,12767962,d,53,-c,84.4,350,1),E(l,8232365,d,-70,-c+1,84.5,99,2),E(l,ye,d,-124,-c+2,85,11,3),E(l,11255499,d,151,-c+1,85,2,2),E(l,Ve,d,-19,-c+2,85,3,2),E(l,Xt,d,105,-c+1,85,5,1),Math.abs(u)%3===2&&(E(l,ye,d,55,-c+1,6,142,2),E(l,14744319,d,56,-c+2.1,2.8,136,.4,0,"lit"))}E(l,ye,0,184,-c+5,1160,10,8),E(l,16774105,0,181,-c+10,1160,4,3,0,"fixture");for(let u of[-85,85]){E(l,ye,u,125,-c+2,57,16,2);for(let d=-2;d<=2;d++)E(l,pt,u,125+d*3,-c+3,55,1,1);E(l,lt,u,-48,-c+3,26,10,2);for(let d=-1;d<=1;d++)E(l,ye,u+8*d,-48,-c+4,5,6,2)}if(a===0||a===2){for(let u of[-310,-255,-200]){E(l,2570054,u,-83,-c+29,55,92,54);for(let d of[-106,-72,-48])E(l,d===-48?Ve:7440797,u,d,-c+57,54,d===-106?42:22,2),E(l,mt,u,d+6,-c+59,23,2,3);E(l,lt,u,-35,-c+31,55,4,60),E(l,ye,u,40,-c+4,53,80,6),E(l,6785681,u,40,-c+9,52,78,5),E(l,Ve,u,8,-c+13,24,2,3)}for(let u=0;u<6;u++){let d=-302+u*6;E(l,Ve,d,-28,-c+36,5,12,19),E(l,u%2?Xt:ye,d,-26,-c+46,4,5,2)}E(l,16774105,-255,-2,-c+11,162,2,7,0,"fixture"),E(l,mt,-238,-31,-c+24,9,8,16),E(l,ye,-238,-8,-c+19,42,29,4),E(l,1520963,-238,-8,-c+22,39,26,2);for(let u=0;u<4;u++)E(l,Xt,-248+u*2,-2-u*4,-c+24,12+u*4,1,1)}$n(l,0),a===3&&Si(l,{box:E,cyl:pe,group:Te,batchMarks:$n},-233,41,-c+10,0,212),a===3&&(r=Te(l),E(r,mt,212.5,-12,-c+1,172,236,2),E(r,Ve,212.5,108,-c+5,185,9,12),t=Te(r,0,0,-c+9),E(t,ye,212.5,-12,0,170,232,8),E(t,9151925,212.5,-10,5,165,220,2),E(t,Xt,212.5,42,7,165,10,2),E(t,pt,212.5,-97,7,165,46,2),E(t,mt,145,-13,9,5,42,5,1),E(r,ye,212.5,123,-c+4,48,14,8),n=E(r,pr,212.5,123,-c+9,40,7,2,0,"lit")),E(l,mt,0,0,-c+3,12,23,5,1),E(l,4784025,0,0,-c+6,6,1.2,1,0,"lit"),E(l,4784025,0,0,-c+6,1.2,6,1,0,"lit")}pe(i,2635847,0,we+.2,0,178,.6),pe(i,6781320,0,we+.55,0,176,.4),pe(i,5333362,0,we+.8,0,173,.3);for(let a of[132,133,164,170])su(i,a===133?Ve:ye,0,we+1,0,a,.26,"y");let o=i.children.length;for(let a=0;a<120;a++){let l=Te(i);l.rotation.y=a*Ia/60,E(l,a%5?pt:Ve,0,we+1.1,167,.45,.1,a%5?1.7:4)}return $n(i,o),(a,l,c)=>{r.visible=!c,e.visible=a.y<203&&(c||a.x>-465&&a.x<405&&a.z>-385&&a.z<580);for(let[u,d]of s)u.visible=a.x*Math.sin(u.rotation.y)+a.z*Math.cos(u.rotation.y)>-d;t.position.x=l?172:0,n.userData.c=l?16759908:pr}}function eg(i){let e=Te(i);E(e,ye,0,-119,-156,171,20,118,6),E(e,Ve,0,-45,-162,164,142,98,16),E(e,lt,0,0,-175,155,194,81,24);for(let h of[-1,1]){E(e,pt,h*80,-62,-162,5,70,69,2);for(let m=0;m<12;m++)E(e,ye,h*83,-90+m*3,-160,1,1.2,49)}pe(e,ye,0,0,-132,105,31,"z");let t=Te(i);pe(t,pt,0,0,-111,112,30,"z",115),pe(t,lt,0,0,-93,115,9,"z",114),pe(t,Ve,0,0,-87,114,4,"z",111),pe(t,lt,0,0,-83,111,5,"z",106),pe(t,ye,0,0,-80,93,2,"z"),su(t,3658959,0,0,-78.6,92,1),pe(t,5532025,0,0,-78,89,3,"z",87),pe(t,3557720,0,0,-76,79,3,"z"),pe(t,2176067,0,0,-74,60,3,"z"),su(t,pt,0,0,-72,53,.6);let n=t.children.length;for(let h=0;h<72;h++){let m=Te(t);m.rotation.z=h*Ia/36,E(m,h%3?Ve:ye,0,100,-80.1,h%3?.43:1,.5+(h%3?2:5),1)}$n(t,n),E(t,Ve,0,-86,-75,74,38,27,10),E(t,lt,0,-84,-70,67,35,28,8),E(t,pt,0,-85,-55,45,12,3,1);for(let h=-1;h<=1;h++)E(t,mt,0,-85+h*3,-53,39,1,1);E(t,Ve,0,73,-60,78,81,52,15),E(t,lt,0,93,-38,80,53,130,15),E(t,12109777,0,83,-22,81,39,100,12),E(t,ye,0,79,-23,79,36,96,10),E(t,lt,0,98,-13,82,42,102,14),E(t,lt,0,90,1,82,52,78,14),E(t,Ve,0,83,1,83,40,79,12),E(t,lt,0,85,2,83.4,38,79,12),E(t,ye,0,89,40.8,49,20,3,1.4),E(t,1187626,0,89,42.4,45,17,.7),E(t,pr,0,76.7,41.7,33,.9,.6,0,"lit");for(let h of[-1,1]){E(t,ye,h*41.6,87,1,1.5,17,34,.7),E(t,Xt,h*42.45,87,1,.4,14,31);for(let m=0;m<7;m++)E(t,Ve,h*42.7,87,-10+m*3.3,.4,9,.65);for(let m=0;m<10;m++)E(t,pt,h*40,96,-47+m*2,.7,11,.85);pe(t,ye,h*30,84,40,2,2,"z")}let r=[-10.4,10.4].map(h=>{let m=Te(t,h,80,41);return m.scale.setScalar(1.72),ou(m)}),s=Te(t,0,0,43.2);s.rotation.y=Wi,wt(s,[["G",0,95,-15,.67],["C",0,95,5,.67]]),E(t,pt,0,89,43,.6,12,.5);for(let h of[-19,2])E(t,Xt,h+10,95,43,6,1,.5,0,"lit"),pe(t,pr,h+16,92,43,.8,.3,"z",.8,"lit");pe(t,ye,0,67,0,34,8,"y",38),pe(t,Ve,0,63,0,33,4);let o=t.children.slice(t.children.findIndex(h=>h.position.y===73)),a=Te(i);pe(a,lt,0,58,0,30,8,"y",33),pe(a,pt,0,53,0,28,3),pe(a,mt,0,50,0,26,4),pe(a,9149604,0,48,0,22,1),E(a,mt,0,47.3,0,21,.8,21);let l=a.children.length;for(let h=0;h<36;h++){let m=Te(a);m.rotation.y=h*Ia/18,E(m,h===0?Xt:pt,0,57,31.5,h===0?2.7:.65,h%3?2:5,1)}$n(a,l);let c=E(a,16772527,0,46.8,0,5,.2,5,0,"lit"),u=Te(i),d=["y1","y2","x1","x2"].map((h,m)=>{let g=m>1,x=g?36:29,y=m%2?1:-1,b=E(u,g?7639464:11848413,0,100-x,0,g?12:32,5,g?32:12,.3);return v=>{b.position[g?"x":"z"]=(g?1:-1)*(v[h]*x/100+y*6)}}),p=St.flatMap(([h,m],g)=>[0,1].map(x=>{let y=E(u,x?6998978:13940862,0,57,-(h+m)*.215,12,5,(m-h)*.43-.015);return b=>{y.position.x=b.leaves[g][x]*.43+(x?6:-6)}}));function f(h){r[0](h.g),r[1](h.c),a.visible=!h.cut;for(let m of o)m.visible=!h.cut;if(u.visible=!!h.cut,h.cut){js(u,Rt(h));for(let m of[...d,...p])m(h)}}return{g:t,col:a,lamp:c,cut:f}}function ru(i,e){let t=e==="tube",n=e==="mv",r=Te(i);r.rotation.z=n?0:t?-Wi:Wi;let s=t?100:50;E(r,pt,0,-75,-71,28,31,18,5);let o=Te(r);E(o,ye,0,-78,-46,13,15,54,4),E(o,Ve,0,-78,-49,15,16,42,3);let a=Te(r);return E(a,lt,0,-78,-22,12,12,49,3),pe(a,pt,0,-78,-4,9,15,"x"),pe(a,ye,0,-78,-4,6,16,"x"),E(a,Ve,0,(-78-s)/2,-4,11,Math.abs(78-s),11,3),t?(E(a,lt,0,-107,0,34,24,37,7),E(a,ye,0,-95,0,26,6,24,2),pe(a,pt,0,-91,0,9,5),E(a,mt,0,-88,0,12,2,12)):(E(a,pt,0,-57,0,51,9,47,4),E(a,lt,0,-53.5,0,55,7,51,3),E(a,mt,0,-50,0,47,.5,43),E(a,3754844,0,-49.7,0,44,.3,40),E(a,Xt,0,-53,25.5,26,1.4,.5)),l=>{a.position.z=-49*(1-l),o.position.z=-21*(1-l),a.position.y=(t?9:-14)*(1-l)}}function ou(i){let e=new ct,t=new jt(new Float32Array(522),3).setUsage(mi),n=new jt(new Float32Array(t.array.length),3);for(let a=0;a<n.count;a++)n.setZ(a,1);e.setAttribute("position",t),e.setAttribute("normal",n);let r=new Ct(e,null);r.userData={c:pr,tag:"lit"},r.position.set(0,5,2.72),i.add(r);let s=[[0,2,1.8,.36],[.86,1,.36,1.9],[.86,-1,.36,1.9],[0,-2,1.8,.36],[-.86,-1,.36,1.9],[-.86,1,.36,1.9],[0,0,1.8,.36]],o=[63,6,91,79,102,109,125,7,127,111];return a=>{let l=Number.isFinite(a)?a.toFixed(a>=999.95?0:1):"";if(r.name===l)return;r.name=l,t.array.fill(0);let c=0;function u(d,p,f,h){for(let[m,g]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])t.setXYZ(c++,d+m*f/2,p+g*h/2,0)}if(l){let d=l.replace(".","").padStart(4);for(let p=0;p<4;p++){let f=[-4.2,-1.6,1,4.2][p];s.forEach(([h,m,g,x],y)=>{o[d[p]]&1<<y&&u(f+h,m,g,x)})}l.includes(".")&&u(2.6,-2,.53,.53)}t.needsUpdate=!0}}function tg(i){let[e,t,n]=dr;E(i,ye,(e-25)/2,-99,n,-25-e,5,7),pe(i,Ve,e,-60,n,1.9,82),pe(i,ye,e,-26,n,2.7,14);let r=Te(i);E(r,ye,0,0,0,15,24,4,1.5),E(r,4413803,0,0,1.85,13.8,22.5,1,.45),E(r,mt,0,5,2.4,11.8,8,.4);for(let s of[-1,1])E(r,Xt,s*3,-3,2.6,5,4.2,.8),E(r,lt,s*3,-3,3.05,2.5,.45,.12);return E(r,lt,3,-3,3.05,.45,2.5,.12),E(r,pr,0,-8,2.6,10.5,2,.6),$n(r,2),r.position.set(e,t,n),r.rotation.set(-.55,-1.05,0,"YXZ"),ou(r)}function ng(i){let e=Te(i),t=Te(e),n=Te(i),r=tg(e);pe(e,ye,0,-126,115,40,6),E(e,Ve,0,-119,115,64,13,71,6),E(e,lt,0,-99,115,54,38,57,8),E(e,pt,0,-80,115,51,5,54,2);let s=E(e,8821417,0,0,115,43,1,47);E(t,ye,0,-25,115,47,24,56,4),E(t,lt,0,-18,115,56,21,68,6),E(t,pt,0,-8,115,51,6,65,2);for(let c of[-1,1]){E(t,ye,c*28,-17,115,2,10,41,.9),E(t,Xt,c*29,-17,115,.8,7,19);for(let u=0;u<4;u++)E(t,Ve,c*29.2,-17,126+u*2,.85,3,.8)}E(n,1121319,0,-2.6,52,52,4.8,228,1.7),E(n,3294034,0,-.45,52,51.8,.9,227,.4);let o=Te(n),a=Te(n);for(let c of[-1,1]){for(let u of ur)E(o,Ve,c*24,.06,u,2.7,.08,.5);E(a,16758094,c*24,.25,0,4.2,.4,1.8)}$n(o,0),$n(a,0);for(let c of[-1,1]){E(n,Ve,c*26,-2,77,.25,1.4,170);for(let u=0;u<16;u++)E(n,mt,c*26.2,-2,5+u*10,.3,1,2.8);E(n,Xt,c*24,.01,58,.3,.05,204)}function l(c){e.rotation.y=c.rot*re,t.position.y=c.z,s.scale.y=c.z+65,s.position.y=-80+s.scale.y/2,a.visible=ot(c)&&ur.includes(-c.objects.water.y),a.visible&&(a.position.z=-c.objects.water.y),js(n,Vn(c))}return{updateTable:l,indicate:r}}function ig(i){let e=Te(i);E(e,Ve,15,33,0,2.5,2,43),E(e,ye,15,17,0,1,32,1),E(e,pt,15,17,21.5,1.2,34,.7);let t=Te(e,15);E(t,Xt,0,0,0,3,1.3,2),E(t,Ve,-3.5,0,0,7,.6,.7),pe(t,Xt,-7.4,0,0,.7,1,"x"),E(t,16763507,1,0,22,3.4,.5,.6),E(e,ye,15,35,19,9,5,5,.45),E(e,mt,14,35,21.54,5,2.6,.12);let n=E(e,pt,14,35,21.64,4,.65,.12);pe(e,Ve,18,35,21.6,.75,.4,"z");let r=Te(e),s=pe(r,mt,16,0,0,.25,1),o=new ir([[16,34,0],[16,36,3],[16,36,10],[17,39,17],[18,39,23],[18,35.5,24.5],[18,35,22.5]].map(l=>new _(...l))),a=new Ct(new Ur(o,24,.25,6),null);return a.userData={c:mt},r.add(a),pe(r,Xt,18,35,22.3,.45,1.6,"z"),l=>{let{water:c,chamber:u}=l.objects;if(e.visible=ot(l),!e.visible||(t.visible=!!u?.mounted,r.visible=t.visible&&u.connected,n.userData.c=r.visible?pr:16756307,!t.visible))return;let d=u.h+Ue.chamber[4]-c.h;t.position.y=d,s.position.y=(34+d)/2,s.scale.y=34-d}}function rg(i){let e=new ct,t=new jt(new Float32Array(144),3).setUsage(mi);e.setAttribute("position",t);let n=new Ct(e,null);n.userData={c:4375779,tag:"water"},i.add(n);let r;return s=>{if(n.visible=tt(s)&&qe(s)>0,!n.visible)return;let o=s.objects.water,a=[o.fill,o.riseX,o.riseY].join();if(a===r)return;r=a;let l=Qu(o),c=l.map(f=>[f.x,Dt+f.h,f.z]),u=l.map(f=>[f.x,Dt,f.z]),d=0,p=(f,h,m)=>{t.setXYZ(d++,...f),t.setXYZ(d++,...h),t.setXYZ(d++,...m)};for(let f=0;f<l.length;f++){let h=(f+1)%l.length;f>=2&&(p(c[0],c[f-1],c[f]),p(u[0],u[f],u[f-1])),p(u[f],u[h],c[h]),p(u[f],c[h],c[f])}for(;d<t.count;)t.setXYZ(d++,...u[0]);t.needsUpdate=!0,e.computeVertexNormals(),e.attributes.normal.setUsage(mi)}}function sg(i){let e=Te(i),t=Te(e,...jo);Ai(t,"cyl",[3.7,3.7,1,48],ye,0,-.6,0),Ai(t,"cyl",[3.2,3.2,.15,48],10145651,0,-.05,0),pe(t,mt,0,.04,0,1,.06),pe(t,10145651,0,.075,0,.89,.025);for(let s of[-1,1])E(t,ye,s*2.5,.05,0,1.4,.04,.065),E(t,ye,0,.05,s*2.5,.065,.04,1.4);let n=Ai(t,"sphere",[.7,24,12],16318418,0,.11,0);n.scale.y=.32;let r=[];for(let s of[-20,20])for(let o of[-20,20]){let a=pe(e,ye,s,0,o,.95,1);r.push(a)}return s=>{if(e.visible=ot(s),!e.visible)return;let o=s.objects.water;n.position.x=.55*o.riseX,n.position.z=-.55*o.riseY;let a=or(o);for(let l of r){let{x:c,z:u}=l.position,d=Dt-(Dt+c*a.x+u*a.z)/a.y;l.scale.y=.45-d,l.position.y=d+l.scale.y/2}}}function og(i){let e=Te(i),t=12355071;E(e,ye,-20.7,32,0,2.6,1.9,2.8),E(e,Ve,-20.7,33.7,0,1.3,3.6,1.6);let n=pe(e,ye,0,Hr,0,.26,1,"x"),r=Te(e,0,Hr);pe(r,lt,-1.35,0,0,.43,1.8,"x"),pe(r,t,-2.25,0,0,.48,.4,"x"),Ai(r,"sphere",[.65,16,10],t,0,0,0,"lit"),pe(e,mt,-21.55,Hr,0,.42,.6,"x");let s=Te(e);pe(s,t,-22.4,Hr,0,.52,1.4,"x");let o=new ir([[-23,35,0],[-25,34,0],[-25,29,0],[-23,29,0],[-22,32,0]].map(l=>new _(...l))),a=new Ct(new Ur(o,16,.21,6),null);return a.userData={c:mt},s.add(a),l=>{let c=l.objects.water?.detector;e.visible=!!c,c&&(e.position.z=-c.y,r.position.x=c.x,n.scale.y=c.x+20.7,n.position.x=(c.x-20.7)/2,s.visible=c.connected)}}function Cd(i){E(i,9284284,0,5,0,10,10,10,.4,"glass"),Ai(i,"sphere",[.45,16,12],11582148,0,5,0);for(let e=0;e<2;e++){let t=Te(i,0,5,0);t.rotation.y=e*Wi,E(t,ye,0,0,5,.07,9,.05),E(t,ye,0,0,5,9,.07,.05)}}function ag(i){let e={};for(let f in Ue)e[f]=Te(i);let{slabs:t,bb:n,chamber:r,water:s,ruler:o}=e;for(let f=0;f<5;f++)E(t,f%2?13031906:15265521,0,1+f*2,0,30,1.99,30,.19,"target"),E(t,Xt,0,1+f*2,15,.3,1.8,.08);Cd(n);let a=E(s,lt,0,.5,0,42,1,42),l=sg(s),c=rg(s),u=ig(s),d=og(s),p=E(s,4375779,0,Ue.water[4]-et/2,0,ei,et,ei,0,"water");for(let f of[-1,1]){E(s,Ve,f*20.8,16.3,f*20.8,.6,31.4,.6),E(s,Ve,f*20.8,16.3,-f*20.8,.6,31.4,.6),E(s,lt,f*20.8,31.7,0,.6,.6,42),E(s,lt,0,31.7,f*20.8,42,.6,.6);for(let h=0;h<30;h++)E(s,mt,18,1+h,f*20.55,h%5?.7:1.5,.12,.1)}pe(r,mt,0,.4,0,.32,4,"x"),pe(r,lt,5,.4,0,.4,6,"x"),pe(r,Xt,2,.4,0,.42,.5,"x"),pe(r,ye,11.5,.4,0,.16,7,"x"),E(o,16764513,0,.15,0,30,.3,3,0,"target");for(let f=0;f<301;f++)E(o,mt,-15+f*.1,.31,-1,.034,.025,f%10?f%5?.5:.8:1.5);return $n(o,1),f=>{let h=qe(f);a.scale.y=ot(f)?.55:1,a.position.y=Dt-a.scale.y/2,l(f),c(f),p.visible=h>0&&!tt(f),p.scale.y=h/et,p.position.y=1+h/2,u(f),d(f);for(let m in e)e[m].visible=!!f.objects[m],f.objects[m]&&js(e[m],Ht(f,m))}}function Rd(){let i=new Fr,e=Te(i),t={group:Te,box:E,cyl:pe,mesh:Ai,batchMarks:$n,phantom:Cd,display:ou},n=Te(i),r=Ad(e,t),s=wd(n,t),o=Te(i),a=Sd(o,t);o.updateMatrixWorld(!0);let l=Q0(e),{g:c,col:u,lamp:d,cut:p}=eg(e),f=ru(c,"mv"),h=ru(c,"tube"),m=ru(c,"panel"),g=Te(e),{updateTable:x,indicate:y}=ng(g),b=ag(g);return{root:i,setup:g,indicate:y,update(v,S,w,I,C=!1,F=!1,O={}){let z=S.x<yt,q=F&&C&&gf(S);e.visible=!F||z||q,n.visible=F,o.visible=F&&(!z||q),F&&(s(C,z,O.beamOn),o.visible&&a(O.inventory??v,C,O,S),n.updateMatrixWorld()),e.visible&&(l(S,C,F),r(v,F,O),p(v),js(c,Nr(v)),js(u,Rt(v)),d.visible=v.light,d.scale.set((v.x2-v.x1)*.532/5,1,(v.y2-v.y1)*.532/5),d.position.set((v.x2+v.x1)*.266,46.8,-(v.y2+v.y1)*.266),f(w),h(I),m(I),x(v),b(v),e.updateMatrixWorld(!0))}}}var si=(...i)=>new _(...i),Pd={floor:1,lit:2,water:3,glass:4,target:5,fixture:6},La=i=>Math.max(0,Math.min(1,i));function au(i,e,t){let n=i.getContext("2d"),r=t??Rd(),s=new ps(33,1,1,2400),o=document.createElement("canvas");t||(o.id="vaultGL",o.setAttribute("aria-hidden","true"),i.before(o));let a=new Set;r.root.traverse(U=>{U.isMesh&&a.add(U.geometry)});let l={lighting:1,geometries:a.size,profile:"standard",enabled:!1},c=null,u=!1;function d(){u=!0,c=null,p("cpu"),e()}function p(U){l.gpu=null;let V=U==="smooth";if(U!=="cpu"&&!u&&c?.smooth!==V){let xe=o.cloneNode(!1),J;try{if(J=xe.getContext("webgl2",{alpha:!1,antialias:V,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0}),!J)throw new Error("WebGL 2 unavailable");let ce=yd(J,r,Pd,l),ue=J.getContextAttributes().antialias;o.removeEventListener("webglcontextlost",d),o.replaceWith(xe),o=xe,o.addEventListener("webglcontextlost",d),c?.gl.getExtension("WEBGL_lose_context")?.loseContext(),c={...ce,gl:J,smooth:V,aa:ue}}catch(ce){J?.getExtension("WEBGL_lose_context")?.loseContext(),u=!c,console.warn("Unable to initialize requested WebGL mode.",ce)}}o.hidden=U==="cpu"||!c,i.dataset.renderer=o.hidden?"CPU":c.aa?"WebGL 2 + AA":"WebGL 2"}p(t?"cpu":"auto");let f,h,m,g,x,y,b,v,S,w,I=new Float32Array(3e4),C=new Le,F,O=s.position;function z(U,V){if(!(U===h&&V===m&&(o.hidden?w:!w))){if(h=i.width=U,m=i.height=V,!o.hidden){o.width=U,o.height=V,w=S=f=x=b=v=y=null;return}w=n.createImageData(U,V),S=w.data,f=new Uint8Array(U*V),x=new Float32Array(U*V),b=new Uint32Array(U*V),v=new Uint8Array(U*V),y=new Float32Array(U*V)}}let q=s.matrixWorldInverse;function R(U){let{position:V,normal:xe}=U.geometry.attributes,J=U.geometry.index?.array;l.calls++,l.triangles+=(J?.length??V.count)/3,I.length<V.count*4+8&&(I=new Float32Array(V.count*4+8));let ce=V.array,ue=xe.array,Z=U.matrixWorld.elements,he=C.multiplyMatrices(q,U.matrixWorld).elements,Re=U.userData.c,ie=Pd[U.userData.tag]||0,W=I;for(let ne=0,X=0;ne<ce.length;ne+=3,X+=4){let Q=ce[ne],ve=ce[ne+1],fe=ce[ne+2],te=-(he[2]*Q+he[6]*ve+he[10]*fe+he[14]);Math.abs(te)<1e-5&&(te=-1e-5),W[X]=h/2+g*(he[0]*Q+he[4]*ve+he[8]*fe+he[12])/te,W[X+1]=m/2-g*(he[1]*Q+he[5]*ve+he[9]*fe+he[13])/te,W[X+2]=1/te,Q=ue[ne],ve=ue[ne+1],fe=ue[ne+2];let $e=Z[0]*Q+Z[4]*ve+Z[8]*fe,Ge=Z[1]*Q+Z[5]*ve+Z[9]*fe,st=Z[2]*Q+Z[6]*ve+Z[10]*fe,Ie=1/(Math.sqrt($e*$e+Ge*Ge+st*st)||1);$e*=Ie,Ge*=Ie,st*=Ie;let Ke=Math.max(0,-.45*$e+.81*Ge+.37*st),We=Math.max(0,.7*$e+.44*Ge-.55*st),Mt=Math.max(0,-.65*$e+.62*Ge+.44*st);W[X+3]=ie===2?1:.7+.115*Ge+.35*Ke+.27*We+.26*Mt**20}let Me=J?J.length:V.count;for(let ne=0;ne<Me;ne+=3){let X=J?J[ne]*4:ne*4,Q=J?J[ne+1]*4:X+4,ve=J?J[ne+2]*4:Q+4;if(de(X)&&de(Q)&&de(ve))continue;let fe=X/4*3,te=Q/4*3,$e=ve/4*3,Ge=ce[te]-ce[fe],st=ce[te+1]-ce[fe+1],Ie=ce[te+2]-ce[fe+2],Ke=ce[$e]-ce[fe],We=ce[$e+1]-ce[fe+1],Mt=ce[$e+2]-ce[fe+2],qt=st*Mt-Ie*We,gt=Ie*Ke-Ge*Mt,Fn=Ge*We-st*Ke,Kn=Math.abs(Z[0]*qt+Z[4]*gt+Z[8]*Fn),Yt=Math.abs(Z[1]*qt+Z[5]*gt+Z[9]*Fn),nn=Math.abs(Z[2]*qt+Z[6]*gt+Z[10]*Fn),A=Kn>100*(Yt+nn)?1:Yt>100*(Kn+nn)?2:nn>100*(Kn+Yt)?3:0;if(!de(X)&&!de(Q)&&!de(ve)){De(X,Q,ve,A);continue}let k=[],K=V.count*4;for(let[ae,oe]of[[X,Q],[Q,ve],[ve,X]]){if(de(ae)||k.push(ae),de(ae)===de(oe))continue;let Be=1/W[ae+2],Lt=1/W[oe+2],At=(1-Be)/(Lt-Be);W[K]=W[ae]*Be*(1-At)+W[oe]*Lt*At,W[K+1]=W[ae+1]*Be*(1-At)+W[oe+1]*Lt*At,W[K+2]=1,W[K+3]=W[ae+3]*(1-At)+W[oe+3]*At,k.push(K),K+=4}for(let ae=2;ae<k.length;ae++)De(k[0],k[ae-1],k[ae],A)}function de(ne){return W[ne+2]<0||W[ne+2]>1}function De(ne,X,Q,ve){let fe=W[ne],te=W[ne+1],$e=W[X],Ge=W[X+1],st=W[Q],Ie=W[Q+1],Ke=(st-fe)*(Ge-te)-(Ie-te)*($e-fe);if(Ke<=1e-5)return;let We=Math.max(0,Math.ceil(Math.min(fe,$e,st))),Mt=Math.min(h-1,Math.max(fe,$e,st)),qt=Math.max(0,Math.ceil(Math.min(te,Ge,Ie))),gt=Math.min(m-1,Math.max(te,Ge,Ie));if(We>Mt||qt>gt)return;let Fn=(te-Ie)/Ke,Kn=(Ge-te)/Ke,Yt=(st-fe)/Ke,nn=(fe-$e)/Ke,A=W[ne+2],k=W[X+2]-A,K=W[Q+2]-A,ae=W[ne+3],oe=W[X+3]-ae,Be=W[Q+3]-ae;for(let Lt=qt;Lt<=gt;Lt++){let At=Fn*(We-fe)+Yt*(Lt-te),Ot=Kn*(We-fe)+nn*(Lt-te),bn=Lt*h+We;for(let Ne=We;Ne<=Mt;Ne++,bn++,At+=Fn,Ot+=Kn){if(At<-1e-5||Ot<-1e-5||At+Ot>1.00001)continue;let Tt=A+k*At+K*Ot;Tt<=x[bn]||(x[bn]=Tt,x!==j&&(f[bn]=ve,v[bn]=ie,y[bn]=ae+oe*At+Be*Ot,b[bn]=Re))}}}}let T=t?192:768,B,j;function G(U,V){if(B===U)return;B=U,j??=new Float32Array(T*T);let xe=[h,m,g,x,q];h=m=T,g=T/.42,x=j,j.fill(0),q=V,r.setup.traverseVisible(J=>{J.isMesh&&R(J)}),[h,m,g,x,q]=xe}function P(U,V){let xe=Es(U),{x:J,y:ce,z:ue}=O,Z=F,he=Rt(U).invert().elements,Re=ws(U),ie=Math.min(1.5,h/1e3),W=Math.max(1,Math.round(3*ie)),Me=Math.round(11*ie)||2,de=[W,-W,W*h,-W*h,Me,-Me,Me*h,-Me*h],De=Math.cos(U.rot*re),ne=Math.sin(U.rot*re);for(let X=0,Q=0;X<m;X++){let ve=(m/2-X)/g;for(let fe=0;fe<h;fe++,Q++){let te=Q*4,$e=x[Q];if(S[te+3]=255,!$e){S[te]=38,S[te+1]=51,S[te+2]=69;continue}let Ge=1/$e,st=(fe-h/2)/g,Ie=J+Ge*(Z[0]*st+Z[4]*ve-Z[8]),Ke=ce+Ge*(Z[1]*st+Z[5]*ve-Z[9]),We=ue+Ge*(Z[2]*st+Z[6]*ve-Z[10]),Mt=v[Q],qt=b[Q],gt=y[Q]*l.lighting,Fn=0;if(!V&&Mt!==2){for(let k=0;k<8;k++){let K=(x[Q+de[k]]-$e)*Ge*Ge;K>0&&K<60&&(Fn+=Math.min(1,K/(k<4?4:12))*(1-K/60))}gt*=1-Fn*.087}if(Ke<we+2){let k=Ie*De-We*ne,K=Ie*ne+We*De-114,ae=Ie*Ie*6e-5+(We+119)*(We+119)*1e-4,oe=(k*k+K*K)*26e-5;if(gt*=1-.54/(1+ae*ae)-.56/(1+oe*oe)-.14/(1+(k*k+K*K*.1)*32e-5),gt*=1-.1*La((Ie*Ie+We*We)/12e4),Mt===1){gt*=dd(Ie,We,ge.monitor.routes?.positions);let Be=Math.min(Math.abs(Ie-Math.round(Ie/60)*60),Math.abs(We-Math.round(We/60)*60));gt*=1-.095*La(1-Be/(.25+.9*Ge/g))}}let Kn=st*st+ve*ve;if(gt*=1-Math.min(.13,.065*Kn),Mt===6)gt=l.lighting;else if(Ke>148&&Ke<212){let k=La((Ke-148)/37);gt+=.21*l.lighting*k*k*(3-2*k)}let Yt=(qt>>16)*gt,nn=(qt>>8&255)*gt,A=(qt&255)*gt;if(Mt===2&&(Yt=qt>>16,nn=qt>>8&255,A=qt&255),Mt===3||Mt===4){let k=Mt===3?.56:.65;Yt+=k*74,nn+=k*36,A+=k*42}if(U.light){let k=je-(he[1]*Ie+he[5]*Ke+he[9]*We);if(k>54&&k<220){let K=(he[0]*Ie+he[4]*Ke+he[8]*We)*100/k,ae=-(he[2]*Ie+he[6]*Ke+he[10]*We)*100/k;if(K>=U.x1&&K<=U.x2&&ae>=U.y1&&ae<=U.y2&&j[Math.round(T*(.5-ae/42))*T+Math.round(T*(.5+K/42))]*(k-.23)<=1){let oe=Math.min(59,Math.floor(ae<-10?ae+20:ae<10?30+ae*2:ae+40));if(oe>=0&&K>=U.leaves[oe][0]&&K<=U.leaves[oe][1]){let Be=Math.min(Math.abs(K),Math.abs(ae))<Math.max(.05,.48*Ge/g)?.52:1;Yt=(Yt*.35+210)*Be,nn=(nn*.32+128)*Be,A=(A*.23+10)*Be}}}}if(U.laser&&Ie<=yi&&Ke>we+2&&Mt!==2){let k=f[Q],K=Math.min(k===1?1e3:Math.abs(Ie-xe.x),k===2?1e3:Math.abs(Ke-xe.y),k===3?1e3:Math.abs(We-xe.z)),ae=Math.max(.055,Ge/g);if(K<ae*5){let oe=La(1.22-K/ae),Be=.55/(1+2*(K/ae)**2);Yt=Yt*(1-.86*oe)+12*oe,nn+=200*(oe+Be),A=A*(1-.45*oe)+88*(oe+Be)}}S[te]=Yt,S[te+1]=nn,S[te+2]=A}}n.putImageData(w,0,0)}let D=new ms,ee=new Le;function se(U){let V=U.clone().applyMatrix4(s.matrixWorldInverse);return[h/2-g*V.x/V.z,m/2+g*V.y/V.z,-V.z]}function Ce(U,V,xe,J=1,ce=!1,ue=!1){let Z=xd(U,V,D.planes);if(!Z)return;let[he,Re,ie]=se(Z[0]),[W,Me,de]=se(Z[1]);if(!o.hidden&&!ue)return c.line(he,Re,ie,W,Me,de,xe,J,ce);let De=Math.min(2500,Math.ceil(Math.hypot(W-he,Me-Re)/2))||1;n.beginPath(),n.lineWidth=J,n.strokeStyle=xe;let ne=!1;for(let X=0;X<=De;X++){let Q=X/De,ve=he+(W-he)*Q,fe=Re+(Me-Re)*Q,te=(1-Q)/ie+Q/de,$e=ue||te*1.002>=x[Math.round(fe)*h+Math.round(ve)];$e&&ne?n.lineTo(ve,fe):n.moveTo(ve,fe),ne=$e}ce&&n.setLineDash([5,5]),n.stroke(),n.setLineDash([])}function He(U,V,xe,J){n.strokeStyle="#182631",n.lineWidth=2*xe,n.beginPath(),n.arc(U,V,6*xe,0,Math.PI*2),n.stroke(),n.fillStyle=J,n.beginPath(),n.arc(U,V,4.5*xe,0,Math.PI*2),n.fill()}function dt(U,V){if(U.laser){let{x:Re,y:ie,z:W}=Es(U);for(let[Me,de]of[[si(-405,ie,W),si(405,ie,W)],[si(Re,ie,495),si(Re,ie,-300)],[si(Re,250,W),si(Re,ie,W)]])Ce(Me,de,"#39ff9320",4*V),Ce(Me,de,"#46ff9caa",1.15*V)}let xe=Rt(U),J=ar(U),{distance:ce}=Oi(U),ue=Math.min(155,ce),Z=(Re,ie,W)=>si(Re*W/100,100-W,-ie*W/100).applyMatrix4(xe);if(U.beam){let Re=ws(U),ie=[];for(let Me=0;Me<Re.length;Me++){let[de,De,ne,X]=Re[Me],Q=Re[Me-1],ve=Re[Me+1];for(let[fe,te]of[[0,de],[1,De]])(!Q||Q[3]!==ne||Q[fe]!==te)&&ie.push([te,ne]),(!ve||ve[2]!==X||ve[fe]!==te)&&ie.push([te,X]);Ce(Z(de,ne,ue),Z(de,X,ue),"#ffe29a",1.2*V),Ce(Z(De,ne,ue),Z(De,X,ue),"#ffe29a",1.2*V),(!Q||Q[3]!==ne)&&Ce(Z(de,ne,ue),Z(De,ne,ue),"#ffe29a",1.2*V),(!ve||ve[2]!==X)&&Ce(Z(de,X,ue),Z(De,X,ue),"#ffe29a",1.2*V)}let W=ie;if(ie.length>8){W=[];for(let Me=0;Me<8;Me++){let de=Me*Math.PI/4,De=([X,Q])=>X*Math.cos(de)+Q*Math.sin(de),ne=ie.reduce((X,Q)=>De(X)>De(Q)?X:Q);W.includes(ne)||W.push(ne)}}for(let[Me,de]of W)Ce(Z(Me,de,U.cut?0:53.3),Z(Me,de,ue),"#ffcf69aa",V);if(ie.length===4&&ue>53.3&&!U.cut){let Me=[ie[0],ie[1],ie[3],ie[2]];n.fillStyle="#ffcb5620";for(let de=0;de<4;de++){let De=Me[de],ne=Me[(de+1)%4],X=gd([Z(...De,53.3),Z(...ne,53.3),Z(...ne,ue),Z(...De,ue)],D.planes);if(!(X.length<3)){n.beginPath();for(let Q of X){let[ve,fe]=se(Q);n.lineTo(ve,fe)}n.fill()}}}Ce(J,Z(0,0,164),"#ffda85",1.35*V,!0)}if(U.objects.chamber){let Re=ke(U),ie=Re?.center??ut(U,"chamber"),W=Re?.submerged;if(W){let ne=ie.clone().setY(Re.surface.y);Ce(ne,ie,"#132839",3*V,!1,!0),Ce(ne,ie,"#f7faff",1.5*V,!0,!0);let X=si(1,0,0).transformDirection(Ht(U,"chamber")),Q=ve=>ie.clone().addScaledVector(X,ve);Ce(Q(-2),Q(15),"#182631",4*V,!1,!0),Ce(Q(2),Q(8),"#edf3fb",2.5*V,!1,!0)}let[Me,de,De]=se(ie);De>0&&(W||!o.hidden||De*x[Math.round(de)*h+Math.round(Me)]>1.01)&&He(Me,de,V,"#ffca73")}let he=Ls(U);if(he&&D.containsPoint(he)){let[Re,ie]=se(he);He(Re,ie,V,"#ce97ff")}if(U.objects.bb){let[Re,ie,W]=se(ut(U,"bb"));W>0&&(n.fillStyle="#253344",n.strokeStyle="#f8fafa",n.lineWidth=V,n.beginPath(),n.arc(Re,ie,Math.max(2,g*.45/W),0,Math.PI*2),n.fill(),n.stroke())}if(U.markers||U.cut){Ce(J,si(),"#ffce71",1.4*V,!0,!0);for(let[Re,ie,W]of[[J,"MV source","#ffd580"],[si(),"Isocenter","#7dfbe9"]]){let[Me,de,De]=se(Re);De<1||(n.save(),n.translate(Me,de),n.scale(V,V),n.strokeStyle=W,n.lineWidth=1.5,n.beginPath(),n.arc(0,0,6,0,Math.PI*2),n.stroke(),n.fillStyle=W,n.beginPath(),n.arc(0,0,2,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(5,-5),n.lineTo(32,-28),n.lineTo(42,-28),n.stroke(),n.fillStyle="#0a1727e6",n.fillRect(42,-41,87,26),n.fillStyle=W,n.font="600 13px Inter, sans-serif",n.fillText(ie,50,-23),n.restore())}}}function ge(U,V,xe,J,ce,ue){let{clientWidth:Z,clientHeight:he}=i;l.calls=l.triangles=l.visible=0,l.textures=o.hidden?0:1;let{width:Re,height:ie,scale:W}=t?i:pd(Z,he,devicePixelRatio,ce,!o.hidden,l.profile);if(z(Re,ie),s.fov=ue?.fov??33,s.aspect=h/m,s.far=ue?.department&&ue.x>=yt?4200:2400,s.updateProjectionMatrix(),g=m/(2*Math.tan(s.fov*re*.5)),ue)O.set(ue.x,ue.y,ue.z),s.rotation.set(ue.pitch,-ue.yaw,0,"YXZ");else{let{az:ne,el:X,dist:Q,target:ve}=V;O.set(Math.sin(ne)*Math.cos(X),Math.sin(X),Math.cos(ne)*Math.cos(X)).multiplyScalar(Q).add(ve),s.lookAt(ve)}s.updateMatrixWorld(),D.setFromProjectionMatrix(ee.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),F=s.matrixWorld.elements,l.steps=ge.monitor.routes?.positions,r.update(U,O,xe,J,l.door,ue?.department,ge.monitor),ue?.department&&O.x>=yt&&(U={...U,light:!1,laser:!1});let de=U.light&&md(U),De=U.light&&Rt(U).multiply(new Le().makeTranslation(0,je,0)).multiply(new Le().makeRotationX(-Math.PI/2)).invert();if(o.hidden?(U.light&&G(de,De),x.fill(0),r.root.traverseVisible(ne=>{ne.isMesh&&wa(ne,D)&&(l.visible++,R(ne))}),P(U,ce)):(n.clearRect(0,0,h,m),c.render(U,s,g,de,De,D)),!t)return ue?.department?O.x<yi&&dt({...U,beam:!1},W):dt(U,W),o.hidden||c.flush(),s}if(!t){let U,V,xe=new ga((J,ce,ue,Z,he,Re,ie,W)=>{U||(V=document.createElement("canvas"),V.width=J.width,V.height=J.height,U=au(V,null,r)),Object.assign(U.stats,{lighting:ie,door:W}),U.monitor=Re,U(ue,null,Z,he,!0,ce),J.getContext("2d").drawImage(V,0,0)});ge.capture=(J,ce,ue,Z,he)=>{xe.update(J,ce,ue,Z,ge.monitor,l.lighting,l.door,he),l.feedFrames=xe.frames}}return ge.monitor={},ge.indicate=r.indicate,ge.stats=l,ge.setMode=p,ge}var lg={cut:Ws,box:hc,book:dc,walk:Mc,notebook:Pc,reset:Uc,down:mc,focus:zc,expand:yc,plus:Fc,minus:Tc,wide:Ac,orbit:Ic,move:Rc,mouse:Cc,info:va,Machine:_a,Field:Oc,Couch:fc,Equipment:pc,QA:ba,rotation:Bc,imaging:Ec,eye:_c,mv:Lc,kv:kc,laser:xc,light:Hc,beam:gc,markers:wc,slabs:Ws,water:vc,chamber:Dc,bb:ba,ruler:Nc,close:Wc,slider:Vc,mlc:ya,iso:bc,locate:Sc,remove:Gc},N=i=>document.querySelector(i),Fa=i=>[...document.querySelectorAll(i)],qi=i=>'<b data-icon="'+i+'"></b>';function Fd(){for(let i of Fa("b[data-icon]:empty")){let[e,t,n]=lg[i.dataset.icon];i.innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+n.map(([r,s])=>"<"+r+" "+Object.entries(s).map(([o,a])=>o+'="'+a+'"').join(" ")+"/>").join("")+"</svg>"}}var Ze=N("#scene"),Bt=au(Ze,()=>{hu(),dn()}),jn=N("#panel"),In=N("dialog"),Jn=new Map,Dn=[],ai=[],Zn=[],Qr=[],Yi=[],Fe=!1,xr=100,cn=null,Ud={start:0,end:et,step:1},es={...Ud},me=new Ma(i=>oi!=="Equipment"||Jt(M,ke(M)).error?!1:(lr(M,i),mu()),()=>kt()),M=ki(),oi="Machine",ft=null,_e={},Ua=0,Bd=0,Jr=0,Kr=0,lu=0,cu=!1,uu=i=>+i.toFixed(2),bt=i=>i.toFixed(1),un=Gf(),vr=Wf(()=>M,i=>{me.reset(),Ts(M),kt(i),i&&un.placement(M)}),fn=Zf(Ze,()=>M,dn,Bt.monitor),Nd=new na,Nt=Nf({shift:Nd,audio:un,walk:fn,state:()=>$i?.state??M,pause:()=>me.pause(),refresh:kt,rebuild:_t,notes:Qr,modal:tn,log:Yi,review:()=>Zs("logQA"),water:{logs:{exposures:Dn,pairs:ai,survey:Zn},exportCharge(){gr("mpvl-synthetic-charge.csv",Gl(zi(Dn)))},get meter(){return Fe},get mu(){return xr},count(i){return i==="survey"?Zn.length:i==="pair"?ai.length:Fe?Dn.length:Jn.size},maxMU:Cs,review(i){if(i==="survey")return Zs("surveyReview");if(i==="pair")return Zs("reviewPairs");fu()},setup(){le||ft||me.active||(As(M),Fe=!0,_t())},setMeter(i){Fe=i,kt()},acquire(i){if(!Nt.active||me.active||le||ft)return;if(i==="survey")return Hd();if(i==="pair"){let t=Vd();return t?"Saved pair \xB7 Moving "+bt(t.raw)+" \xB7 Fixed "+bt(t.reference)+" \xB7 Corrected "+bt(t.corrected)+" a.u.":void 0}if(!mu())return;let e=Jt(M,ke(M)).depth;return"Saved at "+bt(e)+" cm \xB7 "+(Fe?cn.charge.toFixed(3)+" nC":bt(Jn.get(e))+" a.u.")}},transfer(i,e){le||ft||me.active||(e?!e.place(M):!yf(M,i))||(un.transfer(i),_t())},restoreKit(i,e){M=i,Fe=e,_t()},equipment(i,e){le||ft||me.active||!aa(M,i,e)||(i==="water"&&["place","prepare"].includes(e)&&(Fe=!0),un.equipment(M,e),_t())},record(){if(le||ft||me.active)return;let i=qd();return i&&un.consoleReading(),i},edit(i,e){if(!(le||me.active||!fn.held)){if(i==="width"||i==="position")return Gd(i,e);if(Object.hasOwn(Gn,i))return pf(M,i,e),kt();if(i==="index")return tf(M,e)?(un.placement(M),_t()):void 0;["z","depth","mu","riseX","riseY","refDrift"].includes(i)?Ks(i,e):M[i]=e,kt()}}}),cg=Jf(Ze,Bt.stats,dn);N("#lighting").onchange=i=>{Bt.stats.lighting=+i.target.value,dn()};N("#door").onchange=i=>{if(!i.target.checked&&fn.inDoorway){i.target.checked=!0;return}Bt.stats.door=i.target.checked,kt(),un.door()};function hu(){N("#rendererStatus").textContent=Ze.dataset.renderer}N("#rendererMode").onchange=i=>{Bt.setMode(i.target.value),hu(),dn()};hu();function Ln(i="Perspective"){let e=Ze.clientWidth/Ze.clientHeight,[t,n,r,s]={Perspective:[-48,18,635,7],Front:[0,5,640,0],Side:[-90,4,608,0],Overhead:[0,89.99,655,0],Isocenter:[-35,25,145,0],Head:[-25,-19,125,0]}[i]||[-48,18,635,7];_e={az:t*re,el:n*re,dist:r*Math.max(1,1.19/e),target:new _(0,i==="Perspective"?-9:i==="Head"?65:0,s)},N("#view").value=i,dn()}function dn(i=!1){cu=i,clearTimeout(Bd),Ua||(Ua=requestAnimationFrame(kd))}function kd(i){if(i-lu<15){Ua=requestAnimationFrame(kd);return}N("#view").value==="Head"&&(_e.target.set(65*Math.sin(M.g*re),65*Math.cos(M.g*re),0),_e.az=Math.atan2(-.41*Math.cos(M.g*re)-.33*Math.sin(M.g*re),.85),_e.el=Math.asin(.41*Math.sin(M.g*re)-.33*Math.cos(M.g*re))),Ua=0;let e=Math.min(.18,(i-lu)/470);lu=i,Jr+=nt(+M.mv-Jr,-e,e),Kr+=nt(+M.kv-Kr,-e,e);let t=Jr!==+M.mv||Kr!==+M.kv,n=fn.advance(i),r=Nt.advanceStaff(i);t||=r;let s=performance.now(),o=Nt.cameras,a=!!o?.[1];try{Bt.capture(o,M,Jr,Kr,i)}catch(c){console.warn("Vault camera unavailable",c),Bt.capture(null),a=null}o&&Nt.cameraStatus(a);let l=Bt(M,_e,Jr,Kr,cu||t,fn.view);un.frame(l,M,Jr,Kr,i,Nt.active),Nt.active?Nt.draw(l):(vr.draw(l),ug(l)),cg(i,performance.now()-s),n?dn(!0):t?dn():cu&&Ze.dataset.renderer==="CPU"&&(Bd=setTimeout(()=>dn(),240))}function ug(i){let e=N("#axis").getContext("2d");e.clearRect(0,0,210,210),e.save(),e.translate(105,105);let t=[[1,0,0,"X","#ff797c"],[0,0,-1,"Y","#61e2a8"],[0,1,0,"Z","#75b5ff"]];for(let[n,r,s,o,a]of t){let l=new _(n,r,s).transformDirection(i.matrixWorldInverse),c=l.x*64,u=-l.y*64;e.beginPath(),e.moveTo(-c*.6,-u*.6),e.lineTo(0,0),e.lineWidth=4,e.strokeStyle=a+"66",e.stroke(),e.beginPath(),e.moveTo(0,0),e.lineTo(c,u),e.strokeStyle=a,e.stroke(),e.fillStyle=a,e.beginPath(),e.arc(c,u,18,0,Math.PI*2),e.fill(),e.fillStyle="#112130",e.font="bold 23px Inter, sans-serif",e.textAlign="center",e.fillText(o,c,u+8)}e.restore()}function Id(i,e=!1){let t=i.getContext("2d"),n=i.width,r=n/46;t.save(),t.fillStyle="#0a1320",t.fillRect(0,0,n,n),t.translate(n/2,n/2),t.scale(r,-r),e||t.rotate(M.c*re),!e&&M.c%90!==0&&t.scale(.76,.76);let s=(a,l,c,u,d)=>{t.fillStyle=d,t.fillRect(a,l,c,u)};e&&St.forEach(([a,l],c)=>{let[u,d]=M.leaves[c],p=c===M.pair;s(-20,a,u+20,l-a-.04,p?"#21978b":"#355564"),s(d,a,20-d,l-a-.04,p?"#21978b":"#46556b"),p&&s(-20,a,40,l-a,"#5eeeda44")});for(let[a,l,c,u]of ws(M))s(a,c,l-a,u-c,"#f4c96799");for(let a=-20;a<=20;a+=e?1:5){let l=a===0?"#b3d5e8aa":a%5?"#7499ba1a":"#7499ba40";s(a,-20,1.5/r,40,l),s(-20,a,40,1.5/r,l)}t.strokeStyle="#ffda83",t.lineWidth=e?.105:.31,t.strokeRect(M.x1,M.y1,M.x2-M.x1,M.y2-M.y1),t.fillStyle="#f9fbff",t.beginPath(),t.arc(0,0,e?.14:.46,0,Math.PI*2),t.fill();let o=jl(M);o&&(t.beginPath(),t.arc(o.u,o.v,e?.42:.93,0,Math.PI*2),t.fillStyle="#ce97ff",t.fill(),t.lineWidth=e?.12:.3,t.strokeStyle="#241434",t.stroke()),t.scale(1,-1),t.font="600 "+(e?1.05:3.1)+"px Inter, sans-serif",t.textAlign="center",t.fillStyle="#adbfce";for(let[a,l,c]of[["Y",0,-20.2],["X",21,1]])t.fillText(a,l,c);if(e)for(let a=-20;a<=20;a+=5)t.fillText(a,a,21.6),t.fillText(a,-21.5,-a+.3);t.restore()}function kt(i=!1){let{distance:e,name:t}=Oi(M),n=le?.id==="odi";Bt.indicate(le?null:e),n&&(e=le.result.indicated),le&&(N("#instrument").innerHTML=ld(le)),N("#bev").disabled=!!le,N("#bev").title=le?"Field controlled by QA setup":"Expand beam\u2019s-eye view",N("#odi").innerHTML=Number.isFinite(e)?e.toFixed(n?2:1)+" <em>cm</em>":"\u2014",N("#odiRow").title=t?"Optical distance to "+t:"Central axis misses all setup surfaces",N("#dims").innerHTML=uu(M.x2-M.x1)+" \xD7 "+uu(M.y2-M.y1)+" <em>cm</em>",Nt.active||Id(N("#field")),N("#editor")&&Id(N("#editor"),!0);for(let r of Fa("[data-key]")){let s=r.dataset.key,o=Od(s);s==="depth"&&(r.max=qe(M)||et),r.type==="range"?(r.value=o,r.style.setProperty("--val",(o-r.min)/(r.max-r.min)*100+"%")):r.type==="number"&&document.activeElement!==r?r.value=r.step==="1"?o:bt(o):r.getAttribute("role")==="switch"&&r.setAttribute("aria-checked",o)}if(N("#laserWarning").hidden=oi==="QA"||!Object.values(M.laserMm).some(Boolean),N("#qaReadout")&&Mg(),N("#scan")&&yg(),N("#tankSetup")&&(hg(),Of(M,me.active,ai.length)),N("#surveyPanel")&&ia(N("#surveyPanel"),M,me.active,Zn.length),N("#tankReference")&&(N("#tankReference").textContent=qe(M)?"water surface":"tank floor"),Nt.beamOn&&!Bt.monitor.beamOn&&un.beamStart(),Bt.monitor.beamOn=Nt.beamOn,Object.assign(Bt.monitor,Nt.monitor),Bt.monitor.inventory=$i?.state??M,Bt.monitor.water=!!M.objects.water,Bt.monitor.reading=le||ft||me.active?null:M.objects.water?ke(M)?.depth:M.laser?gi(M)?.distance:null,Nt.sync(e,t,ft?"Finish the unknown shift in Laboratory to use the equipment.":le?"Temporary QA station. Return to Laboratory to operate it.":me.active?"Scan paused. Return to Laboratory to resume or stop it.":""),vr.sync(me.active),N("#offset")){let r=ut(M,M.active);N("#offset").textContent=[r.x,-r.z,r.y].map(bt).join(" / ")+" cm"}for(let r of Fa(".rowInfo"))r.textContent="Y from "+St[M.pair].join(" to ")+" cm";dn(i)}function Od(i){return i.startsWith("ref.")?(M.objects.water.detector??Is)[i.slice(4)]:i==="riseX"||i==="riseY"?M.objects.water[i]:i==="fill"?qe(M):i==="mu"?xr:i.startsWith("test.")?le.values[i.slice(5)]:i.startsWith("laser.")?M.laserMm[i.slice(6)]:i==="depth"?uu(ke(M).depth??0):i==="pair"?M.pair+1:i==="A"||i==="B"?M.leaves[M.pair][+(i==="B")]:i.startsWith("o.")?M.objects[M.active][i.slice(2)]:M[i]}function Ks(i,e){if(me.reset(),e=Math.round(e*10)/10,i.startsWith("o.")&&vr.reset(),i==="mu")xr=Math.round(e);else if(i.startsWith("test.")){let t=i.slice(5);le.values[t]=Xn[le.id].inputs[t].step===1?Math.round(e):e,Js()}else if(i.startsWith("laser."))M.laserMm[i.slice(6)]=e;else if(i==="riseX"||i==="riseY")M.objects.water[i]=e;else if(i.startsWith("ref."))M.objects.water.detector[i.slice(4)]=e;else if(i==="fill")Zl(M,e);else if(i==="depth")lr(M,e);else if(i==="pair")M.pair=Math.round(e)-1;else if(i==="A"||i==="B"){let t=M.leaves[M.pair];i==="A"?t[0]=Math.min(t[1],e):t[1]=Math.max(t[0],e)}else if(i.startsWith("o.")){let t=M.objects[M.active],n=i==="o.h"?e-t.h:0;t[i.slice(2)]=e,Ts(M,n)}else/^[xy][12]$/.test(i)?M[i]=i[1]==="1"?Math.min(e,M[i[0]+"2"]):Math.max(e,M[i[0]+"1"]):M[i]=e}function rt(i,e,t,n,r="cm",s=!1,o=.1){let a=' data-key="'+i+'" aria-label="'+e+'" min="'+t+'" max="'+n+'" step="'+(i==="pair"?1:o)+'"';return'<div class="control"><div class="line">'+e+'<div class="numbers"><input type="number"'+a+"><em>"+r+'</em></div></div><input type="range"'+a+">"+(s?'<div class="ticks">'+[0,90,180,270,360].map(l=>"<span>"+l+"\xB0</span>").join("")+"</div>":"")+"</div>"}var Xi=(i,e)=>'<button class="switch" role="switch" data-key="'+i+'">'+qi(i)+e+"</button>",ln=(i,e,t)=>"<section><h2>"+qi(i)+e+"</h2>"+t+"</section>",$=(i,e,t="")=>'<button class="'+t+'" data-act="'+i+'">'+e+"</button>",Je=(...i)=>'<div class="row">'+i.join("")+"</div>";function zd(){return rt("pair","Leaf pair",1,60,"/ 60")+'<p class="rowInfo"></p>'+rt("A","Bank A tip",-20,20)+rt("B","Bank B tip",-20,20)+Je($("open","Retract all"),$("round","Circle"),$("close","Close all"))}function fg(){return ln("water","Chamber depth in water","<p>Replace the couch setup. Start with an empty tank or jump to a full tank at 5 cm depth and 100 cm water SSD.</p>"+$("buildTank","Build water setup","action")+$("scan","Set up water scan","action"))}function dg(){return`<section><details id="tankSetup" open>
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
      ${Je($("inspectLevel","Inspect vial"),$("tank","Tank view"))}
      <p>Center the bubble. Each screw pair sets the height difference across 40 cm in the tank\u2019s own axes.</p>
      ${rt("riseX","X screw pair",-Ni,Ni,"mm")}
      ${rt("riseY","Y screw pair",-Ni,Ni,"mm")}
      ${Je($("tiltTank","Add tilt"),$("levelTank","Auto level"))}
    </details>
    ${rt("fill","Water column",0,et)}
    ${Je($("drain","Drain"),$("fillTank","Fill to 30 cm"))}
    ${Je($("mount","Mount chamber"),$("plug","Connect cable"))}
    ${$("alignTank","Align surface to iso","action")}
    ${M.objects.chamber?"":Je($("tank","Inspect tank"),$("scan","Quick setup"))}
  </details></section>`}function hg(){let i=qe(M),e=M.objects.chamber,t=e?.mounted,n=t&&e.connected;N("#volume").textContent=bt(ei**2*i/1e3)+" L";let r=(f,h,m)=>{let g=N('#tankSetup [data-act="'+f+'"]');g.disabled=me.active||!!h,m&&(g.textContent=m)},{riseX:s,riseY:o}=M.objects.water,a=Math.acos(or(M.objects.water).y)/re;N("#levelStatus").textContent=tt(M)?a.toFixed(3)+"\xB0 tilt":"Level",N("#levelStatus").classList.toggle("warning",tt(M)),N("#bubble").setAttribute("cx",8*s),N("#bubble").setAttribute("cy",-8*o);let l=(f,h)=>f?(f>0?"+":"\u2212")+h:"";N("#highSide").textContent=[l(s,"X"),l(o,"Y")].filter(Boolean).join(" and ")||"None";let c=ke(M);N("#levelOffset").textContent=c?.offset!=null?"Axis offset "+(Math.round(c.offset*1e3+1e-8)/100).toFixed(2)+" mm":"Bubble moves uphill",r("tiltTank",!1),r("levelTank",!tt(M)),r("drain",!i),r("fillTank",i===et),r("mount",!1,t?"Unmount":"Mount chamber"),r("plug",!t,n?"Disconnect":"Connect cable"),r("alignTank",!i||tt(M));let{error:u}=Jt(M,c),d=N("#tankHint"),p=u||"Ready to measure. Adjust cavity depth below.";d.textContent!==p&&(d.textContent=p)}function pu(){Nt.active?un.consoleReading():un.reading(M)}function Vd(){let i=Gr(M);if(!i.error)return ai.push(i),pu(),i}function Hd(){let i=zr(M);if(!i.error)return Zn.push(i),pu(),"Saved "+i.width+" \xD7 "+i.width+" cm \xB7 X "+bt(i.x)+" cm \xB7 "+i.reading.toFixed(2)+" a.u."}function Gd(i,e){!me.active&&!le&&!ft&&sf(M,i,e)&&me.reset(),kt()}function mu(){let i=ke(M),e=Fe?rf(M,i,xr):Jt(M,i);return e.error?!1:(Fe?(cn=e,Dn.push(e)):Jn.set(e.depth,e.reading),pu(),!0)}function pg(){let i=(e,t)=>`
    <label>${t} (cm)
      <input type="number" data-scan="${e}" min="${e==="step"?.1:0}"
        max="${et}" step="0.1" value="${es[e]??""}" required>
    </label>`;return`<details id="autoScan">
    <summary>Auto scan <span id="runState"></span></summary>
    <div class="scanInputs">
      ${i("start","Start")}${i("end","End")}${i("step","Step")}
    </div>
    <p id="planHint"></p>
    <progress id="scanProgress" aria-label="Depths sampled" hidden></progress>
    ${Je($("runScan","Start scan"),$("stopScan","Stop"))}
  </details>`}function Wd(){return Kf(es.start,es.end,es.step)}function mg(i,e){let{depths:t,shortLastStep:n,error:r}=Wd(),{active:s,status:o,count:a}=me;for(let f of Fa("#autoScan input, #panel [data-key]"))f.disabled=s;let l=N('[data-act="runScan"]');l.disabled=!!(r||i),l.textContent=o==="running"?"Pause":o==="paused"?"Resume":"Start scan",N('[data-act="stopScan"]').hidden=!s;let c=N("#scanProgress");c.hidden=o==="idle",c.max=t?.length||1,c.value=a;let u={running:"Running",paused:"Paused",complete:"Complete",stopped:"Stopped"};N("#runState").textContent=o==="idle"?"":u[o]+" \xB7 "+a+" / "+me.depths.length;let d=N("#planHint");if(d.classList.toggle("warning",!!(r||i)),r||i){d.textContent=r||i;return}if(a){let f=me.depths[a-1],h=Fe?e.at(-1):e.find(g=>g.depth===f),m=[bt(f)+" cm"];h.pdd!=null?m.push(bt(h.pdd)+"% PDD"):m.push(Fe?h.charge.toFixed(3)+" nC":bt(h.reading)+" a.u."),Fe&&m.push(a*xr+" MU logged"),d.textContent=m.join(" \xB7 ");return}let p=[t.length+" depths"];Fe&&p.push(t.length*xr+" MU total"),n&&p.push("shorter final step"),e[0]?.pdd==null&&!t.includes(Rs)&&p.push("no 2 cm point for PDD"),d.textContent=p.join(" \xB7 ")}function gg(){return`<div id="meter">
    <div class="row" role="group" aria-label="Measurement mode">
      <button data-act="signalMode">Signal</button>
      <button data-act="chargeMode">Electrometer</button>
    </div>
    <div id="liveSignal" class="line"><strong>Synthetic signal</strong><output id="signal"></output></div>
    <div id="electrometer" hidden>
      ${rt("mu","Monitor units",1,Cs,"MU",!1,1)}
      <div class="chargeDisplay" aria-live="polite">
        <div class="line"><strong>Simulated charge</strong><output id="charge"></output></div>
        <div id="held"></div>
      </div>
      ${Je($("expose","Expose & log"),$("zeroMeter","Zero display"))}
    </div>
    ${Je($("record","Record point"),$("review","Review"))}
    <p id="recordHint"></p>
    ${pg()}
    <div id="trace"></div>
  </div>`}function Xd(i){let{error:e,depth:t,reading:n}=Jt(M,i),r=Fe?zi(Dn):Ko(Jn);for(let[c,u]of[["chargeMode",Fe],["signalMode",!Fe]]){let d=N('[data-act="'+c+'"]');d.disabled=me.active,d.classList.toggle("on",u),d.setAttribute("aria-pressed",u)}N("#electrometer").hidden=!Fe,N("#liveSignal").hidden=Fe;let s=N('[data-act="record"]');s.hidden=Fe;let o=r[0]?.pdd!=null,a;if(Fe)N("#charge").textContent=(cn?.charge??0).toFixed(3)+" nC",N("#held").textContent=cn?"Held \xB7 "+bt(cn.depth)+" cm \xB7 "+cn.mu+" MU \xB7 "+(cn.charge/cn.mu).toFixed(5)+" nC/MU":"Each exposure starts at zero.",N('[data-act="expose"]').disabled=me.active||!!e,N('[data-act="zeroMeter"]').disabled=me.active||!cn,a=o?"PDD uses charge per MU. Try doubling the monitor units at the same depth.":"Expose at 2 cm to normalize charge per MU to 100%.";else{N("#signal").textContent=e?"\u2014":bt(n)+" a.u.";let c=Jn.has(t);s.disabled=me.active||!!e||c,s.textContent=c?"Recorded \u2713":"Record point",a=o?"PDD normalized at 2 cm. Try depths of 0, 1, 5, 10, 20 and 30 cm.":"Record the peak at 2 cm to normalize your readings to 100%."}let l=N('[data-act="review"]');l.disabled=!r.length,l.textContent="Review ("+r.length+")",N("#recordHint").textContent=e||a,N("#recordHint").hidden=me.active,mg(e,r),N("#trace").innerHTML=r.length?Qc(r,t):""}function fu(){let i=Fe?zi(Dn):Ko(Jn);tn(Fe?"Simulated electrometer log":"Synthetic depth scan",`<p>100 cm water SSD \xB7 10 \xD7 10 cm field \xB7 On axis<br>
      ${Fe?"Each row is a separate exposure. The plot combines repeats at the same depth. PDD uses charge per MU relative to 2 cm.":"PDD (%) = 100 \xD7 signal at depth / signal at 2 cm."}
      ${i[0]?.pdd==null?"Record the peak at 2 cm to calculate PDD.":""}</p>
    ${Qc(i)}
    ${Je($("export","Download CSV"),$("clear","Clear readings"))}
    <table id="samples">
      <thead><tr><th>Depth (cm)</th>
        ${Fe?"<th>MU</th><th>nC</th><th>nC/MU</th>":"<th>Signal (a.u.)</th>"}
        <th>PDD (%)</th><th></th></tr></thead>
      <tbody>${i.map(({depth:t,reading:n,pdd:r,mu:s,charge:o},a)=>`
        <tr><td>${bt(t)}</td>
          ${Fe?`<td>${s}</td><td>${o.toFixed(3)}</td><td>${n.toFixed(5)}</td>`:`<td>${bt(n)}</td>`}
          <td>${r==null?"\u2014":bt(r)}</td>
          <td><button data-act="drop-${Fe?a:t}" aria-label="Delete reading ${a+1} at ${t} cm">${qi("remove")}</button></td></tr>`).join("")}
      </tbody>
    </table>`)}function xg(){if(Fe)return gr("mpvl-synthetic-charge.csv",Gl(zi(Dn)));gr("mpvl-synthetic-depth-scan.csv",nf(Ko(Jn)))}function gr(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([e],{type:"text/csv"})),t.download=i,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)}function vg(){return ln("water","Chamber depth in water",`<div id="scan">
      <div class="line">Water SSD <output id="ssd"></output></div>
      <div class="line">Central axis offset <output id="axisOffset"></output></div>
      <p id="scanStatus"></p>
      <div id="depthControl">${rt("depth","Cavity depth",0,et)}</div>
      ${$("immerse","Move cavity to 5 cm depth","action")}
      ${gg()}
      ${Je($("tank","Inspect tank"),$("scan","Reset scan"))}
    </div>`)}function yg(){let i=ke(M);Xd(i);let{vertical:e,ssd:t,offset:n,depth:r,submerged:s}=i,o=u=>u==null?"\u2014":bt(u)+" cm";N("#ssd").textContent=o(t),N("#axisOffset").textContent=o(n),N("#depthControl").hidden=!s||tt(M);let a=qe(M),l=N('[data-act="immerse"]');if(l.hidden=s||r==null||tt(M),l.hidden||(l.textContent="Move cavity to "+Math.min(5,a)+" cm depth"),!a){N("#scanStatus").textContent="Tank empty. The chamber stays at its current height during filling.";return}if(tt(M)){N("#scanStatus").textContent="Water stays horizontal. Vertical depth = "+o(r)+". Level the tank to use the depth control.";return}let c=[];e?t==null&&c.push("The central axis misses the water surface."):c.push("Set gantry to 0\xB0 for the fixed-SSD exercise. Depth is vertical."),r==null?c.push("Cavity outside the tank footprint. Adjust X or Y."):s?n>1e-7?c.push("Cavity off axis. Check the chamber and couch offsets."):e&&t!=null&&c.push("On axis. Source to cavity = water SSD + depth = "+o(t+r)+"."):c.push(r<0?o(-r)+" above water.":o(r-a)+" below the water volume."),N("#scanStatus").textContent=c.join(" ")}var le=null,$i=null;function Js(){le.result=nd(le.id,le.values),M=le.result.s}function du(){le&&(M=$i.state,_e=$i.camera,N("#view").value=$i.view,le=$i=null)}function Da(i,e){ft=null,i==="laser"?du():($i||($i={state:M,camera:_e,view:N("#view").value}),le=e??{id:i,values:Yc(i)},Js(),Ln(["angles","wl"].includes(i)?"Perspective":"Isocenter"),i==="output"&&(_e.target.y=-15,_e.el=12*re)),_t(),jn.scrollTop=0}function _g(){return le?.seed?`<div id="practice">Set ${le.seed} \xB7 Station ${le.index+1} / ${hr.length}
    ${Je($("retrySet","Retry"),$("endSet","End set"),!le.hidden&&le.index+1<hr.length?$("nextSet","Next \u2192","on"):"")}
    ${le.hidden?"Investigate the reading, then reveal the error.":"Record the result before leaving this station."}
  </div>`:`<details id="practice">
    <summary>Repeatable QA practice</summary>
    <p>Investigate one hidden fault at each of ${hr.length} stations. Share the set number to repeat the same sequence.</p>
    <label class="line">Set number <span class="numbers"><input id="setNumber" type="number" min="1" max="999999" step="1" required value="${1+Math.floor(Math.random()*999999)}"></span></label>
    ${$("startSet","Start practice","action")}
  </details>`}function qd(){let i=le?cd(le):_f(M);if(!i)return;Yi.push(i);let e=N('[data-act="logQA"]');return e&&(e.textContent="Log ("+Yi.length+")"),i}function bg(){let i=Je($("qa-couch","Couch shift"),$("qa-laser","Laser shift"))+$("qa-unknown","Try an unknown shift","action");return M.objects.bb?ln("QA","Room laser check",`<div id="qaReadout">
      <div class="line">Laser to BB distance <output id="qaDistance"></output></div>
      <div id="qaViews"></div>
      <div class="qaLegend"><span>\uFF0B Lasers</span><span>\u25CB BB center</span><span>\u25CF Iso</span></div>
      <table id="qaVectors">
        <thead><tr><th>Room (mm)</th><th>X</th><th>Y</th><th>Z</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>
    <p id="qaHint"></p>
    ${ft?"":$("saveQA","Record laser check","action")}
    ${Je($("bbIso","BB to iso"),$("inspectBB","Inspect BB"))}
    ${ft?Je($("guess-couch","Couch moved"),$("guess-laser","Lasers moved")):'<p class="qaNote">Each example replaces the couch setup and resets the lasers.</p>'+i}`)+(ft?"":Ld()):ln("QA","Room laser check","<p>Compare the room lasers with the center of a ball-bearing (BB) phantom at mechanical isocenter.</p><p>Replace the couch setup with the BB phantom. Start centered or choose a 5 mm mismatch to investigate.</p>"+$("qa-baseline","Set up laser check","action")+i)+Ld()}function Ld(){return ln("laser","Laser offsets from iso",Xi("laser","Room lasers")+"<p>Shift the simulated laser planes in room coordinates. Offsets stay active across tabs.</p>"+rt("laser.x","Lateral \xB7 X",-5,5,"mm")+rt("laser.y","Longitudinal \xB7 Y",-5,5,"mm")+rt("laser.z","Vertical \xB7 Z",-5,5,"mm")+$("zeroLasers","Zero laser offsets","action"))}function Mg(){let i=gi(M);ft||(N('[data-act="saveQA"]').disabled=!M.laser);let{ball:e,laser:t,residual:n,distance:r}=i;N("#qaViews").innerHTML=ha(i,M.laser),N("#qaDistance").textContent=M.laser?bt(r)+" mm":"\u2014";let s=(l,c)=>{let u=c.map(d=>{let p=Math.round(d*10)/10;return"<td>"+(p>0?"+":"")+bt(p)+"</td>"});return"<tr><th>"+l+"</th>"+u.join("")+"</tr>"};if(ft){N("#qaVectors tbody").innerHTML=s("Laser \u2212 BB",n),N("#qaHint").textContent="What shifted at the start? Choose BB to iso to test whether recentering removes the mismatch.";return}N("#qaVectors tbody").innerHTML=s("BB \u2212 iso",e)+(M.laser?s("Laser \u2212 iso",t)+s("Laser \u2212 BB",n):"");let o=Math.hypot(...e)>1e-8,a="All three centers coincide. Compare the two 5 mm examples below.";M.laser?o&&r<1e-8?a="The lasers meet the ball away from isocenter. Choose BB to iso to expose the offset.":o?a="The ball is off isocenter. Choose BB to iso and check whether the mismatch remains.":r>1e-8&&(a="The ball is at isocenter. The remaining difference comes from the lasers. Try zeroing their offsets below."):a="Turn on Room lasers below to compare the centers.",N("#qaHint").textContent=a}var Yd=["Machine","Field","Couch","Equipment","QA"];function _t(){if(un.forget(),vr.reset(),me.reset(),N("nav").innerHTML=Yd.map(e=>$(e,qi(e)+e,oi===e?"on":"")).join(""),oi==="QA"&&(jn.innerHTML=od(le?.id??"laser",Yi.length)+_g()+(le?ad(le,rt,$,Je):bg()),N("#procedure").onchange=e=>Da(e.target.value)),oi==="Machine"&&(jn.innerHTML=ln("rotation","Rotation",rt("g","Gantry",0,360,"\xB0",!0)+rt("c","Collimator",0,360,"\xB0",!0))+ln("imaging","Imaging",Xi("mv","MV EPID")+Xi("kv","kV source & detector"))+ln("eye","Visualization",Xi("laser","Room lasers")+Xi("light","Light field")+Xi("beam","Beam path")+Xi("markers","Source & isocenter"))),oi==="Field"&&(jn.innerHTML=ln("slider","Jaw positions",Xi("cut","Head cutaway")+Je(...[5,10,20,40].map(e=>$("jaw"+e,e+" \xD7 "+e)))+["x1","x2","y1","y2"].map(e=>rt(e,e.toUpperCase(),-20,20)).join("")+"<p>Signed edges at isocenter in cm.</p>")+ln("mlc","Multileaf collimator",$("edit",qi("expand")+"Open leaf editor","action")+zd())),oi==="Couch"&&(jn.innerHTML=ln("move","Couch position",rt("x","Lateral \xB7 X",-30,30)+rt("y","Longitudinal \xB7 Y",-100,100)+rt("z","Vertical \xB7 Z",...pa)+rt("rot","Rotation",-90,90,"\xB0")+Je($("home","Home couch"),$("surface","Top to iso"))+Je($("saveODI","Record ODI"),$("odiBook",'Notes <span class="noteCount"></span>'))+"<p>Z is the tabletop height relative to isocenter. Positive Y moves toward the gantry at 0\xB0.</p>")+ln("locate","Alignment","<p>"+(M.active?Ue[M.active][0]+' \xB7 X / Y / Z<br><span id="offset"></span>':"Place equipment to track a reference point.")+"</p>"+(M.active?$("align","Align with isocenter","action"):"")+$("iso","Inspect isocenter","action"))),oi==="Equipment"){let e=M.active,t=M.objects[e],n=ot(M),r=M.objects.water&&M.objects.chamber;jn.innerHTML=(e?vr.panel():"")+(n?dg()+kf(M,rt,$,Je):ai.length?$("reviewPairs","Reference pairs ("+ai.length+")","action"):"")+(r?vg()+ff($,Je):Zn.length?$("surveyReview","Field survey ("+Zn.length+")","action"):"")+ln("Equipment","Equipment tray",Object.entries(Ue).map(([s,[o]])=>$("add-"+s,qi(s)+o+"<span>"+(M.carried[s]?"Carried \xB7 place":s===e?"Selected":M.objects[s]?"On couch":["slabs","bb","water"].includes(s)&&["slabs","bb","water"].some(a=>M.objects[a])?"Replace":"+ Add")+"</span>","equip "+(e===s?"on":""))).join(""))+(n?"":r?$("buildTank","Build water setup","action"):fg())+(t?ln("move",Ue[e][0],"<p>Room X / Y / Z at "+{water:'<span id="tankReference"></span>',slabs:"top center",bb:"ball center",chamber:"cavity center",ruler:"top center"}[e]+'<br><span id="offset"></span></p>'+Je($("align","Align to iso"),$("center","Center"),$("remove",qi("remove")+"Remove"))+rt("o.x","Lateral offset",-25,25)+rt("o.y","Longitudinal offset",-100,50)+rt("o.h","Base above couch",0,60-Ue[e][4])+rt("o.r","Rotation",-180,180,"\xB0")+$("iso","Inspect isocenter","action")):"")}let i=N("#autoScan");i&&(i.ontoggle=()=>{!i.open&&i.isConnected&&me.pause()}),Fd(),kt()}function tn(i,e){Nt.interrupt(),me.pause(),fn.suspend(),N("#content").innerHTML="<h2>"+i+'<div class="push"></div><button id="dismiss" aria-label="Close">'+qi("close")+"</button></h2>"+e,N("#dismiss").onclick=()=>In.close(),Fd(),In.showModal(),In.scrollTop=0}In.onclose=()=>{N("#content").innerHTML="",fn.resume(),kt()};function $d(){tn("Beam\u2019s eye view",'<canvas width="1024" height="1024" id="editor"></canvas><p>Collimator coordinates at isocenter (cm). Click a row to select it. Drag from the left or right half to move that bank\u2019s tip. Gold outlines the jaws.</p>'+zd());let i=N("#editor"),e=null;function t(n){let r=i.getBoundingClientRect(),s=Math.min(r.height,r.width),o=(n.clientX-r.left-r.width/2)*46/s,a=(r.top+r.height/2-n.clientY)*46/s;if(n.type==="pointerdown"){let l=St.findIndex(([c,u])=>a>=c&&a<u);if(l<0)return;M.pair=l,e={x:o,key:o<0?"A":"B"},i.setPointerCapture(n.pointerId)}else if(e&&Math.abs(e.x-o)>.06)Ks(e.key,nt(o,-20,20));else return;kt(!0)}i.onpointerdown=i.onpointermove=t,i.onlostpointercapture=()=>e=null,kt()}function Zs(i){if(i==="saveODI"){if(le||me.active)return;let e=If(M);e&&(Qr.push(e),un.odi(M))}if(i==="odiBook")return tn("Optical distance notes",Uf(Qr,Je,$));if(i==="exportODI")return gr("mpvl-optical-distance.csv",Df(Qr));if(i==="clearODI")return tn("Clear optical distance notes?","<p>Keep the current couch position and all other records.</p>"+$("confirmODI","Clear notes","action"));if(i==="confirmODI"&&(Qr.length=0,In.close()),i==="endSet")return Da("laser");if(["startSet","retrySet","nextSet"].includes(i)){let e=N("#setNumber");if(e&&!e.reportValidity())return;let t=e?e.valueAsNumber:le.seed,n=e?0:le.index+ +(i==="nextSet");return Da(hr[n],id(t,n))}if(i==="saveQA")return qd();if(i==="logQA")return tn("Synthetic QA log",ud(Yi,$,Je));if(i==="csvQA")return gr("mpvl-synthetic-qa.csv",fd(Yi));if(i==="clearQA")return tn("Clear all QA records?",$("confirmClearQA","Clear records","action"));if(i==="confirmClearQA"){Yi.length=0,In.close(),_t();return}if(i==="resetQA")return Da(le.id);if(i==="hiddenQA"||i==="revealQA"){le.hidden=i==="hiddenQA",le.hidden&&jc(le.id,le.values),Js(),_t(),jn.scrollTop=0;return}if(i==="faultQA"&&($c(le.id,le.values,!0),Js()),Yd.includes(i)){i!=="QA"&&(du(),ft=null),oi=i,_t(),jn.scrollTop=0;return}if(i.startsWith("qa-")&&(ft=i==="qa-unknown"?Math.random()<.5?"couch":"laser":null,cr(M,ft??i.slice(3)),_t(),jn.scrollTop=0),i.startsWith("guess-")&&ft){let e=i.slice(6)===ft,t=ft==="couch"?"The couch moved the ball \u22123 mm in X and +4 mm in Y. Returning the ball to isocenter removes the full 5 mm mismatch.":"The lasers moved +3 mm in X and \u22124 mm in Y. The ball started at isocenter, so recentering leaves the 5 mm mismatch unchanged.";ft=null,_t(),tn(e?"Correct diagnosis":"Review the shift","<p>"+t+"</p>");return}if(i==="bbIso"&&Hn(M,"bb"),i==="zeroLasers"&&(M.laserMm={x:0,y:0,z:0}),(i==="inspectBB"||i.startsWith("qa-"))&&(Ln("Custom"),_e.target=ut(M,"bb"),_e.az=33*re,_e.el=21*re,_e.dist=34*Math.max(1,Ze.clientHeight/Ze.clientWidth)),i.startsWith("jaw")){let e=+i.slice(3)/2;M.x1=M.y1=-e,M.x2=M.y2=e}if(i==="edit"){$d();return}if(i==="runScan"){me.status==="running"?me.pause():me.status==="paused"?me.resume():(me.start(Wd().depths),N("#autoScan").scrollIntoView({block:"center"}));return}if(i==="stopScan")return me.stop();if((["chargeMode","signalMode","align","center","immerse","clearConfirmed"].includes(i)||i.startsWith("drop-"))&&me.reset(),(i==="chargeMode"||i==="signalMode")&&(Fe=i==="chargeMode"),i==="zeroMeter"&&(cn=null),(i==="expose"||i==="record")&&(me.reset(),mu()),i==="surveySave"&&!me.active&&Hd(),i==="surveyReview"){tn("Profiles &amp; output factors",df(Zn,$,Je));let e=N("#logProfile");e&&(e.onclick=()=>{Nd.save("profile",ea(Zn)),e.textContent="Saved to shift"});return}if(i==="surveyExport")return gr("mpvl-synthetic-survey.csv",of(Zn));if(i==="surveyClear")return tn("Clear the field survey?",$("clearSurveyConfirmed","Clear survey","action"));if(i==="clearSurveyConfirmed"&&(Zn.length=0,In.close(),N("#surveyPanel")||_t()),i==="reviewPairs")return tn("Reference detector pairs",zf(ai,$,Je));if(i==="exportPairs")return gr("mpvl-synthetic-reference.csv",hf(ai));if(i==="clearPairs")return tn("Clear reference pairs?","<p>The signal and exposure logs will stay unchanged.</p>"+$("confirmPairs","Clear pairs","action"));if(i==="confirmPairs"&&(ai.length=0,In.close(),ot(M)||_t()),i==="review")return fu();if(i==="export")return xg();if(i.startsWith("drop-")){let e=Number(i.slice(5));if(Fe?(Dn[e]===cn&&(cn=null),Dn.splice(e,1)):Jn.delete(e),Fe?Dn.length:Jn.size)return fu();In.close()}if(i==="clear"){tn(Fe?"Clear electrometer log?":"Clear signal readings?","<p>The other measurement mode and tank setup will stay unchanged.</p>"+$("clearConfirmed","Clear readings","action"));return}if(i==="clearConfirmed"&&(Fe?(Dn.length=0,cn=null):Jn.clear(),In.close()),["attachRef","plugRef","homeRef","savePair"].includes(i)){if(me.active)return;let e=M.objects.water;i==="attachRef"&&sa(M,!e.detector),i==="plugRef"&&(e.detector.connected=!e.detector.connected),i==="homeRef"&&Object.assign(e.detector,Is),i==="savePair"&&Vd()}if(["drain","fillTank","mount","plug","alignTank","tiltTank","levelTank"].includes(i)){if(me.active)return;if(me.reset(),(i==="drain"||i==="fillTank")&&Ks("fill",i==="drain"?0:et),i==="tiltTank"||i==="levelTank"){let e=i==="tiltTank";Object.assign(M.objects.water,{riseX:e?2.4:0,riseY:e?-1.8:0})}i==="alignTank"&&Hn(M,"water"),i==="plug"&&ra(M,!M.objects.chamber.connected),i==="mount"&&(M.objects.chamber?.mounted?delete M.objects.chamber:Jo(M),M.active="water",_t())}(i==="scan"||i==="buildTank")&&(i==="scan"?As(M):Zo(M),_t(),jn.scrollTop=0),(i==="inspectRef"||i==="inspectLevel"||i==="tank")&&fn.exit(),i==="inspectRef"&&(Ln("Custom"),_e.target=Ls(M),_e.az=(M.rot+M.objects.water.r-20)*re,_e.el=29*re,_e.dist=72*Math.max(1,Ze.clientHeight/Ze.clientWidth)),i==="inspectLevel"&&(Ln("Custom"),_e.target=new _(...jo).applyMatrix4(Ht(M,"water")),_e.az=(M.rot+M.objects.water.r)*re,_e.el=85*re,_e.dist=24*Math.max(1,Ze.clientHeight/Ze.clientWidth)),(i==="scan"||i==="buildTank"||i==="tank")&&(Ln("Custom"),_e.target=ut(M,"water"),_e.target.y+=et/2-qe(M),_e.az=-18*re,_e.el=12*re,_e.dist=(ot(M)?138:118)*Math.max(1,Ze.clientHeight/Ze.clientWidth)),i==="immerse"&&lr(M,5),i==="iso"&&Ln("Isocenter"),i==="home"&&Object.assign(M,{x:0,y:0,z:-10,rot:0}),i==="surface"&&(M.z=0),i==="align"&&Hn(M,M.active),i==="center"&&(vr.reset(),Object.assign(M.objects[M.active],{x:0,y:0,r:0}),Ts(M)),i==="remove"&&(Fs(M,M.active),_t()),i.startsWith("add-")&&(Jl(M,i.slice(4)),_t()),["round","open","close"].includes(i)&&(M.leaves=St.map(([e,t])=>{let n=i==="open"?20:i==="close"?0:Math.round(10*Math.sqrt(Math.max(0,25-((e+t)/2)**2)))/10;return[-n,n]})),i==="confirm"&&(In.close(),Jn.clear(),Dn.length=0,Zn.length=0,ai.length=0,cn=null,xr=100,es={...Ud},Fe=!1,Yi.length=0,Qr.length=0,Nt.reset(),du(),ft=null,N("#door").checked=Bt.stats.door=!1,N("#lighting").value=Bt.stats.lighting=1,fn.reset(),M=ki(),oi="Machine",_t(),Ln(),jn.scrollTop=0),kt()}document.addEventListener("click",i=>{let e=i.target.closest("button");if(e){if(e.dataset.place){vr.act(e.dataset.place),e.dataset.place!=="toggle"&&un.placement(M);return}e.dataset.act&&Zs(e.dataset.act),e.dataset.key&&(M[e.dataset.key]=!M[e.dataset.key],e.dataset.key==="cut"&&Ln(M.cut?"Head":"Perspective"),kt())}});document.addEventListener("input",i=>{let e=i.target;if(e.dataset.scan){me.reset(),es[e.dataset.scan]=Number.isFinite(e.valueAsNumber)?e.valueAsNumber:null,Xd(ke(M));return}e.type!=="range"||!e.dataset.key||(Ks(e.dataset.key,+e.value),kt(!0))});document.addEventListener("change",i=>{let e=i.target;if(e.dataset.survey&&e.closest("#surveyPanel"))return Gd(e.dataset.survey,e.value===""?NaN:+e.value);if(e.dataset.setting){let t=e.dataset.setting;le.values[t]=Xn[le.id].inputs[t].options[e.selectedIndex],Js(),kt();return}e.type!=="number"||!e.dataset.key||(e.value!==""&&Ks(e.dataset.key,nt(+e.value,+e.min,+e.max)),e.value=Od(e.dataset.key),kt())});document.addEventListener("keydown",i=>{i.key==="Enter"&&i.target.type==="number"&&i.target.blur(),!Nt.active&&i.key==="Escape"&&!In.open&&document.body.classList.remove("wide")});N("#laserWarning").onclick=()=>Zs("QA");N("#help").onclick=()=>tn("Lab guide",`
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
<p>Open Department \u2192 Shift log for five optional rounds. Click Talk to or face a colleague and use the indicated interaction key. In workrooms you can ask staff to step over to the equipment. Give them room to walk.</p>
<p>Hand off the laser comparison, save a section in Simulation and save the field comparison in Planning. Finish the water review and save a profile from Field survey \u2192 Review. Download the shift notes before reset or reload.</p>
<h3>Visit the staff wing</h3>
<p>Follow the corridor past Storage or select a room on the Map. At 04 \xB7 Physics office, choose Start investigation on the Work board. Record the laser mismatch, use BB to iso at the pendant and repeat the measurement. Return the BB and compare the signed offsets before handing off.</p>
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
<a target="_blank" rel="noopener" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5651554/">Millennium 120 leaf geometry</a> \xB7 40 inner 5 mm pairs and 20 outer 10 mm pairs at isocenter</p>`);N("#reset").onclick=()=>tn("Reset lab?","<p>Clear all readings, optical distance notes and QA records and restore the initial machine, field, camera and solid water setup.</p>"+$("confirm","Reset lab","action"));N("#bev").onclick=$d;N("#fit").onclick=()=>Ln();N("#view").onchange=i=>Ln(i.target.value);N("#full").onclick=()=>{document.body.classList.toggle("wide")&&me.pause()};document.addEventListener("visibilitychange",()=>{document.hidden&&me.pause()});function gu(i){if(!fn.held){if(fn.pose){N("#walkFov").value=Math.round(fn.pose.fov*i),N("#walkFov").oninput();return}_e.dist=nt(_e.dist*i,24,1480),dn(!0)}}N("#plus").onclick=()=>gu(.8);N("#minus").onclick=()=>gu(1.25);Ze.onwheel=i=>{i.preventDefault(),gu(Math.exp(nt(i.deltaY,-180,180)*.0014))};Ze.oncontextmenu=i=>i.preventDefault();var mr;Ze.onpointerdown=i=>{document.pointerLockElement||(Ze.setPointerCapture(i.pointerId),mr=i)};Ze.onlostpointercapture=()=>mr=null;Ze.onpointermove=i=>{if(!mr||!(i.buttons&3))return;let e=i.clientX-mr.clientX,t=i.clientY-mr.clientY;if(fn.pose)return mr=i,fn.drag(e,t);if(i.buttons===2||i.shiftKey){let n=_e.dist*.59/Ze.clientHeight;_e.target.addScaledVector(new _(Math.cos(_e.az),0,-Math.sin(_e.az)),-e*n),_e.target.addScaledVector(new _(-Math.sin(_e.el)*Math.sin(_e.az),Math.cos(_e.el),-Math.sin(_e.el)*Math.cos(_e.az)),t*n)}else _e.az-=e*.008,_e.el=nt(_e.el+t*.008,-.23,1.569);mr=i,N("#view").value="Custom",dn(!0)};var Dd=Ze.clientWidth/Ze.clientHeight;new ResizeObserver(()=>{if(Nt.active)return dn();let i=Ze.clientWidth/Ze.clientHeight;i!==Dd&&N("#view").value!=="Custom"?Ln(N("#view").value):dn(),Dd=i}).observe(Ze);Ln();_t();})();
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
