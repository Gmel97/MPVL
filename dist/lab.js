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
(()=>{var ha=0,Qf=1;var fc=1;var dc=100;var hc=204,pc=205;var Rc=0,Pc=1,Ic=2,Js=3,Lc=4,Dc=5,Fc=6,kc=7,ed=0;var Uc=300;var mc=1e3,js=1001,gc=1002;var td=1006;var nd=1008;var id=1009;var rd=1015;var sd=1023;var Ks=2300,pa=2301,fa=2302,xc=2400,vc=2401,yc=2402;var Bc="",Zn="srgb",bc="srgb-linear",_c="linear",da="srgb";var Nr=7680;var Mc=519;var Sc=35044,ji=35048;var hr=2e3,ma=2001;var Or=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ol=Math.PI/180,wc=180/Math.PI;function co(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function Fe(i,e,t){return Math.max(e,Math.min(t,i))}function $p(i,e){return(i%e+e)%e}function zl(i,e,t){return(1-t)*i+t*e}function Gs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Fe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],h=s[o+0],f=s[o+1],p=s[o+2],m=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=p,e[t+3]=m;return}if(d!==m||c!==h||l!==f||u!==p){let g=1-a,x=c*h+l*f+u*p+d*m,v=x>=0?1:-1,b=1-x*x;if(b>Number.EPSILON){let _=Math.sqrt(b),S=Math.atan2(_,x*v);g=Math.sin(g*S)/_,a=Math.sin(a*S)/_}let y=a*v;if(c=c*g+h*y,l=l*g+f*y,u=u*g+p*y,d=d*g+m*y,g===1-a){let _=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=_,l*=_,u*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*d+c*f-l*h,e[t+1]=c*p+u*h+l*d-a*f,e[t+2]=l*p+u*f+a*h-c*d,e[t+3]=u*p-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),d=a(s/2),h=c(n/2),f=c(r/2),p=c(s/2);switch(o){case"XYZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"YZX":this._x=h*u*d+l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d-h*f*p;break;case"XZY":this._x=h*u*d-l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d+h*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Fe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*d+this._w*h,this._x=n*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},M=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-s*d,this.z=r+c*d+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vl.copy(this).projectOnVector(e),this.sub(Vl)}reflect(e){return this.sub(Vl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Fe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vl=new M,Df=new pi,Re=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],m=r[0],g=r[3],x=r[6],v=r[1],b=r[4],y=r[7],_=r[2],S=r[5],R=r[8];return s[0]=o*m+a*v+c*_,s[3]=o*g+a*b+c*S,s[6]=o*x+a*y+c*R,s[1]=l*m+u*v+d*_,s[4]=l*g+u*b+d*S,s[7]=l*x+u*y+d*R,s[2]=h*m+f*v+p*_,s[5]=h*g+f*b+p*S,s[8]=h*x+f*y+p*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*s,f=l*s-o*c,p=t*d+n*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=d*m,e[1]=(r*l-u*n)*m,e[2]=(a*n-r*o)*m,e[3]=h*m,e[4]=(u*t-r*c)*m,e[5]=(r*s-a*t)*m,e[6]=f*m,e[7]=(n*c-l*t)*m,e[8]=(o*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Hl.makeScale(e,t)),this}rotate(e){return this.premultiply(Hl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hl=new Re;function od(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ac(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}var Ff={};function Tc(i){i in Ff||(Ff[i]=!0,console.warn(i))}var kf=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jp(){let i={enabled:!0,workingColorSpace:bc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===da&&(r.r=qi(r.r),r.g=qi(r.g),r.b=qi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===da&&(r.r=gs(r.r),r.g=gs(r.g),r.b=gs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bc?_c:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Tc("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Tc("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bc]:{primaries:e,whitePoint:n,transfer:_c,toXYZ:kf,fromXYZ:Uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:e,whitePoint:n,transfer:da,toXYZ:kf,fromXYZ:Uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),i}var Yn=jp();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{os===void 0&&(os=Ac("canvas")),os.width=e.width,os.height=e.height;let r=os.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ac("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=qi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yp=0,xa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=co(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Gl(r[o].image)):s.push(Gl(r[o]))}else s=Gl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zp=0,Wl=new M,xs=class i extends Or{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=js,r=js,s=td,o=nd,a=sd,c=id,l=i.DEFAULT_ANISOTROPY,u=Bc){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=co(),this.name="",this.source=new xa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wl).x}get height(){return this.source.getSize(Wl).y}get depth(){return this.source.getSize(Wl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mc:e.x=e.x-Math.floor(e.x);break;case js:e.x=e.x<0?0:1;break;case gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mc:e.y=e.y-Math.floor(e.y);break;case js:e.y=e.y<0?0:1;break;case gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xs.DEFAULT_IMAGE=null;xs.DEFAULT_MAPPING=Uc;xs.DEFAULT_ANISOTROPY=1;var vs=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],p=c[9],m=c[2],g=c[6],x=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+m)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(f+1)/2,_=(x+1)/2,S=(u+h)/4,R=(d+m)/4,P=(p+g)/4;return b>y&&b>_?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=S/n,s=R/n):y>_?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=S/r,s=P/r):_<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(_),n=R/s,r=P/s),this.set(n,r,s,t),this}let v=Math.sqrt((g-p)*(g-p)+(d-m)*(d-m)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(d-m)/v,this.z=(h-u)/v,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Fe(this.x,e.x,t.x),this.y=Fe(this.y,e.y,t.y),this.z=Fe(this.z,e.z,t.z),this.w=Fe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Fe(this.x,e,t),this.y=Fe(this.y,e,t),this.z=Fe(this.z,e,t),this.w=Fe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var On=class{constructor(e=new M(1/0,1/0,1/0),t=new M(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(s,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ws),$o.subVectors(this.max,Ws),as.subVectors(e.a,Ws),ls.subVectors(e.b,Ws),cs.subVectors(e.c,Ws),or.subVectors(ls,as),ar.subVectors(cs,ls),Fr.subVectors(as,cs);let t=[0,-or.z,or.y,0,-ar.z,ar.y,0,-Fr.z,Fr.y,or.z,0,-or.x,ar.z,0,-ar.x,Fr.z,0,-Fr.x,-or.y,or.x,0,-ar.y,ar.x,0,-Fr.y,Fr.x,0];return!Xl(t,as,ls,cs,$o)||(t=[1,0,0,0,1,0,0,0,1],!Xl(t,as,ls,cs,$o))?!1:(jo.crossVectors(or,ar),t=[jo.x,jo.y,jo.z],Xl(t,as,ls,cs,$o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new M,new M,new M,new M,new M,new M,new M,new M],ui=new M,qo=new On,as=new M,ls=new M,cs=new M,or=new M,ar=new M,Fr=new M,Ws=new M,$o=new M,jo=new M,kr=new M;function Xl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){kr.fromArray(i,s);let a=r.x*Math.abs(kr.x)+r.y*Math.abs(kr.y)+r.z*Math.abs(kr.z),c=e.dot(kr),l=t.dot(kr),u=n.dot(kr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Jp=new On,Xs=new M,ql=new M,ys=class{constructor(e=new M,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);let t=Xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Xs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(ql)),this.expandByPoint(Xs.copy(e.center).sub(ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hi=new M,$l=new M,Yo=new M,lr=new M,jl=new M,Zo=new M,Yl=new M,zr=class{constructor(e=new M,t=new M(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){$l.copy(e).add(t).multiplyScalar(.5),Yo.copy(t).sub(e).normalize(),lr.copy(this.origin).sub($l);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Yo),a=lr.dot(this.direction),c=-lr.dot(Yo),l=lr.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*c-a,h=o*a-c,p=s*u,d>=0)if(h>=-p)if(h<=p){let m=1/u;d*=m,h*=m,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l):h<=p?(d=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+h*(h+2*c)+l);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy($l).addScaledVector(Yo,h),f}intersectSphere(e,t){Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),r=Hi.dot(Hi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,r,s){jl.subVectors(t,e),Zo.subVectors(n,e),Yl.crossVectors(jl,Zo);let o=this.direction.dot(Yl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;lr.subVectors(this.origin,e);let c=a*this.direction.dot(Zo.crossVectors(lr,Zo));if(c<0)return null;let l=a*this.direction.dot(jl.cross(lr));if(l<0||c+l>o)return null;let u=-a*lr.dot(Yl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class i{constructor(e,t,n,r,s,o,a,c,l,u,d,h,f,p,m,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,d,h,f,p,m,g)}set(e,t,n,r,s,o,a,c,l,u,d,h,f,p,m,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=r,x[1]=s,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=d,x[14]=h,x[3]=f,x[7]=p,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/us.setFromMatrixColumn(e,0).length(),s=1/us.setFromMatrixColumn(e,1).length(),o=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,m=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+p*l,t[5]=h-m*l,t[9]=-a*c,t[2]=m-h*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,p=l*u,m=l*d;t[0]=h+m*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=m+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,p=l*u,m=l*d;t[0]=h-m*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=m-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,m=a*d;t[0]=c*u,t[4]=p*l-f,t[8]=h*l+m,t[1]=c*d,t[5]=m*l+h,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,p=a*c,m=a*l;t[0]=c*u,t[4]=m-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+p,t[10]=h-m*d}else if(e.order==="XZY"){let h=o*c,f=o*l,p=a*c,m=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+m,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=m*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kp,e,Qp)}lookAt(e,t,n){let r=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),cr.crossVectors(n,Bn),cr.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),cr.crossVectors(n,Bn)),cr.normalize(),Jo.crossVectors(Bn,cr),r[0]=cr.x,r[4]=Jo.x,r[8]=Bn.x,r[1]=cr.y,r[5]=Jo.y,r[9]=Bn.y,r[2]=cr.z,r[6]=Jo.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],m=n[6],g=n[10],x=n[14],v=n[3],b=n[7],y=n[11],_=n[15],S=r[0],R=r[4],P=r[8],D=r[12],N=r[1],G=r[5],W=r[9],z=r[13],E=r[2],w=r[6],F=r[10],B=r[14],J=r[3],q=r[7],U=r[11],V=r[15];return s[0]=o*S+a*N+c*E+l*J,s[4]=o*R+a*G+c*w+l*q,s[8]=o*P+a*W+c*F+l*U,s[12]=o*D+a*z+c*B+l*V,s[1]=u*S+d*N+h*E+f*J,s[5]=u*R+d*G+h*w+f*q,s[9]=u*P+d*W+h*F+f*U,s[13]=u*D+d*z+h*B+f*V,s[2]=p*S+m*N+g*E+x*J,s[6]=p*R+m*G+g*w+x*q,s[10]=p*P+m*W+g*F+x*U,s[14]=p*D+m*z+g*B+x*V,s[3]=v*S+b*N+y*E+_*J,s[7]=v*R+b*G+y*w+_*q,s[11]=v*P+b*W+y*F+_*U,s[15]=v*D+b*z+y*B+_*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],m=e[7],g=e[11],x=e[15];return p*(+s*c*d-r*l*d-s*a*h+n*l*h+r*a*f-n*c*f)+m*(+t*c*f-t*l*h+s*o*h-r*o*f+r*l*u-s*c*u)+g*(+t*l*d-t*a*f-s*o*d+n*o*f+s*a*u-n*l*u)+x*(-r*a*u-t*c*d+t*a*h+r*o*d-n*o*h+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],m=e[13],g=e[14],x=e[15],v=d*g*l-m*h*l+m*c*f-a*g*f-d*c*x+a*h*x,b=p*h*l-u*g*l-p*c*f+o*g*f+u*c*x-o*h*x,y=u*m*l-p*d*l+p*a*f-o*m*f-u*a*x+o*d*x,_=p*d*c-u*m*c-p*a*h+o*m*h+u*a*g-o*d*g,S=t*v+n*b+r*y+s*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=v*R,e[1]=(m*h*s-d*g*s-m*r*f+n*g*f+d*r*x-n*h*x)*R,e[2]=(a*g*s-m*c*s+m*r*l-n*g*l-a*r*x+n*c*x)*R,e[3]=(d*c*s-a*h*s-d*r*l+n*h*l+a*r*f-n*c*f)*R,e[4]=b*R,e[5]=(u*g*s-p*h*s+p*r*f-t*g*f-u*r*x+t*h*x)*R,e[6]=(p*c*s-o*g*s-p*r*l+t*g*l+o*r*x-t*c*x)*R,e[7]=(o*h*s-u*c*s+u*r*l-t*h*l-o*r*f+t*c*f)*R,e[8]=y*R,e[9]=(p*d*s-u*m*s-p*n*f+t*m*f+u*n*x-t*d*x)*R,e[10]=(o*m*s-p*a*s+p*n*l-t*m*l-o*n*x+t*a*x)*R,e[11]=(u*a*s-o*d*s-u*n*l+t*d*l+o*n*f-t*a*f)*R,e[12]=_*R,e[13]=(u*m*r-p*d*r+p*n*h-t*m*h-u*n*g+t*d*g)*R,e[14]=(p*a*r-o*m*r-p*n*c+t*m*c+o*n*g-t*a*g)*R,e[15]=(o*d*r-u*a*r+u*n*c-t*d*c-o*n*h+t*a*h)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,d=a+a,h=s*l,f=s*u,p=s*d,m=o*u,g=o*d,x=a*d,v=c*l,b=c*u,y=c*d,_=n.x,S=n.y,R=n.z;return r[0]=(1-(m+x))*_,r[1]=(f+y)*_,r[2]=(p-b)*_,r[3]=0,r[4]=(f-y)*S,r[5]=(1-(h+x))*S,r[6]=(g+v)*S,r[7]=0,r[8]=(p+b)*R,r[9]=(g-v)*R,r[10]=(1-(h+m))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=us.set(r[0],r[1],r[2]).length(),o=us.set(r[4],r[5],r[6]).length(),a=us.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],fi.copy(this);let l=1/s,u=1/o,d=1/a;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,t.setFromRotationMatrix(fi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=hr,c=!1){let l=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(c)p=s/(o-s),m=o*s/(o-s);else if(a===hr)p=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===ma)p=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=hr,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(c)p=1/(o-s),m=o/(o-s);else if(a===hr)p=-2/(o-s),m=-(o+s)/(o-s);else if(a===ma)p=-1/(o-s),m=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},us=new M,fi=new ke,Kp=new M(0,0,0),Qp=new M(1,1,1),cr=new M,Jo=new M,Bn=new M,Bf=new ke,Nf=new pi,pr=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nf.setFromEuler(this),this.setFromQuaternion(Nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pr.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},em=0,Of=new M,fs=new pi,Gi=new ke,Ko=new M,qs=new M,tm=new M,nm=new pi,zf=new M(1,0,0),Vf=new M(0,1,0),Hf=new M(0,0,1),Gf={type:"added"},im={type:"removed"},ds={type:"childadded",child:null},Zl={type:"childremoved",child:null},Si=class i extends Or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new M,t=new pr,n=new pi,r=new M(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ke},normalMatrix:{value:new Re}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(zf,e)}rotateY(e){return this.rotateOnAxis(Vf,e)}rotateZ(e){return this.rotateOnAxis(Hf,e)}translateOnAxis(e,t){return Of.copy(e).applyQuaternion(this.quaternion),this.position.add(Of.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zf,e)}translateY(e){return this.translateOnAxis(Vf,e)}translateZ(e){return this.translateOnAxis(Hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ko.copy(e):Ko.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(qs,Ko,this.up):Gi.lookAt(Ko,qs,this.up),this.quaternion.setFromRotationMatrix(Gi),r&&(Gi.extractRotation(r.matrixWorld),fs.setFromRotationMatrix(Gi),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gf),ds.child=e,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(im),Zl.child=e,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gf),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Si.DEFAULT_UP=new M(0,1,0);Si.DEFAULT_MATRIX_AUTO_UPDATE=!0;Si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new M,Wi=new M,Jl=new M,Xi=new M,hs=new M,ps=new M,Wf=new M,Kl=new M,Ql=new M,ec=new M,tc=new vs,nc=new vs,ic=new vs,dr=class i{constructor(e=new M,t=new M,n=new M){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),di.subVectors(e,t),r.cross(di);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){di.subVectors(r,t),Wi.subVectors(n,t),Jl.subVectors(e,t);let o=di.dot(di),a=di.dot(Wi),c=di.dot(Jl),l=Wi.dot(Wi),u=Wi.dot(Jl),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,p=(o*u-a*c)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Xi.x),c.addScaledVector(o,Xi.y),c.addScaledVector(a,Xi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return tc.setScalar(0),nc.setScalar(0),ic.setScalar(0),tc.fromBufferAttribute(e,t),nc.fromBufferAttribute(e,n),ic.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(tc,s.x),o.addScaledVector(nc,s.y),o.addScaledVector(ic,s.z),o}static isFrontFacing(e,t,n,r){return di.subVectors(n,t),Wi.subVectors(e,t),di.cross(Wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),di.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;hs.subVectors(r,n),ps.subVectors(s,n),Kl.subVectors(e,n);let c=hs.dot(Kl),l=ps.dot(Kl);if(c<=0&&l<=0)return t.copy(n);Ql.subVectors(e,r);let u=hs.dot(Ql),d=ps.dot(Ql);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(hs,o);ec.subVectors(e,s);let f=hs.dot(ec),p=ps.dot(ec);if(p>=0&&f<=p)return t.copy(s);let m=f*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(ps,a);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return Wf.subVectors(s,r),a=(d-u)/(d-u+(f-p)),t.copy(r).addScaledVector(Wf,a);let x=1/(g+m+h);return o=m*x,a=h*x,t.copy(n).addScaledVector(hs,o).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ur={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Bt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Yn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Yn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Yn.workingColorSpace){if(e=$p(e,1),t=Fe(t,0,1),n=Fe(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=rc(o,s,e+1/3),this.g=rc(o,s,e),this.b=rc(o,s,e-1/3)}return Yn.colorSpaceToWorking(this,r),this}setStyle(e,t=Zn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zn){let n=ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return Yn.workingToColorSpace(an.copy(this),e),Math.round(Fe(an.r*255,0,255))*65536+Math.round(Fe(an.g*255,0,255))*256+Math.round(Fe(an.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Yn.workingColorSpace){Yn.workingToColorSpace(an.copy(this),t);let n=an.r,r=an.g,s=an.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Yn.workingColorSpace){return Yn.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Zn){Yn.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,r=an.b;return e!==Zn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ur),this.setHSL(ur.h+e,ur.s+t,ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ur),e.getHSL(Qo);let n=zl(ur.h,Qo.h,t),r=zl(ur.s,Qo.s,t),s=zl(ur.l,Qo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Bt;Bt.NAMES=ad;var rm=0,va=class extends Or{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=co(),this.name="",this.type="Material",this.blending=fc,this.side=ha,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=pc,this.blendEquation=dc,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fc&&(n.blending=this.blending),this.side!==ha&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==hc&&(n.blendSrc=this.blendSrc),this.blendDst!==pc&&(n.blendDst=this.blendDst),this.blendEquation!==dc&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ya=class extends va{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pr,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new M,ea=new Le,sm=0,pn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sc,this.updateRanges=[],this.gpuType=rd,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),r=Tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),r=Tn(r,this.array),s=Tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sc&&(e.usage=this.usage),e}};var ba=class extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _a=class extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},om=0,jn=new ke,sc=new Si,ms=new M,Nn=new On,$s=new On,$t=new M,gt=class i extends Or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(od(e)?_a:ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Re().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new M(-1/0,-1/0,-1/0),new M(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new M,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];$s.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Nn.min,$s.min),Nn.expandByPoint($t),$t.addVectors(Nn.max,$s.max),Nn.expandByPoint($t)):(Nn.expandByPoint($s.min),Nn.expandByPoint($s.max))}Nn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)$t.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared($t));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)$t.fromBufferAttribute(a,l),c&&(ms.fromBufferAttribute(e,l),$t.add(ms)),r=Math.max(r,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new M,c[P]=new M;let l=new M,u=new M,d=new M,h=new Le,f=new Le,p=new Le,m=new M,g=new M;function x(P,D,N){l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,N),h.fromBufferAttribute(s,P),f.fromBufferAttribute(s,D),p.fromBufferAttribute(s,N),u.sub(l),d.sub(l),f.sub(h),p.sub(h);let G=1/(f.x*p.y-p.x*f.y);isFinite(G)&&(m.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(G),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(G),a[P].add(m),a[D].add(m),a[N].add(m),c[P].add(g),c[D].add(g),c[N].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,D=v.length;P<D;++P){let N=v[P],G=N.start,W=N.count;for(let z=G,E=G+W;z<E;z+=3)x(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new M,y=new M,_=new M,S=new M;function R(P){_.fromBufferAttribute(r,P),S.copy(_);let D=a[P];b.copy(D),b.sub(_.multiplyScalar(_.dot(D))).normalize(),y.crossVectors(S,D);let G=y.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,G)}for(let P=0,D=v.length;P<D;++P){let N=v[P],G=N.start,W=N.count;for(let z=G,E=G+W;z<E;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let r=new M,s=new M,o=new M,a=new M,c=new M,l=new M,u=new M,d=new M;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),m=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,g),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,p=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?f=c[m]*a.data.stride+a.offset:f=c[m]*u;for(let x=0;x<u;x++)h[p++]=l[f++]}return new pn(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xf=new ke,Ur=new zr,ta=new ys,qf=new M,na=new M,ia=new M,ra=new M,oc=new M,sa=new M,$f=new M,oa=new M,Lt=class extends Si{constructor(e=new gt,t=new ya){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){sa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],d=s[c];u!==0&&(oc.fromBufferAttribute(d,e),o?sa.addScaledVector(oc,u):sa.addScaledVector(oc.sub(t),u))}t.add(sa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),Ur.copy(e.ray).recast(e.near),!(ta.containsPoint(Ur.origin)===!1&&(Ur.intersectSphere(ta,qf)===null||Ur.origin.distanceToSquared(qf)>(e.far-e.near)**2))&&(Xf.copy(s).invert(),Ur.copy(e.ray).applyMatrix4(Xf),!(n.boundingBox!==null&&Ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ur)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],x=o[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,_=b;y<_;y+=3){let S=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);r=aa(this,x,e,n,l,u,d,S,R,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let v=a.getX(g),b=a.getX(g+1),y=a.getX(g+2);r=aa(this,o,e,n,l,u,d,v,b,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,m=h.length;p<m;p++){let g=h[p],x=o[g.materialIndex],v=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=v,_=b;y<_;y+=3){let S=y,R=y+1,P=y+2;r=aa(this,x,e,n,l,u,d,S,R,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let g=p,x=m;g<x;g+=3){let v=g,b=g+1,y=g+2;r=aa(this,o,e,n,l,u,d,v,b,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function am(i,e,t,n,r,s,o,a){let c;if(e.side===Qf?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===ha,a),c===null)return null;oa.copy(a),oa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(oa);return l<t.near||l>t.far?null:{distance:l,point:oa.clone(),object:i}}function aa(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,na),i.getVertexPosition(c,ia),i.getVertexPosition(l,ra);let u=am(i,e,t,n,na,ia,ra,$f);if(u){let d=new M;dr.getBarycoord($f,na,ia,ra,d),r&&(u.uv=dr.getInterpolatedAttribute(r,a,c,l,d,new Le)),s&&(u.uv1=dr.getInterpolatedAttribute(s,a,c,l,d,new Le)),o&&(u.normal=dr.getInterpolatedAttribute(o,a,c,l,d,new M),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new M,materialIndex:0};dr.getNormal(na,ia,ra,h.normal),u.face=h,u.barycoord=d}return u}var Vr=class i extends gt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,o,s,0),p("z","y","x",1,-1,n,t,-e,o,s,1),p("x","z","y",1,1,e,n,t,r,o,2),p("x","z","y",1,-1,e,n,-t,r,o,3),p("x","y","z",1,-1,e,t,n,r,s,4),p("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(d,2));function p(m,g,x,v,b,y,_,S,R,P,D){let N=y/R,G=_/P,W=y/2,z=_/2,E=S/2,w=R+1,F=P+1,B=0,J=0,q=new M;for(let U=0;U<F;U++){let V=U*G-z;for(let ne=0;ne<w;ne++){let ze=ne*N-W;q[m]=ze*v,q[g]=V*b,q[x]=E,l.push(q.x,q.y,q.z),q[m]=0,q[g]=0,q[x]=S>0?1:-1,u.push(q.x,q.y,q.z),d.push(ne/R),d.push(1-U/P),B+=1}}for(let U=0;U<P;U++)for(let V=0;V<R;V++){let ne=h+V+w*U,ze=h+V+w*(U+1),ot=h+(V+1)+w*(U+1),me=h+(V+1)+w*U;c.push(ne,ze,me),c.push(ze,ot,me),J+=6}a.addGroup(f,J,D),f+=J,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ld(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=ld(i[t]);for(let r in n)e[r]=n[r]}return e}var Ma=class extends Si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=hr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fr=new M,jf=new Le,Yf=new Le,eo=class extends Ma{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wc*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fr.x,fr.y).multiplyScalar(-e/fr.z),fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fr.x,fr.y).multiplyScalar(-e/fr.z)}getViewSize(e,t){return this.getViewBounds(e,jf,Yf),t.subVectors(Yf,jf)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ol*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bs=class extends Si{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ac=new M,lm=new M,cm=new Re,hi=class{constructor(e=new M(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ac.subVectors(n,t).cross(lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ac),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cm.getNormalMatrix(e),r=this.coplanarPoint(ac).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Br=new ys,um=new Le(.5,.5),la=new M,to=class{constructor(e=new hi,t=new hi,n=new hi,r=new hi,s=new hi,o=new hi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hr,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],m=s[9],g=s[10],x=s[11],v=s[12],b=s[13],y=s[14],_=s[15];if(r[0].setComponents(l-o,f-u,x-p,_-v).normalize(),r[1].setComponents(l+o,f+u,x+p,_+v).normalize(),r[2].setComponents(l+a,f+d,x+m,_+b).normalize(),r[3].setComponents(l-a,f-d,x-m,_-b).normalize(),n)r[4].setComponents(c,h,g,y).normalize(),r[5].setComponents(l-c,f-h,x-g,_-y).normalize();else if(r[4].setComponents(l-c,f-h,x-g,_-y).normalize(),t===hr)r[5].setComponents(l+c,f+h,x+g,_+y).normalize();else if(t===ma)r[5].setComponents(c,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){Br.center.set(0,0,0);let t=um.distanceTo(e.center);return Br.radius=.7071067811865476+t,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(la.x=r.normal.x>0?e.max.x:e.min.x,la.y=r.normal.y>0?e.max.y:e.min.y,la.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var no=class i extends gt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],p=0,m=[],g=n/2,x=0;v(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(f,2));function v(){let y=new M,_=new M,S=0,R=(t-e)/n;for(let P=0;P<=s;P++){let D=[],N=P/s,G=N*(t-e)+e;for(let W=0;W<=r;W++){let z=W/r,E=z*c+a,w=Math.sin(E),F=Math.cos(E);_.x=G*w,_.y=-N*n+g,_.z=G*F,d.push(_.x,_.y,_.z),y.set(w,R,F).normalize(),h.push(y.x,y.y,y.z),f.push(z,1-N),D.push(p++)}m.push(D)}for(let P=0;P<r;P++)for(let D=0;D<s;D++){let N=m[D][P],G=m[D+1][P],W=m[D+1][P+1],z=m[D][P+1];(e>0||D!==0)&&(u.push(N,G,z),S+=3),(t>0||D!==s-1)&&(u.push(G,W,z),S+=3)}l.addGroup(x,S,0),x+=S}function b(y){let _=p,S=new Le,R=new M,P=0,D=y===!0?e:t,N=y===!0?1:-1;for(let W=1;W<=r;W++)d.push(0,g*N,0),h.push(0,N,0),f.push(.5,.5),p++;let G=p;for(let W=0;W<=r;W++){let E=W/r*c+a,w=Math.cos(E),F=Math.sin(E);R.x=D*F,R.y=g*N,R.z=D*w,d.push(R.x,R.y,R.z),h.push(0,N,0),S.x=w*.5+.5,S.y=F*.5*N+.5,f.push(S.x,S.y),p++}for(let W=0;W<r;W++){let z=_+W,E=G+W;y===!0?u.push(E,E+1,z):u.push(E+1,E,z),P+=3}l.addGroup(x,P,y===!0?1:2),x+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Le:new M);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new M,r=[],s=[],o=[],a=new M,c=new ke;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new M)}s[0]=new M,o[0]=new M;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Fe(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Fe(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},io=class extends Jn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Le){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sa=class extends io{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nc(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,d){let h=(o-s)/l-(a-s)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var ca=new M,lc=new Nc,cc=new Nc,uc=new Nc,wi=class extends Jn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new M){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(ca.subVectors(r[0],r[1]).add(r[0]),l=ca);let d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ca.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ca),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(u),f);m<1e-4&&(m=1),p<1e-4&&(p=m),g<1e-4&&(g=m),lc.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,p,m,g),cc.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,p,m,g),uc.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,p,m,g)}else this.curveType==="catmullrom"&&(lc.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),cc.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),uc.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(lc.calc(c),cc.calc(c),uc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new M().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zf(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function fm(i,e){let t=1-i;return t*t*e}function dm(i,e){return 2*(1-i)*i*e}function hm(i,e){return i*i*e}function Ys(i,e,t,n){return fm(i,e)+dm(i,t)+hm(i,n)}function pm(i,e){let t=1-i;return t*t*t*e}function mm(i,e){let t=1-i;return 3*t*t*i*e}function gm(i,e){return 3*(1-i)*i*i*e}function xm(i,e){return i*i*i*e}function Zs(i,e,t,n,r){return pm(i,e)+mm(i,t)+gm(i,n)+xm(i,r)}var wa=class extends Jn{constructor(e=new Le,t=new Le,n=new Le,r=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Le){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Zs(e,r.x,s.x,o.x,a.x),Zs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Aa=class extends Jn{constructor(e=new M,t=new M,n=new M,r=new M){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new M){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Zs(e,r.x,s.x,o.x,a.x),Zs(e,r.y,s.y,o.y,a.y),Zs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ta=class extends Jn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends Jn{constructor(e=new M,t=new M){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new M){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new M){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Jn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ys(e,r.x,s.x,o.x),Ys(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends Jn{constructor(e=new M,t=new M,n=new M){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new M){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ys(e,r.x,s.x,o.x),Ys(e,r.y,s.y,o.y),Ys(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Zf(a,c.x,l.x,u.x,d.x),Zf(a,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Le().fromArray(r))}return this}},vm=Object.freeze({__proto__:null,ArcCurve:Sa,CatmullRomCurve3:wi,CubicBezierCurve:wa,CubicBezierCurve3:Aa,EllipseCurve:io,LineCurve:Ta,LineCurve3:Ea,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:ro,SplineCurve:Ra});var so=class i extends gt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new M,h=new M,f=[],p=[],m=[],g=[];for(let x=0;x<=n;x++){let v=[],b=x/n,y=0;x===0&&o===0?y=.5/t:x===n&&c===Math.PI&&(y=-.5/t);for(let _=0;_<=t;_++){let S=_/t;d.x=-e*Math.cos(r+S*s)*Math.sin(o+b*a),d.y=e*Math.cos(o+b*a),d.z=e*Math.sin(r+S*s)*Math.sin(o+b*a),p.push(d.x,d.y,d.z),h.copy(d).normalize(),m.push(h.x,h.y,h.z),g.push(S+y,1-b),v.push(l++)}u.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let b=u[x][v+1],y=u[x][v],_=u[x+1][v],S=u[x+1][v+1];(x!==0||o>0)&&f.push(b,y,S),(x!==n-1||c<Math.PI)&&f.push(y,_,S)}this.setIndex(f),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(m,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var oo=class i extends gt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new M,d=new M,h=new M;for(let f=0;f<=n;f++)for(let p=0;p<=r;p++){let m=p/r*s,g=f/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(m),d.y=(e+t*Math.cos(g))*Math.sin(m),d.z=t*Math.sin(g),a.push(d.x,d.y,d.z),u.x=e*Math.cos(m),u.y=e*Math.sin(m),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(p/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=r;p++){let m=(r+1)*f+p-1,g=(r+1)*(f-1)+p-1,x=(r+1)*(f-1)+p,v=(r+1)*f+p;o.push(m,g,v),o.push(g,x,v)}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $i=class i extends gt{constructor(e=new ro(new M(-1,-1,0),new M(-1,1,0),new M(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new M,c=new M,l=new Le,u=new M,d=[],h=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new Ye(d,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(f,2));function m(){for(let b=0;b<t;b++)g(b);g(s===!1?t:0),v(),x()}function g(b){u=e.getPointAt(b/t,u);let y=o.normals[b],_=o.binormals[b];for(let S=0;S<=r;S++){let R=S/r*Math.PI*2,P=Math.sin(R),D=-Math.cos(R);c.x=D*y.x+P*_.x,c.y=D*y.y+P*_.y,c.z=D*y.z+P*_.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function x(){for(let b=1;b<=t;b++)for(let y=1;y<=r;y++){let _=(r+1)*(b-1)+(y-1),S=(r+1)*b+(y-1),R=(r+1)*b+y,P=(r+1)*(b-1)+y;p.push(_,S,P),p.push(S,R,P)}}function v(){for(let b=0;b<=t;b++)for(let y=0;y<=r;y++)l.x=b/t,l.y=y/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new vm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ua(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ym(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pa=class extends Hr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case vc:s=e,a=2*t-n;break;case yc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case vc:o=e,c=2*n-t;break;case yc:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,g=m*p,x=-h*g+2*h*m-h*p,v=(1+h)*g+(-1.5-2*h)*m+(-.5+h)*p+1,b=(-1-f)*g+(1.5+f)*m+.5*p,y=f*g-f*m;for(let _=0;_!==a;++_)s[_]=x*o[u+_]+v*o[l+_]+b*o[c+_]+y*o[d+_];return s}},Ia=class extends Hr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*d+o[c+h]*u;return s}},La=class extends Hr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ua(t,this.TimeBufferType),this.values=ua(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ua(e.times,Array),values:ua(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&ym(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===fa,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let m=t[d+p];if(m!==t[h+p]||m!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=pa;var mr=class extends zn{constructor(e,t,n){super(e,t,n)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Ks;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}};Da.prototype.ValueTypeName="color";var Fa=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}};Fa.prototype.ValueTypeName="number";var ka=class extends Hr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)pi.slerpFlat(s,0,o,l-a,o,l,c);return s}},ao=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends zn{constructor(e,t,n){super(e,t,n)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Ks;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends zn{constructor(e,t,n,r){super(e,t,n,r)}};Ua.prototype.ValueTypeName="vector";var Ba=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},cd=new Ba,Na=class{constructor(e){this.manager=e!==void 0?e:cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oc="\\[\\]\\.:\\/",bm=new RegExp("["+Oc+"]","g"),zc="[^"+Oc+"]",_m="[^"+Oc.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",zc),Sm=/(WCOD+)?/.source.replace("WCOD",_m),wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zc),Am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zc),Tm=new RegExp("^"+Mm+Sm+wm+Am+"$"),Em=["material","materials","bones","map"],Ec=class{constructor(e,t,n){let r=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bm,"")}static parseTrackName(e){let t=Tm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Em.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=Ec;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N1=new Float32Array(1);var Jf=new ke,lo=class{constructor(e,t,n=0,r=1/0){this.ray=new zr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jf),this}intersectObject(e,t=!0,n=[]){return Cc(e,this,n,t),n.sort(Kf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Cc(e[r],this,n,t);return n.sort(Kf),n}};function Kf(i,e){return i.distance-e.distance}function Cc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Cc(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var Fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$m=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,i0=`#define PI 3.141592653589793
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
} // validated`,r0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,L0=`struct PhysicalMaterial {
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
}`,D0=`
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G0=`#if defined( USE_POINTS_UV )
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
#endif`,W0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,Z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Hg=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,qg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,Zg=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,ex=`#define NORMAL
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
}`,tx=`#define PHONG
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
}`,nx=`#define PHONG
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
}`,ix=`#define STANDARD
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
}`,rx=`#define STANDARD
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
}`,sx=`#define TOON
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
}`,ox=`#define TOON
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
}`,ax=`uniform float size;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,ux=`uniform vec3 color;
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
}`,fx=`uniform float rotation;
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
}`,dx=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Fm,alphahash_pars_fragment:km,alphamap_fragment:Um,alphamap_pars_fragment:Bm,alphatest_fragment:Nm,alphatest_pars_fragment:Om,aomap_fragment:zm,aomap_pars_fragment:Vm,batching_pars_vertex:Hm,batching_vertex:Gm,begin_vertex:Wm,beginnormal_vertex:Xm,bsdfs:qm,iridescence_fragment:$m,bumpmap_pars_fragment:jm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:Zm,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:Km,color_fragment:Qm,color_pars_fragment:e0,color_pars_vertex:t0,color_vertex:n0,common:i0,cube_uv_reflection_fragment:r0,defaultnormal_vertex:s0,displacementmap_pars_vertex:o0,displacementmap_vertex:a0,emissivemap_fragment:l0,emissivemap_pars_fragment:c0,colorspace_fragment:u0,colorspace_pars_fragment:f0,envmap_fragment:d0,envmap_common_pars_fragment:h0,envmap_pars_fragment:p0,envmap_pars_vertex:m0,envmap_physical_pars_fragment:T0,envmap_vertex:g0,fog_vertex:x0,fog_pars_vertex:v0,fog_fragment:y0,fog_pars_fragment:b0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:M0,lights_lambert_fragment:S0,lights_lambert_pars_fragment:w0,lights_pars_begin:A0,lights_toon_fragment:E0,lights_toon_pars_fragment:C0,lights_phong_fragment:R0,lights_phong_pars_fragment:P0,lights_physical_fragment:I0,lights_physical_pars_fragment:L0,lights_fragment_begin:D0,lights_fragment_maps:F0,lights_fragment_end:k0,logdepthbuf_fragment:U0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:O0,map_fragment:z0,map_pars_fragment:V0,map_particle_fragment:H0,map_particle_pars_fragment:G0,metalnessmap_fragment:W0,metalnessmap_pars_fragment:X0,morphinstance_vertex:q0,morphcolor_vertex:$0,morphnormal_vertex:j0,morphtarget_pars_vertex:Y0,morphtarget_vertex:Z0,normal_fragment_begin:J0,normal_fragment_maps:K0,normal_pars_fragment:Q0,normal_pars_vertex:eg,normal_vertex:tg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:sg,iridescence_pars_fragment:og,opaque_fragment:ag,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:ug,dithering_fragment:fg,dithering_pars_fragment:dg,roughnessmap_fragment:hg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:xg,shadowmask_pars_fragment:vg,skinbase_vertex:yg,skinning_pars_vertex:bg,skinning_vertex:_g,skinnormal_vertex:Mg,specularmap_fragment:Sg,specularmap_pars_fragment:wg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Tg,transmission_fragment:Eg,transmission_pars_fragment:Cg,uv_pars_fragment:Rg,uv_pars_vertex:Pg,uv_vertex:Ig,worldpos_vertex:Lg,background_vert:Dg,background_frag:Fg,backgroundCube_vert:kg,backgroundCube_frag:Ug,cube_vert:Bg,cube_frag:Ng,depth_vert:Og,depth_frag:zg,distanceRGBA_vert:Vg,distanceRGBA_frag:Hg,equirect_vert:Gg,equirect_frag:Wg,linedashed_vert:Xg,linedashed_frag:qg,meshbasic_vert:$g,meshbasic_frag:jg,meshlambert_vert:Yg,meshlambert_frag:Zg,meshmatcap_vert:Jg,meshmatcap_frag:Kg,meshnormal_vert:Qg,meshnormal_frag:ex,meshphong_vert:tx,meshphong_frag:nx,meshphysical_vert:ix,meshphysical_frag:rx,meshtoon_vert:sx,meshtoon_frag:ox,points_vert:ax,points_frag:lx,shadow_vert:cx,shadow_frag:ux,sprite_vert:fx,sprite_frag:dx},ee={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},ud={basic:{uniforms:mn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:mn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:mn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:mn([ee.common,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.roughnessmap,ee.metalnessmap,ee.fog,ee.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:mn([ee.common,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.gradientmap,ee.fog,ee.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:mn([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:mn([ee.points,ee.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:mn([ee.common,ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:mn([ee.common,ee.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:mn([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:mn([ee.sprite,ee.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:mn([ee.common,ee.displacementmap,{referencePosition:{value:new M},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:mn([ee.lights,ee.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};ud.physical={uniforms:mn([ud.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var Gr=(1+Math.sqrt(5))/2,_s=1/Gr,w2=[new M(-Gr,_s,0),new M(Gr,_s,0),new M(-_s,0,Gr),new M(_s,0,Gr),new M(0,Gr,-_s),new M(0,Gr,_s),new M(-1,1,-1),new M(1,1,-1),new M(-1,1,1),new M(1,1,1)];var A2=new Float32Array(16),T2=new Float32Array(9),E2=new Float32Array(4);var C2={[Rc]:Pc,[Ic]:Fc,[Lc]:kc,[Js]:Dc,[Pc]:Rc,[Fc]:Ic,[kc]:Lc,[Dc]:Js};var Ai=41,tn=1,fd=400,xr=3,Oa=[-16,32.6,19],xt=i=>!!(i.objects.water?.riseX||i.objects.water?.riseY);function Wr(i){let e=i.riseX/fd,t=-i.riseY/fd;return{x:e,y:Math.sqrt(1-e*e-t*t),z:t}}function dd(i){let{x:e,y:t,z:n}=Wr(i),r=new pi().setFromUnitVectors(new M(e,t,n),new M(0,1,0));return new ke().makeTranslation(0,tn,0).multiply(new ke().makeRotationFromQuaternion(r)).multiply(new ke().makeTranslation(0,-tn,0))}function hd(i,e){let t=Ai/2,n=[],r=[[-t,-t],[-t,t],[t,t],[t,-t]].map(([o,a])=>({x:o,z:a,h:(e-i.x*o-i.z*a)/i.y})),s=r.at(-1);for(let o of r){if(s.h*o.h<0){let a=s.h/(s.h-o.h);n.push({x:s.x+a*(o.x-s.x),z:s.z+a*(o.z-s.z),h:0})}o.h>=0&&n.push(o),s=o}return n}function hx(i){let e=i[0],t=0;for(let n=2;n<i.length;n++){let r=i[n-1],s=i[n],o=(r.z-e.z)*(s.x-e.x)-(r.x-e.x)*(s.z-e.z);t+=o*(e.h+r.h+s.h)/6}return t}function Vc(i){if(!i.fill)return 0;let e=Wr(i),t=i.fill*e.y,n=(Math.abs(e.x)+Math.abs(e.z))*Ai/2;if(t>=n)return t;let r=-n,s=Ai**2*i.fill;for(let o=0;o<36;o++){let a=(r+t)/2;hx(hd(e,a))<s?r=a:t=a}return t}function pd(i){return i.fill?hd(Wr(i),Vc(i)):[]}var fe=Math.PI/180,at=100,ge=-129.5,ct={slabs:["Solid water",30,10,30,10],water:["Water phantom",42,32,42,31],chamber:["Farmer chamber",17,.8,.8,.4],bb:["Ball-bearing phantom",10,10,10,5],ruler:["Ruler",30,.3,3,.3]},cn=i=>i.slabCount??5,Kn=(i,e)=>e==="slabs"?2*cn(i):ct[e][4];function Ms(i){let e=i.objects.slabs?.h??0,t=e+Kn(i,"slabs"),n=["ruler","chamber"].some(r=>i.objects[r]?.h===t);return Math.min(10,Math.floor(((n?59:60)-e)/2))}function Hc(i,e){if(!i.objects.slabs||!Number.isInteger(e)||e<1||e>Ms(i))return!1;let t=i.objects.slabs.h+Kn(i,"slabs");for(let n of["ruler","chamber"]){let r=i.objects[n];r?.h===t&&(r.h=i.objects.slabs.h+e*2)}return i.slabCount=e,!0}var dt=30,Wt=Array.from({length:60},(i,e)=>{let t=e<10?e-20:e<50?(e-30)/2:e-40;return[t,t+(e<10||e>=50?1:.5)]});function vr(){return{g:0,c:0,rot:0,x:0,y:0,z:-10,x1:-5,x2:5,y1:-5,y2:5,leaves:Wt.map(()=>[-20,20]),pair:30,laser:!0,laserMm:{x:0,y:0,z:0},light:!0,beam:!0,markers:!1,cut:!1,mv:!1,kv:!1,carried:{},objects:{slabs:{x:0,y:0,h:0,r:0}},active:"slabs"}}var Oe=(i,e,t)=>Math.min(t,Math.max(e,i));function uo(i){return Wt.map(([e,t],n)=>[Math.max(i.x1,i.leaves[n][0]),Math.min(i.x2,i.leaves[n][1]),Math.max(i.y1,e),Math.min(i.y2,t)]).filter(([e,t,n,r])=>e<t&&n<r)}var Vn=(...i)=>new M(...i),Ss=i=>new ke().makeRotationZ(-fe*i.g),jt=i=>Ss(i).multiply(new ke().makeRotationY(-fe*i.c)),mi=i=>new ke().makeRotationY(fe*i.rot).multiply(new ke().makeTranslation(i.x,i.z,-i.y)),ln=(i,e)=>{let t=i.objects[e];if(e==="chamber"&&t.mounted&&xt(i))return ln(i,"water").multiply(new ke().makeTranslation(0,t.h-i.objects.water.h,0));let n=mi(i).multiply(new ke().makeTranslation(t.x,t.h,-t.y)).multiply(new ke().makeRotationY(fe*t.r));return e==="water"&&xt(i)?n.multiply(dd(t)):n},Mt=i=>i.objects.water?.fill!=null,it=i=>i.objects.water?i.objects.water.fill??dt:0;function vt(i,e){let t=ln(i,e);if(e!=="water")return Vn(0,Kn(i,e),0).applyMatrix4(t);let n=Vn(0,tn,0).applyMatrix4(t);return n.y+=xt(i)?Vc(i.objects.water):it(i),n}function gn(i,e){let t=i.objects[e];if(xt(i)&&(e==="water"||e==="chamber"&&t.mounted)){let n=vt(i,e).applyMatrix4(mi(i).invert());i.x=-n.x,i.y=n.z,i.z=-n.y;return}i.x=-t.x,i.y=-t.y,i.z=-t.h-(e==="water"?tn+it(i):Kn(i,e))}function Xr(i){return Vn(0,at,0).applyMatrix4(Ss(i))}function yr(i){let e=Xr(i);Math.abs(e.x)<1e-10&&(e.x=0),Math.abs(e.y)<1e-10&&(e.y=0);let t=new zr(e,e.clone().normalize().negate()),n=1/0,r="";function s(o,a,c,l,u=1/0){let d=t.clone().applyMatrix4(o.clone().invert()).intersectBox(new On(a,c),Vn());if(!d||(d.applyMatrix4(o),d.y>u&&(t.direction.y>=0||(t.at((u-e.y)/t.direction.y,d),!new On(a,c).containsPoint(d.clone().applyMatrix4(o.clone().invert()))))))return;let h=d.distanceTo(e);h<n&&(n=h,r=l)}s(mi(i),Vn(-26,-5,-62),Vn(26,0,166),"Couch");for(let o in i.objects){let[a,c,l,u]=ct[o];if(o==="slabs"&&(l=Kn(i,o)),o==="water"&&(l=tn+it(i),xt(i))){let h=ln(i,o),f=Vn(-c/2,0,-u/2);s(h,f,Vn(c/2,tn,u/2),a),it(i)&&s(h,f,Vn(c/2,ct.water[2],u/2),a,vt(i,o).y);continue}let d=o==="chamber"?-2:-c/2;s(ln(i,o),Vn(d,0,-u/2),Vn(d+c,l,u/2),a)}return{distance:n,name:r}}function qr(i,e){if(xt(i))return;let t=i.objects.water.h+tn+it(i);i.objects.chamber.h=t-Oe(e,0,it(i))-ct.chamber[4]}function md(i){delete i.carried.water,i.g=0,i.objects={water:{x:0,y:0,h:0,r:0}},gn(i,"water")}function fo(i){md(i),delete i.carried.chamber,i.objects.chamber={x:0,y:0,h:0,r:0},i.active="chamber",qr(i,5)}function za(i){md(i),i.active="water",i.refDrift=0,Object.assign(i.objects.water,{fill:0,riseX:0,riseY:0}),i.z-=5}function Va(i){delete i.carried.chamber;let{x:e,y:t,h:n,r}=i.objects.water;i.objects.chamber={x:e,y:t,h:n+ct.water[4]-5-ct.chamber[4],r,mounted:!0,connected:!1}}function $r(i,e=0){let{water:t,chamber:n}=i.objects;if(t?.fill==null||!n?.mounted)return;i.active==="water"&&Object.assign(n,{x:t.x,y:t.y,r:t.r,h:n.h+e});let r=n.h+ct.chamber[4]-t.h;(r<tn-1e-9||r>ct.water[4]+1e-9||["x","y","r"].some(s=>n[s]!==t[s]))&&(n.mounted=n.connected=!1)}function Je(i){if(!i.objects.water||!i.objects.chamber)return null;let e=it(i),t=vt(i,"water"),n=vt(i,"chamber"),r=ln(i,"water").invert(),s=n.clone().applyMatrix4(r);function o(u){return Math.max(Math.abs(u.x),Math.abs(u.z))<=Ai/2+1e-9}let a=i.g%360===0,c=Vn(0,t.y,0).applyMatrix4(r),l=e&&o(s)?t.y-n.y:null;return{vertical:a,ssd:e&&a&&o(c)&&c.y>=tn-1e-9?at-t.y:null,offset:a?Math.hypot(n.x,n.z):null,depth:l,submerged:l!=null&&l>=-1e-9&&s.y>=tn-1e-9,center:n,surface:t}}function ho(i){let{x:e,y:t,z:n}=i.laserMm;return Vn(e/10,n/10,-t/10)}function Qn(i){if(!i.objects.bb)return null;let e=vt(i,"bb"),t=[e.x*10,-e.z*10,e.y*10],{x:n,y:r,z:s}=i.laserMm,o=[n,r,s],a=o.map((c,l)=>c-t[l]);return{ball:t,laser:o,residual:a,distance:Math.hypot(...a)}}function jr(i,e="baseline"){delete i.carried.bb,i.objects={bb:{x:0,y:0,h:0,r:0}},i.active="bb",i.rot=0,gn(i,"bb"),Object.assign(i,{laser:!0,beam:!1,light:!1,markers:!1,cut:!1}),i.laserMm={x:0,y:0,z:0},e==="laser"&&(i.laserMm={x:3,y:-4,z:0}),e==="couch"&&(i.x=-.3,i.y=.4)}var Yr=Array.from({length:10},(i,e)=>5+10*e);function gd(i,e){return!Mt(i)||e!==0&&!Yr.includes(e)?!1:(i.active="water",i.objects.water.y=e?-e:0,$r(i),!0)}var Gc=[[0,50],[.5,175],[1,225],[1.5,245],[2,250],[3,244],[5,220],[10,170],[15,130],[20,100],[25,77],[30,59]],mo=2;function ws(i){if(!Number.isFinite(i)||i<0||i>30)return null;for(let e=1;e<Gc.length;e++){let[t,n]=Gc[e];if(i<=t){let[r,s]=Gc[e-1];return s+(i-r)*(n-s)/(t-r)}}}function Wc(i,e){if(Mt(i)){if(xt(i))return{error:"Level the tank using the X and Y screw pairs before recording."};if(it(i)!==dt)return{error:"Fill the tank to 30 cm for the synthetic profile."};if(!i.objects.chamber?.mounted)return{error:"Mount the chamber on the scanning rail."};if(!i.objects.chamber.connected)return{error:"Connect the chamber cable to the meter."}}return e?.vertical?e.submerged?null:{error:"Move the cavity center into the water."}:{error:"Use the tank and chamber at gantry 0\xB0."}}function Xc(i){return i.x1!==-5||i.x2!==5||i.y1!==-5||i.y2!==5?{error:"In Field, select the 10 \xD7 10 cm jaw preset."}:i.leaves.some(([e,t])=>e!==-20||t!==20)?{error:"In Field, choose Retract all under Multileaf collimator."}:null}function xn(i,e){let t=Wc(i,e);if(t)return t;if(e.offset>1e-7)return{error:"Center the cavity on the beam axis."};if(e.ssd==null||Math.abs(e.ssd-100)>1e-7)return{error:"Align the water surface to isocenter for 100 cm SSD."};if(i.objects.ruler)return{error:"Remove the ruler for this exercise."};let n=Xc(i);if(n)return n;let r=Math.max(0,Math.round(e.depth*10)/10);return{depth:r,reading:ws(r)}}function Ha(i){let e=i.get(mo);return[...i].sort(([t],[n])=>t-n).map(([t,n])=>({depth:t,reading:n,pdd:e==null?null:100*n/e}))}function xd(i){return["depth_cm,synthetic_signal_au,synthetic_pdd_percent,ssd_cm,field_width_cm,field_height_cm",...i.map(({depth:e,reading:t,pdd:n})=>[e.toFixed(1),t.toFixed(2),n?.toFixed(2)??"",100,10,10].join(","))].join(`\r
`)+`\r
`}var qc=.2,po=500;function vd(i,e,t){if(!Number.isInteger(t)||t<1||t>po)return{error:"Select 1\u2013"+po+" whole monitor units."};let n=xn(i,e);if(n.error)return n;let r=qc*n.reading/ws(mo);return{depth:n.depth,mu:t,charge:t*r}}function br(i){let e=i.find(n=>n.depth===mo),t=e&&e.charge/e.mu;return i.map(({depth:n,mu:r,charge:s})=>{let o=s/r;return{depth:n,mu:r,charge:s,reading:o,pdd:t==null?null:100*(o/t)}})}function $c(i){return["exposure,depth_cm,mu,synthetic_charge_nc,synthetic_nc_per_mu,synthetic_pdd_percent,ssd_cm,field_width_cm,field_height_cm",...i.map(({depth:e,mu:t,charge:n,reading:r,pdd:s},o)=>[o+1,e.toFixed(1),t,n.toFixed(6),r.toFixed(6),s?.toFixed(2)??"",100,10,10].join(","))].join(`\r
`)+`\r
`}var Yi=[5,10,15,20];function jc(i){return Yi.find(e=>i.x1===-e/2&&i.y1===-e/2&&i.x2===e/2&&i.y2===e/2)}function yd(i,e,t){if(!i.objects.chamber||!i.objects.water)return!1;if(e==="width"&&Yi.includes(t))i.x1=i.y1=-t/2,i.x2=i.y2=t/2;else if(e==="position"&&!i.rot&&Number.isFinite(t)&&Math.abs(t)<=12){let n=t-i.objects.chamber.x;if(Math.abs(n)>30)return!1;i.x=Math.round(n*10)/10}else return!1;return!0}function Zr(i,e=Je(i)){let t=Wc(i,e);if(t)return t;if(i.rot||i.c%360)return{error:"Use zero couch and collimator angles."};if(i.objects.ruler)return{error:"Remove the ruler."};if(i.leaves.some(([a,c])=>a!==-20||c!==20))return{error:"Retract all leaves in Field."};if(Math.abs(e.center.z)>1e-7)return{error:"Align the chamber in Y."};if(e.ssd==null||Math.abs(e.ssd-100)>1e-7)return{error:"Align the tank for 100 cm SSD."};if(Math.abs(e.depth-5)>1e-7)return{error:"Select a cavity depth of 5 cm."};let n=jc(i);if(!n)return{error:"Select a square field for the survey."};let r=Math.round(e.center.x*10)/10;if(Math.abs(r)>12||Math.abs(r-e.center.x)>1e-7)return{error:"Set chamber X between \u221212 and +12 cm in 0.1 cm steps."};let s=n/2*(at+5)/at,o=Oe(.5+s-Math.abs(r),0,1);return{width:n,x:r,reading:ws(5)*(1+.006*(n-10))*o}}function go(i){let e=i.find(t=>t.width===10&&t.x===0);return i.map(t=>({...t,factor:t.x===0&&e?t.reading/e.reading:null}))}function bd(i){return["square_cm,chamber_x_cm,depth_cm,ssd_cm,synthetic_signal_au,synthetic_output_factor",...go(i).map(e=>[e.width,e.x.toFixed(1),5,100,e.reading.toFixed(3),e.factor?.toFixed(4)??""].join(","))].join(`\r
`)+`\r
`}function Ga(i,e){let t=new Map(i.filter(c=>c.width===e).map(c=>[c.x,c.reading])),n=t.get(0);if(!(n>0))return null;function r(c){let l=[...t].filter(([p])=>c*p>=0).sort(([p],[m])=>c*(p-m));function u(p){let m=n*p;for(let g=1;g<l.length;g++){let[x,v]=l[g-1],[b,y]=l[g];if(y===m)return b;if(v>m&&y<m&&Math.abs(b-x)<=.500001)return x+(m-v)*(b-x)/(y-v)}return null}let d=u(.5),h=u(.8),f=u(.2);return{mid:d,inner:h,outer:f,penumbra:h==null||f==null?null:Math.abs(f-h)}}let s=r(-1),o=r(1),a=s.mid==null||o.mid==null?null:o.mid-s.mid;return{left:s,right:o,span:a}}var px=[0,-4.9,-5.2,-5.6,4.9,5.2,5.6],Yc=i=>px.find(e=>!i.some(t=>t.width===10&&t.x===e));function Wa(i){let e=Ga(i,10);return e?.span==null||e.left.penumbra==null||e.right.penumbra==null?"":"10 \xD7 10 cm \xB7 Width "+e.span.toFixed(2)+" cm \xB7 80\u201320% L / R "+e.left.penumbra.toFixed(2)+" / "+e.right.penumbra.toFixed(2)+" cm"}var _d=[["coincidence","simulation","Field edges","The marked field and the projected square appear to disagree. Can you repeat the comparison?","Which edges moved and by how many millimeters? Describe the direction of the change."],["star","office","Slit alignment","One line looks displaced on the composite. I need the same six angles on both runs.","Compare the fitted centers and largest misses. Which angle would you revisit?"],["fence","planning","Leaf positions","A narrow stripe looks uneven. Check the same leaf pair across all five pickets.","Record the pair number and compare the gap and center error for that pair."]];function mx(i=new Date){return Math.floor(Date.UTC(i.getFullYear(),i.getMonth(),i.getDate())/864e5)}var Zc=class{constructor(e){this.day=e,this.date=new Date(e*864e5).toISOString().slice(0,10);let[t,n,r,s,o]=_d[e%_d.length];Object.assign(this,{task:t,room:n,title:r,request:s,question:o}),this.seed=1+e*7919%999999,t==="fence"&&(this.pair=1+17*this.seed%60,this.request+=" Start with pair "+this.pair+" and compare its neighbors.")}started=!1;sent=!1;note="";samples=[];get next(){return[0,this.seed][this.samples.length]}get stage(){return this.sent?"Handed off":["Baseline","Hidden fault \xB7 Set "+this.seed,"Compare and hand off"][this.samples.length]}add(e,t,n){return!this.started||this.sent||this.samples.length>=2||e!==this.task||t!==this.next?!1:(this.samples.push(n),!0)}finish(){return this.samples.length!==2||!this.note.trim()?!1:(this.sent=!0,!0)}report(){return[this.date+" \xB7 "+this.title+" \xB7 "+this.stage,...this.samples,this.note].filter(Boolean).join(`
`)}},xo=class{history=new Map;constructor(e=mx()){this.today=e,this.select(e)}select(e){!Number.isInteger(e)||e<1||e>99999||(this.history.has(e)||this.history.set(e,new Zc(e)),this.current=this.history.get(e))}report(){return[...this.history.values()].filter(e=>e.started).map(e=>e.report())}};function Jc(i,e,t=!0){return`<div class="briefing">
    <small>Daily investigation \xB7 ${i.date} \xB7 Optional</small>
    <h3>${i.title} \xB7 ${e}</h3>
    <p>${i.sent?"Thanks for the comparison. Both runs and your note are in the shift handoff.":i.request}</p>
    <b>${i.stage}</b>
    <output id="dayEntries"></output>
    ${i.samples.length===2?`<p>${i.question}</p>
      <label>Your comparison<textarea maxlength="600" id="dayNote" rows="2" ${i.sent?"readonly":""}></textarea></label>
      ${i.sent?"":'<button class="action" id="sendDay" disabled>Hand off to '+e+"</button>"}`:`<p>${i.samples.length?"Return to the pendant, prepare the suggested fault and save the second composite.":"Prepare solid water at the pendant. Save a complete baseline, then repeat with the assigned fault. Return here to compare both."}</p>
      <button class="action" id="takeDay">${i.started?"Continue":"Start"} \xB7 ${i.task==="coincidence"?"Field coincidence":i.task==="star"?"Star shot":"Picket fence"}</button>`}
    ${t?'<div class="row"><button class="border" id="prevDay">Previous day</button><button class="border" id="todayDay">Today</button><button class="border" id="nextDay">Next day</button></div>':""}
  </div>`}function Kc(i,e,t){let n=i.current,r=a=>document.getElementById(a);r("dayEntries").textContent=n.samples.join(`
`);for(let[a,c]of[["prevDay",n.day-1],["todayDay",i.today],["nextDay",n.day+1]])r(a)&&(r(a).onclick=()=>{i.select(c),t()});r("takeDay")&&(r("takeDay").onclick=()=>{n.started=!0,e[n.task]()});let s=r("dayNote"),o=r("sendDay");s&&(s.value=n.note),o&&(s.oninput=()=>{n.note=s.value,o.disabled=!n.note.trim()},s.oninput(),o.onclick=()=>{n.finish()&&t()})}var En=(i,e,t,n,r,s,o=.1)=>({label:i,unit:e,min:t,max:n,start:r,fault:s,step:o}),vo=(i,e,t=e[0])=>({label:i,options:e,start:t}),_r=(i,e)=>En(i,"mm",-5,5,0,e),Qc=En("Square field","cm",5,20,10),gx=En("Gantry","\xB0",0,360,0),Md=[0,30,60,90,120,150],Sd=[-80,-40,0,40,80],Cn={odi:{title:"ODI accuracy",task:"Move the solid water surface. Compare its geometric distance with the optical distance indicator.",inputs:{ssd:En("Surface distance","cm",90,110,100),bias:_r("ODI bias",3)}},jaws:{title:"Jaw positions & field size",task:"Select a jaw. Compare its edge and the opening at isocenter with the requested square.",inputs:{size:Qc,edge:vo("Test jaw",["X1","X2","Y1","Y2"],"X2"),bias:_r("Jaw shift",3)}},angles:{title:"Gantry & collimator angles",task:"Rotate one axis. Compare the dial with the orientation of the source or aperture. Try crossing 0\xB0.",inputs:{axis:vo("Axis",["Gantry","Collimator"]),dial:En("Dial","\xB0",0,360,90),bias:En("Rotation error","\xB0",-5,5,0,2)}},couch:{title:"Couch travel",task:"Track the ball from isocenter. Reverse the travel and compare the signed displacement error.",inputs:{axis:vo("Room axis",["X","Y","Z"]),travel:En("Command","cm",-10,10,5),gain:En("Travel scale error","%",-10,10,0,4)}},coincidence:{title:"Light & radiation fields",task:"Compare the geometric light field with a synthetic radiation outline on the isocenter plane.",inputs:{size:Qc,dx:_r("Radiation X shift",3),dy:_r("Radiation Y shift",-2)}},star:{title:"Star shot \xB7 collimator",task:"Inspect six collimator slit axes. Shift the 60\xB0 slit and compare its miss with the fitted center.",inputs:{view:vo("Slit angle (\xB0)",Md,60),bias:_r("60\xB0 slit shift",3)}},fence:{title:"MLC picket fence",task:"Inspect five slit exposures. Shift one bank A tip across all five and compare the gap with 4 mm.",inputs:{pair:En("Leaf pair","",1,60,31,void 0,1),picket:vo("Picket X (mm)",Sd,0),bias:En("Bank A shift","mm",-3,3,0,2)}},wl:{title:"Winston\u2013Lutz",task:"Project the ball into a 2 \xD7 2 cm field. Rotate the gantry and compare the current miss with four cardinal views.",inputs:{angle:gx,dx:_r("Ball X",3),dy:_r("Ball Y",1),dz:_r("Ball Z",-2)}},output:{title:"Output constancy",task:"Compare the chamber signal with the stored 5 cm reference. Return to 5 cm to separate depth error from output drift.",inputs:{depth:En("Cavity depth","cm",0,30,5),drift:En("Signal drift","%",-10,10,0,-3)}},profile:{title:"Flatness & symmetry",task:"Scan the synthetic lateral profile. Compare opposite points across the central 80% of the field.",inputs:{size:Qc,horns:En("Edge curvature","%",-10,10,0,5),tilt:En("Linear tilt","%",-10,10,0,3)}}};function yo(i){return Object.fromEntries(Object.entries(Cn[i].inputs).map(([e,t])=>[e,t.start]))}function tu(i,e,t){for(let[n,r]of Object.entries(Cn[i].inputs))r.fault!=null&&(e[n]=t?r.fault:r.start)}function nu(i,e,t=Math.random){tu(i,e,!1);let n=Object.entries(Cn[i].inputs).filter(([,a])=>a.fault!=null),[r,s]=n[Math.floor(t()*n.length)],o=1+Math.floor(t()*s.max);e[r]=t()<.5?-o:o}var eu=i=>(i%360+360)%360;function Xa(i){let e=vt(i,"bb").applyMatrix4(jt(i).invert()),t=10*at/(at-e.y),n=e.x*t,r=-e.z*t;return{u:n,v:r,distance:Math.hypot(n,r)}}function xx(i,e){let t=Md.map(a=>({angle:a,nx:Math.cos(a*fe),ny:-Math.sin(a*fe),b:a===60?e.bias:0}));i.c=e.view;let n=t.find(a=>a.angle===e.view).b/10;i.x1=n-.1,i.x2=n+.1;let r=2*t.reduce((a,c)=>a+c.nx*c.b,0)/t.length,s=2*t.reduce((a,c)=>a+c.ny*c.b,0)/t.length,o=Math.max(...t.map(a=>Math.abs(r*a.nx+s*a.ny-a.b)));return{metrics:{"Fit X (mm)":r,"Fit Y (mm)":s,"Largest miss from fit (mm)":o},plot:{lines:t,x:r,y:s}}}function vx(i,e){i.x1=-10,i.x2=10,i.y1=-20,i.y2=20;let t=Sd.map(s=>({x:s,tips:Wt.map((o,a)=>[(s-2+(a+1===e.pair?e.bias:0))/10,(s+2)/10])}));i.leaves=t.find(s=>s.x===e.picket).tips;let[n,r]=i.leaves[e.pair-1];return{metrics:{"Gap (mm)":(r-n)*10,"Center error (mm)":(n+r)*5-e.picket,"A tip error (mm)":n*10-(e.picket-2)},plot:{shots:t}}}function yx(i){let e=a=>100+i.horns*a*a+i.tilt*a,t=Array.from({length:81},(a,c)=>{let l=(c-40)/50;return[l*i.size/2,e(l)]}),n=t.map(a=>a[1]),r=Math.max(...n),s=Math.min(...n),o=Math.max(...n.map((a,c)=>Math.abs(a-n[80-c])));return{metrics:{"Central signal (%)":e(0),"Flatness (%)":100*(r-s)/(r+s),"Symmetry difference (%)":100*o/e(0)},plot:{points:t}}}function qa(i,e){let t=vr();switch(t.laser=!1,e.size&&(t.x1=t.y1=-e.size/2,t.x2=t.y2=e.size/2),i){case"odi":{t.z+=at-e.ssd;let n=yr(t).distance,r=n+e.bias/10;return{s:t,indicated:r,metrics:{"Geometry (cm)":n,"ODI (cm)":r,"ODI \u2212 geometry (mm)":10*(r-n)}}}case"jaws":{let n=e.edge.toLowerCase(),r=t[n];return t[n]+=e.bias/10,{s:t,metrics:{"Edge (cm)":t[n],"Width (cm)":t.x2-t.x1,"Height (cm)":t.y2-t.y1,"Edge error (mm)":10*(t[n]-r)}}}case"angles":{let n=e.axis==="Gantry";t[n?"g":"c"]=eu(e.dial+e.bias),t.x1=-2,t.x2=7;let r=Xr(t),s=Ss(t).invert().multiply(jt(t)).elements,o=eu((n?Math.atan2(r.x,r.y):Math.atan2(s[2],s[0]))/fe);return{s:t,metrics:{"Dial (\xB0)":e.dial,"Orientation (\xB0)":o,"Shortest error (\xB0)":eu(o-e.dial+180)-180},plot:{actual:o}}}case"couch":{jr(t);let n=e.axis.toLowerCase();t[n]+=e.travel*(1+e.gain/100);let r=vt(t,"bb"),s={X:r.x,Y:-r.z,Z:r.y}[e.axis];return{s:t,metrics:{"Command (cm)":e.travel,"BB travel (cm)":s,"Travel error (mm)":10*(s-e.travel)}}}case"coincidence":return{s:t,metrics:{"\u0394X (mm)":e.dx,"\u0394Y (mm)":e.dy,"Center distance (mm)":Math.hypot(e.dx,e.dy)}};case"star":return{s:t,...xx(t,e)};case"fence":return{s:t,...vx(t,e)};case"wl":{jr(t),t.laser=!1,t.mv=t.beam=!0,t.x1=t.y1=-1,t.x2=t.y2=1,t.g=e.angle,t.x=e.dx/10,t.y=e.dy/10,t.z+=e.dz/10;let n=Xa(t),r=[0,90,180,270].map(s=>Xa({...t,g:s}));return{s:t,metrics:{"Ball U (mm)":n.u,"Ball V (mm)":n.v,"Current miss (mm)":n.distance,"Max of 4 views (mm)":Math.max(...r.map(s=>s.distance))},plot:{...n,views:r}}}case"output":{fo(t),qr(t,e.depth);let n=xn(t,Je(t)).reading*(1+e.drift/100),r=ws(5);return{s:t,metrics:{"Reference (a.u.)":r,"Signal (a.u.)":n,"Change (%)":100*(n/r-1)}}}case"profile":return{s:t,...yx(e)};default:throw new Error("Unknown QA procedure")}}var Zi=Object.keys(Cn);function $a(i,e){if(!Number.isInteger(i)||i<1||i>999999||!Number.isInteger(e)||!Zi[e])throw new RangeError("Invalid practice station");let t=Zi[e],n=yo(t),r=i+1e6*e;function s(){return r=r*48271%2147483647,r/2147483647}return s(),nu(t,n,s),{id:t,values:n,hidden:!0,seed:i,index:e}}var As=35,bo={x:-3,y:2};function _o(i){let e=i.objects.water?.detector;return e?new M(e.x,As,-e.y).applyMatrix4(ln(i,"water")):null}function iu(i){let e=_o(i);if(!e||(e.applyMatrix4(jt(i).invert()),e.y>=at))return null;let t=at/(at-e.y),n=e.x*t,r=-e.z*t,s=Math.round(n*1e9)/1e9,o=Math.round(r*1e9)/1e9,a=Wt.findIndex(([u,d])=>o>=u&&o<d);if(a<0||i.y1>=i.y2||o<i.y1||o>i.y2)return{u:n,v:r,open:!1};let c=Math.max(i.x1,i.leaves[a][0]),l=Math.min(i.x2,i.leaves[a][1]);return{u:n,v:r,open:c<l&&s>=c&&s<=l}}function Ts(i){let e=i.objects.water?.detector;if(!e)return{error:"Mount the detector on the left rim."};let t=iu(i),n=i.refDrift,r=1+n/100,s=xn(i,Je(i)),o=s.error?null:s.reading*r,a={projection:t,raw:o,depth:s.depth};if(!e.connected)return{...a,error:"Connect the reference cable."};if(i.g%360!==0)return{...a,error:"Set the gantry to 0\xB0 for the reference exercise."};if(!t?.open)return{...a,error:"Move the violet point inside the open field."};let c=100*r;return s.error?{...a,reference:c,error:s.error}:{...a,x:e.x,y:e.y,drift:n,reference:c,corrected:o*100/c}}function wd(i){return["pair,depth_cm,detector_x_cm,detector_y_cm,projected_u_cm,projected_v_cm,output_change_percent,synthetic_moving_au,synthetic_reference_au,synthetic_corrected_au",...i.map(({depth:e,x:t,y:n,projection:r,drift:s,raw:o,reference:a,corrected:c},l)=>[l+1,e,t,n,r.u.toFixed(5),r.v.toFixed(5),s,o.toFixed(5),a.toFixed(5),c.toFixed(5)].join(","))].join(`\r
`)+`\r
`}var Dt={water:{label:"Water tank",code:"02",y:43,z:-181},chamber:{label:"Farmer chamber",code:"03",y:43,z:-90},cable:{label:"Chamber cable",code:"04",y:43,z:1},detector:{label:"Reference detector",code:"05",y:-18,z:-181},bb:{label:"BB phantom",code:"01",y:-18,z:-90},ruler:{label:"Ruler",code:"06",y:-18,z:1},thermometer:{label:"Thermometer",code:"07",y:-64,z:-181},slabs:{label:"Solid water",code:"08",y:-64,z:-90},barometer:{label:"Barometer",code:"09",y:-64,z:1}},Mo=["water","chamber","cable"],Ti=["water","slabs","bb"];function ei(i,e){return(e==="detector"?i.objects.water?.detector:e==="cable"?i.objects.chamber?.connected:i.objects[e])?"couch":i.carried[e]?"carried":"shelf"}function ru(i,e){let t=i.objects.water;e!==it(i)&&delete t.temperature,t.fill=e}function ja(i,e){e&&delete i.carried.cable,i.objects.chamber.connected=e}function Ya(i,e){let t=i.objects.water;e?(delete i.carried.detector,t.detector={...bo,connected:!1}):delete t.detector,i.refDrift=0}function su(i,e){if(delete i.carried[e],i.active=e,i.objects[e])return;if(Ti.includes(e)){Mt(i)&&i.objects.chamber&&(delete i.objects.chamber.mounted,delete i.objects.chamber.connected);for(let n of Ti)delete i.objects[n];i.z=-Kn(i,e);for(let n of Object.values(i.objects))n.h=Kn(i,e)}let t=Ti.find(n=>i.objects[n]);i.objects[e]={x:0,y:0,h:t&&t!==e?i.objects[t].h+Kn(i,t):0,r:0}}function So(i,e){if(e==="water"&&i.objects.chamber&&(delete i.objects.chamber.mounted,delete i.objects.chamber.connected),delete i.objects[e],Ti.includes(e))for(let t of Object.values(i.objects))t.h=0;i.active===e&&(i.active=Object.keys(i.objects)[0]??null)}function wo(i,e){let t=ei(i,e);return t==="shelf"?"take":t==="carried"?"return":null}function Ao(i,e){let t=ei(i,e),{water:n,chamber:r,ruler:s}=i.objects,o=Mt(i);if(t==="shelf")return[];if(t==="carried")return Ti.includes(e)?n||r||s?[]:["place"]:e==="chamber"?o?["mount"]:[]:e==="detector"?o?["attach"]:[]:e==="cable"?r?.mounted?["connect"]:[]:e==="thermometer"?o&&it(i)?["read"]:[]:e==="barometer"?o?["read"]:[]:e==="ruler"?["place"]:[];if(e==="cable")return["disconnect"];if(e==="detector")return n.detector.connected?["unplug"]:["plug","detach"];if(e==="chamber")return r.connected?[]:o&&!r.mounted?["mount","collect"]:["collect"];if(e==="water"){if(!o)return["prepare"];let a=[];return it(i)<dt&&a.push("fill"),it(i)?a.push("drain"):!r&&!s&&!n.detector&&a.push("collect"),it(i)&&!xt(i)&&a.push("align"),a}return Ti.includes(e)&&(r||s)?[]:["collect"]}function Es(i,e,t){if(!Object.hasOwn(Dt,e))return!1;if(t==="take"||t==="return")return t!==wo(i,e)?!1:(t==="take"?i.carried[e]=!0:delete i.carried[e],!0);if(!Ao(i,e).includes(t))return!1;let n=i.objects.water;switch(t){case"prepare":Object.assign(n,{fill:0,riseX:0,riseY:0}),i.refDrift=0,i.active="water";break;case"place":e==="water"?za(i):(su(i,e),Ti.includes(e)&&gn(i,e));break;case"collect":So(i,e),i.carried[e]=!0;break;case"mount":Va(i),i.active="water";break;case"connect":ja(i,!0);break;case"disconnect":ja(i,!1),i.carried.cable=!0;break;case"attach":Ya(i,!0);break;case"detach":Ya(i,!1),i.carried.detector=!0;break;case"plug":case"unplug":n.detector.connected=t==="plug";break;case"fill":case"drain":ru(i,t==="fill"?dt:0);break;case"align":gn(i,"water");break;case"read":{let r=e==="thermometer"?"temperature":"pressure";n[r]=n.ambient?.[r]??Nt[r].start;break}default:return!1}return!0}function ou(i){return Mt(i)?xn(i,Je(i)).error||"":"Prepare the empty tank at the couch."}function Ja(i){let e=Mo.filter(r=>ei(i,r)==="shelf");if(e.length)return["Storage","Collect "+e.map(r=>Dt[r].label.toLowerCase()).join(", ")+" from the rack.","shelf"];if(!i.objects.water&&(i.objects.ruler||i.objects.chamber))return["Setup","Collect loose items before placing the tank.","pendant"];let t=ou(i),n=i.objects.chamber;return t&&n?.mounted&&n.connected&&it(i)===dt&&!xt(i)&&Je(i).offset>1e-7?["Setup","Use Align to move the couch and center the chamber on the beam axis.","pendant"]:t?["Setup",t,"pendant"]:null}var Nt={temperature:{start:21.4,min:10,max:35},pressure:{start:99.8,min:50,max:110}};function Ad(i,e,t){if(!Mt(i)||!Object.hasOwn(Nt,e))return!1;let n=i.objects.water,{start:r,min:s,max:o}=Nt[e];return!Number.isFinite(t)||t<s||t>o||!Number.isInteger(t*10)||(n.ambient?.[e]??r)===t?!1:(n.ambient??={},n.ambient[e]=t,delete n[e],!0)}var Za=class{past=[];future=[];clear(){this.past.length=this.future.length=0}save(e){this.past.push(structuredClone(e)),this.past.length>32&&this.past.shift(),this.future.length=0}move(e,t){let[n,r]=t?[this.future,this.past]:[this.past,this.future];if(n.length)return r.push(structuredClone(e)),n.pop()}};function Td(i,e,t){let n=Ti.find(a=>i.objects[a]);if(!n||!Number.isFinite(t))return!1;let r=i.objects[n];if(e==="lead")return!i.objects.chamber?.connected||![0,1].includes(t)?!1:(i.objects.chamber.sideLoop=!!t,!0);if(e!=="x"&&e!=="y")return!1;let[s,o]=au(n,e);return t<s||t>o||r.r?!1:(r[e]=t,i.active=n,$r(i),!0)}function au(i,e){let t=ct[i][e==="x"?1:3]/2;return e==="x"?[t-26,26-t]:[Math.max(-100,t-166),Math.min(50,62-t)]}var Ei="#55e6d1",Ji="#ffcb77",Ed="#42556c",Yt=(i,e,t,n="#baccdf")=>`<text x="${i}" y="${e}" fill="${n}">${t}</text>`,gi=(i,e,t,n,r=Ed,s=1)=>`<line x1="${i}" y1="${e}" x2="${t}" y2="${n}" stroke="${r}" stroke-width="${s}"/>`,Ka=(i,e,t,n,r)=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" stroke="${r}" fill="none" stroke-width="2"/>`,lu=(i,e,t)=>`<circle cx="${i}" cy="${e}" r="3" fill="${t}"/>`,Cs=(i,e=150)=>`<svg class="instrument" aria-hidden="true" viewBox="0 0 300 ${e}" text-anchor="middle">${i}</svg>`;function Qa(i,e,t){let{plot:n,metrics:r,s}=t;if(i==="jaws"||i==="coincidence"){let u=104/e.size,d=i==="jaws"?s.x1:-e.size/2+e.dx/10,h=i==="jaws"?s.y2:e.size/2+e.dy/10;return Cs(gi(150,5,150,124)+gi(75,65,225,65)+Ka(150+u*d,65-u*h,u*(s.x2-s.x1),u*(s.y2-s.y1),Ei)+'<g stroke-dasharray="4 4">'+Ka(98,13,104,104,Ji)+"</g>"+Yt(85,142,i==="jaws"?"Target":"Light",Ji)+Yt(215,142,i==="jaws"?"Jaw edges":"Radiation",Ei))}if(i==="star"){let u=n.lines.map(({nx:d,ny:h,b:f,angle:p})=>{let m=150+d*f*7,g=65-h*f*7;return gi(m-h*61,g-d*61,m+h*61,g+d*61,p===e.view?Ei:"#8199b6",p===e.view?2:1)});return Cs(u.join("")+(n.lines.length===6?lu(150+n.x*7,65-n.y*7,Ji):"")+Yt(76,143,"Selected axis",Ei)+Yt(216,143,n.lines.length===6?"Fitted center":"Fit after 6",Ji))}if(i==="fence"){let u=n.shots.map(f=>f.tips.map(([p,m],g)=>{let[x,v]=Wt[g];return`<rect x="${150+p*13}" y="${72-v*3.3}" width="${(m-p)*13}"
        height="${(v-x)*3.3}" fill="${g+1===e.pair?Ji:f.x===e.picket?Ei:"#9fb2c6"}"/>`}).join("")).join(""),[d,h]=Wt[e.pair-1];return Cs(u+Yt(17,76-(d+h)*1.65,e.pair,Ji)+Yt(150,155,n.shots.length+" / 5 pickets \xB7 selected pair below")+Ka(90,165,120,13,Ed)+gi(90+e.bias*30,171,210,171,Ji,7)+Yt(150,195,"Gold gap vs 4 mm reference"),203)}if(i==="wl")return Cs(Ka(17,15,120,120,Ji)+`<circle cx="${77+n.u*6}" cy="${75-n.v*6}" r="27" fill="#536d85" stroke="white"/>`+gi(77,13,77,137)+gi(15,75,139,75)+lu(77+n.u*6,75-n.v*6,Ei)+Yt(219,22,"Miss (mm)")+n.views.map((u,d)=>Yt(185,48+24*d,d*90+"\xB0")+Yt(248,48+24*d,u.distance.toFixed(2),Ei)).join(""));if(i==="profile"){let u=n.points.map(([d,h])=>[150+300*d/e.size,64-(h-100)*4]);return Cs(gi(30,64,270,64)+gi(150,6,150,122)+`<polyline points="${u.map(d=>d.join(",")).join(" ")}" stroke="${Ei}" stroke-width="2" fill="none"/>`+Yt(15,58,"100")+Yt(150,142,"Lateral (cm)")+Yt(30,142,(-e.size*.4).toFixed(1))+Yt(270,142,(e.size*.4).toFixed(1)))}let[o,a]=Object.entries(r).at(-1),c={output:100,odi:5,angles:5,couch:10}[i],l=150+125*a/c;return Cs(Yt(150,16,o)+gi(25,42,275,42)+gi(150,26,150,55,Ji)+gi(150,42,l,42,Ei,4)+lu(l,42,Ei)+Yt(25,68,-c)+Yt(150,68,0)+Yt(275,68,"+"+c),78)}var uu={star:{title:"Star shot",key:"view",unit:"\xB0",views:Cn.star.inputs.view.options},fence:{title:"Picket fence",key:"picket",unit:" mm",views:Cn.fence.inputs.picket.options},coincidence:{title:"Field coincidence",unit:" cm",views:[10]}},bx=["g","c","rot","x1","x2","y1","y2","leaves"],cu=i=>Object.fromEntries(bx.map(e=>[e,i[e]])),Cd=(i,e)=>JSON.stringify(cu(i))===JSON.stringify(cu(e)),Rd=i=>(Math.abs(i)<.005?0:i).toFixed(2),To=class{frames=new Map;constructor(e,t=0){this.id=e,this.spec=uu[e],this.seed=t,this.params=t?$a(t,Zi.indexOf(e)).values:yo(e),e==="fence"&&t&&(this.params.pair=1+t*17%60),this.pair=31,this.view=this.spec.views[0]}prepare(e,t,n){return![t,n].every(r=>Number.isFinite(r)&&Math.abs(r)<=10)||!e.objects.slabs&&!e.carried.slabs?!1:(e.carried.slabs&&(e.objects={},Es(e,"slabs","place")),e.objects={slabs:{x:t,y:n,r:0,h:0,pattern:this.id}},Object.assign(e,{active:"slabs",beam:!1,kv:!1,mv:!1,cut:!1,light:!0,rot:0}),this.count=cn(e),this.stack=e.objects.slabs,gn(e,"slabs"),this.frames.clear(),this.setView(e,this.view),!0)}result(e=this.view){let t={...this.params};return this.spec.key&&(t[this.spec.key]=e),qa(this.id,t)}positioned(e){return this.stack&&e.objects.slabs===this.stack&&cn(e)===this.count&&Object.keys(e.objects).length===1&&!this.stack.r&&!e.rot&&vt(e,"slabs").length()<1e-6}setView(e,t){return!this.positioned(e)||!this.spec.views.includes(t)?!1:(this.view=t,Object.assign(e,cu(this.result().s)),!0)}mark(e){return this.id!=="coincidence"||!e.light||!this.positioned(e)||!Cd(e,this.result().s)?!1:(this.stack.marked=!0,!0)}issue(e){return this.positioned(e)?Cd(e,this.result().s)?this.id==="coincidence"&&!this.stack.marked?"Turn on the light and mark its edges at the pendant.":"":"Restore the selected aperture in Control.":"Prepare and align solid water at the pendant."}saved(e){return this.spec.views.map(t=>this.frames.get(t)).filter(t=>t&&e.includes(t.row))}next(e,t){if(!e.objects.slabs&&!e.carried.slabs)return["Storage","Take solid water from bay 08.","shelf"];if(!this.positioned(e))return["Setup","Use Prepare pattern at the pendant.","pendant"];if(this.id==="coincidence"&&!this.stack.marked)return["Mark","Mark the light field at the pendant.","pendant"];let n=this.saved(t).length,r=this.spec.views.length;return[n+" / "+r,n===r?"Inspect the composite and save your observations.":"In Control, select each view and start a separate sample.","console"]}get label(){return this.seed?"Set "+this.seed:"Baseline"}acquire(e,t){if(this.issue(e))return;let{metrics:n,plot:r}=this.result(),s=this.view,o=this.id==="star"?r.lines.find(u=>u.angle===s):this.id==="fence"?r.shots.find(u=>u.x===s):null,a=this.id==="star"?{"Axis offset (mm)":o.b}:this.id==="fence"?{"Minimum gap (mm)":Math.min(...o.tips.map(([u,d])=>(d-u)*10)),"Maximum gap (mm)":Math.max(...o.tips.map(([u,d])=>(d-u)*10))}:n,c=this.label+" \xB7 "+s+this.spec.unit+" \xB7 "+this.count+" plates",l=t({title:this.spec.title,setup:c,metrics:a});if(l)return this.frames.set(s,{v:s,frame:o,row:l}),"Saved "+s+this.spec.unit+" \xB7 "+Object.entries(a).map(([u,d])=>u+" "+Rd(d)).join(" \xB7 ")}inspect(e){let t=this.saved(e),n=t.length===this.spec.views.length;if(!t.length)return{html:"No saved views.",full:!1};let r=this.result(),s={...this.params},o=t.at(-1);if(this.id==="star"&&(r.plot.lines=t.map(l=>l.frame),s.view=t.some(l=>l.v===this.view)?this.view:o.v,n||(r.metrics={})),this.id==="fence"){r.plot.shots=t.map(d=>d.frame),s.pair=this.pair,s.picket=t.some(d=>d.v===this.view)?this.view:o.v;let[l,u]=o.frame.tips[this.pair-1];s.bias=l*10-o.v+2,r.metrics={"Gap (mm)":(u-l)*10,"Center error (mm)":(l+u)*5-o.v}}let a=Object.entries(r.metrics).map(([l,u])=>l+" "+Rd(u)).join(" \xB7 ");return{html:Qa(this.id,s,r)+"<p>"+a+"</p>",full:n,summary:a}}explanation(){if(!this.seed)return"Baseline \xB7 No imposed offset.";let{bias:e,pair:t,dx:n,dy:r}=this.params;return this.id==="star"?"60\xB0 axis shifted by "+e+" mm.":this.id==="fence"?"Bank A, pair "+t+" shifted by "+e+" mm.":"Radiation outline shifted by X "+n+" mm and Y "+r+" mm."}};var Ke=i=>document.getElementById(i),Jr=[["star","Star shot","Collect six slit axes and inspect their common center."],["fence","Picket fence","Capture five pickets. Inspect individual leaf pairs for an uneven gap."],["coincidence","Field coincidence","Mark the light field, then compare it with a synthetic radiation outline."],["factors","Output factors","Use water at 5 cm depth. Sample the central axis at four field sizes."]];function el(i){let e=go(i),t=Yi.map(s=>e.findLast(o=>o.x===0&&o.width===s)),n=[10,5,15,20].find(s=>!t.some(o=>o?.width===s)),r=Yi.map((s,o)=>s+" cm \xB7 "+(t[o]?.factor?.toFixed(3)??"\u2014")).join(" / ");return{next:n,text:r}}function Pd({modal:i,shift:e,state:t,refresh:n,rebuild:r,log:s,activity:o,ready:a,disarm:c}){let l=new Map,u=()=>{let p=o.value;return Object.hasOwn(uu,p)?(l.has(p)||l.set(p,new To(p)),l.get(p)):null};Ke("preparePattern").onclick=()=>{let p=u();if(!p||!a("pendant"))return;let m=e.days.current,g=m.started&&m.task===p.id&&m.next!==void 0;i(p.spec.title+" \xB7 Setup",`<section class="study">
      <small>01 \xB7 Solid water</small>
      <p>Place the stack, align its top at isocenter and reset the field. This replaces the couch setup and starts this pattern again. Previous QA log entries stay available.</p>
      ${g?'<p class="briefing">Daily investigation \xB7 '+m.date+" \xB7 "+m.stage+". Save the complete composite to add this observation.</p>":""}
      <form id="patternSetup">
      ${["X","Y"].map(_=>`<label class="line">Stack ${_} on couch (cm)<input type="number" required min="-10" max="10" step=".1" value="0"></label>`).join("")}
      <label class="line">Exercise<select id="patternMode"><option value="baseline">Baseline</option><option value="fault">Hidden fault</option></select></label>
      <label class="line">Fault set<input type="number" required min="1" max="999999" step="1" value="${p.seed||1}" disabled></label>
      <p>Use the same set number to repeat a fault. Inspect the pattern before revealing the setting.</p>
      <button class="action">Place and align</button></form></section>`);let x=Ke("patternSetup"),[v,b,y]=x.querySelectorAll("input");Ke("patternMode").onchange=()=>{y.disabled=Ke("patternMode").value==="baseline"},g&&(Ke("patternMode").value=m.next?"fault":"baseline",Ke("patternMode").onchange(),y.value=m.seed),x.onsubmit=_=>{if(_.preventDefault(),!a("pendant")||p!==u())return;let S=new To(p.id,y.disabled?0:y.valueAsNumber);S.prepare(t(),v.valueAsNumber,b.valueAsNumber)&&(g&&S.seed===m.next&&(S.brief=m,p.id==="fence"&&(S.pair=m.pair)),l.set(p.id,S),Ke("dialog").close(),c(),r())}},Ke("markField").onclick=()=>{a("pendant")&&u()?.mark(t())&&n()};function d(p){!a("console")||!u()?.setView(t(),p)||(c(),r())}Ke("patternView").onchange=p=>d(+p.target.value),Ke("restoreView").onclick=()=>d(u().view),Ke("inspectPattern").onclick=()=>{let p=u();if(!p||!a("console"))return;let m=p.saved(s),g=p.inspect(s).full;i(p.spec.title+" \xB7 Composite",`<section class="study" id="patternSheet">
      <small>${p.label} \xB7 ${m.length} / ${p.spec.views.length} \xB7 Isocenter plane</small>
      <p>${Jr.find(([b])=>b===p.id)[2]}</p>
      <div id="composite"></div>
      ${p.id==="fence"?'<label class="line">Inspect leaf pair<input id="inspectPair" type="number" min="1" max="60" step="1" required value="'+p.pair+'"></label>':""}
      <p>${m.map(b=>b.v+p.spec.unit).join(" \xB7 ")}</p>
      <p>Geometric projection across the full plane. No film response or dose calculation.</p>
      ${g?`<label>What did you observe?<textarea id="patternNote" maxlength="400"></textarea></label>
        <div class="row"><button id="savePattern" class="action">Save to shift</button>
        ${p.seed?'<button id="revealPattern" class="border">Reveal setting</button>':""}</div>
        <output id="patternAnswer"></output>`:"<p>Collect all views to save this assignment.</p>"}
    </section>`);let x=()=>{Ke("composite").innerHTML=p.inspect(s).html};if(x(),Ke("inspectPair")&&(Ke("inspectPair").oninput=b=>{b.target.validity.valid&&(p.pair=b.target.valueAsNumber,x())}),!g)return;let v=Ke("patternNote");v.value=p.note??"",v.oninput=()=>{p.note=v.value},p.seed&&(Ke("revealPattern").onclick=()=>{Ke("patternAnswer").textContent=p.explanation()}),Ke("savePattern").onclick=()=>{let b=[p.label,p.id==="fence"?"Pair "+p.pair:"",p.inspect(s).summary,v.value].filter(Boolean).join(" \xB7 ");e.save(p.id,b);let y=p.brief;y&&!y.sent&&(p.slot===void 0&&y.add(p.id,p.seed,b)&&(p.slot=y.samples.length-1),p.slot!==void 0&&(y.samples[p.slot]=b)),Ke("savePattern").textContent=p.slot===void 0?"Saved to shift":y.samples.length===1?"Saved \xB7 Prepare the fault at the pendant":"Saved \xB7 Compare in Shift log"}};function h(p,m){let g=u();if(Ke("patternControls").hidden=!g,Ke("preparePattern").hidden=!g,Ke("markField").hidden=g?.id!=="coincidence",!g)return;Ke("preparePattern").disabled=!p.objects.slabs&&!p.carried.slabs,Ke("markField").disabled=!g.positioned(p)||!p.light||!!p.objects.slabs?.marked||g.issue(p).startsWith("Restore"),Ke("markField").textContent=p.objects.slabs?.marked?"Light field marked":"Mark light field";let x=Ke("patternView"),v=g.saved(s),b=g.spec.views.map(y=>'<option value="'+y+'">'+y+g.spec.unit+(v.some(_=>_.v===y)?" \xB7 saved":"")+"</option>").join("");x.innerHTML!==b&&(x.innerHTML=b),x.value=g.view,x.disabled=m||!g.positioned(p),Ke("restoreView").hidden=!g.issue(p).startsWith("Restore"),Ke("inspectPattern").disabled=m||!v.length,Ke("inspectPattern").textContent="Inspect composite \xB7 "+v.length+" / "+g.spec.views.length}function f(p){let m=u();if(!m)return;let g=e.days.current;if(m.brief===g&&m.slot!==void 0&&!g.sent){if(g.samples.length===2)return["Handoff","Compare both observations in Shift log or with the requesting colleague.","compare"];if(p.objects.slabs||p.carried.slabs)return["Repeat","Prepare the assigned fault at the pendant for the second run.","pendant"]}return m.next(p,s)}return{current:u,sync:h,guide:f,reset:()=>l.clear()}}var un={x:1945,z:-1325,radius:152},Tt=[{id:"office",x:1365,z:-1615,dx:-1,dz:0,name:"Physics office",action:"Work board",sign:"04  PHYSICS",color:1410174,accent:"#6ae7cf"},{id:"simulation",x:2235,z:-1905,dx:0,dz:-1,name:"Simulation room",action:"Align phantom",sign:"05  SIMULATION",color:3174054,accent:"#8dcfff"},{id:"planning",x:1655,z:-1905,dx:0,dz:-1,name:"Planning room",action:"Compare light fields",sign:"06  PLANNING",color:8413863,accent:"#c7b6f9"},{id:"dosimetry",x:2525,z:-1325,dx:1,dz:0,name:"Dosimetry lab",action:"Review measurements",sign:"07  DOSIMETRY",color:11099960,accent:"#ffc78e"}].map((i,e)=>({...i,index:e,number:"0"+(4+e)}));function rt(i,e,t){return{x:i.x+e*i.dx-t*i.dz,z:i.z+e*i.dz+t*i.dx}}function Ci(i,e,t){let n=e-i.x,r=t-i.z;return{u:n*i.dx+r*i.dz,v:r*i.dx-n*i.dz}}function Hn(i,e){for(let t of Tt){let{u:n,v:r}=Ci(t,i,e);if(n>=0&&n<=680&&Math.abs(r)<=580/2)return t}}var Pe=Object.fromEntries(Tt.map(i=>[i.id,i]));function Id(i,e,t){let n=t?.visit;if(n&&Math.hypot(i-n.x,e-n.z)<52)return"Staff";for(let r of Tt){let{u:s,v:o}=Ci(r,i,e);if(!(s<-32||Math.abs(o)>580/2))return s>650||Math.abs(o)>580/2-28||s<=28&&Math.abs(o)>84?"Wall":s<=28&&(t?.closed.has(r.id)||t?.sliding?.has(r.id))?"Workroom door closed":_x(r,s,o,t)}return i<705||i>2495||e<-1875||i<1395&&e<-1295||i>977&&e>-775?"Wall":Math.hypot(i-un.x,e-un.z)<un.radius+26?"Tree bench":i<1230&&e<-1210?"Lounge":i>1560&&i<2330&&e>-860?"Window seat":""}function _x(i,e,t,n){let r=n?.position(i.id)??0;return n?.visit?.home!==i.id&&Math.hypot(e-Rn(r),t-Pn(r))<52?"Staff":Math.hypot(e-607,t-218)<58?"Planter":i.id==="simulation"&&(e>282&&e<550&&Math.abs(t)<60||e>405&&e<550&&Math.abs(t)<130)?"Scanner":i.id!=="simulation"&&e>460&&Math.abs(t+45)<49?"Desk chair":e>493&&Math.abs(t)<150?"Workstation":t<-202&&e>110&&e<346?"Bookcase":""}var Rn=i=>372+90*i,Pn=i=>-132-48*i,vn=(i=0)=>({x:1274+88*i,z:138+45*i}),Rs={office:"simulation",simulation:"planning",planning:"dosimetry",dosimetry:"office"};function Mx(i,e){let t=Pe[i],n=Pe[Rs[i]],r=rt(t,-130,-70),s=rt(n,-130,65);return[rt(t,Rn(e),Pn(e)),rt(t,222,-140),rt(t,148,-80),rt(t,0,-70),r,{x:t.dx===1?2250:r.x,z:-1615},{x:n.dx===1?2250:s.x,z:-1615},s,rt(n,0,65),rt(n,180,100),rt(n,376,95)]}var tl=class{parked=null;closed=new Set;dim=new Set;drawers=new Set;cabinets=new Set;visit=null;queue=[];sliding=new Map;slide(e,t){let n=this.doorFraction(e);return this.toggleDoor(e,t)?(this.sliding.set(e,{fraction:n}),this.onFitting?.(e,"slide"),!0):!1}doorFraction(e){return this.sliding.get(e)?.fraction??(this.closed.has(e)?0:1)}advanceDoors(e){for(let[t,n]of this.sliding){let r=Math.max(0,e-(n.last??e));n.last=e,n.fraction+=(this.closed.has(t)?-1:1)*r/520,r&&(n.fraction<=0||n.fraction>=1)&&(this.sliding.delete(t),this.onFitting?.(t,"latch"))}return!!this.sliding.size}toggleDoor(e,t){if(this.closed.delete(e))return!0;for(let n of[t,this.visit]){if(!n)continue;let{u:r,v:s}=Ci(Pe[e],n.x,n.z);if(Math.abs(r)<42&&Math.abs(s)<140)return!1}return this.closed.add(e),!0}send(e){if(!Rs[e])return;if(this.visit){this.queue.includes(e)||this.queue.push(e),this.visit.arrived&&this.recall();return}this.trip=null;let t=Mx(e,this.position(e));this.visit={home:e,path:t,...t[0],index:1,heading:0,travel:0}}recall(){let e=this.visit;!e||e.returning||(e.returning=!0,e.arrived=!1,e.index=Math.min(e.index-1,e.path.length-2),e.last=null)}advanceVisit(e,t){let n=this.visit;if(!n||n.arrived)return!1;let r=n.last==null?0:Math.max(0,Math.min(100,t-n.last));n.last=t;let s=n.path[n.index],o=s.x-n.x,a=s.z-n.z,c=Math.hypot(o,a),l=Math.min(c,r*.115),u=n.x+o*(l/(c||1)),d=n.z+a*(l/(c||1));n.blocked="",Math.hypot(u-e.x,d-e.z)<55&&(n.blocked="Waiting for you to step aside");for(let{id:h}of Tt){if(!this.closed.has(h)&&!this.sliding.has(h))continue;let f=Ci(Pe[h],u,d);Math.abs(f.u)<40&&Math.abs(f.v)<120&&(n.blocked="Waiting at "+Pe[h].name)}if(n.blocked)return!1;if(c){let h=Math.atan2(o,a),f=h-n.heading,p=Math.atan2(Math.sin(f),Math.cos(f));n.heading=n.travel?n.heading+Math.sign(p)*Math.min(Math.abs(p),r*.007):h}if(n.x=u,n.z=d,n.travel+=l,l<c)return!0;if(n.index+=n.returning?-1:1,n.index<0)return this.visit=null,this.queue.length&&this.send(this.queue.shift()),!!this.visit;if(n.index===n.path.length){n.arrived=!0;let h=Pe[Rs[n.home]];n.heading=Math.atan2(-h.dx+.6*h.dz,-h.dz-.6*h.dx),this.queue.length&&this.recall()}return!n.arrived}routines=!1;elapsed=0;nextErrand=15e3;worker=0;nextDesk=6500;advanceRoutine(e,t){let n=e-(this.lastTick??e);this.lastTick=e;let r=n>0&&n<500?n:0;this.elapsed+=r;let s=this.visit;if(s?.arrived&&t!=="control"&&(s.dwell=(s.dwell??0)+r,s.dwell>=12e3&&this.recall()),this.trip&&this.trip.room!==t&&(this.trip=null),this.trip)return;let o=this.routines&&t!=="control"&&!this.visit;if(o&&this.elapsed>=this.nextErrand){this.send(Tt[this.worker].id),this.worker=(this.worker+1)%Tt.length,this.nextErrand=this.elapsed+6e4;return}(Pe[t]||t==="control")&&this.elapsed>=this.nextDesk&&this.visit?.home!==t&&(!o||this.elapsed+2e3<this.nextErrand)&&(this.start(t),this.nextDesk=this.elapsed+18e3)}control=0;positions=new Float32Array(Tt.length);trip=null;reset(){this.sliding.clear(),this.routines=!1,this.elapsed=this.worker=0,this.lastTick=null,this.nextErrand=15e3,this.nextDesk=6500,this.parked=null,this.closed.clear(),this.dim.clear(),this.drawers.clear(),this.cabinets.clear(),this.visit=null,this.queue.length=0,this.greeting=null,this.control=0,this.positions.fill(0),this.trip=null}position(e){return e==="control"?this.control:this.positions[Pe[e].index]}start(e){if(!Pe[e]&&e!=="control"||this.visit?.home===e)return;let t=this.position(e),n=t<.5?1:0,r=a=>e==="control"?vn(a):{x:Rn(a),z:Pn(a)},s=r(t),o=r(n);this.trip={room:e,from:t,to:n,phase:0,heading:Math.atan2(o.x-s.x,o.z-s.z)}}advance(e,t,n){let r=this.trip;if(!r||r.room!==e)return!1;let s=r.last==null?0:Math.min(100,Math.max(0,n-r.last));r.last=n;let o=Math.min(1,r.phase+s/1850),a=Math.min(1,Math.max(0,(o-.2)/.6)),c=a*a*(3-2*a),l=Math.fround(r.from+(r.to-r.from)*c),u=Pe[e],d=u?rt(u,Rn(l),Pn(l)):vn(l),h=t.x-d.x,f=t.z-d.z;return r.blocked=h*h+f*f<3025,r.blocked?!1:(u?this.positions[u.index]=l:this.control=l,r.phase=o,o===1&&(this.trip=null),!!this.trip)}};var Eo=[["office","08:00","Investigate a laser discrepancy","Hand off the two measurements on the Work board."],["simulation","09:30","Inspect the sphere","Find its widest section and save an observation."],["planning","11:00","Compare apertures","Change field B and log the shared area. Restore the water field before leaving."],["dosimetry","13:00","Check chamber response","Finish the water assignment with two charges and a reference pair."],["meter","14:30","Investigate a meter offset","Use the instrument bench in Dosimetry. Read the dark input and three bias settings."],["profile","15:30","Measure the field edges","Collect a 10 cm square profile at 5 cm depth. Review the field survey."]],fu=i=>({profile:"console",meter:"dosimetry"})[i]??i,Kr={control:["Mira","Radiation therapist","I saw a 5 mm gap between the ball and the room lasers.","What did you move?","I left the room lasers alone. Check the ball against the mechanical reference before changing anything.","Where do I record it?","Start the investigation in Physics. Record each reading at this console with the beam off."],office:["Jo","Supervising physicist","We have two possible explanations for the same gap. I need a before and after measurement.","What is fixed?","Use mechanical isocenter as the independent reference. BB to iso moves the ball with the couch.","What goes in the handoff?","Compare the signed XYZ residuals. Describe what changed when you recentered the ball."],simulation:["Lea","Simulation technologist","A sphere can look too small if you section it off center.","How do I find the middle?","Slide the section along Y without moving the phantom. Look for the largest circle, then check the slices on either side.","What moves the marker?","Phantom X and Z move the table across the crosshair. Phantom Y moves the sphere along the bore."],planning:["Eli","Dosimetrist","Try shaping one opening and watch where the two light fields overlap.","What is the gold outline?","It is the section through the geometric insert. Both counts only the area inside both apertures on this slice.","Why change slices?","An aperture can illuminate the middle and miss another section. Compare the same fields at different Y positions."],dosimetry:["Sam","Lab physicist","I need two different measurements from the water setup.","How do I compare charge?","Divide each charge by its MU first. Compare the result at 5 cm with the result at 2 cm.","How do I measure the edges?","Use Field survey at the console. Measure the center, then sample both sides near half the central signal. Review the interpolated positions."]},Sx={control:"I have your two readings. Which parts of the setup were unchanged when you moved the BB?",office:"I have the handoff. If you repeated the setup with a different starting position, what would you expect to stay fixed?",simulation:"Thanks for the section. Compare two slices equally far from the center. How do their diameters compare?",planning:"I have your comparison. What happens to the shared area if you close one leaf pair?",dosimetry:"I have the charge comparison. How does the reference channel behave when you change depth?"},wx={control:"I\u2019m checking the setup notes at the counter. The console is clear for your measurements.",office:"I\u2019m going through the setup sheets at the desk. The two laser readings belong together.",simulation:"I\u2019m checking the table marker. Compare it with the section center before moving the insert.",planning:"I\u2019m checking the field edges on the monitor. Try moving one jaw and leaving the leaves fixed.",dosimetry:"I\u2019m checking the meter leads. Compare an input-off reading with the connected chamber."},Ax={office:"I\u2019m taking the setup notes to Lea so we can compare the phantom references.",simulation:"I\u2019m sharing the sphere sections with Eli in Planning.",planning:"I\u2019m checking the field dimensions with Sam in Dosimetry.",dosimetry:"I\u2019m bringing the meter log back to Jo in Physics."};function du(i,e){let t=Pe[i];if(!Kr[i]||e.visit?.home===i)return null;let n=t?e.position(i):0,{x:r,z:s}=t?rt(t,Rn(n),Pn(n)):vn(e.control);return{name:Kr[i][0],point:new M(r,-15,s)}}var nl=class{days=new xo;records=new Map;note="";get nextRound(){return Eo.find(([e])=>!this.records.has(e))}get time(){return this.nextRound?.[1]??"17:00"}get minutes(){let[e,t]=this.time.split(":").map(Number);return e*60+t}save(e,t){let n=!this.records.has(e);this.records.set(e,t),n&&Rs[e]&&this.onHandoff?.(e)}reset(){this.days=new xo,this.records.clear(),this.note=""}report(){return["MPVL \xB7 Synthetic equipment observations",...Eo.map(([e,t,n])=>t+"  "+n+`
`+(this.records.get(e)??"\u2014")),...Jr.filter(([e])=>this.records.has(e)).map(([e,t])=>t+`
`+this.records.get(e)),...this.days.report(),`Shift notes
`+this.note].join(`

`)}},Xt=i=>document.getElementById(i);function Ld(i,e,t,n,r,s){function o(c=!1){let l=i.nextRound?.[0],u=Eo.filter(([f])=>i.records.has(f)).length,d=f=>f==="profile"?"Control":Pe[fu(f)].name,h=r.visit;e(c?"Today\u2019s rounds":"Physics shift",`
      <section class="study" id="shiftSheet">
        <small>Equipment rounds \xB7 Lounge clock ${i.time}</small>
        ${c?`<p role="status">${u} of ${Eo.length} saved \xB7 ${l?"Next up \xB7 "+d(l):"Ready for handoff"}</p>
        ${l&&!i.onHandoff?`<button class="action" id="beginRounds">${u?"Resume":"Start"} shift</button>
          <p>Start the shift here, then walk to your first task or choose Visit below.</p>`:""}`:"<p>The clock shows the earliest unsaved round or 17:00 at handoff. Work in any order. Visit a room on foot or open the activity here. At a closed vault door, open it and choose Visit again. Assisted travel opens workroom doors.</p>"}
        <label><input type="checkbox" id="autoVisits" ${i.onHandoff?"checked":""}> Automatic handoffs after the first observation in each workroom</label>
        <label><input type="checkbox" id="staffRoutines" ${r.routines?"checked":""}> Independent staff rounds while exploring</label>
        ${h?`<p>${Kr[h.home][0]} \xB7 ${h.blocked||(h.returning?"Returning to "+Pe[h.home].name:(h.arrived?"Visiting ":"Walking to ")+Pe[Rs[h.home]].name)}</p>`:""}
        ${Jc(i.days.current,Kr[i.days.current.room][0])}
        ${Eo.map(([f,p,m,g])=>`<article>
          <time>${p}</time><div><small>${d(f)} \xB7 ${i.records.has(f)?"Saved":f===l?"Next up":"Pending"}</small><br><b>${m}</b>
          <p>${g}</p><output data-entry="${f}"></output>
          <div class="row"><button class="border" data-visit="${f}">Visit ${f==="profile"?"03":Pe[fu(f)].number}</button>
          <button class="border" data-open="${f}">${f==="profile"?"Profile guide":"Open activity"}</button></div></div>
        </article>`).join("")}
        <h3>Equipment QA \xB7 Optional</h3>
        <p>Prepare each setup at the vault pendant. Take individual readings at Control. Choose Hidden fault during pattern setup for troubleshooting.</p>
        ${Jr.map(([f,p,m])=>`<div class="extraRound"><b>${p}</b>
          <p>${m}</p><output data-entry="${f}"></output>
          <button class="border" data-open="${f}">${i.records.has(f)?"Repeat":"Select"} \xB7 ${p}</button></div>`).join("")}
        <label>Shift notes \xB7 This session<textarea id="shiftNotes" rows="3" maxlength="2000" placeholder="Equipment observations only"></textarea></label>
        <button class="action" id="saveShift">Download handoff \xB7 TXT</button>
        <p class="muted">The latest saved observation for each activity stays here until you reset or reload the lab. Times are illustrative.</p>
      </section>`),Kc(i.days,t,()=>o(c)),Xt("beginRounds")&&(Xt("beginRounds").onclick=()=>{i.onHandoff=f=>r.send(f),o(!0)}),Xt("staffRoutines").onchange=f=>{r.routines=f.target.checked,r.lastTick=null},Xt("autoVisits").onchange=f=>{i.onHandoff=f.target.checked?p=>r.send(p):null,i.onHandoff||(r.queue.length=0),c&&o(!0)},Xt("shiftNotes").value=i.note,Xt("shiftNotes").oninput=f=>{i.note=f.target.value};for(let f of Xt("shiftSheet").querySelectorAll("output[data-entry]"))f.textContent=i.records.get(f.dataset.entry)??"";for(let f of Xt("shiftSheet").querySelectorAll("[data-visit]"))f.onclick=()=>{Xt("dialog").close(),n(fu(f.dataset.visit))};for(let f of Xt("shiftSheet").querySelectorAll("[data-open]"))f.onclick=f.dataset.open==="profile"?s:t[f.dataset.open];Xt("saveShift").onclick=()=>{let f=document.createElement("a");f.href=URL.createObjectURL(new Blob([i.report()],{type:"text/plain;charset=utf-8"})),f.download="mpvl-shift.txt",f.click(),setTimeout(()=>URL.revokeObjectURL(f.href),1e3)}}function a(c){let[l,u,d,h,f,p,m]=Kr[c],g=c==="control"?"office":c,[x,v]={office:["star","One slit alone cannot locate the common center. Look for the axis that misses the others."],simulation:["coincidence","Record the light edges before leaving the room. Compare each direction separately."],planning:["fence","Compare the gold gap across pairs. Does the same leaf stand out in every picket?"],dosimetry:["factors","Use the same chamber position for each square. The 10 cm reading supplies the denominator."],control:["coincidence","Inspect the marked outline and the projected edges together. You can repeat a fault with its set number."]}[c],b=i.days.current,y=b.room===c,_=r.visit?.home===c&&!r.visit.returning,S=!_&&r.position(c)>.8,R=i.records.has(g);e(l+" \xB7 "+u,`<section class="study staffChat" data-speaker="${c}">
      <small>Department \xB7 Staff conversation</small>
      ${y&&b.sent?"":"<p>"+(R?Sx[c]:d)+"</p>"}
      ${r.visit?.home===c&&r.visit.returning?"<p>I\u2019m heading back to "+Pe[c].name+". You can leave observations in the shift log.</p>":""}
      ${S?"<p>"+wx[c]+"</p>":""}
      ${_?"<p>"+Ax[c]+"</p>":""}
      ${y?Jc(b,l,!1):""}
      ${i.records.has(x)?'<details><summary>Review my equipment observation</summary><output id="staffEquipment"></output><p>'+v+"</p></details>":""}
      <details><summary>What equipment QA can I try?</summary><p>${v}</p>
        <button class="border" id="staffPattern">Select ${Jr.find(([P])=>P===x)[1]}</button></details>
      <output id="staffResult"></output>
      <details><summary>${h}</summary><p>${f}</p></details>
      <details><summary>${p}</summary><p>${m}</p></details>
      ${c==="dosimetry"?'<button class="border" id="staffMeter">Investigate a meter offset</button>':""}
      <div class="row"><button class="action" id="staffTask">${Pe[g].action}</button>
      <button class="border" id="staffShift">Shift log</button></div>
    </section>`),y&&Kc(i.days,t,()=>a(c)),Xt("staffEquipment")&&(Xt("staffEquipment").textContent=i.records.get(x)),Xt("staffResult").textContent=i.records.has(g)?"Your last entry \xB7 "+i.records.get(g):"",Xt("staffMeter")&&(Xt("staffMeter").onclick=t.meter),Xt("staffPattern").onclick=t[x],Xt("staffTask").onclick=t[g],Xt("staffShift").onclick=()=>o()}return{open:()=>o(),board:()=>o(!0),talk:a}}function hu(){return`<div class="fieldSurvey">
    <label class="line">Square at iso (cm)<select data-survey="width">
      <option value="" disabled>Custom</option>
      ${Yi.map(i=>'<option value="'+i+'">'+i+" \xD7 "+i+"</option>").join("")}
    </select></label>
    <label class="line">Chamber X (cm)<input type="number" min="-12" max="12" step="0.1" data-survey="position" required></label>
    <p>Use 5 cm depth. Changing X moves the couch. Record each field at X = 0. Restore X = 0 and 10 \xD7 10 for depth scans.</p>
  </div>`}function Dd(i,e){return`<section><details id="surveyPanel"><summary>Profiles &amp; output factors</summary>
    ${hu()}<p role="status" id="surveyHint"></p>
    ${e(i("surveySave","Record point"),i("surveyReview","Review"))}
  </details></section>`}function il(i,e,t,n){let r=i.querySelector("[data-survey=width]"),s=i.querySelector("[data-survey=position]"),o=Je(e);r.value=jc(e)??"",s.value=o?o.center.x.toFixed(1):"",r.disabled=t||!o,s.disabled=t||!o||!!e.rot;let a=i.querySelector("[data-act=surveySave]");if(!a)return;let c=Zr(e,o);i.querySelector("#surveyHint").textContent=c.error||"Synthetic signal \xB7 "+c.reading.toFixed(2)+" a.u.",a.disabled=t||!!c.error;let l=i.querySelector("[data-act=surveyReview]");l.disabled=!n,l.textContent="Review "+n}function Fd(i,e,t){let n=go(i),r=c=>30+(c+12)*10,s=c=>122-c*.4,o=["#ffca73","#5ae8d0","#9ac3ff","#edacff"],a=Yi.map((c,l)=>{let u=n.filter(f=>f.width===c).sort((f,p)=>f.x-p.x);if(!u.length)return"";let d=Ga(u,c),h=d?.span==null?"":[d.left.mid,d.right.mid].map(f=>{let p=s(u.findLast(m=>m.x===0).reading/2);return'<path d="M'+r(f)+" "+p+'V122" stroke="currentColor" stroke-dasharray="2 2"/><circle cx="'+r(f)+'" cy="'+p+'" r="4" fill="none" stroke="currentColor"/>'}).join("");return`<g fill="${o[l]}" color="${o[l]}">${h}<text x="${30+64*l}" y="14">${c} cm</text>
      <polyline fill="none" stroke="${o[l]}" points="${u.map(f=>r(f.x)+","+s(f.reading)).join(" ")}"/>
      ${u.map(f=>'<circle cx="'+r(f.x)+'" cy="'+s(f.reading)+'" r="2.5"/>').join("")}</g>`}).join("");return`<p>5 cm depth \xB7 100 cm SSD. Each line joins recorded signals in a.u. for one square field. Output factor uses only central readings divided by the 10 \xD7 10 cm center.</p>
    <svg class="plot" viewBox="0 0 302 161" role="img" aria-label="Synthetic signal by chamber X and field size">
      ${[0,125,250].map(c=>'<path stroke="#384963" d="M30 '+s(c)+'h240"/><text x="26" text-anchor="end" y="'+(s(c)+3)+'">'+c+"</text>").join("")}
      ${[-12,-6,0,6,12].map(c=>'<text text-anchor="middle" x="'+r(c)+'" y="137">'+c+"</text>").join("")}
      <text text-anchor="middle" x="150" y="156">Chamber X (cm)</text>${a}
    </svg>
    ${Tx(n)}
    ${t(e("surveyExport","Download CSV"),e("surveyClear","Clear survey"))}
    <table id="samples"><thead><tr><th>Side (cm)</th><th>X (cm)</th><th>a.u.</th><th>Factor</th></tr></thead><tbody>
    ${n.map(c=>"<tr><td>"+c.width+"</td><td>"+c.x.toFixed(1)+"</td><td>"+c.reading.toFixed(2)+"</td><td>"+(c.factor?.toFixed(4)??"\u2014")+"</td></tr>").join("")}
    </tbody></table>`}function Tx(i){let e=n=>n==null?"\u2014":n.toFixed(2);return`<section class="gauge"><strong>Profile gauge \xB7 cm</strong>
    <table><thead><tr><th>Square</th><th>50% L / R</th><th>Width</th><th>80\u201320% L / R</th></tr></thead>
    <tbody>${Yi.filter(n=>i.some(r=>r.width===n)).map(n=>{let r=Ga(i,n);return"<tr><td>"+n+"</td><td>"+e(r?.left.mid)+" / "+e(r?.right.mid)+"</td><td>"+e(r?.span)+"</td><td>"+e(r?.left.penumbra)+" / "+e(r?.right.penumbra)+"</td></tr>"}).join("")}</tbody></table>
    <p>Measure X = 0 first. Bracket 80%, 50% and 20% of the center signal on each side. Rings mark the paired 50% crossings on the plot. The gauge uses linear interpolation over gaps up to 0.5 cm and the latest reading at each X. A dash means more samples are needed.</p>
    <p>Try 10 \xD7 10 at X = 0 and \xB14.9, \xB15.2, \xB15.6 cm.</p>
    ${Wa(i)?'<button id="logProfile" class="border">Save 10 cm profile to shift</button>':""}
  </section>`}var rl={vault:"LINAC vault",maze:"Vault maze",hall:"Staff corridor",atrium:"Staff atrium",storage:"Equipment storage",control:"Control room"},fn=260,Et=-330,Ki=405,St=fn+405,Mr=1005,pu=Et+65,Ps=fn+1243,st={rounds:new M(1190,44,-780),atrium:new M(1945,61,-1325),door:new M(St,10,Et+212.5),shelf:new M(Ps,-10,Et-90),console:new M(fn+915,1,Et+385)},kd={rounds:[1190,-960],atrium:[1350,-971],maze:[535,212.5],door:[553,st.door.z],hall:[fn+510,Et+122],shelf:[Ps-91,st.shelf.z],console:[fn+1025,Et+250]};for(let i of Tt){let{id:e,name:t}=i;rl[e]=t;let n=rt(i,440,-25),r=rt(i,206,-25);st[e]=new M(n.x,15,n.z),kd[e]=[r.x,r.z]}function Qi(i,e){return i<Ki?"vault":i<St?"maze":e<-745?Hn(i,e)?.id??"atrium":i<Mr?"hall":e<pu?"storage":"control"}function mu(i,e){return Math.abs(i-St)<=39&&Math.abs(e-st.door.z)<=62}function Ud({x:i,z:e}){if(i>Ki&&i<St)return!0;let t=i<=Ki,n=t?st.door.z:212.5,r=t?212.5:st.door.z,s=Math.abs(i-(t?Ki:St))/(St-Ki),o=r+s*(r-n);return Math.abs(e-o)<=85*(1+2*s)}function Bd(i,e,t,n){if(i<=Ki+30)return Math.abs(e-212.5)<=62?"":"Maze wall";if(i<St-39)return e<-193||e>281?"Maze wall":"";if(i<=St+39)return mu(i,e)?t?"":"Vault door closed":"Wall";if(e<-745)return Id(i,e,n);if(e<-714&&i>Mr-28)return"Wall";let r=vn(n?.control);return Math.hypot(i-r.x,e-r.z)<52?"Staff":i>fn+1270||e>Et+603?"Wall":e>Et+544&&i>Mr?"Worktop":Math.hypot(i-fn-476,e-Et-570)<56||Math.hypot(i-fn-1243,e-Et-558)<56||Math.hypot(i-fn-1248,e-Et+355)<56?"Planter":i>=Mr-26&&i<=Mr+26&&Math.abs(e-st.shelf.z)>74&&Math.abs(e-st.door.z)>74||i>Mr&&Math.abs(e-pu)<26?"Wall":i>=Mr&&e<pu&&(i>Ps-56&&Math.abs(e-st.shelf.z)<160||i<fn+1030&&e<Et-323)?"Storage rack":i>=fn+816&&i<=fn+983&&e>Et+251&&e<Et+519?"Control desk":""}function Is(i,e,t){return i==="door"?i:!t&&(i==="pendant"||i==="maze")!==e<St?"door":i}function sl(i,e,t){let[n,r]=i==="door"&&t>=St?[St+117,st.door.z]:kd[i],s=i==="hall"?new M(Mr,18,Et+41):i==="maze"?st.door:st[i];return{x:n,z:r,yaw:Math.atan2(s.x-n,r-s.z)-(i==="console"?.22:0),pitch:Math.atan2(s.y-e,Math.hypot(s.x-n,s.z-r))}}function Nd(i,e,t,n){return i==="shelf"?t?["Returned","BB back in storage. Review your measurements in the QA log.","shelf"]:["1 of 5","Collect the ball-bearing (BB) phantom from bay BB 01.","shelf"]:i==="carried"?e?["5 of 5","Return the BB phantom to its marked shelf.","shelf"]:["2 of 5","Carrying BB. Use the couch pendant to place it at isocenter.","pendant"]:e?["4 of 5","Collect the BB at the pendant or repeat the measurement.","pendant"]:n?["3 of 5","Record the laser offset at the control console.","console"]:["3 of 5","Turn on the room lasers at the pendant.","pendant"]}var bn=i=>ei(i,"bb");function ol(i,e){return e==="place"&&bn(i)==="carried"&&(i.objects={}),e==="collect"&&bn(i)==="couch"?(So(i,"bb"),i.carried.bb=!0,!0):Es(i,"bb",e)}function Od(i){if(!i.laser||!i.objects.bb)return null;let{residual:e,distance:t,ball:n}=Qn(i);return{title:"Room laser check",setup:"BB XYZ (mm) "+n.map(r=>r.toFixed(1)).join(" / "),metrics:{"\u0394X (mm)":e[0],"\u0394Y (mm)":e[1],"\u0394Z (mm)":e[2],"Distance (mm)":t}}}function zd(i,e){for(let t of[0,.65,-.65,1.3,-1.3,Math.PI]){let n=i.yaw+t,r=Math.sin(n),s=Math.cos(n),o=!0;for(let a of[28,55,86,116,144]){let c=i.x+r*a,l=i.z-s*a;if(e(c,l)||e(c+s*19,l+r*19)||e(c-s*19,l-r*19)){o=!1;break}}if(o)return{x:i.x+116*r,z:i.z-116*s,yaw:n}}return null}function Vd(i,{group:e,box:t,cyl:n,mesh:r,batchMarks:s,phantom:o}){let a=e(i),c=e(a);a.name="kit-cart";let l=12045781,u=1848391,d=1677198,h=15791860,f=16760937;for(let m of[-1,1]){for(let g of[-1,1]){let x=m*30,v=g*25;n(c,u,x,6,v,6,5,"x"),n(c,l,x,6,v,3,6,"x"),n(c,l,x,46,v,1.8,74)}n(c,l,m*30,95,25,1.7,28),t(c,d,m*32,81,0,2,6,57)}for(let m of[17,52,78])t(c,u,0,m,0,66,4,58,1),t(c,l,0,m+2,0,60,1,53),t(c,d,0,m,29,57,2,1);n(c,u,0,109,25,2.4,63,"x"),n(c,d,0,109,25,2.6,46,"x"),s(c,0);let p={};for(let m of Object.keys(Dt)){let g=p[m]=e(a);if(g.name="cart-"+m,m==="bb")o(g),g.position.set(21,81,-14);else if(m==="cable"){for(let x=0;x<3;x++)r(g,"torus",[8,.85,6,24],u,-16,82+x*1.6,9).rotation.x=Math.PI/2;t(g,f,-7,82,14,3,3,6)}else if(m==="ruler"){t(g,f,9,81,20,34,1,3);for(let x=0;x<16;x++)t(g,u,-6+2*x,81.6,20,.3,.3,1.7)}else{let[x,v,b,y,_,S,R]={water:[0,20,0,54,29,48,4489635],slabs:[0,55,0,37,20,37,h],chamber:[-11,81,-15,33,8,10,u],detector:[-11,81,-4,33,7,9,d],thermometer:[13,81,4,27,6,6,3700646],barometer:[13,81,12,27,6,7,u]}[m];t(g,R,x,v+_/2,b,y,_,S,1),t(g,l,x,v+_*.72,b,y+.5,1,S+.5),t(g,f,x-y*.33,v+_+.2,b,4,.5,S*.7),t(g,h,x+2,v+_+.2,b,y*.36,.5,S*.5),v<80&&(t(g,u,x,v+_*.52,b+S/2,17,5,2),t(g,l,x,v+_*.52,b+S/2+2,11,2,2))}s(g,0)}return(m,g)=>{if(a.visible=!!m,!!m){a.position.set(m.x,ge,m.z),a.rotation.y=-m.yaw;for(let x in p)p[x].visible=!!g.carried[x];a.updateMatrixWorld(!0)}}}var al={storage:{x:1340,z:-605,yaw:0,label:"02 \xB7 Storage"},vault:{x:-315,z:68,yaw:Math.PI/2,label:"01 \xB7 Vault"}};function Hd(i,e){let t=al[i];return t&&Math.hypot(t.x-e.x,t.z-e.z)>80?t:null}var Gd={A:{gain:1,reverse:.99,low:.975},B:{gain:.4,reverse:1.015,low:.94}},Ls=[["dark","Input off"],["positive","+200 V"],["negative","\u2212200 V"],["low","+100 V"]];function Ex(i,e){return(i+273.15)/293.15*(101.325/e)}var ll=class{readings={};constructor(e,t,n,r,s){if(!(e?.charge>0&&Number.isFinite(e.charge)&&Number.isInteger(e.mu)&&e.mu>0&&Number.isFinite(e.depth)&&Object.hasOwn(Gd,t)&&n>=Nt.temperature.min&&n<=Nt.temperature.max&&r>=Nt.pressure.min&&r<=Nt.pressure.max&&Number.isFinite(n)&&Number.isFinite(r)&&typeof s=="boolean"))throw new RangeError("Invalid bench setup");this.source={...e},this.model=t,this.temperature=n,this.pressure=r,this.k=Ex(n,r),this.zero=s?.03:0}record(e){let{gain:t,reverse:n,low:r}=Gd[this.model],s={dark:0,positive:1,negative:-n,low:r};if(!Object.hasOwn(s,e))throw new RangeError("Unknown input");return this.readings[e]=this.zero+this.source.charge*t*s[e]/this.k}net(e){let t=this.readings[e],n=this.readings.dark;return t==null||n==null?null:(t-n)*this.k}get result(){let e=this.net("positive"),t=this.net("negative"),n=this.net("low");return e==null||t==null||n==null?null:{response:e/this.source.mu,reverse:100*(Math.abs(t)/e-1),loss:100*(1-n/e)}}csv(){let{depth:e,mu:t,charge:n}=this.source,r=["source_depth_cm,source_mu,source_nC,chamber,temperature_C,pressure_kPa,kTP,input,bias_V,raw_nC,dark_subtracted_air_corrected_nC"];for(let[s]of Ls)this.readings[s]!=null&&r.push([e,t,n,this.model,this.temperature,this.pressure,this.k,s,{dark:"",positive:200,negative:-200,low:100}[s],this.readings[s],this.net(s)??""].join(","));return r.join(`\r
`)+`\r
`}};var yt=i=>document.getElementById(i),er=(i,e=4)=>i==null?"\u2014":i.toFixed(e),gu=i=>i.depth+" cm \xB7 "+i.mu+" MU \xB7 "+er(i.charge,3)+" nC";function Wd(i){return"Chamber "+i.model+" \xB7 "+i.temperature+" \xB0C \xB7 "+i.pressure+" kPa \xB7 kTP "+er(i.k,5)}function Xd(i){let{response:e,reverse:t,loss:n}=i.result;return"Positive response "+er(e,5)+" nC/MU \xB7 Reversed magnitude change "+er(t,2)+"% \xB7 Lower bias loss "+er(n,2)+"%"}function qd({modal:i,water:e,shift:t,state:n,review:r}){let s=null;function o(){let a=e.logs.exposures,c=n().objects.water,l=c?.temperature!=null&&c.pressure!=null,u=t.records.get("meter"),d=(f,p)=>`<label>${p}
      <input type="number" required id="bench-${f}" min="${Nt[f].min}" max="${Nt[f].max}"
        step="any" value="${l?c[f]:Nt[f].start}"></label>`;if(i("Dosimetry \xB7 Instrument bench",`
      <section class="study" id="meterBench">
        <small>Sam \xB7 Replay a saved charge</small>
        <p>Investigate the meter zero, polarity and bias. This offline comparison uses a copy of one reading. It never starts a beam or changes the water log.</p>
        ${a.length?`<details id="benchSetup" ${s?"":"open"}>
          <summary>${s?"Set up another run":"Choose a water reading"}</summary>
          <form id="loadMeter">
            <label>Source<select id="benchSource">${a.map((f,p)=>`<option value="${p}">#${p+1} \xB7 ${gu(f)}</option>`).reverse().join("")}</select></label>
            <label>Vented chamber<select id="benchModel"><option>A</option><option>B</option></select></label>
            <label>Electronics<select id="benchFault"><option value="offset">Offset example</option><option value="clean">Clean input</option></select></label>
            <p class="muted">Replay conditions \xB7 ${l?"Copied from the current tank instruments":"Editable example values"}</p>
            <div class="row">${d("temperature","\xB0C")}${d("pressure","kPa")}</div>
            <button type="submit" class="action" id="loadBench">${s?"Replace bench readings":"Load bench"}</button>
          </form></details>`:"<p>For a new run, save an Electrometer reading at the Department console or choose Expose &amp; log in Laboratory \u2192 Water scan.</p>"}
        ${s?`<div class="observations">
          <strong>${gu(s.source)}</strong><p>${Wd(s)}</p>
          <output id="meterScreen" aria-live="polite">Select an input and read</output>
          <div class="row"><select id="benchInput" aria-label="Bench input">${Ls.map(([f,p])=>`<option value="${f}">${p}</option>`).join("")}</select>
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
      </section>`),yt("backWater").onclick=r,u&&(yt("previousMeter").textContent=u),s&&a.length){yt("benchModel").value=s.model,yt("benchFault").value=s.zero?"offset":"clean";let f=a.findLastIndex(p=>p.depth===s.source.depth&&p.mu===s.source.mu&&p.charge===s.source.charge);f>=0&&(yt("benchSource").value=f)}if(a.length&&(yt("loadMeter").onsubmit=f=>{f.preventDefault(),s=new ll(a[+yt("benchSource").value],yt("benchModel").value,yt("bench-temperature").valueAsNumber,yt("bench-pressure").valueAsNumber,yt("benchFault").value==="offset"),o(),yt("benchInput").focus()}),!s)return;function h(){yt("benchRows").innerHTML=Ls.map(([p,m])=>`<tr><td>${m}</td>
        <td>${er(s.readings[p])}</td><td>${er(s.net(p))}</td></tr>`).join("");let f=Ls.filter(([p])=>s.readings[p]==null);yt("benchResult").textContent=s.result?Xd(s):"Still needed \xB7 "+f.map(([,p])=>p).join(" \xB7 "),yt("logBench").disabled=!s.result,yt("benchCSV").disabled=f.length===Ls.length,f.length&&(yt("benchInput").value=f[0][0])}yt("benchRead").onclick=()=>{let f=yt("benchInput");yt("meterScreen").textContent=f.selectedOptions[0].text+" \xB7 "+er(s.record(f.value))+" nC",h()},yt("benchCSV").onclick=()=>e.exportBench(s.csv()),yt("logBench").onclick=()=>{t.save("meter",[gu(s.source),Wd(s),"Input off "+er(s.readings.dark)+" nC",Xd(s)].join(`
`)),u&&(yt("previousMeter").textContent=t.records.get("meter")),yt("logBench").textContent="Saved to shift"},h()}return{open:o,reset(){s=null}}}var Ds=[0,90,180,270];function jd(i,e){return!Array.isArray(e)||e.length!==3||e.some(t=>!Number.isFinite(t)||Math.abs(t)>5)||bn(i)==="shelf"||bn(i)==="carried"&&!ol(i,"place")?!1:(i.objects={bb:{x:0,y:0,h:0,r:0,cardinal:!0}},Object.assign(i,{active:"bb",rot:0,c:0,g:0,x1:-1,x2:1,y1:-1,y2:1,kv:!1,mv:!0,beam:!1,light:!1,cut:!1}),i.leaves=i.leaves.map(()=>[-20,20]),gn(i,"bb"),i.x+=e[0]/10,i.y+=e[1]/10,i.z+=e[2]/10,!0)}function Yd(i){return!(!i.objects.bb?.cardinal||Object.keys(i.objects).length!==1||!i.mv||i.kv||i.rot||i.c||i.x1!==-1||i.x2!==1||i.y1!==-1||i.y2!==1||i.leaves.some(([e,t])=>e!==-20||t!==20)||Qn(i).ball.some(e=>Math.abs(e)>5.000001))}function xu(i){return Yd(i)?Ds.includes(i.g)?"":"Select a cardinal gantry angle.":"Prepare the four-view setup at the pendant."}var $d=i=>Qn(i).ball.map(e=>e.toFixed(4)).join(" / "),Qr=i=>(Math.abs(i)<.005?0:i).toFixed(2),cl=class{points=new Map;reset(){this.points.clear()}current(e,t){if(!e.objects.bb?.cardinal)return[];let n=$d(e);return Ds.map(r=>this.points.get(r)).filter(r=>r?.key===n&&t.includes(r.record))}acquire(e,t){if(xu(e))return;let n=$d(e),r=e.g,{u:s,v:o,distance:a}=Xa(e),c=t({title:"Winston\u2013Lutz \xB7 Single view",setup:"Gantry "+r+"\xB0 \xB7 BB XYZ (mm) "+n,metrics:{"Ball U (mm)":s,"Ball V (mm)":o,"Miss (mm)":a}});if(c)return[...this.points.values()].some(l=>l.key!==n)&&this.reset(),this.points.set(r,{key:n,g:r,u:s,v:o,distance:a,record:c}),r+"\xB0 \xB7 U "+Qr(s)+" \xB7 V "+Qr(o)+" \xB7 Miss "+Qr(a)+" mm"}next(e,t){let n=bn(e);if(n==="shelf")return["Storage","Take the BB phantom from bay 01.","shelf"];if(n==="carried"||!Yd(e))return["Setup","Prepare Winston\u2013Lutz at the pendant. Choose a ball offset.","pendant"];let r=this.current(e,t),s=Ds.find(o=>!r.some(a=>a.g===o));return s==null?["4 of 4","Compare the four projections in Control or review the QA log.","console"]:[r.length+" of 4","At Control, select "+s+"\xB0 and request a separate sample for each view.","console"]}table(e,t){let n=this.current(e,t);if(!n.length)return"No projections saved for this setup.";let r=Math.max(...n.map(s=>s.distance));return`<table><thead><tr><th>Gantry</th><th>U</th><th>V</th><th>Miss</th></tr></thead>
      <tbody>${n.map(s=>`<tr><td>${s.g}\xB0</td><td>${Qr(s.u)}</td><td>${Qr(s.v)}</td><td>${Qr(s.distance)}</td></tr>`).join("")}</tbody></table>
      ${n.length===4?"Maximum of four \xB7 "+Qr(r)+" mm":n.length+" / 4 views \xB7 mm"}`}};function Zd(i,e){i("Winston\u2013Lutz \xB7 Prepare BB",`<section class="study">
    <small>Four geometric projections</small>
    <p>Replace the couch setup with the BB, set a 2 \xD7 2 cm field, retract leaves, deploy the MV panel and reset angles. Keep existing QA records. Start a fresh series.</p>
    <form id="ballSetup">
    ${["X","Y","Z"].map((n,r)=>`<label class="line">Ball ${n} (mm)<input type="number" value="${[3,1,-2][r]}" min="-5" max="5" step="1" required></label>`).join("")}
    <button class="action">Prepare four views</button></form>
    <p>Use zero offsets for a centered example. Each reading requires a new simulated exposure in Control. No image acquisition or dose calculation.</p>
  </section>`);let t=document.getElementById("ballSetup");t.onsubmit=n=>{n.preventDefault(),e([...t.querySelectorAll("input")].map(r=>r.valueAsNumber))}}function yu(i){return Tt.find(e=>{let{u:t,v:n}=Ci(e,i.x,i.z);return t<=0&&t>=-185&&Math.abs(n)<125})}function Kd(i,e){let t=Pe[i],[n,r,s,o,a,c]={cabinet:[218,-25,22,225,-221,-20],drawer:[383,120,13,520,87,-65],door:[235,0,28,0,0,-8],light:[55,12,20,565,0,58]}[e],l=rt(t,n,r),u=rt(t,o,a);return{...l,y:s,yaw:Math.atan2(u.x-l.x,l.z-u.z),pitch:Math.atan2(c-s,Math.hypot(o-n,a-r)),fov:70,department:!0}}var ul=1783369,Jd=11716045,fl=15068399,Cx=14661255;function Qd(i,e,{box:t,group:n,batchMarks:r},s){let o=n(i);o.name=s.id+"-door";let a=[];for(let g of[-1,1]){let x=n(o);a.push(x);let v=g*55;t(x,Cx,0,-13,v,8,232,110);for(let b of[-5,5])t(x,ul,b,36,v,3,82,75),t(x,9155780,b*1.45,36,v,3,74,68),t(x,s.color,b,-76,v,3,12,110),t(x,ul,b*1.55,-22,g*14,5,48,4);r(x,0)}let c=n(e);c.name=s.id+"-cabinet";for(let g of[-1,1])t(c,fl,225+g*43,-32,-219,86,189,4),t(c,ul,225+g*8,-19,-215,3,30,5),t(c,s.color,225+g*43,36,-216,63,7,2);r(c,0);let l=n(e);if(l.name=s.id+"-drawer",s.id!=="simulation"){t(l,fl,536,-68,89,4,22,66),t(l,Jd,533,-62,89,3,3,22),t(l,ul,552,-77,89,31,2,62);for(let g of[-1,1])t(l,Jd,552,-70,89+30*g,30,13,2);for(let g=0;g<3;g++)t(l,fl,552,-74+g*2,87+g*2,22,1.8,39),t(l,s.color,552,-73+g*2,69+g*2,21,1,4);r(l,0)}let u=t(i,fl,8,0,143,7,20,14),d=t(u,s.color,5,0,0,5,10,6),h=[];e.traverse(g=>{g.isMesh&&g.userData.tag!=="lit"&&h.push([g.userData,g.userData.c])});let f=!1,p=!1,m;return g=>{let x=g?.doorFraction(s.id)??1;if(x!==m){m=x;let y=116*x*x*(3-2*x);a.forEach((_,S)=>{_.position.set(-13,0,S?y:-y),_.updateMatrixWorld(!0)})}c.visible=!g?.cabinets.has(s.id);let v=!!g?.drawers.has(s.id);p!==v&&(p=v,l.position.x=p?-29:0,l.updateMatrixWorld(!0));let b=!!g?.dim.has(s.id);if(f!==b){f=b,d.rotation.z=f?-.38:.38,d.updateMatrixWorld(!0);for(let[y,_]of h){let S=y.tag==="fixture"?.22:.57;y.c=f?Math.floor((_>>16)*S)<<16|Math.floor((_>>8&255)*S)<<8|Math.floor((_&255)*S):_}}}}var vu=i=>document.getElementById(i);function eh(i,e,t,n,r){let s=Pe[i];n(s.name,`<section class="study" id="roomPanel" data-room="${i}" data-view="light">
    <small>Workroom controls</small>
    <button class="border" data-fitting="light"></button>
    <button class="border" data-fitting="door"></button>
    <button class="border" data-fitting="cabinet"></button>
    ${i==="simulation"?"":'<button class="border" data-fitting="drawer"></button>'}
    <p role="status" id="roomMessage"></p>
    <p class="muted">Choose a control to inspect the change. Closing this panel restores your walking view. Map travel opens workroom doors.</p>
  </section>`);let o=vu("roomPanel"),a={light:[e.dim,"Dim lights","Brighten lights"],door:[e.closed,"Close door","Open door"],cabinet:[e.cabinets,"Open cabinet","Close cabinet"],drawer:[e.drawers,"Open drawer","Close drawer"]};function c(){for(let l of o.querySelectorAll("button")){let[u,d,h]=a[l.dataset.fitting];l.textContent=u.has(i)?h:d}r()}o.onclick=l=>{let u=l.target.dataset.fitting;if(!u)return;let[d]=a[u];o.dataset.view=u,vu("roomMessage").textContent="",u==="door"?e.slide(i,t)||(vu("roomMessage").textContent="Clear the doorway first."):(d.delete(i)||d.add(i),e.onFitting?.(i,u)),c()},c()}var nh={control:[13141604,2694954,4665913,.968,.93],office:[13934974,5590603,11314587,1.036,1.06],planning:[10313799,2431776,3745578,1.017,1.01],simulation:[12154709,3679265,5649708,.985,.97],dosimetry:[14789766,7880487,9983287,1.055,1.025],vault:[13141604,2694954,4665913,1,1]},ih=i=>nh[i][3],th=15725811,dl=1581098;function rh(i,e,t,n){let r=new Lt(e,null);r.userData={c:t,tag:n},i.add(r)}function sh(i,e,t,n,r,s){let o=[],a=[];for(let l=0;l<t;l++)for(let u=0;u<n;u++){let d=u*2*Math.PI/n,h=l*n+u,f=l*n+(u+1)%n;o.push(...r(l,Math.sin(d),Math.cos(d))),l&&a.push(h-n,f-n,h,h,f-n,f)}let c=new gt;c.setAttribute("position",new Ye(o,3)),c.setIndex(a),c.computeVertexNormals(),rh(i,c,e,s)}function xi(i,e,t,n,r=12){sh(i,e,t.length,r,(s,o,a)=>{let[c,l,u,d=0,h=0]=t[s];return[d+l*o,c,h+u*a]},n)}function oh(i,e,t,{group:n,box:r,batchMarks:s},o){let[a,c,l,u,d]=nh[t];i.scale.set(d,u,d);let h=n(e),f=n(e),p=t==="control"||t==="simulation",m=t==="planning"?6698291:p?10045763:10707024,g=p?6.1:7.2;function x(v,b,y,..._){let S=new wi(_.map(R=>new M(...R)));rh(v,new $i(S,_.length*2,y,5,!1),b)}xi(e,a,[[-10.9,.1,.1,0,5],[-10.4,3.7,4.2,0,4.5],[-9,g,7.3,0,1.9],[-6,7.6,9.3,0,.25],[-2,8.8,10.2,0,-.15],[.1,9,10.3,0,-.35],[1.6,8.9,10,0,-.25],[3.5,9.05,10.5,0,-.22],[6.7,8.9,10.4,0,-.55],[10,7.3,8.9,0,-1],[12,5.1,5.5,0,-1],[13,.1,.1,0,-1]],"skin",24),sh(e,c,9,24,(v,b,y)=>{let S=(.13+Math.max(.12,Math.min(.96,.5+.47*y+.055*b))*.83)*(1-v/8)+v/8*1.57,R=Math.min(0,y)*7+Math.min(0,y-.75)*5;return[10.5*b*Math.cos(S*.8),.3+13.5*Math.sin(S)+R*(1-v/8),12*y*Math.cos(S*.8)-1]}),o(e,c,0,7,-2,9.5,7.2,10.5),o(e,c,0,.3,-6.3,8.75,9,5.4);for(let v of[-1,1])o(e,c,v*8.35,4,-.9,1.53,6.3,6.4),o(e,a,v*8.95,-.5,-.3,1.55,2.83,1.7),o(h,m,v*9.8,-.32,.54,.62,1.56,.65),p&&o(h,16108675,v*9.65,-2.45,.53,.55,.55,.56);if(t==="planning")for(let v=0;v<22;v++){let b=2.4*v,y=Math.sqrt(v/22);o(e,v%4?c:l,8.4*y*Math.cos(b),14-5*y*y,10*y*Math.sin(b)-1,3.35,3.6,3.4)}else{for(let b=0;b<5;b++){let y=t==="simulation"||t==="dosimetry",_=o(e,b===2?l:c,y?1.5:-3.2+b*.55,9.4+b*.88,6.8-b*1.58,y?7.6:6.75,2.5,3.4);_.rotation.z=y?-.28:.35}let v=t==="simulation"||t==="dosimetry"?-1:1;if(o(e,c,6.5*v,8.2,4.35,3.2,5.25,4.15).rotation.z=.53*v,t==="office")for(let b of[-1,1])o(e,l,b*8.67,4.9,1.5,1.21,4.1,4).rotation.x=.42;t==="control"&&(o(e,c,0,5.4,-12,4.2,4,4),o(e,c,0,-3,-14,4.1,11.7,4.25).rotation.x=.19),t==="simulation"&&o(e,c,0,11,-9,7.5,7,7.8)}if(t==="vault"){o(e,13362413,0,-4,7,9,6,5.4);for(let v of[-3,-5])r(e,10076110,0,v,12.2,10,.45,.3);for(let v of[-1,1])r(e,th,v*8,-1,6,1,1.4,11).rotation.y=-v*.31}else{xi(h,a,[[-3,.42,.51,0,10.3],[-2.34,1.62,1.32,0,10.46],[-1.63,1.35,1.68,0,10.58],[-.7,1,1.1,0,10.24],[2.9,.87,.75,0,9.52]],"skin");for(let v of[-1,1])o(h,m,v*.92,-2.43,11.32,.41,.19,.38);if(x(h,m,.28,[-2.9,-4.74,9.13],[-1,-5,9.81],[0,-5.03,9.85],[1,-5,9.81],[2.9,-4.64,9.13]),x(h,m,.31,[-2,-5.15,9.43],[0,-5.53,9.75],[2,-5.12,9.43]),t==="dosimetry"){xi(e,c,[[-11.5,.5,.5,0,5],[-11,4.5,4.9,0,4.5],[-9,7.35,7.8,0,1.9],[-7.6,7.75,9,0,.55],[-5.5,7.88,8.7],[-2,9,6]],void 0,20);for(let v of[-1,1])o(h,c,1.65*v,-4,9.78,2,.52,.42).rotation.z=-v*.27}}for(let v of[-1,1]){let b=n(f,3.55*v,0,9.02);if(b.rotation.y=v*.4,o(b,16774112,0,0,0,1.91,.88,.48),o(b,t==="dosimetry"?3301992:4796457,-v*.15,0,.4,.79,.82,.2),o(b,dl,-v*.15,.05,.57,.49,.57,.13),o(b,th,-v*.15-.22,.31,.68,.15,.15,.1),x(b,c,.16,[-1.93,.07,.01],[0,.84,.22],[1.93,.1,.04]),x(h,c,p?.29:.4,[1.55*v,3.42,10.17],[4.35*v,3.87,9.22],[6.32*v,3.45,7.39]),t==="office"||t==="planning"){let y=n(h,4*v,1.42,10.66);y.rotation.y=v*.13,x(y,dl,.23,[-3.02*v,1.97,0],[3.33*v,1.97,0],[3.08*v,-1.56,0],[1.6*v,-2.26,0],[-1.73*v,-2.26,0],[-2.96*v,-1.42,0],[-3.02*v,1.97,0]),x(h,dl,.23,[7.4*v,2.98,10.2],[9.5*v,2.4,5],[9.59*v,1.63,-1])}}return(t==="office"||t==="planning")&&r(h,dl,0,2.48,11.1,2.15,.42,.52),h.removeFromParent(),f.removeFromParent(),s(e,0),s(h,0),s(f,0),e.add(h,f),f.position.y=1.35,e.position.y=157,{skin:a,hair:c,height:u,expression(v,b){h.visible=v<540,f.scale.y=1-.93*b}}}function ah(i,e,t,n,r){let s=e.visit?.home===i,o,a;if(s){o=e.visit;let h=t.x-o.x,f=t.z-o.z,p=Math.min(1,102/Math.max(1,Math.hypot(h,f)));a={x:o.x+p*h,z:o.z+p*f}}else if(i==="control")o=vn(e.control),a={x:o.x+17,z:o.z-101};else{let h=Pe[i],f=e.position(i);o=rt(h,Rn(f),Pn(f)),a=rt(h,Rn(f)-96,Pn(f)+35)}let c=Math.hypot(o.x-a.x,o.z-a.z),l=2*Math.atan(41/Math.max(48,c))/fe,u=(Math.min(410,n*.43)+16)/r,d=Math.atan(u*Math.tan(l*.5*fe));return{...a,y:ge+158*ih(i),yaw:Math.atan2(o.x-a.x,a.z-o.z)+d,pitch:-Math.atan2(15,Math.max(48,c)*Math.cos(d)),fov:l,department:!0}}function lh(i,e,t,n){if(!e)return null;let r=i?.id===e?i.start:t;return{id:e,start:r,progress:n?1:Math.min(1,(t-r)/900)}}var Rx=[...Mo,"thermometer","barometer","detector"],Co=class{active=!1;points={};start(){this.active=!0,this.points={}}get ready(){return!!(this.points.peak&&this.points.deep&&this.points.pair)}get pdd(){let{peak:e,deep:t}=this.points;return e&&t?br([e,t])[1].pdd:null}setupHint(e){if(e.g%360||Xc(e))return["Field","Choose Restore water field in Planning to set the open 10 \xD7 10 cm field at 0\xB0.","planning"];let t=Rx.filter(s=>ei(e,s)==="shelf");if(t.length)return["Storage","Take "+t.map(s=>Dt[s].label).join(", ")+".","shelf"];let n=Ja(e);if(n)return n;let r=e.objects.water;if(!r.detector?.connected)return["Reference","Attach the reference detector and plug it in.","pendant"];if(r.temperature==null||r.pressure==null)return["Conditions","Read the thermometer and barometer at the couch.","pendant"]}next(e){return this.ready?["Compare","Review the charge ratio and reference pair in Dosimetry.","dosimetry"]:this.setupHint(e)||["Water QA",this.points.peak?this.points.deep?"Reference pair \xB7 record at 5 cm. Try +5% output change.":"Electrometer \xB7 record a point at 5 cm.":"Electrometer \xB7 record a point at 2 cm.","console"]}observe(e,t,n){if(!this.active||this.ready||!n||!Mt(e)||this.setupHint(e))return;let{temperature:r,pressure:s}=e.objects.water;t==="pair"&&n.depth===5&&Number.isFinite(n.corrected)&&(this.points.pair={...n,temperature:r,pressure:s}),t==="charge"&&[2,5].includes(n.depth)&&n.mu>0&&(this.points[n.depth===2?"peak":"deep"]={...n,temperature:r,pressure:s})}},Pi=i=>document.getElementById(i),ti=(i,e=1)=>i==null?"\u2014":i.toFixed(e);function bu(i){return"Moving "+ti(i.raw)+" \xB7 Fixed "+ti(i.reference)+" \xB7 Corrected "+ti(i.corrected)+" a.u."}function Px(i,e){let t=i.getContext("2d");t.scale(2,2);let n=o=>40+o*13,r=o=>142-o*600;t.fillStyle="#091725",t.fillRect(0,0,450,172),t.font="11px Inter, sans-serif",t.fillStyle="#a9bccb",t.strokeStyle="#2e4556";for(let o=0;o<=6;o++){let a=n(o*5);t.fillText(o*5,a-4,158),t.beginPath(),t.moveTo(a,16),t.lineTo(a,142),t.stroke()}for(let o=0;o<=4;o++){let a=r(.05*o);t.fillText((.05*o).toFixed(2),6,a+3),t.beginPath(),t.moveTo(40,a),t.lineTo(430,a),t.stroke()}let s=[...e].sort((o,a)=>o.depth-a.depth);t.strokeStyle="#5addce",t.lineWidth=2,t.beginPath();for(let o of s)t.lineTo(n(o.depth),r(o.reading));t.stroke(),t.fillStyle="#fdc77c";for(let o of s)t.beginPath(),t.arc(n(o.depth),r(o.reading),3,0,Math.PI*2),t.fill()}function ch(i,e,t,n,r,s,o){let{peak:a,deep:c,pair:l}=i.points,{exposures:u,pairs:d}=n.logs,h=br(u),f=(p,m)=>'<div class="line">'+p+"<output>"+(m?ti(m.charge,3)+" nC / "+m.mu+" MU":"Pending")+"</output></div>"+(m?"<small>"+ti(m.temperature)+" \xB0C \xB7 "+ti(m.pressure)+" kPa</small>":"");e("Dosimetry \xB7 Water measurements",`
    <section class="study">
      <small>Manual assignment \xB7 Compare two depths</small>
      <details><summary>Ask Sam \xB7 Lab physicist</summary>
        <p>Assemble the tank and chamber. Connect both detectors. Record temperature and pressure, take charge readings at 2 and 5 cm, then take a reference pair at 5 cm. Use the same open 10 \xD7 10 cm field. Why divide each charge by its MU before comparing depths?</p>
      </details>
      ${i.active||i.ready?`<div class="observations">
        ${f("2 cm",a)}${f("5 cm",c)}
        <p>${l?bu(l):"Reference pair at 5 cm pending"}</p>
        <strong>5 cm relative to 2 cm \xB7 ${ti(i.pdd)}${i.pdd===null?"":"%"}</strong>
      </div>`:""}
      ${i.active?'<p id="waterNext">'+i.next(t)[1]+"</p>":"<p>Start with a manual kit or continue an existing setup. Only new Department samples with both instruments read and both detectors connected count toward this assignment.</p>"}
      <div class="row">${i.active&&!i.ready?'<button class="border" id="endWater">End assignment</button>':""}
        <button class="action" id="waterJob">${i.active?i.ready?"Finish review":"Resume in Department":i.ready?"Repeat in Department":"Start in Department"}</button>
      </div>
      <small>Shared session \xB7 Both modes</small>
      <button class="border" id="openMeterBench">Instrument bench \xB7 Bias and polarity</button>
      ${h.length?'<p>Chamber response (nC/MU) by depth (cm)</p><canvas id="responsePlot" width="900" height="344" aria-label="Charge per MU against water depth"></canvas>':"<p>No charge samples yet.</p>"}
      ${d.length?"<p>Last saved pair \xB7 "+ti(d.at(-1).depth)+" cm<br>"+bu(d.at(-1))+"</p>":""}
      <div class="row">
        <button class="border" id="labCharge" ${h.length?"":"disabled"}>Charge CSV \xB7 ${h.length}</button>
        <button class="border" id="labPairs" ${d.length?"":"disabled"}>Pair log \xB7 ${d.length}</button>
      </div>
      <p class="muted">PDD = 100 \xD7 (Q\u2085 / MU\u2085) \xF7 (Q\u2082 / MU\u2082). The ideal model leaves response unchanged by temperature and pressure. Repeat with different conditions to compare. Assignment snapshots stay separate from the editable logs.</p>
    </section>`),h.length&&Px(Pi("responsePlot"),h),Pi("openMeterBench").onclick=s,Pi("labCharge").onclick=()=>n.exportCharge(),Pi("labPairs").onclick=()=>n.review("pair"),Pi("endWater")&&(Pi("endWater").onclick=()=>{i.active=!1,i.points={},Pi("dialog").close()}),Pi("waterJob").onclick=()=>{if(i.active&&i.ready){let p=m=>m.depth+" cm \xB7 "+ti(m.charge,3)+" nC / "+m.mu+" MU \xB7 "+ti(m.temperature)+" \xB0C \xB7 "+ti(m.pressure)+" kPa";r.save("dosimetry",[p(a),p(c),"5 / 2 cm \xB7 "+ti(i.pdd)+"% \xB7 "+bu(l)].join(`
`)),i.active=!1,Pi("dialog").close();return}i.active||i.start(),Pi("dialog").close(),o()}}var hl=()=>({x:3,z:0,rx:4,ry:4,rz:4,y:0,angle:0});function _u({x:i,z:e,rx:t,ry:n,rz:r,y:s,angle:o}){let a=Math.sqrt(Math.max(0,1-(s/n)**2)),c=Math.cos(o*fe),l=Math.sin(o*fe),u=t*a,d=r*a;return{x:i,z:e,w:u,h:d,angle:o,area:Math.PI*u*d,inside(h,f){let p=h-i,m=f-e;return a>0&&((p*c+m*l)/u)**2+((m*c-p*l)/d)**2<=1}}}function uh(i,e,t,n){let r=i.getContext("2d");r.setTransform(2,0,0,2,300,194),r.fillStyle="#0b1723",r.fillRect(-150,-97,300,194);let s=Math.cos(n*fe),o=Math.sin(n*fe),a=1,c=[];function l(p,m,g=!1){let x=p.map(({x:v,y:b,z:y})=>[4*(v*s+y*o),-3.4*b+2*(y*s-v*o)]);for(let[v,b]of x)a=Math.max(a,Math.abs(v)/140,Math.abs(b)/90);c.push({coordinates:x,color:m,closed:g})}function u({coordinates:p,color:m,closed:g}){r.strokeStyle=m,r.beginPath();for(let[x,v]of p)r.lineTo(x/a,v/a);g&&r.closePath(),r.stroke()}let d=p=>[[-15,-15],[15,-15],[15,15],[-15,15]].map(([m,g])=>new M(m,g,-p));function h(p,m,g){l(p,g,!0),l(m,g,!0);for(let x=0;x<4;x++)l([p[x],m[x]],g)}h(d(-15),d(15),"#415468"),l(d(t.y),"#e9f3ff",!0),e.forEach((p,m)=>{let g=jt(p),x=v=>[[p.x1,p.y1],[p.x2,p.y1],[p.x2,p.y2],[p.x1,p.y2]].map(([b,y])=>{let _=(at-v)/at;return new M(b*_,v,-y*_).applyMatrix4(g)});h(x(11),x(-11),m?"#78afff":"#41d7bb")});function f(p,m){let g=_u({...t,y:p});if(!g.w)return;let x=Math.cos(t.angle*fe),v=Math.sin(t.angle*fe),b=Array.from({length:48},(y,_)=>{let S=Math.PI*_/24,R=g.w*Math.cos(S),P=g.h*Math.sin(S);return new M(t.x+R*x-P*v,t.z+R*v+P*x,-p)});l(b,m,!0)}for(let p of[-.9,-.6,0,.6,.9])f(t.ry*p,"#d6ac5980");f(t.y,"#ffd77d"),c.forEach(u)}function Ro({g:i,c:e,x1:t,x2:n,y1:r,y2:s,leaves:o}){return{g:i,c:e,x1:t,x2:n,y1:r,y2:s,leaves:o.map(a=>a.slice())}}function Mu(){let i=Ro(vr()),e={...Ro(i),g:90,x1:-3,x2:3};return{slots:[i,e],selected:0,insert:hl(),leaf:31,azimuth:30}}function Ix(i){let e=jt(i).invert().elements;return(t,n,r=0)=>{let s=at-(e[1]*t+e[5]*n-e[9]*r);if(s<=0)return!1;let o=(e[0]*t+e[4]*n-e[8]*r)*at/s,a=-(e[2]*t+e[6]*n-e[10]*r)*at/s;if(o<i.x1||o>=i.x2||a<i.y1||a>=i.y2)return!1;let c=Math.floor(a<-10?a+20:a<10?30+2*a:a+40),l=i.leaves[c];return!!l&&o>=l[0]&&o<l[1]}}function Lx(i,e=hl()){let t=_u(e),[n,r]=i.map(Ix),s=new Uint8Array(300*300),o=[0,0,0,0];for(let d=0;d<300;d++){let h=(149.5-d)/10;for(let f=0;f<300;f++){let p=(f-149.5)/10,m=+n(p,h,e.y)+2*r(p,h,e.y);s[d*300+f]=m,t.inside(p,h)&&o[m]++}}let a=o.reduce((d,h)=>d+h,0);if(!a)return{grid:s,section:t,a:null,b:null,both:null};let[c,l,u]=o.slice(1).map(d=>100*d/a);return{grid:s,section:t,a:c+u,b:l+u,both:u}}var Dx=[[21,37,53],[26,135,130],[61,109,183],[165,220,222]];function Fx(i,e){let t=i.getContext("2d"),n=t.createImageData(300,300);for(let l=0;l<e.grid.length;l++){let u=Dx[e.grid[l]];for(let d=0;d<3;d++)n.data[l*4+d]=u[d];n.data[l*4+3]=255}t.putImageData(n,0,0),t.fillStyle="#ffffff45";for(let l=0;l<300;l+=50)t.fillRect(l,0,1,300),t.fillRect(0,l,300,1);t.beginPath();let{x:r,z:s,w:o,h:a,angle:c}=e.section;o&&t.ellipse(150+r*10,150-s*10,o*10,a*10,-c*Math.PI/180,0,Math.PI*2),t.strokeStyle="#ffd682",t.lineWidth=2,t.stroke(),t.fillStyle="white",t.fillRect(141,149,18,2),t.fillRect(149,141,2,18),t.fillText("+X",280,143),t.fillText("+Z",156,15),t.fillText("5 cm",12,292)}function fh(i,e,t,n,r){let s=f=>document.getElementById(f),o=()=>i.slots[i.selected];e("Planning room \xB7 Light fields",`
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
    </section>`);let a=s("fieldsView"),c=a.querySelectorAll("[data-edge]"),l=a.querySelectorAll("[data-tip]"),u=a.querySelectorAll("[data-insert]");function d(){s("volumeAngle").value=i.azimuth,s("angleLabel").textContent=i.azimuth,uh(s("fieldVolume"),i.slots,i.insert,i.azimuth)}s("volumeAngle").oninput=f=>{i.azimuth=f.target.valueAsNumber,d()};function h(f=""){for(let v of c)v.value=o()[v.dataset.edge];let p=i.insert,m=o().leaves[i.leaf-1];s("leafIndex").value=i.leaf,s("leafRange").textContent="Leaf Y "+Wt[i.leaf-1].join(" to ")+" cm";for(let v of l)v.value=m[v.dataset.tip];for(let v of u)v.value=p[v.dataset.insert];s("fieldPlane").value=p.y,s("planeValue").textContent=p.y.toFixed(1);let g=Lx(i.slots,p);d(),s("insertArea").textContent=g.section.area?"Section area "+g.section.area.toFixed(2)+" cm\xB2":"No insert area on this slice",s("logField").disabled=g.both==null,s("logField").textContent="Save comparison to shift",s("logField").onclick=()=>{let v=["A","B","Both"].map(y=>y+" "+g[y.toLowerCase()].toFixed(1)+"%"),b="Center X/Z "+p.x+"/"+p.z+" cm \xB7 Radii "+[p.rx,p.ry,p.rz].join("/")+" cm \xB7 "+p.angle+"\xB0";r.save("planning","Slice Y "+p.y+" cm \xB7 Section "+g.section.area.toFixed(2)+" cm\xB2 \xB7 "+v.join(" \xB7 ")+`
`+b),s("logField").textContent="Saved to shift"},Fx(s("fieldSection"),g),s("fieldKey").innerHTML=["a","b","both"].map((v,b)=>"<span>"+["A","B","Both"][b]+" "+(g[v]==null?"\u2014":g[v].toFixed(1)+"%")+"</span>").join(""),s("fieldA").setAttribute("aria-pressed",i.selected===0),s("fieldB").setAttribute("aria-pressed",i.selected===1);let x=o().leaves.some(([v,b])=>v!==-20||b!==20);s("resetLeaves").disabled=!x,s("fieldNote").textContent=f||(x?"Leaf shaping active in this field.":"All leaf pairs retracted.")}s("fieldPlane").oninput=f=>{i.insert.y=f.target.valueAsNumber,h()},s("resetInsert").onclick=()=>{i.insert=hl(),h()};for(let f of[...l,...u,s("leafIndex")])f.onchange=()=>{if(!f.validity.valid)return h("Check the input range.");let p=f.valueAsNumber;if(f.id==="leafIndex")i.leaf=p;else if(f.dataset.insert)i.insert[f.dataset.insert]=p;else{let m=o().leaves[i.leaf-1].slice();if(m[f.dataset.tip]=p,m[0]>m[1])return h("The left tip cannot cross the right tip.");o().leaves[i.leaf-1]=m}h()};for(let f of c)f.onchange=()=>{let p={...o(),[f.dataset.edge]:f.valueAsNumber};if(!f.validity.valid||p.x1>p.x2||p.y1>p.y2)return h("Check the range and keep each lower jaw \u2264 its upper jaw.");i.slots[i.selected]=p,h()};s("fieldA").onclick=()=>{i.selected=0,h()},s("fieldB").onclick=()=>{i.selected=1,h()},s("resetLeaves").onclick=()=>{o().leaves=Wt.map(()=>[-20,20]),h()},s("captureField").onclick=()=>{i.slots[i.selected]=Ro(t()),h("Vault field copied.")},s("restoreWaterField").onclick=()=>{Object.assign(t(),Ro(vr())),n(),h("Vault set for water measurements. Fields A and B are unchanged.")},s("applyField").onclick=()=>{Object.assign(t(),Ro(o()),{light:!0}),n(),h("Light field "+(i.selected?"B":"A")+" set in the vault. Inspect it in Laboratory \u2192 Field.")},h()}var Po=()=>({x:12,y:-8,z:6,slice:0});function Su({x:i,y:e,z:t,slice:n}){let r=n-e,s=Math.sqrt(Math.max(0,12**2-r**2));return{x:i,z:t,inside:Math.abs(r)<=60,radius:s,diameter:2*s}}function dh(i,{box:e,cyl:t,mesh:n,group:r,batchMarks:s}){let o=r(i);o.userData.shadowArea="simulation";let a=r(o);for(let[l,u,d,h]of[[73,30,15133677,0],[73,29,6462634,-16],[48,4,1477268,14],[48,2,6614498,19]])n(a,"torus",[l,u,12,64],d,0,0,h);e(a,4290950,0,-94,-4,161,44,71),e(a,14478064,0,-109,76,70,14,165),e(a,5469826,0,-63,87,38,79,86);for(let l of[-1,1]){e(a,1322555,l*76,0,30,23,36,5),e(a,6938833,l*76,8,33,17,7,1);for(let u=0;u<3;u++)t(a,11324640,l*76+6*(u-1),-7,33,2,2,"z")}s(a,0);let c=r(o);c.name="simulation-table",e(c,16185336,0,-15,55,54,8,186,3),e(c,4546938,0,-11,55,52,1,182),t(c,13146455,0,-10,0,4,1),t(c,16243867,0,0,0,10,12,"z"),t(c,2442587,0,0,6,1.2,.4,"z");for(let l of["x","y"])e(c,7553817,0,0,6.3,l==="x"?19:.32,l==="y"?19:.32,.1),e(o,1372589,0,0,10,l==="x"?39:.18,l==="y"?39:.18,.12,0,"lit");return o.rotation.y=-Math.PI/2,o.position.set(478,-13,0),({x:l,y:u,z:d}=Po())=>{c.position.set(l/10,d/10,-u/10),c.updateMatrixWorld(!0)}}function kx(i,e){let{inside:t,radius:n,x:r,z:s}=Su(e),o=i.getContext("2d");o.setTransform(3,0,0,3,414,342),o.fillStyle="#07131e",o.fillRect(-138,-114,276,228);function a(c,l,u,d){o.fillStyle=d,o.beginPath(),o.arc(c,-l,u,0,2*Math.PI),o.fill()}if(t){a(r,s,100,"#dedfd8"),a(r,s,97,"#9fabb8");for(let c of[-1,1])a(r+c*68,s,8,"#53697c"),a(r,s+c*68,8,"#d8e6e8");n&&a(r,s,n,"#ffe88b")}o.fillStyle="#92afc333";for(let c=-100;c<=100;c+=10)o.fillRect(c,-110,.32,220),o.fillRect(-130,c,260,.32);o.fillStyle="#0afac4",o.fillRect(-130,-.32,260,.64),o.fillRect(-.32,-110,.64,220),o.fillStyle="#fff",o.font="6px Inter, sans-serif",o.fillText("+Z",4,-101),o.fillText("+X",121,-4),o.fillRect(-127,95,20,1),o.fillText("20 mm",-127,104),t||o.fillText("Outside phantom",-125,-99)}function hh(i,e,t,n){let r=c=>document.getElementById(c);e("Simulation \xB7 Phantom alignment",`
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
    </div>`);let s=r("simulationView").querySelectorAll("[data-axis]");function o(){r("logSection").textContent="Save section to shift",kx(r("sectionView"),i);let{inside:c,radius:l,diameter:u}=Su(i);r("sectionResult").textContent=c?"Center X "+i.x+" \xB7 Z "+i.z+" mm \xB7 "+(l?"Sphere \xD8 "+u.toFixed(1)+" mm":"No sphere in slice"):"Outside cylinder \xB7 move the slice toward the center.",r("sliceLabel").textContent=r("sliceY").value=i.slice;for(let d of s)d.value=i[d.dataset.axis]}function a(c){Object.assign(i,c),o(),t()}for(let c of s)c.onchange=()=>{c.validity.valid?a({[c.dataset.axis]:c.valueAsNumber}):o()};r("sliceY").oninput=c=>{i.slice=+c.target.value,o()},r("logSection").onclick=()=>{let c=Su(i);n.save("simulation","XYZ "+[i.x,i.y,i.z].join(" / ")+" mm \xB7 Slice Y "+i.slice+" mm \xB7 "+(c.radius?"Sphere \xD8 "+c.diameter.toFixed(1)+" mm":c.inside?"No sphere in slice":"Outside cylinder")),r("logSection").textContent="Saved to shift"},r("offsetCase").onclick=()=>a(Po()),r("centerSection").onclick=()=>a({x:0,y:0,z:0,slice:0}),o(),t()}var wu=class{constructor(e){this.example=e,this.note="",this.before=this.after=null,this.centered=!1,this.done=!1}place(e){return this.done||this.after||bn(e)!=="carried"?!1:(jr(e,this.example),e.objects.bb.morningCheck=!0,this.before=null,this.centered=!1,!0)}recenter(e){return!e.objects.bb?.morningCheck||!this.before||this.done?!1:(gn(e,"bb"),this.centered=!0,!0)}observe(e){if(this.done||!e.objects.bb?.morningCheck||!e.laser)return;let t=Qn(e);this.centered?this.after=t:this.before=t}next(e){let t=bn(e);return this.after?t==="shelf"?["Handoff","Compare both readings on the work board and leave a handoff note.","office"]:t==="couch"?["Pack up","Collect the BB at the pendant.","pendant"]:["Return","Return the BB to bay 01 in Storage.","shelf"]:t==="shelf"?["Morning QA","Open Storage and take the BB from bay 01.","shelf"]:t==="carried"?["Setup","Place the BB at the pendant to load the reported setup.","pendant"]:e.objects.bb.morningCheck?this.before&&!this.centered?["Recenter","Use BB to iso at the pendant. Leave the lasers fixed.","pendant"]:e.laser?[this.before?"Repeat":"Observe","Record the signed offset at the laser console.","console"]:["Lasers","Switch the lasers on at the pendant.","pendant"]:["Setup","Collect the BB and place it again to load this exercise.","pendant"]}finish(e){return!this.after||bn(e)!=="shelf"||this.done?!1:(this.done=!0,!0)}},Ii=i=>document.getElementById(i),Au=i=>i?i.residual.map(e=>(e>0?"+":"")+e.toFixed(1)).join(" / "):"\u2014";function Tu(i){return'<div class="observations"><strong>Laser \u2212 BB \xB7 XYZ (mm)</strong>'+["before","after"].map(e=>'<div class="line">'+(e==="before"?"As found":"After BB to iso")+"<output>"+Au(i[e])+"</output></div>").join("")+"</div>"}function ph({modal:i,state:e,choose:t,blocked:n,waterLab:r,shift:s}){let o,a;function c(){let l=o??a,u=o?.after&&bn(e())==="shelf",d=l?.done?l.example==="couch"?"couch displacement":"laser displacement":"",h=!n()&&bn(e())==="shelf";if(i("Physics office \xB7 Work board",`
      <section class="study">
        <small>Morning QA \xB7 Optical check</small>
        <h3>Why does the laser cross miss the ball?</h3>
        <p><b>Mira \xB7 Therapist</b> I saw a 5 mm gap. I returned the phantom to storage. Can you reproduce it and check what moves?</p>
        <details><summary>Ask Jo \xB7 Supervising physicist</summary>
          <p>The centered baseline is 0 / 0 / 0 mm. Record the signed difference, center the ball at the mechanical reference, then repeat. Which component stayed displaced?</p>
        </details>
        ${l?Tu(l):""}
        ${o?"<p>"+o.next(e())[1]+"</p>":""}
        ${l?'<label for="handoff">Handoff note \xB7 local to this session</label><textarea id="handoff" maxlength="800" rows="3" placeholder="What changed after recentering?"></textarea>':""}
        ${d?'<p class="result">Handoff saved \xB7 Jo received both observations. The example used a '+d+".</p>":""}
        ${o?'<div class="row"><button id="resumeJob" class="border">Resume</button><button id="handOff" class="action" '+(u?"":"disabled")+'>Hand off</button></div><button id="endJob">End exercise</button>':"<p>Take the BB from Storage. Confirming placement at the pendant will replace the couch setup and laser offsets with the exercise. Keep existing logs.</p>"+(h?'<button id="startJob" class="action">'+(a?"Try the other setup":"Start investigation")+"</button>":"<p>Finish any temporary QA or scan and return the BB to Storage to begin.</p>")}
        <button class="border" id="openWaterLab">Dosimetry \xB7 Water assignment</button>
        <p class="muted">Beam off \xB7 Scripted exchanges \xB7 No scoring. Ending keeps your current equipment settings.</p>
      </section>`),Ii("openWaterLab").onclick=r,l){let f=Ii("handoff");f.value=l.note,f.readOnly=l.done,f.oninput=()=>{l.note=f.value}}Ii("startJob")&&(Ii("startJob").onclick=()=>{o=new wu(a?.example==="couch"?"laser":"couch"),Ii("dialog").close(),t()}),o&&(Ii("resumeJob").onclick=()=>{Ii("dialog").close(),t()},Ii("endJob").onclick=()=>{o=null,Ii("dialog").close()},Ii("handOff").onclick=()=>{o.finish(e())&&(s.save("office","Laser \u2212 BB (mm) \xB7 "+Au(o.before)+" \u2192 "+Au(o.after)+`
`+o.note),a=o,o=null,c())})}return{open:c,get job(){return o},reset(){o=a=null}}}var Ux=Object.keys(Dt),pl={take:"Take",return:"Return",place:"Place",mount:"Mount",collect:"Collect",align:"Align",connect:"Connect",disconnect:"Disconnect",fill:"Fill",drain:"Drain",read:"Read",prepare:"Drain for assembly",attach:"Attach",detach:"Detach",plug:"Plug in",unplug:"Unplug"},nn=i=>document.getElementById(i),Bx=(i,e)=>e.objects[i]?ln(e,i):mi(e);function mh(i,e,t,n){let r=i==="rack",s=t<=740,o=s?0:366,a=s?n*.5:0,c=r?238:116,l=Math.max((r?296:100)/(t-o),(r?195:94)/(n-a)),u=r?Math.PI/2:.38,d=r?0:-.38,h=r?new M(Ps-28,16,Et-90):new M(0,e.objects.water?17:5,0).applyMatrix4(Bx(e.objects.water?"water":e.active,e)),f=new M(o*l/2,-a*l/2,c).applyEuler(new pr(d,-u,0,"YXZ")).add(h);return{x:f.x,y:f.y,z:f.z,yaw:u,pitch:d,fov:2*Math.atan(n*l/(2*c))*180/Math.PI,department:!0}}function Nx(i,e){let{water:t,chamber:n}=i.objects,r=ei(i,e);return e==="thermometer"&&t?.temperature!=null?t.temperature.toFixed(1)+" \xB0C":e==="barometer"&&t?.pressure!=null?t.pressure.toFixed(1)+" kPa":r!=="couch"?r==="shelf"?"In storage":"On cart":e==="water"?it(i).toFixed(1)+" cm water":e==="chamber"&&n.mounted?"On rail":e==="detector"?t.detector.connected?"Connected":"On rim":e==="cable"?"Connected":"On couch"}function Eu(i){let e=i.objects.water;return[e?.temperature!=null&&e.temperature.toFixed(1)+" \xB0C",e?.pressure!=null&&e.pressure.toFixed(1)+" kPa"].filter(Boolean).join(" \xB7 ")}function gh(i,e){let t=nn("kitPanel"),n=nn("kitList"),r=nn("kitPins"),s=new Map,o="",a=(p,m)=>'<button data-item="'+p+'" data-move="'+m+'" aria-label="'+pl[m]+" "+Dt[p].label+'">'+pl[m]+"</button>";function c(p){let m=p.target.closest("[data-move]");m&&i(m.dataset.item,m.dataset.move)}n.onclick=r.onclick=c;for(let p of["X","Y"]){let m=nn("screw"+p);m.min=-xr,m.max=xr,m.onchange=()=>{m.validity.valid&&Number.isFinite(m.valueAsNumber)?e("rise"+p,m.valueAsNumber):m.value=m.defaultValue}}let l=t.querySelectorAll("[data-condition]");for(let p of l){let m=p.dataset.condition;p.min=Nt[m].min,p.max=Nt[m].max,p.onchange=()=>{p.validity.valid&&p.value!==p.defaultValue?e(m,p.valueAsNumber):p.value=p.defaultValue}}let u=t.querySelectorAll("[data-base]");for(let p of u)p.onchange=()=>{p.validity.valid?e(p.dataset.base,p.valueAsNumber):p.value=p.defaultValue};nn("leadPath").onchange=p=>e("lead",+p.target.value);let d=nn("railSlot");for(let[p,m]of Yr.entries())d.add(new Option("Slot "+(p+1)+" \xB7 Y \u2212"+m+" cm",m));d.onchange=()=>e("index",Number(d.value)),nn("kitTilt").onclick=()=>{e("riseX",2.4),e("riseY",-1.8)};function h(p,m,g,x){let v=document.createElement("button");v.dataset.item=p,v.dataset.move=m,v.textContent=g,v.tabIndex=-1,v.title=pl[m]+" "+Dt[p].label,r.append(v),s.set(v,x)}function f(p,m,g){let x=m==="rack";nn("kitTitle").textContent=x?"02 \xB7 Equipment storage":"01 \xB7 Couch setup",nn("kitHint").textContent=g,nn("kitCount").textContent=Object.keys(p.carried).length+" on cart";let v=[];r.replaceChildren(),s.clear();for(let R of Ux){let{label:P,code:D,y:N,z:G}=Dt[R],W=ei(p,R);if(!x&&W==="shelf")continue;let z=x?[wo(p,R)].filter(Boolean):Ao(p,R);x&&z.length&&h(R,z[0],(W==="shelf"?"+ ":"\u21A9 ")+P,new M(Ps-31,N+19,Et+G)),!x&&R==="cable"&&z.length&&h(R,z[0],pl[z[0]]+" cable",new M(18,35,22).applyMatrix4(ln(p,"water"))),v.push('<div class="kitRow '+W+'"><span class="bayCode">'+D+"</span><div>"+P+"<small>"+(x&&W==="shelf"?Mo.includes(R)?"Water kit":"In storage":Nx(p,R))+'</small></div><div class="kitActions">'+z.map(E=>a(R,E)).join("")+"</div></div>")}let b=document.activeElement,y=v.join("")||"<p>Collect equipment in Storage.</p>";o!==y&&(o=y,n.innerHTML=y,b.dataset.item&&n.querySelector('[data-item="'+b.dataset.item+'"]')?.focus({preventScroll:!0}));let _=Ti.find(R=>p.objects[R]);if(nn("basePlacement").hidden=x||!_,!x&&_)for(let R of u){let P=R.dataset.base,[D,N]=au(_,P);R.min=D,R.max=N,R.disabled=!!p.objects[_].r,R.value=R.defaultValue=p.objects[_][P]}nn("leadLine").hidden=x||!p.objects.chamber?.connected,nn("leadPath").value=p.objects.chamber?.sideLoop?"1":"0";let S=p.objects.water;if(nn("kitLevel").hidden=x||!Mt(p),!nn("kitLevel").hidden){for(let D of l){let N=D.dataset.condition;D.value=D.defaultValue=(S.ambient?.[N]??Nt[N].start).toFixed(1)}d.value=S.y===0||Yr.includes(-S.y)?String(-S.y):"free";for(let D of["X","Y"]){let N=nn("screw"+D);N.defaultValue=S["rise"+D].toFixed(1),document.activeElement!==N&&(N.value=N.defaultValue)}let R=Je(p),P=D=>D==null?"\u2014":D.toFixed(1)+" cm";nn("kitDepth").textContent="SSD "+P(R?.ssd)+" \xB7 Depth "+P(R?.depth)}}return{panel:t,sync:f,show(p){t.hidden=r.hidden=!p,document.body.classList.toggle("usingKit",p)},draw(p){for(let[m,g]of s){let x=g.clone().project(p);m.hidden=Math.abs(x.z)>1||Math.abs(x.x)>1||Math.abs(x.y)>1,m.style.left=(1+x.x)*50+"%",m.style.top=(1-x.y)*50+"%"}}}}function Ox({pose:i,operating:e,open:t,hidden:n,error:r}){let s=i?.department&&Qi(i.x,i.z)==="control"&&Math.hypot(i.x-st.console.x,i.z-st.console.z)<=185;return!e||!s?"Use the delivery console outside the vault.":n?"Return to the active console.":t?"Close the vault door before starting.":r||""}var ml=class{timer=null;message="";constructor(e,t,n){this.check=e,this.acquire=t,this.refresh=n}get on(){return this.timer!==null}start(){if(this.on||this.check())return;this.message="";let e=setTimeout(()=>{if(this.timer===e){if(this.check())return this.stop();this.timer=null,this.message=this.acquire()||"Setup changed. No reading saved.",this.refresh()}},2500);this.timer=e,this.refresh()}stop(){this.on&&(clearTimeout(this.timer),this.timer=null,this.message="Interrupted. No reading saved. Start again when ready.",this.refresh())}},Io=class{staffInside=!1;cameraFault=!1;camerasReady=!1;checked=!1;enabled=!1;stops=new Set;resetRequired=!1;revoke(){this.checked=this.enabled=!1}setCameras(e){this.camerasReady=e,e||this.revoke()}changeOccupancy(e){return e?(this.staffInside=!this.staffInside,this.setCameras(!1),!0):!1}toggleCameraFault(){this.cameraFault=!this.cameraFault,this.setCameras(!1)}emergencyStop(e){this.stops.add(e),this.resetRequired=!0,this.revoke()}release(e){this.stops.delete(e)}resetStop(){return!this.resetRequired||this.stops.size?!1:(this.resetRequired=!1,this.revoke(),!0)}roomBlock(e){if(this.stops.size)return"Release the stop at the "+[...this.stops].join(" and ")+" first.";if(this.resetRequired)return"Reset the emergency stop at the console.";if(this.staffInside)return e.open?"Ask staff to exit over the intercom.":"Staff inside. Open the door and request exit.";if(this.cameraFault)return"Restore camera B and check both views.";let t=Ox({...e,error:""});return t||(this.camerasReady?"":"Waiting for both vault cameras.")}confirm(e){this.checked=!this.roomBlock(e),this.enabled=!1}enableBlock(e){return this.roomBlock(e)||!this.checked&&"Inspect both views and confirm the room is clear."||e.error||""}enable(e){this.enabled=!this.enableBlock(e)}startBlock(e){return this.enableBlock(e)||!this.enabled&&"Enable the beam for one sample."||""}};var De=i=>document.getElementById(i);function xh({station:i,operating:e,pose:t,equipmentError:n,acquire:r,refresh:s,audio:o}){let a=new Io,c=!1,l=()=>a.startBlock(x()),u=new ml(l,r,()=>{u.on||(a.enabled=!1),s()}),d=[De("cameraA"),De("cameraB")],h=document.querySelectorAll("[data-emergency]"),f=De("door"),p=()=>i()==="console",m=()=>["bench","pendant"].includes(i()),g=()=>document.hidden||De("dialog").open||!document.hasFocus(),x=()=>({pose:t(),operating:e(),open:f.checked,hidden:g()||!De("studio").hidden,error:n()});function v(){u.on?u.stop():s()}function b(){let P=a.camerasReady||a.checked||u.on;a.setCameras(!1),P&&v()}function y(){e()&&s()}window.addEventListener("blur",b),window.addEventListener("focus",y),window.addEventListener("pagehide",b),window.addEventListener("pageshow",y),document.addEventListener("visibilitychange",()=>document.hidden?b():y()),f.addEventListener("change",b,!0),De("tools").addEventListener("click",b),De("confirmClear").onclick=()=>{u.on||(a.confirm(x()),s())},De("enableBeam").onclick=()=>{u.on||(a.enabled?a.enabled=!1:a.enable(x()),s())},De("startBeam").onclick=()=>u.start(),De("stopBeam").onclick=()=>u.stop(),De("cameraFault").onclick=()=>{e()&&(c?c=!1:a.toggleCameraFault(),v())};function _(P,D){De("request").textContent="Control \xB7 "+P,De("reply").textContent=D,o.intercom()}De("intercomCheck").onclick=()=>_("Radio check.",a.staffInside?"Staff \xB7 I\u2019m in the vault.":"Vault station \xB7 Signal received."),De("staffCall").onclick=()=>{!e()||!a.changeOccupancy(f.checked)||(a.staffInside?_("Please enter the vault.","Staff \xB7 Inside, by the couch."):_("Please exit the vault.","Staff \xB7 Back in the corridor."),v())};function S(P){a.stops.has(P)||o.emergency(P),a.emergencyStop(P),v()}for(let P of h){let D=P.dataset.emergency;P.onclick=()=>{if(!(D==="console"?!p():!m())){if(!a.stops.has(D))return S(D);a.release(D),s()}}}document.addEventListener("keydown",P=>{P.key!=="F8"||P.repeat||P.ctrlKey||P.altKey||P.metaKey||De("dialog").open||!p()&&!m()||(P.preventDefault(),S(p()?"console":"vault"))}),De("resetStop").onclick=()=>{p()&&a.resetRequired&&a.resetStop()&&s()};function R(){let P=e();if(!i()&&De("watch").hidden)return;document.body.classList.toggle("atDelivery",P),De("watch").hidden=!P,P||a.setCameras(!1);for(let G of h){G.hidden=G.dataset.emergency==="vault"&&!m();let W=a.stops.has(G.dataset.emergency);G.textContent=W?"Release "+G.dataset.emergency+" stop":"Emergency stop",G.setAttribute("aria-pressed",W)}if(!p())return;let D=De("consoleLamp");if(D.textContent=a.resetRequired?"Stop latched":u.on?"Beam on":a.enabled?"Enabled":"Beam off",D.classList.toggle("warning",a.resetRequired||u.on),D.classList.toggle("armed",a.enabled&&!u.on),De("resetStop").hidden=!a.resetRequired,De("resetStop").disabled=!!a.stops.size,De("doorLabel").textContent=f.checked?"Door open":"Door closed",!P)return;let N=x();De("cameraFault").textContent=c?"Retry cameras":a.cameraFault?"Restore camera B":"Test camera loss",De("staffCall").disabled=!N.open,De("staffCall").textContent=a.staffInside?"Request exit":"Call staff inside",De("staffCall").title=N.open?"":"Open the door to move staff",De("watch").classList.toggle("signalLost",a.cameraFault),De("watch").classList.toggle("waiting",c||!a.camerasReady&&!a.cameraFault),De("feedState").textContent=c?"Offline":a.cameraFault?"B offline":a.camerasReady?"Live":"Standby",De("confirmClear").disabled=!!a.roomBlock(N)||a.checked,De("confirmClear").textContent=a.checked?"Room checked":"Confirm room clear",De("enableBeam").disabled=!!a.enableBlock(N)||u.on,De("enableBeam").textContent=a.enabled?"Disarm":"Enable beam",De("equipmentStatus").textContent=N.error||"Equipment ready",De("equipmentStatus").classList.toggle("issue",!!N.error)}return{exposure:u,check:l,sync:R,interrupt:b,disarm(){a.enabled=!1},reset(){a=new Io,c=!1,De("request").textContent="Control \xB7 Standby",De("reply").textContent="Open the door to invite staff."},get monitor(){return{staffInside:a.staffInside,enabled:a.enabled,consoleStop:a.stops.has("console"),vaultStop:a.stops.has("vault")}},get cameras(){return!e()||g()||c?null:a.cameraFault?[d[0],null]:d},cameraStatus(P){P!==a.camerasReady&&(c=P===null,a.setCameras(!!P),v())}}}function gl({ball:i,laser:e},t,n="qaGrid"){let r=Math.max(5,...i.map(Math.abs),...e.map(Math.abs)),s=Math.ceil(r/5),o=c=>10*c/s;function a(c,l,u,d){let h=o(e[0]),f=-o(e[u]);return`<g transform="translate(${d} 80)">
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
  </svg>`}var es=[-68,-12,126],xl=[-60,30],zx=new M(0,1,0);function Lo(i){return new M(...es).applyAxisAngle(zx,i.rot*fe)}function vh(i,e){let t=Lo(e),n=Math.hypot(t.x-i.x,t.z-i.z),r=i.x*Math.cos(e.rot*fe)-i.z*Math.sin(e.rot*fe);return{point:t,distance:n,near:n<=110&&r<=es[0]+10}}function yh(i){let{name:e,distance:t}=yr(i);return Number.isFinite(t)?{name:e,distance:t,slabs:i.objects.slabs?cn(i):null,x:i.x,y:i.y,z:i.z,rot:i.rot,gantry:i.g}:null}function bh(i,e){let t=new Map;for(let n of i){if(n.gantry%360||n.name!==ct.slabs[0])continue;Math.abs(n.distance-100)<1e-7&&t.set(n.slabs,n);let r=t.get(n.slabs);if(r&&Math.abs(n.distance-105)<1e-7&&Math.abs(r.z-n.z-5)<1e-7)return 2}return(e==null?t.size:t.has(e))?1:0}function _h(i){return["reading,surface,gantry_deg,couch_yaw_deg,couch_x_cm,couch_y_cm,couch_z_cm,geometric_odi_cm,slab_count",...i.map(({name:e,gantry:t,rot:n,x:r,y:s,z:o,distance:a,slabs:c},l)=>[l+1,e,t,n,r,s,o,a.toFixed(4),c??""].join(","))].join(`\r
`)+`\r
`}var Zt=i=>i.toFixed(1),L=i=>document.getElementById(i);function Vx(i,e){if(i===2)return"Compare both distances in Notes. Did SAD change?";let t=i?105:100;return Math.abs(e-t)<1e-7?i?"Record the new distance of 105.0 cm.":"Record 100.0 cm over solid water.":(e<t?"Lower":"Raise")+" the couch to reach "+Zt(t)+" cm."}function Sh(i,e,t){let n=e(t("exportODI","Download CSV"),t("clearODI","Clear notes"));return`<p>The optical distance indicator (ODI) measures from the source to the first surface on the central axis. Record a reading from the pendant or Laboratory \u2192 Couch.</p>
    <p>With the gantry overhead and solid water on the couch, record 100.0 cm. Lower the couch 5 cm and record again. Which distance stayed fixed, SAD or ODI?</p>
    ${i.length?n:"<p>No readings yet.</p>"}
    <table id="odiNotes">
      <thead><tr><th>Surface</th><th>Gantry</th><th>Slabs</th><th>Z (cm)</th><th>ODI (cm)</th></tr></thead>
      <tbody>${i.map(r=>`<tr><td>${r.name}</td><td>${Zt(r.gantry)}\xB0</td>
        <td>${r.slabs??"\u2014"}</td><td>${Zt(r.z)}</td><td>${Zt(r.distance)}</td></tr>`).join("")}</tbody>
    </table>`}var Mh={pendant:"pendant",door:"door",shelf:"storage",console:"console",hall:"corridor",atrium:"atrium",maze:"maze"},wh={carried:"Carrying BB",shelf:"BB in storage",couch:"BB on couch"},Fs=i=>L(i+"Target");function Hx(i,e,t,n){let r=Object.keys(e.carried).map(o=>Dt[o].label),s=[["pendant","vault","01 \xB7 Vault","Couch pendant"],["maze","maze","Maze","Turn toward exit"],["door","access","Access door",t?"Open":"Closed"],["hall","hall","Staff corridor","Directory"],["shelf","storage","02 \xB7 Storage","Equipment rack"],["console","control","03 \xB7 Control","Delivery console"]];return`<p>${rl[i]} \xB7 ${wh[bn(e)]} \xB7 Beam off</p>
    ${r.length?"<p>On cart \xB7 "+r.join(" \xB7 ")+"</p>":""}
    <div class="workspaceMap">
      <button data-stop="atrium" aria-current="${i==="atrium"?"location":"false"}" style="--accent:#a8e7ba"><strong>Staff atrium</strong><small>Tree bench</small></button>
      <button data-stop="rounds" style="--accent:#f3ce91"><strong>Lounge \xB7 Rounds board</strong></button>
      ${Tt.map(o=>`<button data-stop="${o.id}" aria-current="${i===o.id?"location":"false"}" style="--accent:${o.accent}"><strong>${o.number} \xB7 ${o.name}</strong><small>${o.action}</small></button>`).join("")}</div>
    <div class="floorPlan">${s.map(([o,a,c,l])=>`<button data-stop="${o}" aria-current="${i===a?"location":"false"}"><strong>${c}</strong><small>${l}</small></button>`).join("")}</div>
    <p>Select a station for assisted travel or walk there. At a closed door, click the marker or press ${n.toUpperCase()} to open it. Continue on foot or select the destination again.</p>
    <p>This fictional staff area illustrates access and sightlines. The door interlock is illustrative. No shielding calculation or clinical delivery is simulated.</p>`}function Ah({shift:i,audio:e,walk:t,state:n,pause:r,refresh:s,rebuild:o,edit:a,notes:c,modal:l,transfer:u,equipment:d,restoreKit:h,record:f,log:p,review:m,water:g}){let x=L("pendant"),v=L("scene"),b=L("consolePanel"),y=L("activity"),_=L("door"),S=L("doorStatus"),R=["pendant","door","shelf","console"],P={vault:"pendant",maze:"door",hall:"door",storage:"shelf",control:"console"};for(let{id:T,name:X}of[...Tt,{id:"rounds",name:"Rounds board"}]){let ue=Fs("console").cloneNode(!0);ue.id=T+"Target",Fs("console").after(ue),R.push(T),P[T==="rounds"?"atrium":T]=T,Mh[T]=X}let D=L("pendantZ"),N=x.querySelectorAll("[data-jog]"),G=x.querySelectorAll("[data-guide]"),[W,z]=xl;D.min=W,D.max=z;let E=!1,w="",F="",B="",J="pendant",q=null,U=null,V=!1,ne=v.getAttribute("aria-label"),ze=()=>Qi(t.pose.x,t.pose.z),ot=()=>bn(n()),me=()=>y.value==="assembly",C=new cl,k=()=>y.value==="wl",ae=Pd({modal:l,shift:i,state:n,refresh:s,rebuild:o,log:p,activity:y,ready:T=>E&&B===T&&!w&&!se.on,disarm(){Se.disarm(),se.message=""}}),Z=ae.current,Q=()=>y.value==="factors",K=()=>k()||!!Z(),Y=()=>K()||oe(),oe=()=>y.value==="water"||Q()||me(),le=()=>B==="rack"||B==="bench",re=new Co,H=ph({shift:i,modal:l,state:n,waterLab:()=>ie.dosimetry(),blocked:()=>w,choose(){y.value="bb",q=U=null,V=!1,s()}}),ye=Po(),he=Mu(),Ue=qd({modal:l,water:g,shift:i,state:n,review:()=>ie.dosimetry()}),ie={meter:Ue.open,office:H.open,dosimetry:()=>ch(re,l,n(),g,i,Ue.open,()=>{y.value="assembly",Ce="",E?s():sr(!0)}),planning:()=>fh(he,l,n,o,i),simulation:()=>hh(ye,l,s,i)};for(let[T]of Jr)ie[T]=()=>{L("dialog").close(),y.value=T,y.onchange()};let de=L("foldTask");function ce(T){L("vaultTask").classList.toggle("folded",T),de.setAttribute("aria-expanded",String(!T)),de.title=T?"Expand activity panel":"Collapse activity panel",de.setAttribute("aria-label",de.title)}de.onclick=()=>ce(de.getAttribute("aria-expanded")==="true");let j=new tl;j.onFitting=(T,X)=>{let[ue,He]={cabinet:[225,-219],drawer:[536,89],light:[8,143]}[X]??[0,0];e.effect(X,{...rt(Pe[T],ue,He),y:-22})};let Ae=Ld(i,l,ie,T=>t.approach(T),j,()=>{l("Afternoon \xB7 Measure a field profile",`
      <section class="study"><small>Sam \xB7 Dosimetry lab</small>
      <p>Use a connected, centered chamber in a full, level tank at 100 cm SSD. Use zero couch and collimator angles and retracted leaves.</p>
      <p>In Control choose Field survey at 5 cm. Use the next X button for a 10 \xD7 10 cm square. Each move changes the couch position. Enable and start each sample separately.</p>
      <p>Review the 50% width and the 80\u201320% penumbra on each side. Save the results to your shift. Return X to 0 before a depth measurement.</p>
      <button class="action" id="profileStart">Select water exposure</button>
      <button class="border" id="profileReview" ${g.logs.survey.length?"":"disabled"}>Review survey</button></section>`),L("profileStart").onclick=()=>{y.value="water",Ce="survey",L("dialog").close(),s()},L("profileReview").onclick=()=>g.review("survey")});L("shiftLog").onclick=Ae.open,L("cartButton").onclick=()=>{let T=n(),X=Object.keys(T.carried).sort((Ge,kn)=>Dt[Ge].code.localeCompare(Dt[kn].code)),ue=j.parked,He=ze();if(B||!X.length&&!ue)return;let pe=Hd(He,t.pose),Ne=ue?al[He]===ue:!!pe;l("Equipment cart",`<section class="study" id="cartContents">
      <small>${X.length} on cart \xB7 Bay numbers</small>
      ${X.map(Ge=>"<p>"+Dt[Ge].code+" \xB7 "+Dt[Ge].label+(Ge==="slabs"?" \xB7 "+cn(T)+" plates":"")+"</p>").join("")}
      <button class="action" id="parkCart" ${Ne?"":"disabled"}>${ue?"Collect cart":"Park in this room"}</button>
      <p>${ue?"Parked in "+ue.label+". Return there to collect it.":pe?t.cart()?"The cart follows you. Turn or look down to see the handle while walking.":"Cart tucked away. Step into a wider space to see it.":"Use a clear parking spot in Storage or the vault."}</p>
      <p class="muted">Use the rack to return cases or the pendant to unload. Close views move the cart out of sight.</p>
    </section>`),L("parkCart").onclick=()=>{Ne&&(j.parked=ue?null:pe,e.effect("brake",null,1,ue?1.15:.94),L("dialog").close(),s())},s()};let be=L("staffTarget"),Ve=L("visitorTarget"),Xe=L("roomButton"),qe=L("wallKey");qe.onclick=()=>{let T=ze();!E||B||w||!Pe[T]||qe.hidden||(j.dim.delete(T)||j.dim.add(T),j.onFitting(T,"light"),s())},Ve.onclick=()=>{!Ve.hidden&&j.visit&&!B&&Ae.talk(j.visit.home)},Xe.onclick=()=>{if(!E||B||w)return;let T=ze();if(Pe[T])return eh(T,j,t.pose,l,s);let X=yu(t.pose);X&&(j.slide(X.id,t.pose)||(L("walkInfo").textContent="Clear the doorway first"),s())};let je=!1;L("startShift").onclick=()=>{L("tools").click(),B&&qt("",!1);let T=!je;if(T&&t.startShift(),sr(!0),!T){let X=Is("office",t.pose.x,_.checked);if(t.approach("office"),X==="door"){l("Vault door closed","<p>Open the vault door with the interaction key or door prompt, then choose Studio \u2192 Start shift in Physics again.</p>");return}}i.onHandoff=X=>j.send(X)},be.onclick=()=>{!w&&!B&&!be.hidden&&Ae.talk(ze())},L("studies").onclick=()=>{L("tools").click(),l("Phantom workstations",'<div class="study"><p>Open an experiment directly or visit its room in Department.</p>'+Tt.slice(1).map(T=>'<button class="border" data-study="'+T.id+'">'+T.name+" \xB7 "+T.action+"</button>").join("")+'<button class="border" data-study="meter">Instrument bench \xB7 Bias and polarity</button></div>');for(let T of document.querySelectorAll("[data-study]"))T.onclick=ie[T.dataset.study]},L("workBoard").onclick=()=>re.active&&me()?ie.dosimetry():H.open(),L("recenterBB").onclick=()=>{B==="pendant"&&!w&&H.job?.recenter(n())&&o()};let tt=new Za,Ze=()=>({setup:n(),meter:g.meter,activity:y.value,comparison:Ce,returned:V});function kt(T){if(w||!le())return;let X=tt.move(Ze(),T);X&&(y.value=X.activity,Ce=X.comparison,V=X.returned,U=X.setup.objects.bb,se.message="",h(X.setup,X.meter))}L("kitUndo").onclick=()=>kt(!1),L("kitRedo").onclick=()=>kt(!0);let Vt=gh(hn,(T,X)=>{if(!(B!=="bench"||w)){if(tt.save(Ze()),["lead","x","y"].includes(T))return Td(n(),T,X),se.message="",o();Object.hasOwn(Nt,T)&&(se.message=""),a(T,X)}});function It(T){let X=L(T);X.className="stackControl",X.innerHTML='<button aria-label="Remove one slab">\u2212</button><output></output><button aria-label="Add one slab">+</button>';let[ue,He]=X.querySelectorAll("button");function pe(Ne){w||B!==(T==="kitStack"?"bench":"pendant")||!n().objects.slabs||(B==="bench"&&tt.save(Ze()),a("slabs",cn(n())+Ne))}return ue.onclick=()=>pe(-1),He.onclick=()=>pe(1),Ne=>{if(X.hidden=!Ne.objects.slabs||T==="kitStack"&&B!=="bench",X.hidden)return;let Ge=cn(Ne);X.querySelector("output").textContent=Ge+" \xD7 2 cm \xB7 "+2*Ge+" cm",ue.disabled=Ge<=1,He.disabled=Ge>=Ms(Ne)}}let ai=It("pendantStack"),Mi=It("kitStack");function hn(T,X){function ue(){w||!E||!le()||B==="bench"&&!me()||(B==="rack"?wo(n(),T)!==X:!Ao(n(),T).includes(X))||(tt.save(Ze()),B==="rack"&&(T==="bb"&&(V=X==="return"&&!!q),X==="take"&&!me()&&!(k()&&T==="bb")&&!(Z()&&T==="slabs")&&(y.value=T==="bb"?"bb":"assembly")),T==="bb"&&["take","place"].includes(X)&&(q=U=null),se.message="",T==="water"&&["place","prepare"].includes(X)&&(Ce=""),d(T,X))}let He=["slabs","bb"].find(pe=>n().objects[pe]);if(X!=="place"||!He||T==="ruler")return ue();l("Replace the couch setup?","<p>Return "+Dt[He].label+" to storage and place "+Dt[T].label+' on the couch. Keep your readings.</p><div class="row"><button id="replaceBase">Replace</button><button id="keepBase">Cancel</button></div>'),L("keepBase").onclick=()=>L("dialog").close(),L("replaceBase").onclick=()=>{L("dialog").close(),ue()}}let Ce="";function en(T){if(Z())return Z().issue(T);if(k())return xu(T);if(Q()){let X=Zr(T);return X.error||(X.x!==0?"Set chamber X to zero.":"")}return me()&&!Mt(T)?ou(T):Ce==="survey"?Zr(T).error:Ce==="pair"?Ts(T).error:xn(T,Je(T)).error}let Ie=()=>E&&B==="console"&&Y()&&!w,Se=xh({station:()=>B,operating:Ie,refresh:s,audio:e,pose:()=>t.pose,equipmentError:()=>en(n()),acquire(){if(Z())return Z().acquire(n(),f);if(k())return C.acquire(n(),f);let T=g.acquire(Ce);return T&&me()&&re.active&&(Ce==="pair"?re.observe(n(),"pair",g.logs.pairs.at(-1)):!Ce&&g.meter&&re.observe(n(),"charge",g.logs.exposures.at(-1))),T}}),{exposure:se,check:mt,interrupt:Ht}=Se;L("waterLog").onclick=L("consoleReview").onclick=()=>K()?m():g.review(Ce);let sn=()=>Ie()&&oe()&&!se.on;L("consoleSurvey").innerHTML=hu(),L("consoleSurvey").onchange=T=>{let X=T.target;if(!sn()||Ce!=="survey"||(Se.disarm(),!X.validity.valid))return s();se.message="",a(X.dataset.survey,+X.value)},L("nextProfile").onclick=()=>{if(!sn()||Ce!=="survey")return;let T=Yc(g.logs.survey)??0;Se.disarm(),se.message="",a("width",10),a("position",T)},L("nextFactor").onclick=()=>{!Q()||!sn()||(Se.disarm(),se.message="",a("width",el(g.logs.survey).next??10),a("position",0))},L("saveFactors").onclick=()=>{let{next:T,text:X}=el(g.logs.survey);!Q()||!sn()||T||(i.save("factors",X),s())},L("consoleMU").max=g.maxMU,L("consoleMode").onchange=T=>{if(!sn())return s();Se.disarm(),se.message="",Ce=["pair","survey"].includes(T.target.value)?T.target.value:"",Ce?s():g.setMeter(T.target.value==="charge")};for(let[T,X]of[["consoleDepth","depth"],["consoleMU","mu"],["consoleDrift","refDrift"]])L(T).onchange=ue=>{let He=ue.target;if(!sn()||(Se.disarm(),!He.validity.valid||!Number.isFinite(He.valueAsNumber)))return s();se.message="",a(X,He.valueAsNumber)};let Gt=L("ballAngle");for(let T of Ds)Gt.add(new Option(T+"\xB0",T));Gt.onchange=()=>{if(!k()||B!=="console"||se.on||w||!Ds.includes(+Gt.value))return s();Se.disarm(),se.message="",a("g",+Gt.value)},L("prepareBall").onclick=()=>{B!=="pendant"||!k()||w||Zd(l,T=>{B!=="pendant"||!k()||w||!jd(n(),T)||(C.reset(),se.message="",L("dialog").close(),o())})},L("waterPreset").onclick=()=>{B!=="pendant"||w||(l("Set up water scan?",(Q()?"<p>Reset the field to 10 \xD7 10 cm, retract leaves and reset couch and collimator angles.</p>":"")+'<p>Replace the couch setup with the tank and chamber, set gantry to 0\xB0, align the surface and set the chamber to 5 cm. Keep saved readings.</p><div class="row"><button id="placeTank">Set up tank</button><button id="cancelTank">Cancel</button></div>'),L("cancelTank").onclick=()=>L("dialog").close(),L("placeTank").onclick=()=>{L("dialog").close(),se.message="",Ce=Q()?"survey":"",Q()&&Object.assign(n(),{c:0,rot:0,x1:-5,x2:5,y1:-5,y2:5,leaves:n().leaves.map(()=>[-20,20])}),g.setup()})};function rr(){F="",be.hidden=Ve.hidden=qe.hidden=Xe.hidden=!0;for(let T of R)Fs(T).hidden=!0}function qt(T,X=!0){if(Ht(),tt.clear(),B=T,t.hold(T,X),Vt.show(le()),x.hidden=T!=="pendant",b.hidden=T!=="console",document.body.classList.toggle("operating",!!T),rr(),T){let ue=le()?Vt.panel:T==="pendant"?x:b;ue.scrollTop=0,T==="console"&&(L("watch").scrollTop=L("desk").scrollTop=0),(T==="console"?L("leaveConsole"):ue.querySelector("button")).focus({preventScroll:!0})}else v.focus({preventScroll:!0});s()}function sr(T){E!==T&&(T&&(r(),je=!0),B&&qt("",!1),E=T,rr(),L("departmentHud").hidden=!T,document.body.classList.toggle("department",T),L("labMode").setAttribute("aria-pressed",!T),L("departmentMode").setAttribute("aria-pressed",T),v.setAttribute("aria-label",T?"Department. Walk or select a station on the map. Press "+t.interact.toUpperCase()+" to interact.":ne),t.department(T),s())}function ss(){t.inDoorway||_.click()}function Nl(T){if(!(!E||B||!T||w&&T!=="door")){if(T==="switch")return qe.click();if(T==="visitor")return Ve.click();if(T==="suiteDoor")return Xe.click();if(T==="staff")return be.click();if(T!==F&&!Fs(T).classList.contains("near"))return t.approach(T);if(T==="door")return ss();if(T==="rounds")return Ae.board();if(ie[T])return ie[T]();if(j.parked&&["pendant","shelf"].includes(T)&&al[ze()]!==j.parked)return l("Cart parked","<p>Collect the cart in "+j.parked.label+" before handling equipment here. Use Cart \u2192 Collect cart in that room.</p>");if(T==="shelf")return qt("rack");if(me()&&T==="pendant")return qt("bench");T==="console"&&!Y()&&(y.value=Je(n())?"water":"bb"),qt(T)}}L("labMode").onclick=()=>sr(!1),L("departmentMode").onclick=()=>sr(!0),L("approach").onclick=()=>{if(J==="compare")return Ae.open();F==="door"&&Is(J,t.pose.x,_.checked)==="door"?ss():t.approach(J)},L("leaveKit").onclick=L("putDown").onclick=L("leaveConsole").onclick=()=>qt(""),L("consoleDoor").onclick=ss,L("tripLog").onclick=()=>m(),y.onchange=()=>{Q()&&(Ce="survey"),se.message="",B?qt(""):s(),v.focus({preventScroll:!0})},L("map").onclick=()=>{l("Department map",Hx(ze(),n(),_.checked,t.interact));for(let T of document.querySelectorAll("[data-stop]"))T.onclick=()=>{L("dialog").close(),t.approach(T.dataset.stop)}};for(let T of R)Fs(T).onclick=()=>Nl(T);L("bbTransfer").onclick=()=>{if(!(B!=="pendant"||w)){if(k()||(y.value="bb"),ot()==="couch")u("collect");else if(ot()==="carried"){let T=H.job&&!H.job.after?H.job:null;l(T?"Load the reported setup?":"Place BB at isocenter?",(T?"<p>Replace the couch setup and laser offsets with the reported 5 mm mismatch. Start a fresh comparison and keep your QA log.</p>":"<p>Replace the current couch setup and center the BB. Keep the laser offsets and all saved readings.</p>")+'<div class="row"><button id="placeBB">Place BB</button><button id="cancelBB">Cancel</button></div>'),L("cancelBB").onclick=()=>L("dialog").close(),L("placeBB").onclick=()=>{L("dialog").close(),q=U=null,u("place",T)}}}},L("consoleRecord").onclick=()=>{if(B!=="console"||w)return;let T=f();T&&(H.job?.observe(n()),q=T,U=n().objects.bb,s())},document.addEventListener("keydown",T=>{!E||T.repeat||T.ctrlKey||T.metaKey||T.altKey||L("dialog").open||(T.key==="Escape"&&B&&(T.preventDefault(),qt("")),T.key.toLowerCase()===t.interact&&!T.target.matches?.("input,select,textarea")&&(B?qt(""):Nl(F)))});for(let T of N)T.onclick=()=>{a("z",Oe(n().z+Number(T.dataset.jog),W,z))};for(let T of G)T.onclick=()=>{let X=T.dataset.guide;a(X,!n()[X])};D.onchange=()=>{Number.isFinite(D.valueAsNumber)&&a("z",Oe(D.valueAsNumber,W,z)),D.value=Zt(n().z)};function Vp(T){let X=Je(T),ue=se.on;if(L("ballControls").hidden=!k(),L("waterControls").hidden=K(),L("consoleMode").disabled=Q()||ue,L("factorControls").hidden=!Q(),Q()){let{next:Ne,text:Ge}=el(g.logs.survey);L("factorText").textContent="Relative to 10 \xD7 10 \xB7 "+Ge,L("nextFactor").disabled=ue||!X,L("nextFactor").textContent=Ne?"Set "+Ne+" \xD7 "+Ne+" cm \xB7 X = 0":"Restore 10 \xD7 10 cm",L("saveFactors").disabled=!!Ne||ue,L("saveFactors").textContent=i.records.get("factors")===Ge?"Saved to shift":"Save factors to shift"}if(k()&&(Gt.value=T.g,Gt.disabled=ue,L("ballTable").innerHTML=C.table(T,p)),L("consoleMode").value=Ce||(g.meter?"charge":"signal"),L("consoleMUrow").hidden=!!Ce||!g.meter,L("driftRow").hidden=Ce!=="pair",L("consoleDrift").value=Zt(T.refDrift??0),L("consoleDrift").disabled=ue||!T.objects.water?.detector,L("consoleSurvey").hidden=Ce!=="survey",L("nextProfile").hidden=Q()||Ce!=="survey",oe()&&Ce==="survey"){il(L("consoleSurvey"),T,ue);let Ne=Yc(g.logs.survey);L("nextProfile").disabled=ue||!X||!!T.rot,L("nextProfile").textContent=Ne==null?"Return to 10 \xD7 10 \xB7 X = 0":"Set 10 \xD7 10 \xB7 Next X = "+Zt(Ne)+" cm"}L("consoleMU").value=g.mu,L("consoleDepth").value=X?.depth==null?"":Zt(X.depth),L("consoleDepth").disabled=ue||!X,L("consoleMU").disabled=ue;let He=mt();L("startBeam").disabled=!!He,L("startBeam").hidden=ue,L("stopBeam").hidden=!ue,L("waterGuide").hidden=!me()||!re.active,L("waterGuide").hidden||(L("waterGuide").textContent=re.next(T)[1]),L("conditions").textContent=Eu(T)?"Simulated \xB7 "+Eu(T):"",L("tankMonitor").textContent=X?"Water SSD "+(X.ssd==null?"\u2014":Zt(X.ssd)+" cm")+" \xB7 Gantry "+Zt(T.g)+"\xB0":"No water setup",L("exposureStatus").textContent=ue?"Simulated beam on":He||"Beam off \xB7 Door closed",L("exposureResult").textContent=se.message;let pe=K()?p.length:g.count(Ce);L("consoleReview").disabled=!pe||ue,L("consoleReview").textContent="Review "+pe}function Hp(T){if(L("delivery").hidden=!Y(),L("laserStation").hidden=Y(),L("stationTitle").textContent=Z()?.spec.title||(k()?"Winston\u2013Lutz \xB7 mm":oe()?"Delivery \xB7 Water phantom":"Room laser check"),L("consoleDoor").textContent=_.checked?"Close door":"Open door",Y())return Vp(T);L("laserBrief").hidden=!H.job,H.job&&(L("jobReadings").innerHTML=Tu(H.job),L("jobNext").textContent=H.job.next(T)[1]);let X=Qn(T),ue=X&&T.laser&&!w;L("consoleViews").innerHTML=X?gl(X,T.laser,"consoleGrid"):"",L("consoleDistance").textContent=ue?Zt(X.distance)+" mm":"\u2014",L("consoleVector").textContent=X?T.laser?"Laser \u2212 BB (X, Y, Z) \xB7 "+X.residual.map(Zt).join(" / ")+" mm":"Room lasers are off. Turn them on at the pendant.":"Place the BB on the couch first.",L("consoleRecord").disabled=!ue,L("consoleSaved").textContent=q?"Saved to QA log \xB7 "+Zt(q.metrics["Distance (mm)"])+" mm":"Esc to leave console"}function Gp(T,X,ue){if(w=ue,L("studies").disabled=!!w||!!B,se.on&&mt())return Ht();Se.sync(),document.body.classList.toggle("beamOn",se.on),L("beamStatus").textContent=se.on?"Simulated beam on":"Beam off",y.disabled=se.on;let He=Number.isFinite(T)&&!w;for(let zi of document.querySelectorAll("[data-act=saveODI]"))zi.disabled=!He;for(let zi of document.querySelectorAll(".noteCount"))zi.textContent=c.length;if(!E)return;let pe=n(),Ne=ot();q&&(!p.includes(q)||pe.objects.bb&&pe.objects.bb!==U)&&(q=U=null),(Ne!=="shelf"||!q)&&(V=!1);let Ge=bh(c,cn(pe)),kn=pe.g%360===0&&X===ct.slabs[0],li=y.value==="bb",ci=oe()&&Je(pe);ae.sync(pe,se.on);let Un=ci?se.on?["Beam on","Simulated exposure in progress. Stop to interrupt.","console"]:["Delivery",B==="console"?mt()||"Start the simulated beam to log a reading.":"Leave the vault and use the delivery console in Control.","console"]:["Setup","Use the pendant to set up the water phantom and chamber.","pendant"],Hs=me()&&Ce&&(B==="console"||!en(pe)),we=me()&&(re.active?re.next(pe):!Hs&&Ja(pe)),nt=li&&H.job;L("workBoard").textContent=re.active&&me()?"Notebook \xB7 Water QA":H.job?"Notebook \xB7 Morning QA":"Work board";let Ir=Object.keys(pe.carried).length;L("cartButton").hidden=!!B||!!w||!Ir&&!j.parked,L("cartButton").textContent=j.parked?"Parked \xB7 "+Ir:"Cart \xB7 "+Ir,L("shiftLog").hidden=L("workBoard").hidden=!!B||!!w;let[$n,Lr,Dr]=ae.guide(pe)||Q()&&ci&&["Factors","At Control, sample 10, 5, 15 and 20 cm fields at X = 0. Save the ratios.","console"]||k()&&C.next(pe,p)||nt&&nt.next(pe)||we||(oe()?Un:li?Nd(Ne,q,V,pe.laser):[kn?["1 of 2","2 of 2","Recorded"][Ge]:"Explore",kn?Vx(Ge,T):"Explore this setup or select solid water with the gantry overhead in Laboratory.","pendant"]);J=Dr,L("taskStage").textContent=w?"Inspection":$n,L("taskHint").textContent=w||Lr,L("bbStatus").textContent=me()?Object.keys(pe.carried).length+" on cart":wh[Ne],L("waterLog").hidden=!oe()||!!w;let Wo=g.count(Ce);if(L("waterLog").disabled=!Wo||se.on,L("waterLog").textContent="Review "+Wo,L("waterPreset").hidden=y.value!=="water"&&!Q(),L("tripLog").hidden=!(li||K())||!!w||se.on,L("tripLog").textContent="QA log "+p.length,L("vaultTask").querySelector("[data-act=odiBook]").hidden=li||Y(),L("approach").hidden=!!w,le()&&(Mi(pe),L("kitUndo").disabled=!tt.past.length,L("kitRedo").disabled=!tt.future.length),B==="rack"&&!me())return Vt.sync(pe,B,w||(K()?Lr:"Select a case or use the list. Take the BB for the laser check or other equipment for manual setup."));if(le())return Vt.sync(pe,B,w||(Dr==="pendant"&&B==="rack"?"Kit ready. Leave the rack and go to the couch.":Dr==="console"?"Ready. Leave the vault and use the control console.":Lr));if(B==="console")return Hp(pe);if(B!=="pendant")return;ai(pe),L("recenterBB").hidden=!(nt&&nt.before&&pe.objects.bb?.morningCheck),L("prepareBall").hidden=!k()||Ne==="shelf",L("bbTransfer").hidden=!!Z()||Ne==="shelf"||oe()||k()&&Ne==="carried",L("bbTransfer").textContent=Ne==="carried"?"Place BB on couch":"Collect BB from couch",L("pendantODI").textContent=He?Zt(T)+" cm":"\u2014",L("hitSurface").textContent=(X||"No surface on axis")+" \xB7 SAD "+Zt(at)+" cm",document.activeElement!==D&&(D.value=Zt(pe.z));for(let zi of N)zi.disabled=+zi.dataset.jog<0?pe.z<=W:pe.z>=z;for(let zi of G)zi.setAttribute("aria-checked",pe[zi.dataset.guide]);let Xo=c.at(-1);L("recordStatus").textContent=Xo?"Last saved \xB7 "+Zt(Xo.distance)+" cm":"Esc to put down"}function Wp(T){if(!E)return;let X=t.pose,ue=ze(),He=n(),pe=(we,nt)=>{we.textContent!==nt&&(we.textContent=nt)};if(pe(L("vaultTask").querySelector(".zone"),rl[ue]),pe(S,t.inDoorway?"Clear doorway":_.checked?"Door open":"Door closed"),le())return Vt.draw(T);if(B)return;F="";let Ne=v.clientWidth,Ge=v.clientHeight,kn=ue==="atrium"&&yu(X);if(Xe.hidden=!!w||!Pe[ue]&&!kn,Xe.hidden||(pe(Xe,kn?(j.closed.has(kn.id)?"Open ":"Close ")+kn.name+" door":"Room controls"),kn&&j.closed.has(kn.id)&&(F="suiteDoor")),qe.hidden=!0,Pe[ue]&&!w){let we=rt(Pe[ue],13,143);if(Math.hypot(we.x-X.x,we.z-X.z)<165){let nt=new M(we.x,0,we.z).project(T);Math.abs(nt.x)<1&&Math.abs(nt.y)<1&&Math.abs(nt.z)<1&&(F="switch",qe.hidden=!1,qe.style.left=Oe((1+nt.x)*Ne/2,85,Ne-85)+"px",qe.style.top=Oe((1-nt.y)*Ge/2,62,Ge-45)+"px",pe(qe.lastElementChild,j.dim.has(ue)?"Brighten lights":"Dim lights"))}}let li=1/0;for(let we of R){let nt=Fs(we);if(P[ue]!==we||w&&we!=="door"||we==="door"&&t.inDoorway){nt.hidden=!0;continue}let Ir=we==="pendant"?vh(X,He):null,$n=Ir?.point??st[we].clone(),Lr=Math.hypot($n.x-X.x,$n.z-X.z),Dr=Ir?Ir.near:Lr<=(Pe[we]?245:we==="console"||we==="rounds"?185:135);if(we==="rounds"&&Lr>370){nt.hidden=!0;continue}if($n.project(T),nt.hidden=Math.abs($n.x)>=1||Math.abs($n.y)>=1||Math.abs($n.z)>=1,nt.hidden)continue;Dr&&(F=we,li=Math.hypot($n.x,$n.y)),nt.style.left=Oe((1+$n.x)*Ne/2,98,Ne-98)+"px",nt.style.top=Oe((1-$n.y)*Ge/2,60,Ge-12)+"px",nt.classList.toggle("near",Dr);let Wo=Pe[we]?.action??{pendant:me()?"Set up equipment":"Use pendant",door:_.checked?"Close door":"Open door",shelf:"Open rack",console:"Use console",rounds:"Today\u2019s rounds"}[we],Xo=Pe[we]?.name??{pendant:"Couch pendant",door:"Vault door",shelf:"Equipment rack",console:"Console",rounds:"Rounds board"}[we];pe(nt.lastElementChild,Dr?Wo:Xo+" \xB7 "+Zt(Lr/100)+" m")}let ci=!w&&du(ue,j);if(be.hidden=!0,ci&&Math.hypot(ci.point.x-X.x,ci.point.z-X.z)<335){let we=ci.point.project(T);if(Math.abs(we.x)<1&&Math.abs(we.y)<1&&Math.abs(we.z)<1){let nt=Math.hypot(we.x,we.y)<li;nt&&(F="staff",li=Math.hypot(we.x,we.y)),be.hidden=!1,be.classList.toggle("near",nt),be.style.left=Oe((1+we.x)*Ne/2,68,Ne-68)+"px",be.style.top=Oe((1-we.y)*Ge/2+36,58,Ge-40)+"px",pe(be.lastElementChild,"Talk to "+ci.name)}}Ve.hidden=!0;let Un=j.visit;if(Un&&!w&&Qi(Un.x,Un.z)===ue&&Math.hypot(Un.x-X.x,Un.z-X.z)<335){let we=new M(Un.x,-15,Un.z).project(T);if(Math.abs(we.x)<1&&Math.abs(we.y)<1&&Math.abs(we.z)<1){let nt=Math.hypot(we.x,we.y)<li;nt&&(F="visitor",be.classList.remove("near")),Ve.hidden=!1,Ve.classList.toggle("near",nt),Ve.style.left=Oe((1+we.x)*Ne/2,68,Ne-68)+"px",Ve.style.top=Oe((1-we.y)*Ge/2+36,58,Ge-40)+"px",pe(Ve.lastElementChild,"Talk to "+Kr[Un.home][0])}}if(qe.classList.toggle("near",F==="switch"),L("departmentHud").classList.toggle("talkingRange",F==="staff"||F==="visitor"),J==="compare")return pe(L("approach"),"Compare runs");let Hs=Is(J,X.x,_.checked);pe(L("approach"),Hs==="door"&&F==="door"?"Open door":"Go to "+(me()&&Hs==="pendant"?"couch":Mh[Hs]))}function Xp(){sr(!1),Se.reset(),C.reset(),ae.reset(),ce(!1),j.reset(),i.reset(),i.onHandoff=null,je=!1,Ue.reset(),H.reset(),re=new Co,Object.assign(ye,Po()),Object.assign(he,Mu()),U=q=null,V=!1,Ce="",y.value="odi",se.message=""}function qp(T){if(!E||document.hidden)return!1;let X=j.advanceDoors(T),ue=L("dialog").open&&L("dialog").querySelector(".staffChat")?.dataset.speaker;if(j.greeting=lh(j.greeting,ue,T,ue&&matchMedia("(prefers-reduced-motion: reduce)").matches),B||L("dialog").open)return j.lastTick=null,X||j.greeting?.progress<1;let He=ze();Pe[He]||He==="atrium"||He==="control"?j.advanceRoutine(T,He):j.lastTick=null;let pe=j.trip,Ne=j.advance(He,t.pose,T);if(pe?.room===He){let ci=Math.floor(Math.abs(pe.from-j.position(He))*2.1);if(ci>(pe.step??0)){let Un=du(He,j);Un&&e.effect("step",{...Un.point,y:-120},.38,1.04),pe.step=ci}}let Ge=j.visit,kn=Ge?.travel,li=(Pe[He]||He==="atrium")&&j.advanceVisit(t.pose,T);return Ge&&Math.floor(Ge.travel/57)>Math.floor(kn/57)&&Math.hypot(Ge.x-t.pose.x,Ge.z-t.pose.z)<750&&e.effect("step",{x:Ge.x,y:-120,z:Ge.z},.45,1.09),X||Ne||li}return{interact(){E&&!B&&Nl(F)},back(){B&&qt("")},draw:Wp,sync:Gp,reset:Xp,advanceStaff:qp,interrupt:Ht,cameraStatus:Se.cameraStatus,get cameras(){return Se.cameras},get monitor(){return{...Se.monitor,simulation:ye,routes:j,shiftMinutes:i.minutes,lastCharge:g.logs.exposures.at(-1)?.charge}},get beamOn(){return se.on},get active(){return E}}}function Th(i,e,t,n){return`<section><details id="detectorPanel" ${i.objects.water.detector?"open":""}>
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
  </details></section>`}function Eh(i,e,t){let n=document.getElementById("detectorPanel"),r=m=>document.getElementById(m),s=i.objects.water.detector,{error:o,projection:a,depth:c,raw:l,reference:u,corrected:d}=Ts(i),h=(m,g,x)=>{let v=n.querySelector('[data-act="'+m+'"]');v.disabled=g,x&&(v.textContent=x)};h("attachRef",e,s?"Remove":"Mount detector"),h("plugRef",e||!s,s?.connected?"Disconnect":"Connect cable"),h("homeRef",e),h("savePair",e||!!o),h("reviewPairs",!t,"Pairs ("+t+")"),r("refControls").hidden=!s,r("refState").textContent=s?s.connected?a?.open?"In field":"Outside field":"Unplugged":"Optional";let f=o||"Move the chamber in depth. The violet detector stays fixed above the water.";if(r("refHint").textContent!==f&&(r("refHint").textContent=f),!s)return;r("refProjection").textContent=a?a.u.toFixed(2)+" / "+a.v.toFixed(2)+" cm":"\u2014";let p=m=>m==null?"\u2014":m.toFixed(2)+" a.u.";r("refDepth").textContent=c==null?"Moving chamber":"Moving at "+c.toFixed(1)+" cm",r("refMoving").textContent=p(l),r("refFixed").textContent=p(u),r("refCorrected").textContent=p(d)}function Ch(i,e,t){return`<p>Each pair is a snapshot in arbitrary units. Corrected signal = moving signal \xD7 100 \xF7 fixed reference. The CSV includes detector positions in the tank and beam\u2019s-eye view.</p>
    ${t(e("exportPairs","Download CSV"),e("clearPairs","Clear pairs"))}
    <table id="samples" class="paired">
      <thead><tr><th>Depth (cm)</th><th>Change</th><th>Moving</th><th>Fixed</th><th>Corrected</th></tr></thead>
      <tbody>${i.map(n=>`<tr><td>${n.depth.toFixed(1)}</td><td>${n.drift.toFixed(1)}%</td>
        <td>${n.raw.toFixed(2)}</td><td>${n.reference.toFixed(2)}</td><td>${n.corrected.toFixed(2)}</td></tr>`).join("")}</tbody>
    </table>`}var Do=class{travel=0;roll=0;side=1;advance(e,t=!1){if(!(e>0))return{};this.travel+=e,this.roll=t?this.roll+e:0;let n=this.travel>=91,r=this.roll>=42;return n&&(this.travel%=91,this.side*=-1),r&&(this.roll%=42),{foot:n?this.side:0,wheel:r}}},Gx={step:[[0,.044,113,.49,.31],[.068,.031,189,.22,.25]],wheel:[[0,.077,82,.16,.31],[.034,.018,491,.08,.25],[.086,.033,161,.12,.24]],brake:[[0,.02,435,.46,.55],[.058,.033,178,.45,.32]],slide:[[0,.035,205,.26,.21],[.025,.21,107,.21,.52],[.14,.12,159,.06,.25]],latch:[[0,.043,114,.55,.33],[.026,.025,333,.22,.34]],vault:[[0,.16,69,.38,.26],[.19,.08,103,.37,.22],[.34,.07,71,.51,.36]],drawer:[[0,.095,117,.18,.51],[.17,.05,172,.41,.3]],cabinet:[[0,.04,216,.22,.24],[.095,.07,102,.43,.28]],light:[[0,.012,874,.37,.5],[.018,.013,453,.27,.43]]};function Wx(i,e=22050){let t=Gx[i],n=new Float32Array(Math.ceil(e*Math.max(...t.map(([s,o])=>s+4*o)))),r=31;for(let[s,o,a,c,l]of t){let u=0,d=Math.round(s*e),h=Math.min(n.length-d,Math.ceil(4*o*e));for(let f=0;f<h;f++){let p=f/e;r=Math.imul(1664525,r)+1013904223|0,u+=(r/2147483648-u)*(a>200?.7:.27);let m=Math.min(1,p*650)*Math.exp(-p/o)*Math.min(1,(4*o-p)*250);n[d+f]+=m*(c*Math.sin(2*Math.PI*a*p)+l*u)}}return n}function Rh(i,e,t,n){let r=new Map,s=new Set;function o(a,c,l,u){if(!l||s.size>=12)return;if(!r.has(a)){let p=Wx(a),m=i.createBuffer(1,p.length,22050);m.getChannelData(0).set(p),r.set(a,m)}let d=i.createBufferSource(),h=i.createGain();d.buffer=r.get(a),d.playbackRate.value=u,h.gain.value=l,d.connect(h);let f=t&&c?i.createPanner():null;f?(n(f,c),f.panningModel="equalpower",f.refDistance=2,f.rolloffFactor=.65,h.connect(f),f.connect(e)):h.connect(e),s.add(d),d.onended=()=>{s.delete(d),d.disconnect(),h.disconnect(),f?.disconnect()},d.start()}return{play:o,stop(){for(let a of s)a.stop()}}}function Xx(i,e,t){return[i.g,i.c,i.rot,i.x,i.y,i.z,e*60,t*60]}function qx(i,e,t){if(!i)return null;let n=e.map((o,a)=>Math.abs(o-i[a])),r=Math.max(...n);if(r<1e-6)return null;let s=n.indexOf(r);return{name:s<2?"Head drive":s<6?"Couch drive":"Imager drive",speed:Math.min(1,r/Math.max(1,t)*7)}}function Ph(i,e){if((i.z+140)*(e.z+140)>=0)return!1;let t=(-140-i.z)/(e.z-i.z);return Math.abs(i.x+(e.x-i.x)*t)<85&&i.y+(e.y-i.y)*t<90}function Cu(i,e){let{x:t,y:n,z:r}=e;if(!i.positionX)return i.setPosition(t/100,n/100,r/100);i.positionX.value=t/100,i.positionY.value=n/100,i.positionZ.value=r/100}function $x(i,e,t){if(!i.forwardX||!i.upX)return i.setOrientation(e.x,e.y,e.z,t.x,t.y,t.z);for(let n of["X","Y","Z"]){let r=n.toLowerCase();i["forward"+n].value=e[r],i["up"+n].value=t[r]}}var Ih={vault:{delay:.045,mix:.16,air:420},maze:{delay:.028,mix:.21,air:290},atrium:{delay:.048,mix:.15,air:430},hall:{delay:.035,mix:.12,air:360},storage:{delay:.017,mix:.07,air:240},simulation:{delay:.034,mix:.12,air:460},planning:{delay:.017,mix:.06,air:340},dosimetry:{delay:.024,mix:.08,air:380},office:{delay:.018,mix:.05,air:320},control:{delay:.021,mix:.06,air:540}};function Lh(i,e,t){return!t&&e.x!==St&&i.x<St!=e.x<St}function Dh(){let i=C=>document.getElementById(C),e=i("sound"),t=i("soundStatus"),n,r=new Do,s=0,o,a,c,l,u,d,h=!1,f=!1,p="vault",m=i("airLevel"),g,x,v,b,y;function _(){let C=Ih[p],k=o.currentTime;g.delayTime.setTargetAtTime(C.delay,k,.025),x.gain.setTargetAtTime(C.mix,k,.04),b?.frequency.setTargetAtTime(C.air,k,.1)}function S(){clearTimeout(d),+m.value||(d=setTimeout(()=>o.suspend().catch(()=>{}),1500))}function R(){if(!e.checked||!o||document.hidden)return;let C=+m.value/100;if(C&&!v){let k=o.createBuffer(1,32e3,16e3),ae=k.getChannelData(0);for(let Z=0;Z<ae.length;Z++)ae[Z]=Math.random()*2-1;v=o.createBufferSource(),v.buffer=k,v.loop=!0,b=o.createBiquadFilter(),b.frequency.value=Ih[p].air,y=o.createGain(),y.gain.value=0,v.connect(b),b.connect(y),y.connect(a),v.start()}y?.gain.setTargetAtTime(C*.14,o.currentTime,.06),C&&o.resume().catch(F),S()}m.oninput=R;let P=new Map,D=new M,N=new M,G=new M,W=i("audioCue");function z(C){t.textContent=h?C:C+" \xB7 basic audio",W.textContent=C,W.hidden=!1,clearTimeout(u),u=setTimeout(()=>{W.hidden=!0},800)}function E(C,k,ae,Z){let Q=o.createOscillator(),K=o.createBiquadFilter(),Y=o.createGain(),oe;h&&C!=="Speaker test"&&(oe=o.createPanner(),oe.panningModel="equalpower",oe.refDistance=3,oe.rolloffFactor=.4,oe.connect(a)),Y.gain.value=0,K.frequency.value=850,Q.type=k,Q.frequency.value=ae,Q.connect(K),K.connect(Y),Y.connect(oe??a),Q.start(),P.set(C,{osc:Q,filter:K,gain:Y,pan:oe,frequency:ae,group:Z})}function w(){if(clearTimeout(d),clearTimeout(u),c=null,n?.stop(),o){for(let{gain:C}of P.values())C.gain.cancelScheduledValues(0),C.gain.value=0;y&&(y.gain.cancelScheduledValues(0),y.gain.value=0),o.suspend().catch(()=>{})}W.hidden=!0,t.textContent=e.checked?"Suspended":"Muted"}function F(C){e.checked=!1,w(),console.warn("MPVL sound initialization failed",C),o?.close().catch(()=>{}),o=v=b=y=null,P.clear(),t.textContent=C.name==="NotAllowedError"?"Playback blocked. Allow audio in your browser and try again.":"Audio unavailable \xB7 "+C.message}function B(C,k,ae=0){if(!e.checked||!o||document.hidden)return;clearTimeout(d);let Z=o;Z.state!=="running"?(t.textContent="Starting audio\u2026",Z.resume().then(()=>{o===Z&&Z.state==="running"&&J(C,k,ae)}).catch(F)):J(C,k,ae)}function J(C,k,ae){if(!e.checked||document.hidden)return;let{osc:Z,filter:Q,gain:K,pan:Y,frequency:oe,group:le}=P.get(C),re=C==="Speaker test",H=re||C==="Check",ye=+i(le).value/100,he=o.currentTime,Ue=!re&&(Ph(D,k)||f&&Lh(D,k,i("door").checked)),ie=Ue?180:le==="instrumentLevel"?2500:650;if(Q.frequency.setTargetAtTime(ie,he,.02),Y&&Cu(Y,k),Z.frequency.setTargetAtTime(oe*(1+.6*ae),he,.03),K.gain.cancelScheduledValues(he),K.gain.setTargetAtTime(ye*(Ue?.12:H?.6:.34),he,.009),K.gain.setTargetAtTime(0,he+(H?.75:.1),.035),(C==="Intercom"||C==="Emergency stop")&&(Z.frequency.setTargetAtTime(C==="Intercom"?740:290,he+.18,.01),K.gain.setTargetAtTime(ye*.27,he+.22,.009),K.gain.setTargetAtTime(0,he+.38,.035)),S(),!ye)return z("Raise the "+(le==="instrumentLevel"?"Instruments":"Equipment")+" slider");if(re)return z("Speaker test \xB7 direct output");z(C+" \xB7 "+(D.distanceTo(k)/100).toFixed(1)+" m"+(Ue?" \xB7 muffled":""))}function q(){if(!e.checked)return w();try{if(!o){let C=window.AudioContext||window.webkitAudioContext;if(!C)throw new Error("Web Audio is disabled or unsupported.");o=new C;let k=o.listener;h=!!(o.createPanner&&k&&(k.positionX||k.setPosition)&&(k.forwardX&&k.upX||k.setOrientation)),a=o.createGain(),a.gain.value=.45,a.connect(o.destination),g=o.createDelay(.1),x=o.createGain(),x.gain.value=0,a.connect(g),g.connect(x),x.connect(o.destination),E("Head drive","triangle",87,"motorLevel"),E("Couch drive","triangle",66,"motorLevel"),E("Imager drive","triangle",112,"motorLevel"),n=Rh(o,a,h,Cu),E("Connector","triangle",345,"instrumentLevel"),E("Pump","triangle",96,"motorLevel"),E("Placement","sine",175,"motorLevel"),E("Simulated beam on","triangle",535,"instrumentLevel"),E("Intercom","sine",610,"instrumentLevel"),E("Emergency stop","triangle",380,"instrumentLevel"),E("Reading","sine",720,"instrumentLevel"),E("Speaker test","sine",490,"instrumentLevel"),E("Check","sine",490,"instrumentLevel")}_(),R(),ne(),t.textContent="Ready",o.resume().catch(F)}catch(C){F(C)}}function U(C){if(!(!C.isTrusted||document.hidden)){e.checked&&!o&&q();for(let k of V)document.removeEventListener(k,U,!0)}}let V=["pointerdown","keydown","click"];for(let C of V)document.addEventListener(C,U,!0);e.onchange=q,i("speakerTest").onclick=()=>{e.checked?B("Speaker test",new M):t.textContent="Enable sound to test"},i("testSound").onclick=()=>{e.checked?B("Check",new M):t.textContent="Enable sound to test"},document.addEventListener("visibilitychange",()=>{document.hidden?w():e.checked&&(t.textContent="Ready",R())});function ne(){h&&(Cu(o.listener,D),$x(o.listener,N,G))}function ze(C,k,ae,Z,Q,K){D.copy(C.position),C.getWorldDirection(N),G.set(0,1,0).applyQuaternion(C.quaternion),f=K;let Y=f?Qi(D.x,D.z):"vault";if(Y!==p&&(p=Y,o&&_()),!e.checked||!o||document.hidden)return;ne();let oe=Xx(k,ae,Z),le=qx(c,oe,Q-l);if(c=oe,l=Q,!le)return;let re=le.name==="Head drive"?Xr(k):le.name==="Couch drive"?new M(0,-10,100).applyMatrix4(mi(k)):new M(0,0,-65);B(le.name,re,le.speed)}function ot(C,k,ae=1,Z=1){if(!e.checked||!o||document.hidden)return;let Q=ae*+i("movementLevel").value/100;if(!Q)return;let K=k&&(Ph(D,k)||f&&Lh(D,k,i("door").checked));o.state!=="running"&&o.resume().catch(F),n.play(C,k,Q*(K?.23:1),Z),S()}function me(C,k,ae){let{foot:Z,wheel:Q}=r.advance(C,ae);if(Z){let K=["office","planning"].includes(p);s=(s+1)%5,ot("step",null,(k.crouch?.4:.84)*(K?.7:1),1+Z*.045-s*.014-(K?.09:0))}Q&&ot("wheel",null,.8,.94+s*.03)}return{frame:ze,effect:ot,walking:me,forget(){c=null,r=new Do},odi:C=>B("Reading",Lo(C)),reading:C=>B("Reading",vt(C,"chamber")),door:()=>ot("vault",st.door),equipment(C,k){if(k==="take"||k==="return")return B("Placement",st.shelf);let ae=C.objects.water?vt(C,"water"):new M;if(["connect","disconnect","plug","unplug"].includes(k))return B("Connector",ae,k==="connect"||k==="plug"?1:0);if(k==="fill"||k==="drain")return B("Pump",ae,k==="fill"?1:0);B(k==="read"?"Reading":"Placement",ae)},transfer:C=>B("Placement",["take","return"].includes(C)?st.shelf:new M),intercom:()=>B("Intercom",st.console),emergency:C=>B("Emergency stop",C==="console"?st.console:new M(-68,-28,130)),beamStart:()=>B("Simulated beam on",st.console),consoleReading:()=>B("Reading",st.console),placement:C=>B("Placement",vt(C,C.active))}}function jx(i,e,t,n){let r=new lo;r.setFromCamera(e,i);let{ray:s}=r;if(Math.abs(s.direction.y)<.035)return null;let o=new hi(new M(0,1,0),-vt(t,n).y),a=s.intersectPlane(o,new M);if(!a)return null;let c=a.applyMatrix4(mi(t).invert());return{x:c.x,y:-c.z}}function Ru(i,e,t,n=.1){i.x=Oe(Math.round(e/n)*n,-25,25),i.y=Oe(Math.round(t/n)*n,-100,50),i.x=Number(i.x.toFixed(1)),i.y=Number(i.y.toFixed(1))}function Fh(i,e){let t=document.getElementById("grip"),n=document.getElementById("scene"),r,s,o=null,a=[],c=[];function l(){o=s=null,a.length=c.length=0,t.hidden=!0}function u(){for(let[v,b]of[["undo",a],["redo",c]]){let y=document.querySelector('[data-place="'+v+'"]');y&&(y.disabled=!b.length)}}function d(v){["x","y","r"].every(b=>o[b]===v[b])||(a.push(v),a.length>50&&a.shift(),c.length=0)}let h=()=>({x:o.x,y:o.y,r:o.r});function f(v){let b=i();if(v==="toggle")o?l():o=b.objects[b.active];else if(o){let y=h();if(v==="undo"||v==="redo"){let[_,S]=v==="undo"?[a,c]:[c,a];_.length&&(S.push(y),Object.assign(o,_.pop()))}else v==="snap"&&Ru(o,0,0),v==="turn"&&(o.r=(o.r+270)%360-180),d(y)}e()}function p(v){if(r=v,!o)return;let b=i(),y=vt(b,b.active).project(v);t.hidden=Math.abs(y.z)>1||Math.abs(y.x)>.98||Math.abs(y.y)>.98,t.style.left=(y.x+1)*50+"%",t.style.top=(1-y.y)*50+"%",t.textContent=ct[b.active][0]+" \xB7 "+o.x.toFixed(1)+" / "+o.y.toFixed(1)}function m(v){let b=n.getBoundingClientRect();return jx(r,{x:2*(v.clientX-b.left)/b.width-1,y:1-2*(v.clientY-b.top)/b.height},i(),i().active)}t.onpointerdown=v=>{if(!o||s)return;let b=m(v);if(!b){t.textContent="Tilt view or use arrows";return}t.setPointerCapture(v.pointerId),s={start:b,before:h(),id:v.pointerId}},t.onpointermove=v=>{if(!s||s.id!==v.pointerId)return;let b=m(v);b&&(Ru(o,s.before.x+b.x-s.start.x,s.before.y+b.y-s.start.y,v.shiftKey?1:.1),e(!0))},t.onlostpointercapture=()=>{s&&(d(s.before),s=null,e())},t.onkeydown=v=>{if(!o||!v.key.startsWith("Arrow"))return;v.preventDefault(),v.stopPropagation();let b=h(),y=v.shiftKey?1:.1;Ru(o,o.x+y*((v.key==="ArrowRight")-(v.key==="ArrowLeft")),o.y+y*((v.key==="ArrowUp")-(v.key==="ArrowDown"))),d(b),e()};function g(){return`<div id="positionTool">
      <button class="action" data-place="toggle">Position in vault</button>
      <div id="moves" hidden>
        <p>Drag the mint handle on the horizontal plane or focus it and use arrow keys. Shift steps by 1 cm. Readout is local X / Y in cm.</p>
        <div class="row"><button data-place="snap">Center</button><button data-place="turn">Turn 90\xB0</button></div>
        <div class="row"><button data-place="undo">Undo</button><button data-place="redo">Redo</button></div>
      </div>
    </div>`}function x(v){let b=document.querySelector('[data-place="toggle"]');b&&(v&&l(),b.disabled=v,b.textContent=o?"Finish positioning":"Position in vault",document.getElementById("moves").hidden=!o,u())}return{panel:g,draw:p,reset:l,sync:x,act:f}}function kh(i=0,e=0,t=.18){let n=Math.hypot(i,e);if(!Number.isFinite(n)||n<=t)return[0,0];let r=(Math.min(1,n)-t)/((1-t)*n);return[i*r,e*r]}function Yx(i,e="auto",t=.18){let n=e==="separate"||e==="auto"&&i.mapping!=="standard"&&i.axes.length>=6,r=i.axes,s=i.buttons.map(a=>a.pressed||a.value>.6);!i.mapping&&r.length>=8&&(s[12]=r[7]<-.6,s[13]=r[7]>.6,s[14]=r[6]<-.6,s[15]=r[6]>.6);let o=n?3:2;return{move:kh(r[0],r[1],t),look:kh(r[o],r[o+1],t),buttons:s}}var Zx=["\xD7","\u25CB","\u25A1","\u25B3","L1","R1","L2","R2","Share","Options","L3","R3","\u2191","\u2193","\u2190","\u2192","PS","Touchpad"],ht=i=>document.getElementById(i),Fo=i=>i&&i.getClientRects().length&&!i.disabled&&!i.closest("[hidden]");function Jx(i,e){if(i.matches("select")){let t=[...i.options].filter(r=>!r.disabled),n=t[t.indexOf(i.selectedOptions[0])+e];if(!n)return;i.value=n.value}else if(i.matches("input[type=range],input[type=number]")&&i.step!=="any")e>0?i.stepUp():i.stepDown();else return;for(let t of["input","change"])i.dispatchEvent(new Event(t,{bubbles:!0}))}function Uh(i,e){let t=ht("padEnabled"),n=ht("padStatus"),r=0,s,o,a,c;function l(p){n.textContent!==p&&(n.textContent=p)}function u(p){c?.classList.remove("padFocus"),c=p,p&&(p.focus({preventScroll:!0}),p.scrollIntoView({block:"nearest"}),p.classList.add("padFocus"))}function d(){cancelAnimationFrame(r),r=0,o=s=a=void 0,u(null)}function h(){if(d(),!t.checked)return l("Off");if(!navigator.getGamepads)return l("Gamepad API unavailable here.");if(document.hidden||!document.hasFocus())return l("Paused \xB7 Focus the lab");r=requestAnimationFrame(f)}function f(p){let m;try{m=Array.from(navigator.getGamepads()).find(N=>N?.connected&&N.axes.length>=4&&N.buttons.length>=4)}catch{return d(),l("Controller access blocked by the browser.")}if(!m)return d(),l("Waiting \xB7 Press a controller button");r=requestAnimationFrame(f);let{move:g,look:x,buttons:v}=Yx(m,ht("padAxes").value,+ht("padZone").value),b=ht("dialog").open,y=!ht("studio").hidden,_=ht("padTest");if(y&&ht("padSettings").open&&!b){let N=W=>W.map(z=>z.toFixed(1)).join(" / "),G=v.flatMap((W,z)=>W?[Zx[z]??String(z)]:[]);l("Connected \xB7 "+(m.mapping||"raw")+" \xB7 L "+N(g)+" \xB7 R "+N(x)+(_.checked?" \xB7 "+(G.join(" ")||"No buttons"):""))}else _.checked=!1;let S=Math.min(.1,(p-(s??p))/1e3);s=p;let R=o;if(o=v,!R||a!==m.index){a=m.index;return}let P=N=>v[N]&&!R[N];if(_.checked){P(1)&&(_.checked=!1);return}let D=b?ht("dialog"):y?ht("studio"):i.held?["pendant","kitPanel","consolePanel"].map(ht).find(Fo):null;if(c&&(!Fo(c)||!(D??ht("vaultTask")).contains(c))&&u(null),P(1)){u(null),b?ht("dialog").close():y?ht("tools").click():i.held&&e.back();return}if(!b&&P(9)){u(null),ht("tools").click();return}if(!D&&!e.active&&!i.pose&&P(0))return ht("departmentMode").click();if(P(12)||P(13)){let N=D??(e.active?ht("vaultTask"):null);if(!N)return;let G=[...N.querySelectorAll("button,summary,select,input,textarea")].filter(Fo);if(!G.length)return;let W=G.indexOf(c);u(G[(W<0?P(13)?0:G.length-1:W+(P(13)?1:-1)+G.length)%G.length]);return}if(P(14)||P(15)){c&&Jx(c,P(15)?1:-1);return}if(c&&P(0)){c.matches("button,summary,input[type=checkbox]")&&c.click();return}if(D){x[1]&&((D.id==="consolePanel"?ht("desk"):D).scrollTop+=x[1]*S*420);return}if(e.active){if(P(0))return e.interact();if(P(3))return ht("map").click();if(P(4)&&Fo(ht("shiftLog")))return ht("shiftLog").click();if(P(5)&&Fo(ht("approach")))return ht("approach").click()}i.pose&&(P(2)&&ht("stance").click(),(g.some(Boolean)||x.some(Boolean))&&(u(null),i.drive(g,x,S,+ht("padSpeed").value)))}t.onchange=h;for(let p of["focus","gamepadconnected","gamepaddisconnected"])window.addEventListener(p,h);window.addEventListener("blur",d),document.addEventListener("visibilitychange",h),document.addEventListener("pointerdown",()=>u(null)),document.addEventListener("keydown",()=>u(null))}function Bh(i){let e=i.toLowerCase();if(!/^[a-z0-9]{6}$/.test(e)||new Set(e).size!==6)return null;let[t,n,r,s,o,a]=e;return{move:[t,n,r,s],crouch:o,interact:a,label:(r+t+s+n).toUpperCase()}}function Nh(i){let e=o=>document.getElementById(o),t=e("layout"),n=[...e("customKeys").querySelectorAll("input")],r=Bh("adwsce");function s(){i();let o=t.value==="custom";e("customKeys").hidden=!o;let a=Bh(o?n.map(l=>l.value).join(""):t.value+"ce");if(e("keyStatus").textContent=a?"Changes apply for this session.":"Use six different letters or digits. Your last valid keys are still active.",!a)return;r=a,e("walkKeys").textContent=r.label;let c=r.interact.toUpperCase();for(let l of document.querySelectorAll(".stationTarget kbd, #actionKey"))l.textContent=c;e("stance").title="Toggle crouch ("+r.crouch.toUpperCase()+")",document.body.classList.contains("department")&&e("scene").setAttribute("aria-label","Department. Walk or select a station on the map. Press "+c+" to interact.")}t.onchange=s;for(let o of n)o.onfocus=()=>o.select(),o.oninput=s;return s(),()=>r}function Oh(i,e,t,n,r,s,o){return{x:i,y:e,z:t,fov:o,department:!0,yaw:Math.atan2(n-i,t-s),pitch:Math.atan2(r-e,Math.hypot(n-i,s-t))}}var vl=[Oh(-334,147,372,50,-22,52,54),Oh(294,106,180,0,-12,25,40)],ko=[191,124],yl=class{key="";lastMotion=-1/0;frames=0;constructor(e){this.draw=e}update(e,t,n,r,s,o,a,c){if(!e){this.key="";return}let l=n!==+t.mv||r!==+t.kv,u=JSON.stringify([t,o,a,s.beamOn,s.staffInside,s.vaultStop,!!e[1]]),d=this.key!==u;if(!(!d&&this.m===n&&this.k===r)&&!(!d&&l&&c-this.lastMotion<125)){for(let h=0;h<vl.length;h++)e[h]&&(this.draw(e[h],vl[h],t,n,r,s,o,a),this.frames++);this.lastMotion=c,this.key=u,this.m=n,this.k=r}}};var zh=270;function Uo(i,e,t,n,r=!1,s){let o=s?.parked;if(o&&Math.hypot(i-o.x,e-o.z)<62)return"Parked cart";if(i>366&&n!==void 0)return Bd(i,e,n,s);if(r&&Math.hypot(i-ko[0],e-ko[1])<45)return"Vault staff";if(i>366||i<-426||e<-345||e>540)return"Wall";if(i<-170&&e<-295||i>170&&e>490)return"Storage";if(Math.abs(i)<138&&e>-240&&e<-50)return"Gantry";if(Math.abs(i)<(t.kv||t.mv?185:145)&&e>=-50&&e<72)return"Treatment head and arms";let a=Math.cos(t.rot*fe),c=Math.sin(t.rot*fe),l=i*a-e*c,u=i*c+e*a;if(Math.hypot(l-es[0],u-es[2])<24)return"Couch pendant";if(Math.abs(l)<60&&Math.abs(u-115)<60)return"Couch base";if(Math.abs(l-t.x)<48&&Math.abs(u+t.y-52)<136)return"Couch";for(let d in t.objects){let h=t.objects[d],[,f,,p]=ct[d],m=l-t.x-h.x,g=u+t.y+h.y,x=h.r*fe,v=Math.cos(x),b=Math.sin(x),y=m*v-g*b-(d==="chamber"?6.5:0),_=m*b+g*v;if(Math.hypot(Math.max(0,Math.abs(y)-f/2),Math.max(0,Math.abs(_)-p/2))<22)return"Equipment"}return""}function Kx(i,e,t,n,r,s=!1,o){let a=t*Math.cos(i.yaw)+n*Math.sin(i.yaw),c=t*Math.sin(i.yaw)-n*Math.cos(i.yaw),l=Math.max(1,Math.ceil(Math.hypot(a,c)/5)),u="";for(let d=0;d<l;d++){let h=Uo(i.x+a/l,i.z,e,r,s,o);h||(i.x+=a/l);let f=Uo(i.x,i.z+c/l,e,r,s,o);f||(i.z+=c/l),u=h||f}return u}function Qx(i,e,t=!1){let n=Lo(i);for(let r of[22,45,0,65,-25,-50,80,-75]){let s=(r+i.rot)*fe,o=n.x-90*Math.cos(s),a=n.z+90*Math.sin(s);if(!Uo(o,a,i,void 0,t))return{x:o,z:a,yaw:Math.atan2(n.x-o,a-n.z),pitch:Math.atan2(n.y-e,90)}}return null}var Vh=()=>({x:-205,z:240,yaw:.707,pitch:-.12}),Pu=()=>({x:-279,z:315,yaw:.79,pitch:-.19,department:!0});function Hh(i,e,t,n={},r){let s=U=>document.getElementById(U),o=new Set,a={...sl("console",35.5),y:35.5,yaw:-1.51,pitch:0,fov:66,department:!0},c=()=>f?s("door").checked:void 0,l=()=>f&&n.staffInside,u=Vh(),d=Pu(),h=!1,f=!1,p=!1,m=!1,g=0,x=()=>{o.clear(),g=0},v=(U,V)=>{u.yaw+=U,u.pitch=Oe(u.pitch-V,-1.42,1.42),t(!0)};function b(){u.height=+s("eyeHeight").value,u.y=ge+(u.crouch?98:u.height),u.fov=+s("walkFov").value,s("stance").textContent=u.crouch?"Stand":"Crouch",s("walkInfo").textContent=Math.round(u.y-ge)+" cm \xB7 "+u.fov+"\xB0",t()}let y=!1,_=!1;function S(){if(!(!h||m||s("dialog").open||document.hidden||!document.hasFocus()))try{i.requestPointerLock()?.catch(R)}catch{R()}}function R(){s("lock").textContent="Lock mouse",s("walkInfo").textContent=_?"Move to resume mouse lock":"Mouse unlocked \xB7 drag to look"}function P(U,V=!0){U&&D(),m=U,!U&&V&&N()}function D(){y||=document.pointerLockElement===i||_,_=!1,G()}function N(){!y||m||s("dialog").open||(y=!1,_=!0,navigator.userActivation?.isActive===!1?R():S())}function G(){x(),document.pointerLockElement===i&&document.exitPointerLock()}function W(U){if(U===f)return;U&&(p=h),y=_=!1,G(),m=!1,f=U;let V=u;u=d,d=V,s("eyeHeight").value=u.height??V.height??s("eyeHeight").value,s("walkFov").value=u.fov??V.fov??s("walkFov").value,z(U||p)}function z(U){h=U,x(),U||(y=_=!1,G()),s("walkBar").hidden=!U,s("walk").textContent=U?"Exit walk":"Walk",s("walk").setAttribute("aria-pressed",U),s("view").closest("label").hidden=U,s("fit").hidden=U,s("viewport").classList.toggle("walking",U),U&&i.focus({preventScroll:!0}),b()}b(),s("layout").onchange=x,s("walk").onclick=()=>{f||z(!h)},s("stance").onclick=()=>{u.crouch=!u.crouch,b()},s("eyeHeight").oninput=s("walkFov").oninput=b,s("lock").onclick=S,document.addEventListener("pointerlockerror",R),document.addEventListener("pointerlockchange",()=>{let U=document.pointerLockElement===i;if(s("lock").textContent=U?"Esc to unlock":"Lock mouse",!U)return x();if(!h||m||s("dialog").open||document.hidden||!document.hasFocus())return G();_=!1,s("walkInfo").textContent=Math.round(u.y-ge)+" cm \xB7 "+u.fov+"\xB0"}),document.addEventListener("mousemove",U=>{h&&!m&&document.pointerLockElement===i&&v(U.movementX*.003,U.movementY*.003)});let E=Nh(x),w=()=>[...E().move,"arrowleft","arrowright","arrowup","arrowdown"];document.addEventListener("keydown",U=>{if(!h||m||U.ctrlKey||U.metaKey||U.altKey||document.querySelector("dialog[open]"))return;if(U.key==="Escape"&&(_=!1),!f&&U.key==="Escape"&&!document.pointerLockElement)return z(!1);if(U.target.matches?.("input,select,textarea"))return;let V=U.key.toLowerCase();V===E().crouch&&!U.repeat&&s("stance").click(),w().includes(V)&&(U.preventDefault(),_&&!U.repeat&&(_=!1,S()),o.add(V),t(!0))}),document.addEventListener("keyup",U=>o.delete(U.key.toLowerCase()));function F(){y=_=!1,x()}window.addEventListener("blur",F),window.addEventListener("pagehide",F),document.addEventListener("visibilitychange",F),document.addEventListener("focusin",U=>{U.target.matches?.("input,select")&&x()});function B(U,V){let{x:ne,z:ze}=u,ot=e(),me=Kx(u,ot,U,V,c(),l(),n.routes),C=Math.hypot(ne-u.x,ze-u.z);C&&r?.(C,u,f&&!n.routes?.parked&&Object.keys(ot.carried).length>0),s("walkInfo").textContent=me||Math.round(u.y-ge)+" cm \xB7 "+u.fov+"\xB0"}for(let U of document.querySelectorAll("[data-step]"))U.onclick=()=>{let[V,ne]=U.dataset.step.split(",").map(Number);B(V*15,ne*15),t()};function J(U){if(!h)return!1;if(Uo(u.x,u.z,e(),c(),l(),n.routes)&&(u.x=-205,u.z=240,s("walkInfo").textContent="Repositioned"),m||!o.size||document.hidden||document.querySelector("dialog[open]"))return x(),!1;let V=g?Math.min(.1,(U-g)/1e3):1/60;g=U;let[ne,ze,ot,me,C,k,ae,Z]=w().map(K=>Number(o.has(K))),Q=V*zh/Math.max(1,Math.hypot(ze-ne,ot-me));return B((ze-ne)*Q,(ot-me)*Q),u.yaw+=(k-C)*V*1.6,u.pitch=Oe(u.pitch+(ae-Z)*V*1.2,-1.42,1.42),!0}function q(){let U=e();return n.routes?.parked??zd(u,(V,ne)=>Uo(V,ne,U,c(),l(),n.routes))}return{cart:q,drive([U,V],[ne,ze],ot,me){if(!h||m)return;let C=ot*zh;B(U*C,-V*C),v(ne*me*ot,ze*me*ot*.8)},startShift(){f||(d={...Pu(),...sl("office",35.5)})},get interact(){return E().interact},get pose(){return h?u:null},get view(){let U=f&&n.routes?.greeting?.id;if(U&&i.clientWidth>760)return ah(U,n.routes,u,i.clientWidth,i.clientHeight);let V=f&&s("roomPanel")?.dataset;if(V?.room&&i.clientWidth>760)return Kd(V.room,V.view);if(f&&s("simulationView")&&i.clientWidth>760){let ne=i.clientWidth/i.clientHeight;return{...rt(Pe.simulation,270,0),y:16,yaw:.34,pitch:-.14,fov:Math.min(61,76/ne),department:!0}}if(m==="rack"||m==="bench")return mh(m,e(),i.clientWidth,i.clientHeight);if(h&&f&&!m&&n.routes?.parked){let ne=n.routes.parked;return{...u,cart:u.x<St==ne.x<St?ne:null}}if(h&&f&&!m&&Object.keys(e().carried).length){let ne=q();return ne&&s("cartContents")?{...u,cart:ne,yaw:ne.yaw,y:ge+154,pitch:-.69,fov:65}:{...u,cart:ne}}return m==="console"?a:h?u:null},advance:J,stop:x,suspend:D,resume:N,department:W,get inDoorway(){let U=f?u:d;return mu(U.x,U.z)},get held(){return!!m},hold:P,approach(U="pendant"){U=Is(U,u.x,c());let V=U==="pendant"?Qx(e(),u.y,l()):sl(U,u.y,u.x);if(V){if(f&&n.routes)for(let ne of[Hn(u.x,u.z)?.id,U])Pe[ne]&&(n.routes.closed.delete(ne),n.routes.sliding.delete(ne));x(),Object.assign(u,V),i.focus({preventScroll:!0}),t()}},exit(){h&&z(!1)},drag(U,V){!m&&!document.pointerLockElement&&v(U*.004,V*.004)},reset(){W(!1),u=Vh(),d=Pu(),z(!1)}}}function e1(i){if(!i.length)return"Move camera to sample";let e=[...i].sort((r,s)=>r-s),t=i.reduce((r,s)=>r+s,0)/i.length,n=r=>e[Math.ceil(r*e.length)-1].toFixed(1);return(1e3/t).toFixed(1)+" FPS \xB7 "+t.toFixed(1)+` ms avg
P95 / P99  `+n(.95)+" / "+n(.99)+" ms"}function Gh(i,e,t){let n=h=>document.getElementById(h),r=n("studio"),s=n("stats"),o,a,c=0,l=0,u=[];function d(){u.length=c=l=0,o=void 0,clearTimeout(a),e.enabled=n("diagnostics").checked&&!r.hidden,s.hidden=!e.enabled,t()}return n("tools").onclick=()=>{r.hidden=!r.hidden,n("tools").setAttribute("aria-expanded",!r.hidden),d()},n("surfaceDetail").onchange=h=>{e.detail=h.target.checked,d()},n("profile").onchange=h=>{e.profile=h.target.value,d()},n("diagnostics").onchange=d,n("rendererMode").addEventListener("change",d),(h,f)=>{if(!e.enabled)return;c++,h>o&&h-o<500&&u.push(h-o),u.length>120&&u.shift(),o=h;function p(m){let g=e.textures;s.textContent=[i.dataset.renderer+" \xB7 "+e.profile+" \xB7 "+i.width+"\xD7"+i.height,m+" \xB7 "+c+" frames",e1(u),"CPU draw  "+f.toFixed(1)+" ms","GPU       "+(e.gpu==null?"\u2014":e.gpu.toFixed(1)+" ms"),e.calls+(g?" calls":" batches")+" \xB7 "+e.triangles+" triangles",e.visible+" meshes \xB7 "+e.geometries+" geometries",e.textures+" textures"+(g?" \xB7 ~"+(e.bytes/1048576).toFixed(1)+" MiB GPU*":""),...e.feedFrames?["Vault cameras \xB7 "+e.feedFrames+" views drawn (CPU)"]:[],...g?["* Mesh buffers + depth maps"]:[]].join(`
`)}(!l||h-l>200)&&(p("Active"),l=h),clearTimeout(a),a=setTimeout(()=>p("Idle"),500)}}var $={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var Iu=["svg",$,[["path",{d:"M2 4v16"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10"}],["path",{d:"M2 17h20"}],["path",{d:"M6 8v9"}]]];var Lu=["svg",$,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];var Du=["svg",$,[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]]];var Fu=["svg",$,[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z"}],["path",{d:"m7 16.5-4.74-2.85"}],["path",{d:"m7 16.5 5-3"}],["path",{d:"M7 16.5v5.17"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z"}],["path",{d:"m17 16.5-5-3"}],["path",{d:"m17 16.5 4.74-2.85"}],["path",{d:"M17 16.5v5.17"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z"}],["path",{d:"M12 8 7.26 5.15"}],["path",{d:"m12 8 4.74-2.85"}],["path",{d:"M12 13.5V8"}]]];var ku=["svg",$,[["path",{d:"m6 9 6 6 6-6"}]]];var bl=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16"}]]];var Uu=["svg",$,[["path",{d:"m20.9 18.55-8-15.98a1 1 0 0 0-1.8 0l-8 15.98"}],["ellipse",{cx:"12",cy:"19",rx:"9",ry:"3"}]]];var Bu=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18"}]]];var Nu=["svg",$,[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]]];var Ou=["svg",$,[["path",{d:"m21 21-6-6m6 6v-4.8m0 4.8h-4.8"}],["path",{d:"M3 16.2V21m0 0h4.8M3 21l6-6"}],["path",{d:"M21 7.8V3m0 0h-4.8M21 3l-6 6"}],["path",{d:"M3 7.8V3m0 0h4.8M3 3l6 6"}]]];var zu=["svg",$,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Vu=["svg",$,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var Hu=["svg",$,[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]]];var _l=["svg",$,[["path",{d:"M12 3v18"}],["path",{d:"M3 12h18"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}]]];var Bo=["svg",$,[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]]];var Gu=["svg",$,[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]]];var Wu=["svg",$,[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]]];var Xu=["svg",$,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var qu=["svg",$,[["path",{d:"M5 12h14"}]]];var $u=["svg",$,[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21"}]]];var ju=["svg",$,[["rect",{x:"5",y:"2",width:"14",height:"20",rx:"7"}],["path",{d:"M12 6v4"}]]];var Yu=["svg",$,[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]]];var Zu=["svg",$,[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"}],["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]]];var Ju=["svg",$,[["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]]];var Ku=["svg",$,[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}]]];var Qu=["svg",$,[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18"}],["path",{d:"m2.3 2.3 7.286 7.286"}],["circle",{cx:"11",cy:"11",r:"2"}]]];var ef=["svg",$,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];var Ml=["svg",$,[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"}]]];var tf=["svg",$,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];var nf=["svg",$,[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]]];var rf=["svg",$,[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]]];var sf=["svg",$,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["path",{d:"M9 9h.01"}],["path",{d:"M15 9h.01"}]]];var of=["svg",$,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 12h10"}]]];var af=["svg",$,[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];var lf=["svg",$,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];var cf=["svg",$,[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]]];var Sl=["svg",$,[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]]];var uf=["svg",$,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];var ff=["svg",$,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];function Wh(i,e,t){if(![i,e,t].every(a=>Number.isFinite(a)&&Number.isInteger(a*10)))return{error:"Enter all three settings in increments of 0.1 cm."};if(Math.min(i,e)<0||Math.max(i,e)>dt)return{error:"Choose depths from 0 to "+dt+" cm."};if(t<=0||t>dt)return{error:"Choose a step from 0.1 to "+dt+" cm."};if(i===e)return{error:"Choose different start and end depths."};let n=Math.sign(e-i),r=Math.abs(e*10-i*10),s=t*10,o=[];for(let a=0;a<r;a+=s)o.push((i*10+n*a)/10);return o.push(e),{depths:o,shortLastStep:r%s!==0}}var wl=class{status="idle";depths=[];count=0;timer=null;constructor(e,t){this.acquire=e,this.refresh=t}get active(){return this.status==="running"||this.status==="paused"}start(e){this.active||!e?.length||(this.depths=e,this.count=0,this.status="running",this.tick())}tick(){this.status==="running"&&(this.acquire(this.depths[this.count])?++this.count===this.depths.length?this.status="complete":this.timer=setTimeout(()=>this.tick(),350):this.status="stopped",this.refresh())}pause(){this.status==="running"&&(clearTimeout(this.timer),this.status="paused",this.refresh())}resume(){this.status==="paused"&&(this.status="running",this.tick())}stop(){clearTimeout(this.timer),this.status="stopped",this.refresh()}reset(){clearTimeout(this.timer),this.status="idle",this.depths=[],this.count=0}};var hf=i=>(Math.abs(i)<.005?0:i).toFixed(2),df=(i,e,t)=>`<option value="${i}" ${i===t?"selected":""}>${e}</option>`;function Xh(i,e){return`<div class="qaMenu"><select id="procedure" aria-label="QA procedure">
    ${df("laser","Room laser check",i)}
    ${Object.entries(Cn).map(([t,n])=>df(t,n.title,i)).join("")}
    </select><button class="border" data-act="logQA">Log (${e})</button></div>`}function qh({id:i,values:e,hidden:t,seed:n},r,s,o){let{inputs:a,task:c}=Cn[i];function l([d,h]){return h.options?`<label class="line setting">${h.label}<select data-setting="${d}">${h.options.map(f=>df(f,f,e[d])).join("")}</select></label>`:r("test."+d,h.label,h.min,h.max,h.unit,!1,h.step)}let u=Object.entries(a);return`<section class="bench">
    <p class="qaNote">Practice setup \xB7 Leave QA to restore your vault.</p>
    <p>${c}</p>
    <div id="instrument"></div>
    ${o(s("saveQA","Record"),t?s("revealQA","Reveal"):n?"":s("faultQA","Add fault"),n?"":s("resetQA","Reset test"))}
    ${t?"<p>One error is hidden. Change the setup to investigate, then reveal the setting.</p>":""}
    ${u.filter(([,d])=>d.fault==null).map(l).join("")}
    ${t?"":(n?"":s("hiddenQA","Try a hidden error","action"))+"<h3>Simulated errors</h3>"+u.filter(([,d])=>d.fault!=null).map(l).join("")}
  </section>`}function $h({id:i,values:e,result:t}){return`<div class="qaNote">Synthetic QA \xB7 Training only</div>
    ${Qa(i,e,t)}
    ${Object.entries(t.metrics).map(([n,r])=>`<div class="line">${n}<output>${hf(r)}</output></div>`).join("")}`}function jh({id:i,values:e,result:t,hidden:n,seed:r,index:s}){let{title:o,inputs:a}=Cn[i],c=Object.entries(e).filter(([u])=>!n||a[u].fault==null).map(([u,d])=>[a[u].label,d,a[u].unit].filter(h=>h!==void 0).join(" "));r&&c.unshift("Set "+r+" station "+(s+1)),n&&c.push("Hidden error");let l=c.join(" \xB7 ");return{title:o,setup:l,metrics:{...t.metrics}}}function Yh(i,e,t){return i.length?t(e("csvQA","Download CSV"),e("clearQA","Clear log"))+i.map(({title:n,setup:r,metrics:s},o)=>`<article><h3>${o+1}. ${n}</h3><p>${r}</p>${Object.entries(s).map(([a,c])=>`<div class="line">${a}<output>${hf(c)}</output></div>`).join("")}</article>`).reverse().join(""):"<p>Record a reading in a QA exercise to compare setups here.</p>"}function Zh(i){let e=["record,synthetic_procedure,setup,metric,value"];return i.forEach(({title:t,setup:n,metrics:r},s)=>{for(let[o,a]of Object.entries(r))e.push([s+1,t,n,o,hf(a)].map(c=>'"'+String(c).replaceAll('"','""')+'"').join(","))}),e.join(`\r
`)+`\r
`}function pf(i,e=null){let t=i[0]?.pdd!=null,n=i[0]?.mu!=null,r=t?"PDD (%)":n?"Charge (nC/MU)":"Signal (a.u.)",s=t?100:n?qc:250,o=u=>32+8.5*u,a=u=>129-100*u/s,l=(n?[...new Map(i.map(u=>[u.depth,u])).values()].sort((u,d)=>u.depth-d.depth):i).map(({depth:u,reading:d,pdd:h})=>{let f=h??d;return{x:o(u),y:a(f),title:u.toFixed(1)+" cm \xB7 "+f.toFixed(n&&!t?5:1)}});return`<svg class="plot" viewBox="0 0 302 168" role="img" aria-label="Synthetic ${r} by depth, ${l.length} recorded depths">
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
  </svg>`}function Al(i,e){return i.geometry.attributes.position.usage===ji||e.intersectsObject(i)}function Jh(i,e,t,n,r,s="standard"){let o=s==="low"?921600:s==="high"?3686400:18e5,a=r?o:n?3e5:s==="low"?o:23e5,l=Math.min(r?1.5:n?.78:2,t*1.3,Math.sqrt(a/Math.max(1,i*e)));return{width:Math.max(1,Math.round(i*l)),height:Math.max(1,Math.round(e*l)),scale:l}}function Tl(i){return JSON.stringify([i.g,i.c,i.x,i.y,i.z,i.rot,i.objects,i.objects.slabs?i.slabCount??5:null])}function Kh(i,e){for(let t of e){if(!i.length)break;let n=[],r=i.at(-1),s=t.distanceToPoint(r);for(let o of i){let a=t.distanceToPoint(o);s<0!=a<0&&n.push(r.clone().lerp(o,s/(s-a))),a>=0&&n.push(o),r=o,s=a}i=n}return i}function Qh(i,e,t){let n=0,r=1;for(let s of t){let o=s.distanceToPoint(i),a=s.distanceToPoint(e);if(o<0&&a<0||(o<0&&(n=Math.max(n,o/(o-a))),a<0&&(r=Math.min(r,o/(o-a))),n>=r))return null}return[n?i.clone().lerp(e,n):i,r<1?i.clone().lerp(e,r):e]}function ep(i,e,t,n,r,s){if(!e)return{id:"vault",x:0,z:0,size:710,key:["vault",Tl(t),n,r,!!t.cut].join("/")};let o=Hn(i.x,i.z);if(o){let{id:a}=o,{x:c,y:l,z:u}=s.simulation??{};return{id:a,...rt(o,365,0),size:830,key:a==="simulation"?[a,c,l,u].join("/"):a}}return Qi(i.x,i.z)==="atrium"?{id:"atrium",...un,size:1260,key:"atrium"}:{id:"control",x:1200,z:0,size:790,key:"control"}}function t1({x:i,z:e,size:t}){let n=2/t;return new ke().set(n,.48*n,0,-i*n,0,-.36*n,n,-e*n,0,-1/280,0,.22,0,0,0,1)}var tp=`
uniform highp sampler2DShadow surfaceDepth;
uniform mat4 sunProjection;
float exposureAt(vec3 p,vec3 n) {
  vec3 q=.5+.5*(sunProjection*vec4(p,1.)).xyz;
  float edge=max(abs(q.x-.5),abs(q.y-.5));
  if (edge>=.5) return 1.;
  // Four bilinear comparisons at a fixed world footprint. Increase the
  // depth bias on slanted faces to reduce self-shadowing.
  float slope=1.-abs(dot(n,vec3(-.412,.857,.309)));
  q.z-=.0038+.004*slope;
  vec2 d=vec2(1.23,.54)/1024.;
  float visible=.25*(texture(surfaceDepth,q+vec3(d,0.))+
                      texture(surfaceDepth,q-vec3(d,0.))+
                      texture(surfaceDepth,q+vec3(-d.y,d.x,0.))+
                      texture(surfaceDepth,q-vec3(-d.y,d.x,0.)));
  return mix(visible,1.,smoothstep(.41,.5,edge));
}
`;function np(i,e,t,n){let s=new Map;e.traverse(u=>{let d=u.userData.shadowArea;d&&(s.has(d)||s.set(d,[]),s.get(d).push(u))});let o=i.createFramebuffer();i.activeTexture(i.TEXTURE1);let a=i.createTexture();i.bindTexture(i.TEXTURE_2D,a),i.texStorage2D(i.TEXTURE_2D,1,i.DEPTH_COMPONENT24,1024,1024);for(let u of[i.TEXTURE_MIN_FILTER,i.TEXTURE_MAG_FILTER])i.texParameteri(i.TEXTURE_2D,u,i.LINEAR);if(i.texParameteri(i.TEXTURE_2D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_COMPARE_FUNC,i.LEQUAL),i.bindFramebuffer(i.FRAMEBUFFER,o),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,a,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.activeTexture(i.TEXTURE0),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw new Error("Surface depth buffer unavailable");let c,l;return{bytes:1024*1024*4,update(u){if(u.key===c)return l;l=t1(u),i.bindFramebuffer(i.FRAMEBUFFER,o),i.viewport(0,0,1024,1024),i.clear(i.DEPTH_BUFFER_BIT),i.useProgram(t.handle),i.uniformMatrix4fv(t.uniforms.projectionView,!1,l.elements),i.disable(i.CULL_FACE);for(let d of s.get(u.id))n(d,t.uniforms);return i.enable(i.CULL_FACE),c=u.key,l}}}var ip=new Map;for(let[i,e]of Object.entries({timber:[14858635,14727562,14661255,12948331,13870457],alloy:[10202811,6583682,7967128,8625069,11716045,9149604],enamel:[15068402,12109777,1478299,2635847,3557720,5532025],plaster:[12767962,15134703,14871528,8232365,10074810,10337727],upholstery:[5285528,2262655]}))for(let t of e)ip.set(t,i);var rp=i=>ip.get(i),mf={floor:1,lit:2,water:3,glass:4,target:5,fixture:6,timber:7,alloy:8,enamel:9,plaster:10,upholstery:11,foliage:12,skin:13,daylight:14},sp=`
uniform vec3 viewer;
in vec3 surfaceNormal;
in vec3 objectPoint;

float square(float x) {return x*x;}
float softBand(float x,float width) {
  float d=square(x/width);
  return 1./(1.+d*d);
}

uniform float daylight;
float grainAt(vec2 p) {
  vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
float skyNoise(vec2 p) {
  vec2 a=floor(p), t=smoothstep(vec2(0.),vec2(1.),fract(p));
  return mix(mix(grainAt(a),grainAt(a+vec2(1.,0.)),t.x),
             mix(grainAt(a+vec2(0.,1.)),grainAt(a+1.),t.x),t.y);
}

// A continuous outdoor panorama behind the window frames. Evaluate only
// on glazing. Use a far sight line so neighboring panes join as you walk.
vec3 outdoors(vec3 eyeRay) {
  float dusk=max(0.,daylight);
  float y=eyeRay.y;
  float azimuth=atan(eyeRay.z,eyeRay.x);
  vec2 uv=eyeRay.xz/(.35+max(0.,y));
  float cloud=.6*skyNoise(uv*3.)+.28*skyNoise(uv*9.)+.12*skyNoise(uv*21.);
  vec3 horizon=mix(vec3(255.,238.,214.),vec3(255.,190.,145.),dusk);
  vec3 sky=mix(horizon,mix(vec3(87.,167.,217.),vec3(113.,130.,186.),dusk),
      smoothstep(-.04,.64,y));
  vec3 sun=normalize(vec3(-.52,.69,.55));
  sky=mix(sky,mix(vec3(243.,249.,250.),horizon,dusk),smoothstep(.49,.73,cloud));
  sky+=vec3(85.,68.,43.)*pow(max(0.,dot(eyeRay,sun)),14.);
  if (y<.23) {
    float along=azimuth*6.;
    float ridge=.03+.125*skyNoise(vec2(along*2.,1.))+.045*skyNoise(vec2(along*7.,2.));
    sky=mix(sky,mix(vec3(153.,184.,200.),vec3(171.,150.,160.),dusk),
        1.-smoothstep(ridge-.005,ridge+.006,y));
    float hill=.083*skyNoise(vec2(along*4.,5.));
    sky=mix(sky,vec3(113.,156.,174.),1.-smoothstep(hill-.004,hill+.005,y));
    for (int i=0;i<2;i++) {
      float layer=float(i);
      float block=along*(4.-layer*1.3);
      float id=grainAt(vec2(floor(block),layer+14.));
      float top=.145*id-.075-.052*layer;
      float pane=fract(block);
      if (y<top && pane<.9) {
        vec3 facade=mix(vec3(145.,172.,186.),vec3(90.,126.,143.),layer);
        facade+=vec3(35.,30.,23.)*step(.69,pane);
        facade+=14.*id+13.*step(.55,fract((top-y)*100.))*step(.4,fract(pane*7.));
        sky=mix(sky,facade,smoothstep(0.,.004,top-y));
      }
    }
  }
  return sky*vec3(.98,1.,1.02);
}

float skylight(vec3 p) {
  vec2 drift=vec2(-.48,.36)*(306.-p.y);
  vec2 at=p.xz-vec2(1945.,-1325.)+drift;
  float edge=1.-smoothstep(483.,553.,max(abs(at.x),abs(at.y)));
  vec2 rib=abs(at-136.*round(at/136.));
  float beam=smoothstep(3.,24.,rib.x)*smoothstep(1.,16.,rib.y);
  return edge*(.13+.87*beam);
}

vec3 floorFinish(vec3 base,vec3 p,vec3 ray) {
  float height=max(35.,viewer.y-floorY);
  // Intersect a mirrored sight line with the ceiling light layout.
  vec2 ceiling=p.xz+(p.xz-viewer.xz)*(332./height);
  vec2 pitch=p.x<405.?vec2(108.,214.):vec2(180.,195.);
  vec2 offset=p.x<405.?vec2(45.,-10.):vec2(0.);
  vec2 tile=(ceiling-offset)/pitch;
  vec2 lightBox=abs(tile-round(tile));
  float gloss=softBand(lightBox.x,.22)*softBand(lightBox.y,.26);
  float sheen=square(1.-abs(ray.y));
  float day=0.;
  if (p.z< -745. && p.z> -1905. && p.x>1365. && p.x<2525.) {
    // Diffuse diagonal sunlight between the south window mullions.
    float along=(p.x-1945.+(p.z+760.)*.34)/145.;
    day=softBand(p.z+989.,213.)*softBand(along,3.4)
        *smoothstep(.025,.14,.5-abs(along-round(along)));
    float window=skylight(p);
    base*=vec3(.84,.87,.92);
    base+=window*roomLight*mix(vec3(66.,53.,29.),vec3(80.,46.,22.),max(0.,daylight));
    gloss=softBand(ceiling.x-1945.,504.)*softBand(ceiling.y+1325.,515.);
  }
  if (p.x<405. && p.x> -465. && p.z> -385. && p.z<580.) {
    vec2 wall=min(p.xz+vec2(465.,385.),vec2(405.,580.)-p.xz);
    float border=min(wall.x,wall.y);
    base*=1.-.28/(1.+square(border*.055));
    // Fade panel reflections toward the perimeter of the real grid.
    gloss*=softBand(ceiling.x,430.)*softBand(ceiling.y-97.,462.);
  }
  return base*(.89+.06*sheen)+roomLight*(
    vec3(13.,16.,19.)*gloss*(.32+.68*sheen)+vec3(30.,22.,10.)*day);
}

vec3 finish(vec3 rgb,float tag,float unit) {
  if (tag==1.) return floorFinish(rgb,world,normalize(viewer-world));
  float above=max(0.,world.y-floorY);
  vec3 n=normalize(surfaceNormal);
  // Darken wall feet and the seams around the plinths. A diffuse cool
  // fill and a warmer top edge separate upright surfaces from the floor.
  float foot=1./(1.+square(above*.066));
  float face=1.-abs(n.y);
  float lift=smoothstep(-90.,168.,world.y);
  rgb*=1.-.22*foot-.11*face*(1.-lift);
  vec3 ray=normalize(viewer-world);
  if (tag==14.) return outdoors(-ray);
  if (tag==13.) {
    // Soften overhead contrast and add a warm reflected fill on skin.
    float wrap=.5+.5*dot(n,normalize(vec3(-.44,.81,.36)));
    float side=1.-abs(dot(ray,n));
    vec3 warm=material.rgb*roomLight*(.72+.32*wrap);
    return mix(warm,rgb,.38)+vec3(16.,8.,5.)*side;
  }
  if (world.z< -745. && world.z> -1905. && world.x>1365. && world.x<2525. && world.y<190.) {
    rgb*=vec3(.88,.91,.96)+vec3(.51,.39,.20)*skylight(world)*max(.14,n.y);
  }
  if (tag==12.) {
    float sky=smoothstep(60.,230.,world.y);
    return rgb*(.86+.36*sky)+vec3(6.,13.,4.)*(1.-abs(dot(ray,n)));
  }
  if (tag==10.) {
    float x=abs(n.x)>abs(n.z)?world.z:world.x;
    float near=abs(x-180.*round(x/180.));
    float wash=softBand(near,72.)*softBand(world.y-119.,84.);
    rgb*=vec3(.90,.93,.96)+vec3(.23,.18,.12)*wash;
  } else if (tag==7. || tag==11.) {
    // Grain stays on the sliding panel. Fade detail before it falls
    // below pixel resolution, including at grazing angles.
    float width=unit/max(.08,abs(dot(ray,n)));
    float along=objectPoint.y+objectPoint.z*.18;
    float across=objectPoint.x+objectPoint.z*.93;
    if (tag==7.) {
      float grain=across+.61*sin(.051*along+.27*across)+.12*sin(.42*across);
      float rings=sin(grain*1.6+.7*sin(grain*.55));
      float fibres=sin(grain*6.7+2.*rings);
      rgb*=.96+.051*rings*(1.-smoothstep(.6,2.2,width))
              +.036*fibres*(1.-smoothstep(.11,.42,width));
    } else {
      rgb*=.92+.05*sin(across*9.)*sin((along+objectPoint.z)*8.)*
        (1.-smoothstep(.12,.36,width));
    }
  } else if (tag==8. || tag==9.) {
    vec3 r=reflect(-ray,n);
    float rim=square(1.-abs(dot(ray,n)));
    float band=softBand(r.y-.68,.19)*softBand(abs(r.x)-.45,.34);
    float edge=softBand(r.y-.14,.09)*softBand(abs(r.z)-.72,.25);
    float strength=tag==8.?1.:.55;
    rgb=rgb*(.92+.07*r.y)+strength*roomLight*
      (vec3(31.,39.,47.)*rim+vec3(57.,56.,50.)*band+vec3(21.,29.,35.)*edge);
  }
  return rgb;
}
`;function In(i,e,t,n){let r=i*i/(t*t)+e*e/(n*n);return 1/(1+r*r)}function op(i,e,t,n,r){let s=i-Math.round(i/180)*180,o=e-Math.round(e/195)*195,a=.94+.115*In(s,o,74,85);if(e>=-745&&i<1005)return a;if(e>=-745){let f=vn(r);return a-.34*In(i-1155,e-55,80,135)-.38*In(i-1510,e+420,78,164)-.29*In(i-f.x,e-f.z,40,34)}n&&(a-=.36*In(i-n.x,e-n.z,39,39));let c=Hn(i,e);if(!c)return a+.19*In(i-1945,e+941,435,138)-.44*In(i-un.x,e-un.z,175,175)-.32*In(i-1945,e+802,320,55)-.32*In(i-991,e+1276,200,55);let{u:l,v:u}=Ci(c,i,e),d=c.id==="simulation",h=t?.[c.index]??0;return a-(n?.home===c.id?0:.36*In(l-Rn(h),u-Pn(h),41,36))-.29*In(l-607,u-218,39,36)-.36*In(l-225,u+258,106,56)-(d?.39*In(l-443,u,132,99):.35*In(l-578,u,94,160))}var ap=`
uniform vec4 staffSteps;
uniform vec2 therapist;
uniform vec3 visitor;
float pool(vec2 delta, vec2 size) {
  vec2 uv = delta/size;
  float a = dot(uv,uv);
  return 1./(1.+a*a);
}
float roomLightAt(float light, vec2 q, float t, bool sim) {
  float skirting=min(680.-q.x,290.-abs(q.y));
  float edge=1./(1.+skirting*skirting*.0026);
  return light-.25*edge-.20*pool(q-vec2(510.,-45.),vec2(48.,43.))*(sim?0.:1.)-(t<0.?0.:.36*pool(q-mix(vec2(372.,-132.),vec2(462.,-180.),t),vec2(41.,36.)))-.29*pool(q-vec2(607.,218.),vec2(39.,36.))
    -.36*pool(q-vec2(225.,-258.),vec2(106.,56.))
    -(sim ? .39*pool(q-vec2(443.,0.),vec2(132.,99.)) : .35*pool(q-vec2(578.,0.),vec2(94.,160.)));
}
float interiorLight(vec2 p) {
  float light = .94+.115*pool(p-round(p/vec2(180.,195.))*vec2(180.,195.),vec2(74.,85.));
  if (p.y >= ${-745}. && p.x < ${1005}.) return light;
  if (p.y >= ${-745}.) return light-.34*pool(p-vec2(1155.,55.),vec2(80.,135.))
    -.38*pool(p-vec2(1510.,-420.),vec2(78.,164.))-.29*pool(p-therapist,vec2(40.,34.));
  if (visitor.z>=0.) light-=.36*pool(p-visitor.xy,vec2(39.));
  vec2 q;
  ${Tt.map(({x:i,z:e,dx:t,dz:n,index:r,id:s})=>`
  q = mat2(${t}.,${-n}.,${n}.,${t}.)*(p-vec2(${i}.,${e}.));
  if (q.x>=0. && q.x<=680. && abs(q.y)<=${580/2}.)
    return roomLightAt(light,q,visitor.z==${r}.?-1.:staffSteps[${r}],${s==="simulation"});`).join("")}
  light-=.17*pool(p-vec2(1882.,-1380.),vec2(215.,206.));
  return light+.19*pool(p-vec2(1945.,-941.),vec2(435.,138.))-.44*pool(p-vec2(${un.x}.,${un.z}.),vec2(175.))
    -.32*pool(p-vec2(1945.,-802.),vec2(320.,55.))-.32*pool(p-vec2(991.,-1276.),vec2(200.,55.));
}`;var lp=`#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
uniform mat4 model, projectionView;
out vec3 world;
out vec3 surfaceNormal;
out vec3 objectPoint;
out float shade;
void main() {
  vec4 p = model * vec4(position, 1.);
  gl_Position = projectionView * p;
  world = p.xyz;
  objectPoint=position;
  mat3 axes=mat3(model);
  // Correct nonuniform scales on the animated scene's orthogonal axes.
  vec3 lengths=vec3(dot(axes[0],axes[0]),dot(axes[1],axes[1]),dot(axes[2],axes[2]));
  vec3 n=normalize(axes*(normal/max(lengths,vec3(.000001))));
  surfaceNormal=n;
  float key = max(0., dot(n, vec3(-.45,.81,.37)));
  float rim = max(0., dot(n, vec3(.7,.44,-.55)));
  float spec = max(0., dot(n, vec3(-.65,.62,.44)));
  shade = .70 + .115*n.y + .35*key + .27*rim + .26*pow(spec,20.);
}`,n1=`#version 300 es
precision highp float;
precision highp sampler2D;
in vec3 world;
in float shade;
uniform vec4 material;
uniform vec3 laser;
uniform bool lasersOn, lightOn, surfaceDetail;
uniform mat4 inverseBeam;
uniform vec4 jaws;
uniform vec2 tips[60];
uniform sampler2D entry;
uniform vec2 viewport, yaw;
uniform float focal, sad, floorY, roomLight;
out vec4 pixel;

${ap}
${tp}
${sp}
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
  if (tag == 6. || tag == 14.) light = roomLight;
  else if (world.y > 148. && world.y < 212.) light += .21*roomLight*smoothstep(148.,185.,world.y);
  vec3 rgb = material.rgb * (tag == 2. ? 1. : light);
  if (surfaceDetail && (tag<=1. || tag>=7.)) {
    rgb=finish(rgb,tag,unit);
    if (tag!=14.) {
      float visibility=exposureAt(world,normalize(surfaceNormal));
      rgb*=mix(vec3(.65,.70,.77),vec3(1.),visibility);
    }
  }
  // Roll off bright diffuse surfaces before optical and laser overlays.
  if (surfaceDetail && tag!=2. && tag!=6.) {
    vec3 high=max(vec3(0.),rgb-205.);
    rgb=rgb-high+high/(1.+high*.019);
  }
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
  if (!lasersOn) {pixel=vec4(rgb/255.,1.); return;}
  vec3 face = abs(cross(dFdx(world),dFdy(world)));
  if (world.x <= 405. && world.y > floorY + 2. && tag != 2.) {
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
}`,i1=`#version 300 es
layout(location=0) in vec3 point;
layout(location=1) in vec4 tint;
layout(location=2) in float distanceAlong;
out vec4 color;
out float offset;
void main() {
  gl_Position = vec4(point,1.);
  color = tint;
  offset = distanceAlong;
}`,r1=`#version 300 es
precision highp float;
in vec4 color;
in float offset;
out vec4 pixel;
void main() {
  if (mod(offset,10.) >= 5.) discard;
  pixel = color;
}`;function gf(i,e,t){let n=i.createProgram();for(let[s,o]of[[i.VERTEX_SHADER,e],[i.FRAGMENT_SHADER,t]]){let a=i.createShader(s);i.shaderSource(a,o),i.compileShader(a),i.attachShader(n,a),i.deleteShader(a)}if(i.linkProgram(n),!i.getProgramParameter(n,i.LINK_STATUS)){let s=i.getAttachedShaders(n).map(o=>i.getShaderInfoLog(o));throw new Error(i.getProgramInfoLog(n)+s.join(`
`))}let r={};for(let s=0;s<i.getProgramParameter(n,i.ACTIVE_UNIFORMS);s++){let{name:o}=i.getActiveUniform(n,s);r[o.split("[")[0]]=i.getUniformLocation(n,o)}return{handle:n,uniforms:r}}function Cl(i,e,t,n=0,r=0){i.enableVertexAttribArray(e),i.vertexAttribPointer(e,t,i.FLOAT,!1,n,r)}function s1(i,e){let t=i.createVertexArray();i.bindVertexArray(t);let{position:n,normal:r}=e.attributes,s=[];for(let[a,c]of[n,r].entries()){let l=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,l),i.bufferData(i.ARRAY_BUFFER,c.array,c.usage),c.usage===ji&&s.push({data:c,buffer:l,version:c.version}),Cl(i,a,3)}let o=e.index;return o?(i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ELEMENT_ARRAY_BUFFER,o.array,i.STATIC_DRAW),{vao:t,dynamic:s,count:o.count,type:o.array instanceof Uint32Array?i.UNSIGNED_INT:i.UNSIGNED_SHORT}):{vao:t,dynamic:s,count:n.count}}function o1(i,e){let{handle:t}=gf(i,i1,r1),n=i.createVertexArray(),r=i.createBuffer();i.bindVertexArray(n),i.bindBuffer(i.ARRAY_BUFFER,r),Cl(i,0,3,32),Cl(i,1,4,32,12),Cl(i,2,1,32,28);let s=[];function o(c,l,u,d,h,f,p,m,g){let x=Math.hypot(d-c,h-l);if(!x)return;let v=Math.max(1,m)/2,b=(h-l)*v/x,y=(c-d)*v/x,_=(p.length===7?p+"ff":p).slice(1).match(/../g).map(S=>parseInt(S,16)/255);for(let S of[1,-1,2,2,-1,-2]){let R=Math.abs(S)===2,P=(R?d:c)+Math.sign(S)*b,D=(R?h:l)+Math.sign(S)*y,N=2400/2399*(1-1.002/(R?f:u));s.push(2*P/i.canvas.width-1,1-2*D/i.canvas.height,2*N-1,..._,g&&R?x:0)}}function a(){s.length&&(i.useProgram(t),i.bindVertexArray(n),i.bindBuffer(i.ARRAY_BUFFER,r),i.bufferData(i.ARRAY_BUFFER,new Float32Array(s),i.STREAM_DRAW),i.disable(i.CULL_FACE),i.enable(i.BLEND),i.blendFunc(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA),i.depthMask(!1),e.calls++,e.triangles+=s.length/24,i.drawArrays(i.TRIANGLES,0,s.length/8),i.depthMask(!0),i.disable(i.BLEND),i.enable(i.CULL_FACE),s.length=0)}return{line:o,flush:a}}function cp(i,e,t,n){let r=gf(i,lp,n1),s=gf(i,lp,`#version 300 es
void main() {}`),o=o1(i,n),a=i.getExtension("EXT_disjoint_timer_query_webgl2"),c=null,l=!1;function u(){if(!(!a||!n.enabled)){if(c){let D=i.getParameter(a.GPU_DISJOINT_EXT);if(!D&&!i.getQueryParameter(c,i.QUERY_RESULT_AVAILABLE))return;n.gpu=D?null:i.getQueryParameter(c,i.QUERY_RESULT)/1e6,i.deleteQuery(c)}c=i.createQuery(),i.beginQuery(a.TIME_ELAPSED_EXT,c),l=!0}}let d=0,h=new Map,f=new ke,p=new Float32Array(120),m=768,g=i.createFramebuffer(),x=i.createTexture();if(i.bindTexture(i.TEXTURE_2D,x),i.texStorage2D(i.TEXTURE_2D,1,i.DEPTH_COMPONENT24,m,m),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.NEAREST),i.bindFramebuffer(i.FRAMEBUFFER,g),i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,x,0),i.drawBuffers([i.NONE]),i.readBuffer(i.NONE),i.checkFramebufferStatus(i.FRAMEBUFFER)!==i.FRAMEBUFFER_COMPLETE)throw new Error("Optical depth buffer unavailable");i.enable(i.DEPTH_TEST),i.enable(i.CULL_FACE),i.clearColor(38/255,51/255,69/255,1);let v=[];function b(D,N,G){D.traverseVisible(W=>{!W.isMesh||G&&!Al(W,G)||(N.material&&W.userData.tag==="floor"?v.push(W):y(W,N))});for(let W of v)y(W,N);v.length=0}function y(D,N){let{geometry:G,userData:W}=D;h.has(G)||(h.set(G,s1(i,G)),d+=G.attributes.position.array.byteLength+G.attributes.normal.array.byteLength+(G.index?.array.byteLength??0));let z=h.get(G);for(let E of z.dynamic)E.version!==E.data.version&&(i.bindBuffer(i.ARRAY_BUFFER,E.buffer),i.bufferSubData(i.ARRAY_BUFFER,0,E.data.array),E.version=E.data.version);if(n.calls++,n.triangles+=z.count/3,N.material&&n.visible++,i.bindVertexArray(z.vao),i.uniformMatrix4fv(N.model,!1,D.matrixWorld.elements),N.material){let E=W.c;i.uniform4f(N.material,E>>16,E>>8&255,E&255,t[W.tag]||0)}z.type?i.drawElements(i.TRIANGLES,z.count,z.type,0):i.drawArrays(i.TRIANGLES,0,z.count)}let _=np(i,e.root,s,b),S;function R(D,N,G,W,z,E,w){u();let{width:F,height:B}=i.canvas;D.light&&S!==W&&(i.bindFramebuffer(i.FRAMEBUFFER,g),i.viewport(0,0,m,m),i.clear(i.DEPTH_BUFFER_BIT),i.useProgram(s.handle),f.makePerspective(-.21,.21,.21,-.21,1,2400).multiply(z),i.uniformMatrix4fv(s.uniforms.projectionView,!1,f.elements),b(e.setup,s.uniforms),S=W);let J=w&&_.update(w);i.bindFramebuffer(i.FRAMEBUFFER,null),i.viewport(0,0,F,B),i.clear(i.COLOR_BUFFER_BIT|i.DEPTH_BUFFER_BIT),i.useProgram(r.handle);let q=r.uniforms;i.uniform1i(q.surfaceDepth,1),J&&i.uniformMatrix4fv(q.sunProjection,!1,J.elements),f.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),i.uniformMatrix4fv(q.projectionView,!1,f.elements),i.uniformMatrix4fv(q.inverseBeam,!1,jt(D).invert().elements),i.uniform2f(q.viewport,F,B),i.uniform2f(q.yaw,Math.cos(D.rot*fe),Math.sin(D.rot*fe)),i.uniform1f(q.focal,G),i.uniform1f(q.sad,at),i.uniform1f(q.floorY,ge),i.uniform1f(q.daylight,n.shiftMinutes>=930?1:0),i.uniform1f(q.roomLight,n.lighting),i.uniform3f(q.viewer,N.position.x,N.position.y,N.position.z);let U=vn(n.control);i.uniform2f(q.therapist,U.x,U.z);let V=n.visitor;i.uniform3f(q.visitor,V?.x??0,V?.z??0,V?Pe[V.home].index:-1),n.steps&&i.uniform4fv(q.staffSteps,n.steps),i.uniform3fv(q.laser,ho(D).toArray()),i.uniform1i(q.surfaceDetail,n.detail!==!1),i.uniform1i(q.lasersOn,D.laser),i.uniform1i(q.lightOn,D.light),i.uniform4f(q.jaws,D.x1,D.x2,D.y1,D.y2),D.leaves.forEach((ne,ze)=>p.set(ne,ze*2)),i.uniform2fv(q.tips,p),b(e.root,q,E)}function P(){o.flush(),n.bytes=d+_.bytes+m*m*4,l&&i.endQuery(a.TIME_ELAPSED_EXT),l=!1}return{render:R,line:o.line,flush:P}}var a1={A:"062046 1333",B:"06003041423303 3344453606",C:"4130100105163645",D:"06002041453606",E:"40000646 0333",F:"060040 0333",G:"41301001051636454323",H:"0006 4046 0343",I:"0040 2026 0646",J:"4045361605",K:"0006 4004 2246",L:"000646",n:"0206 0312324346",M:"0600234046",N:"06004640",O:"103041453616050110",P:"06003041423303",Q:"103041453616050110 2446",R:"06003041423303 2346",S:"413010010213334445361605",T:"0040 2026",U:"000516364540",V:"002640",W:"0016233640",X:"0046 4006",Y:"002340 2326",Z:"00400646",0:"103041453616050110",1:"112026 0646",2:"01103041420646",3:"004023334445361605",4:"36300444",5:"400003334445361605",6:"413010010516364544331303",7:"004016",8:"13334241301001021304051636454433",9:"051636454130100102133342","<":"300336 0343",">":"104316 0343"};function bt(i,e){let t=[];for(let[s,o,a,c,l,u=1]of e)for(let d=0;d<s.length;d++){if(s[d]===" ")continue;let h=6*d-s.length*3+1;for(let f of a1[s[d]].split(" "))for(let p=2;p<f.length;p+=2){let y=function(_,S){let R=_+(2*_-1)*b*.6;t.push(o,a+l*(3-g-R*v-S*b*x),c+l*u*(h+m+R*x-S*b*v))},m=+f[p-2],g=+f[p-1],x=f[p]-m,v=f[p+1]-g,b=.46/Math.hypot(x,v);y(0,-1),y(0,1),y(1,1),y(0,-1),y(1,1),y(1,-1)}}let n=new gt;n.setAttribute("position",new Ye(t,3)),n.computeVertexNormals();let r=new Lt(n,null);return r.userData={c:15727871,tag:"lit"},i.add(r),r}function Li(i,{box:e,cyl:t,group:n,batchMarks:r},s,o,a,c,l=240){let u=n(i),d=n(u);e(d,5662568,0,0,0,248,114,5),e(d,14265978,0,0,2,246,112,4),e(d,11985649,0,0,4,238,104,1),t(d,16768154,53,21,5,19,1,"z");for(let f=-1;f<=1;f++)e(d,16773851,-62+23*f,28-f*6,5,38-f*10,2,1),e(d,14727046,f*81,0,10,2,108,2);r(d,0);let h=[[8367296,[9,17,7,12,30,20,10,4,9,-2,1,11,19]],[5409688,[17,7,2,-5,3,11,2,-5,-10,1,3,8,2]],[2975090,[-4,-2,-7,-12,-15,-14,-8,-11,-14,-9,-6,3,7]],[7716798,Array(13).fill(-17)],[2578272,[-22,-24,-28,-34,-37,-42,-46,-43,-33,-28,-23,-16,-8]]];for(let[f,[p,m]]of h.entries()){let g=[];for(let b=0;b<12;b++){let y=-119+238*b/12,_=y+238/12,S=6+f*.5;g.push(y,-52,S,_,-52,S,y,m[b],S,_,-52,S,_,m[b+1],S,y,m[b],S)}let x=new gt;x.setAttribute("position",new Ye(g,3)),x.computeVertexNormals();let v=new Lt(x,null);v.userData.c=p,u.add(v)}u.scale.setScalar(l/240),u.rotation.y=c,u.position.set(s,o,a)}function ks(i,{group:e,cyl:t,mesh:n,batchMarks:r},s,o){let a=e(i);t(a,14537920,0,24,0,17,48,"y",23),t(a,5067072,0,48,0,21,1);for(let c=0;c<15;c++){let l=c%3,u=c*2.4,d=9+l*5,h=n(a,"sphere",[1,6,4],[4621176,6658401,3503464][l],d*Math.cos(u),85-l*6,d*Math.sin(u));h.scale.set(2,43-l*5,10),h.rotation.set(0,-u,-.24-l*.22,"YXZ")}r(a,0),a.position.set(s,ge,o)}function Rl(i,e,t,n,r,s=320){e(i,9203288,t,30,n,4,s,r);for(let o=5;o<r;o+=10)e(i,14727562,t-3,30,n+o-r/2,4,s,7)}var Di=15660021,Sr=2111048,xf=1057841,up=i=>Math.atan2(Math.sin(i),Math.cos(i)),fp=i=>i*i*(3-2*i);function l1(i,e,t,{group:n,box:r,batchMarks:s},o){let a=n(i);xi(a,t,[[-42,7.5,8.7],[-36,8.2,9.6],[-22,9,10.3],[-9,10,12],[3,10,11]]),s(a,0);let c=n(a);xi(c,t,[[-37,7.4,8],[-33,7.8,8.6],[-30,7.1,8],[-14,8,9.2],[-4,7.4,8.4],[2,7.8,9.2]]),o(c,t,0,0,0,7.65,7,8.7),s(c,0);let l=n(c);r(l,6321795,0,-4.7,4,13,4.5,26,2),o(l,Di,0,-1,4,6.8,5.6,13.5);for(let u of[6,8,10])r(l,11188933,0,4.5-(u-6)*.24,u,8,.55,.7);return s(l,0),a.position.set(e*10.2,83,0),c.position.y=-40,l.position.y=-36,l.rotation.y=.09*e,(u,d,h)=>{let f=e*(3+21*u),p=76-h-Math.max(0,e*d)*11,m=Math.acos(Oe((f*f+p*p-1600-1296)/2880,-1,1));a.rotation.x=Math.atan2(-f,p)-Math.atan2(36*Math.sin(m),40+36*Math.cos(m)),c.rotation.x=m,l.rotation.x=-m-a.rotation.x}}function Pl(i,e,t,n,r,s=-.91,o="vault"){let{group:a,box:c,cyl:l,mesh:u,batchMarks:d}=e,h=a(i),f=a(h),p=a(h);h.name="staff-"+o;let m=o==="office",g=m||o==="planning",x=m?Sr:2705238,v=m?Di:r;function b(w,F,B,J,q,U,V,ne){let ze=u(w,"sphere",U<6?[1,8,6]:[1,14,9],F,B,J,q);return ze.scale.set(U,V,ne),ze}let{skin:y,hair:_,height:S,expression:R}=oh(h,p,o,e,b);function P(w,F,B,J,q,U=y){let V=new M(...B).sub(new M(...F)),ne=new M(...F).addScaledVector(V,.5);u(w,"cyl",[q,J,V.length(),12],U,...ne.toArray()).quaternion.setFromUnitVectors(new M(0,1,0),V.normalize())}let D=[],N=[];xi(f,v,[[m?68:79,1,1],[m?69:80,23,16.7],[86,22.5,16],[88,21.5,14],[96,19,12.7],[108,17.6,12],[122,21,14],[130,22,12],[135,21,11],[140,7,7],[141,1,1]],void 0,20),xi(f,y,[[129,.3,.3,0,13],[135,5.4,3,0,9.3],[138,6.5,5,0,4.6],[141,5.4,5.9,0,1],[147,5,5.2],[150,5.7,5.5]],"skin"),xi(f,m?r:Sr,[[125,.5,.6,0,13.4],[130,4.1,1.6,0,12],[133,5.4,1.8,0,10.9],[135,6.5,1.5,0,9.8],[138,6.4,2.4,0,6.2]]);for(let w of[-1,1]){D.push(l1(h,w,x,e,b));let F=[w*24,105,g?6:0],B=g?[w*15,106,26]:[w*22,83,5],J=g?f:a(h);P(J,[w*21,128,0],F,6,4.5,m?Di:y),b(J,m?Di:y,...F,4.8,4.8,4.8),P(J,F,B,4.7,3.2,m?Di:y);let q=a(J,...B);q.rotation.x=g?-1.18:-.15,q.rotation.z=g?-w*.51:w*.08,b(q,y,0,-3.1,0,2.85,5.4,3.65),b(q,y,-w*2,-3.8,2.6,1.6,3.36,1.52).rotation.x=-.4;for(let V=0;V<4;V++)b(q,y,-w*.75,-7.1,V*1.56-2.4,1.48,3.9-Math.abs(V-2)*.58,1);if(w===1&&(P(J,F.map((V,ne)=>.16*V+.84*B[ne]),B,3.78,3.65,Sr),c(J,xf,B[0]+w*3.45,B[1]+1.8,B[2],1.5,4,4,.6)),!g){d(J,0);for(let V of J.children)V.position.y=-128;J.position.y=128,N.push(J)}xi(f,v,[[114,7.2,7.8,w*23,1],[116,7.4,8,w*23,1],[129,8,9,w*21],[135,6,7,w*20],[137,1,1,w*18]]);let U=m?13688548:Sr;P(f,[0,125,13.9],[w*6,135,11.2],m?1.6:.9,m?2.1:1,U),P(f,[w*6,135,11.2],[w*6.3,139,4.9],m?2.1:1,m?2.1:1,U),m&&(P(f,[0,108,12.6],[w*9,134,11],1,2.9,14937071),c(f,13688548,w*.45,91,13.6,.61,40,.8)),c(f,v,w*10,94,11,12,13,2,1).rotation.y=w*.35,c(f,m?11978186:x,w*10,100,12,12,.81,1).rotation.y=w*.35}if(g){let w=a(f,0,111,27);w.rotation.x=.42,c(w,xf,0,0,0,29,19,2,1),c(w,5466230,0,0,1,27,17,1),c(w,Di,0,0,1.6,4.8,3,.2),l(w,xf,-11,6.5,1.65,1,.4,"z")}let G=a(f,-10,119,12.75);G.rotation.y=-.34,c(G,Di,0,0,0,7,9,.8,.35),c(G,15313994,0,3,.48,7,1.7,.3),c(G,Sr,0,4.8,.5,1.55,2,.6),b(G,x,0,-.6,.44,1.15,1.37,.22),c(G,Sr,0,-3,.44,4,.42,.2);for(let w=0;w<2;w++)l(f,w?Sr:13291226,9+w*2,122,12,.55,10);c(f,v,10,115,12,9,10,2,1).rotation.y=.32,d(f,0);let W=h.children.slice(),z=a(h);if(z.name="distant-"+o,z.visible=!1,o!=="vault"){xi(z,v,[[m?69:80,22,15],[107,18,13],[131,24,13],[140,6,7]],void 0,8),b(z,y,0,156,0,9,11,10),b(z,_,0,164,-2,10.6,8,11),l(z,y,0,144,0,5.6,10),g&&(c(z,Sr,0,111,26,29,18,3).rotation.x=.42);for(let w of[-1,1]){let F=w*10;P(z,[F,9,w*3],[F,83,0],7.6,10,x),c(z,Di,F,5,4+3*w,13,9,26),P(z,[w*21,132,0],[w*24,114,1],8,7,v);let B=[w*24,105,g?6:0];P(z,[w*23,115,0],B,6,5,m?Di:y),P(z,B,g?[w*14,106,26]:[w*22,77,5],5,4,m?Di:y)}d(z,0)}h.traverse(w=>{w.isMesh&&w.userData.c===y&&(w.userData.tag="skin")}),h.position.set(t,ge,n),h.rotation.y=s;let E=new M;return h.userData.lookAtVisitor=(w,F,B)=>{let J=B?.id===o,q=F?.phase??0,U=F?.travel!=null&&!F.arrived?1:fp(Math.min(1,5*q,5*(1-q))),V=fp(Oe((q-.2)/.6,0,1)),ne=F?.travel!=null?F.travel*Math.PI/57:2*Math.PI*V,ze=!!F&&!(F.blocked||F.arrived||J);E.copy(w).sub(h.position);let ot=E.length(),me=o!=="vault"&&!F&&!J&&ot>640;if(me!==z.visible){z.visible=me;for(let H of W)H.visible=!me}if(me){h.rotation.y=s,h.position.y=ge,h.updateMatrixWorld();return}let C=ze?Math.sin(ne):0,k=ze?Math.cos(ne)*(F.travel!=null?1:Math.sin(V*Math.PI)**.5):0,ae=.6+3.6*C*C;h.position.y=ge-ae*S;for(let H of D)H(C,k,ae);let Z=F?.travel!=null?F.heading:s+U*up((F?.heading??s)-s);E.y=w.y-h.position.y;let Q=up(Math.atan2(E.x,E.z)-Z),K=J?1:(1-U)*Oe((420-ot)/160,0,1)*Oe(2.3-Math.abs(Q),0,1),Y=Oe(Q,-.75,.75)*K;h.rotation.y=Z+(J?Q-Y*.45:0);let oe=J?B.progress:1,le=Math.sin(oe*Math.PI)**2,re=Oe(1-Math.abs(oe-.31)*11,0,1);R(ot,re);for(let H=0;H<N.length;H++)N[H].rotation.x=(H?1:-1)*C*.26-(H?.22:.06)*le;f.rotation.y=C*(g?.05:.1),f.rotation.x=g?-.055*le:0,f.position.z=g?6*le:0,f.position.x=1.1*C,p.rotation.y=Y*(J?.45:1),p.rotation.x=(g?.32:0)*(1-K)+.135*le+K*Math.atan2(157*S-E.y,Math.max(50,Math.hypot(E.x,E.z))),p.rotation.z=-.028*K-.05*le,h.updateMatrixWorld()},h}var ni=15134703,Fi=2176587,Gn=14858635,hp=7967128,wr=2262655;function c1(i,e){let t=127,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r=new M(0,1,0),s=7819579;function o(f,p,m,g){let x=p.clone().sub(f),v=p.clone().lerp(f,.5);e(i,"cyl",[g,m,x.length()+1,7,1,!0],s,v.x,v.y,v.z).quaternion.setFromUnitVectors(r,x.normalize())}let a=[2318154,3768406,6530652,10405477],c=a.map(()=>[]);function l(f,p,m,g){for(let x=0;x<m;x++){let v=p+2.4*x,b=n()*g*.96,y=n()-.4,_=f.clone().add(new M(b*Math.sin(v),y*g,b*Math.cos(v))),S=v+n()*.9,R=n()*.96-.26,P=new M(Math.sin(S),R,Math.cos(S)).multiplyScalar(g*(.65+.43*n())),D=new M(Math.cos(S),n()*.75,-Math.sin(S)).multiplyScalar(g*.37),N=_.clone().addScaledVector(P,.44),G=_.clone().add(P),W=N.clone().add(D),z=N.clone().sub(D),E=Math.min(3,Math.floor(2.6*n()+y+.42)),w=c[E];for(let F of[_,W,z,W,G,z,_,z,W,W,z,G])w.push(F.x,F.y,F.z)}}let u=new M(0,73,0),d=new M(-7,161,5),h=new M(8,253,-7);o(u,d,13,9),o(d,h,9,4);for(let f=0;f<12;f++){let p=2.4*f,m=101-f*4+n()*16,g=d.clone().lerp(h,f/12),x=new M(m*Math.cos(p),212+f*9+n()*18,m*Math.sin(p)),v=x.clone().lerp(g,.47);v.y-=10,o(g,v,5,3),o(v,x,3,1.2);for(let b=-1;b<=1;b++){let y=p+b*1.38,_=x.clone().add(new M(32*Math.cos(y),12+n()*24,32*Math.sin(y)));o(x,_,1.6,.6),l(_,y,28,22)}}for(let f=0;f<27;f++){let p=2.4*f;l(new M(54*Math.cos(p),88,54*Math.sin(p)),p,7,18)}c.forEach((f,p)=>{let m=new gt;m.setAttribute("position",new Ye(f,3)),m.computeVertexNormals();let g=new Lt(m,null);g.userData={c:a[p],tag:"foliage"},i.add(g)})}function u1(i,{group:e,box:t,cyl:n,mesh:r,batchMarks:s}){let o=e(i),a=un.radius;n(o,Fi,0,17,0,a-16,34),n(o,Gn,0,38,0,a,10),n(o,ni,0,57,0,94,32,"y",101),n(o,5457468,0,74,0,94,3),c1(o,r);for(let c=0;c<48;c++){let l=e(o);l.rotation.y=c*Math.PI/24,t(l,7819579,124,43,0,55,.22,.65)}s(o,0),o.userData.shadowArea="atrium",o.position.set(un.x,ge,un.z)}function dp(i,{box:e,group:t},n,r,s,o){let a=t(i,n,ge,r);a.rotation.y=o,e(a,Fi,0,15,0,s*64,30,59),e(a,Gn,0,31,0,s*64+4,7,65);for(let c=0;c<s;c++){let l=64*(c-(s-1)/2);e(a,wr,l,42,4,63,16,58),e(a,5285528,l,48,4,63,2,59),e(a,5285528,l,67,-24,63,65,15).rotation.x=-.09,e(a,wr,l,68,-15,54,2,2)}for(let c of[-1,1])e(a,Gn,c*(s*32+3),46,0,6,33,65)}function pp(i,e,t,n){let{group:r,box:s,batchMarks:o}=n,a=r(e);s(i,13885146,1940,ge-.9,-1665,2530,2,1840,0,"floor"),s(a,ni,1020,202,-1035,690,8,580),s(a,ni,675,35,-1035,10,330,580),s(a,ni,1020,35,-1318,690,330,4),s(a,ni,1765,35,-751,1520,330,10),s(a,wr,1765,-86,-758,1520,86,6),s(a,Gn,1765,-42,-763,1520,6,12);let c=r(t);for(let m of[-1760,-890]){s(c,ni,2525,35,m,10,330,290),s(c,wr,2518,-86,m,6,86,290),s(c,Gn,2513,-42,m,9,6,290);for(let g=-11;g<=11;g++)s(c,Gn,2517,76,m+g*11,8,229,6)}dp(a,n,991,-1276,6,0),Li(e,n,1123,37,-1316,0,288),dp(c,n,1945,-802,10,Math.PI);for(let m=-3;m<=3;m++){let g=1945+145*m;s(c,hp,g,57,-758,145,194,6),s(c,12051707,g,57,-763,137,186,5,0,"daylight"),s(c,14742779,g,30,-766,137,124,3,0,"daylight");for(let x=0;x<6;x++){let v=22+(x*29+m*37+125)%52;s(c,x%2?10206674:12113119,g+x*22.5-56,-35+v/2,-769,22.5,v,3,0,"daylight")}s(c,ni,g,88,-772,141,5,4),s(c,Gn,g,-36,-775,145,5,17)}let l=r(c,un.x,0,un.z);s(l,13036281,0,328,0,1160,8,1160,0,"daylight");for(let m of[-1,1]){s(l,ni,m*580,261,0,10,130,1160),s(l,ni,0,261,m*580,1160,130,10),s(l,Fi,m*565,201,0,32,15,1160),s(l,Fi,0,201,m*565,1160,15,32),s(l,16772296,m*548,201,0,5,6,1100,0,"fixture"),s(l,16772296,0,201,m*548,1100,6,5,0,"fixture");for(let g=-10;g<=10;g++)s(l,Gn,m*570,266,g*54,14,115,12),s(l,Gn,g*54,266,m*570,12,115,14)}for(let m=-4;m<=4;m++)s(l,Gn,136*m,306,0,18,38,1160),s(l,ni,0,319,136*m,1160,8,8),s(l,16774363,136*m,286,0,7,3,1070,0,"fixture");for(let m=0;m<8;m++)s(a,Gn,712+m*86,187,-1035,13,22,580),s(a,16774363,712+m*86,174,-1035,8,4,548,0,"fixture");for(let m of[-1,1]){let g=r(c,1945+m*386,0,-930);for(let x=-1;x<=1;x++){let v=x*49,b=156+x*18;s(g,Fi,v,(b+285)/2,0,2,285-b,2),n.mesh(g,"cyl",[8,19,24,20,1,!0],Gn,v,b,0),n.mesh(g,"cyl",[17,17,3,20],16774363,v,b-12,0,"fixture")}}let u=(m,g,x,v)=>s(a,wr,m,ge+.26,g,x,.18,v);u(813,-870,6,250),u(1524,-995,1428,6),u(1945,-1615,1160,6);for(let m of[1655,2235])u(m,-1450,6,904);u(2380,-1325,290,6);let d=r(a,844,44,-1312);d.rotation.y=Math.PI/2,s(d,Fi,0,0,0,9,112,228),s(d,wr,-6,48,0,3,8,228),bt(d,[["ATRIUM  >",-6,15,0,3.3],["04 TO 07",-6,-24,0,2.1]]),s(a,Fi,1359,128,-1035,9,52,261),bt(a,[["< 01 TO 03",1365,128,-1035,3.2,-1]]),o(a,0),o(c,0),u1(t,n);let h=f1(e,n),f=c.children.filter(m=>[13036281,12051707,14742779].includes(m.userData.c)),p=f.map(m=>m.userData.c);return(m=480)=>{h(m);let g=m>=930,x=m<570;f.forEach((v,b)=>{let y=p[b]===13036281;v.userData.c=g?y?16764062:16636098:x?y?16180683:12836592:p[b]})}}function f1(i,{group:e,box:t,cyl:n,batchMarks:r}){let s=e(i,1190,44,-769);s.rotation.y=Math.PI;let o=e(s);t(o,Fi,0,0,0,253,148,7),t(o,Gn,-48,-13,5,138,98,4);for(let h=0;h<3;h++){let f=-92+h*44;t(o,ni,f,-13,9,38,74,2),t(o,wr,f,12,11,29,8,2);for(let p=0;p<5;p++)t(o,hp,f,-1-p*8,11,29,2,2)}let a=e(o,-48,53,5);a.rotation.y=Math.PI/2,bt(a,[["ROUNDS",0,0,0,3]]),n(o,ni,72,0,7,45,6,"z");for(let h=0;h<12;h++){let f=e(o,72,0,11);f.rotation.z=h*Math.PI/6,t(f,Fi,0,38,0,2,7,1)}r(o,0);function c(h,f,p){let m=e(s,72,0,p);return t(m,f,0,h/2,0,4,h,2),m}let l=c(23,Fi,13),u=c(34,wr,16);l.name="round-hour",u.name="round-minute";let d;return(h=480)=>{h!==d&&(d=h,l.rotation.z=-h*Math.PI/360,u.rotation.z=-h*Math.PI/30,l.updateMatrixWorld(!0),u.updateMatrixWorld(!0))}}var Ft=15134703,wt=2176587,Wn=14858635,Ct=7967128,ts=927287;function d1(i,{box:e,cyl:t,group:n,batchMarks:r,display:s},{id:o,color:a}){let c,l=n(i);l.userData.shadowArea=o,e(l,wt,585,-87,0,96,84,256),e(l,o==="planning"?Ct:o==="dosimetry"?Ft:Wn,579,-50,0,110,7,266);for(let u of[-89,89]){for(let h=0;h<3;h++)h===0&&u===89||(e(l,Ft,536,-68-h*24,u,4,22,66),e(l,Ct,533,-62-h*24,u,3,3,22));e(l,Ct,578,-45,u,30,3,45),e(l,wt,584,-31,u,5,28,10);let d=o==="planning";if(e(l,wt,576,-3,u,7,d?69:49,d?114:78),e(l,ts,572,-3,u,2,d?64:44,d?108:72),o==="planning"){for(let f=-3;f<=3;f++)e(l,wt,571,-3+8*f,u,1,.75,102),e(l,wt,571,-3,u+12*f,1,58,.75);t(l,Ct,570,-4,u+4,15,1,"x"),t(l,ts,569,-4,u+4,13,1,"x");let h=n(l,568,-4,u);h.rotation.x=u>0?Math.PI/3:0;for(let f of[-1,1])e(h,8451547,0,12*f,0,1,1,28),e(h,8451547,0,0,14*f,1,25,1);e(l,Wn,567,-4,u,1,1,50),e(l,Wn,567,-4,u,1,34,1)}else if(o==="dosimetry"&&u<0){bt(i,[["CHARGE",570,10,u,1.15],["nC",570,-18,u,1]]);let h=n(i,570,-20,u);h.rotation.y=-Math.PI/2,h.scale.setScalar(3);let f=s(h);c=p=>f(p.lastCharge)}else if(e(l,a,570,14,u,2,4,68),o==="office")for(let h=0;h<4;h++)e(l,h===0?Wn:6540481,570,6-8*h,u-28,1,5,5),e(l,Ct,570,6-8*h,u-1-3*h,1,3,40-6*h);else for(let h=0;h<11;h++){let f=6+20*Math.sin((h+1)*.25);e(l,h===4?Wn:6540481,570,-21+f*.5,u-29+5.8*h,1,f,4)}}e(l,Ct,544,-45,37,18,1,15),e(l,ts,544,-43,37,10,4,6,1),e(l,Ft,553,-45,-86,28,2,22);for(let u=0;u<6;u++)e(l,wt,543+4*u,-43,-96,1,3,3),e(l,Ct,543+4*u,-43,-85,.45,.5,13);e(l,wt,511,-83,-45,40,7,45,2),e(l,a,490,-64,-45,6,49,45,2),t(l,Ct,511,-105,-45,4,38);for(let u of[-1,1]){e(l,wt,511,-121,-45+u*10,37,4,5);for(let d of[-1,1])t(l,ts,511+d*16,-125,-45+u*10,4,4,"z")}e(l,wt,544,-45,0,19,3,55);for(let u=-2;u<=2;u++)e(l,Ct,544+u*3,-43,0,2,1,51);e(l,Ct,605,-39,0,42,15,53),e(l,ts,583,-39,-6,3,10,33);for(let u=0;u<3;u++)e(l,a,581,-39,14+u*4,2,4,2);if(o==="office")for(let u of[-1,1]){let d=n(l,548,-43,u<0?-49:69);d.rotation.y=u*.12,e(d,wt,0,0,0,27,6,32),e(d,Ft,0,3,0,24,2,29),e(d,a,8,4,0,3,1,26);for(let h=0;h<4;h++)e(d,Ct,4-h*3,4,0,1,1,23)}if(e(l,wt,609,7,-125,4,108,4),e(l,Ft,579,60,-125,65,6,12),e(l,16774868,579,56,-125,60,2,10,0,"fixture"),o==="dosimetry")for(let u=0;u<2;u++){let d=-22+20*u;e(l,Ft,604,d,0,42,19,58),e(l,wt,582,d,-7,2,12,34),t(l,Ct,580,d,18,6,8,"x");for(let h=0;h<4;h++)t(l,h%2?ts:a,580,d,-19+h*8,2,5,"x")}e(l,Ct,525,-54,0,3,3,259);for(let u of[-1,1])t(l,ts,622,-46,u*109,4,1),e(l,Ct,506,-75,-45+u*24,4,19,3),e(l,wt,511,-65,-45+u*24,27,4,6);t(l,a,589,-40,110,5,13);for(let u=-1;u<=1;u++)e(l,u?wt:Ft,589,-31,110+u*2,1,16,1).rotation.x=.18*u;return r(l,0),c}function h1(i,e,t,n){let{group:r,box:s,batchMarks:o}=e,a=r(i,t.x,0,t.z);a.rotation.y=Math.atan2(-t.dz,t.dx),a.name=t.id;let c=r(a),l=r(c),u=r(a),d=new On().setFromCenterAndSize(new M(t.x,-10,t.z),new M(t.dx?26:232,250,t.dz?26:232)),{color:h,sign:f}=t;s(l,Ft,340,35,-290,680,330,8),s(l,Ft,340,35,284,680,330,2),s(l,10337727,340,-90,282,680,80,2),s(l,Ft,680,35,0,8,330,580);for(let y of[-1,1])s(l,Wn,340,-48,y*279,680,6,5),s(l,wt,340,-122,y*279,680,12,6),s(l,Ct,340,174,y*279,680,9,6),s(l,16774111,340,176,y*275,680,5,3,0,"fixture");s(l,10337727,340,-90,-284,680,80,6),s(l,Ft,340,202,0,680,8,580);for(let y of[-1,1])s(u,Ft,0,35,y*201,10,330,180),s(u,10074810,0,-90,y*201,13,80,180),s(u,wt,0,-122,y*201,14,14,180),s(u,h,0,-9,y*111,19,241,9);s(u,Ft,0,154,0,10,91,222),s(u,wt,0,107,0,19,10,231),s(u,h,0,132,0,15,33,230),s(u,wt,-16,156,0,28,6,252),s(u,16773075,-20,152,0,11,2,210,0,"fixture");for(let y of[-1,1])s(u,wt,-7,-42,y*202,5,8,168),s(u,h,-9,-41,y*202,4,4,164);o(u,0);for(let y of[110,340,570])for(let _ of[-175,0,175])s(l,Ct,y,196,_,115,4,58),s(l,16776694,y,193,_,110,3,54,0,"fixture");for(let y=-2;y<=2;y++)s(l,12898512,340,197,116*y,680,2,1),s(l,12898512,340+136*y,197,0,1,2,580);if(t.id!=="simulation")for(let y of[-1,1]){let _=y*223;s(l,Ct,673,44,_,7,196,89),s(l,13429498,668,44,_,4,188,82,0,"daylight"),s(l,15398647,666,2,_,2,104,82,0,"daylight");for(let S=0;S<7;S++){let R=19+(S*19+y*7+17)%46;s(l,S%2?11389916:12704226,664,-49+R/2,_-34+S*11,2,R,11,0,"daylight")}s(l,Ft,662,53,_,3,4,83),s(l,Ft,661,42,_,4,185,3);for(let S=0;S<5;S++)s(l,Ft,662,136-S*9,_,7,5,82);s(l,Wn,661,-53,_,25,6,94)}s(l,Wn,331,31,278,201,110,5),s(l,wt,331,31,274,194,103,4);for(let y=0;y<4;y++){let _=262+y*46,S=31+y%2*8;s(l,Ft,_,S,271,39,57,1),s(l,h,_,S+21,270,31,5,1);for(let R=0;R<4;R++)s(l,Ct,_-R,S+9-R*7,270,29-R*2,1.5,1);s(l,Wn,_,S+28,269,9,5,2)}s(l,Ct,331,-25,273,205,4,13);let p=t.id==="simulation"||t.id==="dosimetry"?154:107;if(t.id==="planning"){s(l,wt,672,30,0,6,320,350);for(let y=-7;y<=7;y++)s(l,Ct,668,30,y*22,2,320,1);s(l,15071743,664,74,0,4,4,308,0,"fixture")}else if(t.id==="dosimetry"){s(l,Ct,672,30,0,6,320,350);for(let y=0;y<2;y++){s(l,Ft,640,12+y*49,0,62,5,315);for(let _=0;_<7;_++){let S=_*44-132,R=29+y*49;s(l,wt,643,R,S,53,30,41),s(l,Ft,616,R,S,2,9,25),s(l,h,615,R,S-9,2,9,7)}}}else Rl(l,s,674,0,350);s(l,h,665,p,0,6,40,308),s(l,Wn,225,-32,-258,176,194,46);let m=r(c);m.name=t.id+"-books";for(let y of[-1,1])s(l,Wn,225+y*86,-32,-227,4,194,22),s(l,Wn,225,-32+y*95,-227,174,4,22);for(let y=0;y<4;y++){let _=-102+y*46;s(m,wt,225,_,-234,167,40,3);for(let S=0;S<15;S++){let R=22+(y*3+S*7)%16;S%6!==5&&(s(m,[Ct,Ft,h,Wn][(y+S)%4],149+S*11,_-20+R/2,-229,10,R,11),s(m,Ft,149+S*11,_-10,-223,6,3,2))}}o(m,0),o(l,0),bt(a,[[f,-8,132,0,2.6]]),bt(c,[[f,661,p,0,3.2]]);let g=r(c);g.name=t.id+"-contents",ks(g,e,607,218),Li(g,e,494,38,-281,0,265);let x;if(t.id==="simulation"){let y=dh(g,e);x=_=>y(_.simulation)}else x=d1(g,e,t);let v=Qd(a,c,e,t),b=n(g,e,Rn(0),Pn(0),h,-.91,t.id);return{room:a,inside:c,doorway:d,contents:g,colleague:b,update:x,fittings:v,books:m}}function mp(i,e,t){let n=e.group(i),r=e.group(n),s=e.group(n);s.name="atrium-court";let o=pp(n,r,s,e),a=Tt.map(l=>h1(n,e,l,t)),c=new M;return(l,u,d)=>{let h=l.z<-265?-520:-225;if(n.visible=l.z<-745||l.x<1005||(l.x-1005)*(h- -745)<=(l.z-h)*330,!n.visible)return;let f=Hn(l.x,l.z),p=g=>u.routes?.doorFraction(g)===0,m=f&&(p(f.id)||d&&!d.intersectsBox(a[f.index].doorway));r.visible=!m,r.visible&&o(u.shiftMinutes),s.visible=!m&&(l.z<-745||(1005-l.x)*580>=(l.z- -745)*360);for(let g=0;g<a.length;g++){let{u:x,v}=Ci(Tt[g],l.x,l.z),{room:b,inside:y,doorway:_,contents:S,colleague:R,update:P,fittings:D,books:N}=a[g],G=u.routes?.visit,W=G?.home===b.name,z=W?n:S;if(R.parent!==z&&z.add(R),W){let w=Hn(G.x,G.z);R.visible=!m||w===f,R.position.set(G.x,ge,G.z),R.userData.lookAtVisitor(l,G,u.routes?.greeting)}else R.visible=!0;if(b.visible=s.visible||f===Tt[g],!b.visible||(D(u.routes),N.visible=!!u.routes?.cabinets.has(b.name),y.visible=f===Tt[g]||!p(b.name)&&(!d||d.intersectsBox(_)),!y.visible))continue;let E=116+(116+580/2)*Math.max(0,-x)/250;if(S.visible=Math.abs(v)<=(x>=0?580/2:E),S.visible&&P?.(u),S.visible&&!W){let w=u.routes?.position(b.name)??0,F=u.routes?.trip;R.position.set(Rn(w),ge,Pn(w)),R.userData.lookAtVisitor(c.set(x,l.y,v),F?.room===b.name?F:null,u.routes?.greeting)}}return m}}var et=1584192,Xn=793643,Ln=5203577,tr=8625069,ii=14872306,Ui=14871528,_n=1215894,Bs=5435343,ki=14721098,Us=4423343,vi=-90,Qe=215,vf=65,No=745;function gp(i,e){let{group:t,box:n,batchMarks:r,phantom:s,display:o,cyl:a}=e,c=t(i,fn,0,Et);n(c,13162197,855,ge-.9,110.5,900,2,1051,0,"floor");let l=t(c);n(l,15069167,855,202,110.5,900,8,1051);let u=mp(i,e,Pl),d=vn(),h=Pl(c,e,d.x-fn,d.z-Et,5729702,-2.85,"control"),f=new M;n(l,Ui,1085,35,-415,680,330,8),n(l,9812154,1085,-89,-415,680,81,12);for(let E of[636])n(l,Ui,855,35,E,900,330,8),n(l,9812154,855,-89,E,900,81,12),n(l,_n,855,-49,E,900,5,13),n(l,et,855,ge+6,E,900,12,14);n(l,Ui,1305,35,110.5,8,330,1051),n(l,Ui,1025,35,vf,560,330,9),n(l,10534080,1025,-90,vf,560,80,14),n(l,ii,1025,-48,vf,560,4,15);function p(E,w,F){let B=(w+F)/2,J=F-w;n(l,Ui,E,35,B,8,330,J),n(l,9156025,E,-89,B,10,81,J),n(l,ii,E,-48,B,13,5,J),n(l,et,E,-124,B,14,11,J),n(l,Ln,E,174,B,10,11,J)}p(416,-415,127.5),p(416,297.5,636),p(No,-415,-190),p(No,10,115),p(No,315,636);for(let[E,w,F,B]of[[416,212.5,170,_n],[No,vi,200,ki],[No,Qe,200,Us]]){n(l,Ui,E,147,w,8,106,F),n(l,et,E,96,w,14,10,F+14),n(l,B,E,116,w,14,25,F+14);for(let J of[-1,1])n(l,et,E,-18,w+J*F/2,14,222,9),n(l,B,E,-18,w+J*F/2,15,222,3)}n(l,et,738,24,61,7,93,99),n(l,et,738,90,61,7,31,99),n(l,1410174,734,90,19,2,18,6),n(l,1410174,553,ge+.22,-254,6,.18,322);for(let[E,w]of[[52,ki],[24,Us],[-4,_n]])n(l,w,734,E,19,2,18,6);for(let[E,w,F]of[[547,vi,ki],[580,Qe,Us]])n(l,F,E,ge+.22,(w+164)/2,6,.18,Math.abs(w-164)+6),n(l,F,(E+928)/2,ge+.22,w,928-E,.18,6),n(l,F,925,ge+.22,w,5,.18,38);n(l,_n,492,ge+.22,187,174,.18,6);for(let E=0;E<8;E++){let w=-350+E*133;n(l,tr,855,197,w,900,2,1.2);for(let F of[575,882,1163])n(l,tr,F,196,w,67,4,84),n(l,16777215,F,193,w,62,3,78,0,"fixture")}for(let E of[450,705,982,1240])n(l,tr,E,197,110,1.2,2,1051);Rl(l,n,1295,477,260);for(let E=0;E<4;E++){let w=840+E*115;n(l,14861988,w,-86,603,114,83,52),n(l,ii,w,-43,602,115,4,56);for(let F of[-1,1])n(l,13015150,w+F*28,-86,576,55,79,2),n(l,et,w+F*7,-68,574,2,15,3)}r(l,0),Li(c,e,1010,49,626,Math.PI,335);let m=t(c);n(m,et,751,42,459,4,97,178),n(m,12094564,754,42,459,3,91,172);for(let[E,w]of[ii,16772538,13430258,ii].entries()){let F=399+E*40,B=E%2?49:36;n(m,w,756,B,F,1,48,33),n(m,_n,757,B+17,F,1,4,27);for(let J=0;J<5;J++)n(m,tr,757,B+9-J*5,F+J%2*3,1,1,26-J%2*6);n(m,et,758,B+24,F,3,5,7)}r(m,0),Li(c,e,1138,54,-404,0,195),Li(c,e,570,27,624,Math.PI,236),ks(c,e,1243,558),ks(c,e,476,570),ks(c,e,1248,-355),bt(c,[["< 04 TO 07",733,90,66,1.28],["02  STORAGE",737,116,vi,1.86],["03  CONTROL",737,116,Qe,1.86],["< STORAGE",733,52,67,1.35],["CONTROL >",733,24,67,1.35],["01 VAULT",733,-4,67,1.35]]);let g=t(c,260,0,0),x=t(g);for(let E of[-181,vi,1]){n(x,3690594,1031,2,E,12,259,89);for(let w of[-109,-64,-18,43,99])if(n(x,tr,997,w,E,77,4,88),n(x,et,957,w,E,3,5,88),w===-109)for(let F of[-20,20])n(x,w===43?4217193:Ln,995,w+18,E+F,55,31,37),n(x,et,967,w+23,E+F,2,3,37),n(x,ii,966,w+11,E+F,1,7,18),n(x,w===43?ki:_n,965,w+11,E+F-5,1,7,6),n(x,Xn,966,w+22,E+F,2,5,12);for(let w of[-1,1])n(x,et,958,-13,E+w*43,5,232,4)}n(x,et,1011,11,vi,6,56,80),n(x,_n,1007,14,vi,3,2,77),n(x,ki,957,-18,vi,4,9,82),n(x,Xn,983,-15.5,vi,31,2,36),n(x,ki,983,-14.4,vi,17,.5,17),n(x,ii,972,40,vi,26,2,69);for(let E of[550,631,712]){n(x,tr,E,-9,-378,78,240,66);for(let w of[-345,-342])n(x,w===-345?et:Ln,E,-10,w,76,232,4);n(x,ii,E,59,-339,49,12,2),n(x,Xn,E+26,-14,-338,4,30,4);for(let w=0;w<4;w++)n(x,et,E,-73-w*6,-339,45,2,2)}let v=[["BB  01",1005,26,vi,1.63]],b={};for(let[E,{y:w,z:F,code:B}]of Object.entries(Dt)){let J=b[E]=t(g,983,w+4,F);J.name="bay-"+E;let q=w===43?_n:w===-18?ki:Us;if(n(x,q,955,w,F,3,9,80),E==="bb"){s(J);continue}let U=E==="water"?39:w===43?25:22,V=E==="slabs"||E==="water"?60:48;n(J,Ln,10,U/2-2,0,51,U,V),n(J,et,-16,U*.62,0,2,3,V),n(J,Xn,-17,U*.62,0,2,6,14);for(let ne of[-1,1])n(J,ii,-17,U*.62,ne*(V/2-6),2,7,4);n(J,q,-16,U*.24,0,2,4,V-8),r(J,0),v.push([B,953,w,F,.97])}r(x,0),bt(g,v);let y=t(c,260,0,0);n(y,3298917,1036,12,Qe,10,285,280);for(let E=-6;E<=6;E++)n(y,6194834,1030,12,Qe+E*21,2,282,1);n(y,Us,1028,85,Qe,3,21,279),r(y,0);let _=t(c,1880,0,600);_.rotation.y=Math.PI;let S=t(_);S.userData.shadowArea="control",n(S,et,980,-57,Qe,105,8,218),n(S,ii,978,-52,Qe,106,4,220);for(let E of[-1,1]){let w=Qe+E*84;n(S,Ln,985,-95,w,86,68,48);for(let F=0;F<3;F++)n(S,tr,941,-73-F*22,w,2,20,46),n(S,Xn,939,-67-F*22,w,2,3,22)}for(let[E,w]of[[Qe,102],[Qe-88,65]])n(S,et,985,-34,E,6,34,9),n(S,et,980,-48,E,27,3,42),n(S,Xn,973,0,E,9,66,w),n(S,1323841,968,0,E,2,59,w-6),n(S,_n,966,17,E,2,2,w-7);for(let E=0;E<5;E++)n(S,Ln,966,6-E*6,Qe-89,2,2,44),n(S,Us,964,6-E*6,Qe-97+E*2,2,2,28+E*4);n(S,et,945,-48,Qe,21,3,60);for(let E=0;E<5;E++)for(let w=0;w<13;w++)n(S,E===4?tr:Ln,937+E*3.7,-46,Qe-25+w*4.1,3,1.5,3.5);n(S,Ln,945,-48,Qe+47,22,2,21),n(S,ii,945,-45,Qe+47,11,4,7),n(S,et,957,-42,Qe+82,38,16,34),n(S,Ln,957,-32,Qe+82,37,4,32),n(S,Xn,954,-29,Qe+82,23,3,19),r(S,0),bt(y,[["03  CONTROL",1026,85,Qe,2]]),bt(_,[["DOOR",964,23,Qe-88,1.15]]);let R=bt(_,[["LASER   MM",964,23,Qe,1.1]]),P=bt(_,[["DEPTH   CM",964,23,Qe,1.1]]),D=n(_,Ln,954,-26,Qe+82,17,4,13,0,"lit");a(_,16761937,957,-29,Qe+70,5,1);let N=a(_,16201539,957,-26,Qe+70,3.6,4,"y",4,"lit"),G=n(_,Bs,964,10,Qe-88,2,5,43,0,"lit"),W=t(_,964,-20,Qe);W.rotation.y=-Math.PI/2,W.scale.setScalar(3);let z=o(W);return(E,w,F,B,J)=>{let q=u(B,F,J);if(c.visible=!q&&Hn(B.x,B.z)?.id!=="office"&&(B.x<=1365||(B.x-675)*580>=(-745-B.z)*690),!c.visible)return;let U=vn(F.routes?.control);h.position.set(U.x-fn,ge,U.z-Et);let V=F.routes?.trip;h.userData.lookAtVisitor(f.copy(B).sub(c.position),V?.room==="control"?V:null,F.routes?.greeting);for(let ne in b)b[ne].visible=ei(E,ne)==="shelf";G.userData.c=w?ki:Bs,D.userData.c=F.beamOn?16730169:F.enabled?ki:Ln,N.position.y=F.consoleStop?-28:-26,N.updateMatrixWorld(),R.visible=!F.water,P.visible=!!F.water,z(F.reading)}}function xp(i,{group:e,box:t,batchMarks:n}){let r=e(i),s=e(i);t(r,12768469,537,ge-.9,45,270,2,548,0,"floor");let o=e(r);t(o,15003631,537,202,45,270,8,548);for(let x of[-227,316])t(o,Ui,536,35,x,267,330,6),t(o,9746875,536,-91,x,267,80,9),t(o,_n,536,-48,x,267,6,10),t(o,et,536,-124,x,267,11,11);for(let[x,v,b]of[[411,-227,127.5],[411,297.5,316],[660,-227,-202.5],[660,-32.5,316]]){let y=(v+b)/2,_=b-v;t(o,Ui,x,35,y,9,330,_),t(o,9746875,x,-91,y,11,80,_),t(o,_n,x,-48,y,12,6,_),t(o,et,x,-124,y,13,11,_)}t(o,Ui,411,150,212.5,9,98,170),t(o,et,410,105,212.5,18,10,183);for(let x of[128,297])t(o,et,410,-13,x,18,232,9);for(let x of[-159,-27,105,237])t(o,Ln,536,196,x,104,4,49),t(o,14219007,536,193,x,98,3,43,0,"fixture");t(o,_n,535,ge+.22,47,7,.2,335),t(o,_n,468,ge+.22,212.5,135,.2,7),t(o,_n,601,ge+.22,-117.5,129,.2,7),t(o,et,651,34,212,6,39,132),t(o,et,420,34,-117,7,39,134),n(o,0),bt(r,[["< EXIT",647,34,212,2.65],["< VAULT",425,34,-117,2.5,-1]]);let a=e(s),c=e(s),l=st.door.x,u=st.door.z;t(a,Ui,l,150,u,12,99,174),t(a,et,l,102,u,19,10,182);for(let x of[-1,1])t(a,et,l,-14,u+x*85,21,234,8),t(a,Xn,l+x*21,116,u,4,23,158),t(c,16499532,l+x*16,32,u+49,4,38,36),t(c,Xn,l+x*16,32,u-19,4,38,99);n(a,0);let d=[],h=[];for(let x of[-1,1]){let v=l-19*x;h.push(["01 BEAM OFF",l-24*x,116,u,1.85,x]),d.push(["RADIATION",v,40,u-19,1.37,x],["RESTRICTED",v,24,u-19,1.37,x]);let b=[],y=(R,P)=>[v,32+P*Math.sin(R),u+49+x*P*Math.cos(R)];for(let R=0;R<48;R++){let P=R*Math.PI/24,D=(R+1)*Math.PI/24;b.push(...y(P,0),...y(P,2.5),...y(D,2.5)),!(R%16>=8)&&b.push(...y(P,4),...y(P,15),...y(D,15),...y(P,4),...y(D,15),...y(D,4))}let _=new gt;_.setAttribute("position",new Ye(b,3)),_.computeVertexNormals();let S=new Lt(_,null);S.userData={c:Xn},c.add(S)}let f=e(s,l,-14,u);t(f,tr,0,0,0,14,232,170),t(f,_n,0,-41,0,15,38,170),t(f,Ln,0,-94,0,15,44,170);let p=bt(s,h),m=bt(s,h.map(([,...x])=>["01 BEAM ON",...x]));m.userData.c=16737886,bt(c,d);let g=t(s,Bs,l,100,u,49,5,56,0,"lit");return(x,v,b)=>{r.visible=v||x,m.visible=!!b,p.visible=!b,g.userData.c=b?16730169:x?ki:Bs,f.position.z=u+(x?172:0),c.position.z=x?172:0}}function vp(i,{group:e,box:t,cyl:n,mesh:r,batchMarks:s}){let o=e(i),a=e(o);for(let{x:h,y:f,z:p,pitch:m,yaw:g}of vl){let x=e(a,h,f,p);x.rotation.set(m,-g,0,"YXZ"),t(x,ii,0,0,15,15,13,19,2),n(x,Xn,0,0,4,5,8,"z"),n(x,Ln,0,0,1,3,1,"z");let v=x.localToWorld(new M(0,0,15));n(a,Xn,v.x,(209+v.y)/2,v.z,2,209-v.y)}s(a,0);let c=Pl(o,{group:e,box:t,cyl:n,mesh:r,batchMarks:s},...ko,1551528,-.65);c.name="vault-assistant";let l=[];for(let h of[-1,1]){let f=e(o,h<0?-455:395,68,4);h<0&&(f.rotation.y=Math.PI),t(f,Xn,0,0,0,6,28,104);let p=t(f,Bs,-3.2,10,0,1,3,98,0,"lit"),m=bt(f,[["BEAM ON",-3.5,-2,0,1.9]]),g=bt(f,[["BEAM OFF",-3.5,-2,0,1.9]]);m.name="vault-warning",m.userData.c=16741208,l.push({light:p,on:m,off:g})}let u=e(o);n(u,16761937,-68,-28,128,5.2,2,"z");let d=n(u,16201539,-68,-28,130,3.5,3,"z",4,"lit");return(h,f,p)=>{o.visible=f,c.visible=!!p.staffInside,u.rotation.y=h.rot*Math.PI/180,d.position.z=p.vaultStop?129:130;for(let{light:m,on:g,off:x}of l)g.visible=!!p.beamOn,x.visible=!g.visible,m.userData.c=g.visible?16730169:Bs}}function bp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new gt,l=0;for(let u=0;u<i.length;++u){let d=i[u],h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(let u in s){let d=yp(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let m=0;m<o[u].length;++m)f.push(o[u][m][h]);let p=yp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function yp(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new pn(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let m=u.getComponent(h,p);a.setComponent(h+d,p,m)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var Oo=new M;function ri(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Oo.copy(e),Oo[n]=0,Oo.normalize();let l=.5*o/(o+a),u=1-Oo.angleTo(i)/c;return Math.sign(Oo[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Ll=class i extends Vr{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new M,l=new M,u=new M(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,m=new M,g=.5/o;for(let x=0,v=0;x<d.length;x+=3,v+=2)switch(c.fromArray(d,x),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),d[x+0]=u.x*Math.sign(c.x)+l.x*s,d[x+1]=u.y*Math.sign(c.y)+l.y*s,d[x+2]=u.z*Math.sign(c.z)+l.z*s,h[x+0]=l.x,h[x+1]=l.y,h[x+2]=l.z,Math.floor(x/p)){case 0:m.set(1,0,0),f[v+0]=ri(m,l,"z","y",s,n),f[v+1]=1-ri(m,l,"y","z",s,t);break;case 1:m.set(-1,0,0),f[v+0]=1-ri(m,l,"z","y",s,n),f[v+1]=1-ri(m,l,"y","z",s,t);break;case 2:m.set(0,1,0),f[v+0]=1-ri(m,l,"x","z",s,e),f[v+1]=ri(m,l,"z","x",s,n);break;case 3:m.set(0,-1,0),f[v+0]=1-ri(m,l,"x","z",s,e),f[v+1]=1-ri(m,l,"z","x",s,n);break;case 4:m.set(0,0,1),f[v+0]=1-ri(m,l,"x","y",s,e),f[v+1]=1-ri(m,l,"y","x",s,t);break;case 5:m.set(0,0,-1),f[v+0]=ri(m,l,"x","y",s,e),f[v+1]=1-ri(m,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var _t=15068402,$e=10202811,At=6583682,_e=2635847,Rt=1055526,Jt=1478299,Ar=5373935,Dl=Math.PI,ir=Dl/2,yf=new Map;function Te(i,e=0,t=0,n=0){let r=new bs;return i.add(r),r.position.set(e,t,n),r}function nr(i,e,t,n,r,s,o,a){let c=e+":"+t;yf.has(c)||yf.set(c,e==="cyl"?new no(...t):e==="round"?new Ll(...t):e==="box"?new Vr(...t):e==="sphere"?new so(...t):new oo(...t));let l=new Lt(yf.get(c),null);return l.userData={c:n,tag:a??rp(n)},i.add(l),l.position.set(r,s,o),l}function I(i,e,t,n,r,s,o,a,c=0,l){return nr(i,c?"round":"box",c?[s,o,a,c>=5?3:1,c]:[s,o,a],e,t,n,r,l)}function ve(i,e,t,n,r,s,o,a="y",c=s,l){let u=nr(i,"cyl",[c,s,o,s>18?64:24],e,t,n,r,l);return a==="z"&&(u.rotation.x=ir),a==="x"&&(u.rotation.z=-ir),u}function _f(i,e,t,n,r,s,o,a="z"){let c=nr(i,"torus",[s,o,8,80],e,t,n,r);return a==="y"&&(c.rotation.x=ir),c}var zo=(i,e)=>{i.matrixAutoUpdate=!1,i.matrix.copy(e),i.matrixWorldNeedsUpdate=!0};function Mn(i,e){let t=new Map;for(let n of i.children.slice(e))n.updateMatrixWorld(!0),n.traverse(r=>{if(!r.isMesh)return;let{c:s,tag:o}=r.userData,a=s+(o??"")+(r.geometry.index?"i":"v");t.has(a)||t.set(a,{c:s,tag:o,parts:[]}),t.get(a).parts.push(r.geometry.clone().deleteAttribute("uv").applyMatrix4(r.matrixWorld))}),n.removeFromParent();for(let{c:n,tag:r,parts:s}of t.values()){let o=new Lt(bp(s),null);o.userData={c:n,tag:r},i.add(o)}}function p1(i){I(i,10072250,-30,ge-1,97,880,2,975,0,"floor");let e=Te(i);I(e,15134708,-30,212,97,872,8,968);for(let a=-4;a<=3;a++){I(e,At,a*108,207,97,1,2,968),I(e,At,-30,207,97+a*108,872,2,1);for(let c of[-224,-10,204,418])I(e,$e,a*108+45,206,c,42,3,95),I(e,16777215,a*108+45,204,c,38,2,91,0,"fixture")}Mn(e,0);let t,n,r,s=[];for(let a=0;a<4;a++){let c=Te(i);c.rotation.y=a*ir;let l=[385,465,580,405][a];s.push([c,l]),a===3?(I(c,2569800,-186.25,55,-l-3,627.5,420,5),I(c,2569800,448.75,55,-l-3,302.5,420,5)):I(c,2569800,0,55,-l-3,1250,420,5);for(let u=-7;u<=7;u++){let d=u*85;if(a===3&&(u===2||u===3)){I(c,11584978,d,166,-l,85,120,1);continue}I(c,12767962,d,53,-l,84.4,350,1),I(c,8232365,d,-70,-l+1,84.5,99,2),I(c,_e,d,-124,-l+2,85,11,3),I(c,11255499,d,151,-l+1,85,2,2),I(c,$e,d,-19,-l+2,85,3,2),I(c,Jt,d,105,-l+1,85,5,1),Math.abs(u)%3===2&&(I(c,_e,d,55,-l+1,6,142,2),I(c,14744319,d,56,-l+2.1,2.8,136,.4,0,"lit"))}if(a===0){I(c,_e,0,14,-l+5,316,302,6);for(let d=-13;d<=13;d++)I(c,d%3?12948331:13870457,d*11,16,-l+10,8,293,6);for(let d of[-1,1])I(c,_t,d*153,13,-l+10,6,298,6),I(c,16774105,d*148,13,-l+13,3,293,3,0,"fixture");I(c,_e,0,146,-l+14,180,23,4);let u=Te(c,0,146,-l+17);u.rotation.y=ir,bt(u,[["01  VAULT",0,0,0,2.35]])}I(c,_e,0,184,-l+5,1160,10,8),I(c,16774105,0,181,-l+10,1160,4,3,0,"fixture");for(let u of[-85,85]){I(c,_e,u,125,-l+2,57,16,2);for(let d=-2;d<=2;d++)I(c,At,u,125+d*3,-l+3,55,1,1);I(c,_t,u,-48,-l+3,26,10,2);for(let d=-1;d<=1;d++)I(c,_e,u+8*d,-48,-l+4,5,6,2)}if(a===0||a===2){for(let u of[-310,-255,-200]){I(c,2570054,u,-83,-l+29,55,92,54);for(let d of[-106,-72,-48])I(c,d===-48?$e:7440797,u,d,-l+57,54,d===-106?42:22,2),I(c,Rt,u,d+6,-l+59,23,2,3);I(c,_t,u,-35,-l+31,55,4,60),I(c,_e,u,40,-l+4,53,80,6),I(c,6785681,u,40,-l+9,52,78,5),I(c,$e,u,8,-l+13,24,2,3)}for(let u=0;u<6;u++){let d=-302+u*6;I(c,$e,d,-28,-l+36,5,12,19),I(c,u%2?Jt:_e,d,-26,-l+46,4,5,2)}I(c,16774105,-255,-2,-l+11,162,2,7,0,"fixture"),I(c,Rt,-238,-31,-l+24,9,8,16),I(c,_e,-238,-8,-l+19,42,29,4),I(c,1520963,-238,-8,-l+22,39,26,2);for(let u=0;u<4;u++)I(c,Jt,-248+u*2,-2-u*4,-l+24,12+u*4,1,1)}Mn(c,0),a===3&&Li(c,{box:I,cyl:ve,group:Te,batchMarks:Mn},-233,41,-l+10,0,212),a===3&&(r=Te(c),I(r,Rt,212.5,-12,-l+1,172,236,2),I(r,$e,212.5,108,-l+5,185,9,12),t=Te(r,0,0,-l+9),I(t,_e,212.5,-12,0,170,232,8),I(t,9151925,212.5,-10,5,165,220,2),I(t,Jt,212.5,42,7,165,10,2),I(t,At,212.5,-97,7,165,46,2),I(t,Rt,145,-13,9,5,42,5,1),I(r,_e,212.5,123,-l+4,48,14,8),n=I(r,Ar,212.5,123,-l+9,40,7,2,0,"lit")),I(c,Rt,0,0,-l+3,12,23,5,1),I(c,4784025,0,0,-l+6,6,1.2,1,0,"lit"),I(c,4784025,0,0,-l+6,1.2,6,1,0,"lit")}ve(i,2635847,0,ge+.2,0,178,.6),ve(i,6781320,0,ge+.55,0,176,.4),ve(i,5333362,0,ge+.8,0,173,.3);for(let a of[132,133,164,170])_f(i,a===133?$e:_e,0,ge+1,0,a,.26,"y");let o=i.children.length;for(let a=0;a<120;a++){let c=Te(i);c.rotation.y=a*Dl/60,I(c,a%5?At:$e,0,ge+1.1,167,.45,.1,a%5?1.7:4)}return Mn(i,o),(a,c,l)=>{r.visible=!l,e.visible=a.y<203&&(l||a.x>-465&&a.x<405&&a.z>-385&&a.z<580);for(let[u,d]of s)u.visible=a.x*Math.sin(u.rotation.y)+a.z*Math.cos(u.rotation.y)>-d;t.position.x=c?172:0,n.userData.c=c?16759908:Ar}}function m1(i){let e=Te(i);I(e,_e,0,-119,-156,171,20,118,6),I(e,$e,0,-45,-162,164,142,98,16),I(e,_t,0,0,-175,155,194,81,24);for(let m of[-1,1]){I(e,At,m*80,-62,-162,5,70,69,2);for(let g=0;g<12;g++)I(e,_e,m*83,-90+g*3,-160,1,1.2,49)}ve(e,_e,0,0,-132,105,31,"z"),Mn(e,0);let t=Te(i);ve(t,At,0,0,-111,112,30,"z",115),ve(t,_t,0,0,-93,115,9,"z",114),ve(t,$e,0,0,-87,114,4,"z",111),ve(t,_t,0,0,-83,111,5,"z",106),ve(t,_e,0,0,-80,93,2,"z"),_f(t,3658959,0,0,-78.6,92,1),ve(t,5532025,0,0,-78,89,3,"z",87),ve(t,3557720,0,0,-76,79,3,"z"),ve(t,2176067,0,0,-74,60,3,"z"),_f(t,At,0,0,-72,53,.6);let n=t.children.length;for(let m=0;m<72;m++){let g=Te(t);g.rotation.z=m*Dl/36,I(g,m%3?$e:_e,0,100,-80.1,m%3?.43:1,.5+(m%3?2:5),1)}Mn(t,n),I(t,$e,0,-86,-75,74,38,27,10),I(t,_t,0,-84,-70,67,35,28,8),I(t,At,0,-85,-55,45,12,3,1);for(let m=-1;m<=1;m++)I(t,Rt,0,-85+m*3,-53,39,1,1);Mn(t,0);let r=t.children.length;I(t,$e,0,73,-60,78,81,52,15),I(t,_t,0,93,-38,80,53,130,15),I(t,12109777,0,83,-22,81,39,100,12),I(t,_e,0,79,-23,79,36,96,10),I(t,_t,0,98,-13,82,42,102,14),I(t,_t,0,90,1,82,52,78,14),I(t,$e,0,83,1,83,40,79,12),I(t,_t,0,85,2,83.4,38,79,12),I(t,_e,0,89,40.8,49,20,3,1.4),I(t,1187626,0,89,42.4,45,17,.7),I(t,Ar,0,76.7,41.7,33,.9,.6,0,"lit");for(let m of[-1,1]){I(t,_e,m*41.6,87,1,1.5,17,34,.7),I(t,Jt,m*42.45,87,1,.4,14,31);for(let g=0;g<7;g++)I(t,$e,m*42.7,87,-10+g*3.3,.4,9,.65);for(let g=0;g<10;g++)I(t,At,m*40,96,-47+g*2,.7,11,.85);ve(t,_e,m*30,84,40,2,2,"z")}for(let m of[-1,1]){let g=m*30;I(t,At,g,91,39.8,9,16,2),I(t,_e,g,91,41,8,15,1);for(let x of[89,94])ve(t,$e,g,x,42,1.65,1,"z"),ve(t,x===94?Ar:Jt,g,x,42.6,1.18,.4,"z",1.18,"lit");I(t,At,m*40,105,-21,1,2,72),I(t,Jt,m*40.6,103,-21,1,1,72);for(let x=0;x<5;x++)I(t,_e,m*22,116,-40+x*5,10,2,1.6)}Mn(t,r);let s=[-10.4,10.4].map(m=>{let g=Te(t,m,80,41);return g.scale.setScalar(1.72),Mf(g)}),o=Te(t,0,0,43.2);o.rotation.y=ir,bt(o,[["G",0,95,-15,.67],["C",0,95,5,.67]]),I(t,At,0,89,43,.6,12,.5);for(let m of[-19,2])I(t,Jt,m+10,95,43,6,1,.5,0,"lit"),ve(t,Ar,m+16,92,43,.8,.3,"z",.8,"lit");ve(t,_e,0,67,0,34,8,"y",38),ve(t,$e,0,63,0,33,4);let a=t.children.slice(r),c=Te(i);ve(c,_t,0,58,0,30,8,"y",33),ve(c,At,0,53,0,28,3),ve(c,Rt,0,50,0,26,4),ve(c,9149604,0,48,0,22,1),I(c,Rt,0,47.3,0,21,.8,21);let l=c.children.length;for(let m=0;m<36;m++){let g=Te(c);g.rotation.y=m*Dl/18,I(g,m===0?Jt:At,0,57,31.5,m===0?2.7:.65,m%3?2:5,1)}Mn(c,l);let u=I(c,16772527,0,46.8,0,5,.2,5,0,"lit"),d=Te(i),h=["y1","y2","x1","x2"].map((m,g)=>{let x=g>1,v=x?36:29,b=g%2?1:-1,y=I(d,x?7639464:11848413,0,100-v,0,x?12:32,5,x?32:12,.3);return _=>{y.position[x?"x":"z"]=(x?1:-1)*(_[m]*v/100+b*6)}}),f=Wt.flatMap(([m,g],x)=>[0,1].map(v=>{let b=I(d,v?6998978:13940862,0,57,-(m+g)*.215,12,5,(g-m)*.43-.015);return y=>{b.position.x=y.leaves[x][v]*.43+(v?6:-6)}}));function p(m){s[0](m.g),s[1](m.c),c.visible=!m.cut;for(let g of a)g.visible=!m.cut;if(d.visible=!!m.cut,m.cut){zo(d,jt(m));for(let g of[...h,...f])g(m)}}for(let m of[e,t,c])m.userData.shadowArea="vault";return{g:t,col:c,lamp:u,cut:p}}function bf(i,e){let t=e==="tube",n=e==="mv",r=Te(i);r.rotation.z=n?0:t?-ir:ir;let s=t?100:50;I(r,At,0,-75,-71,28,31,18,5);let o=Te(r);I(o,_e,0,-78,-46,13,15,54,4),I(o,$e,0,-78,-49,15,16,42,3);let a=Te(r);return I(a,_t,0,-78,-22,12,12,49,3),ve(a,At,0,-78,-4,9,15,"x"),ve(a,_e,0,-78,-4,6,16,"x"),I(a,$e,0,(-78-s)/2,-4,11,Math.abs(78-s),11,3),t?(I(a,_t,0,-107,0,34,24,37,7),I(a,_e,0,-95,0,26,6,24,2),ve(a,At,0,-91,0,9,5),I(a,Rt,0,-88,0,12,2,12)):(I(a,At,0,-57,0,51,9,47,4),I(a,_t,0,-53.5,0,55,7,51,3),I(a,Rt,0,-50,0,47,.5,43),I(a,3754844,0,-49.7,0,44,.3,40),I(a,Jt,0,-53,25.5,26,1.4,.5)),c=>{a.position.z=-49*(1-c),o.position.z=-21*(1-c),a.position.y=(t?9:-14)*(1-c)}}function Mf(i){let e=new gt,t=new pn(new Float32Array(522),3).setUsage(ji),n=new pn(new Float32Array(t.array.length),3);for(let a=0;a<n.count;a++)n.setZ(a,1);e.setAttribute("position",t),e.setAttribute("normal",n);let r=new Lt(e,null);r.userData={c:Ar,tag:"lit"},r.position.set(0,5,2.72),i.add(r);let s=[[0,2,1.8,.36],[.86,1,.36,1.9],[.86,-1,.36,1.9],[0,-2,1.8,.36],[-.86,-1,.36,1.9],[-.86,1,.36,1.9],[0,0,1.8,.36]],o=[63,6,91,79,102,109,125,7,127,111];return a=>{let c=Number.isFinite(a)?a.toFixed(a>=999.95?0:1):"";if(r.name===c)return;r.name=c,t.array.fill(0);let l=0;function u(d,h,f,p){for(let[m,g]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])t.setXYZ(l++,d+m*f/2,h+g*p/2,0)}if(c){let d=c.replace(".","").padStart(4);for(let h=0;h<4;h++){let f=[-4.2,-1.6,1,4.2][h];s.forEach(([p,m,g,x],v)=>{o[d[h]]&1<<v&&u(f+p,m,g,x)})}c.includes(".")&&u(2.6,-2,.53,.53)}t.needsUpdate=!0}}function g1(i){let[e,t,n]=es;I(i,_e,(e-25)/2,-99,n,-25-e,5,7),ve(i,$e,e,-60,n,1.9,82),ve(i,_e,e,-26,n,2.7,14);let r=Te(i);I(r,_e,0,0,0,15,24,4,1.5),I(r,4413803,0,0,1.85,13.8,22.5,1,.45),I(r,Rt,0,5,2.4,11.8,8,.4);for(let s of[-1,1])I(r,Jt,s*3,-3,2.6,5,4.2,.8),I(r,_t,s*3,-3,3.05,2.5,.45,.12);return I(r,_t,3,-3,3.05,.45,2.5,.12),I(r,Ar,0,-8,2.6,10.5,2,.6),Mn(r,2),r.position.set(e,t,n),r.rotation.set(-.55,-1.05,0,"YXZ"),Mf(r)}function x1(i){let e=Te(i),t=Te(e),n=Te(i),r=g1(e);ve(e,_e,0,-126,115,40,6),I(e,$e,0,-119,115,64,13,71,6),I(e,_t,0,-99,115,54,38,57,8),I(e,At,0,-80,115,51,5,54,2);let s=I(e,8821417,0,0,115,43,1,47);I(t,_e,0,-25,115,47,24,56,4),I(t,_t,0,-18,115,56,21,68,6),I(t,At,0,-8,115,51,6,65,2);for(let l of[-1,1]){I(t,_e,l*28,-17,115,2,10,41,.9),I(t,Jt,l*29,-17,115,.8,7,19);for(let u=0;u<4;u++)I(t,$e,l*29.2,-17,126+u*2,.85,3,.8)}I(n,1121319,0,-2.6,52,52,4.8,228,1.7),I(n,3294034,0,-.45,52,51.8,.9,227,.4);let o=Te(n),a=Te(n);for(let l of[-1,1]){for(let u of Yr)I(o,$e,l*24,.06,u,2.7,.08,.5);I(a,16758094,l*24,.25,0,4.2,.4,1.8)}Mn(o,0),Mn(a,0);for(let l of[-1,1]){I(n,$e,l*26,-2,77,.25,1.4,170);for(let u=0;u<16;u++)I(n,Rt,l*26.2,-2,5+u*10,.3,1,2.8);I(n,Jt,l*24,.01,58,.3,.05,204)}function c(l){e.rotation.y=l.rot*fe,t.position.y=l.z,s.scale.y=l.z+65,s.position.y=-80+s.scale.y/2,a.visible=Mt(l)&&Yr.includes(-l.objects.water.y),a.visible&&(a.position.z=-l.objects.water.y),zo(n,mi(l))}return{updateTable:c,indicate:r}}function v1(i){let e=Te(i);I(e,$e,15,33,0,2.5,2,43),I(e,_e,15,17,0,1,32,1),I(e,At,15,17,21.5,1.2,34,.7);let t=Te(e,15);I(t,Jt,0,0,0,3,1.3,2),I(t,$e,-3.5,0,0,7,.6,.7),ve(t,Jt,-7.4,0,0,.7,1,"x"),I(t,16763507,1,0,22,3.4,.5,.6),I(e,_e,15,35,19,9,5,5,.45),I(e,Rt,14,35,21.54,5,2.6,.12);let n=I(e,At,14,35,21.64,4,.65,.12);ve(e,$e,18,35,21.6,.75,.4,"z");let r=Te(e),s=ve(r,Rt,16,0,0,.25,1),o=new wi([[16,34,0],[16,36,3],[16,36,10],[17,39,17],[18,39,23],[18,35.5,24.5],[18,35,22.5]].map(l=>new M(...l))),a=new Lt(new $i(o,24,.25,6),null);a.userData={c:Rt},r.add(a);let c=new Lt(new $i(new wi([[16,34,0],[23,36,1],[26,31,10],[26,30,22],[21,35,26],[18,35,22.5]].map(l=>new M(...l))),24,.28,6),null);c.name="outer-cable",c.userData={c:Rt},r.add(c);for(let l of[4,10])I(e,$e,16,35.5,l,1.8,1.8,.65);return ve(r,Jt,18,35,22.3,.45,1.6,"z"),l=>{let{water:u,chamber:d}=l.objects;if(e.visible=Mt(l),!e.visible||(t.visible=!!d?.mounted,r.visible=t.visible&&d.connected,c.visible=!!d?.sideLoop,a.visible=!c.visible,n.userData.c=r.visible?Ar:16756307,!t.visible))return;let h=d.h+ct.chamber[4]-u.h;t.position.y=h,s.position.y=(34+h)/2,s.scale.y=34-h}}function y1(i){let e=new gt,t=new pn(new Float32Array(144),3).setUsage(ji);e.setAttribute("position",t);let n=new Lt(e,null);n.userData={c:4375779,tag:"water"},i.add(n);let r;return s=>{if(n.visible=xt(s)&&it(s)>0,!n.visible)return;let o=s.objects.water,a=[o.fill,o.riseX,o.riseY].join();if(a===r)return;r=a;let c=pd(o),l=c.map(f=>[f.x,tn+f.h,f.z]),u=c.map(f=>[f.x,tn,f.z]),d=0,h=(f,p,m)=>{t.setXYZ(d++,...f),t.setXYZ(d++,...p),t.setXYZ(d++,...m)};for(let f=0;f<c.length;f++){let p=(f+1)%c.length;f>=2&&(h(l[0],l[f-1],l[f]),h(u[0],u[f],u[f-1])),h(u[f],u[p],l[p]),h(u[f],l[p],l[f])}for(;d<t.count;)t.setXYZ(d++,...u[0]);t.needsUpdate=!0,e.computeVertexNormals(),e.attributes.normal.setUsage(ji)}}function b1(i){let e=Te(i),t=Te(e,...Oa);nr(t,"cyl",[3.7,3.7,1,48],_e,0,-.6,0),nr(t,"cyl",[3.2,3.2,.15,48],10145651,0,-.05,0),ve(t,Rt,0,.04,0,1,.06),ve(t,10145651,0,.075,0,.89,.025);for(let s of[-1,1])I(t,_e,s*2.5,.05,0,1.4,.04,.065),I(t,_e,0,.05,s*2.5,.065,.04,1.4);let n=nr(t,"sphere",[.7,24,12],16318418,0,.11,0);n.scale.y=.32;let r=[];for(let s of[-20,20])for(let o of[-20,20]){let a=ve(e,_e,s,0,o,.95,1);r.push(a)}return s=>{if(e.visible=Mt(s),!e.visible)return;let o=s.objects.water;n.position.x=.55*o.riseX,n.position.z=-.55*o.riseY;let a=Wr(o);for(let c of r){let{x:l,z:u}=c.position,d=tn-(tn+l*a.x+u*a.z)/a.y;c.scale.y=.45-d,c.position.y=d+c.scale.y/2}}}function _1(i){let e=Te(i),t=12355071;I(e,_e,-20.7,32,0,2.6,1.9,2.8),I(e,$e,-20.7,33.7,0,1.3,3.6,1.6);let n=ve(e,_e,0,As,0,.26,1,"x"),r=Te(e,0,As);ve(r,_t,-1.35,0,0,.43,1.8,"x"),ve(r,t,-2.25,0,0,.48,.4,"x"),nr(r,"sphere",[.65,16,10],t,0,0,0,"lit"),ve(e,Rt,-21.55,As,0,.42,.6,"x");let s=Te(e);ve(s,t,-22.4,As,0,.52,1.4,"x");let o=new wi([[-23,35,0],[-25,34,0],[-25,29,0],[-23,29,0],[-22,32,0]].map(c=>new M(...c))),a=new Lt(new $i(o,16,.21,6),null);return a.userData={c:Rt},s.add(a),c=>{let l=c.objects.water?.detector;e.visible=!!l,l&&(e.position.z=-l.y,r.position.x=l.x,n.scale.y=l.x+20.7,n.position.x=(l.x-20.7)/2,s.visible=l.connected)}}function _p(i){I(i,9284284,0,5,0,10,10,10,.4,"glass"),nr(i,"sphere",[.45,16,12],11582148,0,5,0);for(let e=0;e<2;e++){let t=Te(i,0,5,0);t.rotation.y=e*ir,I(t,_e,0,0,5,.07,9,.05),I(t,_e,0,0,5,9,.07,.05)}}function M1(i){let e={};for(let m in ct)e[m]=Te(i);let{slabs:t,bb:n,chamber:r,water:s,ruler:o}=e,a=Array.from({length:10},(m,g)=>{let x=Te(t);return x.name="slab-"+(g+1),I(x,g%2?13031906:15265521,0,1+g*2,0,30,1.99,30,.19,"target"),I(x,Jt,0,1+g*2,15,.3,1.8,.08),x}),c=Te(t);c.name="field-marks";for(let m of[-5,5])I(c,16757043,m,.045,0,.14,.09,10.2),I(c,16757043,0,.045,m,10.2,.09,.14);Mn(c,0),_p(n);let l=I(s,_t,0,.5,0,42,1,42),u=b1(s),d=y1(s),h=v1(s),f=_1(s),p=I(s,4375779,0,ct.water[4]-dt/2,0,Ai,dt,Ai,0,"water");for(let m of[-1,1]){I(s,$e,m*20.8,16.3,m*20.8,.6,31.4,.6),I(s,$e,m*20.8,16.3,-m*20.8,.6,31.4,.6),I(s,_t,m*20.8,31.7,0,.6,.6,42),I(s,_t,0,31.7,m*20.8,42,.6,.6);for(let g=0;g<30;g++)I(s,Rt,18,1+g,m*20.55,g%5?.7:1.5,.12,.1)}ve(r,Rt,0,.4,0,.32,4,"x"),ve(r,_t,5,.4,0,.4,6,"x"),ve(r,Jt,2,.4,0,.42,.5,"x"),ve(r,_e,11.5,.4,0,.16,7,"x"),I(o,16764513,0,.15,0,30,.3,3,0,"target");for(let m=0;m<301;m++)I(o,Rt,-15+m*.1,.31,-1,.034,.025,m%10?m%5?.5:.8:1.5);return Mn(o,1),m=>{let g=it(m);c.visible=!!m.objects.slabs?.marked,c.position.y=2*cn(m),a.forEach((x,v)=>{x.visible=v<cn(m)}),l.scale.y=Mt(m)?.55:1,l.position.y=tn-l.scale.y/2,u(m),d(m),p.visible=g>0&&!xt(m),p.scale.y=g/dt,p.position.y=1+g/2,h(m),f(m);for(let x in e)e[x].visible=!!m.objects[x],m.objects[x]&&zo(e[x],ln(m,x))}}function Mp(){let i=new bs,e=Te(i),t={group:Te,box:I,cyl:ve,mesh:nr,batchMarks:Mn,phantom:_p,display:Mf},n=Vd(i,t),r=Te(i),s=vp(e,t),o=xp(r,t),a=Te(i),c=gp(a,t);a.updateMatrixWorld(!0);let l=p1(e),{g:u,col:d,lamp:h,cut:f}=m1(e),p=bf(u,"mv"),m=bf(u,"tube"),g=bf(u,"panel"),x=Te(e),{updateTable:v,indicate:b}=x1(x),y=M1(x);return x.userData.shadowArea="vault",{root:i,setup:x,indicate:b,update(_,S,R,P,D=!1,N=!1,G={},W,z){n(N&&z,G.inventory??_);let E=S.x<St,w=N&&D&&Ud(S);e.visible=!N||E||w,r.visible=N,a.visible=N&&(!E||w),N&&(o(D,E,G.beamOn),a.visible&&c(G.inventory??_,D,G,S,W),r.updateMatrixWorld()),e.visible&&(l(S,D,N),s(_,N,G),f(_),zo(u,Ss(_)),zo(d,jt(_)),h.visible=_.light,h.scale.set((_.x2-_.x1)*.532/5,1,(_.y2-_.y1)*.532/5),h.position.set((_.x2+_.x1)*.266,46.8,-(_.y2+_.y1)*.266),p(R),m(P),g(P),v(_),y(_),e.updateMatrixWorld(!0))}}}var Bi=(...i)=>new M(...i),Fl=i=>Math.max(0,Math.min(1,i));function Sf(i,e,t){let n=i.getContext("2d"),r=t??Mp(),s=new eo(33,1,1,2400),o=document.createElement("canvas");t||(o.id="vaultGL",o.setAttribute("aria-hidden","true"),i.before(o));let a=new Set;r.root.traverse(C=>{C.isMesh&&a.add(C.geometry)});let c={lighting:1,geometries:a.size,profile:"standard",enabled:!1},l=null,u=!1;function d(){u=!0,l=null,h("cpu"),e()}function h(C){c.gpu=null;let k=C==="smooth";if(C!=="cpu"&&!u&&l?.smooth!==k){let ae=o.cloneNode(!1),Z;try{if(Z=ae.getContext("webgl2",{alpha:!1,antialias:k,powerPreference:"low-power",failIfMajorPerformanceCaveat:!0}),!Z)throw new Error("WebGL 2 unavailable");let Q=cp(Z,r,mf,c),K=Z.getContextAttributes().antialias;o.removeEventListener("webglcontextlost",d),o.replaceWith(ae),o=ae,o.addEventListener("webglcontextlost",d),l?.gl.getExtension("WEBGL_lose_context")?.loseContext(),l={...Q,gl:Z,smooth:k,aa:K}}catch(Q){Z?.getExtension("WEBGL_lose_context")?.loseContext(),u=!l,console.warn("Unable to initialize requested WebGL mode.",Q)}}o.hidden=C==="cpu"||!l,i.dataset.renderer=o.hidden?"CPU":l.aa?"WebGL 2 + AA":"WebGL 2"}h(t?"cpu":"auto");let f,p,m,g,x,v,b,y,_,S,R=new Float32Array(3e4),P=new ke,D,N=s.position;function G(C,k){if(!(C===p&&k===m&&(o.hidden?S:!S))){if(p=i.width=C,m=i.height=k,!o.hidden){o.width=C,o.height=k,S=_=f=x=b=y=v=null;return}S=n.createImageData(C,k),_=S.data,f=new Uint8Array(C*k),x=new Float32Array(C*k),b=new Uint32Array(C*k),y=new Uint8Array(C*k),v=new Float32Array(C*k)}}let W=s.matrixWorldInverse;function z(C){let{position:k,normal:ae}=C.geometry.attributes,Z=C.geometry.index?.array;c.calls++,c.triangles+=(Z?.length??k.count)/3,R.length<k.count*4+8&&(R=new Float32Array(k.count*4+8));let Q=k.array,K=ae.array,Y=C.matrixWorld.elements,oe=P.multiplyMatrices(W,C.matrixWorld).elements,le=C.userData.c,re=mf[C.userData.tag]||0,H=R;for(let ie=0,de=0;ie<Q.length;ie+=3,de+=4){let ce=Q[ie],j=Q[ie+1],Ae=Q[ie+2],be=-(oe[2]*ce+oe[6]*j+oe[10]*Ae+oe[14]);Math.abs(be)<1e-5&&(be=-1e-5),H[de]=p/2+g*(oe[0]*ce+oe[4]*j+oe[8]*Ae+oe[12])/be,H[de+1]=m/2-g*(oe[1]*ce+oe[5]*j+oe[9]*Ae+oe[13])/be,H[de+2]=1/be,ce=K[ie],j=K[ie+1],Ae=K[ie+2];let Ve=Y[0]*ce+Y[4]*j+Y[8]*Ae,Xe=Y[1]*ce+Y[5]*j+Y[9]*Ae,qe=Y[2]*ce+Y[6]*j+Y[10]*Ae,je=1/(Math.sqrt(Ve*Ve+Xe*Xe+qe*qe)||1);Ve*=je,Xe*=je,qe*=je;let tt=Math.max(0,-.45*Ve+.81*Xe+.37*qe),Ze=Math.max(0,.7*Ve+.44*Xe-.55*qe),kt=Math.max(0,-.65*Ve+.62*Xe+.44*qe);H[de+3]=re===2?1:.7+.115*Xe+.35*tt+.27*Ze+.26*kt**20}let ye=Z?Z.length:k.count;for(let ie=0;ie<ye;ie+=3){let de=Z?Z[ie]*4:ie*4,ce=Z?Z[ie+1]*4:de+4,j=Z?Z[ie+2]*4:ce+4;if(he(de)&&he(ce)&&he(j))continue;let Ae=de/4*3,be=ce/4*3,Ve=j/4*3,Xe=Q[be]-Q[Ae],qe=Q[be+1]-Q[Ae+1],je=Q[be+2]-Q[Ae+2],tt=Q[Ve]-Q[Ae],Ze=Q[Ve+1]-Q[Ae+1],kt=Q[Ve+2]-Q[Ae+2],Vt=qe*kt-je*Ze,It=je*tt-Xe*kt,ai=Xe*Ze-qe*tt,Mi=Math.abs(Y[0]*Vt+Y[4]*It+Y[8]*ai),hn=Math.abs(Y[1]*Vt+Y[5]*It+Y[9]*ai),Ce=Math.abs(Y[2]*Vt+Y[6]*It+Y[10]*ai),en=Mi>100*(hn+Ce)?1:hn>100*(Mi+Ce)?2:Ce>100*(Mi+hn)?3:0;if(!he(de)&&!he(ce)&&!he(j)){Ue(de,ce,j,en);continue}let Ie=[],Se=k.count*4;for(let[se,mt]of[[de,ce],[ce,j],[j,de]]){if(he(se)||Ie.push(se),he(se)===he(mt))continue;let Ht=1/H[se+2],sn=1/H[mt+2],Gt=(1-Ht)/(sn-Ht);H[Se]=H[se]*Ht*(1-Gt)+H[mt]*sn*Gt,H[Se+1]=H[se+1]*Ht*(1-Gt)+H[mt+1]*sn*Gt,H[Se+2]=1,H[Se+3]=H[se+3]*(1-Gt)+H[mt+3]*Gt,Ie.push(Se),Se+=4}for(let se=2;se<Ie.length;se++)Ue(Ie[0],Ie[se-1],Ie[se],en)}function he(ie){return H[ie+2]<0||H[ie+2]>1}function Ue(ie,de,ce,j){let Ae=H[ie],be=H[ie+1],Ve=H[de],Xe=H[de+1],qe=H[ce],je=H[ce+1],tt=(qe-Ae)*(Xe-be)-(je-be)*(Ve-Ae);if(tt<=1e-5)return;let Ze=Math.max(0,Math.ceil(Math.min(Ae,Ve,qe))),kt=Math.min(p-1,Math.max(Ae,Ve,qe)),Vt=Math.max(0,Math.ceil(Math.min(be,Xe,je))),It=Math.min(m-1,Math.max(be,Xe,je));if(Ze>kt||Vt>It)return;let ai=(be-je)/tt,Mi=(Xe-be)/tt,hn=(qe-Ae)/tt,Ce=(Ae-Ve)/tt,en=H[ie+2],Ie=H[de+2]-en,Se=H[ce+2]-en,se=H[ie+3],mt=H[de+3]-se,Ht=H[ce+3]-se;for(let sn=Vt;sn<=It;sn++){let Gt=ai*(Ze-Ae)+hn*(sn-be),rr=Mi*(Ze-Ae)+Ce*(sn-be),qt=sn*p+Ze;for(let sr=Ze;sr<=kt;sr++,qt++,Gt+=ai,rr+=Mi){if(Gt<-1e-5||rr<-1e-5||Gt+rr>1.00001)continue;let ss=en+Ie*Gt+Se*rr;ss<=x[qt]||(x[qt]=ss,x!==F&&(f[qt]=j,y[qt]=re,v[qt]=se+mt*Gt+Ht*rr,b[qt]=le))}}}}let E=t?192:768,w,F;function B(C,k){if(w===C)return;w=C,F??=new Float32Array(E*E);let ae=[p,m,g,x,W];p=m=E,g=E/.42,x=F,F.fill(0),W=k,r.setup.traverseVisible(Z=>{Z.isMesh&&z(Z)}),[p,m,g,x,W]=ae}function J(C,k){let ae=ho(C),{x:Z,y:Q,z:K}=N,Y=D,oe=jt(C).invert().elements,le=uo(C),re=Math.min(1.5,p/1e3),H=Math.max(1,Math.round(3*re)),ye=Math.round(11*re)||2,he=[H,-H,H*p,-H*p,ye,-ye,ye*p,-ye*p],Ue=Math.cos(C.rot*fe),ie=Math.sin(C.rot*fe);for(let de=0,ce=0;de<m;de++){let j=(m/2-de)/g;for(let Ae=0;Ae<p;Ae++,ce++){let be=ce*4,Ve=x[ce];if(_[be+3]=255,!Ve){_[be]=38,_[be+1]=51,_[be+2]=69;continue}let Xe=1/Ve,qe=(Ae-p/2)/g,je=Z+Xe*(Y[0]*qe+Y[4]*j-Y[8]),tt=Q+Xe*(Y[1]*qe+Y[5]*j-Y[9]),Ze=K+Xe*(Y[2]*qe+Y[6]*j-Y[10]),kt=y[ce],Vt=b[ce],It=v[ce]*c.lighting,ai=0;if(!k&&kt!==2){for(let Ie=0;Ie<8;Ie++){let Se=(x[ce+he[Ie]]-Ve)*Xe*Xe;Se>0&&Se<60&&(ai+=Math.min(1,Se/(Ie<4?4:12))*(1-Se/60))}It*=1-ai*.087}if(tt<ge+2){let Ie=je*Ue-Ze*ie,Se=je*ie+Ze*Ue-114,se=je*je*6e-5+(Ze+119)*(Ze+119)*1e-4,mt=(Ie*Ie+Se*Se)*26e-5;if(It*=1-.54/(1+se*se)-.56/(1+mt*mt)-.14/(1+(Ie*Ie+Se*Se*.1)*32e-5),It*=1-.1*Fl((je*je+Ze*Ze)/12e4),kt===1){It*=op(je,Ze,me.monitor.routes?.positions,me.monitor.routes?.visit,me.monitor.routes?.control);let Ht=Math.min(Math.abs(je-Math.round(je/60)*60),Math.abs(Ze-Math.round(Ze/60)*60));It*=1-.095*Fl(1-Ht/(.25+.9*Xe/g))}}let Mi=qe*qe+j*j;if(It*=1-Math.min(.13,.065*Mi),kt===6||kt===14)It=c.lighting;else if(tt>148&&tt<212){let Ie=Fl((tt-148)/37);It+=.21*c.lighting*Ie*Ie*(3-2*Ie)}let hn=(Vt>>16)*It,Ce=(Vt>>8&255)*It,en=(Vt&255)*It;if(kt===2&&(hn=Vt>>16,Ce=Vt>>8&255,en=Vt&255),kt===3||kt===4){let Ie=kt===3?.56:.65;hn+=Ie*74,Ce+=Ie*36,en+=Ie*42}if(C.light){let Ie=at-(oe[1]*je+oe[5]*tt+oe[9]*Ze);if(Ie>54&&Ie<220){let Se=(oe[0]*je+oe[4]*tt+oe[8]*Ze)*100/Ie,se=-(oe[2]*je+oe[6]*tt+oe[10]*Ze)*100/Ie;if(Se>=C.x1&&Se<=C.x2&&se>=C.y1&&se<=C.y2&&F[Math.round(E*(.5-se/42))*E+Math.round(E*(.5+Se/42))]*(Ie-.23)<=1){let mt=Math.min(59,Math.floor(se<-10?se+20:se<10?30+se*2:se+40));if(mt>=0&&Se>=C.leaves[mt][0]&&Se<=C.leaves[mt][1]){let Ht=Math.min(Math.abs(Se),Math.abs(se))<Math.max(.05,.48*Xe/g)?.52:1;hn=(hn*.35+210)*Ht,Ce=(Ce*.32+128)*Ht,en=(en*.23+10)*Ht}}}}if(C.laser&&je<=Ki&&tt>ge+2&&kt!==2){let Ie=f[ce],Se=Math.min(Ie===1?1e3:Math.abs(je-ae.x),Ie===2?1e3:Math.abs(tt-ae.y),Ie===3?1e3:Math.abs(Ze-ae.z)),se=Math.max(.055,Xe/g);if(Se<se*5){let mt=Fl(1.22-Se/se),Ht=.55/(1+2*(Se/se)**2);hn=hn*(1-.86*mt)+12*mt,Ce+=200*(mt+Ht),en=en*(1-.45*mt)+88*(mt+Ht)}}_[be]=hn,_[be+1]=Ce,_[be+2]=en}}n.putImageData(S,0,0)}let q=new to,U=new ke;function V(C){let k=C.clone().applyMatrix4(s.matrixWorldInverse);return[p/2-g*k.x/k.z,m/2+g*k.y/k.z,-k.z]}function ne(C,k,ae,Z=1,Q=!1,K=!1){let Y=Qh(C,k,q.planes);if(!Y)return;let[oe,le,re]=V(Y[0]),[H,ye,he]=V(Y[1]);if(!o.hidden&&!K)return l.line(oe,le,re,H,ye,he,ae,Z,Q);let Ue=Math.min(2500,Math.ceil(Math.hypot(H-oe,ye-le)/2))||1;n.beginPath(),n.lineWidth=Z,n.strokeStyle=ae;let ie=!1;for(let de=0;de<=Ue;de++){let ce=de/Ue,j=oe+(H-oe)*ce,Ae=le+(ye-le)*ce,be=(1-ce)/re+ce/he,Ve=K||be*1.002>=x[Math.round(Ae)*p+Math.round(j)];Ve&&ie?n.lineTo(j,Ae):n.moveTo(j,Ae),ie=Ve}Q&&n.setLineDash([5,5]),n.stroke(),n.setLineDash([])}function ze(C,k,ae,Z){n.strokeStyle="#182631",n.lineWidth=2*ae,n.beginPath(),n.arc(C,k,6*ae,0,Math.PI*2),n.stroke(),n.fillStyle=Z,n.beginPath(),n.arc(C,k,4.5*ae,0,Math.PI*2),n.fill()}function ot(C,k){if(C.laser){let{x:le,y:re,z:H}=ho(C);for(let[ye,he]of[[Bi(-405,re,H),Bi(405,re,H)],[Bi(le,re,495),Bi(le,re,-300)],[Bi(le,250,H),Bi(le,re,H)]])ne(ye,he,"#39ff9320",4*k),ne(ye,he,"#46ff9caa",1.15*k)}let ae=jt(C),Z=Xr(C),{distance:Q}=yr(C),K=Math.min(155,Q),Y=(le,re,H)=>Bi(le*H/100,100-H,-re*H/100).applyMatrix4(ae);if(C.beam){let le=uo(C),re=[];for(let ye=0;ye<le.length;ye++){let[he,Ue,ie,de]=le[ye],ce=le[ye-1],j=le[ye+1];for(let[Ae,be]of[[0,he],[1,Ue]])(!ce||ce[3]!==ie||ce[Ae]!==be)&&re.push([be,ie]),(!j||j[2]!==de||j[Ae]!==be)&&re.push([be,de]);ne(Y(he,ie,K),Y(he,de,K),"#ffe29a",1.2*k),ne(Y(Ue,ie,K),Y(Ue,de,K),"#ffe29a",1.2*k),(!ce||ce[3]!==ie)&&ne(Y(he,ie,K),Y(Ue,ie,K),"#ffe29a",1.2*k),(!j||j[2]!==de)&&ne(Y(he,de,K),Y(Ue,de,K),"#ffe29a",1.2*k)}let H=re;if(re.length>8){H=[];for(let ye=0;ye<8;ye++){let he=ye*Math.PI/4,Ue=([de,ce])=>de*Math.cos(he)+ce*Math.sin(he),ie=re.reduce((de,ce)=>Ue(de)>Ue(ce)?de:ce);H.includes(ie)||H.push(ie)}}for(let[ye,he]of H)ne(Y(ye,he,C.cut?0:53.3),Y(ye,he,K),"#ffcf69aa",k);if(re.length===4&&K>53.3&&!C.cut){let ye=[re[0],re[1],re[3],re[2]];n.fillStyle="#ffcb5620";for(let he=0;he<4;he++){let Ue=ye[he],ie=ye[(he+1)%4],de=Kh([Y(...Ue,53.3),Y(...ie,53.3),Y(...ie,K),Y(...Ue,K)],q.planes);if(!(de.length<3)){n.beginPath();for(let ce of de){let[j,Ae]=V(ce);n.lineTo(j,Ae)}n.fill()}}}ne(Z,Y(0,0,164),"#ffda85",1.35*k,!0)}if(C.objects.chamber){let le=Je(C),re=le?.center??vt(C,"chamber"),H=le?.submerged;if(H){let ie=re.clone().setY(le.surface.y);ne(ie,re,"#132839",3*k,!1,!0),ne(ie,re,"#f7faff",1.5*k,!0,!0);let de=Bi(1,0,0).transformDirection(ln(C,"chamber")),ce=j=>re.clone().addScaledVector(de,j);ne(ce(-2),ce(15),"#182631",4*k,!1,!0),ne(ce(2),ce(8),"#edf3fb",2.5*k,!1,!0)}let[ye,he,Ue]=V(re);Ue>0&&(H||!o.hidden||Ue*x[Math.round(he)*p+Math.round(ye)]>1.01)&&ze(ye,he,k,"#ffca73")}let oe=_o(C);if(oe&&q.containsPoint(oe)){let[le,re]=V(oe);ze(le,re,k,"#ce97ff")}if(C.objects.bb){let[le,re,H]=V(vt(C,"bb"));H>0&&(n.fillStyle="#253344",n.strokeStyle="#f8fafa",n.lineWidth=k,n.beginPath(),n.arc(le,re,Math.max(2,g*.45/H),0,Math.PI*2),n.fill(),n.stroke())}if(C.markers||C.cut){ne(Z,Bi(),"#ffce71",1.4*k,!0,!0);for(let[le,re,H]of[[Z,"MV source","#ffd580"],[Bi(),"Isocenter","#7dfbe9"]]){let[ye,he,Ue]=V(le);Ue<1||(n.save(),n.translate(ye,he),n.scale(k,k),n.strokeStyle=H,n.lineWidth=1.5,n.beginPath(),n.arc(0,0,6,0,Math.PI*2),n.stroke(),n.fillStyle=H,n.beginPath(),n.arc(0,0,2,0,Math.PI*2),n.fill(),n.beginPath(),n.moveTo(5,-5),n.lineTo(32,-28),n.lineTo(42,-28),n.stroke(),n.fillStyle="#0a1727e6",n.fillRect(42,-41,87,26),n.fillStyle=H,n.font="600 13px Inter, sans-serif",n.fillText(re,50,-23),n.restore())}}}function me(C,k,ae,Z,Q,K){let{clientWidth:Y,clientHeight:oe}=i;c.calls=c.triangles=c.visible=0,c.textures=o.hidden?0:2;let{width:le,height:re,scale:H}=t?i:Jh(Y,oe,devicePixelRatio,Q,!o.hidden,c.profile);if(G(le,re),s.fov=K?.fov??33,s.aspect=p/m,s.far=K?.department&&K.x>=St?4200:2400,s.updateProjectionMatrix(),g=m/(2*Math.tan(s.fov*fe*.5)),K)N.set(K.x,K.y,K.z),s.rotation.set(K.pitch,-K.yaw,0,"YXZ");else{let{az:ie,el:de,dist:ce,target:j}=k;N.set(Math.sin(ie)*Math.cos(de),Math.sin(de),Math.cos(ie)*Math.cos(de)).multiplyScalar(ce).add(j),s.lookAt(j)}s.updateMatrixWorld(),q.setFromProjectionMatrix(U.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)),D=s.matrixWorld.elements,c.shiftMinutes=me.monitor.shiftMinutes,c.control=me.monitor.routes?.control,c.steps=me.monitor.routes?.positions,c.visitor=me.monitor.routes?.visit,r.update(C,N,ae,Z,c.door,K?.department,me.monitor,q,K?.cart);let ye=K?.department&&N.x>=St;ye&&(C={...C,light:!1,laser:!1});let he=C.light&&Tl(C),Ue=C.light&&jt(C).multiply(new ke().makeTranslation(0,at,0)).multiply(new ke().makeRotationX(-Math.PI/2)).invert();if(o.hidden)C.light&&B(he,Ue),x.fill(0),r.root.traverseVisible(ie=>{ie.isMesh&&Al(ie,q)&&(c.visible++,z(ie))}),J(C,Q);else{n.clearRect(0,0,p,m);let ie=c.detail===!1?null:ep(N,ye,C,ae,Z,me.monitor);l.render(C,s,g,he,Ue,q,ie)}if(!t)return K?.department?N.x<Ki&&ot({...C,beam:!1},H):ot(C,H),o.hidden||l.flush(),s}if(!t){let C,k,ae=new yl((Z,Q,K,Y,oe,le,re,H)=>{C||(k=document.createElement("canvas"),k.width=Z.width,k.height=Z.height,C=Sf(k,null,r)),Object.assign(C.stats,{lighting:re,door:H}),C.monitor=le,C(K,null,Y,oe,!0,Q),Z.getContext("2d").drawImage(k,0,0)});me.capture=(Z,Q,K,Y,oe)=>{ae.update(Z,Q,K,Y,me.monitor,c.lighting,c.door,oe),c.feedFrames=ae.frames}}return me.monitor={},me.indicate=r.indicate,me.stats=c,me.setMode=h,me}var S1={cut:Bo,box:Du,book:Lu,walk:Hu,notebook:Zu,reset:tf,down:ku,focus:af,expand:Ou,plus:ef,minus:qu,wide:Xu,orbit:Ju,move:Yu,mouse:ju,info:bl,Machine:Ml,Field:of,Couch:Iu,Equipment:Fu,QA:Sl,rotation:nf,imaging:$u,eye:zu,mv:Ku,kv:sf,laser:Bu,light:cf,beam:Uu,markers:Wu,slabs:Bo,water:Nu,chamber:Qu,bb:Sl,ruler:rf,close:ff,slider:lf,mlc:_l,iso:Vu,locate:Gu,remove:uf},O=i=>document.querySelector(i),Ul=i=>[...document.querySelectorAll(i)],Er=i=>'<b data-icon="'+i+'"></b>';function Tp(){for(let i of Ul("b[data-icon]:empty")){let[e,t,n]=S1[i.dataset.icon];i.innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+n.map(([r,s])=>"<"+r+" "+Object.entries(s).map(([o,a])=>o+'="'+a+'"').join(" ")+"/>").join("")+"</svg>"}}var lt=O("#scene"),rn=Sf(lt,()=>{Rf(),An()}),yi=O("#panel"),qn=O("dialog"),_i=new Map,oi=[],Oi=[],bi=[],zs=[],Cr=[],We=!1,is=100,Fn=null,Ep={start:0,end:dt,step:1},Vs={...Ep},Me=new wl(i=>Ni!=="Equipment"||xn(A,Je(A)).error?!1:(qr(A,i),If()),()=>Qt()),A=vr(),Ni="Machine",Pt=null,Ee={},Bl=0,Cp=0,Ns=0,Os=0,wf=0,Af=!1,Tf=i=>+i.toFixed(2),zt=i=>i.toFixed(1),dn=Dh(),rs=Fh(()=>A,i=>{Me.reset(),$r(A),Qt(i),i&&dn.placement(A)}),wn=Hh(lt,()=>A,An,rn.monitor,dn.walking),Rp=new nl,Kt=Ah({shift:Rp,audio:dn,walk:wn,state:()=>Pr?.state??A,pause:()=>Me.pause(),refresh:Qt,rebuild:Ot,notes:zs,modal:Sn,log:Cr,review:()=>Vo("logQA"),water:{logs:{exposures:oi,pairs:Oi,survey:bi},exportBench(i){Rr("mpvl-instrument-bench.csv",i)},exportCharge(){Rr("mpvl-synthetic-charge.csv",$c(br(oi)))},get meter(){return We},get mu(){return is},count(i){return i==="survey"?bi.length:i==="pair"?Oi.length:We?oi.length:_i.size},maxMU:po,review(i){if(i==="survey")return Vo("surveyReview");if(i==="pair")return Vo("reviewPairs");Ef()},setup(){xe||Pt||Me.active||(fo(A),We=!0,Ot())},setMeter(i){We=i,Qt()},acquire(i){if(!Kt.active||Me.active||xe||Pt)return;if(i==="survey")return Fp();if(i==="pair"){let t=Dp();return t?"Saved pair \xB7 Moving "+zt(t.raw)+" \xB7 Fixed "+zt(t.reference)+" \xB7 Corrected "+zt(t.corrected)+" a.u.":void 0}if(!If())return;let e=xn(A,Je(A)).depth;return"Saved at "+zt(e)+" cm \xB7 "+(We?Fn.charge.toFixed(3)+" nC":zt(_i.get(e))+" a.u.")}},transfer(i,e){xe||Pt||Me.active||(e?!e.place(A):!ol(A,i))||(dn.transfer(i),Ot())},restoreKit(i,e){A=i,We=e,Ot()},equipment(i,e){xe||Pt||Me.active||!Es(A,i,e)||(i==="water"&&["place","prepare"].includes(e)&&(We=!0),dn.equipment(A,e),Ot())},record(i){if(xe||Pt||Me.active)return;let e=Np(i);return e&&dn.consoleReading(),e},edit(i,e){if(!(xe||Me.active||!wn.held)){if(i==="width"||i==="position")return kp(i,e);if(Object.hasOwn(Nt,i))return Ad(A,i,e),Qt();if(i==="slabs")return Hc(A,e)&&dn.placement(A),Qt();if(i==="index")return gd(A,e)?(dn.placement(A),Ot()):void 0;["z","depth","mu","riseX","riseY","refDrift"].includes(i)?Go(i,e):A[i]=e,Qt()}}}),w1=Gh(lt,rn.stats,An);Uh(wn,Kt);O("#lighting").onchange=i=>{rn.stats.lighting=+i.target.value,An()};O("#door").onchange=i=>{if(!i.target.checked&&wn.inDoorway){i.target.checked=!0;return}rn.stats.door=i.target.checked,Qt(),dn.door()};function Rf(){O("#rendererStatus").textContent=lt.dataset.renderer}O("#rendererMode").onchange=i=>{rn.setMode(i.target.value),Rf(),An()};Rf();function si(i="Perspective"){let e=lt.clientWidth/lt.clientHeight,[t,n,r,s]={Perspective:[-48,18,635,7],Front:[0,5,640,0],Side:[-90,4,608,0],Overhead:[0,89.99,655,0],Isocenter:[-35,25,145,0],Head:[-25,-19,125,0]}[i]||[-48,18,635,7];Ee={az:t*fe,el:n*fe,dist:r*Math.max(1,1.19/e),target:new M(0,i==="Perspective"?-9:i==="Head"?65:0,s)},O("#view").value=i,An()}function An(i=!1){Af=i,clearTimeout(Cp),Bl||(Bl=requestAnimationFrame(Pp))}function Pp(i){if(i-wf<15){Bl=requestAnimationFrame(Pp);return}O("#view").value==="Head"&&(Ee.target.set(65*Math.sin(A.g*fe),65*Math.cos(A.g*fe),0),Ee.az=Math.atan2(-.41*Math.cos(A.g*fe)-.33*Math.sin(A.g*fe),.85),Ee.el=Math.asin(.41*Math.sin(A.g*fe)-.33*Math.cos(A.g*fe))),Bl=0;let e=Math.min(.18,(i-wf)/470);wf=i,Ns+=Oe(+A.mv-Ns,-e,e),Os+=Oe(+A.kv-Os,-e,e);let t=Ns!==+A.mv||Os!==+A.kv,n=wn.advance(i),r=Kt.advanceStaff(i);t||=r;let s=performance.now(),o=Kt.cameras,a=!!o?.[1];try{rn.capture(o,A,Ns,Os,i)}catch(l){console.warn("Vault camera unavailable",l),rn.capture(null),a=null}o&&Kt.cameraStatus(a);let c=rn(A,Ee,Ns,Os,Af||t,wn.view);dn.frame(c,A,Ns,Os,i,Kt.active),Kt.active?Kt.draw(c):(rs.draw(c),A1(c)),w1(i,performance.now()-s),n?An(!0):t?An():Af&&lt.dataset.renderer==="CPU"&&(Cp=setTimeout(()=>An(),240))}function A1(i){let e=O("#axis").getContext("2d");e.clearRect(0,0,210,210),e.save(),e.translate(105,105);let t=[[1,0,0,"X","#ff797c"],[0,0,-1,"Y","#61e2a8"],[0,1,0,"Z","#75b5ff"]];for(let[n,r,s,o,a]of t){let c=new M(n,r,s).transformDirection(i.matrixWorldInverse),l=c.x*64,u=-c.y*64;e.beginPath(),e.moveTo(-l*.6,-u*.6),e.lineTo(0,0),e.lineWidth=4,e.strokeStyle=a+"66",e.stroke(),e.beginPath(),e.moveTo(0,0),e.lineTo(l,u),e.strokeStyle=a,e.stroke(),e.fillStyle=a,e.beginPath(),e.arc(l,u,18,0,Math.PI*2),e.fill(),e.fillStyle="#112130",e.font="bold 23px Inter, sans-serif",e.textAlign="center",e.fillText(o,l,u+8)}e.restore()}function Sp(i,e=!1){let t=i.getContext("2d"),n=i.width,r=n/46;t.save(),t.fillStyle="#0a1320",t.fillRect(0,0,n,n),t.translate(n/2,n/2),t.scale(r,-r),e||t.rotate(A.c*fe),!e&&A.c%90!==0&&t.scale(.76,.76);let s=(a,c,l,u,d)=>{t.fillStyle=d,t.fillRect(a,c,l,u)};e&&Wt.forEach(([a,c],l)=>{let[u,d]=A.leaves[l],h=l===A.pair;s(-20,a,u+20,c-a-.04,h?"#21978b":"#355564"),s(d,a,20-d,c-a-.04,h?"#21978b":"#46556b"),h&&s(-20,a,40,c-a,"#5eeeda44")});for(let[a,c,l,u]of uo(A))s(a,l,c-a,u-l,"#f4c96799");for(let a=-20;a<=20;a+=e?1:5){let c=a===0?"#b3d5e8aa":a%5?"#7499ba1a":"#7499ba40";s(a,-20,1.5/r,40,c),s(-20,a,40,1.5/r,c)}t.strokeStyle="#ffda83",t.lineWidth=e?.105:.31,t.strokeRect(A.x1,A.y1,A.x2-A.x1,A.y2-A.y1),t.fillStyle="#f9fbff",t.beginPath(),t.arc(0,0,e?.14:.46,0,Math.PI*2),t.fill();let o=iu(A);o&&(t.beginPath(),t.arc(o.u,o.v,e?.42:.93,0,Math.PI*2),t.fillStyle="#ce97ff",t.fill(),t.lineWidth=e?.12:.3,t.strokeStyle="#241434",t.stroke()),t.scale(1,-1),t.font="600 "+(e?1.05:3.1)+"px Inter, sans-serif",t.textAlign="center",t.fillStyle="#adbfce";for(let[a,c,l]of[["Y",0,-20.2],["X",21,1]])t.fillText(a,c,l);if(e)for(let a=-20;a<=20;a+=5)t.fillText(a,a,21.6),t.fillText(a,-21.5,-a+.3);t.restore()}function Qt(i=!1){let{distance:e,name:t}=yr(A),n=xe?.id==="odi";rn.indicate(xe?null:e),n&&(e=xe.result.indicated),xe&&(O("#instrument").innerHTML=$h(xe)),O("#bev").disabled=!!xe,O("#bev").title=xe?"Field controlled by QA setup":"Expand beam\u2019s-eye view",O("#odi").innerHTML=Number.isFinite(e)?e.toFixed(n?2:1)+" <em>cm</em>":"\u2014",O("#odiRow").title=t?"Optical distance to "+t:"Central axis misses all setup surfaces",O("#dims").innerHTML=Tf(A.x2-A.x1)+" \xD7 "+Tf(A.y2-A.y1)+" <em>cm</em>",Kt.active||Sp(O("#field")),O("#editor")&&Sp(O("#editor"),!0);for(let r of Ul("[data-key]")){let s=r.dataset.key,o=Ip(s);s==="slabs"&&(r.max=Ms(A)),s==="o.h"&&A.active==="slabs"&&(r.max=60-Kn(A,"slabs")),s==="depth"&&(r.max=it(A)||dt),r.type==="range"?(r.value=o,r.style.setProperty("--val",(o-r.min)/(r.max-r.min)*100+"%")):r.type==="number"&&document.activeElement!==r?r.value=r.step==="1"?o:zt(o):r.getAttribute("role")==="switch"&&r.setAttribute("aria-checked",o)}if(O("#laserWarning").hidden=Ni==="QA"||!Object.values(A.laserMm).some(Boolean),O("#qaReadout")&&B1(),O("#scan")&&F1(),O("#tankSetup")&&(C1(),Eh(A,Me.active,Oi.length)),O("#surveyPanel")&&il(O("#surveyPanel"),A,Me.active,bi.length),O("#tankReference")&&(O("#tankReference").textContent=it(A)?"water surface":"tank floor"),Kt.beamOn&&!rn.monitor.beamOn&&dn.beamStart(),rn.monitor.beamOn=Kt.beamOn,Object.assign(rn.monitor,Kt.monitor),rn.monitor.inventory=Pr?.state??A,rn.monitor.water=!!A.objects.water,rn.monitor.reading=xe||Pt||Me.active?null:A.objects.water?Je(A)?.depth:A.laser?Qn(A)?.distance:null,Kt.sync(e,t,Pt?"Finish the unknown shift in Laboratory to use the equipment.":xe?"Temporary QA station. Return to Laboratory to operate it.":Me.active?"Scan paused. Return to Laboratory to resume or stop it.":""),rs.sync(Me.active),O("#offset")){let r=vt(A,A.active);O("#offset").textContent=[r.x,-r.z,r.y].map(zt).join(" / ")+" cm"}for(let r of Ul(".rowInfo"))r.textContent="Y from "+Wt[A.pair].join(" to ")+" cm";An(i)}function Ip(i){return i==="slabs"?cn(A):i.startsWith("ref.")?(A.objects.water.detector??bo)[i.slice(4)]:i==="riseX"||i==="riseY"?A.objects.water[i]:i==="fill"?it(A):i==="mu"?is:i.startsWith("test.")?xe.values[i.slice(5)]:i.startsWith("laser.")?A.laserMm[i.slice(6)]:i==="depth"?Tf(Je(A).depth??0):i==="pair"?A.pair+1:i==="A"||i==="B"?A.leaves[A.pair][+(i==="B")]:i.startsWith("o.")?A.objects[A.active][i.slice(2)]:A[i]}function Go(i,e){if(Me.reset(),e=Math.round(e*10)/10,i.startsWith("o.")&&rs.reset(),i==="slabs")Hc(A,Math.round(e));else if(i==="mu")is=Math.round(e);else if(i.startsWith("test.")){let t=i.slice(5);xe.values[t]=Cn[xe.id].inputs[t].step===1?Math.round(e):e,Ho()}else if(i.startsWith("laser."))A.laserMm[i.slice(6)]=e;else if(i==="riseX"||i==="riseY")A.objects.water[i]=e;else if(i.startsWith("ref."))A.objects.water.detector[i.slice(4)]=e;else if(i==="fill")ru(A,e);else if(i==="depth")qr(A,e);else if(i==="pair")A.pair=Math.round(e)-1;else if(i==="A"||i==="B"){let t=A.leaves[A.pair];i==="A"?t[0]=Math.min(t[1],e):t[1]=Math.max(t[0],e)}else if(i.startsWith("o.")){let t=A.objects[A.active],n=i==="o.h"?e-t.h:0;t[i.slice(2)]=e,$r(A,n)}else/^[xy][12]$/.test(i)?A[i]=i[1]==="1"?Math.min(e,A[i[0]+"2"]):Math.max(e,A[i[0]+"1"]):A[i]=e}function pt(i,e,t,n,r="cm",s=!1,o=.1){let a=' data-key="'+i+'" aria-label="'+e+'" min="'+t+'" max="'+n+'" step="'+(i==="pair"?1:o)+'"';return'<div class="control"><div class="line">'+e+'<div class="numbers"><input type="number"'+a+"><em>"+r+'</em></div></div><input type="range"'+a+">"+(s?'<div class="ticks">'+[0,90,180,270,360].map(c=>"<span>"+c+"\xB0</span>").join("")+"</div>":"")+"</div>"}var Tr=(i,e)=>'<button class="switch" role="switch" data-key="'+i+'">'+Er(i)+e+"</button>",Dn=(i,e,t)=>"<section><h2>"+Er(i)+e+"</h2>"+t+"</section>",te=(i,e,t="")=>'<button class="'+t+'" data-act="'+i+'">'+e+"</button>",ut=(...i)=>'<div class="row">'+i.join("")+"</div>";function Lp(){return pt("pair","Leaf pair",1,60,"/ 60")+'<p class="rowInfo"></p>'+pt("A","Bank A tip",-20,20)+pt("B","Bank B tip",-20,20)+ut(te("open","Retract all"),te("round","Circle"),te("close","Close all"))}function T1(){return Dn("water","Chamber depth in water","<p>Replace the couch setup. Start with an empty tank or jump to a full tank at 5 cm depth and 100 cm water SSD.</p>"+te("buildTank","Build water setup","action")+te("scan","Set up water scan","action"))}function E1(){return`<section><details id="tankSetup" open>
    <summary>Tank setup <span id="volume"></span></summary>
    <p id="tankHint" role="status"></p>
    <details id="tankLevel"${xt(A)?" open":""}>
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
      ${ut(te("inspectLevel","Inspect vial"),te("tank","Tank view"))}
      <p>Center the bubble. Each screw pair sets the height difference across 40 cm in the tank\u2019s own axes.</p>
      ${pt("riseX","X screw pair",-xr,xr,"mm")}
      ${pt("riseY","Y screw pair",-xr,xr,"mm")}
      ${ut(te("tiltTank","Add tilt"),te("levelTank","Auto level"))}
    </details>
    ${pt("fill","Water column",0,dt)}
    ${ut(te("drain","Drain"),te("fillTank","Fill to 30 cm"))}
    ${ut(te("mount","Mount chamber"),te("plug","Connect cable"))}
    ${te("alignTank","Align surface to iso","action")}
    ${A.objects.chamber?"":ut(te("tank","Inspect tank"),te("scan","Quick setup"))}
  </details></section>`}function C1(){let i=it(A),e=A.objects.chamber,t=e?.mounted,n=t&&e.connected;O("#volume").textContent=zt(Ai**2*i/1e3)+" L";let r=(f,p,m)=>{let g=O('#tankSetup [data-act="'+f+'"]');g.disabled=Me.active||!!p,m&&(g.textContent=m)},{riseX:s,riseY:o}=A.objects.water,a=Math.acos(Wr(A.objects.water).y)/fe;O("#levelStatus").textContent=xt(A)?a.toFixed(3)+"\xB0 tilt":"Level",O("#levelStatus").classList.toggle("warning",xt(A)),O("#bubble").setAttribute("cx",8*s),O("#bubble").setAttribute("cy",-8*o);let c=(f,p)=>f?(f>0?"+":"\u2212")+p:"";O("#highSide").textContent=[c(s,"X"),c(o,"Y")].filter(Boolean).join(" and ")||"None";let l=Je(A);O("#levelOffset").textContent=l?.offset!=null?"Axis offset "+(Math.round(l.offset*1e3+1e-8)/100).toFixed(2)+" mm":"Bubble moves uphill",r("tiltTank",!1),r("levelTank",!xt(A)),r("drain",!i),r("fillTank",i===dt),r("mount",!1,t?"Unmount":"Mount chamber"),r("plug",!t,n?"Disconnect":"Connect cable"),r("alignTank",!i||xt(A));let{error:u}=xn(A,l),d=O("#tankHint"),h=u||"Ready to measure. Adjust cavity depth below.";d.textContent!==h&&(d.textContent=h)}function Pf(){Kt.active?dn.consoleReading():dn.reading(A)}function Dp(){let i=Ts(A);if(!i.error)return Oi.push(i),Pf(),i}function Fp(){let i=Zr(A);if(!i.error)return bi.push(i),Pf(),"Saved "+i.width+" \xD7 "+i.width+" cm \xB7 X "+zt(i.x)+" cm \xB7 "+i.reading.toFixed(2)+" a.u."}function kp(i,e){!Me.active&&!xe&&!Pt&&yd(A,i,e)&&Me.reset(),Qt()}function If(){let i=Je(A),e=We?vd(A,i,is):xn(A,i);return e.error?!1:(We?(Fn=e,oi.push(e)):_i.set(e.depth,e.reading),Pf(),!0)}function R1(){let i=(e,t)=>`
    <label>${t} (cm)
      <input type="number" data-scan="${e}" min="${e==="step"?.1:0}"
        max="${dt}" step="0.1" value="${Vs[e]??""}" required>
    </label>`;return`<details id="autoScan">
    <summary>Auto scan <span id="runState"></span></summary>
    <div class="scanInputs">
      ${i("start","Start")}${i("end","End")}${i("step","Step")}
    </div>
    <p id="planHint"></p>
    <progress id="scanProgress" aria-label="Depths sampled" hidden></progress>
    ${ut(te("runScan","Start scan"),te("stopScan","Stop"))}
  </details>`}function Up(){return Wh(Vs.start,Vs.end,Vs.step)}function P1(i,e){let{depths:t,shortLastStep:n,error:r}=Up(),{active:s,status:o,count:a}=Me;for(let f of Ul("#autoScan input, #panel [data-key]"))f.disabled=s;let c=O('[data-act="runScan"]');c.disabled=!!(r||i),c.textContent=o==="running"?"Pause":o==="paused"?"Resume":"Start scan",O('[data-act="stopScan"]').hidden=!s;let l=O("#scanProgress");l.hidden=o==="idle",l.max=t?.length||1,l.value=a;let u={running:"Running",paused:"Paused",complete:"Complete",stopped:"Stopped"};O("#runState").textContent=o==="idle"?"":u[o]+" \xB7 "+a+" / "+Me.depths.length;let d=O("#planHint");if(d.classList.toggle("warning",!!(r||i)),r||i){d.textContent=r||i;return}if(a){let f=Me.depths[a-1],p=We?e.at(-1):e.find(g=>g.depth===f),m=[zt(f)+" cm"];p.pdd!=null?m.push(zt(p.pdd)+"% PDD"):m.push(We?p.charge.toFixed(3)+" nC":zt(p.reading)+" a.u."),We&&m.push(a*is+" MU logged"),d.textContent=m.join(" \xB7 ");return}let h=[t.length+" depths"];We&&h.push(t.length*is+" MU total"),n&&h.push("shorter final step"),e[0]?.pdd==null&&!t.includes(mo)&&h.push("no 2 cm point for PDD"),d.textContent=h.join(" \xB7 ")}function I1(){return`<div id="meter">
    <div class="row" role="group" aria-label="Measurement mode">
      <button data-act="signalMode">Signal</button>
      <button data-act="chargeMode">Electrometer</button>
    </div>
    <div id="liveSignal" class="line"><strong>Synthetic signal</strong><output id="signal"></output></div>
    <div id="electrometer" hidden>
      ${pt("mu","Monitor units",1,po,"MU",!1,1)}
      <div class="chargeDisplay" aria-live="polite">
        <div class="line"><strong>Simulated charge</strong><output id="charge"></output></div>
        <div id="held"></div>
      </div>
      ${ut(te("expose","Expose & log"),te("zeroMeter","Zero display"))}
    </div>
    ${ut(te("record","Record point"),te("review","Review"))}
    <p id="recordHint"></p>
    ${R1()}
    <div id="trace"></div>
  </div>`}function Bp(i){let{error:e,depth:t,reading:n}=xn(A,i),r=We?br(oi):Ha(_i);for(let[l,u]of[["chargeMode",We],["signalMode",!We]]){let d=O('[data-act="'+l+'"]');d.disabled=Me.active,d.classList.toggle("on",u),d.setAttribute("aria-pressed",u)}O("#electrometer").hidden=!We,O("#liveSignal").hidden=We;let s=O('[data-act="record"]');s.hidden=We;let o=r[0]?.pdd!=null,a;if(We)O("#charge").textContent=(Fn?.charge??0).toFixed(3)+" nC",O("#held").textContent=Fn?"Held \xB7 "+zt(Fn.depth)+" cm \xB7 "+Fn.mu+" MU \xB7 "+(Fn.charge/Fn.mu).toFixed(5)+" nC/MU":"Each exposure starts at zero.",O('[data-act="expose"]').disabled=Me.active||!!e,O('[data-act="zeroMeter"]').disabled=Me.active||!Fn,a=o?"PDD uses charge per MU. Try doubling the monitor units at the same depth.":"Expose at 2 cm to normalize charge per MU to 100%.";else{O("#signal").textContent=e?"\u2014":zt(n)+" a.u.";let l=_i.has(t);s.disabled=Me.active||!!e||l,s.textContent=l?"Recorded \u2713":"Record point",a=o?"PDD normalized at 2 cm. Try depths of 0, 1, 5, 10, 20 and 30 cm.":"Record the peak at 2 cm to normalize your readings to 100%."}let c=O('[data-act="review"]');c.disabled=!r.length,c.textContent="Review ("+r.length+")",O("#recordHint").textContent=e||a,O("#recordHint").hidden=Me.active,P1(e,r),O("#trace").innerHTML=r.length?pf(r,t):""}function Ef(){let i=We?br(oi):Ha(_i);Sn(We?"Simulated electrometer log":"Synthetic depth scan",`<p>100 cm water SSD \xB7 10 \xD7 10 cm field \xB7 On axis<br>
      ${We?"Each row is a separate exposure. The plot combines repeats at the same depth. PDD uses charge per MU relative to 2 cm.":"PDD (%) = 100 \xD7 signal at depth / signal at 2 cm."}
      ${i[0]?.pdd==null?"Record the peak at 2 cm to calculate PDD.":""}</p>
    ${pf(i)}
    ${ut(te("export","Download CSV"),te("clear","Clear readings"))}
    <table id="samples">
      <thead><tr><th>Depth (cm)</th>
        ${We?"<th>MU</th><th>nC</th><th>nC/MU</th>":"<th>Signal (a.u.)</th>"}
        <th>PDD (%)</th><th></th></tr></thead>
      <tbody>${i.map(({depth:t,reading:n,pdd:r,mu:s,charge:o},a)=>`
        <tr><td>${zt(t)}</td>
          ${We?`<td>${s}</td><td>${o.toFixed(3)}</td><td>${n.toFixed(5)}</td>`:`<td>${zt(n)}</td>`}
          <td>${r==null?"\u2014":zt(r)}</td>
          <td><button data-act="drop-${We?a:t}" aria-label="Delete reading ${a+1} at ${t} cm">${Er("remove")}</button></td></tr>`).join("")}
      </tbody>
    </table>`)}function L1(){if(We)return Rr("mpvl-synthetic-charge.csv",$c(br(oi)));Rr("mpvl-synthetic-depth-scan.csv",xd(Ha(_i)))}function Rr(i,e){let t=document.createElement("a");t.href=URL.createObjectURL(new Blob([e],{type:"text/csv"})),t.download=i,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)}function D1(){return Dn("water","Chamber depth in water",`<div id="scan">
      <div class="line">Water SSD <output id="ssd"></output></div>
      <div class="line">Central axis offset <output id="axisOffset"></output></div>
      <p id="scanStatus"></p>
      <div id="depthControl">${pt("depth","Cavity depth",0,dt)}</div>
      ${te("immerse","Move cavity to 5 cm depth","action")}
      ${I1()}
      ${ut(te("tank","Inspect tank"),te("scan","Reset scan"))}
    </div>`)}function F1(){let i=Je(A);Bp(i);let{vertical:e,ssd:t,offset:n,depth:r,submerged:s}=i,o=u=>u==null?"\u2014":zt(u)+" cm";O("#ssd").textContent=o(t),O("#axisOffset").textContent=o(n),O("#depthControl").hidden=!s||xt(A);let a=it(A),c=O('[data-act="immerse"]');if(c.hidden=s||r==null||xt(A),c.hidden||(c.textContent="Move cavity to "+Math.min(5,a)+" cm depth"),!a){O("#scanStatus").textContent="Tank empty. The chamber stays at its current height during filling.";return}if(xt(A)){O("#scanStatus").textContent="Water stays horizontal. Vertical depth = "+o(r)+". Level the tank to use the depth control.";return}let l=[];e?t==null&&l.push("The central axis misses the water surface."):l.push("Set gantry to 0\xB0 for the fixed-SSD exercise. Depth is vertical."),r==null?l.push("Cavity outside the tank footprint. Adjust X or Y."):s?n>1e-7?l.push("Cavity off axis. Check the chamber and couch offsets."):e&&t!=null&&l.push("On axis. Source to cavity = water SSD + depth = "+o(t+r)+"."):l.push(r<0?o(-r)+" above water.":o(r-a)+" below the water volume."),O("#scanStatus").textContent=l.join(" ")}var xe=null,Pr=null;function Ho(){xe.result=qa(xe.id,xe.values),A=xe.result.s}function Cf(){xe&&(A=Pr.state,Ee=Pr.camera,O("#view").value=Pr.view,xe=Pr=null)}function kl(i,e){Pt=null,i==="laser"?Cf():(Pr||(Pr={state:A,camera:Ee,view:O("#view").value}),xe=e??{id:i,values:yo(i)},Ho(),si(["angles","wl"].includes(i)?"Perspective":"Isocenter"),i==="output"&&(Ee.target.y=-15,Ee.el=12*fe)),Ot(),yi.scrollTop=0}function k1(){return xe?.seed?`<div id="practice">Set ${xe.seed} \xB7 Station ${xe.index+1} / ${Zi.length}
    ${ut(te("retrySet","Retry"),te("endSet","End set"),!xe.hidden&&xe.index+1<Zi.length?te("nextSet","Next \u2192","on"):"")}
    ${xe.hidden?"Investigate the reading, then reveal the error.":"Record the result before leaving this station."}
  </div>`:`<details id="practice">
    <summary>Repeatable QA practice</summary>
    <p>Investigate one hidden fault at each of ${Zi.length} stations. Share the set number to repeat the same sequence.</p>
    <label class="line">Set number <span class="numbers"><input id="setNumber" type="number" min="1" max="999999" step="1" required value="${1+Math.floor(Math.random()*999999)}"></span></label>
    ${te("startSet","Start practice","action")}
  </details>`}function Np(i){let e=i??(xe?jh(xe):Od(A));if(!e)return;Cr.push(e);let t=O('[data-act="logQA"]');return t&&(t.textContent="Log ("+Cr.length+")"),e}function U1(){let i=ut(te("qa-couch","Couch shift"),te("qa-laser","Laser shift"))+te("qa-unknown","Try an unknown shift","action");return A.objects.bb?Dn("QA","Room laser check",`<div id="qaReadout">
      <div class="line">Laser to BB distance <output id="qaDistance"></output></div>
      <div id="qaViews"></div>
      <div class="qaLegend"><span>\uFF0B Lasers</span><span>\u25CB BB center</span><span>\u25CF Iso</span></div>
      <table id="qaVectors">
        <thead><tr><th>Room (mm)</th><th>X</th><th>Y</th><th>Z</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>
    <p id="qaHint"></p>
    ${Pt?"":te("saveQA","Record laser check","action")}
    ${ut(te("bbIso","BB to iso"),te("inspectBB","Inspect BB"))}
    ${Pt?ut(te("guess-couch","Couch moved"),te("guess-laser","Lasers moved")):'<p class="qaNote">Each example replaces the couch setup and resets the lasers.</p>'+i}`)+(Pt?"":wp()):Dn("QA","Room laser check","<p>Compare the room lasers with the center of a ball-bearing (BB) phantom at mechanical isocenter.</p><p>Replace the couch setup with the BB phantom. Start centered or choose a 5 mm mismatch to investigate.</p>"+te("qa-baseline","Set up laser check","action")+i)+wp()}function wp(){return Dn("laser","Laser offsets from iso",Tr("laser","Room lasers")+"<p>Shift the simulated laser planes in room coordinates. Offsets stay active across tabs.</p>"+pt("laser.x","Lateral \xB7 X",-5,5,"mm")+pt("laser.y","Longitudinal \xB7 Y",-5,5,"mm")+pt("laser.z","Vertical \xB7 Z",-5,5,"mm")+te("zeroLasers","Zero laser offsets","action"))}function B1(){let i=Qn(A);Pt||(O('[data-act="saveQA"]').disabled=!A.laser);let{ball:e,laser:t,residual:n,distance:r}=i;O("#qaViews").innerHTML=gl(i,A.laser),O("#qaDistance").textContent=A.laser?zt(r)+" mm":"\u2014";let s=(c,l)=>{let u=l.map(d=>{let h=Math.round(d*10)/10;return"<td>"+(h>0?"+":"")+zt(h)+"</td>"});return"<tr><th>"+c+"</th>"+u.join("")+"</tr>"};if(Pt){O("#qaVectors tbody").innerHTML=s("Laser \u2212 BB",n),O("#qaHint").textContent="What shifted at the start? Choose BB to iso to test whether recentering removes the mismatch.";return}O("#qaVectors tbody").innerHTML=s("BB \u2212 iso",e)+(A.laser?s("Laser \u2212 iso",t)+s("Laser \u2212 BB",n):"");let o=Math.hypot(...e)>1e-8,a="All three centers coincide. Compare the two 5 mm examples below.";A.laser?o&&r<1e-8?a="The lasers meet the ball away from isocenter. Choose BB to iso to expose the offset.":o?a="The ball is off isocenter. Choose BB to iso and check whether the mismatch remains.":r>1e-8&&(a="The ball is at isocenter. The remaining difference comes from the lasers. Try zeroing their offsets below."):a="Turn on Room lasers below to compare the centers.",O("#qaHint").textContent=a}var Op=["Machine","Field","Couch","Equipment","QA"];function Ot(){if(dn.forget(),rs.reset(),Me.reset(),O("nav").innerHTML=Op.map(e=>te(e,Er(e)+e,Ni===e?"on":"")).join(""),Ni==="QA"&&(yi.innerHTML=Xh(xe?.id??"laser",Cr.length)+k1()+(xe?qh(xe,pt,te,ut):U1()),O("#procedure").onchange=e=>kl(e.target.value)),Ni==="Machine"&&(yi.innerHTML=Dn("rotation","Rotation",pt("g","Gantry",0,360,"\xB0",!0)+pt("c","Collimator",0,360,"\xB0",!0))+Dn("imaging","Imaging",Tr("mv","MV EPID")+Tr("kv","kV source & detector"))+Dn("eye","Visualization",Tr("laser","Room lasers")+Tr("light","Light field")+Tr("beam","Beam path")+Tr("markers","Source & isocenter"))),Ni==="Field"&&(yi.innerHTML=Dn("slider","Jaw positions",Tr("cut","Head cutaway")+ut(...[5,10,20,40].map(e=>te("jaw"+e,e+" \xD7 "+e)))+["x1","x2","y1","y2"].map(e=>pt(e,e.toUpperCase(),-20,20)).join("")+"<p>Signed edges at isocenter in cm.</p>")+Dn("mlc","Multileaf collimator",te("edit",Er("expand")+"Open leaf editor","action")+Lp())),Ni==="Couch"&&(yi.innerHTML=Dn("move","Couch position",pt("x","Lateral \xB7 X",-30,30)+pt("y","Longitudinal \xB7 Y",-100,100)+pt("z","Vertical \xB7 Z",...xl)+pt("rot","Rotation",-90,90,"\xB0")+ut(te("home","Home couch"),te("surface","Top to iso"))+ut(te("saveODI","Record ODI"),te("odiBook",'Notes <span class="noteCount"></span>'))+"<p>Z is the tabletop height relative to isocenter. Positive Y moves toward the gantry at 0\xB0.</p>")+Dn("locate","Alignment","<p>"+(A.active?ct[A.active][0]+' \xB7 X / Y / Z<br><span id="offset"></span>':"Place equipment to track a reference point.")+"</p>"+(A.active?te("align","Align with isocenter","action"):"")+te("iso","Inspect isocenter","action"))),Ni==="Equipment"){let e=A.active,t=A.objects[e],n=Mt(A),r=A.objects.water&&A.objects.chamber;yi.innerHTML=(e?rs.panel():"")+(n?E1()+Th(A,pt,te,ut):Oi.length?te("reviewPairs","Reference pairs ("+Oi.length+")","action"):"")+(r?D1()+Dd(te,ut):bi.length?te("surveyReview","Field survey ("+bi.length+")","action"):"")+Dn("Equipment","Equipment tray",Object.entries(ct).map(([s,[o]])=>te("add-"+s,Er(s)+o+"<span>"+(A.carried[s]?"Carried \xB7 place":s===e?"Selected":A.objects[s]?"On couch":["slabs","bb","water"].includes(s)&&["slabs","bb","water"].some(a=>A.objects[a])?"Replace":"+ Add")+"</span>","equip "+(e===s?"on":""))).join(""))+(n?"":r?te("buildTank","Build water setup","action"):T1())+(t?Dn("move",ct[e][0],"<p>Room X / Y / Z at "+{water:'<span id="tankReference"></span>',slabs:"top center",bb:"ball center",chamber:"cavity center",ruler:"top center"}[e]+'<br><span id="offset"></span></p>'+ut(te("align","Align to iso"),te("center","Center"),te("remove",Er("remove")+"Remove"))+(e==="slabs"?pt("slabs","Solid water \xB7 2 cm each",1,Ms(A),"slabs",!1,1):"")+pt("o.x","Lateral offset",-25,25)+pt("o.y","Longitudinal offset",-100,50)+pt("o.h","Base above couch",0,60-Kn(A,e))+pt("o.r","Rotation",-180,180,"\xB0")+te("iso","Inspect isocenter","action")):"")}let i=O("#autoScan");i&&(i.ontoggle=()=>{!i.open&&i.isConnected&&Me.pause()}),Tp(),Qt()}function Sn(i,e){Kt.interrupt(),Me.pause(),wn.suspend(),O("#content").innerHTML="<h2>"+i+'<div class="push"></div><button id="dismiss" aria-label="Close">'+Er("close")+"</button></h2>"+e,O("#dismiss").onclick=()=>qn.close(),Tp(),qn.showModal(),qn.scrollTop=0,An()}qn.onclose=()=>{qn.open||(O("#content").innerHTML="",wn.resume(),Qt())};function zp(){Sn("Beam\u2019s eye view",'<canvas width="1024" height="1024" id="editor"></canvas><p>Collimator coordinates at isocenter (cm). Click a row to select it. Drag from the left or right half to move that bank\u2019s tip. Gold outlines the jaws.</p>'+Lp());let i=O("#editor"),e=null;function t(n){let r=i.getBoundingClientRect(),s=Math.min(r.height,r.width),o=(n.clientX-r.left-r.width/2)*46/s,a=(r.top+r.height/2-n.clientY)*46/s;if(n.type==="pointerdown"){let c=Wt.findIndex(([l,u])=>a>=l&&a<u);if(c<0)return;A.pair=c,e={x:o,key:o<0?"A":"B"},i.setPointerCapture(n.pointerId)}else if(e&&Math.abs(e.x-o)>.06)Go(e.key,Oe(o,-20,20));else return;Qt(!0)}i.onpointerdown=i.onpointermove=t,i.onlostpointercapture=()=>e=null,Qt()}function Vo(i){if(i==="saveODI"){if(xe||Me.active)return;let e=yh(A);e&&(zs.push(e),dn.odi(A))}if(i==="odiBook")return Sn("Optical distance notes",Sh(zs,ut,te));if(i==="exportODI")return Rr("mpvl-optical-distance.csv",_h(zs));if(i==="clearODI")return Sn("Clear optical distance notes?","<p>Keep the current couch position and all other records.</p>"+te("confirmODI","Clear notes","action"));if(i==="confirmODI"&&(zs.length=0,qn.close()),i==="endSet")return kl("laser");if(["startSet","retrySet","nextSet"].includes(i)){let e=O("#setNumber");if(e&&!e.reportValidity())return;let t=e?e.valueAsNumber:xe.seed,n=e?0:xe.index+ +(i==="nextSet");return kl(Zi[n],$a(t,n))}if(i==="saveQA")return Np();if(i==="logQA")return Sn("Synthetic QA log",Yh(Cr,te,ut));if(i==="csvQA")return Rr("mpvl-synthetic-qa.csv",Zh(Cr));if(i==="clearQA")return Sn("Clear all QA records?",te("confirmClearQA","Clear records","action"));if(i==="confirmClearQA"){Cr.length=0,qn.close(),Ot();return}if(i==="resetQA")return kl(xe.id);if(i==="hiddenQA"||i==="revealQA"){xe.hidden=i==="hiddenQA",xe.hidden&&nu(xe.id,xe.values),Ho(),Ot(),yi.scrollTop=0;return}if(i==="faultQA"&&(tu(xe.id,xe.values,!0),Ho()),Op.includes(i)){i!=="QA"&&(Cf(),Pt=null),Ni=i,Ot(),yi.scrollTop=0;return}if(i.startsWith("qa-")&&(Pt=i==="qa-unknown"?Math.random()<.5?"couch":"laser":null,jr(A,Pt??i.slice(3)),Ot(),yi.scrollTop=0),i.startsWith("guess-")&&Pt){let e=i.slice(6)===Pt,t=Pt==="couch"?"The couch moved the ball \u22123 mm in X and +4 mm in Y. Returning the ball to isocenter removes the full 5 mm mismatch.":"The lasers moved +3 mm in X and \u22124 mm in Y. The ball started at isocenter, so recentering leaves the 5 mm mismatch unchanged.";Pt=null,Ot(),Sn(e?"Correct diagnosis":"Review the shift","<p>"+t+"</p>");return}if(i==="bbIso"&&gn(A,"bb"),i==="zeroLasers"&&(A.laserMm={x:0,y:0,z:0}),(i==="inspectBB"||i.startsWith("qa-"))&&(si("Custom"),Ee.target=vt(A,"bb"),Ee.az=33*fe,Ee.el=21*fe,Ee.dist=34*Math.max(1,lt.clientHeight/lt.clientWidth)),i.startsWith("jaw")){let e=+i.slice(3)/2;A.x1=A.y1=-e,A.x2=A.y2=e}if(i==="edit"){zp();return}if(i==="runScan"){Me.status==="running"?Me.pause():Me.status==="paused"?Me.resume():(Me.start(Up().depths),O("#autoScan").scrollIntoView({block:"center"}));return}if(i==="stopScan")return Me.stop();if((["chargeMode","signalMode","align","center","immerse","clearConfirmed"].includes(i)||i.startsWith("drop-"))&&Me.reset(),(i==="chargeMode"||i==="signalMode")&&(We=i==="chargeMode"),i==="zeroMeter"&&(Fn=null),(i==="expose"||i==="record")&&(Me.reset(),If()),i==="surveySave"&&!Me.active&&Fp(),i==="surveyReview"){Sn("Profiles &amp; output factors",Fd(bi,te,ut));let e=O("#logProfile");e&&(e.onclick=()=>{Rp.save("profile",Wa(bi)),e.textContent="Saved to shift"});return}if(i==="surveyExport")return Rr("mpvl-synthetic-survey.csv",bd(bi));if(i==="surveyClear")return Sn("Clear the field survey?",te("clearSurveyConfirmed","Clear survey","action"));if(i==="clearSurveyConfirmed"&&(bi.length=0,qn.close(),O("#surveyPanel")||Ot()),i==="reviewPairs")return Sn("Reference detector pairs",Ch(Oi,te,ut));if(i==="exportPairs")return Rr("mpvl-synthetic-reference.csv",wd(Oi));if(i==="clearPairs")return Sn("Clear reference pairs?","<p>The signal and exposure logs will stay unchanged.</p>"+te("confirmPairs","Clear pairs","action"));if(i==="confirmPairs"&&(Oi.length=0,qn.close(),Mt(A)||Ot()),i==="review")return Ef();if(i==="export")return L1();if(i.startsWith("drop-")){let e=Number(i.slice(5));if(We?(oi[e]===Fn&&(Fn=null),oi.splice(e,1)):_i.delete(e),We?oi.length:_i.size)return Ef();qn.close()}if(i==="clear"){Sn(We?"Clear electrometer log?":"Clear signal readings?","<p>The other measurement mode and tank setup will stay unchanged.</p>"+te("clearConfirmed","Clear readings","action"));return}if(i==="clearConfirmed"&&(We?(oi.length=0,Fn=null):_i.clear(),qn.close()),["attachRef","plugRef","homeRef","savePair"].includes(i)){if(Me.active)return;let e=A.objects.water;i==="attachRef"&&Ya(A,!e.detector),i==="plugRef"&&(e.detector.connected=!e.detector.connected),i==="homeRef"&&Object.assign(e.detector,bo),i==="savePair"&&Dp()}if(["drain","fillTank","mount","plug","alignTank","tiltTank","levelTank"].includes(i)){if(Me.active)return;if(Me.reset(),(i==="drain"||i==="fillTank")&&Go("fill",i==="drain"?0:dt),i==="tiltTank"||i==="levelTank"){let e=i==="tiltTank";Object.assign(A.objects.water,{riseX:e?2.4:0,riseY:e?-1.8:0})}i==="alignTank"&&gn(A,"water"),i==="plug"&&ja(A,!A.objects.chamber.connected),i==="mount"&&(A.objects.chamber?.mounted?delete A.objects.chamber:Va(A),A.active="water",Ot())}(i==="scan"||i==="buildTank")&&(i==="scan"?fo(A):za(A),Ot(),yi.scrollTop=0),(i==="inspectRef"||i==="inspectLevel"||i==="tank")&&wn.exit(),i==="inspectRef"&&(si("Custom"),Ee.target=_o(A),Ee.az=(A.rot+A.objects.water.r-20)*fe,Ee.el=29*fe,Ee.dist=72*Math.max(1,lt.clientHeight/lt.clientWidth)),i==="inspectLevel"&&(si("Custom"),Ee.target=new M(...Oa).applyMatrix4(ln(A,"water")),Ee.az=(A.rot+A.objects.water.r)*fe,Ee.el=85*fe,Ee.dist=24*Math.max(1,lt.clientHeight/lt.clientWidth)),(i==="scan"||i==="buildTank"||i==="tank")&&(si("Custom"),Ee.target=vt(A,"water"),Ee.target.y+=dt/2-it(A),Ee.az=-18*fe,Ee.el=12*fe,Ee.dist=(Mt(A)?138:118)*Math.max(1,lt.clientHeight/lt.clientWidth)),i==="immerse"&&qr(A,5),i==="iso"&&si("Isocenter"),i==="home"&&Object.assign(A,{x:0,y:0,z:-10,rot:0}),i==="surface"&&(A.z=0),i==="align"&&gn(A,A.active),i==="center"&&(rs.reset(),Object.assign(A.objects[A.active],{x:0,y:0,r:0}),$r(A)),i==="remove"&&(So(A,A.active),Ot()),i.startsWith("add-")&&(su(A,i.slice(4)),Ot()),["round","open","close"].includes(i)&&(A.leaves=Wt.map(([e,t])=>{let n=i==="open"?20:i==="close"?0:Math.round(10*Math.sqrt(Math.max(0,25-((e+t)/2)**2)))/10;return[-n,n]})),i==="confirm"&&(qn.close(),_i.clear(),oi.length=0,bi.length=0,Oi.length=0,Fn=null,is=100,Vs={...Ep},We=!1,Cr.length=0,zs.length=0,Kt.reset(),Cf(),Pt=null,O("#door").checked=rn.stats.door=!1,O("#lighting").value=rn.stats.lighting=1,wn.reset(),A=vr(),Ni="Machine",Ot(),si(),yi.scrollTop=0),Qt()}document.addEventListener("click",i=>{let e=i.target.closest("button");if(e){if(e.dataset.place){rs.act(e.dataset.place),e.dataset.place!=="toggle"&&dn.placement(A);return}e.dataset.act&&Vo(e.dataset.act),e.dataset.key&&(A[e.dataset.key]=!A[e.dataset.key],e.dataset.key==="cut"&&si(A.cut?"Head":"Perspective"),Qt())}});document.addEventListener("input",i=>{let e=i.target;if(e.dataset.scan){Me.reset(),Vs[e.dataset.scan]=Number.isFinite(e.valueAsNumber)?e.valueAsNumber:null,Bp(Je(A));return}e.type!=="range"||!e.dataset.key||(Go(e.dataset.key,+e.value),Qt(!0))});document.addEventListener("change",i=>{let e=i.target;if(e.dataset.survey&&e.closest("#surveyPanel"))return kp(e.dataset.survey,e.value===""?NaN:+e.value);if(e.dataset.setting){let t=e.dataset.setting;xe.values[t]=Cn[xe.id].inputs[t].options[e.selectedIndex],Ho(),Qt();return}e.type!=="number"||!e.dataset.key||(e.value!==""&&Go(e.dataset.key,Oe(+e.value,+e.min,+e.max)),e.value=Ip(e.dataset.key),Qt())});document.addEventListener("keydown",i=>{i.key==="Enter"&&i.target.type==="number"&&i.target.blur(),!Kt.active&&i.key==="Escape"&&!qn.open&&document.body.classList.remove("wide")});O("#laserWarning").onclick=()=>Vo("QA");O("#help").onclick=()=>Sn("Lab guide",`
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
<p>In Studio open Controller, enable it and press a button. The left stick moves and the right stick looks. Use \xD7 to interact, \u25CB to back out, \u25A1 to crouch and \u25B3 for Map. D-pad up and down highlights controls. Left and right adjust values. L1 opens Shift log, R1 approaches the next stop and Options opens Studio. Sound starts enabled. Click or press a key to activate browser audio. The Movement &amp; doors slider adjusts shoes, carts, switches and doors.</p>
<h3>Explore the department</h3>
<p>Choose BB phantom round trip in the activity list. Follow the maze to the door. Click its prompt or press E to open it, then follow the signs to Storage. Map and Go to offer assisted travel. If stopped at the closed vault door, open it and choose your destination again.</p>
<p>Take the BB from its shelf and place it using the couch pendant. Compare the ball center with the room lasers at the control console and record the difference in the QA log. The beam stays off. Collect the phantom at the pendant and return it to storage.</p>
<p>When carrying equipment, look down or open Cart to check the load. With solid water on the couch, use the pendant to add a 2 cm slab at fixed couch height. At the default setup the ODI drops from 100 to 98 cm.</p>
<p>For Winston\u2013Lutz \xB7 Four views, take the BB and choose Prepare Winston\u2013Lutz at the pendant. In Control, close the door, inspect both feeds and confirm room clearance. At each cardinal angle enable and start a separate simulated exposure. Compare the U and V offsets in mm. Review opens the shared QA log.</p>
<p>For star shot, picket fence or field coincidence, prepare solid water at the pendant. Mark the light field for coincidence. In Control, select each aperture and request a separate exposure. Inspect the composite and save it to your shift. Compare a baseline with a repeatable hidden fault.</p>
<p>For Output factors, prepare the water setup. At Control, use the suggested square sizes with the chamber centered. Review the ratios to the 10 cm square and save them to the shift.</p>
<h3>Daily investigation</h3>
<p>Open Shift log or the lounge rounds board. Start the daily request, then choose Prepare pattern at the pendant. Collect and save the whole baseline at Control. Repeat from the pendant with the suggested fault, then enter a comparison in Shift log or talk to the requesting colleague. Browse other dates without losing these observations during the session.</p>
<h3>Follow a physics shift</h3>
<p>Studio \u2192 Start shift in Physics opens the office from either mode with staff visits enabled. If stopped at the vault door, open it and repeat the shortcut. In rooms 04\u201307, use Room controls to try the lights, storage and door. Staff will wait at a closed door. Shift log shows who is visiting. Guests return on their own.</p>
<p>At the lounge board, press E and choose Start shift. Review the six tasks, then walk to the next room or select Visit. Department \u2192 Shift log shows the same observations. Its clock points to the first unsaved round. Click Talk to or face a colleague and use the indicated interaction key. Staff move around their own work areas as you explore. Give them room to pass.</p>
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
<a target="_blank" rel="noopener" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5651554/">Millennium 120 leaf geometry</a> \xB7 40 inner 5 mm pairs and 20 outer 10 mm pairs at isocenter</p>`);O("#reset").onclick=()=>Sn("Reset lab?","<p>Clear all readings, optical distance notes and QA records and restore the initial machine, field, camera and solid water setup.</p>"+te("confirm","Reset lab","action"));O("#bev").onclick=zp;O("#fit").onclick=()=>si();O("#view").onchange=i=>si(i.target.value);O("#full").onclick=()=>{document.body.classList.toggle("wide")&&Me.pause()};document.addEventListener("visibilitychange",()=>{document.hidden&&Me.pause()});function Lf(i){if(!wn.held){if(wn.pose){O("#walkFov").value=Math.round(wn.pose.fov*i),O("#walkFov").oninput();return}Ee.dist=Oe(Ee.dist*i,24,1480),An(!0)}}O("#plus").onclick=()=>Lf(.8);O("#minus").onclick=()=>Lf(1.25);lt.onwheel=i=>{i.preventDefault(),Lf(Math.exp(Oe(i.deltaY,-180,180)*.0014))};lt.oncontextmenu=i=>i.preventDefault();var ns;lt.onpointerdown=i=>{document.pointerLockElement||(lt.setPointerCapture(i.pointerId),ns=i)};lt.onlostpointercapture=()=>ns=null;lt.onpointermove=i=>{if(!ns||!(i.buttons&3))return;let e=i.clientX-ns.clientX,t=i.clientY-ns.clientY;if(wn.pose)return ns=i,wn.drag(e,t);if(i.buttons===2||i.shiftKey){let n=Ee.dist*.59/lt.clientHeight;Ee.target.addScaledVector(new M(Math.cos(Ee.az),0,-Math.sin(Ee.az)),-e*n),Ee.target.addScaledVector(new M(-Math.sin(Ee.el)*Math.sin(Ee.az),Math.cos(Ee.el),-Math.sin(Ee.el)*Math.cos(Ee.az)),t*n)}else Ee.az-=e*.008,Ee.el=Oe(Ee.el+t*.008,-.23,1.569);ns=i,O("#view").value="Custom",An(!0)};var Ap=lt.clientWidth/lt.clientHeight;new ResizeObserver(()=>{if(Kt.active)return An();let i=lt.clientWidth/lt.clientHeight;i!==Ap&&O("#view").value!=="Custom"?si(O("#view").value):An(),Ap=i}).observe(lt);si();Ot();})();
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
