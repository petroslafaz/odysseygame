(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,ee=1028,te=1029,D=1030,ne=1031,re=1033,O=33776,ie=33777,k=33778,ae=33779,A=35840,oe=35841,se=35842,ce=35843,le=36196,ue=37492,de=37496,fe=37488,pe=37489,me=37490,he=37491,ge=37808,_e=37809,ve=37810,ye=37811,be=37812,xe=37813,Se=37814,Ce=37815,we=37816,Te=37817,Ee=37818,De=37819,Oe=37820,ke=37821,Ae=36492,je=36494,Me=36495,Ne=36283,Pe=36284,Fe=36285,Ie=36286,Le=2300,Re=2301,j=2302,ze=2303,Be=2400,Ve=2401,M=2402,He=3200,Ue=`srgb`,We=`srgb-linear`,Ge=`linear`,Ke=`srgb`,qe=7680,Je=35044,Ye=2e3;function Xe(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ze(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function $e(){let e=Qe(`canvas`);return e.style.display=`block`,e}var et={};function tt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function rt(...e){e=nt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function it(...e){e=nt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function at(...e){let t=e.join(` `);t in et||(et[t]=!0,rt(...e))}function ot(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var st={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ct=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},lt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ut=1234567,dt=Math.PI/180,ft=180/Math.PI;function pt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(lt[e&255]+lt[e>>8&255]+lt[e>>16&255]+lt[e>>24&255]+`-`+lt[t&255]+lt[t>>8&255]+`-`+lt[t>>16&15|64]+lt[t>>24&255]+`-`+lt[n&63|128]+lt[n>>8&255]+`-`+lt[n>>16&255]+lt[n>>24&255]+lt[r&255]+lt[r>>8&255]+lt[r>>16&255]+lt[r>>24&255]).toLowerCase()}function mt(e,t,n){return Math.max(t,Math.min(n,e))}function ht(e,t){return(e%t+t)%t}function gt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function _t(e,t,n){return e===t?0:(n-e)/(t-e)}function vt(e,t,n){return(1-n)*e+n*t}function yt(e,t,n,r){return vt(e,t,1-Math.exp(-n*r))}function bt(e,t=1){return t-Math.abs(ht(e,t*2)-t)}function xt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function St(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Ct(e,t){return e+Math.floor(Math.random()*(t-e+1))}function wt(e,t){return e+Math.random()*(t-e)}function Tt(e){return e*(.5-Math.random())}function Et(e){e!==void 0&&(ut=e);let t=ut+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Dt(e){return e*dt}function Ot(e){return e*ft}function kt(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function At(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function jt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Mt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:rt(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Nt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pt(e,t){if(t.constructor===Float32Array)return e;let n=Nt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ft(e,t){if(t.constructor===Float32Array)return e;let n=Nt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var It={DEG2RAD:dt,RAD2DEG:ft,generateUUID:pt,clamp:mt,euclideanModulo:ht,mapLinear:gt,inverseLerp:_t,lerp:vt,damp:yt,pingpong:bt,smoothstep:xt,smootherstep:St,randInt:Ct,randFloat:wt,randFloatSpread:Tt,seededRandom:Et,degToRad:Dt,radToDeg:Ot,isPowerOfTwo:kt,ceilPowerOfTwo:At,floorPowerOfTwo:jt,setQuaternionFromProperEuler:Mt,normalize:Ft,denormalize:Pt},Lt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:rt(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zt.copy(this).projectOnVector(e),this.sub(zt)}reflect(e){return this.sub(zt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zt=new N,Bt=new Rt,Vt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return at(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ht.makeScale(e,t)),this}rotate(e){return at(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ht.makeRotation(-e)),this}translate(e,t){return at(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ht.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ht=new Vt,Ut=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wt=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gt(){let e={enabled:!0,workingColorSpace:We,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=qt(e.r),e.g=qt(e.g),e.b=qt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Jt(e.r),e.g=Jt(e.g),e.b=Jt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ge:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[We]:{primaries:t,whitePoint:r,transfer:Ge,toXYZ:Ut,fromXYZ:Wt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:r,transfer:Ke,toXYZ:Ut,fromXYZ:Wt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),e}var Kt=Gt();function qt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Jt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Yt,Xt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yt===void 0&&(Yt=Qe(`canvas`)),Yt.width=e.width,Yt.height=e.height;let t=Yt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Yt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=qt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(qt(t[e]/255)*255):t[e]=qt(t[e]);return{data:t,width:e.width,height:e.height}}return rt(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Zt=0,Qt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zt++}),this.uuid=pt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push($t(r[t].image)):e.push($t(r[t]))}else e=$t(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function $t(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Xt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(rt(`Texture: Unable to serialize Texture.`),{})}var en=0,tn=new N,nn=class r extends ct{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:en++}),this.uuid=pt(),this.name=``,this.source=new Qt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tn).x}get height(){return this.source.getSize(tn).y}get depth(){return this.source.getSize(tn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?rt(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null,nn.DEFAULT_MAPPING=300,nn.DEFAULT_ANISOTROPY=1;var rn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},an=class extends ct{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new nn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Qt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},on=class extends an{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sn=class extends nn{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cn=class extends nn{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ln=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/un.setFromMatrixColumn(e,0).length(),i=1/un.setFromMatrixColumn(e,1).length(),a=1/un.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fn,e,pn)}lookAt(e,t,n){let r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),mn.crossVectors(n,gn),mn.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),mn.crossVectors(n,gn)),mn.normalize(),hn.crossVectors(gn,mn),r[0]=mn.x,r[4]=hn.x,r[8]=gn.x,r[1]=mn.y,r[5]=hn.y,r[9]=gn.y,r[2]=mn.z,r[6]=hn.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],ee=r[9],te=r[13],D=r[2],ne=r[6],re=r[10],O=r[14],ie=r[3],k=r[7],ae=r[11],A=r[15];return i[0]=a*x+o*T+s*D+c*ie,i[4]=a*S+o*E+s*ne+c*k,i[8]=a*C+o*ee+s*re+c*ae,i[12]=a*w+o*te+s*O+c*A,i[1]=l*x+u*T+d*D+f*ie,i[5]=l*S+u*E+d*ne+f*k,i[9]=l*C+u*ee+d*re+f*ae,i[13]=l*w+u*te+d*O+f*A,i[2]=p*x+m*T+h*D+g*ie,i[6]=p*S+m*E+h*ne+g*k,i[10]=p*C+m*ee+h*re+g*ae,i[14]=p*w+m*te+h*O+g*A,i[3]=_*x+v*T+y*D+b*ie,i[7]=_*S+v*E+y*ne+b*k,i[11]=_*C+v*ee+y*re+b*ae,i[15]=_*w+v*te+y*O+b*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,ee=u*g-f*m,te=d*g-f*h,D=_*te-v*ee+y*E+b*T-x*w+S*C;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ne=1/D;return e[0]=(o*te-s*ee+c*E)*ne,e[1]=(r*ee-n*te-i*E)*ne,e[2]=(m*S-h*x+g*b)*ne,e[3]=(d*x-u*S-f*b)*ne,e[4]=(s*T-a*te-c*w)*ne,e[5]=(t*te-r*T+i*w)*ne,e[6]=(h*y-p*S-g*v)*ne,e[7]=(l*S-d*y+f*v)*ne,e[8]=(a*ee-o*T+c*C)*ne,e[9]=(n*T-t*ee-i*C)*ne,e[10]=(p*x-m*y+g*_)*ne,e[11]=(u*y-l*x-f*_)*ne,e[12]=(o*w-a*E-s*C)*ne,e[13]=(t*E-n*w+r*C)*ne,e[14]=(m*v-p*b-h*_)*ne,e[15]=(l*b-u*v+d*_)*ne,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=un.set(r[0],r[1],r[2]).length(),o=un.set(r[4],r[5],r[6]).length(),s=un.set(r[8],r[9],r[10]).length();i<0&&(a=-a),dn.copy(this);let c=1/a,l=1/o,u=1/s;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=l,dn.elements[5]*=l,dn.elements[6]*=l,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ye,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ye,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},un=new N,dn=new ln,fn=new N(0,0,0),pn=new N(1,1,1),mn=new N,hn=new N,gn=new N,_n=new ln,vn=new Rt,yn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-mt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(mt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:rt(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _n.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_n,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vn.setFromEuler(this),this.setFromQuaternion(vn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER=`XYZ`;var bn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xn=0,Sn=new N,Cn=new Rt,wn=new ln,Tn=new N,En=new N,Dn=new N,On=new Rt,kn=new N(1,0,0),An=new N(0,1,0),jn=new N(0,0,1),Mn={type:`added`},Nn={type:`removed`},Pn={type:`childadded`,child:null},Fn={type:`childremoved`,child:null},In=class e extends ct{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xn++}),this.uuid=pt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new N,n=new yn,r=new Rt,i=new N(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ln},normalMatrix:{value:new Vt}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cn.setFromAxisAngle(e,t),this.quaternion.multiply(Cn),this}rotateOnWorldAxis(e,t){return Cn.setFromAxisAngle(e,t),this.quaternion.premultiply(Cn),this}rotateX(e){return this.rotateOnAxis(kn,e)}rotateY(e){return this.rotateOnAxis(An,e)}rotateZ(e){return this.rotateOnAxis(jn,e)}translateOnAxis(e,t){return Sn.copy(e).applyQuaternion(this.quaternion),this.position.add(Sn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kn,e)}translateY(e){return this.translateOnAxis(An,e)}translateZ(e){return this.translateOnAxis(jn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tn.copy(e):Tn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),En.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(En,Tn,this.up):wn.lookAt(Tn,En,this.up),this.quaternion.setFromRotationMatrix(wn),r&&(wn.extractRotation(r.matrixWorld),Cn.setFromRotationMatrix(wn),this.quaternion.premultiply(Cn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(it(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mn),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null):it(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nn),Fn.child=e,this.dispatchEvent(Fn),Fn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mn),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(En,e,Dn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(En,On,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};In.DEFAULT_UP=new N(0,1,0),In.DEFAULT_MATRIX_AUTO_UPDATE=!0,In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=class extends In{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Rn={type:`move`},zn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Vn={h:0,s:0,l:0},Hn={h:0,s:0,l:0};function Un(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Wn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ue){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Kt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Kt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Kt.workingColorSpace){if(e=ht(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Un(i,r,e+1/3),this.g=Un(i,r,e),this.b=Un(i,r,e-1/3)}return Kt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ue){function n(t){t!==void 0&&parseFloat(t)<1&&rt(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:rt(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);rt(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ue){let n=Bn[e.toLowerCase()];return n===void 0?rt(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qt(e.r),this.g=qt(e.g),this.b=qt(e.b),this}copyLinearToSRGB(e){return this.r=Jt(e.r),this.g=Jt(e.g),this.b=Jt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ue){return Kt.workingToColorSpace(Gn.copy(this),e),Math.round(mt(Gn.r*255,0,255))*65536+Math.round(mt(Gn.g*255,0,255))*256+Math.round(mt(Gn.b*255,0,255))}getHexString(e=Ue){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Kt.workingColorSpace){Kt.workingToColorSpace(Gn.copy(this),t);let n=Gn.r,r=Gn.g,i=Gn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Kt.workingColorSpace){return Kt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Ue){Kt.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,n=Gn.g,r=Gn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Hn);let n=vt(Vn.h,Hn.h,t),r=vt(Vn.s,Hn.s,t),i=vt(Vn.l,Hn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new Wn;Wn.NAMES=Bn;var Kn=class extends In{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new N,Jn=new N,Yn=new N,Xn=new N,Zn=new N,Qn=new N,$n=new N,er=new N,tr=new N,nr=new N,rr=new rn,ir=new rn,ar=new rn,or=class e{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),qn.subVectors(e,t),r.cross(qn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){qn.subVectors(r,t),Jn.subVectors(n,t),Yn.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(Jn),s=qn.dot(Yn),c=Jn.dot(Jn),l=Jn.dot(Yn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Xn)!==null&&Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Xn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Xn.x),s.addScaledVector(a,Xn.y),s.addScaledVector(o,Xn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return rr.setScalar(0),ir.setScalar(0),ar.setScalar(0),rr.fromBufferAttribute(e,t),ir.fromBufferAttribute(e,n),ar.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(rr,i.x),a.addScaledVector(ir,i.y),a.addScaledVector(ar,i.z),a}static isFrontFacing(e,t,n,r){return qn.subVectors(n,t),Jn.subVectors(e,t),qn.cross(Jn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),qn.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Zn.subVectors(r,n),Qn.subVectors(i,n),er.subVectors(e,n);let s=Zn.dot(er),c=Qn.dot(er);if(s<=0&&c<=0)return t.copy(n);tr.subVectors(e,r);let l=Zn.dot(tr),u=Qn.dot(tr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Zn,a);nr.subVectors(e,i);let f=Zn.dot(nr),p=Qn.dot(nr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Qn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return $n.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector($n,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Zn,a).addScaledVector(Qn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sr=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(lr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(lr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=lr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,lr):lr.fromBufferAttribute(r,t),lr.applyMatrix4(e.matrixWorld),this.expandByPoint(lr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,lr),lr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),vr.subVectors(this.max,_r),dr.subVectors(e.a,_r),fr.subVectors(e.b,_r),pr.subVectors(e.c,_r),mr.subVectors(fr,dr),hr.subVectors(pr,fr),gr.subVectors(dr,pr);let t=[0,-mr.z,mr.y,0,-hr.z,hr.y,0,-gr.z,gr.y,mr.z,0,-mr.x,hr.z,0,-hr.x,gr.z,0,-gr.x,-mr.y,mr.x,0,-hr.y,hr.x,0,-gr.y,gr.x,0];return!xr(t,dr,fr,pr,vr)||(t=[1,0,0,0,1,0,0,0,1],!xr(t,dr,fr,pr,vr))?!1:(yr.crossVectors(mr,hr),t=[yr.x,yr.y,yr.z],xr(t,dr,fr,pr,vr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cr=[new N,new N,new N,new N,new N,new N,new N,new N],lr=new N,ur=new sr,dr=new N,fr=new N,pr=new N,mr=new N,hr=new N,gr=new N,_r=new N,vr=new N,yr=new N,br=new N;function xr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){br.fromArray(e,a);let o=i.x*Math.abs(br.x)+i.y*Math.abs(br.y)+i.z*Math.abs(br.z),s=t.dot(br),c=n.dot(br),l=r.dot(br);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sr=new N,Cr=new Lt,wr=0,Tr=class extends ct{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Je,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:Nt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix3(e),this.setXY(t,Cr.x,Cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix4(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.applyNormalMatrix(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sr.fromBufferAttribute(this,t),Sr.transformDirection(e),this.setXYZ(t,Sr.x,Sr.y,Sr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Pt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ft(e,this.array):Math.round(e*t)}},Er=class extends Tr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Dr=class extends Tr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Or=class extends Tr{constructor(e,t,n){super(new Float32Array(e),t,n)}},kr=new sr,Ar=new N,jr=new N,Mr=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?kr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ar,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(jr)),this.expandByPoint(Ar.copy(e.center).sub(jr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nr=0,Pr=new ln,Fr=new In,Ir=new N,Lr=new sr,Rr=new sr,zr=new N,Br=class e extends ct{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nr++}),this.uuid=pt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Xe(e)?Dr:Er)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Vt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pr.makeRotationFromQuaternion(e),this.applyMatrix4(Pr),this}rotateX(e){return Pr.makeRotationX(e),this.applyMatrix4(Pr),this}rotateY(e){return Pr.makeRotationY(e),this.applyMatrix4(Pr),this}rotateZ(e){return Pr.makeRotationZ(e),this.applyMatrix4(Pr),this}translate(e,t,n){return Pr.makeTranslation(e,t,n),this.applyMatrix4(Pr),this}scale(e,t,n){return Pr.makeScale(e,t,n),this.applyMatrix4(Pr),this}lookAt(e){return Fr.lookAt(e),Fr.updateMatrix(),this.applyMatrix4(Fr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Or(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&rt(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)it(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Lr.setFromBufferAttribute(n),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,Lr.min),this.boundingBox.expandByPoint(zr),zr.addVectors(this.boundingBox.max,Lr.max),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint(Lr.min),this.boundingBox.expandByPoint(Lr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)it(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new N,1/0);else if(e){let n=this.boundingSphere.center;if(Lr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Rr.setFromBufferAttribute(n),this.morphTargetsRelative?(zr.addVectors(Lr.min,Rr.min),Lr.expandByPoint(zr),zr.addVectors(Lr.max,Rr.max),Lr.expandByPoint(zr)):(Lr.expandByPoint(Rr.min),Lr.expandByPoint(Rr.max))}Lr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)zr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(zr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)zr.fromBufferAttribute(a,t),o&&(Ir.fromBufferAttribute(e,t),zr.add(Ir)),r=Math.max(r,n.distanceToSquared(zr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&it(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Tr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new N,s[e]=new N;let l=new N,u=new N,d=new N,f=new Lt,p=new Lt,m=new Lt,h=new N,g=new N;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new N,b=new N,x=new N,S=new N;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Tr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new N,i=new N,a=new N,o=new N,s=new N,c=new N,l=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zr.fromBufferAttribute(e,t),zr.normalize(),e.setXYZ(t,zr.x,zr.y,zr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Tr(a,r,i)}if(this.index===null)return rt(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Vr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Je,this.updateRanges=[],this.version=0,this.uuid=pt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Hr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=pt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Ur=new N,Wr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Nt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix4(e),this.setXYZ(t,Ur.x,Ur.y,Ur.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyNormalMatrix(e),this.setXYZ(t,Ur.x,Ur.y,Ur.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.transformDirection(e),this.setXYZ(t,Ur.x,Ur.y,Ur.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){tt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Tr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Pt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ft(e,this.data.array):Math.round(e*t)}},Gr=new N,Kr=new N,qr=new Vt,Jr=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Gr.subVectors(n,t).cross(Kr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Gr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qr.getNormalMatrix(e),r=this.coplanarPoint(Gr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yr=0,Xr=class extends ct{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yr++}),this.uuid=pt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qe,this.stencilZFail=qe,this.stencilZPass=qe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?rt(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Wn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Jr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Lt().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Zr=class extends Xr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Wn(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qr,$r=new N,ei=new N,ti=new N,ni=new Lt,ri=new Lt,ii=new ln,ai=new N,oi=new N,si=new N,ci=new Lt,li=new Lt,ui=new Lt,di=class extends In{constructor(e=new Zr){if(super(),this.isSprite=!0,this.type=`Sprite`,Qr===void 0){Qr=new Br;let e=new Vr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute(`position`,new Wr(e,3,0,!1)),Qr.setAttribute(`uv`,new Wr(e,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new Lt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&it(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ei.setFromMatrixScale(this.matrixWorld),ii.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ti.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ei.multiplyScalar(-ti.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;fi(ai.set(-.5,-.5,0),ti,a,ei,r,i),fi(oi.set(.5,-.5,0),ti,a,ei,r,i),fi(si.set(.5,.5,0),ti,a,ei,r,i),ci.set(0,0),li.set(1,0),ui.set(1,1);let o=e.ray.intersectTriangle(ai,oi,si,!1,$r);if(o===null&&(fi(oi.set(-.5,.5,0),ti,a,ei,r,i),li.set(0,1),o=e.ray.intersectTriangle(ai,si,oi,!1,$r),o===null))return;let s=e.ray.origin.distanceTo($r);s<e.near||s>e.far||t.push({distance:s,point:$r.clone(),uv:or.getInterpolation($r,ai,oi,si,ci,li,ui,new Lt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function fi(e,t,n,r,i,a){ni.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ri.copy(ni):(ri.x=a*ni.x-i*ni.y,ri.y=i*ni.x+a*ni.y),e.copy(t),e.x+=ri.x,e.y+=ri.y,e.applyMatrix4(ii)}var pi=new N,mi=new N,hi=new N,gi=new N,_i=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mi.copy(e).add(t).multiplyScalar(.5),hi.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(mi);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hi),o=gi.dot(this.direction),s=-gi.dot(hi),c=gi.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mi).addScaledVector(hi,d),f}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),r=pi.dot(pi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,ee,te,D,ne,re,O,ie;if(y>=b&&y>=x?(w=s,ee=u,ne=p,ie=g,s>=0?(S=c,C=l,T=d,E=f,te=m,D=h,re=_,O=v):(S=l,C=c,T=f,E=d,te=h,D=m,re=v,O=_)):b>=x?(w=c,ee=d,ne=m,ie=_,c>=0?(S=l,C=s,T=f,E=u,te=h,D=p,re=v,O=g):(S=s,C=l,T=u,E=f,te=p,D=h,re=g,O=v)):(w=l,ee=f,ne=h,ie=v,l>=0?(S=s,C=c,T=u,E=d,te=p,D=m,re=g,O=_):(S=c,C=s,T=d,E=u,te=m,D=p,re=_,O=g)),w===0)return null;let k=S/w,ae=C/w,A=1/w,oe=T-k*ee,se=E-ae*ee,ce=te-k*ne,le=D-ae*ne,ue=re-k*ie,de=O-ae*ie,fe=ue*le-de*ce,pe=oe*de-se*ue,me=ce*se-le*oe;if(r){if(fe<0||pe<0||me<0)return null}else if((fe<0||pe<0||me<0)&&(fe>0||pe>0||me>0))return null;let he=fe+pe+me;if(he===0)return null;let ge=A*(fe*ee+pe*ne+me*ie);return(he>0?ge<0:ge>0)?null:this.at(ge/he,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class extends Xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Wn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yi=new ln,bi=new _i,xi=new Mr,Si=new N,Ci=new N,wi=new N,Ti=new N,Ei=new N,Di=new N,Oi=new N,ki=new N,Ai=class extends In{constructor(e=new Br,t=new vi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Di.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ei.fromBufferAttribute(s,e),a?Di.addScaledVector(Ei,r):Di.addScaledVector(Ei.sub(t),r))}t.add(Di)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xi.copy(n.boundingSphere),xi.applyMatrix4(i),bi.copy(e.ray).recast(e.near),xi.containsPoint(bi.origin)===!1&&(bi.intersectSphere(xi,Si)===null||bi.origin.distanceToSquared(Si)>(e.far-e.near)**2)||(yi.copy(i).invert(),bi.copy(e.ray).applyMatrix4(yi),(n.boundingBox===null||bi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Mi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Mi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Mi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Mi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ji(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ki.copy(s),ki.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ki);return l<n.near||l>n.far?null:{distance:l,point:ki.clone(),object:e}}function Mi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ci),e.getVertexPosition(c,wi),e.getVertexPosition(l,Ti);let u=ji(e,t,n,r,Ci,wi,Ti,Oi);if(u){let e=new N;or.getBarycoord(Oi,Ci,wi,Ti,e),i&&(u.uv=or.getInterpolatedAttribute(i,s,c,l,e,new Lt)),a&&(u.uv1=or.getInterpolatedAttribute(a,s,c,l,e,new Lt)),o&&(u.normal=or.getInterpolatedAttribute(o,s,c,l,e,new N),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new N,materialIndex:0};or.getNormal(Ci,wi,Ti,t.normal),u.face=t,u.barycoord=e}return u}var Ni=class extends nn{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pi=class extends Tr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fi=new ln,Ii=new ln,Li=[],Ri=new sr,zi=new ln,Bi=new Ai,Vi=new Mr,Hi=class extends Ai{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,zi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new sr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fi),Ri.copy(e.boundingBox).applyMatrix4(Fi),this.boundingBox.union(Ri)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fi),Vi.copy(e.boundingSphere).applyMatrix4(Fi),this.boundingSphere.union(Vi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Bi.geometry=this.geometry,Bi.material=this.material,Bi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vi.copy(this.boundingSphere),Vi.applyMatrix4(n),e.ray.intersectsSphere(Vi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Fi),Ii.multiplyMatrices(n,Fi),Bi.matrixWorld=Ii,Bi.raycast(e,Li);for(let e=0,n=Li.length;e<n;e++){let n=Li[e];n.instanceId=i,n.object=this,t.push(n)}Li.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ni(new Float32Array(r*this.count),r,this.count,ee,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ui=new Mr,Wi=new Lt(.5,.5),Gi=new N,Ki=class{constructor(e=new Jr,t=new Jr,n=new Jr,r=new Jr,i=new Jr,a=new Jr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ye,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476+Wi.distanceTo(e.center),Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Gi.x=r.normal.x>0?e.max.x:e.min.x,Gi.y=r.normal.y>0?e.max.y:e.min.y,Gi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qi=new ln,Ji=class e{constructor(){this.coordinateSystem=Ye,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];qi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ki),n[e].setFromProjectionMatrix(qi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ki),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Yi=class extends nn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xi=class extends nn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zi=class extends nn{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qi=class extends Zi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$i=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ea=class e extends Br{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Or(c,3)),this.setAttribute(`normal`,new Or(l,3)),this.setAttribute(`uv`,new Or(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,ee=new N;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)ee[e]=(s*v-b)*r,ee[t]=o*i,ee[n]=S,c.push(ee.x,ee.y,ee.z),ee[e]=0,ee[t]=0,ee[n]=m>0?1:-1,l.push(ee.x,ee.y,ee.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ta=class e extends Br{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new N,l=new Lt;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Or(a,3)),this.setAttribute(`normal`,new Or(o,3)),this.setAttribute(`uv`,new Or(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},na=class e extends Br{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Or(u,3)),this.setAttribute(`normal`,new Or(d,3)),this.setAttribute(`uv`,new Or(f,2));function _(){let a=new N,_=new N,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new Lt,m=new N,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class e extends Br{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Or(i,3)),this.setAttribute(`normal`,new Or(i.slice(),3)),this.setAttribute(`uv`,new Or(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new N,r=new N,i=new N;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new N;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new N;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new N,t=new N,n=new N,r=new N,o=new Lt,s=new Lt,c=new Lt;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ia=class e extends ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},aa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new Lt:new N);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,r=[],i=[],a=[],o=new N,s=new ln;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new N)}i[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(mt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(mt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function oa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var sa=new N,ca=new N,la=new oa,ua=new oa,da=new oa,fa=class extends aa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new N){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ca.subVectors(r[0],r[1]).add(r[0]),c=ca);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(sa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=sa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),la.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ua.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),da.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(la.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ua.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),da.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(la.calc(s),ua.calc(s),da.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new N().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},pa=class extends aa{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class e extends ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ha=class e extends ra{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ga=class e extends Br{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Or(p,3)),this.setAttribute(`normal`,new Or(m,3)),this.setAttribute(`uv`,new Or(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_a=class extends Xr{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new Wn(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function va(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ba(i))i.isRenderTargetTexture?(rt(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ba(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ya(e){let t={};for(let n=0;n<e.length;n++){let r=va(e[n]);for(let e in r)t[e]=r[e]}return t}function ba(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xa(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Sa(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Ca={clone:va,merge:ya},wa=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ta=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ea=class extends Xr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wa,this.fragmentShader=Ta,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=va(e.uniforms),this.uniformsGroups=xa(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Wn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Lt().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new N().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Vt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ln().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Da=class extends Ea{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Oa=class extends Xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Wn(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ka=class extends Xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=He,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends Xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ja(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ma(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Na=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Pa=class extends Na{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Be,endingEnd:Be}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ve:i=e,o=2*t-n;break;case M:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ve:a=e,s=2*n-t;break;case M:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Fa=class extends Na{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ia=class extends Na{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},La=class extends Na{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ba(n,t,g,y,r);i[p]=Ra(x,o,_,b,m)}return i}};function Ra(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function za(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ba(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ra(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=za(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Va=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ja(t,this.TimeBufferType),this.values=ja(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ja(e.times,Array),values:ja(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ma(e.settings)&&(n.settings={inTangents:ja(e.settings.inTangents,Array),outTangents:ja(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new La(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Le:t=this.InterpolantFactoryMethodDiscrete;break;case Re:t=this.InterpolantFactoryMethodLinear;break;case j:t=this.InterpolantFactoryMethodSmooth;break;case ze:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return rt(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Le;case this.InterpolantFactoryMethodLinear:return Re;case this.InterpolantFactoryMethodSmooth:return j;case this.InterpolantFactoryMethodBezier:return ze}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ma(this.settings)&&(Ha(this.settings.inTangents,e),Ha(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ma(this.settings)&&(Ua(this.settings.inTangents,e),Ua(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(it(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){it(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){it(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ze(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){it(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===j,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ma(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ha(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ua(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Va.prototype.ValueTypeName=``,Va.prototype.TimeBufferType=Float32Array,Va.prototype.ValueBufferType=Float32Array,Va.prototype.DefaultInterpolation=Re;var Wa=class extends Va{constructor(e,t,n){super(e,t,n)}};Wa.prototype.ValueTypeName=`bool`,Wa.prototype.ValueBufferType=Array,Wa.prototype.DefaultInterpolation=Le,Wa.prototype.InterpolantFactoryMethodLinear=void 0,Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}};Ga.prototype.ValueTypeName=`color`;var Ka=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}};Ka.prototype.ValueTypeName=`number`;var qa=class extends Na{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Rt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ja=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName=`quaternion`,Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Va{constructor(e,t,n){super(e,t,n)}};Ya.prototype.ValueTypeName=`string`,Ya.prototype.ValueBufferType=Array,Ya.prototype.DefaultInterpolation=Le,Ya.prototype.InterpolantFactoryMethodLinear=void 0,Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Va{constructor(e,t,n,r){super(e,t,n,r)}};Xa.prototype.ValueTypeName=`vector`;var Za=class extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Wn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qa=class extends Za{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},$a=new ln,eo=new N,to=new N,no=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new ln,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;eo.setFromMatrixPosition(e.matrixWorld),t.position.copy(eo),to.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(to),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($a,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply($a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ro=new N,io=new Rt,ao=new N,oo=class extends In{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=Ye,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ro,io,ao),ao.x===1&&ao.y===1&&ao.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,io,ao.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ro,io,ao),ao.x===1&&ao.y===1&&ao.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,io,ao.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},so=new N,co=new Lt,lo=new Lt,uo=class extends oo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ft*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ft*2*Math.atan(Math.tan(dt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){so.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(so.x,so.y).multiplyScalar(-e/so.z),so.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(so.x,so.y).multiplyScalar(-e/so.z)}getViewSize(e,t){return this.getViewBounds(e,co,lo),t.subVectors(lo,co)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fo=class extends no{constructor(){super(new uo(90,1,.5,500)),this.isPointLightShadow=!0}},po=class extends Za{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new fo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},mo=class extends oo{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ho=class extends no{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends Za{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new ho}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_o=-90,vo=1,yo=class extends In{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new uo(_o,vo,e,t);r.layers=this.layers,this.add(r);let i=new uo(_o,vo,e,t);i.layers=this.layers,this.add(i);let a=new uo(_o,vo,e,t);a.layers=this.layers,this.add(a);let o=new uo(_o,vo,e,t);o.layers=this.layers,this.add(o);let s=new uo(_o,vo,e,t);s.layers=this.layers,this.add(s);let c=new uo(_o,vo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},bo=class extends uo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xo=`\\[\\]\\.:\\/`,So=RegExp(`[\\[\\]\\.:\\/]`,`g`),Co=`[^\\[\\]\\.:\\/]`,wo=`[^`+xo.replace(`\\.`,``)+`]`,To=`((?:WC+[\\/:])*)`.replace(`WC`,Co),Eo=`(WCOD+)?`.replace(`WCOD`,wo),Do=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Co),Oo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Co),ko=RegExp(`^`+To+Eo+Do+Oo+`$`),Ao=[`material`,`materials`,`bones`,`map`],jo=class{constructor(e,t,n){let r=n||Mo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(So,``)}static parseTrackName(e){let t=ko.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ao.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){rt(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){it(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){it(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){it(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){it(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){it(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){it(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){it(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){it(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){it(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){it(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mo.Composite=jo,Mo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Mo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Mo.prototype.GetterByBindingType=[Mo.prototype._getValue_direct,Mo.prototype._getValue_array,Mo.prototype._getValue_arrayElement,Mo.prototype._getValue_toArray],Mo.prototype.SetterByBindingTypeAndVersioning=[[Mo.prototype._setValue_direct,Mo.prototype._setValue_direct_setNeedsUpdate,Mo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mo.prototype._setValue_array,Mo.prototype._setValue_array_setNeedsUpdate,Mo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mo.prototype._setValue_arrayElement,Mo.prototype._setValue_arrayElement_setNeedsUpdate,Mo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mo.prototype._setValue_fromArray,Mo.prototype._setValue_fromArray_setNeedsUpdate,Mo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var No=new ln,Po=class{constructor(e,t,n=0,r=1/0){this.ray=new _i(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new bn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return No.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(No),this}intersectObject(e,t=!0,n=[]){return Io(e,this,n,t),n.sort(Fo),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Io(e[r],this,n,t);return n.sort(Fo),n}};function Fo(e,t){return e.distance-t.distance}function Io(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Io(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Lo(e,t,n,r){let i=Ro(r);switch(n){case S:return e*t;case ee:case te:return e*t/i.components*i.byteLength;case D:case ne:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case re:return e*t*4/i.components*i.byteLength;case O:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case k:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case ce:return Math.max(e,16)*Math.max(t,8)/4;case A:case se:return Math.max(e,8)*Math.max(t,8)/2;case le:case ue:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case me:case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case De:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Oe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ke:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ae:case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ne:case Pe:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Fe:case Ie:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ro(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?rt(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function zo(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Bo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Vo={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},P={common:{diffuse:{value:new Wn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wn(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Wn(0xffffff)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Ho={basic:{uniforms:ya([P.common,P.specularmap,P.envmap,P.aomap,P.lightmap,P.fog]),vertexShader:Vo.meshbasic_vert,fragmentShader:Vo.meshbasic_frag},lambert:{uniforms:ya([P.common,P.specularmap,P.envmap,P.aomap,P.lightmap,P.emissivemap,P.bumpmap,P.normalmap,P.displacementmap,P.fog,P.lights,{emissive:{value:new Wn(0)},envMapIntensity:{value:1}}]),vertexShader:Vo.meshlambert_vert,fragmentShader:Vo.meshlambert_frag},phong:{uniforms:ya([P.common,P.specularmap,P.envmap,P.aomap,P.lightmap,P.emissivemap,P.bumpmap,P.normalmap,P.displacementmap,P.fog,P.lights,{emissive:{value:new Wn(0)},specular:{value:new Wn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vo.meshphong_vert,fragmentShader:Vo.meshphong_frag},standard:{uniforms:ya([P.common,P.envmap,P.aomap,P.lightmap,P.emissivemap,P.bumpmap,P.normalmap,P.displacementmap,P.roughnessmap,P.metalnessmap,P.fog,P.lights,{emissive:{value:new Wn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vo.meshphysical_vert,fragmentShader:Vo.meshphysical_frag},toon:{uniforms:ya([P.common,P.aomap,P.lightmap,P.emissivemap,P.bumpmap,P.normalmap,P.displacementmap,P.gradientmap,P.fog,P.lights,{emissive:{value:new Wn(0)}}]),vertexShader:Vo.meshtoon_vert,fragmentShader:Vo.meshtoon_frag},matcap:{uniforms:ya([P.common,P.bumpmap,P.normalmap,P.displacementmap,P.fog,{matcap:{value:null}}]),vertexShader:Vo.meshmatcap_vert,fragmentShader:Vo.meshmatcap_frag},points:{uniforms:ya([P.points,P.fog]),vertexShader:Vo.points_vert,fragmentShader:Vo.points_frag},dashed:{uniforms:ya([P.common,P.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vo.linedashed_vert,fragmentShader:Vo.linedashed_frag},depth:{uniforms:ya([P.common,P.displacementmap]),vertexShader:Vo.depth_vert,fragmentShader:Vo.depth_frag},normal:{uniforms:ya([P.common,P.bumpmap,P.normalmap,P.displacementmap,{opacity:{value:1}}]),vertexShader:Vo.meshnormal_vert,fragmentShader:Vo.meshnormal_frag},sprite:{uniforms:ya([P.sprite,P.fog]),vertexShader:Vo.sprite_vert,fragmentShader:Vo.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vo.background_vert,fragmentShader:Vo.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Vo.backgroundCube_vert,fragmentShader:Vo.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vo.cube_vert,fragmentShader:Vo.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vo.equirect_vert,fragmentShader:Vo.equirect_frag},distance:{uniforms:ya([P.common,P.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vo.distance_vert,fragmentShader:Vo.distance_frag},shadow:{uniforms:ya([P.lights,P.fog,{color:{value:new Wn(0)},opacity:{value:1}}]),vertexShader:Vo.shadow_vert,fragmentShader:Vo.shadow_frag}};Ho.physical={uniforms:ya([Ho.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Wn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Wn(0)},specularColor:{value:new Wn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Vo.meshphysical_vert,fragmentShader:Vo.meshphysical_frag};var Uo={r:0,b:0,g:0},Wo=new ln,Go=new Vt;Go.set(-1,0,0,0,1,0,0,0,1);function Ko(e,t,n,r,i,a){let o=new Wn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ai(new ea(1,1,1),new Ea({name:`BackgroundCubeMaterial`,uniforms:va(Ho.backgroundCube.uniforms),vertexShader:Ho.backgroundCube.vertexShader,fragmentShader:Ho.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Wo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Go),l.material.toneMapped=Kt.getTransfer(i.colorSpace)!==Ke,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ai(new ga(2,2),new Ea({name:`BackgroundMaterial`,uniforms:va(Ho.background.uniforms),vertexShader:Ho.background.vertexShader,fragmentShader:Ho.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(i.colorSpace)!==Ke,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Uo,Sa(e)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function qo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Jo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Yo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(rt(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&rt(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&rt(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Xo(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Jr,s=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Zo=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Yi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ea(5,5,5),i=new Ea({name:`CubemapFromEquirect`,uniforms:va(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ai(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new yo(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Qo=256,$o=3,es=20,ts=256,ns=16,rs=3,is=new N,as=new Wn,os=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yo(1,10,null),this._boxMesh=new Ai(new ea(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=is}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(as));let h=new yo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ps(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qo,jt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Qo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ss(e,!1,!1),n=Math.log2(e)-$o;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ss(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ps()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fs()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ls(),this._integrationMaterial=us());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ns);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-rs)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ts*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ds());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ss(e,t,n){return new Zo(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:We,depthBuffer:n})}function cs(e,t,n){return new Ea({name:e,uniforms:t,vertexShader:Vo.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ls(){return cs(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ts}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function us(){return cs(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ns}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ds(){return cs(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${es}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function fs(){return cs(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ps(){return cs(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ms(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Zo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new os(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new os(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function hs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&at(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gs(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Dr:Er)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function _s(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:it(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function ys(e,t,n){let r=new WeakMap,i=new rn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new sn(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new Lt(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function bs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var xs={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ss(e,t,n,r,i,a){let o=new on(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Br;u.setAttribute(`position`,new Or([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Or([0,2,0,0,2,0],2));let d=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ai(u,d),p=new mo(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new on(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new on(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Zi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Kt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xs[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Cs=new nn,ws=new Zi(1,1),Ts=new Qi(1),Es=new sn,Ds=new cn,Os=new Yi,ks=[],As=[],js=new Float32Array(16),Ms=new Float32Array(9),Ns=new Float32Array(4);function Ps(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ks[i];if(a===void 0&&(a=new Float32Array(i),ks[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Fs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Is(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ls(e,t){let n=As[t];n===void 0&&(n=new Int32Array(t),As[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Rs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fs(n,t))return;e.uniform2fv(this.addr,t),Is(n,t)}}function Bs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Fs(n,t))return;e.uniform3fv(this.addr,t),Is(n,t)}}function Vs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fs(n,t))return;e.uniform4fv(this.addr,t),Is(n,t)}}function Hs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Is(n,t)}else{if(Fs(n,r))return;Ns.set(r),e.uniformMatrix2fv(this.addr,!1,Ns),Is(n,r)}}function Us(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Is(n,t)}else{if(Fs(n,r))return;Ms.set(r),e.uniformMatrix3fv(this.addr,!1,Ms),Is(n,r)}}function Ws(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Is(n,t)}else{if(Fs(n,r))return;js.set(r),e.uniformMatrix4fv(this.addr,!1,js),Is(n,r)}}function Gs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fs(n,t))return;e.uniform2iv(this.addr,t),Is(n,t)}}function qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Fs(n,t))return;e.uniform3iv(this.addr,t),Is(n,t)}}function Js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fs(n,t))return;e.uniform4iv(this.addr,t),Is(n,t)}}function Ys(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fs(n,t))return;e.uniform2uiv(this.addr,t),Is(n,t)}}function Zs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Fs(n,t))return;e.uniform3uiv(this.addr,t),Is(n,t)}}function Qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fs(n,t))return;e.uniform4uiv(this.addr,t),Is(n,t)}}function $s(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ec(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?$s(ws):Cs,n.setTexture2D(t||a,i)}function tc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ds,i)}function nc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?$s(Ts):Os,n.setTextureCube(t||a,i)}function rc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Es,i)}function ic(e){switch(e){case 5126:return Rs;case 35664:return zs;case 35665:return Bs;case 35666:return Vs;case 35674:return Hs;case 35675:return Us;case 35676:return Ws;case 5124:case 35670:return Gs;case 35667:case 35671:return Ks;case 35668:case 35672:return qs;case 35669:case 35673:return Js;case 5125:return Ys;case 36294:return Xs;case 36295:return Zs;case 36296:return Qs;case 35678:case 36198:case 36298:case 36306:case 35682:return ec;case 35679:case 36299:case 36307:return tc;case 35680:case 36300:case 36308:case 36293:return nc;case 36289:case 36303:case 36311:case 36292:return rc}}function ac(e,t){e.uniform1fv(this.addr,t)}function oc(e,t){let n=Ps(t,this.size,2);e.uniform2fv(this.addr,n)}function sc(e,t){let n=Ps(t,this.size,3);e.uniform3fv(this.addr,n)}function cc(e,t){let n=Ps(t,this.size,4);e.uniform4fv(this.addr,n)}function lc(e,t){let n=Ps(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function uc(e,t){let n=Ps(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function dc(e,t){let n=Ps(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fc(e,t){e.uniform1iv(this.addr,t)}function pc(e,t){e.uniform2iv(this.addr,t)}function mc(e,t){e.uniform3iv(this.addr,t)}function hc(e,t){e.uniform4iv(this.addr,t)}function gc(e,t){e.uniform1uiv(this.addr,t)}function _c(e,t){e.uniform2uiv(this.addr,t)}function vc(e,t){e.uniform3uiv(this.addr,t)}function yc(e,t){e.uniform4uiv(this.addr,t)}function bc(e,t,n){let r=this.cache,i=t.length,a=Ls(n,i);Fs(r,a)||(e.uniform1iv(this.addr,a),Is(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?$s(ws):Cs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function xc(e,t,n){let r=this.cache,i=t.length,a=Ls(n,i);Fs(r,a)||(e.uniform1iv(this.addr,a),Is(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ds,a[e])}function Sc(e,t,n){let r=this.cache,i=t.length,a=Ls(n,i);Fs(r,a)||(e.uniform1iv(this.addr,a),Is(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?$s(Ts):Os;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Cc(e,t,n){let r=this.cache,i=t.length,a=Ls(n,i);Fs(r,a)||(e.uniform1iv(this.addr,a),Is(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Es,a[e])}function wc(e){switch(e){case 5126:return ac;case 35664:return oc;case 35665:return sc;case 35666:return cc;case 35674:return lc;case 35675:return uc;case 35676:return dc;case 5124:case 35670:return fc;case 35667:case 35671:return pc;case 35668:case 35672:return mc;case 35669:case 35673:return hc;case 5125:return gc;case 36294:return _c;case 36295:return vc;case 36296:return yc;case 35678:case 36198:case 36298:case 36306:case 35682:return bc;case 35679:case 36299:case 36307:return xc;case 35680:case 36300:case 36308:case 36293:return Sc;case 36289:case 36303:case 36311:case 36292:return Cc}}var Tc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ic(t.type)}},Ec=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wc(t.type)}},Dc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function kc(e,t){e.seq.push(t),e.map[t.id]=t}function Ac(e,t,n){let r=e.name,i=r.length;for(Oc.lastIndex=0;;){let a=Oc.exec(r),o=Oc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){kc(n,l===void 0?new Tc(s,e,t):new Ec(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Dc(s),kc(n,e)),n=e}}}var jc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ac(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Mc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Nc=37297,Pc=0;function Fc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ic=new Vt;function Lc(e){Kt._getMatrix(Ic,Kt.workingColorSpace,e);let t=`mat3( ${Ic.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(e)){case Ge:return[t,`LinearTransferOETF`];case Ke:return[t,`sRGBTransferOETF`];default:return rt(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Rc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Fc(e.getShaderSource(t),r)}return i}function zc(e,t){let n=Lc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Bc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Vc(e,t){let n=Bc[t];return n===void 0?(rt(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Hc=new N;function Uc(){return Kt.getLuminanceCoefficients(Hc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Hc.x.toFixed(4)}, ${Hc.y.toFixed(4)}, ${Hc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Wc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(qc).join(`
`)}function Gc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Kc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function qc(e){return e!==``}function Jc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(e){return e.replace(Xc,Qc)}function Qc(e,t){let n=Vo[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Zc(n)}var $c=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function el(e){return e.replace($c,tl)}function tl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function nl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var rl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function il(e){return rl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var al={302:`ENVMAP_MODE_REFRACTION`};function ol(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:al[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var sl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function cl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:sl[e.combine]||`ENVMAP_BLENDING_NONE`}function ll(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=il(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ol(n),d=cl(n),f=Wc(n),p=Gc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(qc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(qc).join(`
`),g.length>0&&(g+=`
`)):(h=[nl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(qc).join(`
`),g=[nl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Vo.tonemapping_pars_fragment,n.toneMapping===0?``:Vc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Vo.colorspace_pars_fragment,zc(`linearToOutputTexel`,n.outputColorSpace),Uc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(qc).join(`
`)),o=Zc(o),o=Jc(o,n),o=Yc(o,n),s=Zc(s),s=Jc(s,n),s=Yc(s,n),o=el(o),s=el(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Mc(i,i.VERTEX_SHADER,v),x=Mc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Rc(i,b,`vertex`),n=Rc(i,x,`fragment`);it(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):rt(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new jc(i,m),w=Kc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Nc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Pc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ul=0,dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fl(e),t.set(e,n)),n}},fl=class{constructor(e){this.id=ul++,this.code=e,this.usedTimes=0}};function pl(e){return e===1030||e===37490||e===36285}function ml(e,t,n,r,i,a){let o=new bn,s=new dl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&rt(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,ee,te,D;if(x){let e=Ho[x];E=e.vertexShader,ee=e.fragmentShader}else{E=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),te=e.id,D=t.id}let ne=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),O=m.isInstancedMesh===!0,ie=m.isBatchedMesh===!0,k=!!i.map,ae=!!i.matcap,A=!!b,oe=A&&b.isPMREMTexture===!0,se=!!i.aoMap,ce=!!i.lightMap,le=!!i.bumpMap&&i.wireframe===!1,ue=!!i.normalMap,de=!!i.displacementMap,fe=!!i.emissiveMap,pe=!!i.metalnessMap,me=!!i.roughnessMap,he=i.anisotropy>0,ge=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=he&&!!i.anisotropyMap,we=ge&&!!i.clearcoatMap,Te=ge&&!!i.clearcoatNormalMap,Ee=ge&&!!i.clearcoatRoughnessMap,De=_e&&!!i.diffuseRoughnessMap,Oe=be&&!!i.iridescenceMap,ke=be&&!!i.iridescenceThicknessMap,Ae=xe&&!!i.sheenColorMap,je=xe&&!!i.sheenRoughnessMap,Me=!!i.specularMap,Ne=!!i.specularColorMap,Pe=!!i.specularIntensityMap,Fe=Se&&!!i.transmissionMap,Ie=Se&&!!i.thicknessMap,Le=!!i.gradientMap,Re=!!i.alphaMap,j=i.alphaTest>0,ze=!!i.alphaHash,Be=!!i.extensions,Ve=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ve=e.toneMapping);let M=oe?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,He={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:ee,defines:i.defines,customVertexShaderID:te,customFragmentShaderID:D,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ie,batchingColor:ie&&m._colorsTexture!==null,instancing:O,instancingColor:O&&m.instanceColor!==null,instancingMorph:O&&m.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:k,matcap:ae,envMap:A,envMapMode:A&&b.mapping,envMapPMREM:oe,envMapMaxLod:oe?M.length-1:null,envMapSize:oe?M[0].width:null,aoMap:se,lightMap:ce,bumpMap:le,normalMap:ue,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:ue&&i.normalMapType===1,normalMapTangentSpace:ue&&i.normalMapType===0,packedNormalMap:ue&&i.normalMapType===0&&pl(i.normalMap.format),metalnessMap:pe,roughnessMap:me,anisotropy:he,anisotropyMap:Ce,clearcoat:ge,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:De,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:Oe,iridescenceThicknessMap:ke,sheen:xe,sheenColorMap:Ae,sheenRoughnessMap:je,specularMap:Me,specularColorMap:Ne,specularIntensityMap:Pe,transmission:Se,transmissionMap:Fe,thicknessMap:Ie,gradientMap:Le,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Re,alphaTest:j,alphaHash:ze,combine:i.combine,mapUv:k&&p(i.map.channel),aoMapUv:se&&p(i.aoMap.channel),lightMapUv:ce&&p(i.lightMap.channel),bumpMapUv:le&&p(i.bumpMap.channel),normalMapUv:ue&&p(i.normalMap.channel),displacementMapUv:de&&p(i.displacementMap.channel),emissiveMapUv:fe&&p(i.emissiveMap.channel),metalnessMapUv:pe&&p(i.metalnessMap.channel),roughnessMapUv:me&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:De&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Oe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:je&&p(i.sheenRoughnessMap.channel),specularMapUv:Me&&p(i.specularMap.channel),specularColorMapUv:Ne&&p(i.specularColorMap.channel),specularIntensityMapUv:Pe&&p(i.specularIntensityMap.channel),transmissionMapUv:Fe&&p(i.transmissionMap.channel),thicknessMapUv:Ie&&p(i.thicknessMap.channel),alphaMapUv:Re&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ue||he),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(k||Re),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ue===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ve,decodeVideoTexture:k&&i.map.isVideoTexture===!0&&Kt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:fe&&i.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Be&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Be&&i.extensions.multiDraw===!0||ie)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ho[t];n=Ca.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new ll(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function hl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function gl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _l(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||gl),r.length>1&&r.sort(t||_l),i.length>1&&i.sort(t||_l)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function yl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new vl,e.set(t,[i])):n>=r.length?(i=new vl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function bl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new N,color:new Wn};break;case`SpotLight`:n={position:new N,direction:new N,color:new Wn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new N,color:new Wn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new N,skyColor:new Wn,groundColor:new Wn};break;case`RectAreaLight`:n={color:new Wn,position:new N,halfWidth:new N,halfHeight:new N}}return e[t.id]=n,n}}}function xl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Sl=0;function Cl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function wl(e){let t=new bl,n=xl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new N);let i=new N,a=new ln,o=new ln;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Cl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=P.LTC_FLOAT_1,r.rectAreaLTC2=P.LTC_FLOAT_2):(r.rectAreaLTC1=P.LTC_HALF_1,r.rectAreaLTC2=P.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Sl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Tl(e){let t=new wl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function El(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Tl(e),t.set(n,[a])):r>=i.length?(a=new Tl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Dl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ol=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,kl=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Al=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],jl=new ln,Ml=new N,Nl=new N;function Pl(e,t,n){let i=new Ki,a=new Lt,s=new Lt,c=new rn,l=new ka,u=new Aa,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Ea({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:Dl,fragmentShader:Ol}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Br;y.setAttribute(`position`,new Tr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ai(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(rt(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){rt(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){rt(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new on(a.x,a.y,{format:D,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Zi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Zo(a.x),p.map.depthTexture=new Qi(a.x,m)):(p.map=new on(a.x,a.y),p.map.depthTexture=new Zi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ml.setFromMatrixPosition(d.matrixWorld),e.position.copy(Ml),Nl.copy(e.position),Nl.add(kl[t]),e.up.copy(Al[t]),e.lookAt(Nl),e.updateMatrixWorld(),n.makeTranslation(-Ml.x,-Ml.y,-Ml.z),jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(jl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new on(a.x,a.y,{format:D,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,ee)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function ee(e){e.target.removeEventListener(`dispose`,ee);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Fl(e,t){function n(){let t=!1,n=new rn,r=null,i=new rn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?pe(e.DEPTH_TEST):me(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=st[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?pe(e.STENCIL_TEST):me(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Wn(0,0,0),T=0,E=!1,ee=null,te=null,D=null,ne=null,re=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,k=0,ae=e.getParameter(e.VERSION);ae.indexOf(`WebGL`)===-1?ae.indexOf(`OpenGL ES`)!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),ie=k>=2):(k=parseFloat(/^WebGL (\d)/.exec(ae)[1]),ie=k>=1);let A=null,oe={},se=e.getParameter(e.SCISSOR_BOX),ce=e.getParameter(e.VIEWPORT),le=new rn().fromArray(se),ue=new rn().fromArray(ce);function de(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let fe={};fe[e.TEXTURE_2D]=de(e.TEXTURE_2D,e.TEXTURE_2D,1),fe[e.TEXTURE_CUBE_MAP]=de(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[e.TEXTURE_2D_ARRAY]=de(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),fe[e.TEXTURE_3D]=de(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),pe(e.DEPTH_TEST),o.setFunc(3),Se(!1),Ce(1),pe(e.CULL_FACE),be(0);function pe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function me(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function he(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ge(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function _e(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ve={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ve[103]=e.MIN,ve[104]=e.MAX;let ye={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function be(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(me(e.BLEND),g=!1);else if(g===!1&&(pe(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:it(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:it(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:it(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:it(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ve[n],ve[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ye[r],ye[i],ye[o],ye[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function xe(t,n){t.side===2?me(e.CULL_FACE):pe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),Se(r),t.blending===1&&t.transparent===!1?be(0):be(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Te(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?pe(e.SAMPLE_ALPHA_TO_COVERAGE):me(e.SAMPLE_ALPHA_TO_COVERAGE)}function Se(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function Ce(t){t===0?me(e.CULL_FACE):(pe(e.CULL_FACE),t!==te&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),te=t}function we(t){t!==D&&(ie&&e.lineWidth(t),D=t)}function Te(t,n,r){t?(pe(e.POLYGON_OFFSET_FILL),(ne!==n||re!==r)&&(ne=n,re=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):me(e.POLYGON_OFFSET_FILL)}function Ee(t){t?pe(e.SCISSOR_TEST):me(e.SCISSOR_TEST)}function De(t){t===void 0&&(t=e.TEXTURE0+O-1),A!==t&&(e.activeTexture(t),A=t)}function Oe(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+O-1:A);let i=oe[r];i===void 0&&(i={type:void 0,texture:void 0},oe[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||fe[t]),i.type=t,i.texture=n)}function ke(){let t=oe[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ae(){try{e.compressedTexImage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function je(){try{e.compressedTexImage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Me(){try{e.texSubImage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Ne(){try{e.texSubImage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Pe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Fe(){try{e.compressedTexSubImage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Ie(){try{e.texStorage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Le(){try{e.texStorage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function Re(){try{e.texImage2D(...arguments)}catch(e){it(`WebGLState:`,e)}}function j(){try{e.texImage3D(...arguments)}catch(e){it(`WebGLState:`,e)}}function ze(t){return d[t]===void 0?e.getParameter(t):d[t]}function Be(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ve(t){le.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),le.copy(t))}function M(t){ue.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ue.copy(t))}function He(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ue(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function We(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},A=null,oe={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Wn(0,0,0),T=0,E=!1,ee=null,te=null,D=null,ne=null,re=null,le.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:pe,disable:me,bindFramebuffer:he,drawBuffers:ge,useProgram:_e,setBlending:be,setMaterial:xe,setFlipSided:Se,setCullFace:Ce,setLineWidth:we,setPolygonOffset:Te,setScissorTest:Ee,activeTexture:De,bindTexture:Oe,unbindTexture:ke,compressedTexImage2D:Ae,compressedTexImage3D:je,texImage2D:Re,texImage3D:j,pixelStorei:Be,getParameter:ze,updateUBOMapping:He,uniformBlockBinding:Ue,texStorage2D:Ie,texStorage3D:Le,texSubImage2D:Me,texSubImage3D:Ne,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Fe,scissor:Ve,viewport:M,reset:We}}function Il(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new Lt,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function ee(e,t){return T?new OffscreenCanvas(e,t):Qe(`canvas`)}function te(e,t,n){let r=1,i=Fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=ee(n,a));let o=t?ee(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),rt(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&rt(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.generateMipmaps}function ne(e){l.generateMipmap(e)}function re(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function O(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];rt(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||rt(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ge:Kt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function ie(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,rt(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function k(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ae(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function A(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function oe(e){ce(e.target)}function se(e){le(e.target)}function ce(e){e.removeEventListener(`dispose`,oe),A(e),ue(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function le(e){e.removeEventListener(`dispose`,se),A(e),fe(e)}function ue(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&de(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function de(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function fe(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ce(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let pe=0;function me(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function he(e,t){let n=f.get(e);if(e.isVideoTexture&&Ne(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)rt(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)rt(`WebGLRenderer: Texture marked for update but image is incomplete`);else{we(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ge(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Te(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let _e={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},ve={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ye={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function be(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&rt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,_e[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,_e[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,_e[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,ve[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,ve[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ye[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function xe(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,oe),ae(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=me(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&de(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function Se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ce(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=Se(r.start,t.width,4),c=Se(n.start,t.width,4);r.start<=o+1&&s===c&&Se(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function we(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=xe(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Kt.getPrimaries(Kt.workingColorSpace),n=t.colorSpace===``?null:Kt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=te(t.image,!1,p.maxTextureSize);e=Pe(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=O(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);be(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=k(t,e);if(t.isDepthTexture)u=ie(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&Ce(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Lo(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else rt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?rt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Lo(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Fe(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Fe(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);D(t)&&t.mipmapsAutoUpdate===!0&&ne(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Te(e,t,n){if(t.image.length!==6)return;let r=xe(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Kt.getPrimaries(Kt.workingColorSpace),o=t.colorSpace===``?null:Kt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=te(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Pe(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=O(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=k(t,h);be(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=ie(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?rt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Fe(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}D(t)&&t.mipmapsAutoUpdate===!0&&ne(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ee(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=O(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Me(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,je(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function De(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=ie(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Me(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,je(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,je(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=O(i.internalFormat,a,o,i.normalized,i.colorSpace);Me(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,je(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,je(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Oe(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ge(t.depthTexture,0):he(t.depthTexture,0);let o=i.__webglTexture,s=je(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Me(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Me(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ke(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Oe(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Oe(t.__webglFramebuffer[0],e,0):Oe(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),De(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),De(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ae=[];function je(e){return Math.min(p.maxSamples,e.samples)}function Me(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ne(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Kt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&rt(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):it(`WebGLTextures: Unsupported texture color space:`,n)),t}function Fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=pe;return e>=p.maxTextures&&rt(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),pe+=1,e},this.resetTextureUnits=function(){pe=0},this.getTextureUnits=function(){return pe},this.setTextureUnits=function(e){pe=e},this.setTexture2D=he,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?we(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?we(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=ge,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Ee(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&ke(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,se),ae(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Me(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=O(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=je(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),De(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),be(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ee(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ee(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)?ne(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),be(o,r),Ee(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),D(r)&&ne(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),be(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ee(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Ee(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);D(t)?ne(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&ke(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)&&r.mipmapsAutoUpdate===!0){let t=re(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),ne(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Me(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ae.length=0,Ae.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ae.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ae))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Me,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?le(t):ce(t))}C.clear(),b.clear()}}function Ll(e,t){function n(n,r=``){let i,a=Kt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Rl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zl=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $i(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ea({vertexShader:Rl,fragmentShader:zl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ai(new ga(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vl=class extends ct{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Bl,v={},b=t.getContextAttributes(),x=null,S=null,C=[],ee=[],te=new Lt,D=null,ne=null,re=new uo;re.viewport=new rn;let O=new uo;O.viewport=new rn;let ie=[re,O],k=new bo,ae=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new zn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new zn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new zn,C[e]=t),t.getHandSpace()};function oe(e){let t=ee.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<C.length;e++){let t=ee[e];t!==null&&(ee[e]=null,C[e].disconnect(t))}ae=null,A=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(te.width,te.height,!1),ne!==null){let e=ne.camera;e.fov=ne.fov,e.zoom=ne.zoom,e.updateProjectionMatrix(),ne=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&rt(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&rt(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,ce),b.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(te),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new on(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Zi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new on(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=ee.indexOf(n);r>=0&&(ee[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=ee.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=ee.length){ee.push(n),r=e;break}else if(ee[e]===null){ee[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),k.near=O.near=re.near=t,k.far=O.far=re.far=n,(ae!==k.near||A!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),ae=k.near,A=k.far),k.layers.mask=e.layers.mask|6,re.layers.mask=k.layers.mask&-5,O.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;le(k,i);for(let e=0;e<a.length;e++)le(a[e],i);k.projectionMatrix.copy(re.projectionMatrix),k.projectionMatrixInverse.copy(re.projectionMatrixInverse),ne===null&&e.isPerspectiveCamera&&(ne={camera:e,fov:e.fov,zoom:e.zoom}),ue(e,k,i)};function ue(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ft*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(k)},this.getCameraTexture=function(e){return v[e]};let de=null;function fe(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ie[n];o===void 0&&(o=new uo,o.layers.enable(n),o.viewport=new rn,ie[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new $i,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=ee[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}de&&de(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let pe=new zo;pe.setAnimationLoop(fe),this.setAnimationLoop=function(e){de=e},this.dispose=function(){}}},Hl=new ln,Ul=new Vt;Ul.set(-1,0,0,0,1,0,0,0,1);function Wl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Sa(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Hl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ul),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Gl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?rt(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):rt(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Kl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ql=null;function Jl(){return ql===null&&(ql=new Ni(Kl,16,16,D,g),ql.name=`DFG_LUT`,ql.minFilter=o,ql.magFilter=o,ql.wrapS=t,ql.wrapT=t,ql.generateMipmaps=!1,ql.needsUpdate=!0),ql}var Yl=class{constructor(e={}){let{canvas:t=$e(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([re,ne,te]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[]},D=null,O=null,ie=[],k=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,oe=!1,se=null,ce=null,le=null,ue=null;this._outputColorSpace=Ue;let de=0,fe=0,pe=null,me=-1,he=null,ge=new rn,_e=new rn,ve=null,ye=new Wn(0),be=0,xe=t.width,Se=t.height,Ce=1,we=null,Te=null,Ee=new rn(0,0,xe,Se),De=new rn(0,0,xe,Se),Oe=!1,ke=new Ki,Ae=new Ji,je=!1,Me=!1,Ne=new ln,Pe=new N,Fe=new rn,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Re(){return pe===null?Ce:1}let j=n;function ze(e,n){return t.getContext(e,n)}let Be,Ve,M,He,We,Ge,Ke,qe,Je,Xe,Ze,Qe,et,nt,at,st,ct,lt,ut,dt,ft,pt,mt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,_t,!1),t.addEventListener(`webglcontextrestored`,vt,!1),t.addEventListener(`webglcontextcreationerror`,yt,!1),j===null){let t=`webgl2`;if(j=ze(t,e),j===null)throw ze(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ht()}catch(e){throw t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,vt,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),it(`WebGLRenderer: `+e.message),e}function ht(){Be=new hs(j),Be.init(),ft=new Ll(j,Be),Ve=new Yo(j,Be,e,ft),M=new Fl(j,Be),Ve.reversedDepthBuffer&&h&&M.buffers.depth.setReversed(!0),ce=j.createFramebuffer(),le=j.createFramebuffer(),ue=j.createFramebuffer(),He=new vs(j),We=new hl,Ge=new Il(j,Be,M,We,Ve,ft,He),Ke=new ms(A),qe=new Bo(j),pt=new qo(j,qe),Je=new gs(j,qe,He,pt),Xe=new bs(j,Je,qe,pt,He),lt=new ys(j,Ve,Ge),at=new Xo(We),Ze=new ml(A,Ke,Be,Ve,pt,at),Qe=new Wl(A,We),et=new yl,nt=new El(Be),ct=new Ko(A,Ke,M,Xe,x,s),st=new Pl(A,Xe,Ve),mt=new Gl(j,He,Ve,M),ut=new Jo(j,Be,He),dt=new _s(j,Be,He),He.programs=Ze.programs,A.capabilities=Ve,A.extensions=Be,A.properties=We,A.renderLists=et,A.shadowMap=st,A.state=M,A.info=He}S!==1009&&(ae=new Ss(S,t.width,t.height,o,r,i));let gt=new Vl(A,j);this.xr=gt,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let e=Be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&(Ce=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){gt.isPresenting?rt(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)it(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){rt(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),M.viewport(ge.copy(Ee).multiplyScalar(Re()).round())},this.getScissor=function(e){return e.copy(De)},this.setScissor=function(e,t,n,r){e.isVector4?De.set(e.x,e.y,e.z,e.w):De.set(e,t,n,r),M.scissor(_e.copy(De).multiplyScalar(Re()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(e){M.setScissorTest(Oe=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(pe!==null){let t=pe.texture.format;e=C.has(t)}if(e){let e=pe.texture.type,t=w.has(e),n=ct.getClearColor(),r=ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,j.clearBufferuiv(j.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,j.clearBufferiv(j.COLOR,0,E))}else r|=j.COLOR_BUFFER_BIT}t&&(r|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&j.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,_t,!1),t.removeEventListener(`webglcontextrestored`,vt,!1),t.removeEventListener(`webglcontextcreationerror`,yt,!1),ct.dispose(),et.dispose(),nt.dispose(),Ge.dispose(),We.dispose(),Ke.dispose(),Xe.dispose(),Je.dispose(),pt.dispose(),mt.dispose(),Ze.dispose(),gt.dispose(),gt.removeEventListener(`sessionstart`,Et),gt.removeEventListener(`sessionend`,Dt),Ot.stop()};function _t(e){e.preventDefault(),tt(`WebGLRenderer: Context Lost.`),oe=!0}function vt(){tt(`WebGLRenderer: Context Restored.`),oe=!1;let e=He.autoReset,t=st.enabled,n=st.autoUpdate,r=st.needsUpdate,i=st.type;ht(),He.autoReset=e,st.enabled=t,st.autoUpdate=n,st.needsUpdate=r,st.type=i}function yt(e){it(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function bt(e){let t=e.target;t.removeEventListener(`dispose`,bt),xt(t)}function xt(e){St(e),We.remove(e)}function St(e){let t=We.get(e).programs;t!==void 0&&(t.forEach(function(e){Ze.releaseProgram(e)}),e.isShaderMaterial&&Ze.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ie);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=zt(e,t,n,r,i);M.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Je.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;pt.setup(i,r,s,n,c);let h,g=ut;if(c!==null&&(h=qe.get(c),g=dt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(M.setLineWidth(r.wireframeLinewidth*Re()),g.setMode(j.LINES)):g.setMode(j.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),M.setLineWidth(e*Re()),i.isLineSegments?g.setMode(j.LINES):i.isLineLoop?g.setMode(j.LINE_LOOP):g.setMode(j.LINE_STRIP)}else i.isPoints?g.setMode(j.POINTS):i.isSprite&&g.setMode(j.TRIANGLES);if(i.isBatchedMesh){if(Be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?qe.get(c).bytesPerElement:1,o=We.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(j,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ct(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),je===!0&&at.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ft(e,t,r),e.side=0,e.needsUpdate=!0,Ft(e,t,r),e.side=2):Ft(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),O=nt.get(n),O.init(t),k.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),se!==null&&se.updateLights(O.state.lightsArray),Me=this.localClippingEnabled,je=at.init(this.clippingPlanes,Me),je===!0&&at.setGlobalState(this.clippingPlanes,t),se!==null&&st.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ct(o,n,t,e),r.add(o)}else Ct(i,n,t,e),r.add(i)}}),O=k.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=We.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let wt=null;function Tt(e){wt&&wt(e)}function Et(){Ot.stop()}function Dt(){Ot.start()}let Ot=new zo;Ot.setAnimationLoop(Tt),typeof self<`u`&&Ot.setContext(self),this.setAnimationLoop=function(e){wt=e,gt.setAnimationLoop(e),e===null?Ot.stop():Ot.start()},gt.addEventListener(`sessionstart`,Et),gt.addEventListener(`sessionend`,Dt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){it(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=gt.enabled===!0&&gt.isPresenting===!0,r=ae!==null&&(pe===null||n)&&ae.begin(A,pe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(t),t=gt.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,pe),O=nt.get(e,k.length),O.init(t),O.state.textureUnits=Ge.getTextureUnits(),k.push(O),Ne.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ae.setFromArrayCamera(t):ke.setFromProjectionMatrix(Ne,Ye,t.reversedDepth),Me=this.localClippingEnabled,je=at.init(this.clippingPlanes,Me),D=et.get(e,ie.length),D.init(),ie.push(D),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&kt(e,t,-1/0,A.sortObjects)}kt(e,t,0,A.sortObjects),D.finish(),se!==null&&se.updateLights(O.state.lightsArray),A.sortObjects===!0&&D.sort(we,Te),Le=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Le&&ct.addToRenderList(D,e),this.info.autoReset===!0&&this.info.reset(),je===!0&&at.beginShadows();let i=O.state.shadowsArray;if(st.render(i,e,t),je===!0&&at.endShadows(),(r&&ae.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)jt(n,r,e,i[t]);Le&&ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];At(D,e,n,n.viewport)}}else r.length>0&&jt(n,r,e,t),Le&&ct.render(e),At(D,e,t)}pe!==null&&fe===0&&(Ge.updateMultisampleRenderTarget(pe),Ge.updateRenderTargetMipmap(pe)),r&&ae.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),pt.resetDefaultState(),me=-1,he=null,k.pop(),k.length>0?(O=k[k.length-1],Ge.setTextureUnits(O.state.textureUnits),je===!0&&at.setGlobalState(A.clippingPlanes,O.state.camera)):O=null,ie.pop(),D=ie.length>0?ie[ie.length-1]:null,se!==null&&se.renderEnd()};function kt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ae:ke;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Fe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ne);let i=Xe.update(e),a=e.material;a.visible&&D.push(e,i,a,n,Fe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ae:ke;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Xe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Fe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Fe.copy(e.boundingSphere.center)),Fe.applyMatrix4(e.matrixWorld).applyMatrix4(Ne)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,Fe.z,s,t)}}else a.visible&&D.push(e,i,a,n,Fe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)kt(i[e],t,n,r)}function At(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),je===!0&&at.setGlobalState(A.clippingPlanes,n),r&&M.viewport(ge.copy(r)),i.length>0&&Mt(i,t,n),a.length>0&&Mt(a,t,n),o.length>0&&Mt(o,t,n),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function jt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[r.id]===void 0){let e=Be.has(`EXT_color_buffer_half_float`)||Be.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[r.id]=new on(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Ve.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let a=O.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),u=A.getActiveCubeFace(),d=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(ye),be=A.getClearAlpha(),be<1&&A.setClearColor(0xffffff,.5),A.clear(),Le&&ct.render(n);let f=A.toneMapping;A.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),O.setupLightsView(r),je===!0&&at.setGlobalState(A.clippingPlanes,r),Mt(e,n,r),Ge.updateMultisampleRenderTarget(a),Ge.updateRenderTargetMipmap(a),Be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Nt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ge.updateMultisampleRenderTarget(a),Ge.updateRenderTargetMipmap(a))}A.setRenderTarget(s,u,d),A.setClearColor(ye,be),p!==void 0&&(r.viewport=p),A.toneMapping=f}function Mt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Nt(o,t,n,s,l,c)}}function Nt(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function Pt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ft(e,t,n){t.isScene!==!0&&(t=Ie);let r=We.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=Ze.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=Ze.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ke.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,bt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Rt(e,s),d}else s.uniforms=Ze.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,A),d=Ze.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=at.uniform),Rt(e,s),r.needsLights=Vt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Pt(O.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function It(e,t,n,r,i){let a=We.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ft(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Lt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=jc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Rt(e,t){let n=We.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function zt(e,t,n,r,i){t.isScene!==!0&&(t=Ie),Ge.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=pe===null?A.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Kt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ke.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=We.get(r),y=O.state.lights;if(je===!0&&(Me===!0||e!==he)){let t=e===he&&r.id===me;at.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==at.numPlanes||v.numIntersection!==at.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Pt(O.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?It(r,t,i,s,h):Ft(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),te=v.uniforms;if(M.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==me&&(me=r.id,w=!0),C||he!==e){M.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(j,`projectionMatrix`,e.projectionMatrix),E.setValue(j,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(j,Pe.setFromMatrixPosition(e.matrixWorld)),Ve.logarithmicDepthBuffer&&E.setValue(j,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(j,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(j,`sunShadowMap`,y.state.sunShadowMap,Ge),y.state.directionalShadowMap.length>0&&E.setValue(j,`directionalShadowMap`,y.state.directionalShadowMap,Ge),y.state.spotShadowMap.length>0&&E.setValue(j,`spotShadowMap`,y.state.spotShadowMap,Ge),y.state.pointShadowMap.length>0&&E.setValue(j,`pointShadowMap`,y.state.pointShadowMap,Ge)),i.isSkinnedMesh){E.setOptional(j,i,`bindMatrix`),E.setOptional(j,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(j,`boneTexture`,e.boneTexture,Ge))}i.isBatchedMesh&&(E.setOptional(j,i,`batchingTexture`),E.setValue(j,`batchingTexture`,i._matricesTexture,Ge),E.setOptional(j,i,`batchingIdTexture`),E.setValue(j,`batchingIdTexture`,i._indirectTexture,Ge),E.setOptional(j,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(j,`batchingColorTexture`,i._colorsTexture,Ge));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&lt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(j,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(te.envMapIntensity.value=t.environmentIntensity),te.dfgLUT!==void 0&&(te.dfgLUT.value=Jl()),w){if(E.setValue(j,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&Bt(te,T),a&&r.fog===!0&&Qe.refreshFogUniforms(te,a),Qe.refreshMaterialUniforms(te,r,Ce,Se,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ee,t=0;for(let n of O.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;te.probesSH.value=e.textures,te.probesMin.value=e.min,te.probesMax.value=e.max,te.probesResolution.value=e.resolution}jc.upload(j,Lt(v),te,Ge)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(jc.upload(j,Lt(v),te,Ge),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(j,`center`,i.center),E.setValue(j,`modelViewMatrix`,i.modelViewMatrix),E.setValue(j,`normalMatrix`,i.normalMatrix),E.setValue(j,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];mt.update(n,S),mt.bind(n,S)}}return S}function Bt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Vt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(e,t,n){let r=We.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),We.get(e.texture).__webglTexture=t,We.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=We.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){pe=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=We.get(e);if(o.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(j.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest,M.viewport(ge),M.scissor(_e),M.setScissorTest(ve),me=-1;return}if(o.__webglFramebuffer===void 0)Ge.setupRenderTarget(e);else if(o.__hasExternalTextures)Ge.rebindTextures(e,We.get(e.texture).__webglTexture,We.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&We.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ge.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=We.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ge.useMultisampledRTT(e)===!1?We.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest}else ge.copy(Ee).multiplyScalar(Ce).floor(),_e.copy(De).multiplyScalar(Ce).floor(),ve=Oe;if(n!==0&&(r=ce),M.bindFramebuffer(j.FRAMEBUFFER,r)&&M.drawBuffers(e,r),M.viewport(ge),M.scissor(_e),M.setScissorTest(ve),i){let r=We.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=We.get(e.textures[t]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=We.get(e.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,t.__webglTexture,n)}me=-1};function Ht(e){let t=We.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ve.textureFormatReadable(e.format),t.__typeReadable=Ve.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){it(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=We.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){M.bindFramebuffer(j.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s);let u=Ht(o);if(u.__formatReadable===!1){it(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){it(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&j.readPixels(t,n,r,i,ft.convert(c),ft.convert(l),a)}finally{let e=pe===null?null:We.get(pe).__webglFramebuffer;M.bindFramebuffer(j.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=We.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){M.bindFramebuffer(j.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+s);let d=Ht(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,f),j.bufferData(j.PIXEL_PACK_BUFFER,a.byteLength,j.STREAM_READ),j.readPixels(t,n,r,i,ft.convert(l),ft.convert(u),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);let p=pe===null?null:We.get(pe).__webglFramebuffer;M.bindFramebuffer(j.FRAMEBUFFER,p);let m=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await ot(j,m,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,f),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,a),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(f),j.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ge.setTexture2D(e,0),j.copyTexSubImage2D(j.TEXTURE_2D,n,0,0,o,s,i,a),M.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ft.convert(t.format),_=ft.convert(t.type),v;t.isData3DTexture?(Ge.setTexture3D(t,0),v=j.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ge.setTexture2DArray(t,0),v=j.TEXTURE_2D_ARRAY):(Ge.setTexture2D(t,0),v=j.TEXTURE_2D),M.activeTexture(j.TEXTURE0),M.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,t.flipY),M.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),M.pixelStorei(j.UNPACK_ALIGNMENT,t.unpackAlignment);let y=M.getParameter(j.UNPACK_ROW_LENGTH),b=M.getParameter(j.UNPACK_IMAGE_HEIGHT),x=M.getParameter(j.UNPACK_SKIP_PIXELS),S=M.getParameter(j.UNPACK_SKIP_ROWS),C=M.getParameter(j.UNPACK_SKIP_IMAGES);M.pixelStorei(j.UNPACK_ROW_LENGTH,h.width),M.pixelStorei(j.UNPACK_IMAGE_HEIGHT,h.height),M.pixelStorei(j.UNPACK_SKIP_PIXELS,l),M.pixelStorei(j.UNPACK_SKIP_ROWS,u),M.pixelStorei(j.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=We.get(e),r=We.get(t),h=We.get(n.__renderTarget),g=We.get(r.__renderTarget);M.bindFramebuffer(j.READ_FRAMEBUFFER,h.__webglFramebuffer),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,We.get(e).__webglTexture,i,d+n),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,We.get(t).__webglTexture,a,m+n)),j.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,j.DEPTH_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||We.has(e)){let n=We.get(e),r=We.get(t);M.bindFramebuffer(j.READ_FRAMEBUFFER,le),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,n.__webglTexture,i),T?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,r.__webglTexture,a),i===0?T?j.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):j.copyTexSubImage2D(v,a,f,p,l,u,o,s):j.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,j.COLOR_BUFFER_BIT,j.NEAREST);M.bindFramebuffer(j.READ_FRAMEBUFFER,null),M.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?j.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):j.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):j.texSubImage2D(j.TEXTURE_2D,a,f,p,o,s,g,_,h);M.pixelStorei(j.UNPACK_ROW_LENGTH,y),M.pixelStorei(j.UNPACK_IMAGE_HEIGHT,b),M.pixelStorei(j.UNPACK_SKIP_PIXELS,x),M.pixelStorei(j.UNPACK_SKIP_ROWS,S),M.pixelStorei(j.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&j.generateMipmap(v),M.unbindTexture()},this.initRenderTarget=function(e){We.get(e).__webglFramebuffer===void 0&&Ge.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ge.setTextureCube(e,0):e.isData3DTexture?Ge.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ge.setTexture2DArray(e,0):Ge.setTexture2D(e,0),M.unbindTexture()},this.resetState=function(){de=0,fe=0,pe=null,M.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ye}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Kt._getUnpackColorSpace()}},F=new Kn,Xl=Math.PI,Zl=2*Xl,I=Math.sin,L=Math.cos;function Ql(e){return(t=0,n=1)=>t+(n-t)*((e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296)}var $l=Ql(618),eu=e=>e[Math.floor($l(0,e.length))],tu=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),R=(e,t=0,n=0,r=0,i=0)=>{let a=new Ln;return e.add(a),a.position.set(t,n,r),a.rotation.y=i,a},z=R(F),nu=R(F),ru=new ea,iu=new ia(1),au=new ma(1),ou=new Map,su=new Oa({vertexColors:!0,flatShading:!0,roughness:1,side:2}),cu=new vi;function lu(e,t,n,r,i,a,o=1,s=1,c=1,l=0){let u=new Ai(t,cu);return u.userData.c=n,u.scale.set(o,s,c),u.position.set(r,i,a),u.rotation.y=l,e.add(u),u}var B=(e,t,n,r,i,a,o,s,c=0)=>lu(e,ru,t,n,r,i,a,o,s,c),V=(e,t,n,r,i,a,o=a,s=a,c=0,l=!1)=>lu(e,l?au:iu,t,n,r,i,a,o,s,c);function H(e,t,n,r,i,a,o,s,c=9){let l=[a,o,c].join();return ou.has(l)||ou.set(l,new na(a,o,1,c)),lu(e,ou.get(l),t,n,r,i,1,s,1)}function U(e,t,n,r,i,a=i,o=7){let s=new N(...n),c=new N(...r),l=s.clone().lerp(c,.5),u=H(e,t,l.x,l.y,l.z,a,i,s.distanceTo(c),o);return u.quaternion.setFromUnitVectors(new N(0,1,0),c.sub(s).normalize()),u}function uu(e,t,n){let r=new Br;return r.setAttribute(`position`,new Or(n.flat(),3)),lu(e,r,t,0,0,0)}function du(e,t=su,n=!0){e.updateWorldMatrix(!0,!0);let r=e.matrixWorld.clone().invert(),i=[],a=[],o=new N,s=new Wn;e.traverse(e=>{if(!(e instanceof Ai))return;let t=r.clone().multiply(e.matrixWorld),n=e.geometry.attributes.position,c=e.geometry.index;s.set(e.userData.c);for(let e=0;e<(c?.count??n.count);e++)o.fromBufferAttribute(n,c?c.getX(e):e).applyMatrix4(t),i.push(o.x,o.y,o.z),a.push(s.r,s.g,s.b)}),e.clear();let c=new Br;c.setAttribute(`position`,new Or(i,3)),c.setAttribute(`color`,new Or(a,3));let l=new Ai(c,t);return l.castShadow=n,l.receiveShadow=!0,e.add(l),l}var fu={value:0};function pu(e=nu){let t=su.clone();t.onBeforeCompile=e=>{e.uniforms.clock=fu,e.vertexShader=`uniform float clock;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 transformed.x+=.055*sin(clock*1.45+position.x*1.4+position.z)*sin(position.y*1.8+clock*.4);
 `)},du(e,t)}var mu=document.createElement(`canvas`);mu.width=mu.height=64;var hu=mu.getContext(`2d`),gu=hu.createRadialGradient(32,32,0,32,32,32);gu.addColorStop(0,`#fff`),gu.addColorStop(.48,`#ffffff90`),gu.addColorStop(1,`#ffffff00`),hu.fillStyle=gu,hu.fillRect(0,0,64,64);var _u=new Xi(mu),vu=new ga(2,2),yu=new Map;function bu(e,t,n,r,i=r,a=.36){yu.has(a)||yu.set(a,new vi({color:4924727,map:_u,transparent:!0,depthWrite:!1,opacity:a}));let o=new Ai(vu,yu.get(a));return o.position.set(e,t+.022,n),o.rotation.x=-Xl/2,o.scale.set(r,i,1),F.add(o),o}var xu=[[[-.55,1.69,-.37],[-1.05,2.41,-.47],1.03,.82,1],[[.22,1.73,-.75],[.51,2.65,-.94],1.16,.88,1],[[.96,1.81,.01],[1.33,2.32,.07],.86,.68,0],[[-.81,1.59,.36],[-1.21,2.15,.62],.85,.66,0],[[.37,1.76,.58],[.56,2.36,.8],1.04,.73,1],[[-.23,2.04,-.25],[-.3,3.08,-.07],1.16,.88,2]],Su=[[`#607939`,`#879943`,`#a5b849`],[`#5e7438`,`#829444`,`#a0ae4b`],[`#627d42`,`#879e51`,`#abbc60`]];function Cu(e,t,n,r){let i=Ql(Math.imul(Math.round(e*100),73856093)^Math.imul(Math.round(n*100),19349663)),a=i(-Math.PI,Math.PI),o=R(z,e,t,n,a),s=R(nu,e,t,n,a);o.scale.setScalar(r),s.scale.copy(o.scale);let c=Su[Math.floor(i(0,Su.length))],l=i(.88,1.16),u=i(.88,1.12),d=i(-.18,.22),f=[i(-.22,-.06),.58,i(-.1,.12)],p=[i(.03,.26),1.41+d,i(-.16,.16)],m=xu.slice(),h=i();h<.24&&m.splice(1,1),h>.76&&m.push([[-.26,1.8,.63],[-.5,2.4,1.18],.78,.55,1]);let g=([e,t,n],r,i)=>[1,.87,1.18,.78,1,.91,1.16,.76].map((a,o)=>{let s=i+o*Math.PI/4;return[e+r*l*a*Math.cos(s),t,n+r*l*a*Math.sin(s)]}),_=[g([0,-.09,0],.59,0),g(f,.34,.32),g(p,.31,.53)],v=[`#855035`,`#734732`,`#915c3c`,`#744633`];for(let e=0;e<8;e++){let t=(e+1)%8;for(let n=0;n<2;n++){let r=_[n],i=_[n+1];uu(o,v[e%4],[r[e],i[e],i[t],r[e],i[t],r[t]])}}V(o,v[0],...p,.34*l,.26,.32*l);for(let e of[[-.83,-.04,.32],[.17,-.06,.76],[.72,-.06,.29]])U(o,v[1],f,e,.225,.065,5);U(o,v[2],[.12,-.04,.4],[f[0]+.11,f[1],f[2]+.23],.18,.12,5),m.forEach(([e,t,n,r,a],l)=>{let f=i(-.15,.15),m=i(-.15,.15),h=[e[0]*u+f*.5,e[1]+d,e[2]*u+m*.5],g=[t[0]*u+f,t[1]+d+i(-.15,.15),t[2]*u+m],[_,y,b]=g,x=n*i(.91,1.09),S=r*i(.86,1.14);U(o,v[l%4],p,h,.21,.145,6),U(o,v[l%4],h,g,.153,.074,6);let C=V(s,c[a],_,y,b,x,S,.8*x,l*2.4);C.rotation.z=.16*Math.sin(l*7);let w=Math.sin(l*2.4)>0?-1:1;V(s,c[a],_+w*.71*x,y-.13*S,b+.25*x,.56*x,.68*S,.5*x,l),V(s,c[Math.min(2,a+1)],_-w*.43*x,y+.43*S,b+.24*x,.58*x,.65*S,.51*x,-l),V(s,c[Math.max(0,a-1)],_-.09*x,y-.16*S,b+.53*x,.57*x,.62*S,.45*x,l,!0);for(let e=0;e<3;e++){let t=l*2.2+e*2.08+.5,n=Math.cos(t),r=Math.sin(t);for(let i of[-1,1]){let o=V(s,c[Math.min(2,a+1)],_+.82*x*n,y+S*(.42+.14*e),b+.69*x*r,.31*x,.09,.12,-t+i*.45,!0);o.rotation.order=`YXZ`,o.rotation.z=.38+i*.17}}})}function wu(){if(typeof location>`u`)return`c`;let e=new URLSearchParams(location.search).get(`roof`);return e===`tile`?null:e===`a`||e===`b`?e:`c`}var Tu={a:{base:`#8a6430`,straw:[`#e8c36a`,`#f0cf7d`,`#dbb455`,`#f4d98e`,`#e2b95c`,`#d2a24a`],edge:[`#b88a38`,`#a57a30`],ridge:`#c9a24a`,wood:`#7a4a26`,spars:0},b:{base:`#5d4a30`,straw:[`#a58d62`,`#8f7a55`,`#b09a6e`,`#7c6a4a`,`#9a8a62`,`#8a8a55`],edge:[`#6b5a3d`,`#5a4a32`],ridge:`#6b5a3d`,wood:`#5a3a20`,spars:0},c:{base:`#7a5a34`,straw:[`#d8b878`,`#c9a566`,`#e3c78a`,`#bf9a5e`,`#d3ad6c`,`#e8cf94`],edge:[`#8a6a3c`,`#7a5a34`],ridge:`#8d6a3a`,wood:`#6a3b1f`,spars:4}};function Eu(e,t,n){let r=Ql(480+(n>0?1:2)+t.charCodeAt(0)),i=Tu[t],a=e=>e[Math.floor(r(0,e.length))];if(B(e,i.base,0,.02,1.78*n,7.5,.34,3.6),t===`c`)return Ou(e,n,r,i);for(let t=0;t<12;t++){let o=.15+t*.28;for(let s=0;s<31;s++){let c=-3.55+s*.24+r(-.04,.04),l=.2+t*.006+r(0,.05);U(e,a(i.straw),[c,l+.07,o*n],[c+r(-.05,.05),l-.03,(o+.5)*n],.12,.1,5)}B(e,a(i.edge),0,.12,(o+.36)*n,7.3,.03,.04)}for(let t=0;t<24;t++){let o=-3.5+t*.3+r(-.05,.05),s=r(.25,.65);U(e,a(i.straw),[o,.2,3.35*n],[o+r(-.05,.05),.2-s,(3.62+r(0,.18))*n],.19,.12,5)}for(let t of[-1,1])for(let r=0;r<7;r++)U(e,a(i.straw),[t*3.62,.14,(.15+r*.5)*n],[t*3.7,.05,(.6+r*.5)*n],.14,.1,5)}function Du(e,t){let n=Tu[t],r=Ql(77+t.charCodeAt(0));if(t===`c`){U(e,n.straw[3],[-3.8,4.55,0],[3.8,4.55,0],.34,.34,8);for(let t=0;t<6;t++)B(e,n.wood,-3.2+t*1.28,4.55,0,.12,.74,.78);return}U(e,n.ridge,[-3.8,4.45,0],[3.8,4.45,0],.2,.2,6);for(let t=0;t<40;t++){let i=-3.7+t*.185+r(-.04,.04),a=r(-.12,.12);U(e,n.straw[t%n.straw.length],[i,4.4,r(-.15,.15)],[i+r(-.1,.1),4.72+r(0,.14),a],.09,.05,5)}let i=n.spars;for(let t=0;t<i;t++){let r=-3+t*6/(i-1);for(let t of[-1,1])U(e,n.wood,[r-t*.4,4,-.55],[r+t*.15,5,.2*t],.05,.05,5)}}function Ou(e,t,n,r){for(let i=0;i<21;i++){let a=-3.5+i*.35,o=r.straw[i%r.straw.length];for(let s=0;s<4;s++){let c=a+(s-1.5)*.085+n(-.012,.012),l=3.3+n(-.12,.2);U(e,s%2?o:r.straw[(i+s)%r.straw.length],[c,.2+n(0,.03),.05*t],[c+n(-.02,.02),.17,l*t],.055,.05,4)}B(e,r.edge[0],a+.17,.17,1.7*t,.025,.03,3.3)}for(let n of[.45,1.25,2.05,2.85]){U(e,r.wood,[-3.7,.3,n*t],[3.7,.3,n*t],.075,.075,5);for(let r=0;r<21;r++)B(e,`#3b2a1a`,-3.5+r*.35,.31,n*t,.2,.09,.1)}}var ku=2.55,Au=[`#ffe6bf`,`#ecc198`,`#f6d3af`,`#dfb38d`,`#f5d7ad`,`#ffe5bf`],ju=[];function Mu(e,t,n){ju.push([e,t,n])}function Nu(){let e=new ga(90,86),t=new Ai(e,new Ea({uniforms:{t:fu,dusk:Hu},vertexShader:`
 varying vec2 p;
 void main(){p=(modelMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 varying vec2 p;uniform float t,dusk;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float noise(vec2 x){vec2 i=floor(x);vec2 f=fract(x);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 float z=p.y;
 float d=-3.5+.22*z-1.32*cos(.52*z)+.27*sin(1.1*z)-p.x;
 vec2 q=p*vec2(1.7,3.);
 float n=noise(q*.51+.12*t)+.45*noise(q*1.4-.23*t);
 float f=d+.28*sin(t*1.65+z)+.38*(n-.65);
 float sand=noise(p*2.)*.04+noise(p*22.)*.05;
 vec3 c=vec3(.99,.803,.52)+sand-.05*noise(p);
 c=mix(c,vec3(.89,.68,.45)+sand,smoothstep(-1.05,-.27,d+n*.12));
 c*=mix(vec3(1.),vec3(.39,.47,.78),dusk);
 if(f>0.){
 float h=d*.133+.22*(n-.8);
 c=mix(vec3(.67,.92,.76),vec3(.078,.799,.789),smoothstep(.0,.41,h));
 c=mix(c,vec3(.015,.405,.638),smoothstep(.34,1.2,h));
 c+=.085*(noise(vec2(p.x*2.,p.y*6.)+.2*t)+noise(p*.7)-1.);
 // Shafts of light cross the contours of the shallows.
 float refraction=noise(p*2.+n*.69+t*.12);
 c+=vec3(.055,.065,.04)*(1.-smoothstep(.0,.09,abs(refraction-.49)))*(1.-smoothstep(1.,4.,d));
 c*=mix(vec3(1.),vec3(.32,.35,.65),dusk);
 float glint=noise(vec2(p.x*3.+.6*t,p.y*20.+n*3.));
 c+=.26*smoothstep(.84,.99,glint);
 float streak=sin(f*5.-n*3.+sin(z*1.3)+t*1.6);
 float reef=min(length(p-vec2(-8.,-5.6))-1.32,min(length(p-vec2(-6.,7.))-1.96,length(p-vec2(-11.,2.))-.86)) + .26*(n-.5);
 c=mix(c,vec3(.28,.86,.83)*(1.-.6*dusk),.54*(1.-smoothstep(.1,1.2,reef)));
 float breaker=(1.-smoothstep(.0,.16,abs(reef-.25-.13*sin(t*2.+n*5.))))*smoothstep(.44,.9,n);
 float foam=breaker+(1.-smoothstep(.07,.21+.095*n,f))+.91*smoothstep(.89,1.,streak)*smoothstep(.6,.95,n)* (1.-smoothstep(.1,3.,d));
 c=mix(c,mix(vec3(.98,1.,.99),vec3(.48,.76,1.),dusk),clamp(foam+smoothstep(.89,.998,glint)*.8,0.,1.));
 }
 gl_FragColor=vec4(c,1.);
 }
 `}));t.rotation.x=-Xl/2,t.name=`sea`,F.add(t);let n=new Ai(e,new _a({opacity:.23,color:3414593}));n.rotation.x=-Xl/2,n.position.y=.004,n.receiveShadow=!0,F.add(n)}var Pu=[`#793d26`,`#995231`,`#6c3928`,`#a05831`],Fu=[`#87a038`,`#a7b63e`,`#789033`,`#607f32`,`#b2bb45`,`#ccd75a`];function Iu(e,t,n,r=ku){Mu(e,t,.38),bu(e,r,t,.98),U(z,`#653627`,[e,r,t],[e,r+n*.75,t],.15,.067);for(let i=0;i<5;i++){let a=n*(.134-.016*i);V(nu,eu([`#394f24`,`#526a26`,`#476427`,`#627525`]),e+.04*I(i*2),r+n*(.32+.134*i),t,a,n*.24,a,i)}}function Lu(e,t,n,r){let i=eu([`#d89629`,`#efbc42`,`#a7a332`,`#db9724`,`#d5bc43`,`#edc546`]);for(let a=0;a<4;a++){let o=$l(0,Zl),s=L(o)*r,c=I(o)*r,l=e+s*.45,u=n+c*.45;uu(nu,a%2?i:eu([`#ffde64`,`#f7cd48`,`#afad3b`]),[[l-c*.26,t,u+s*.26],[l+s*$l(.1,.77),t+r*$l(.6,1.76),u+c*.5],[l+c*.26,t,u-s*.26]])}}function Ru(e,t,n,r,i){let a=R(e,t,n,r,$l(-.5,.5));a.scale.setScalar(i),V(a,`#c35a2a`,0,.45,0,.4,.53,.4),H(a,`#d97939`,0,.87,0,.171,.24,.28),H(a,`#f49951`,0,1,0,.232,.21,.096),H(a,`#502622`,0,1.051,0,.17,.17,.01),H(a,`#7f3421`,0,.56,0,.4,.395,.077),H(a,`#ffd68d`,0,.61,0,.398,.4,.028);for(let e of[-1,1])U(a,`#af4520`,[e*.14,.9,0],[e*.413,.8,0],.055),U(a,`#af4520`,[e*.413,.8,0],[e*.35,.57,0],.055)}var zu={x:6.68,y:5,z:-10.81};function Bu(e){let t=R(z,4.68,ku,-10.44,-.124),n=e?Object.entries(e).map(([e,t])=>({at:R(t,4.68,ku,-10.44,-.124),kind:e===`tile`?null:e})):[{at:t,kind:wu()}];!e&&n[0].kind&&Object.assign(zu,{x:6.6,y:5.05,z:-10.2});let r=n.find(e=>!e.kind)?.at??new Ln;bu(4.7,ku,-10.24,5.5,3.86,.52),B(t,`#ffe4ae`,0,1.43,0,6.1,2.86,4.4);for(let e of[-1,1]){uu(t,`#ffde9e`,[[3.05*e,2.8,-2.2],[3.05*e,2.8,2.2],[3.05*e,4.16,0]]);for(let n=0;n<5;n++)B(t,eu(Au),e*2.99,.29+.508*n,2.14,.36,.48,.32);for(let n=0;n<8;n++)B(t,eu(Au),e*3.06,.24,n*.55-1.94,.22,.49,.54);B(t,`#834625`,0,2.79,2.24*e,6.24,.21,.19);for(let{at:t,kind:r}of n){if(!r)continue;let n=R(t,0,4.18,0);n.rotation.x=e*.499,Eu(n,r,e)}let i=R(r,0,4.18,0);i.rotation.x=e*.499,B(i,`#9f3921`,0,-.079,1.53*e,6.94,.14,3.16);for(let t=0;t<23;t++)for(let n=0;n<6;n++){let r=t*.302-3.32,a=(n+.5)*.522*e;B(i,eu([`#db5422`,`#be3817`,`#f5692a`,`#e84e19`,`#d74718`,`#ea5e26`]),r,.012,a,.298,.1,.538),U(i,eu([`#ff873a`,`#f77931`,`#e55522`]),[r+.14,.064,a-.273*e],[r+.14,.079,a+.28*e],.064,.089)}}for(let e=0;e<12;e++)B(t,eu(Au),e*.51-2.79,.19,2.21,.5,.38,.24),U(r,`#ec6123`,[e*.58-3.5,4.27,0],[e*.58-2.91,4.27,0],.16,.175);for(let{at:e,kind:t}of n)t&&Du(e,t);B(t,`#82442a`,-1,.99,2.28,1.54,2.27,.17),B(t,`#381f1e`,-1,.97,2.38,1.21,1.94,.04);for(let e=0;e<5;e++)B(t,`#9b522a`,-1.52+e*.095,.96,2.43,.088,1.9,.06);B(t,`#76381f`,-1,2.07,2.37,1.85,.21,.25),B(t,`#f5ce95`,-1,.093,2.52,1.7,.19,.72),B(t,`#42292a`,1.35,1.49,2.23,1.18,1.17,.16);for(let e of[-1,1]){B(t,`#367573`,1.35+e*.83,1.5,2.33,.52,1.17,.12);for(let n of[-1,1])B(t,`#194c50`,1.35+e*.83,1.5+.38*n,2.41,.5,.078,.061)}B(t,`#8e542b`,1.35,.91,2.37,1.42,.13,.43);for(let{at:e,kind:t}of n)t?(B(e,`#4a2a18`,1.94,4.78,0,.96,.4,.96),B(e,`#1a100c`,1.94,4.99,0,.6,.04,.6)):(B(e,`#ffdfb2`,1.94,4.01,-.63,.71,1.74,.76),B(e,`#c35025`,1.94,4.93,-.63,.88,.19,.91));for(let e of[-2.52,.17])U(t,`#734222`,[e,0,3.59],[e,2.62,3.59],.112,.098),B(t,`#8c512c`,e,2.47,3,.18,.17,2);for(let e=0;e<5;e++)B(t,`#804223`,-1.19,2.59,2.5+e*.32,3.3,.12,.165);for(let e=0;e<48;e++){let n=$l(-2.93,.48),r=$l(2.61,3.97);V(t,eu(Fu),n,$l(2.58,2.81),r,.355,.186,.266,e,!0),e%4==0&&V(t,`#583462`,n,2.39,r,.096,.21,.12)}Ru(t,-2.06,0,2.99,1.06),Ru(t,-2.69,0,3.18,.65),Ru(t,2.38,0,2.83,.98);for(let e=0;e<9;e++)V(t,eu(Fu),2.4+$l(-.29,.29),1.1,2.8+$l(-.2,.2),.12,.4,.1,e,!0).rotation.z=$l(-1,1);B(z,`#ba8040`,12,ku+.015,-8.57,4.97,.045,3.72);function i(e,t,n,r){let i=R(z,e,ku,t,n);for(let e=0;e<=r;e++){let t=$l(.98,1.25);B(i,eu(Pu),e*1.24,t*.5,0,.17,t,.172,$l(-.13,.13)),H(i,`#e6a66a`,e*1.24,t+.012,0,.112,.112,.025,5);for(let t of[.36,.82])e<r&&(B(i,`#ac6332`,e*1.24+.62,t,.04,1.29,.115,.095).rotation.z=$l(-.05,.05)),H(i,`#efb563`,e*1.24,t,0,.136,.136,.064)}}for(let e of[-10.43,-6.71])i(9.52,e,0,4);for(let e of[9.52,14.48])i(e,-6.71,Xl/2,3);for(let e=0;e<140;e++)B(z,`#e5ae42`,$l(9.65,14.34),ku+.045,$l(-10.3,-6.8),.18,.012,.022,e);for(let e=0;e<40;e++)for(let t=0;t<3;t++){let n=-5+e*.81,r=-16.95+.5*I(n*.66);B(z,eu(Au),n+t*.18,ku+.22+.38*t,r,.795,.378,.61,$l(-.08,.08))}}function Vu(){let e=-4.98,t=.22,n=-1.03,r=R(z,e,0,t,n);for(let r=-1.65;r<=1.8;r+=.55)Mu(e+r*I(n),t+r*L(n),.69);bu(e,0,t,3,1.09,.52).rotation.order=`YXZ`;for(let e=0;e<10;e++){let t=(e,t,n)=>{let r=e/5-1;return[n*(.85-.125*(3-t))*(1-.93*r*r),.024+.16*t+.44*r*r,r*2.21]};for(let n of[-1,1])for(let i=0;i<3;i++){let a=t(e,i,n),o=t(e+1,i,n),s=t(e,i+1,n),c=t(e+1,i+1,n);uu(r,[`#773b21`,`#a14d24`,`#b84424`][i],[a,o,s,s,o,c]),U(r,i==2?`#ffc475`:`#69331b`,s,c,i==2?.068:.024)}let n=t(e,0,-1),i=t(e,0,1),a=t(e+1,0,-1);uu(r,`#af6c3c`,[n,i,a,a,i,t(e+1,0,1)])}for(let e of[-1,1])U(r,`#72301c`,[0,.39,e*2.1],[0,1.31,e*2.38],.126,.072),B(r,`#e89951`,0,.43,+e,1.16,.09,.29),U(r,`#f4d396`,[0,1.22,e*2.34],[0,3.27,-.36],.014);U(r,`#7b3a1e`,[0,.05,-.36],[0,3.45,-.36],.078,.051),U(r,`#7c401c`,[0,2.29,-1.83],[0,2.8,1.11],.054);for(let e=0;e<3;e++){let t=-1.76+e*.91,n=2.22+e*.15;U(r,`#fff0c6`,[0,n,t],[.016,n-.13,t+.455],.106,.169),U(r,`#fff1ce`,[.016,n-.13,t+.455],[0,n+.15,t+.91],.169,.106),H(r,`#ad6937`,0,n,t,.14,.146,.08).rotation.x=Xl/2}uu(r,`#d63619`,[[0,3.4,-.36],[0,3.27,-1.25],[0,3.07,-.36]]),U(r,`#e09d55`,[-.5,.54,-1.36],[.68,.68,1.68],.044),Ru(z,-2.75,0,2.01,.79),Mu(-2.75,2.01,.24),bu(-2.75,0,2.01,.5)}var Hu={value:0};function Uu(){let e=new Yl({antialias:!0,powerPreference:`high-performance`});e.shadowMap.enabled=!0,e.shadowMap.type=1,e.shadowMap.autoUpdate=!1;let t=new mo(-10,10,8,-8,.1,110),n=new go(0xffebce,2.28);return n.position.set(-2,25,11),n.target.position.set(16,0,-4),Object.assign(n.shadow.camera,{left:-36,right:36,top:25,bottom:-25,far:82}),n.shadow.mapSize.set(2048,2048),n.shadow.bias=-24e-5,n.shadow.normalBias=.015,n.shadow.radius=2,n.castShadow=!0,F.add(n,n.target,new Qa(0xfff7ff,0xffd0bf,1.73)),{renderer:e,cam:t,sun:n}}function Wu(e){let t=e===`beggar`,n=e===`queen`||e===`nurse`||e===`maid`,r=n||e===`guest`||e===`weaver`||e===`son`||e===`hand`||e===`shepherd`,i=R(F),a=R(i),o=R(a),s=R(a,0,1.72,.12);i.name=e;let c=R(a,0,1.41,0),l=R(c,0,-1.41,0),u=[],d=[],f=`#db7d42`,p={king:`#932f40`,queen:`#97295e`,nurse:`#477d86`,maid:`#ba5727`,medon:`#35877b`,guest:`#97589c`,antinous:`#751630`,bard:`#4286ae`,weaver:`#1489a6`,baker:`#f5e4bd`,goatherd:`#824040`,trader:`#658446`,servant:`#702c52`,hand:`#ffc363`,beggar:`#544575`,farmer:`#de6321`,son:`#ffebba`,shepherd:`#4ba692`}[e],m=e===`son`?`#304079`:t?`#242056`:`#8f411e`,h=e===`nurse`?`#efe4cc`:e===`bard`?`#ddd1a4`:e===`trader`?`#81786e`:e===`farmer`?`#e4dbcb`:t?`#b5a89f`:e===`shepherd`?`#7d3a1f`:`#332438`,g=R(i);if(H(o,p,0,.975,0,.325,.463,.732,11),H(o,m,0,.634,0,.457,.475,.074,11),H(o,`#f9b456`,0,.685,0,.453,.457,.024,11),V(o,p,0,1.245,.006,.442,.31,.331),H(o,`#682f1e`,0,.974,0,.402,.422,.133,11),B(o,`#e5a144`,0,.994,.4,.21,.135,.057),V(o,`#995428`,-.361,.913,.241,.16,.21,.12),t)for(let e=0;e<10;e++){let t=(e,t)=>{let n=(e/10-.5)*3.76;return[I(n)*(.47+t*.16),1.413-t*(1.02+.093*I(e*4)),-L(n)*(.352+t*.3)-t*.136]},n=t(e,0),r=t(e+1,0),i=t(e,1),a=t(e+1,1);if(uu(l,e%3==1?`#31275d`:`#3b3277`,[n,i,a,n,r,a]),U(l,`#c18943`,i,a,.013),e===5)for(let n=0;n<9;n++){let[r,i,a]=t(e,n/10);U(l,`#e89c55`,[r-.044,i-.02,a-.024],[r+.05,i+.02,a-.024],.01)}}t&&du(l,void 0,!1);for(let n of[-1,1]){let o=R(i,n*.185,.74,0),s=R(a,n*.39,1.32,0);H(o,f,0,-.318,0,.134,.103,.553),H(o,`#713922`,0,-.534,0,.12,.104,.16),H(o,`#d89856`,0,-.48,0,.122,.117,.039),V(o,`#522923`,0,-.651,.045,.143,.102,.21),V(o,f,0,-.625,.115,.129,.069,.145),B(o,`#8d4728`,0,-.57,.085,.244,.062,.076),du(o,void 0,!1),u.push(o);let c=n==1&&t?.475:.197;if(U(s,f,[0,0,0],[n*.114,-.334,.076],.119,.108),U(s,f,[n*.114,-.334,.076],[n*.137,-.43,c],.113,.081),V(s,f,n*.137,-.43,c,.122,.126,.12),U(s,p,[0,.02,0],[n*.07,-.211,.047],.175,.15),e===`farmer`&&n===-1){let e=R(s,-.15,-.85,.23);H(e,`#9c542f`,0,0,0,.24,.192,.36),H(e,`#653219`,0,.182,0,.196,.19,.012);for(let t of[-1,1])H(e,`#402e2b`,0,.11*t,0,.23+.017*t,.228+.017*t,.046),U(e,`#593522`,[.216*t,.147,0],[0,.42,0],.026)}du(s,void 0,!1),n===1&&(t||e===`shepherd`)&&(s.add(g),U(g,`#783c21`,[.145,-1.303,.56],[.145,.176,.44],.043,.051),U(g,`#874b26`,[.145,.14,.44],[.187,.31,.482],.057,.062),U(g,`#efac53`,[.145,.018,.45],[.145,.102,.444],.057),r&&(U(g,`#874b26`,[.187,.31,.482],[.28,.57,.48],.06),U(g,`#874b26`,[.28,.57,.48],[.5,.52,.48],.06),U(g,`#874b26`,[.5,.52,.48],[.53,.4,.48],.06)),du(g,void 0,!1)),d.push(s)}V(o,{king:`#ba3644`,queen:`#ee4773`,nurse:`#89c9be`,maid:`#dd8b37`,medon:`#ffcc81`,guest:`#dab2dd`,antinous:`#cb2c33`,bard:`#ffe2aa`,weaver:`#57c9cd`,baker:`#ce6334`,goatherd:`#b72431`,trader:`#efa43d`,servant:`#a53b51`,hand:`#bc4433`,beggar:`#574b9d`,farmer:`#ffae30`,shepherd:`#f1c47c`,son:`#405193`}[e],0,1.432,.014,.524,.197,.464),V(o,`#f9c154`,-.285,1.456,.368,.093),V(s,h,0,.03,-.053,.446,.472,.427),V(s,f,0,-.015,.093,.381,.403,.358),r||V(s,h,0,-.242,.215,.379,.337,.302);for(let t of[-1,1])if(V(s,f,t*.372,-.006,.09,.086,.124,.079),V(s,`#211828`,t*.157,.034,.41,.037,.065,.033),V(s,`#fff3c5`,t*.16,.06,.436,.011),V(s,e===`farmer`?`#817060`:h,t*.161,.127,.399,.122,.044,.039).rotation.z=.16*t,!r){V(s,e===`king`?`#271c29`:`#ffedcb`,t*.088,-.154,.497,.143,.063,.066).rotation.z=-.27*t;for(let e=0;e<4;e++)V(s,h,t*(.31-e*.077),-.22-e*.041,.322+e*.037,.096,.16,.083)}V(s,f,0,-.059,.476,.087,.111,.103);for(let e=0;e<11;e++)V(s,h,.341*I(e*2),.24+.04*I(e*4),.32*L(e*2)+.026,.131,.159,.127);if(t){V(s,`#433581`,0,.09,-.126,.521,.538,.501),V(s,`#564794`,0,.327,.04,.473,.236,.442);for(let e of[-1,1])V(s,`#4f408e`,e*.403,.026,.112,.109,.367,.197).rotation.z=e*.25;for(let e=0;e<10;e++)U(s,`#e5a04f`,[-.03,.084+.531*I(e*.213),-.122-.503*L(e*.213)],[.048,.101+.531*I(e*.213),-.118-.503*L(e*.213)],.012)}else{r&&V(s,`#933f2f`,0,-.149,.423,.064,.015,.036);let t=e===`queen`?`#561149`:e===`nurse`?`#234658`:e===`maid`?`#862426`:e===`antinous`?`#7d1230`:e===`guest`?`#794080`:e===`medon`?`#086655`:e===`bard`?`#006386`:e===`weaver`?`#047e9a`:e===`goatherd`?`#611b39`:e===`son`?`#3d4781`:e===`shepherd`?`#348777`:e===`king`?`#a41235`:`#b64621`;if(H(s,e===`king`?`#f4ac37`:t,0,.225,0,.455,.461,.076,14),n){let n=e===`queen`,r=e===`nurse`,i=n?`#ffcb53`:`#fff0c7`;H(o,p,0,.59,0,.365,.55,1.03,14),H(o,i,0,.17,0,.543,.56,.062,14),V(s,h,0,.26,-.402,.347,.32,.34);for(let e of[-1,1])if(V(s,i,e*.413,-.1,.124,.061,.088,.062),n)for(let t=0;t<3;t++)V(s,h,e*.389,-t*.142,.016,.105,.132,.119);if(H(s,i,0,.298,0,.454,.481,.105,16),n){V(s,`#1ad3c2`,0,.3,.478,.088,.122,.05);for(let e=-3;e<=3;e++)V(s,i,.409*I(e*.41),.39,.415*L(e*.41),.047,.092,.059);V(o,t,0,1.24,-.291,.53,1.04,.257)}else r&&V(s,`#fbefca`,0,.36,-.075,.472,.214,.461)}if(e===`weaver`){H(o,p,0,.68,0,.38,.51,.91,11),V(s,h,0,.22,-.46,.28),V(s,`#0995a2`,0,.33,-.054,.481,.227,.446);for(let e of[-1,1])V(s,`#ffca4c`,e*.385,-.11,.136,.052)}if(e===`baker`&&V(s,`#ffefd0`,0,.32,-.06,.49,.25,.49),e===`antinous`||e===`guest`){H(s,`#ffbd3e`,0,.27,0,.478,.483,.072,15);for(let e=-3;e<=3;e++)V(s,`#ffd969`,.44*I(e*.38),.34,.44*L(e*.38),.07,.133,.04).rotation.z=-.68}if(e===`goatherd`||e===`antinous`)for(let e of[-1,1])V(s,`#1d1321`,e*.147,.116,.429,.142,.04,.03).rotation.z=e*.34;e===`hand`||e===`trader`?(H(s,`#cc802d`,0,.305,0,.62,.64,.057,14),H(s,`#eab054`,0,.422,0,.24,.44,.24,12),H(s,`#9b3e23`,0,.375,0,.385,.43,.072,12)):e!==`farmer`&&(V(o,t,0,.95,-.334,.47,.73,.205),U(o,t,[.33,1.43,.18],[-.28,1.05,.28],.118),V(o,`#ffcc5f`,.25,1.41,.391,.09)),r&&i.scale.setScalar(e===`queen`?1.04:e===`son`?.94:.88)}let _=R(i,.78,.079,0);t&&(U(_,`#773c21`,[0,0,-.8],[0,0,.8],.05),U(_,`#efac53`,[0,0,.48],[0,0,.59],.058)),t&&du(_,void 0,!1),du(o,void 0,!1),du(s,void 0,!1);let v=bu(0,0,0,.68,.51,.55),y=0,b=0,x=0;function S(e,n,r,o=!1,l=!1,f=!1,p=!1){let m=1-Math.exp(-r*14);y+=n*3.44,b+=(Number(n>0)-b)*m,x+=(Number(o)-x)*m;let h=I(y),S=L(y);a.position.y=.018*I(2.61*e)+.061*Math.abs(S)*b,a.rotation.x=t?.084+.062*b:.007,a.rotation.y=.07*h*b,a.rotation.z=.027*h*b,s.rotation.y=.124*I(e*1.52)*(1-x),s.rotation.x=.042*L(e*2.38)+x*.105*I(e*7)-b*.074,c.rotation.x=.067+.21*b+.053*I(e*3)+.053*S*b,c.rotation.z=.047*I(3*e)+.088*h*b;for(let n=0;n<2;n++){let r=n?1:-1;u[n].rotation.x=r*h*.59*b,u[n].position.y=.74+.097*Math.max(0,-S*r)*b-.083*h*h*b;let i=t?n===0:n===1,a=i?x*(.8+.33*I(4*e)):0;d[n].rotation.x=-r*h*(i?.43:.154)*b-a,d[n].rotation.z=r*a*.32}if(l){let t=.5+.5*I(e*2);d[1].rotation.z+=t*(2.25+.24*I(e*10))}if(v.visible=i.visible,_.visible=f,g.visible=!f,f){a.position.y-=.44,a.rotation.x=.32;for(let e of u)e.position.y-=.44,e.rotation.x=-1.21}p&&(d[0].rotation.x=d[1].rotation.x=-1.02,d[0].rotation.z=-.42,d[1].rotation.z=.42,s.rotation.y=.65,a.rotation.x=-.06),v.position.copy(i.position),v.position.y+=.025}return{root:i,pose:S,head:s,arm:d[0],right:d[1]}}function Gu(){return[[10.5,-7.7],[12,-9.22],[13.41,-7.86]].map(([e,t],n)=>{let r=R(F),i=R(r),a=R(r,0,.49,.51),o=n==0?`#ffb680`:`#fc8a72`;V(i,o,0,.494,0,.384,.379,.62);for(let e of[-1,1]){for(let t of[-1,1])H(i,o,e*.186,.17,t*.31,.103,.078,.31);V(a,`#30202b`,.137*e,.044,.245,.034),V(a,`#d5534c`,.049*e,-.058,.36,.022,.041,.02),H(a,`#df6057`,e*.208,.227,0,.012,.119,.234,4).rotation.z=-.42*e}if(V(a,o,0,0,0,.312,.29,.283),V(a,`#ffac94`,0,-.059,.301,.153,.106,.075),!n)for(let e of[-1,1])V(i,`#814938`,.243*e,.67,.16*e,.142,.169,.163);du(i,void 0,!1),du(a,void 0,!1);let s=bu(e,ku+.05,t,.615,.634);return i=>{let o=i*.56+n*2;r.position.set(e+.39*I(o),ku+.05,t+.34*L(o)),r.rotation.y=o+Xl/2,a.rotation.x=.24+.37*I(o*4),s.position.x=r.position.x,s.position.z=r.position.z}})}function Ku(){let e=[[-1.1,-1.7],[5.9,-2.4],[1.3,-5.54],[10,-3.7],[3.7,4.9]].map(([e,t],n)=>{let r=R(F),i=[-1,1].map(e=>{let t=R(r);return V(t,n%2?`#f78016`:`#fffcda`,e*.091,0,.035,.083,.017,.102),V(t,`#ffbc2a`,e*.061,0,-.046,.06,.019,.061),du(t,void 0,!1),{wing:t,s:e}});return a=>{let o=a*1.39+n*2;r.position.set(e+.49*I(o),(n===0||n==4?0:ku)+.78+.32*L(o*1.5),t+.29*L(o)),r.rotation.y=o+Xl/2;for(let{s:e,wing:t}of i)t.rotation.z=e*(.35+.88*I(a*18+n))}}),t=R(F),n=R(t);V(n,`#fff9ec`,0,0,0,.092,.095,.292),V(n,`#fff9ef`,0,.056,.196,.077,.08,.113),U(n,`#ffaf27`,[0,.043,.26],[0,.04,.379],.04,.008),du(n,void 0,!1);let r=[-1,1].map(e=>{let n=R(t),r=[e*.56,.154,0];return uu(n,`#f3f3f2`,[[0,0,-.135],[0,0,.12],r,[0,0,-.135],r,[e*.45,.115,-.17],[e*.45,.115,-.17],r,[e*.92,.08,-.145]]),uu(n,`#2e3946`,[r,[e*.92,.08,-.145],[e*1.11,.04,-.211]]),du(n,void 0,!1),{wing:n,s:e}}),i=bu(0,0,0,.94,.28,.19);return n=>{e.forEach(e=>e(n));let a=n*.192-.64;t.position.set(-13+4.2*L(a),2.2+.5*I(2*a),-6+13*I(a)),t.rotation.y=Math.atan2(-4.2*I(a),13*L(a)),t.rotation.z=.19*I(a);for(let{wing:e,s:t}of r)e.rotation.z=t*.45*I(6*n)*Math.max(0,I(n*1.5));i.position.set(t.position.x+.5,.024,t.position.z)}}function qu(){let e=R(F,-2.15,0,.03,.57),t=R(e),n=R(e,0,1.98,0),r=R(e,-.87,1.58,.34),i=`#c67745`,a=`#ffbe39`,o=`#432437`,s=`#fff2cb`,c=`#097b88`,l=bu(-2.15,0,.03,.87,.64,.44);H(t,s,0,.75,0,.28,.53,1.43,14),H(t,a,0,.126,0,.54,.548,.083,14);for(let e=0;e<12;e++){let n=e*Zl/12,r=I(n),i=L(n);U(t,e%2?`#ffe9ac`:`#fffae1`,[.47*r,.16,.47*i],[.26*r,1.22,.26*i],.062,.041)}V(t,s,0,1.44,0,.447,.405,.32),H(t,a,0,1.13,0,.358,.38,.128,12),V(t,c,0,1.02,-.32,.49,.96,.244),U(t,c,[.33,1.68,.11],[-.31,1.15,.19],.185,.109),V(t,a,.317,1.613,.263,.115,.11,.061);for(let e of[-1,1]){U(t,s,[.346*e,1.58,0],[.476*e,1.355,.04],.189,.134),U(t,i,[.476*e,1.355,.04],[e*.58,1.104,.16],.101,.088);let n=e<0?[-.87,1.48,.34]:[.52,.84,.26];U(t,i,[e*.58,1.104,.16],n,.089,.082),V(t,i,...n,.105),H(t,a,e*.58,1.104,.16,.107,.107,.103),V(t,o,.337*e,1.71,-.168,.162,.351,.183)}V(n,o,0,.137,-.079,.496,.541,.43),V(n,o,0,.385,-.321,.324),V(n,i,0,0,.095,.402,.438,.368),V(n,i,0,-.09,.455,.065,.072,.061),V(n,`#963d30`,0,-.204,.402,.071,.02,.018),H(n,a,0,.35,0,.464,.47,.067,16);for(let e of[-1,1]){V(n,o,e*.22,.304,.292,.257,.144,.135).rotation.z=-.4*e,V(n,`#273036`,e*.159,.018,.433,.046,.071,.029),V(n,`#fff9c2`,e*.15,.04,.461,.014),V(n,o,e*.171,.13,.417,.097,.025,.022).rotation.z=.12*e,V(n,a,e*.402,-.125,.109,.048,.103,.048);for(let t=0;t<5;t++){let r=.14+t*.33;V(n,a,.473*I(r)*e,.42,.468*L(r),.077,.148,.05,r*e,!0).rotation.z=-e*.84}}V(n,`#11a8b4`,0,.359,.461,.067,.099,.054),V(r,`#70452f`,0,.18,0,.215,.261,.2),V(r,`#e7c083`,0,.173,.111,.157,.207,.112),V(r,`#965933`,0,.414,0,.264,.195,.217);for(let e of[-1,1])H(r,`#814731`,.164*e,.564,0,.005,.09,.195,4),V(r,s,.111*e,.41,.139,.125,.124,.092),V(r,a,.107*e,.416,.219,.073),V(r,`#311f20`,.107*e,.416,.27,.043);V(r,a,0,.333,.21,.043,.067,.062);for(let e of[t,n,r])du(e,void 0,!1);let u=new Ln;F.add(u),u.position.copy(e.position);let d=new ha(.034),f=new vi({color:`#ffed8b`});for(let e=0;e<17;e++)u.add(new Ai(d,f));let p=-5;return{root:e,update(t,i,a,o){o||(p=t),t<p&&(p=-5),l.position.copy(e.position),l.position.y+=.024,u.position.copy(e.position);let s=Math.min(1,(t-p)/1.58);if(l.visible=e.visible=!o,u.visible=s<1,!u.visible)return;u.position.y+=s*3,u.scale.setScalar(1+s*2.5),f.transparent=!0,f.opacity=1-s;let c=Math.atan2(i.x-e.position.x,i.z-e.position.z);e.rotation.y=e.position.y>0?c:.58+It.clamp(c-.58,-.28,.55),n.rotation.y=.09*I(1.9*t),n.rotation.x=a?.09*I(t*7):-.03,r.rotation.y=.81*I(1.61*t),r.rotation.z=.17*I(t*2.22),u.children.forEach((e,n)=>{let r=(n/17+t*.218)%1,i=n*11+t*.88;e.position.set(.87*I(i),r*2.84,.74*L(i)),e.scale.setScalar(I(r*Math.PI)*(.82+.36*L(t*4+n)))})}}}var W,Ju,Yu,Xu=!1;function Zu(){W=new AudioContext,Ju=W.createGain(),Ju.gain.value=0,Ju.connect(W.destination),Yu=W.createGain(),Yu.gain.value=.15,Yu.connect(Ju);let e=W.createBuffer(1,W.sampleRate*6,W.sampleRate),t=e.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;for(let t=0;t<2;t++){let n=W.createBufferSource(),r=W.createBiquadFilter(),i=W.createGain();n.buffer=e,n.loop=!0,n.playbackRate.value=1+t*.15,r.frequency.value=420+t*750,n.connect(r),r.connect(i),i.connect(Yu),i.gain.value=.39;let a=W.createOscillator(),o=W.createGain();a.frequency.value=.127+t*.06,o.gain.value=.274,a.connect(o),o.connect(i.gain),a.start(),n.start()}setInterval(()=>{if(Xu&&!document.hidden)for(let e=0;e<3;e++){let t=W.createOscillator(),n=W.createGain(),r=W.currentTime+.19*e;t.frequency.setValueAtTime(1920+e*150,r),t.frequency.exponentialRampToValueAtTime(3050,r+.085),n.gain.setValueAtTime(1e-5,r),n.gain.linearRampToValueAtTime(.012,r+.025),n.gain.exponentialRampToValueAtTime(1e-5,r+.135),t.connect(n),n.connect(Ju),t.start(r),t.stop(r+.16)}},12700)}function Qu(){return W||Zu(),Xu=!Xu,W.resume(),Ju.gain.setTargetAtTime(Xu?.8:0,W.currentTime,.18),Xu}var $u=()=>ed()?{ctx:W,out:Ju}:void 0,ed=()=>Xu&&W.state===`running`;function td(){Xu&&!ed()&&W.resume().catch(()=>{})}function nd(e){W&&(e?W.suspend():W.resume())}function rd(e){W&&Xu&&Yu.gain.setTargetAtTime(e,W.currentTime,.3)}function id(){if(Xu)for(let e=0;e<2;e++){let t=W.createOscillator(),n=W.createGain(),r=W.currentTime+.24*e;t.type=`triangle`,t.frequency.setValueAtTime(e?340:260,r),t.frequency.exponentialRampToValueAtTime(e?132:99,r+.16),n.gain.setValueAtTime(0,r),n.gain.linearRampToValueAtTime(.071,r+.04),n.gain.exponentialRampToValueAtTime(1e-4,r+.24),t.connect(n),n.connect(Ju),t.start(r),t.stop(r+.26)}}var ad=0;function od(e){if(!Xu||W.currentTime<ad||e>30)return;let t=Math.exp(-e/9),n=W.currentTime+.01;ad=n+.12+Math.random()*(.35+1.6*(1-t));let r=W.createOscillator(),i=W.createBiquadFilter(),a=W.createGain(),o=62+Math.random()*55,s=.09+Math.random()*.14;r.type=`sawtooth`,r.frequency.setValueAtTime(o*1.3,n),r.frequency.exponentialRampToValueAtTime(o,n+s),i.type=`lowpass`,i.frequency.value=300+500*t,a.gain.setValueAtTime(1e-5,n),a.gain.linearRampToValueAtTime(.012+.05*t,n+.02),a.gain.exponentialRampToValueAtTime(1e-5,n+s),r.connect(i),i.connect(a),a.connect(Ju),r.start(n),r.stop(n+s+.02)}function sd(){if(!Xu)return;let e=W.currentTime;[0,4,7,12,16].forEach((t,n)=>{let r=e+.11*n,i=523.25*2**(t/12);for(let[e,t]of[[1,.05],[2.01,.018],[3.99,.006]]){let n=W.createOscillator(),a=W.createGain();n.type=`sine`,n.frequency.value=i*e,a.gain.setValueAtTime(1e-5,r),a.gain.linearRampToValueAtTime(t,r+.015),a.gain.exponentialRampToValueAtTime(1e-5,r+1.9),n.connect(a),a.connect(Ju),n.start(r),n.stop(r+2)}})}var cd=0,ld=0,ud=[0,7,12,14,15,14,12,7,5,7,10,7,5,3,2,0];function dd(e,t=1){if(!e||!Xu){ld=0,cd=0;return}let n=W.currentTime;if(n<cd)return;let r=196*2**(ud[ld]/12);cd=n+(ld%4==3?.78:.37),ld=(ld+1)%ud.length;for(let e of[1,2,3]){let i=W.createOscillator(),a=W.createGain();i.frequency.value=r*e,a.gain.setValueAtTime(1e-5,n),a.gain.linearRampToValueAtTime(.058*t/(e*e),n+.012),a.gain.exponentialRampToValueAtTime(1e-5,n+1.6/e),i.connect(a),a.connect(Ju),i.start(n),i.stop(n+1.7/e)}}function fd(){if(!Xu)return;let e=W.currentTime;for(let[t,n,r]of[[398,.105,1.17],[679,.055,.71],[1129,.028,.37],[1851,.015,.24]]){let i=W.createOscillator(),a=W.createGain();i.frequency.value=t,a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(n,e+.009),a.gain.exponentialRampToValueAtTime(1e-5,e+r),i.connect(a),a.connect(Ju),i.start(e),i.stop(e+r)}}var pd=[0,2,4,7,9,12];function md(e,t,n=0){let r=W.currentTime+n,i=330*2**(e/12);for(let[e,n]of[[1,1],[2,.28]]){let a=W.createOscillator(),o=W.createGain();a.type=e===1?`triangle`:`sine`,a.frequency.value=i*e,o.gain.setValueAtTime(1e-5,r),o.gain.linearRampToValueAtTime(t*n,r+.006),o.gain.exponentialRampToValueAtTime(1e-5,r+.42/e),a.connect(o),o.connect(Ju),a.start(r),a.stop(r+.45)}}function hd(e){Xu&&(W.currentTime,md(pd[e?4:3],.045))}function gd(e){if(!Xu)return;let t=0;for(let n of e)t=(t*31+n.charCodeAt(0))%97;let n=e.startsWith(`Athena`)?330:118+t%7*12,r=W.currentTime+.08,i=W.createOscillator(),a=W.createGain();i.type=`sine`,i.frequency.setValueAtTime(n*1.5,r),i.frequency.exponentialRampToValueAtTime(n,r+.05),a.gain.setValueAtTime(1e-5,r),a.gain.linearRampToValueAtTime(.07,r+.004),a.gain.exponentialRampToValueAtTime(1e-5,r+.16),i.connect(a),a.connect(Ju),i.start(r),i.stop(r+.18)}function _d(){if(!Xu)return;let e=Math.round(W.sampleRate*.9),t=W.createBuffer(1,e,W.sampleRate),n=t.getChannelData(0);for(let t=0;t<e;t++)n[t]=Math.random()*2-1;let r=W.createBufferSource(),i=W.createBiquadFilter(),a=W.createGain(),o=W.currentTime+.1;r.buffer=t,i.type=`bandpass`,i.frequency.setValueAtTime(700,o),i.frequency.linearRampToValueAtTime(980,o+.55),i.Q.value=2.2,a.gain.setValueAtTime(1e-5,o),a.gain.linearRampToValueAtTime(.09,o+.28),a.gain.exponentialRampToValueAtTime(1e-5,o+.85),r.connect(i),i.connect(a),a.connect(Ju),r.start(o)}var vd=class e{constructor(){if(this._components=[],this._componentsString=null,this._isRelative=!1,typeof arguments[0]==`string`){let e=arguments[0];this.componentsString=e}else if(arguments[0]instanceof e.Component&&arguments[1]instanceof e){let e=arguments[0],t=arguments[1];this._components.push(e),this._components=this._components.concat(t._components)}else if(arguments[0]instanceof Array){let e=arguments[0],t=!!arguments[1];this._components=this._components.concat(e),this._isRelative=t}}get isRelative(){return this._isRelative}get componentCount(){return this._components.length}get head(){return this._components.length>0?this._components[0]:null}get tail(){if(this._components.length>=2){let t=this._components.slice(1,this._components.length);return new e(t)}return e.self}get length(){return this._components.length}get lastComponent(){let e=this._components.length-1;return e>=0?this._components[e]:null}get containsNamedComponent(){for(let e=0,t=this._components.length;e<t;e++)if(!this._components[e].isIndex)return!0;return!1}static get self(){let t=new e;return t._isRelative=!0,t}GetComponent(e){return this._components[e]}PathByAppendingPath(t){let n=new e,r=0;for(let e=0;e<t._components.length&&t._components[e].isParent;++e)r++;for(let e=0;e<this._components.length-r;++e)n._components.push(this._components[e]);for(let e=r;e<t._components.length;++e)n._components.push(t._components[e]);return n}get componentsString(){return this._componentsString??(this._componentsString=this._components.join(`.`),this.isRelative&&(this._componentsString=`.`+this._componentsString)),this._componentsString}set componentsString(t){if(this._components.length=0,this._componentsString=t,this._componentsString==null||this._componentsString==``)return;this._componentsString[0]==`.`&&(this._isRelative=!0,this._componentsString=this._componentsString.substring(1));let n=this._componentsString.split(`.`);for(let t of n)/^(\-|\+)?([0-9]+|Infinity)$/.test(t)?this._components.push(new e.Component(parseInt(t))):this._components.push(new e.Component(t))}toString(){return this.componentsString}Equals(e){if(e==null||e._components.length!=this._components.length||e.isRelative!=this.isRelative)return!1;for(let t=0,n=e._components.length;t<n;t++)if(!e._components[t].Equals(this._components[t]))return!1;return!0}PathByAppendingComponent(t){let n=new e;return n._components.push(...this._components),n._components.push(t),n}},yd,G,bd,xd;function K(e,t){return e instanceof t?Ed(e):null}function Sd(e,t){if(e instanceof t)return Ed(e);throw Error(`${e} is not of type ${t}`)}function Cd(e){return e.hasValidName&&e.name?e:null}function wd(e){return e===void 0?null:e}function Td(e){return typeof e==`object`&&typeof e.Equals==`function`}function Ed(e,t){return e}vd.parentId=`^`,function(e){class t{constructor(e){this.index=-1,this.name=null,typeof e==`string`?this.name=e:this.index=e}get isIndex(){return this.index>=0}get isParent(){return this.name==e.parentId}static ToParent(){return new t(e.parentId)}toString(){return this.isIndex?this.index.toString():this.name}Equals(e){return e!=null&&e.isIndex==this.isIndex&&(this.isIndex?this.index==e.index:this.name==e.name)}}e.Component=t}(vd||={}),function(e){function t(e,t){if(!e)throw t!==void 0&&console.warn(t),console.trace&&console.trace(),Error(``)}e.AssertType=function(e,n,r){t(e instanceof n,r)},e.Assert=t}(yd||={});var Dd=class extends Error{};function q(e){throw new Dd(`${e} is null or undefined`)}var Od=class{constructor(){this.parent=null,this._debugMetadata=null,this._path=null}get debugMetadata(){return this._debugMetadata===null&&this.parent?this.parent.debugMetadata:this._debugMetadata}set debugMetadata(e){this._debugMetadata=e}get ownDebugMetadata(){return this._debugMetadata}DebugLineNumberOfPath(e){if(e===null)return null;let t=this.rootContentContainer;if(t){let n=t.ContentAtPath(e).obj;if(n){let e=n.debugMetadata;if(e!==null)return e.startLineNumber}}return null}get path(){if(this._path==null){if(this.parent==null)this._path=new vd;else{let e=[],t=this,n=K(t.parent,Wd);for(;n!==null;){let r=Cd(t);if(r!=null&&r.hasValidName){if(r.name===null)return q(`namedChild.name`);e.unshift(new vd.Component(r.name))}else e.unshift(new vd.Component(n.content.indexOf(t)));t=n,n=K(n.parent,Wd)}this._path=new vd(e)}}return this._path}ResolvePath(e){if(e===null)return q(`path`);if(e.isRelative){let t=K(this,Wd);return t===null&&(yd.Assert(this.parent!==null,`Can't resolve relative path because we don't have a parent`),t=K(this.parent,Wd),yd.Assert(t!==null,`Expected parent to be a container`),yd.Assert(e.GetComponent(0).isParent),e=e.tail),t===null?q(`nearestContainer`):t.ContentAtPath(e)}{let t=this.rootContentContainer;return t===null?q(`contentContainer`):t.ContentAtPath(e)}}ConvertPathToRelative(e){let t=this.path,n=Math.min(e.length,t.length),r=-1;for(let i=0;i<n;++i){let n=t.GetComponent(i),a=e.GetComponent(i);if(!n.Equals(a))break;r=i}if(r==-1)return e;let i=t.componentCount-1-r,a=[];for(let e=0;e<i;++e)a.push(vd.Component.ToParent());for(let t=r+1;t<e.componentCount;++t)a.push(e.GetComponent(t));return new vd(a,!0)}CompactPathString(e){let t=null,n=null;return e.isRelative?(n=e.componentsString,t=this.path.PathByAppendingPath(e).componentsString):(n=this.ConvertPathToRelative(e).componentsString,t=e.componentsString),n.length<t.length?n:t}get rootContentContainer(){let e=this;for(;e.parent;)e=e.parent;return K(e,Wd)}Copy(){throw Error(`Not Implemented: Doesn't support copying`)}SetChild(e,t,n){e[t]&&(e[t]=null),e[t]=n,e[t]&&(e[t].parent=this)}Equals(e){return e===this}},kd=class{constructor(e){e=e===void 0?``:e.toString(),this.string=e}get Length(){return this.string.length}Append(e){e!==null&&(this.string+=e)}AppendLine(e){e!==void 0&&this.Append(e),this.string+=`
`}AppendFormat(e){var t=[...arguments].slice(1);this.string+=e.replace(/{(\d+)}/g,((e,n)=>t[n]===void 0?e:t[n]))}toString(){return this.string}Clear(){this.string=``}},Ad=class e{constructor(){if(this.originName=null,this.itemName=null,arguments[1]!==void 0){let e=arguments[0],t=arguments[1];this.originName=e,this.itemName=t}else if(arguments[0]){let e=arguments[0].toString().split(`.`);this.originName=e[0],this.itemName=e[1]}}static get Null(){return new e(null,null)}get isNull(){return this.originName==null&&this.itemName==null}get fullName(){return(this.originName===null?`?`:this.originName)+`.`+this.itemName}toString(){return this.fullName}Equals(t){if(t instanceof e){let e=t;return e.itemName==this.itemName&&e.originName==this.originName}return!1}copy(){return new e(this.originName,this.itemName)}serialized(){return JSON.stringify({originName:this.originName,itemName:this.itemName})}static fromSerializedKey(t){let n=JSON.parse(t);if(!e.isLikeInkListItem(n))return e.Null;let r=n;return new e(r.originName,r.itemName)}static isLikeInkListItem(e){return typeof e==`object`&&!(!e.hasOwnProperty(`originName`)||!e.hasOwnProperty(`itemName`))&&(typeof e.originName==`string`||typeof e.originName===null)&&(typeof e.itemName==`string`||typeof e.itemName===null)}},jd=class e extends Map{constructor(){if(super(arguments[0]instanceof e?arguments[0]:[]),this.origins=null,this._originNames=[],arguments[0]instanceof e){let e=arguments[0],t=e.originNames;t!==null&&(this._originNames=t.slice()),e.origins!==null&&(this.origins=e.origins.slice())}else if(typeof arguments[0]==`string`){let e=arguments[0],t=arguments[1];if(this.SetInitialOriginName(e),t.listDefinitions===null)return q(`originStory.listDefinitions`);let n=t.listDefinitions.TryListGetDefinition(e,null);if(!n.exists)throw Error(`InkList origin could not be found in story when constructing new list: `+e);if(n.result===null)return q(`def.result`);this.origins=[n.result]}else if(typeof arguments[0]==`object`&&arguments[0].hasOwnProperty(`Key`)&&arguments[0].hasOwnProperty(`Value`)){let e=arguments[0];this.Add(e.Key,e.Value)}}static FromString(t,n){if(t==null||t==``)return new e;let r=n.listDefinitions?.FindSingleItemListWithName(t);if(r)return r.value===null?q(`listValue.value`):new e(r.value);throw Error(`Could not find the InkListItem from the string '`+t+`' to create an InkList because it doesn't exist in the original list definition in ink.`)}AddItem(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(t instanceof Ad){let e=t;if(e.originName==null)return void this.AddItem(e.itemName);if(this.origins===null)return q(`this.origins`);for(let t of this.origins)if(t.name==e.originName){let n=t.TryGetValueForItem(e,0);if(n.exists)return void this.Add(e,n.result);throw Error(`Could not add the item `+e+` to this list because it doesn't exist in the original list definition in ink.`)}throw Error(`Failed to add item to list because the item was from a new list definition that wasn't previously known to this list. Only items from previously known lists can be used, so that the int value can be found.`)}if(t!==null){let r=t,i=null;if(this.origins===null)return q(`this.origins`);for(let e of this.origins){if(r===null)return q(`itemName`);if(e.ContainsItemWithName(r)){if(i!=null)throw Error(`Could not add the item `+r+` to this list because it could come from either `+e.name+` or `+i.name);i=e}}if(i==null){if(n==null)throw Error(`Could not add the item `+r+` to this list because it isn't known to any list definitions previously associated with this list.`);{let t=e.FromString(r,n).orderedItems[0];this.Add(t.Key,t.Value)}}else{let e=new Ad(i.name,r),t=i.ValueForItem(e);this.Add(e,t)}}}ContainsItemNamed(e){for(let[t]of this)if(Ad.fromSerializedKey(t).itemName==e)return!0;return!1}ContainsKey(e){return this.has(e.serialized())}Add(e,t){let n=e.serialized();if(this.has(n))throw Error(`The Map already contains an entry for ${e}`);this.set(n,t)}Remove(e){return this.delete(e.serialized())}get Count(){return this.size}get originOfMaxItem(){if(this.origins==null)return null;let e=this.maxItem.Key.originName,t=null;return this.origins.every((n=>n.name!=e||(t=n,!1))),t}get originNames(){if(this.Count>0){this._originNames==null&&this.Count>0?this._originNames=[]:(this._originNames||=[],this._originNames.length=0);for(let[e]of this){let t=Ad.fromSerializedKey(e);if(t.originName===null)return q(`item.originName`);this._originNames.push(t.originName)}}return this._originNames}SetInitialOriginName(e){this._originNames=[e]}SetInitialOriginNames(e){this._originNames=e==null?null:e.slice()}get maxItem(){let e={Key:Ad.Null,Value:0};for(let[t,n]of this){let r=Ad.fromSerializedKey(t);(e.Key.isNull||n>e.Value)&&(e={Key:r,Value:n})}return e}get minItem(){let e={Key:Ad.Null,Value:0};for(let[t,n]of this){let r=Ad.fromSerializedKey(t);(e.Key.isNull||n<e.Value)&&(e={Key:r,Value:n})}return e}get inverse(){let t=new e;if(this.origins!=null)for(let e of this.origins)for(let[n,r]of e.items){let e=Ad.fromSerializedKey(n);this.ContainsKey(e)||t.Add(e,r)}return t}get all(){let t=new e;if(this.origins!=null)for(let e of this.origins)for(let[n,r]of e.items){let e=Ad.fromSerializedKey(n);t.set(e.serialized(),r)}return t}Union(t){let n=new e(this);for(let[e,r]of t)n.set(e,r);return n}Intersect(t){let n=new e;for(let[e,r]of this)t.has(e)&&n.set(e,r);return n}HasIntersection(e){for(let[t]of this)if(e.has(t))return!0;return!1}Without(t){let n=new e(this);for(let[e]of t)n.delete(e);return n}Contains(e){if(typeof e==`string`)return this.ContainsItemNamed(e);let t=e;if(t.size==0||this.size==0)return!1;for(let[e]of t)if(!this.has(e))return!1;return!0}GreaterThan(e){return this.Count!=0&&(e.Count==0||this.minItem.Value>e.maxItem.Value)}GreaterThanOrEquals(e){return this.Count!=0&&(e.Count==0||this.minItem.Value>=e.minItem.Value&&this.maxItem.Value>=e.maxItem.Value)}LessThan(e){return e.Count!=0&&(this.Count==0||this.maxItem.Value<e.minItem.Value)}LessThanOrEquals(e){return e.Count!=0&&(this.Count==0||this.maxItem.Value<=e.maxItem.Value&&this.minItem.Value<=e.minItem.Value)}MaxAsList(){return this.Count>0?new e(this.maxItem):new e}MinAsList(){return this.Count>0?new e(this.minItem):new e}ListWithSubRange(t,n){if(this.Count==0)return new e;let r=this.orderedItems,i=0,a=2**53-1;Number.isInteger(t)?i=t:t instanceof e&&t.Count>0&&(i=t.minItem.Value),Number.isInteger(n)?a=n:n instanceof e&&n.Count>0&&(a=n.maxItem.Value);let o=new e;o.SetInitialOriginNames(this.originNames);for(let e of r)e.Value>=i&&e.Value<=a&&o.Add(e.Key,e.Value);return o}Equals(t){if(t instanceof e==0||t.Count!=this.Count)return!1;for(let[e]of this)if(!t.has(e))return!1;return!0}get orderedItems(){let e=[];for(let[t,n]of this){let r=Ad.fromSerializedKey(t);e.push({Key:r,Value:n})}return e.sort(((e,t)=>e.Key.originName===null?q(`x.Key.originName`):t.Key.originName===null?q(`y.Key.originName`):e.Value==t.Value?e.Key.originName.localeCompare(t.Key.originName):e.Value<t.Value?-1:+(e.Value>t.Value))),e}get singleItem(){for(let e of this.orderedItems)return e.Key;return null}toString(){let e=this.orderedItems,t=new kd;for(let n=0;n<e.length;n++){n>0&&t.Append(`, `);let r=e[n].Key;if(r.itemName===null)return q(`item.itemName`);t.Append(r.itemName)}return t.toString()}valueOf(){return NaN}},Md=class extends Error{constructor(e){super(e),this.useEndLineNumber=!1,this.message=e,this.name=`StoryException`}};function Nd(e,t,n){if(e===null)return{result:n,exists:!1};let r=e.get(t);return r===void 0?{result:n,exists:!1}:{result:r,exists:!0}}var Pd=class e extends Od{static Create(e,t){if(t){if(t===G.Int&&Number.isInteger(Number(e)))return new Ld(Number(e));if(t===G.Float&&!isNaN(e))return new Rd(Number(e))}return typeof e==`boolean`?new Id(!!e):typeof e==`string`?new zd(String(e)):Number.isInteger(Number(e))?new Ld(Number(e)):isNaN(e)?e instanceof vd?new Bd(Sd(e,vd)):e instanceof jd?new Hd(Sd(e,jd)):null:new Rd(Number(e))}Copy(){return Sd(e.Create(this.valueObject),Od)}BadCastException(e){return new Md(`Can't cast `+this.valueObject+` from `+this.valueType+` to `+e)}},Fd=class extends Pd{constructor(e){super(),this.value=e}get valueObject(){return this.value}toString(){return this.value===null?q(`Value.value`):this.value.toString()}},Id=class extends Fd{constructor(e){super(e||!1)}get isTruthy(){return!!this.value}get valueType(){return G.Bool}Cast(e){if(this.value===null)return q(`Value.value`);if(e==this.valueType)return this;if(e==G.Int)return new Ld(+!!this.value);if(e==G.Float)return new Rd(+!!this.value);if(e==G.String)return new zd(this.value?`true`:`false`);throw this.BadCastException(e)}toString(){return this.value?`true`:`false`}},Ld=class extends Fd{constructor(e){super(e||0)}get isTruthy(){return this.value!=0}get valueType(){return G.Int}Cast(e){if(this.value===null)return q(`Value.value`);if(e==this.valueType)return this;if(e==G.Bool)return new Id(this.value!==0);if(e==G.Float)return new Rd(this.value);if(e==G.String)return new zd(``+this.value);throw this.BadCastException(e)}},Rd=class extends Fd{constructor(e){super(e||0)}get isTruthy(){return this.value!=0}get valueType(){return G.Float}Cast(e){if(this.value===null)return q(`Value.value`);if(e==this.valueType)return this;if(e==G.Bool)return new Id(this.value!==0);if(e==G.Int)return new Ld(this.value);if(e==G.String)return new zd(``+this.value);throw this.BadCastException(e)}},zd=class extends Fd{constructor(e){if(super(e||``),this._isNewline=this.value==`
`,this._isInlineWhitespace=!0,this.value===null)return q(`Value.value`);this.value.length>0&&this.value.split(``).every((e=>e==` `||e==`	`||(this._isInlineWhitespace=!1,!1)))}get valueType(){return G.String}get isTruthy(){return this.value===null?q(`Value.value`):this.value.length>0}get isNewline(){return this._isNewline}get isInlineWhitespace(){return this._isInlineWhitespace}get isNonWhitespace(){return!this.isNewline&&!this.isInlineWhitespace}Cast(e){if(e==this.valueType)return this;if(e==G.Int){let t=function(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=parseInt(e);return Number.isNaN(n)?{result:t,exists:!1}:{result:n,exists:!0}}(this.value);if(t.exists)return new Ld(t.result);throw this.BadCastException(e)}if(e==G.Float){let t=function(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=parseFloat(e);return Number.isNaN(n)?{result:t,exists:!1}:{result:n,exists:!0}}(this.value);if(t.exists)return new Rd(t.result);throw this.BadCastException(e)}throw this.BadCastException(e)}},Bd=class extends Fd{constructor(){super(arguments.length>0&&arguments[0]!==void 0?arguments[0]:null)}get valueType(){return G.DivertTarget}get targetPath(){return this.value===null?q(`Value.value`):this.value}set targetPath(e){this.value=e}get isTruthy(){throw Error(`Shouldn't be checking the truthiness of a divert target`)}Cast(e){if(e==this.valueType)return this;throw this.BadCastException(e)}toString(){return`DivertTargetValue(`+this.targetPath+`)`}},Vd=class e extends Fd{constructor(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1;super(e),this._contextIndex=t}get contextIndex(){return this._contextIndex}set contextIndex(e){this._contextIndex=e}get variableName(){return this.value===null?q(`Value.value`):this.value}set variableName(e){this.value=e}get valueType(){return G.VariablePointer}get isTruthy(){throw Error(`Shouldn't be checking the truthiness of a variable pointer`)}Cast(e){if(e==this.valueType)return this;throw this.BadCastException(e)}toString(){return`VariablePointerValue(`+this.variableName+`)`}Copy(){return new e(this.variableName,this.contextIndex)}},Hd=class e extends Fd{get isTruthy(){return this.value===null?q(`this.value`):this.value.Count>0}get valueType(){return G.List}Cast(e){if(this.value===null)return q(`Value.value`);if(e==G.Int){let e=this.value.maxItem;return e.Key.isNull?new Ld(0):new Ld(e.Value)}if(e==G.Float){let e=this.value.maxItem;return e.Key.isNull?new Rd(0):new Rd(e.Value)}if(e==G.String){let e=this.value.maxItem;return e.Key.isNull?new zd(``):new zd(e.Key.toString())}if(e==this.valueType)return this;throw this.BadCastException(e)}constructor(e,t){super(null),e||t?e instanceof jd?this.value=new jd(e):e instanceof Ad&&typeof t==`number`&&(this.value=new jd({Key:e,Value:t})):this.value=new jd}static RetainListOriginsForAssignment(t,n){let r=K(t,e),i=K(n,e);return i&&i.value===null?q(`newList.value`):r&&r.value===null?q(`oldList.value`):void(r&&i&&i.value.Count==0&&i.value.SetInitialOriginNames(r.value.originNames))}};(function(e){e[e.Bool=-1]=`Bool`,e[e.Int=0]=`Int`,e[e.Float=1]=`Float`,e[e.List=2]=`List`,e[e.String=3]=`String`,e[e.DivertTarget=4]=`DivertTarget`,e[e.VariablePointer=5]=`VariablePointer`})(G||={});var Ud=class e{constructor(){this.obj=null,this.approximate=!1}get correctObj(){return this.approximate?null:this.obj}get container(){return this.obj instanceof Wd?this.obj:null}copy(){let t=new e;return t.obj=this.obj,t.approximate=this.approximate,t}},Wd=class e extends Od{constructor(){super(...arguments),this.name=null,this._content=[],this.namedContent=new Map,this.visitsShouldBeCounted=!1,this.turnIndexShouldBeCounted=!1,this.countingAtStartOnly=!1,this._pathToFirstLeafContent=null}get hasValidName(){return this.name!=null&&this.name.length>0}get content(){return this._content}set content(e){this.AddContent(e)}get namedOnlyContent(){let e=new Map;for(let[t,n]of this.namedContent){let r=Sd(n,Od);e.set(t,r)}for(let t of this.content){let n=Cd(t);n!=null&&n.hasValidName&&e.delete(n.name)}return e.size==0&&(e=null),e}set namedOnlyContent(e){let t=this.namedOnlyContent;if(t!=null)for(let[e]of t)this.namedContent.delete(e);if(e!=null)for(let[,t]of e){let e=Cd(t);e!=null&&this.AddToNamedContentOnly(e)}}get countFlags(){let t=0;return this.visitsShouldBeCounted&&(t|=e.CountFlags.Visits),this.turnIndexShouldBeCounted&&(t|=e.CountFlags.Turns),this.countingAtStartOnly&&(t|=e.CountFlags.CountStartOnly),t==e.CountFlags.CountStartOnly&&(t=0),t}set countFlags(t){let n=t;(n&e.CountFlags.Visits)>0&&(this.visitsShouldBeCounted=!0),(n&e.CountFlags.Turns)>0&&(this.turnIndexShouldBeCounted=!0),(n&e.CountFlags.CountStartOnly)>0&&(this.countingAtStartOnly=!0)}get pathToFirstLeafContent(){return this._pathToFirstLeafContent??=this.path.PathByAppendingPath(this.internalPathToFirstLeafContent),this._pathToFirstLeafContent}get internalPathToFirstLeafContent(){let t=[],n=this;for(;n instanceof e;)n.content.length>0&&(t.push(new vd.Component(0)),n=n.content[0]);return new vd(t)}AddContent(e){if(e instanceof Array){let t=e;for(let e of t)this.AddContent(e)}else{let t=e;if(this._content.push(t),t.parent)throw Error(`content is already in `+t.parent);t.parent=this,this.TryAddNamedContent(t)}}TryAddNamedContent(e){let t=Cd(e);t!=null&&t.hasValidName&&this.AddToNamedContentOnly(t)}AddToNamedContentOnly(e){if(yd.AssertType(e,Od,`Can only add Runtime.Objects to a Runtime.Container`),Sd(e,Od).parent=this,e.name===null)return q(`namedContentObj.name`);this.namedContent.set(e.name,e)}ContentAtPath(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:-1;r==-1&&(r=t.length);let i=new Ud;i.approximate=!1;let a=this,o=this;for(let s=n;s<r;++s){let n=t.GetComponent(s);if(a==null){i.approximate=!0;break}let c=a.ContentWithPathComponent(n);if(c==null){i.approximate=!0;break}let l=K(c,e);if(s<r-1&&l==null){i.approximate=!0;break}o=c,a=l}return i.obj=o,i}InsertContent(e,t){if(this.content.splice(t,0,e),e.parent)throw Error(`content is already in `+e.parent);e.parent=this,this.TryAddNamedContent(e)}AddContentsOfContainer(e){this.content.push(...e.content);for(let t of e.content)t.parent=this,this.TryAddNamedContent(t)}ContentWithPathComponent(e){if(e.isIndex)return e.index>=0&&e.index<this.content.length?this.content[e.index]:null;if(e.isParent)return this.parent;{if(e.name===null)return q(`component.name`);let t=Nd(this.namedContent,e.name,null);return t.exists?Sd(t.result,Od):null}}BuildStringOfHierarchy(){let t;if(arguments.length==0)return t=new kd,this.BuildStringOfHierarchy(t,0,null),t.toString();t=arguments[0];let n=arguments[1],r=arguments[2];function i(){for(let e=0;e<4*n;++e)t.Append(` `)}i(),t.Append(`[`),this.hasValidName&&t.AppendFormat(` ({0})`,this.name),this==r&&t.Append(`  <---`),t.AppendLine(),n++;for(let a=0;a<this.content.length;++a){let o=this.content[a];o instanceof e?o.BuildStringOfHierarchy(t,n,r):(i(),o instanceof zd?(t.Append(`"`),t.Append(o.toString().replace(`
`,`\\n`)),t.Append(`"`)):t.Append(o.toString())),a!=this.content.length-1&&t.Append(`,`),o instanceof e||o!=r||t.Append(`  <---`),t.AppendLine()}let a=new Map;for(let[e,t]of this.namedContent)this.content.indexOf(Sd(t,Od))>=0||a.set(e,t);if(a.size>0){i(),t.AppendLine(`-- named: --`);for(let[,i]of a)yd.AssertType(i,e,`Can only print out named Containers`),i.BuildStringOfHierarchy(t,n,r),t.AppendLine()}n--,i(),t.Append(`]`)}};(function(e){var t;(t=e.CountFlags||={})[t.Start=0]=`Start`,t[t.Visits=1]=`Visits`,t[t.Turns=2]=`Turns`,t[t.CountStartOnly=4]=`CountStartOnly`})(Wd||={});var Gd=class extends Od{toString(){return`Glue`}},J=class e extends Od{get commandType(){return this._commandType}constructor(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:e.CommandType.NotSet;super(),this._commandType=t}Copy(){return new e(this.commandType)}static EvalStart(){return new e(e.CommandType.EvalStart)}static EvalOutput(){return new e(e.CommandType.EvalOutput)}static EvalEnd(){return new e(e.CommandType.EvalEnd)}static Duplicate(){return new e(e.CommandType.Duplicate)}static PopEvaluatedValue(){return new e(e.CommandType.PopEvaluatedValue)}static PopFunction(){return new e(e.CommandType.PopFunction)}static PopTunnel(){return new e(e.CommandType.PopTunnel)}static BeginString(){return new e(e.CommandType.BeginString)}static EndString(){return new e(e.CommandType.EndString)}static NoOp(){return new e(e.CommandType.NoOp)}static ChoiceCount(){return new e(e.CommandType.ChoiceCount)}static Turns(){return new e(e.CommandType.Turns)}static TurnsSince(){return new e(e.CommandType.TurnsSince)}static ReadCount(){return new e(e.CommandType.ReadCount)}static Random(){return new e(e.CommandType.Random)}static SeedRandom(){return new e(e.CommandType.SeedRandom)}static VisitIndex(){return new e(e.CommandType.VisitIndex)}static SequenceShuffleIndex(){return new e(e.CommandType.SequenceShuffleIndex)}static StartThread(){return new e(e.CommandType.StartThread)}static Done(){return new e(e.CommandType.Done)}static End(){return new e(e.CommandType.End)}static ListFromInt(){return new e(e.CommandType.ListFromInt)}static ListRange(){return new e(e.CommandType.ListRange)}static ListRandom(){return new e(e.CommandType.ListRandom)}static BeginTag(){return new e(e.CommandType.BeginTag)}static EndTag(){return new e(e.CommandType.EndTag)}toString(){return`ControlCommand `+this.commandType.toString()}};(function(e){var t;(t=e.CommandType||={})[t.NotSet=-1]=`NotSet`,t[t.EvalStart=0]=`EvalStart`,t[t.EvalOutput=1]=`EvalOutput`,t[t.EvalEnd=2]=`EvalEnd`,t[t.Duplicate=3]=`Duplicate`,t[t.PopEvaluatedValue=4]=`PopEvaluatedValue`,t[t.PopFunction=5]=`PopFunction`,t[t.PopTunnel=6]=`PopTunnel`,t[t.BeginString=7]=`BeginString`,t[t.EndString=8]=`EndString`,t[t.NoOp=9]=`NoOp`,t[t.ChoiceCount=10]=`ChoiceCount`,t[t.Turns=11]=`Turns`,t[t.TurnsSince=12]=`TurnsSince`,t[t.ReadCount=13]=`ReadCount`,t[t.Random=14]=`Random`,t[t.SeedRandom=15]=`SeedRandom`,t[t.VisitIndex=16]=`VisitIndex`,t[t.SequenceShuffleIndex=17]=`SequenceShuffleIndex`,t[t.StartThread=18]=`StartThread`,t[t.Done=19]=`Done`,t[t.End=20]=`End`,t[t.ListFromInt=21]=`ListFromInt`,t[t.ListRange=22]=`ListRange`,t[t.ListRandom=23]=`ListRandom`,t[t.BeginTag=24]=`BeginTag`,t[t.EndTag=25]=`EndTag`,t[t.TOTAL_VALUES=26]=`TOTAL_VALUES`})(J||={}),function(e){e[e.Tunnel=0]=`Tunnel`,e[e.Function=1]=`Function`,e[e.FunctionEvaluationFromGame=2]=`FunctionEvaluationFromGame`}(bd||={});var Kd=class e{constructor(){this.container=null,this.index=-1,arguments.length===2&&(this.container=arguments[0],this.index=arguments[1])}Resolve(){return this.index<0?this.container:this.container==null?null:this.container.content.length==0?this.container:this.index>=this.container.content.length?null:this.container.content[this.index]}get isNull(){return this.container==null}get path(){return this.isNull?null:this.index>=0?this.container.path.PathByAppendingComponent(new vd.Component(this.index)):this.container.path}toString(){return this.container?`Ink Pointer -> `+this.container.path.toString()+` -- index `+this.index:`Ink Pointer (null)`}copy(){return new e(this.container,this.index)}static StartOf(t){return new e(t,0)}static get Null(){return new e(null,-1)}},qd=class e extends Od{get targetPath(){if(this._targetPath!=null&&this._targetPath.isRelative){let e=this.targetPointer.Resolve();e&&(this._targetPath=e.path)}return this._targetPath}set targetPath(e){this._targetPath=e,this._targetPointer=Kd.Null}get targetPointer(){if(this._targetPointer.isNull){let e=this.ResolvePath(this._targetPath).obj;if(this._targetPath===null)return q(`this._targetPath`);if(this._targetPath.lastComponent===null)return q(`this._targetPath.lastComponent`);if(this._targetPath.lastComponent.isIndex){if(e===null)return q(`targetObj`);this._targetPointer.container=e.parent instanceof Wd?e.parent:null,this._targetPointer.index=this._targetPath.lastComponent.index}else this._targetPointer=Kd.StartOf(e instanceof Wd?e:null)}return this._targetPointer.copy()}get targetPathString(){return this.targetPath==null?null:this.CompactPathString(this.targetPath)}set targetPathString(e){this.targetPath=e==null?null:new vd(e)}get hasVariableTarget(){return this.variableDivertName!=null}constructor(e){super(),this._targetPath=null,this._targetPointer=Kd.Null,this.variableDivertName=null,this.pushesToStack=!1,this.stackPushType=0,this.isExternal=!1,this.externalArgs=0,this.isConditional=!1,this.pushesToStack=!1,e!==void 0&&(this.pushesToStack=!0,this.stackPushType=e)}Equals(t){let n=t;return n instanceof e&&this.hasVariableTarget==n.hasVariableTarget&&(this.hasVariableTarget?this.variableDivertName==n.variableDivertName:this.targetPath===null?q(`this.targetPath`):this.targetPath.Equals(n.targetPath))}toString(){if(this.hasVariableTarget)return`Divert(variable: `+this.variableDivertName+`)`;if(this.targetPath==null)return`Divert(null)`;{let e=new kd,t=this.targetPath.toString();return e.Append(`Divert`),this.isConditional&&e.Append(`?`),this.pushesToStack&&(this.stackPushType==bd.Function?e.Append(` function`):e.Append(` tunnel`)),e.Append(` -> `),e.Append(this.targetPathString),e.Append(` (`),e.Append(t),e.Append(`)`),e.toString()}}},Jd=class extends Od{constructor(){let e=!(arguments.length>0&&arguments[0]!==void 0)||arguments[0];super(),this._pathOnChoice=null,this.hasCondition=!1,this.hasStartContent=!1,this.hasChoiceOnlyContent=!1,this.isInvisibleDefault=!1,this.onceOnly=!0,this.onceOnly=e}get pathOnChoice(){if(this._pathOnChoice!=null&&this._pathOnChoice.isRelative){let e=this.choiceTarget;e&&(this._pathOnChoice=e.path)}return this._pathOnChoice}set pathOnChoice(e){this._pathOnChoice=e}get choiceTarget(){return this._pathOnChoice===null?q(`ChoicePoint._pathOnChoice`):this.ResolvePath(this._pathOnChoice).container}get pathStringOnChoice(){return this.pathOnChoice===null?q(`ChoicePoint.pathOnChoice`):this.CompactPathString(this.pathOnChoice)}set pathStringOnChoice(e){this.pathOnChoice=new vd(e)}get flags(){let e=0;return this.hasCondition&&(e|=1),this.hasStartContent&&(e|=2),this.hasChoiceOnlyContent&&(e|=4),this.isInvisibleDefault&&(e|=8),this.onceOnly&&(e|=16),e}set flags(e){this.hasCondition=(1&e)>0,this.hasStartContent=(2&e)>0,this.hasChoiceOnlyContent=(4&e)>0,this.isInvisibleDefault=(8&e)>0,this.onceOnly=(16&e)>0}toString(){return this.pathOnChoice===null?q(`ChoicePoint.pathOnChoice`):`Choice: -> `+this.pathOnChoice.toString()}},Yd=class extends Od{get containerForCount(){return this.pathForCount===null?null:this.ResolvePath(this.pathForCount).container}get pathStringForCount(){return this.pathForCount===null?null:this.CompactPathString(this.pathForCount)}set pathStringForCount(e){this.pathForCount=e===null?null:new vd(e)}constructor(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;super(),this.pathForCount=null,this.name=e}toString(){return this.name==null?`read_count(`+this.pathStringForCount+`)`:`var(`+this.name+`)`}},Xd=class extends Od{constructor(e,t){super(),this.variableName=e||null,this.isNewDeclaration=!!t,this.isGlobal=!1}toString(){return`VarAssign to `+this.variableName}},Zd=class extends Od{toString(){return`Void`}},Qd=class e extends Od{static CallWithName(t){return new e(t)}static CallExistsWithName(e){return this.GenerateNativeFunctionsIfNecessary(),this._nativeFunctions.get(e)}get name(){return this._name===null?q(`NativeFunctionCall._name`):this._name}set name(t){this._name=t,this._isPrototype||(e._nativeFunctions===null?q(`NativeFunctionCall._nativeFunctions`):this._prototype=e._nativeFunctions.get(this._name)||null)}get numberOfParameters(){return this._prototype?this._prototype.numberOfParameters:this._numberOfParameters}set numberOfParameters(e){this._numberOfParameters=e}Call(e){if(this._prototype)return this._prototype.Call(e);if(this.numberOfParameters!=e.length)throw Error(`Unexpected number of parameters`);let t=!1;for(let n of e){if(n instanceof Zd)throw new Md(`Attempting to perform `+this.name+` on a void value. Did you forget to "return" a value from a function you called here?`);n instanceof Hd&&(t=!0)}if(e.length==2&&t)return this.CallBinaryListOperation(e);let n=this.CoerceValuesToSingleType(e),r=n[0].valueType;return r==G.Int||r==G.Float||r==G.String||r==G.DivertTarget||r==G.List?this.CallType(n):null}CallType(t){let n=Sd(t[0],Fd),r=n.valueType,i=n,a=t.length;if(a==2||a==1){if(this._operationFuncs===null)return q(`NativeFunctionCall._operationFuncs`);let o=this._operationFuncs.get(r);if(!o){let e=G[r];throw new Md(`Cannot perform operation `+this.name+` on `+e)}if(a==2){let e=Sd(t[1],Fd),n=o;if(i.value===null||e.value===null)return q(`NativeFunctionCall.Call BinaryOp values`);let r=n(i.value,e.value);return Fd.Create(r)}{let t=o;if(i.value===null)return q(`NativeFunctionCall.Call UnaryOp value`);let r=t(i.value);return this.name===e.Int?Fd.Create(r,G.Int):this.name===e.Float?Fd.Create(r,G.Float):Fd.Create(r,n.valueType)}}throw Error(`Unexpected number of parameters to NativeFunctionCall: `+t.length)}CallBinaryListOperation(e){if((this.name==`+`||this.name==`-`)&&e[0]instanceof Hd&&e[1]instanceof Ld)return this.CallListIncrementOperation(e);let t=Sd(e[0],Fd),n=Sd(e[1],Fd);if(!(this.name!=`&&`&&this.name!=`||`||t.valueType==G.List&&n.valueType==G.List)){if(this._operationFuncs===null)return q(`NativeFunctionCall._operationFuncs`);let e=this._operationFuncs.get(G.Int);return e===null?q(`NativeFunctionCall.CallBinaryListOperation op`):new Id(function(e){if(typeof e==`boolean`)return e;throw Error(`${e} is not a boolean`)}(e(+!!t.isTruthy,+!!n.isTruthy)))}if(t.valueType==G.List&&n.valueType==G.List)return this.CallType([t,n]);throw new Md(`Can not call use `+this.name+` operation on `+G[t.valueType]+` and `+G[n.valueType])}CallListIncrementOperation(e){let t=Sd(e[0],Hd),n=Sd(e[1],Ld),r=new jd;if(t.value===null)return q(`NativeFunctionCall.CallListIncrementOperation listVal.value`);for(let[e,i]of t.value){let a=Ad.fromSerializedKey(e);if(this._operationFuncs===null)return q(`NativeFunctionCall._operationFuncs`);let o=this._operationFuncs.get(G.Int);if(n.value===null)return q(`NativeFunctionCall.CallListIncrementOperation intVal.value`);let s=o(i,n.value),c=null;if(t.value.origins===null)return q(`NativeFunctionCall.CallListIncrementOperation listVal.value.origins`);for(let e of t.value.origins)if(e.name==a.originName){c=e;break}if(c!=null){let e=c.TryGetItemWithValue(s,Ad.Null);e.exists&&r.Add(e.result,s)}}return new Hd(r)}CoerceValuesToSingleType(e){let t=G.Int,n=null;for(let r of e){let e=Sd(r,Fd);e.valueType>t&&(t=e.valueType),e.valueType==G.List&&(n=K(e,Hd))}let r=[];if(G[t]==G[G.List])for(let t of e){let e=Sd(t,Fd);if(e.valueType==G.List)r.push(e);else{if(e.valueType!=G.Int)throw new Md(`Cannot mix Lists and `+G[e.valueType]+` values in this operation`);{let t=parseInt(e.valueObject);if(n=Sd(n,Hd),n.value===null)return q(`NativeFunctionCall.CoerceValuesToSingleType specialCaseList.value`);let i=n.value.originOfMaxItem;if(i===null)return q(`NativeFunctionCall.CoerceValuesToSingleType list`);let a=i.TryGetItemWithValue(t,Ad.Null);if(!a.exists)throw new Md(`Could not find List item with the value `+t+` in `+i.name);{let e=new Hd(a.result,t);r.push(e)}}}}else for(let n of e){let e=Sd(n,Fd).Cast(t);r.push(e)}return r}constructor(){if(super(),this._name=null,this._numberOfParameters=0,this._prototype=null,this._isPrototype=!1,this._operationFuncs=null,arguments.length===0)e.GenerateNativeFunctionsIfNecessary();else if(arguments.length===1){let t=arguments[0];e.GenerateNativeFunctionsIfNecessary(),this.name=t}else if(arguments.length===2){let e=arguments[0],t=arguments[1];this._isPrototype=!0,this.name=e,this.numberOfParameters=t}}static Identity(e){return e}static GenerateNativeFunctionsIfNecessary(){this._nativeFunctions??(this._nativeFunctions=new Map,this.AddIntBinaryOp(this.Add,((e,t)=>e+t)),this.AddIntBinaryOp(this.Subtract,((e,t)=>e-t)),this.AddIntBinaryOp(this.Multiply,((e,t)=>e*t)),this.AddIntBinaryOp(this.Divide,((e,t)=>Math.floor(e/t))),this.AddIntBinaryOp(this.Mod,((e,t)=>e%t)),this.AddIntUnaryOp(this.Negate,(e=>-e)),this.AddIntBinaryOp(this.Equal,((e,t)=>e==t)),this.AddIntBinaryOp(this.Greater,((e,t)=>e>t)),this.AddIntBinaryOp(this.Less,((e,t)=>e<t)),this.AddIntBinaryOp(this.GreaterThanOrEquals,((e,t)=>e>=t)),this.AddIntBinaryOp(this.LessThanOrEquals,((e,t)=>e<=t)),this.AddIntBinaryOp(this.NotEquals,((e,t)=>e!=t)),this.AddIntUnaryOp(this.Not,(e=>e==0)),this.AddIntBinaryOp(this.And,((e,t)=>e!=0&&t!=0)),this.AddIntBinaryOp(this.Or,((e,t)=>e!=0||t!=0)),this.AddIntBinaryOp(this.Max,((e,t)=>Math.max(e,t))),this.AddIntBinaryOp(this.Min,((e,t)=>Math.min(e,t))),this.AddIntBinaryOp(this.Pow,((e,t)=>e**+t)),this.AddIntUnaryOp(this.Floor,e.Identity),this.AddIntUnaryOp(this.Ceiling,e.Identity),this.AddIntUnaryOp(this.Int,e.Identity),this.AddIntUnaryOp(this.Float,(e=>e)),this.AddFloatBinaryOp(this.Add,((e,t)=>e+t)),this.AddFloatBinaryOp(this.Subtract,((e,t)=>e-t)),this.AddFloatBinaryOp(this.Multiply,((e,t)=>e*t)),this.AddFloatBinaryOp(this.Divide,((e,t)=>e/t)),this.AddFloatBinaryOp(this.Mod,((e,t)=>e%t)),this.AddFloatUnaryOp(this.Negate,(e=>-e)),this.AddFloatBinaryOp(this.Equal,((e,t)=>e==t)),this.AddFloatBinaryOp(this.Greater,((e,t)=>e>t)),this.AddFloatBinaryOp(this.Less,((e,t)=>e<t)),this.AddFloatBinaryOp(this.GreaterThanOrEquals,((e,t)=>e>=t)),this.AddFloatBinaryOp(this.LessThanOrEquals,((e,t)=>e<=t)),this.AddFloatBinaryOp(this.NotEquals,((e,t)=>e!=t)),this.AddFloatUnaryOp(this.Not,(e=>e==0)),this.AddFloatBinaryOp(this.And,((e,t)=>e!=0&&t!=0)),this.AddFloatBinaryOp(this.Or,((e,t)=>e!=0||t!=0)),this.AddFloatBinaryOp(this.Max,((e,t)=>Math.max(e,t))),this.AddFloatBinaryOp(this.Min,((e,t)=>Math.min(e,t))),this.AddFloatBinaryOp(this.Pow,((e,t)=>e**+t)),this.AddFloatUnaryOp(this.Floor,(e=>Math.floor(e))),this.AddFloatUnaryOp(this.Ceiling,(e=>Math.ceil(e))),this.AddFloatUnaryOp(this.Int,(e=>Math.floor(e))),this.AddFloatUnaryOp(this.Float,e.Identity),this.AddStringBinaryOp(this.Add,((e,t)=>e+t)),this.AddStringBinaryOp(this.Equal,((e,t)=>e===t)),this.AddStringBinaryOp(this.NotEquals,((e,t)=>e!==t)),this.AddStringBinaryOp(this.Has,((e,t)=>e.includes(t))),this.AddStringBinaryOp(this.Hasnt,((e,t)=>!e.includes(t))),this.AddListBinaryOp(this.Add,((e,t)=>e.Union(t))),this.AddListBinaryOp(this.Subtract,((e,t)=>e.Without(t))),this.AddListBinaryOp(this.Has,((e,t)=>e.Contains(t))),this.AddListBinaryOp(this.Hasnt,((e,t)=>!e.Contains(t))),this.AddListBinaryOp(this.Intersect,((e,t)=>e.Intersect(t))),this.AddListBinaryOp(this.Equal,((e,t)=>e.Equals(t))),this.AddListBinaryOp(this.Greater,((e,t)=>e.GreaterThan(t))),this.AddListBinaryOp(this.Less,((e,t)=>e.LessThan(t))),this.AddListBinaryOp(this.GreaterThanOrEquals,((e,t)=>e.GreaterThanOrEquals(t))),this.AddListBinaryOp(this.LessThanOrEquals,((e,t)=>e.LessThanOrEquals(t))),this.AddListBinaryOp(this.NotEquals,((e,t)=>!e.Equals(t))),this.AddListBinaryOp(this.And,((e,t)=>e.Count>0&&t.Count>0)),this.AddListBinaryOp(this.Or,((e,t)=>e.Count>0||t.Count>0)),this.AddListUnaryOp(this.Not,(e=>+(e.Count==0))),this.AddListUnaryOp(this.Invert,(e=>e.inverse)),this.AddListUnaryOp(this.All,(e=>e.all)),this.AddListUnaryOp(this.ListMin,(e=>e.MinAsList())),this.AddListUnaryOp(this.ListMax,(e=>e.MaxAsList())),this.AddListUnaryOp(this.Count,(e=>e.Count)),this.AddListUnaryOp(this.ValueOfList,(e=>e.maxItem.Value)),this.AddOpToNativeFunc(this.Equal,2,G.DivertTarget,(e,t)=>e.Equals(t)),this.AddOpToNativeFunc(this.NotEquals,2,G.DivertTarget,(e,t)=>!e.Equals(t)))}AddOpFuncForType(e,t){this._operationFuncs??=new Map,this._operationFuncs.set(e,t)}static AddOpToNativeFunc(t,n,r,i){if(this._nativeFunctions===null)return q(`NativeFunctionCall._nativeFunctions`);let a=this._nativeFunctions.get(t);a||(a=new e(t,n),this._nativeFunctions.set(t,a)),a.AddOpFuncForType(r,i)}static AddIntBinaryOp(e,t){this.AddOpToNativeFunc(e,2,G.Int,t)}static AddIntUnaryOp(e,t){this.AddOpToNativeFunc(e,1,G.Int,t)}static AddFloatBinaryOp(e,t){this.AddOpToNativeFunc(e,2,G.Float,t)}static AddFloatUnaryOp(e,t){this.AddOpToNativeFunc(e,1,G.Float,t)}static AddStringBinaryOp(e,t){this.AddOpToNativeFunc(e,2,G.String,t)}static AddListBinaryOp(e,t){this.AddOpToNativeFunc(e,2,G.List,t)}static AddListUnaryOp(e,t){this.AddOpToNativeFunc(e,1,G.List,t)}toString(){return`Native "`+this.name+`"`}};Qd.Add=`+`,Qd.Subtract=`-`,Qd.Divide=`/`,Qd.Multiply=`*`,Qd.Mod=`%`,Qd.Negate=`_`,Qd.Equal=`==`,Qd.Greater=`>`,Qd.Less=`<`,Qd.GreaterThanOrEquals=`>=`,Qd.LessThanOrEquals=`<=`,Qd.NotEquals=`!=`,Qd.Not=`!`,Qd.And=`&&`,Qd.Or=`||`,Qd.Min=`MIN`,Qd.Max=`MAX`,Qd.Pow=`POW`,Qd.Floor=`FLOOR`,Qd.Ceiling=`CEILING`,Qd.Int=`INT`,Qd.Float=`FLOAT`,Qd.Has=`?`,Qd.Hasnt=`!?`,Qd.Intersect=`^`,Qd.ListMin=`LIST_MIN`,Qd.ListMax=`LIST_MAX`,Qd.All=`LIST_ALL`,Qd.Count=`LIST_COUNT`,Qd.ValueOfList=`LIST_VALUE`,Qd.Invert=`LIST_INVERT`,Qd._nativeFunctions=null;var $d=class extends Od{constructor(e){super(),this.text=e.toString()||``}toString(){return`# `+this.text}},ef=class e extends Od{constructor(){super(...arguments),this.text=``,this.index=0,this.threadAtGeneration=null,this.sourcePath=``,this.targetPath=null,this.isInvisibleDefault=!1,this.tags=null,this.originalThreadIndex=0}get pathStringOnChoice(){return this.targetPath===null?q(`Choice.targetPath`):this.targetPath.toString()}set pathStringOnChoice(e){this.targetPath=new vd(e)}Clone(){let t=new e;return t.text=this.text,t.sourcePath=this.sourcePath,t.index=this.index,t.targetPath=this.targetPath,t.originalThreadIndex=this.originalThreadIndex,t.isInvisibleDefault=this.isInvisibleDefault,this.threadAtGeneration!==null&&(t.threadAtGeneration=this.threadAtGeneration.Copy()),t}},tf=class{constructor(e,t){this._name=e||``,this._items=null,this._itemNameToValues=t||new Map}get name(){return this._name}get items(){if(this._items==null){this._items=new Map;for(let[e,t]of this._itemNameToValues){let n=new Ad(this.name,e);this._items.set(n.serialized(),t)}}return this._items}ValueForItem(e){if(!e.itemName)return 0;let t=this._itemNameToValues.get(e.itemName);return t===void 0?0:t}ContainsItem(e){return!!e.itemName&&e.originName==this.name&&this._itemNameToValues.has(e.itemName)}ContainsItemWithName(e){return this._itemNameToValues.has(e)}TryGetItemWithValue(e,t){for(let[t,n]of this._itemNameToValues)if(n==e)return{result:new Ad(this.name,t),exists:!0};return{result:Ad.Null,exists:!1}}TryGetValueForItem(e,t){if(!e.itemName)return{result:0,exists:!1};let n=this._itemNameToValues.get(e.itemName);return n?{result:n,exists:!0}:{result:0,exists:!1}}},nf=class{constructor(e){this._lists=new Map,this._allUnambiguousListValueCache=new Map;for(let t of e){this._lists.set(t.name,t);for(let[e,n]of t.items){let t=Ad.fromSerializedKey(e),r=new Hd(t,n);if(!t.itemName)throw Error(`item.itemName is null or undefined.`);this._allUnambiguousListValueCache.set(t.itemName,r),this._allUnambiguousListValueCache.set(t.fullName,r)}}}get lists(){let e=[];for(let[,t]of this._lists)e.push(t);return e}TryListGetDefinition(e,t){if(e===null)return{result:t,exists:!1};let n=this._lists.get(e);return n?{result:n,exists:!0}:{result:t,exists:!1}}FindSingleItemListWithName(e){if(e===null)return q(`name`);let t=this._allUnambiguousListValueCache.get(e);return t===void 0?null:t}},rf=class e{static JArrayToRuntimeObjList(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=e.length;t&&n--;let r=[];for(let t=0;t<n;t++){let n=e[t],i=this.JTokenToRuntimeObject(n);if(i===null)return q(`runtimeObj`);r.push(i)}return r}static WriteDictionaryRuntimeObjs(e,t){e.WriteObjectStart();for(let[n,r]of t)e.WritePropertyStart(n),this.WriteRuntimeObject(e,r),e.WritePropertyEnd();e.WriteObjectEnd()}static WriteListRuntimeObjs(e,t){e.WriteArrayStart();for(let n of t)this.WriteRuntimeObject(e,n);e.WriteArrayEnd()}static WriteIntDictionary(e,t){e.WriteObjectStart();for(let[n,r]of t)e.WriteIntProperty(n,r);e.WriteObjectEnd()}static WriteRuntimeObject(t,n){let r=K(n,Wd);if(r)return void this.WriteRuntimeContainer(t,r);let i=K(n,qd);if(i){let e,n=`->`;i.isExternal?n=`x()`:i.pushesToStack&&(i.stackPushType==bd.Function?n=`f()`:i.stackPushType==bd.Tunnel&&(n=`->t->`)),e=i.hasVariableTarget?i.variableDivertName:i.targetPathString,t.WriteObjectStart(),t.WriteProperty(n,e),i.hasVariableTarget&&t.WriteProperty(`var`,!0),i.isConditional&&t.WriteProperty(`c`,!0),i.externalArgs>0&&t.WriteIntProperty(`exArgs`,i.externalArgs),t.WriteObjectEnd();return}let a=K(n,Jd);if(a)return t.WriteObjectStart(),t.WriteProperty(`*`,a.pathStringOnChoice),t.WriteIntProperty(`flg`,a.flags),void t.WriteObjectEnd();let o=K(n,Id);if(o)return void t.WriteBool(o.value);let s=K(n,Ld);if(s)return void t.WriteInt(s.value);let c=K(n,Rd);if(c)return void t.WriteFloat(c.value);let l=K(n,zd);if(l)return void(l.isNewline?t.Write(`
`,!1):(t.WriteStringStart(),t.WriteStringInner(`^`),t.WriteStringInner(l.value),t.WriteStringEnd()));let u=K(n,Hd);if(u)return void this.WriteInkList(t,u);let d=K(n,Bd);if(d)return t.WriteObjectStart(),d.value===null?q(`divTargetVal.value`):(t.WriteProperty(`^->`,d.value.componentsString),void t.WriteObjectEnd());let f=K(n,Vd);if(f)return t.WriteObjectStart(),t.WriteProperty(`^var`,f.value),t.WriteIntProperty(`ci`,f.contextIndex),void t.WriteObjectEnd();if(K(n,Gd))return void t.Write(`<>`);let p=K(n,J);if(p)return void t.Write(e._controlCommandNames[p.commandType]);let m=K(n,Qd);if(m){let e=m.name;e==`^`&&(e=`L^`),t.Write(e);return}let h=K(n,Yd);if(h){t.WriteObjectStart();let e=h.pathStringForCount;e==null?t.WriteProperty(`VAR?`,h.name):t.WriteProperty(`CNT?`,e),t.WriteObjectEnd();return}let g=K(n,Xd);if(g){t.WriteObjectStart();let e=g.isGlobal?`VAR=`:`temp=`;t.WriteProperty(e,g.variableName),g.isNewDeclaration||t.WriteProperty(`re`,!0),t.WriteObjectEnd();return}if(K(n,Zd))return void t.Write(`void`);let _=K(n,$d);if(_)return t.WriteObjectStart(),t.WriteProperty(`#`,_.text),void t.WriteObjectEnd();let v=K(n,ef);if(!v)throw Error(`Failed to convert runtime object to Json token: `+n);this.WriteChoice(t,v)}static JObjectToDictionaryRuntimeObjs(e){let t=new Map;for(let n in e)if(e.hasOwnProperty(n)){let r=this.JTokenToRuntimeObject(e[n]);if(r===null)return q(`inkObject`);t.set(n,r)}return t}static JObjectToIntDictionary(e){let t=new Map;for(let n in e)e.hasOwnProperty(n)&&t.set(n,parseInt(e[n]));return t}static JTokenToRuntimeObject(t){if(typeof t==`number`&&!isNaN(t)||typeof t==`boolean`)return Fd.Create(t);if(typeof t==`string`){let n=t.toString(),r=/^([0-9]+.[0-9]+f)$/.exec(n);if(r)return new Rd(parseFloat(r[0]));let i=n[0];if(i==`^`)return new zd(n.substring(1));if(i==`
`&&n.length==1)return new zd(`
`);if(n==`<>`)return new Gd;for(let t=0;t<e._controlCommandNames.length;++t)if(n==e._controlCommandNames[t])return new J(t);if(n==`L^`&&(n=`^`),Qd.CallExistsWithName(n))return Qd.CallWithName(n);if(n==`->->`)return J.PopTunnel();if(n==`~ret`)return J.PopFunction();if(n==`void`)return new Zd}if(typeof t==`object`&&!Array.isArray(t)){let e,n=t;if(n[`^->`])return e=n[`^->`],new Bd(new vd(e.toString()));if(n[`^var`]){e=n[`^var`];let t=new Vd(e.toString());return`ci`in n&&(e=n.ci,t.contextIndex=parseInt(e)),t}let r=!1,i=!1,a=bd.Function,o=!1;if((e=n[`->`])?r=!0:(e=n[`f()`])?(r=!0,i=!0,a=bd.Function):(e=n[`->t->`])?(r=!0,i=!0,a=bd.Tunnel):(e=n[`x()`])&&(r=!0,o=!0,i=!1,a=bd.Function),r){let t=new qd;t.pushesToStack=i,t.stackPushType=a,t.isExternal=o;let r=e.toString();return(e=n.var)?t.variableDivertName=r:t.targetPathString=r,t.isConditional=!!n.c,o&&(e=n.exArgs)&&(t.externalArgs=parseInt(e)),t}if(e=n[`*`]){let t=new Jd;return t.pathStringOnChoice=e.toString(),(e=n.flg)&&(t.flags=parseInt(e)),t}if(e=n[`VAR?`])return new Yd(e.toString());if(e=n[`CNT?`]){let t=new Yd;return t.pathStringForCount=e.toString(),t}let s=!1,c=!1;if((e=n[`VAR=`])?(s=!0,c=!0):(e=n[`temp=`])&&(s=!0,c=!1),s){let t=new Xd(e.toString(),!n.re);return t.isGlobal=c,t}if(n[`#`]!==void 0)return e=n[`#`],new $d(e.toString());if(e=n.list){let t=e,r=new jd;if(e=n.origins){let t=e;r.SetInitialOriginNames(t)}for(let e in t)if(t.hasOwnProperty(e)){let n=t[e],i=new Ad(e),a=parseInt(n);r.Add(i,a)}return new Hd(r)}if(n.originalChoicePath!=null)return this.JObjectToChoice(n)}if(Array.isArray(t))return this.JArrayToContainer(t);if(t==null)return null;throw Error(`Failed to convert token to runtime object: `+this.toJson(t,[`parent`]))}static toJson(e,t,n){return JSON.stringify(e,((e,n)=>t?.some((t=>t===e))?void 0:n),n)}static WriteRuntimeContainer(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];if(e.WriteArrayStart(),t===null)return q(`container`);for(let n of t.content)this.WriteRuntimeObject(e,n);let r=t.namedOnlyContent,i=t.countFlags,a=t.name!=null&&!n,o=r!=null||i>0||a;if(o&&e.WriteObjectStart(),r!=null)for(let[t,n]of r){let r=t,i=K(n,Wd);e.WritePropertyStart(r),this.WriteRuntimeContainer(e,i,!0),e.WritePropertyEnd()}i>0&&e.WriteIntProperty(`#f`,i),a&&e.WriteProperty(`#n`,t.name),o?e.WriteObjectEnd():e.WriteNull(),e.WriteArrayEnd()}static JArrayToContainer(e){let t=new Wd;t.content=this.JArrayToRuntimeObjList(e,!0);let n=e[e.length-1];if(n!=null){let e=new Map;for(let r in n)if(r==`#f`)t.countFlags=parseInt(n[r]);else if(r==`#n`)t.name=n[r].toString();else{let t=this.JTokenToRuntimeObject(n[r]),i=K(t,Wd);i&&(i.name=r),e.set(r,t)}t.namedOnlyContent=e}return t}static JObjectToChoice(e){let t=new ef;return t.text=e.text.toString(),t.index=parseInt(e.index),t.sourcePath=e.originalChoicePath.toString(),t.originalThreadIndex=parseInt(e.originalThreadIndex),t.pathStringOnChoice=e.targetPath.toString(),t.tags=this.JArrayToTags(e),t.isInvisibleDefault=!!e.isInvisibleDefault,t}static JArrayToTags(e){return e.tags?e.tags:null}static WriteChoice(e,t){e.WriteObjectStart(),e.WriteProperty(`text`,t.text),e.WriteIntProperty(`index`,t.index),e.WriteProperty(`originalChoicePath`,t.sourcePath),e.WriteIntProperty(`originalThreadIndex`,t.originalThreadIndex),e.WriteProperty(`targetPath`,t.pathStringOnChoice),e.WriteProperty(`isInvisibleDefault`,t.isInvisibleDefault),this.WriteChoiceTags(e,t),e.WriteObjectEnd()}static WriteChoiceTags(e,t){if(t.tags&&t.tags.length>0){e.WritePropertyStart(`tags`),e.WriteArrayStart();for(let n of t.tags)e.Write(n);e.WriteArrayEnd(),e.WritePropertyEnd()}}static WriteInkList(e,t){let n=t.value;if(n===null)return q(`rawList`);e.WriteObjectStart(),e.WritePropertyStart(`list`),e.WriteObjectStart();for(let[t,r]of n){let n=Ad.fromSerializedKey(t),i=r;if(n.itemName===null)return q(`item.itemName`);e.WritePropertyNameStart(),e.WritePropertyNameInner(n.originName?n.originName:`?`),e.WritePropertyNameInner(`.`),e.WritePropertyNameInner(n.itemName),e.WritePropertyNameEnd(),e.Write(i),e.WritePropertyEnd()}if(e.WriteObjectEnd(),e.WritePropertyEnd(),n.Count==0&&n.originNames!=null&&n.originNames.length>0){e.WritePropertyStart(`origins`),e.WriteArrayStart();for(let t of n.originNames)e.Write(t);e.WriteArrayEnd(),e.WritePropertyEnd()}e.WriteObjectEnd()}static ListDefinitionsToJToken(e){let t={};for(let n of e.lists){let e={};for(let[t,r]of n.items){let n=Ad.fromSerializedKey(t);if(n.itemName===null)return q(`item.itemName`);e[n.itemName]=r}t[n.name]=e}return t}static JTokenToListDefinitions(e){let t=e,n=[];for(let e in t)if(t.hasOwnProperty(e)){let r=e.toString(),i=t[e],a=new Map;for(let n in i)if(t.hasOwnProperty(e)){let e=i[n];a.set(n,parseInt(e))}let o=new tf(r,a);n.push(o)}return new nf(n)}};rf._controlCommandNames=(()=>{let e=[];e[J.CommandType.EvalStart]=`ev`,e[J.CommandType.EvalOutput]=`out`,e[J.CommandType.EvalEnd]=`/ev`,e[J.CommandType.Duplicate]=`du`,e[J.CommandType.PopEvaluatedValue]=`pop`,e[J.CommandType.PopFunction]=`~ret`,e[J.CommandType.PopTunnel]=`->->`,e[J.CommandType.BeginString]=`str`,e[J.CommandType.EndString]=`/str`,e[J.CommandType.NoOp]=`nop`,e[J.CommandType.ChoiceCount]=`choiceCnt`,e[J.CommandType.Turns]=`turn`,e[J.CommandType.TurnsSince]=`turns`,e[J.CommandType.ReadCount]=`readc`,e[J.CommandType.Random]=`rnd`,e[J.CommandType.SeedRandom]=`srnd`,e[J.CommandType.VisitIndex]=`visit`,e[J.CommandType.SequenceShuffleIndex]=`seq`,e[J.CommandType.StartThread]=`thread`,e[J.CommandType.Done]=`done`,e[J.CommandType.End]=`end`,e[J.CommandType.ListFromInt]=`listInt`,e[J.CommandType.ListRange]=`range`,e[J.CommandType.ListRandom]=`lrnd`,e[J.CommandType.BeginTag]=`#`,e[J.CommandType.EndTag]=`/#`;for(let t=0;t<J.CommandType.TOTAL_VALUES;++t)if(e[t]==null)throw Error(`Control command not accounted for in serialisation`);return e})();var af=class e{get elements(){return this.callStack}get depth(){return this.elements.length}get currentElement(){let e=this._threads[this._threads.length-1].callstack;return e[e.length-1]}get currentElementIndex(){return this.callStack.length-1}get currentThread(){return this._threads[this._threads.length-1]}set currentThread(e){yd.Assert(this._threads.length==1,`Shouldn't be directly setting the current thread when we have a stack of them`),this._threads.length=0,this._threads.push(e)}get canPop(){return this.callStack.length>1}constructor(){if(this._threadCounter=0,this._startOfRoot=Kd.Null,arguments[0]instanceof pf){let e=arguments[0];this._startOfRoot=Kd.StartOf(e.rootContentContainer),this.Reset()}else{let e=arguments[0];this._threads=[];for(let t of e._threads)this._threads.push(t.Copy());this._threadCounter=e._threadCounter,this._startOfRoot=e._startOfRoot.copy()}}Reset(){this._threads=[],this._threads.push(new e.Thread),this._threads[0].callstack.push(new e.Element(bd.Tunnel,this._startOfRoot))}SetJsonToken(t,n){this._threads.length=0;let r=t.threads;for(let t of r){let r=t,i=new e.Thread(r,n);this._threads.push(i)}this._threadCounter=parseInt(t.threadCounter),this._startOfRoot=Kd.StartOf(n.rootContentContainer)}WriteJson(e){e.WriteObject((e=>{e.WritePropertyStart(`threads`),e.WriteArrayStart();for(let t of this._threads)t.WriteJson(e);e.WriteArrayEnd(),e.WritePropertyEnd(),e.WritePropertyStart(`threadCounter`),e.WriteInt(this._threadCounter),e.WritePropertyEnd()}))}PushThread(){let e=this.currentThread.Copy();this._threadCounter++,e.threadIndex=this._threadCounter,this._threads.push(e)}ForkThread(){let e=this.currentThread.Copy();return this._threadCounter++,e.threadIndex=this._threadCounter,e}PopThread(){if(!this.canPopThread)throw Error(`Can't pop thread`);this._threads.splice(this._threads.indexOf(this.currentThread),1)}get canPopThread(){return this._threads.length>1&&!this.elementIsEvaluateFromGame}get elementIsEvaluateFromGame(){return this.currentElement.type==bd.FunctionEvaluationFromGame}Push(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,i=new e.Element(t,this.currentElement.currentPointer,!1);i.evaluationStackHeightWhenPushed=n,i.functionStartInOutputStream=r,this.callStack.push(i)}CanPop(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;return!!this.canPop&&(e==null||this.currentElement.type==e)}Pop(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;if(!this.CanPop(e))throw Error(`Mismatched push/pop in Callstack`);this.callStack.pop()}GetTemporaryVariableWithName(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1;t==-1&&(t=this.currentElementIndex+1);let n=Nd(this.callStack[t-1].temporaryVariables,e,null);return n.exists?n.result:null}SetTemporaryVariable(e,t,n){let r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:-1;r==-1&&(r=this.currentElementIndex+1);let i=this.callStack[r-1];if(!n&&!i.temporaryVariables.get(e))throw Error(`Could not find temporary variable to set: `+e);let a=Nd(i.temporaryVariables,e,null);a.exists&&Hd.RetainListOriginsForAssignment(a.result,t),i.temporaryVariables.set(e,t)}ContextForVariableNamed(e){return this.currentElement.temporaryVariables.get(e)?this.currentElementIndex+1:0}ThreadWithIndex(e){let t=this._threads.filter((t=>{if(t.threadIndex==e)return t}));return t.length>0?t[0]:null}get callStack(){return this.currentThread.callstack}get callStackTrace(){let e=new kd;for(let t=0;t<this._threads.length;t++){let n=this._threads[t],r=t==this._threads.length-1;e.AppendFormat(`=== THREAD {0}/{1} {2}===
`,t+1,this._threads.length,r?`(current) `:``);for(let t=0;t<n.callstack.length;t++){n.callstack[t].type==bd.Function?e.Append(`  [FUNCTION] `):e.Append(`  [TUNNEL] `);let r=n.callstack[t].currentPointer;if(!r.isNull){if(e.Append(`<SOMEWHERE IN `),r.container===null)return q(`pointer.container`);e.Append(r.container.path.toString()),e.AppendLine(`>`)}}}return e.toString()}};(function(e){class t{constructor(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];this.evaluationStackHeightWhenPushed=0,this.functionStartInOutputStream=0,this.currentPointer=t.copy(),this.inExpressionEvaluation=n,this.temporaryVariables=new Map,this.type=e}Copy(){let e=new t(this.type,this.currentPointer,this.inExpressionEvaluation);return e.temporaryVariables=new Map(this.temporaryVariables),e.evaluationStackHeightWhenPushed=this.evaluationStackHeightWhenPushed,e.functionStartInOutputStream=this.functionStartInOutputStream,e}}e.Element=t;class n{constructor(){if(this.threadIndex=0,this.previousPointer=Kd.Null,this.callstack=[],arguments[0]&&arguments[1]){let e=arguments[0],n=arguments[1];this.threadIndex=parseInt(e.threadIndex);let r=e.callstack;for(let e of r){let r,i=e,a=parseInt(i.type),o=Kd.Null,s=i.cPath;if(s!==void 0){r=s.toString();let e=n.ContentAtPath(new vd(r));if(o.container=e.container,o.index=parseInt(i.idx),e.obj==null)throw Error(`When loading state, internal story location couldn't be found: `+r+`. Has the story changed since this save data was created?`);e.approximate&&(o.container===null?n.Warning(`When loading state, exact internal story location couldn't be found: '`+r+`' and it may not be recoverable. Has the story changed since this save data was created?`):n.Warning(`When loading state, exact internal story location couldn't be found: '`+r+`', so it was approximated to '`+o.container.path.toString()+`' to recover. Has the story changed since this save data was created?`))}let c=!!i.exp,l=new t(a,o,c),u=i.temp;u===void 0?l.temporaryVariables.clear():l.temporaryVariables=rf.JObjectToDictionaryRuntimeObjs(u),this.callstack.push(l)}let i=e.previousContentObject;if(i!==void 0){let e=new vd(i.toString());this.previousPointer=n.PointerAtPath(e)}}}Copy(){let e=new n;e.threadIndex=this.threadIndex;for(let t of this.callstack)e.callstack.push(t.Copy());return e.previousPointer=this.previousPointer.copy(),e}WriteJson(e){e.WriteObjectStart(),e.WritePropertyStart(`callstack`),e.WriteArrayStart();for(let t of this.callstack){if(e.WriteObjectStart(),!t.currentPointer.isNull){if(t.currentPointer.container===null)return q(`el.currentPointer.container`);e.WriteProperty(`cPath`,t.currentPointer.container.path.componentsString),e.WriteIntProperty(`idx`,t.currentPointer.index)}e.WriteProperty(`exp`,t.inExpressionEvaluation),e.WriteIntProperty(`type`,t.type),t.temporaryVariables.size>0&&(e.WritePropertyStart(`temp`),rf.WriteDictionaryRuntimeObjs(e,t.temporaryVariables),e.WritePropertyEnd()),e.WriteObjectEnd()}if(e.WriteArrayEnd(),e.WritePropertyEnd(),e.WriteIntProperty(`threadIndex`,this.threadIndex),!this.previousPointer.isNull){let t=this.previousPointer.Resolve();if(t===null)return q(`this.previousPointer.Resolve()`);e.WriteProperty(`previousContentObject`,t.path.toString())}e.WriteObjectEnd()}}e.Thread=n})(af||={});var of=class e extends class{}{variableChangedEvent(e,t){for(let n of this.variableChangedEventCallbacks)n(e,t)}StartVariableObservation(){this._batchObservingVariableChanges=!0,this._changedVariablesForBatchObs=new Set}CompleteVariableObservation(){this._batchObservingVariableChanges=!1;let e=new Map;if(this._changedVariablesForBatchObs!=null)for(let e of this._changedVariablesForBatchObs){let t=this._globalVariables.get(e);this.variableChangedEvent(e,t)}if(this.patch!=null)for(let t of this.patch.changedVariables){let n=this.patch.TryGetGlobal(t,null);n.exists&&e.set(t,n)}return this._changedVariablesForBatchObs=null,e}NotifyObservers(e){for(let[t,n]of e)this.variableChangedEvent(t,n)}get callStack(){return this._callStack}set callStack(e){this._callStack=e}$(e,t){if(t===void 0){let t=null;return this.patch!==null&&(t=this.patch.TryGetGlobal(e,null),t.exists)?t.result.valueObject:(t=this._globalVariables.get(e),t===void 0&&(t=this._defaultGlobalVariables.get(e)),t===void 0?null:t.valueObject)}{if(this._defaultGlobalVariables.get(e)===void 0)throw new Md(`Cannot assign to a variable (`+e+`) that hasn't been declared in the story`);let n=Fd.Create(t);if(n==null)throw Error(t==null?`Cannot pass null to VariableState`:`Invalid value passed to VariableState: `+t.toString());this.SetGlobal(e,n)}}constructor(e,t){super(),this.variableChangedEventCallbacks=[],this.patch=null,this._defaultGlobalVariables=new Map,this._changedVariablesForBatchObs=new Set,this._batchObservingVariableChanges=!1,this._globalVariables=new Map,this._callStack=e,this._listDefsOrigin=t;try{return new Proxy(this,{get:(e,t)=>t in e?e[t]:e.$(t),set:(e,t,n)=>(t in e?e[t]=n:e.$(t,n),!0),ownKeys:e=>[...new Set([...e._defaultGlobalVariables.keys(),...e._globalVariables.keys()])],getOwnPropertyDescriptor:(e,t)=>({enumerable:!0,configurable:!0,value:e.$(t)})})}catch{}}ApplyPatch(){if(this.patch===null)return q(`this.patch`);for(let[e,t]of this.patch.globals)this._globalVariables.set(e,t);if(this._changedVariablesForBatchObs!==null)for(let e of this.patch.changedVariables)this._changedVariablesForBatchObs.add(e);this.patch=null}SetJsonToken(e){this._globalVariables.clear();for(let[t,n]of this._defaultGlobalVariables){let r=e[t];if(r!==void 0){let e=rf.JTokenToRuntimeObject(r);if(e===null)return q(`tokenInkObject`);this._globalVariables.set(t,e)}else this._globalVariables.set(t,n)}}WriteJson(t){t.WriteObjectStart();for(let[n,r]of this._globalVariables){let i=n,a=r;if(e.dontSaveDefaultValues&&this._defaultGlobalVariables.has(i)){let e=this._defaultGlobalVariables.get(i);if(this.RuntimeObjectsEqual(a,e))continue}t.WritePropertyStart(i),rf.WriteRuntimeObject(t,a),t.WritePropertyEnd()}t.WriteObjectEnd()}RuntimeObjectsEqual(e,t){if(e===null)return q(`obj1`);if(t===null)return q(`obj2`);if(e.constructor!==t.constructor)return!1;let n=K(e,Id);if(n!==null)return n.value===Sd(t,Id).value;let r=K(e,Ld);if(r!==null)return r.value===Sd(t,Ld).value;let i=K(e,Rd);if(i!==null)return i.value===Sd(t,Rd).value;let a=K(e,Fd),o=K(t,Fd);if(a!==null&&o!==null)return Td(a.valueObject)&&Td(o.valueObject)?a.valueObject.Equals(o.valueObject):a.valueObject===o.valueObject;throw Error(`FastRoughDefinitelyEquals: Unsupported runtime object type: `+e.constructor.name)}GetVariableWithName(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1,n=this.GetRawVariableWithName(e,t),r=K(n,Vd);return r!==null&&(n=this.ValueAtVariablePointer(r)),n}TryGetDefaultVariableValue(e){let t=Nd(this._defaultGlobalVariables,e,null);return t.exists?t.result:null}GlobalVariableExistsWithName(e){return this._globalVariables.has(e)||this._defaultGlobalVariables!==null&&this._defaultGlobalVariables.has(e)}GetRawVariableWithName(e,t){let n=null;if(t==0||t==-1){let t=null;if(this.patch!==null&&(t=this.patch.TryGetGlobal(e,null),t.exists)||(t=Nd(this._globalVariables,e,null),t.exists)||this._defaultGlobalVariables!==null&&(t=Nd(this._defaultGlobalVariables,e,null),t.exists))return t.result;if(this._listDefsOrigin===null)return q(`VariablesState._listDefsOrigin`);let n=this._listDefsOrigin.FindSingleItemListWithName(e);if(n)return n}return n=this._callStack.GetTemporaryVariableWithName(e,t),n}ValueAtVariablePointer(e){return this.GetVariableWithName(e.variableName,e.contextIndex)}Assign(e,t){let n=e.variableName;if(n===null)return q(`name`);let r=-1,i=!1;if(i=e.isNewDeclaration?e.isGlobal:this.GlobalVariableExistsWithName(n),e.isNewDeclaration){let e=K(t,Vd);e!==null&&(t=this.ResolveVariablePointer(e))}else{let e=null;do e=K(this.GetRawVariableWithName(n,r),Vd),e!=null&&(n=e.variableName,r=e.contextIndex,i=r==0);while(e!=null)}i?this.SetGlobal(n,t):this._callStack.SetTemporaryVariable(n,t,e.isNewDeclaration,r)}SnapshotDefaultGlobals(){this._defaultGlobalVariables=new Map(this._globalVariables)}RetainListOriginsForAssignment(e,t){let n=Sd(e,Hd),r=Sd(t,Hd);n.value&&r.value&&r.value.Count==0&&r.value.SetInitialOriginNames(n.value.originNames)}SetGlobal(e,t){let n=null;if(this.patch===null&&(n=Nd(this._globalVariables,e,null)),this.patch!==null&&(n=this.patch.TryGetGlobal(e,null),n.exists||(n=Nd(this._globalVariables,e,null))),Hd.RetainListOriginsForAssignment(n.result,t),e===null)return q(`variableName`);if(this.patch===null?this._globalVariables.set(e,t):this.patch.SetGlobal(e,t),this.variableChangedEvent!==null&&n!==null&&t!==n.result){if(this._batchObservingVariableChanges){if(this._changedVariablesForBatchObs===null)return q(`this._changedVariablesForBatchObs`);this.patch===null?this._changedVariablesForBatchObs!==null&&this._changedVariablesForBatchObs.add(e):this.patch.AddChangedVariable(e)}else this.variableChangedEvent(e,t)}}ResolveVariablePointer(e){let t=e.contextIndex;return t==-1&&(t=this.GetContextIndexOfVariableNamed(e.variableName)),K(this.GetRawVariableWithName(e.variableName,t),Vd)??new Vd(e.variableName,t)}GetContextIndexOfVariableNamed(e){return this.GlobalVariableExistsWithName(e)?0:this._callStack.currentElementIndex}ObserveVariableChange(e){this.variableChangedEventCallbacks.push(e)}};of.dontSaveDefaultValues=!0;var sf=class{constructor(e){this.seed=e%0x7fffffff,this.seed<=0&&(this.seed+=0x7ffffffe)}next(){return this.seed=48271*this.seed%0x7fffffff}nextFloat(){return(this.next()-1)/0x7ffffffe}},cf=class{get globals(){return this._globals}get changedVariables(){return this._changedVariables}get visitCounts(){return this._visitCounts}get turnIndices(){return this._turnIndices}constructor(){if(this._changedVariables=new Set,this._visitCounts=new Map,this._turnIndices=new Map,arguments.length===1&&arguments[0]!==null){let e=arguments[0];this._globals=new Map(e._globals),this._changedVariables=new Set(e._changedVariables),this._visitCounts=new Map(e._visitCounts),this._turnIndices=new Map(e._turnIndices)}else this._globals=new Map,this._changedVariables=new Set,this._visitCounts=new Map,this._turnIndices=new Map}TryGetGlobal(e,t){return e!==null&&this._globals.has(e)?{result:this._globals.get(e),exists:!0}:{result:t,exists:!1}}SetGlobal(e,t){this._globals.set(e,t)}AddChangedVariable(e){return this._changedVariables.add(e)}TryGetVisitCount(e,t){return this._visitCounts.has(e)?{result:this._visitCounts.get(e),exists:!0}:{result:t,exists:!1}}SetVisitCount(e,t){this._visitCounts.set(e,t)}SetTurnIndex(e,t){this._turnIndices.set(e,t)}TryGetTurnIndex(e,t){return this._turnIndices.has(e)?{result:this._turnIndices.get(e),exists:!0}:{result:t,exists:!1}}},lf=class e{static TextToDictionary(t){return new e.Reader(t).ToDictionary()}static TextToArray(t){return new e.Reader(t).ToArray()}};(function(e){e.Reader=class{constructor(e){if(JSON.parse(`0`,((e,t,n)=>n!=null))){let t=(e,t,n)=>Number.isInteger(t)&&n.source.endsWith(`.0`)?n.source+`f`:t;this._rootObject=JSON.parse(e,t)}else{let t=e.replace(/(,\s*)([0-9]+\.[0]+)([,]*)/g,`$1"$2f"$3`);this._rootObject=JSON.parse(t)}}ToDictionary(){return this._rootObject}ToArray(){return this._rootObject}};class t{constructor(){this._currentPropertyName=null,this._currentString=null,this._stateStack=[],this._collectionStack=[],this._propertyNameStack=[],this._jsonObject=null}WriteObject(e){this.WriteObjectStart(),e(this),this.WriteObjectEnd()}WriteObjectStart(){this.StartNewObject(!0);let t={};if(this.state===e.Writer.State.Property){this.Assert(this.currentCollection!==null),this.Assert(this.currentPropertyName!==null);let e=this._propertyNameStack.pop();this.currentCollection[e]=t,this._collectionStack.push(t)}else this.state===e.Writer.State.Array?(this.Assert(this.currentCollection!==null),this.currentCollection.push(t),this._collectionStack.push(t)):(this.Assert(this.state===e.Writer.State.None),this._jsonObject=t,this._collectionStack.push(t));this._stateStack.push(new e.Writer.StateElement(e.Writer.State.Object))}WriteObjectEnd(){this.Assert(this.state===e.Writer.State.Object),this._collectionStack.pop(),this._stateStack.pop()}WriteProperty(e,t){if(this.WritePropertyStart(e),arguments[1]instanceof Function)(0,arguments[1])(this);else{let e=arguments[1];this.Write(e)}this.WritePropertyEnd()}WriteIntProperty(e,t){this.WritePropertyStart(e),this.WriteInt(t),this.WritePropertyEnd()}WriteFloatProperty(e,t){this.WritePropertyStart(e),this.WriteFloat(t),this.WritePropertyEnd()}WritePropertyStart(t){this.Assert(this.state===e.Writer.State.Object),this._propertyNameStack.push(t),this.IncrementChildCount(),this._stateStack.push(new e.Writer.StateElement(e.Writer.State.Property))}WritePropertyEnd(){this.Assert(this.state===e.Writer.State.Property),this.Assert(this.childCount===1),this._stateStack.pop()}WritePropertyNameStart(){this.Assert(this.state===e.Writer.State.Object),this.IncrementChildCount(),this._currentPropertyName=``,this._stateStack.push(new e.Writer.StateElement(e.Writer.State.Property)),this._stateStack.push(new e.Writer.StateElement(e.Writer.State.PropertyName))}WritePropertyNameEnd(){this.Assert(this.state===e.Writer.State.PropertyName),this.Assert(this._currentPropertyName!==null),this._propertyNameStack.push(this._currentPropertyName),this._currentPropertyName=null,this._stateStack.pop()}WritePropertyNameInner(t){this.Assert(this.state===e.Writer.State.PropertyName),this.Assert(this._currentPropertyName!==null),this._currentPropertyName+=t}WriteArrayStart(){this.StartNewObject(!0);let t=[];if(this.state===e.Writer.State.Property){this.Assert(this.currentCollection!==null),this.Assert(this.currentPropertyName!==null);let e=this._propertyNameStack.pop();this.currentCollection[e]=t,this._collectionStack.push(t)}else this.state===e.Writer.State.Array?(this.Assert(this.currentCollection!==null),this.currentCollection.push(t),this._collectionStack.push(t)):(this.Assert(this.state===e.Writer.State.None),this._jsonObject=t,this._collectionStack.push(t));this._stateStack.push(new e.Writer.StateElement(e.Writer.State.Array))}WriteArrayEnd(){this.Assert(this.state===e.Writer.State.Array),this._collectionStack.pop(),this._stateStack.pop()}Write(e){e===null?console.error(`Warning: trying to write a null value`):(this.StartNewObject(!1),this._addToCurrentObject(e))}WriteBool(e){e!==null&&(this.StartNewObject(!1),this._addToCurrentObject(e))}WriteInt(e){e!==null&&(this.StartNewObject(!1),this._addToCurrentObject(Math.floor(e)))}WriteFloat(e){e!==null&&(this.StartNewObject(!1),e==1/0?this._addToCurrentObject(34e37):e==-1/0?this._addToCurrentObject(-34e37):isNaN(e)?this._addToCurrentObject(0):this._addToCurrentObject(e))}WriteNull(){this.StartNewObject(!1),this._addToCurrentObject(null)}WriteStringStart(){this.StartNewObject(!1),this._currentString=``,this._stateStack.push(new e.Writer.StateElement(e.Writer.State.String))}WriteStringEnd(){this.Assert(this.state==e.Writer.State.String),this._stateStack.pop(),this._addToCurrentObject(this._currentString),this._currentString=null}WriteStringInner(t){this.Assert(this.state===e.Writer.State.String),t===null?console.error(`Warning: trying to write a null string`):this._currentString+=t}toString(){return this._jsonObject===null?``:JSON.stringify(this._jsonObject)}StartNewObject(t){t?this.Assert(this.state===e.Writer.State.None||this.state===e.Writer.State.Property||this.state===e.Writer.State.Array):this.Assert(this.state===e.Writer.State.Property||this.state===e.Writer.State.Array),this.state===e.Writer.State.Property&&this.Assert(this.childCount===0),this.state!==e.Writer.State.Array&&this.state!==e.Writer.State.Property||this.IncrementChildCount()}get state(){return this._stateStack.length>0?this._stateStack[this._stateStack.length-1].type:e.Writer.State.None}get childCount(){return this._stateStack.length>0?this._stateStack[this._stateStack.length-1].childCount:0}get currentCollection(){return this._collectionStack.length>0?this._collectionStack[this._collectionStack.length-1]:null}get currentPropertyName(){return this._propertyNameStack.length>0?this._propertyNameStack[this._propertyNameStack.length-1]:null}IncrementChildCount(){this.Assert(this._stateStack.length>0);let e=this._stateStack.pop();e.childCount++,this._stateStack.push(e)}Assert(e){if(!e)throw Error(`Assert failed while writing JSON`)}_addToCurrentObject(t){this.Assert(this.currentCollection!==null),this.state===e.Writer.State.Array?(this.Assert(Array.isArray(this.currentCollection)),this.currentCollection.push(t)):this.state===e.Writer.State.Property&&(this.Assert(!Array.isArray(this.currentCollection)),this.Assert(this.currentPropertyName!==null),this.currentCollection[this.currentPropertyName]=t,this._propertyNameStack.pop())}}e.Writer=t,function(t){var n;(n=t.State||={})[n.None=0]=`None`,n[n.Object=1]=`Object`,n[n.Array=2]=`Array`,n[n.Property=3]=`Property`,n[n.PropertyName=4]=`PropertyName`,n[n.String=5]=`String`,t.StateElement=class{constructor(t){this.type=e.Writer.State.None,this.childCount=0,this.type=t}}}(t=e.Writer||={})})(lf||={});var uf=class{constructor(){let e=arguments[0],t=arguments[1];if(this.name=e,this.callStack=new af(t),arguments[2]){let e=arguments[2];this.callStack.SetJsonToken(e.callstack,t),this.outputStream=rf.JArrayToRuntimeObjList(e.outputStream),this.currentChoices=rf.JArrayToRuntimeObjList(e.currentChoices);let n=e.choiceThreads;n!==void 0&&this.LoadFlowChoiceThreads(n,t)}else this.outputStream=[],this.currentChoices=[]}WriteJson(e){e.WriteObjectStart(),e.WriteProperty(`callstack`,(e=>this.callStack.WriteJson(e))),e.WriteProperty(`outputStream`,(e=>rf.WriteListRuntimeObjs(e,this.outputStream)));let t=!1;for(let n of this.currentChoices){if(n.threadAtGeneration===null)return q(`c.threadAtGeneration`);n.originalThreadIndex=n.threadAtGeneration.threadIndex,this.callStack.ThreadWithIndex(n.originalThreadIndex)===null&&(t||(t=!0,e.WritePropertyStart(`choiceThreads`),e.WriteObjectStart()),e.WritePropertyStart(n.originalThreadIndex),n.threadAtGeneration.WriteJson(e),e.WritePropertyEnd())}t&&(e.WriteObjectEnd(),e.WritePropertyEnd()),e.WriteProperty(`currentChoices`,(e=>{e.WriteArrayStart();for(let t of this.currentChoices)rf.WriteChoice(e,t);e.WriteArrayEnd()})),e.WriteObjectEnd()}LoadFlowChoiceThreads(e,t){for(let n of this.currentChoices){let r=this.callStack.ThreadWithIndex(n.originalThreadIndex);if(r!==null)n.threadAtGeneration=r.Copy();else{let r=e[`${n.originalThreadIndex}`];n.threadAtGeneration=new af.Thread(r,t)}}}},df=class e{ToJson(){let e=new lf.Writer;return this.WriteJson(e),e.toString()}toJson(){let e=arguments.length>0&&arguments[0]!==void 0&&arguments[0];return this.ToJson(e)}LoadJson(e){let t=lf.TextToDictionary(e);this.LoadJsonObj(t),this.onDidLoadState!==null&&this.onDidLoadState()}VisitCountAtPathString(e){let t;if(this._patch!==null){let n=this.story.ContentAtPath(new vd(e)).container;if(n===null)throw Error(`Content at path not found: `+e);if(t=this._patch.TryGetVisitCount(n,0),t.exists)return t.result}return t=Nd(this._visitCounts,e,null),t.exists?t.result:0}VisitCountForContainer(e){if(e===null)return q(`container`);if(!e.visitsShouldBeCounted)return this.story.Error(`Read count for target (`+e.name+` - on `+e.debugMetadata+`) unknown. The story may need to be compiled with countAllVisits flag (-c).`),0;if(this._patch!==null){let t=this._patch.TryGetVisitCount(e,0);if(t.exists)return t.result}let t=e.path.toString(),n=Nd(this._visitCounts,t,null);return n.exists?n.result:0}IncrementVisitCountForContainer(e){if(this._patch!==null){let t=this.VisitCountForContainer(e);t++,this._patch.SetVisitCount(e,t);return}let t=e.path.toString(),n=Nd(this._visitCounts,t,null);n.exists?this._visitCounts.set(t,n.result+1):this._visitCounts.set(t,1)}RecordTurnIndexVisitToContainer(e){if(this._patch!==null)return void this._patch.SetTurnIndex(e,this.currentTurnIndex);let t=e.path.toString();this._turnIndices.set(t,this.currentTurnIndex)}TurnsSinceForContainer(e){if(e.turnIndexShouldBeCounted||this.story.Error(`TURNS_SINCE() for target (`+e.name+` - on `+e.debugMetadata+`) unknown. The story may need to be compiled with countAllVisits flag (-c).`),this._patch!==null){let t=this._patch.TryGetTurnIndex(e,0);if(t.exists)return this.currentTurnIndex-t.result}let t=e.path.toString(),n=Nd(this._turnIndices,t,0);return n.exists?this.currentTurnIndex-n.result:-1}get callstackDepth(){return this.callStack.depth}get outputStream(){return this._currentFlow.outputStream}get currentChoices(){return this.canContinue?[]:this._currentFlow.currentChoices}get generatedChoices(){return this._currentFlow.currentChoices}get currentErrors(){return this._currentErrors}get currentWarnings(){return this._currentWarnings}get variablesState(){return this._variablesState}set variablesState(e){this._variablesState=e}get callStack(){return this._currentFlow.callStack}get evaluationStack(){return this._evaluationStack}get currentTurnIndex(){return this._currentTurnIndex}set currentTurnIndex(e){this._currentTurnIndex=e}get currentPathString(){let e=this.currentPointer;return e.isNull?null:e.path===null?q(`pointer.path`):e.path.toString()}get previousPathString(){let e=this.previousPointer;return e.isNull?null:e.path===null?q(`previousPointer.path`):e.path.toString()}get currentPointer(){return this.callStack.currentElement.currentPointer.copy()}set currentPointer(e){this.callStack.currentElement.currentPointer=e.copy()}get previousPointer(){return this.callStack.currentThread.previousPointer.copy()}set previousPointer(e){this.callStack.currentThread.previousPointer=e.copy()}get canContinue(){return!this.currentPointer.isNull&&!this.hasError}get hasError(){return this.currentErrors!=null&&this.currentErrors.length>0}get hasWarning(){return this.currentWarnings!=null&&this.currentWarnings.length>0}get currentText(){if(this._outputStreamTextDirty){let e=new kd,t=!1;for(let n of this.outputStream){let r=K(n,zd);if(t||r===null){let e=K(n,J);e!==null&&(e.commandType==J.CommandType.BeginTag?t=!0:e.commandType==J.CommandType.EndTag&&(t=!1))}else e.Append(r.value)}this._currentText=this.CleanOutputWhitespace(e.toString()),this._outputStreamTextDirty=!1}return this._currentText}CleanOutputWhitespace(e){let t=new kd,n=-1,r=0;for(let i=0;i<e.length;i++){let a=e.charAt(i),o=a==` `||a==`	`;o&&n==-1&&(n=i),o||(a!=`
`&&n>0&&n!=r&&t.Append(` `),n=-1),a==`
`&&(r=i+1),o||t.Append(a)}return t.toString()}get currentTags(){if(this._outputStreamTagsDirty){this._currentTags=[];let e=!1,t=new kd;for(let n of this.outputStream){let r=K(n,J);if(r!=null){if(r.commandType==J.CommandType.BeginTag){if(e&&t.Length>0){let e=this.CleanOutputWhitespace(t.toString());this._currentTags.push(e),t.Clear()}e=!0}else if(r.commandType==J.CommandType.EndTag){if(t.Length>0){let e=this.CleanOutputWhitespace(t.toString());this._currentTags.push(e),t.Clear()}e=!1}}else if(e){let e=K(n,zd);e!==null&&t.Append(e.value)}else{let e=K(n,$d);e!=null&&e.text!=null&&e.text.length>0&&this._currentTags.push(e.text)}}if(t.Length>0){let e=this.CleanOutputWhitespace(t.toString());this._currentTags.push(e),t.Clear()}this._outputStreamTagsDirty=!1}return this._currentTags}get currentFlowName(){return this._currentFlow.name}get currentFlowIsDefaultFlow(){return this._currentFlow.name==this.kDefaultFlowName}get aliveFlowNames(){if(this._aliveFlowNamesDirty){if(this._aliveFlowNames=[],this._namedFlows!=null)for(let e of this._namedFlows.keys())e!=this.kDefaultFlowName&&this._aliveFlowNames.push(e);this._aliveFlowNamesDirty=!1}return this._aliveFlowNames}get inExpressionEvaluation(){return this.callStack.currentElement.inExpressionEvaluation}set inExpressionEvaluation(e){this.callStack.currentElement.inExpressionEvaluation=e}constructor(e){this.kInkSaveStateVersion=10,this.kMinCompatibleLoadVersion=8,this.onDidLoadState=null,this._currentErrors=null,this._currentWarnings=null,this.divertedPointer=Kd.Null,this._currentTurnIndex=0,this.storySeed=0,this.previousRandom=0,this.didSafeExit=!1,this._currentText=null,this._currentTags=null,this._outputStreamTextDirty=!0,this._outputStreamTagsDirty=!0,this._patch=null,this._aliveFlowNames=null,this._namedFlows=null,this.kDefaultFlowName=`DEFAULT_FLOW`,this._aliveFlowNamesDirty=!0,this.story=e,this._currentFlow=new uf(this.kDefaultFlowName,e),this.OutputStreamDirty(),this._aliveFlowNamesDirty=!0,this._evaluationStack=[],this._variablesState=new of(this.callStack,e.listDefinitions),this._visitCounts=new Map,this._turnIndices=new Map,this.currentTurnIndex=-1;let t=new Date().getTime();this.storySeed=new sf(t).next()%100,this.previousRandom=0,this.GoToStart()}GoToStart(){this.callStack.currentElement.currentPointer=Kd.StartOf(this.story.mainContentContainer)}SwitchFlow_Internal(e){if(e===null)throw Error(`Must pass a non-null string to Story.SwitchFlow`);if(this._namedFlows===null&&(this._namedFlows=new Map,this._namedFlows.set(this.kDefaultFlowName,this._currentFlow)),e===this._currentFlow.name)return;let t,n=Nd(this._namedFlows,e,null);n.exists?t=n.result:(t=new uf(e,this.story),this._namedFlows.set(e,t),this._aliveFlowNamesDirty=!0),this._currentFlow=t,this.variablesState.callStack=this._currentFlow.callStack,this.OutputStreamDirty()}SwitchToDefaultFlow_Internal(){this._namedFlows!==null&&this.SwitchFlow_Internal(this.kDefaultFlowName)}RemoveFlow_Internal(e){if(e===null)throw Error(`Must pass a non-null string to Story.DestroyFlow`);if(e===this.kDefaultFlowName)throw Error(`Cannot destroy default flow`);if(this._currentFlow.name===e&&this.SwitchToDefaultFlow_Internal(),this._namedFlows===null)return q(`this._namedFlows`);this._namedFlows.delete(e),this._aliveFlowNamesDirty=!0}CopyAndStartPatching(t){let n=new e(this.story);if(n._patch=new cf(this._patch),n._currentFlow.name=this._currentFlow.name,n._currentFlow.callStack=new af(this._currentFlow.callStack),n._currentFlow.outputStream.push(...this._currentFlow.outputStream),n.OutputStreamDirty(),t)for(let e of this._currentFlow.currentChoices)n._currentFlow.currentChoices.push(e.Clone());else n._currentFlow.currentChoices.push(...this._currentFlow.currentChoices);if(this._namedFlows!==null){n._namedFlows=new Map;for(let[e,t]of this._namedFlows)n._namedFlows.set(e,t),n._aliveFlowNamesDirty=!0;n._namedFlows.set(this._currentFlow.name,n._currentFlow)}return this.hasError&&(n._currentErrors=[],n._currentErrors.push(...this.currentErrors||[])),this.hasWarning&&(n._currentWarnings=[],n._currentWarnings.push(...this.currentWarnings||[])),n.variablesState=this.variablesState,n.variablesState.callStack=n.callStack,n.variablesState.patch=n._patch,n.evaluationStack.push(...this.evaluationStack),this.divertedPointer.isNull||(n.divertedPointer=this.divertedPointer.copy()),n.previousPointer=this.previousPointer.copy(),n._visitCounts=this._visitCounts,n._turnIndices=this._turnIndices,n.currentTurnIndex=this.currentTurnIndex,n.storySeed=this.storySeed,n.previousRandom=this.previousRandom,n.didSafeExit=this.didSafeExit,n}RestoreAfterPatch(){this.variablesState.callStack=this.callStack,this.variablesState.patch=this._patch}ApplyAnyPatch(){if(this._patch!==null){this.variablesState.ApplyPatch();for(let[e,t]of this._patch.visitCounts)this.ApplyCountChanges(e,t,!0);for(let[e,t]of this._patch.turnIndices)this.ApplyCountChanges(e,t,!1);this._patch=null}}ApplyCountChanges(e,t,n){(n?this._visitCounts:this._turnIndices).set(e.path.toString(),t)}WriteJson(e){if(e.WriteObjectStart(),e.WritePropertyStart(`flows`),e.WriteObjectStart(),this._namedFlows!==null)for(let[t,n]of this._namedFlows)e.WriteProperty(t,(e=>n.WriteJson(e)));else e.WriteProperty(this._currentFlow.name,(e=>this._currentFlow.WriteJson(e)));if(e.WriteObjectEnd(),e.WritePropertyEnd(),e.WriteProperty(`currentFlowName`,this._currentFlow.name),e.WriteProperty(`variablesState`,(e=>this.variablesState.WriteJson(e))),e.WriteProperty(`evalStack`,(e=>rf.WriteListRuntimeObjs(e,this.evaluationStack))),!this.divertedPointer.isNull){if(this.divertedPointer.path===null)return q(`divertedPointer`);e.WriteProperty(`currentDivertTarget`,this.divertedPointer.path.componentsString)}e.WriteProperty(`visitCounts`,(e=>rf.WriteIntDictionary(e,this._visitCounts))),e.WriteProperty(`turnIndices`,(e=>rf.WriteIntDictionary(e,this._turnIndices))),e.WriteIntProperty(`turnIdx`,this.currentTurnIndex),e.WriteIntProperty(`storySeed`,this.storySeed),e.WriteIntProperty(`previousRandom`,this.previousRandom),e.WriteIntProperty(`inkSaveVersion`,this.kInkSaveStateVersion),e.WriteIntProperty(`inkFormatVersion`,pf.inkVersionCurrent),e.WriteObjectEnd()}LoadJsonObj(e){let t=e,n=t.inkSaveVersion;if(n==null)throw Error(`ink save format incorrect, can't load.`);if(parseInt(n)<this.kMinCompatibleLoadVersion)throw Error(`Ink save format isn't compatible with the current version (saw '`+n+`', but minimum is `+this.kMinCompatibleLoadVersion+`), so can't load.`);let r=t.flows;if(r!=null){let e=r;Object.keys(e).length===1?this._namedFlows=null:this._namedFlows===null?this._namedFlows=new Map:this._namedFlows.clear();let n=Object.entries(e);for(let[t,r]of n){let n=t,i=r,a=new uf(n,this.story,i);if(Object.keys(e).length===1)this._currentFlow=new uf(n,this.story,i);else{if(this._namedFlows===null)return q(`this._namedFlows`);this._namedFlows.set(n,a)}}if(this._namedFlows!=null&&this._namedFlows.size>1){let e=t.currentFlowName;this._currentFlow=this._namedFlows.get(e)}}else{this._namedFlows=null,this._currentFlow.name=this.kDefaultFlowName,this._currentFlow.callStack.SetJsonToken(t.callstackThreads,this.story),this._currentFlow.outputStream=rf.JArrayToRuntimeObjList(t.outputStream),this._currentFlow.currentChoices=rf.JArrayToRuntimeObjList(t.currentChoices);let e=t.choiceThreads;this._currentFlow.LoadFlowChoiceThreads(e,this.story)}this.OutputStreamDirty(),this._aliveFlowNamesDirty=!0,this.variablesState.SetJsonToken(t.variablesState),this.variablesState.callStack=this._currentFlow.callStack,this._evaluationStack=rf.JArrayToRuntimeObjList(t.evalStack);let i=t.currentDivertTarget;if(i!=null){let e=new vd(i.toString());this.divertedPointer=this.story.PointerAtPath(e)}this._visitCounts=rf.JObjectToIntDictionary(t.visitCounts),this._turnIndices=rf.JObjectToIntDictionary(t.turnIndices),this.currentTurnIndex=parseInt(t.turnIdx),this.storySeed=parseInt(t.storySeed),this.previousRandom=parseInt(t.previousRandom)}ResetErrors(){this._currentErrors=null,this._currentWarnings=null}ResetOutput(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;this.outputStream.length=0,e!==null&&this.outputStream.push(...e),this.OutputStreamDirty()}PushToOutputStream(e){let t=K(e,zd);if(t!==null){let e=this.TrySplittingHeadTailWhitespace(t);if(e!==null){for(let t of e)this.PushToOutputStreamIndividual(t);this.OutputStreamDirty();return}}this.PushToOutputStreamIndividual(e),this.OutputStreamDirty()}PopFromOutputStream(e){this.outputStream.splice(this.outputStream.length-e,e),this.OutputStreamDirty()}TrySplittingHeadTailWhitespace(e){let t=e.value;if(t===null)return q(`single.value`);let n=-1,r=-1;for(let e=0;e<t.length;e++){let i=t[e];if(i!=`
`){if(i==` `||i==`	`)continue;break}n==-1&&(n=e),r=e}let i=-1,a=-1;for(let e=t.length-1;e>=0;e--){let n=t[e];if(n!=`
`){if(n==` `||n==`	`)continue;break}i==-1&&(i=e),a=e}if(n==-1&&i==-1)return null;let o=[],s=0,c=t.length;if(n!=-1){if(n>0){let e=new zd(t.substring(0,n));o.push(e)}o.push(new zd(`
`)),s=r+1}if(i!=-1&&(c=a),c>s){let e=t.substring(s,c);o.push(new zd(e))}if(i!=-1&&a>r&&(o.push(new zd(`
`)),i<t.length-1)){let e=t.length-i-1,n=new zd(t.substring(i+1,i+1+e));o.push(n)}return o}PushToOutputStreamIndividual(e){let t=K(e,Gd),n=K(e,zd),r=!0;if(t)this.TrimNewlinesFromOutputStream(),r=!0;else if(n){let e=-1,t=this.callStack.currentElement;t.type==bd.Function&&(e=t.functionStartInOutputStream);let i=-1;for(let t=this.outputStream.length-1;t>=0;t--){let n=this.outputStream[t],r=n instanceof J?n:null;if((n instanceof Gd?n:null)!=null){i=t;break}if(r!=null&&r.commandType==J.CommandType.BeginString){t>=e&&(e=-1);break}}let a=-1;if(a=i!=-1&&e!=-1?Math.min(e,i):i==-1?e:i,a!=-1){if(n.isNewline)r=!1;else if(n.isNonWhitespace&&(i>-1&&this.RemoveExistingGlue(),e>-1)){let e=this.callStack.elements;for(let t=e.length-1;t>=0;t--){let n=e[t];if(n.type!=bd.Function)break;n.functionStartInOutputStream=-1}}}else n.isNewline&&(!this.outputStreamEndsInNewline&&this.outputStreamContainsContent||(r=!1))}if(r){if(e===null)return q(`obj`);this.outputStream.push(e),this.OutputStreamDirty()}}TrimNewlinesFromOutputStream(){let e=-1,t=this.outputStream.length-1;for(;t>=0;){let n=this.outputStream[t],r=K(n,J),i=K(n,zd);if(r!=null||i!=null&&i.isNonWhitespace)break;i!=null&&i.isNewline&&(e=t),t--}if(e>=0)for(t=e;t<this.outputStream.length;)K(this.outputStream[t],zd)?this.outputStream.splice(t,1):t++;this.OutputStreamDirty()}RemoveExistingGlue(){for(let e=this.outputStream.length-1;e>=0;e--){let t=this.outputStream[e];if(t instanceof Gd)this.outputStream.splice(e,1);else if(t instanceof J)break}this.OutputStreamDirty()}get outputStreamEndsInNewline(){if(this.outputStream.length>0)for(let e=this.outputStream.length-1;e>=0&&!(this.outputStream[e]instanceof J);e--){let t=this.outputStream[e];if(t instanceof zd){if(t.isNewline)return!0;if(t.isNonWhitespace)break}}return!1}get outputStreamContainsContent(){for(let e of this.outputStream)if(e instanceof zd)return!0;return!1}get inStringEvaluation(){for(let e=this.outputStream.length-1;e>=0;e--){let t=K(this.outputStream[e],J);if(t instanceof J&&t.commandType==J.CommandType.BeginString)return!0}return!1}PushEvaluationStack(e){let t=K(e,Hd);if(t){let e=t.value;if(e===null)return q(`rawList`);if(e.originNames!=null){e.origins||=[],e.origins.length=0;for(let t of e.originNames){if(this.story.listDefinitions===null)return q(`StoryState.story.listDefinitions`);let n=this.story.listDefinitions.TryListGetDefinition(t,null);if(n.result===null)return q(`StoryState def.result`);e.origins.indexOf(n.result)<0&&e.origins.push(n.result)}}}if(e===null)return q(`obj`);this.evaluationStack.push(e)}PopEvaluationStack(e){if(e===void 0)return wd(this.evaluationStack.pop());if(e>this.evaluationStack.length)throw Error(`trying to pop too many objects`);return wd(this.evaluationStack.splice(this.evaluationStack.length-e,e))}PeekEvaluationStack(){return this.evaluationStack[this.evaluationStack.length-1]}ForceEnd(){this.callStack.Reset(),this._currentFlow.currentChoices.length=0,this.currentPointer=Kd.Null,this.previousPointer=Kd.Null,this.didSafeExit=!0}TrimWhitespaceFromFunctionEnd(){yd.Assert(this.callStack.currentElement.type==bd.Function);let e=this.callStack.currentElement.functionStartInOutputStream;e==-1&&(e=0);for(let t=this.outputStream.length-1;t>=e;t--){let e=this.outputStream[t],n=K(e,zd),r=K(e,J);if(n!=null){if(r||!n.isNewline&&!n.isInlineWhitespace)break;this.outputStream.splice(t,1),this.OutputStreamDirty()}}}PopCallStack(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;this.callStack.currentElement.type==bd.Function&&this.TrimWhitespaceFromFunctionEnd(),this.callStack.Pop(e)}SetChosenPath(e,t){this._currentFlow.currentChoices.length=0;let n=this.story.PointerAtPath(e);n.isNull||n.index!=-1||(n.index=0),this.currentPointer=n,t&&this.currentTurnIndex++}StartFunctionEvaluationFromGame(e,t){this.callStack.Push(bd.FunctionEvaluationFromGame,this.evaluationStack.length),this.callStack.currentElement.currentPointer=Kd.StartOf(e),this.PassArgumentsToEvaluationStack(t)}PassArgumentsToEvaluationStack(e){if(e!==null)for(let t=0;t<e.length;t++){if(!(typeof e[t]==`number`||typeof e[t]==`string`||typeof e[t]==`boolean`||e[t]instanceof jd))throw Error(`ink arguments when calling EvaluateFunction / ChoosePathStringWithParameters must benumber, string, bool or InkList. Argument was `+(wd(e[t])===null?`null`:e[t].constructor.name));this.PushEvaluationStack(Fd.Create(e[t]))}}TryExitFunctionEvaluationFromGame(){return this.callStack.currentElement.type==bd.FunctionEvaluationFromGame&&(this.currentPointer=Kd.Null,this.didSafeExit=!0,!0)}CompleteFunctionEvaluationFromGame(){if(this.callStack.currentElement.type!=bd.FunctionEvaluationFromGame)throw Error(`Expected external function evaluation to be complete. Stack trace: `+this.callStack.callStackTrace);let e=this.callStack.currentElement.evaluationStackHeightWhenPushed,t=null;for(;this.evaluationStack.length>e;){let e=this.PopEvaluationStack();t===null&&(t=e)}if(this.PopCallStack(bd.FunctionEvaluationFromGame),t){if(t instanceof Zd)return null;let e=Sd(t,Fd);return e.valueType==G.DivertTarget?`-> `+e.valueObject.toString():e.valueObject}return null}AddError(e,t){t?(this._currentWarnings??=[],this._currentWarnings.push(e)):(this._currentErrors??=[],this._currentErrors.push(e))}OutputStreamDirty(){this._outputStreamTextDirty=!0,this._outputStreamTagsDirty=!0}},ff=class{constructor(){this.startTime=void 0}get ElapsedMilliseconds(){return this.startTime===void 0?0:new Date().getTime()-this.startTime}Start(){this.startTime=new Date().getTime()}Stop(){this.startTime=void 0}};(function(e){e[e.Author=0]=`Author`,e[e.Warning=1]=`Warning`,e[e.Error=2]=`Error`})(xd||={}),Number.isInteger||(Number.isInteger=function(e){return typeof e==`number`&&isFinite(e)&&e>-0x20000000000000&&e<0x20000000000000&&Math.floor(e)===e});var pf=class e extends Od{get currentChoices(){let e=[];if(this._state===null)return q(`this._state`);for(let t of this._state.currentChoices)t.isInvisibleDefault||(t.index=e.length,e.push(t));return e}get currentText(){return this.IfAsyncWeCant(`call currentText since it's a work in progress`),this.state.currentText}get currentTags(){return this.IfAsyncWeCant(`call currentTags since it's a work in progress`),this.state.currentTags}get currentErrors(){return this.state.currentErrors}get currentWarnings(){return this.state.currentWarnings}get currentFlowName(){return this.state.currentFlowName}get currentFlowIsDefaultFlow(){return this.state.currentFlowIsDefaultFlow}get aliveFlowNames(){return this.state.aliveFlowNames}get hasError(){return this.state.hasError}get hasWarning(){return this.state.hasWarning}get variablesState(){return this.state.variablesState}get listDefinitions(){return this._listDefinitions}get state(){return this._state}StartProfiling(){}EndProfiling(){}constructor(){let t;super(),this.inkVersionMinimumCompatible=18,this.onError=null,this.onDidContinue=null,this.onMakeChoice=null,this.onEvaluateFunction=null,this.onCompleteEvaluateFunction=null,this.onChoosePathString=null,this._prevContainers=[],this.allowExternalFunctionFallbacks=!1,this._listDefinitions=null,this._variableObservers=null,this._hasValidatedExternals=!1,this._temporaryEvaluationContainer=null,this._asyncContinueActive=!1,this._stateSnapshotAtLastNewline=null,this._sawLookaheadUnsafeFunctionAfterNewline=!1,this._recursiveContinueCount=0,this._asyncSaving=!1,this._profiler=null;let n=null,r=null;if(arguments[0]instanceof Wd)t=arguments[0],arguments[1]!==void 0&&(n=arguments[1]),this._mainContentContainer=t;else if(typeof arguments[0]==`string`){let e=arguments[0];r=lf.TextToDictionary(e)}else r=arguments[0];if(n!=null&&(this._listDefinitions=new nf(n)),this._externals=new Map,r!==null){let t=r,n=t.inkVersion;if(n==null)throw Error(`ink version number not found. Are you sure it's a valid .ink.json file?`);let i=parseInt(n);if(i>e.inkVersionCurrent)throw Error(`Version of ink used to build story was newer than the current version of the engine`);if(i<this.inkVersionMinimumCompatible)throw Error(`Version of ink used to build story is too old to be loaded by this version of the engine`);i!=e.inkVersionCurrent&&console.warn(`WARNING: Version of ink ${e.inkVersionCurrent} used to build story doesn't match current version of engine (${i}). Non-critical, but recommend synchronising.`);let a,o=t.root;if(o==null)throw Error(`Root node for ink not found. Are you sure it's a valid .ink.json file?`);(a=t.listDefs)&&(this._listDefinitions=rf.JTokenToListDefinitions(a)),this._mainContentContainer=Sd(rf.JTokenToRuntimeObject(o),Wd),this.ResetState()}}ToJson(t){let n=!1;if(t||=(n=!0,new lf.Writer),t.WriteObjectStart(),t.WriteIntProperty(`inkVersion`,e.inkVersionCurrent),t.WriteProperty(`root`,(e=>rf.WriteRuntimeContainer(e,this._mainContentContainer))),this._listDefinitions!=null){t.WritePropertyStart(`listDefs`),t.WriteObjectStart();for(let e of this._listDefinitions.lists){t.WritePropertyStart(e.name),t.WriteObjectStart();for(let[n,r]of e.items){let e=Ad.fromSerializedKey(n),i=r;t.WriteIntProperty(e.itemName,i)}t.WriteObjectEnd(),t.WritePropertyEnd()}t.WriteObjectEnd(),t.WritePropertyEnd()}if(t.WriteObjectEnd(),n)return t.toString()}ResetState(){this.IfAsyncWeCant(`ResetState`),this._state=new df(this),this._state.variablesState.ObserveVariableChange(this.VariableStateDidChangeEvent.bind(this)),this.ResetGlobals()}ResetErrors(){if(this._state===null)return q(`this._state`);this._state.ResetErrors()}ResetCallstack(){if(this.IfAsyncWeCant(`ResetCallstack`),this._state===null)return q(`this._state`);this._state.ForceEnd()}ResetGlobals(){if(this._mainContentContainer.namedContent.get(`global decl`)){let e=this.state.currentPointer.copy();this.ChoosePath(new vd(`global decl`),!1),this.ContinueInternal(),this.state.currentPointer=e}this.state.variablesState.SnapshotDefaultGlobals()}SwitchFlow(e){if(this.IfAsyncWeCant(`switch flow`),this._asyncSaving)throw Error(`Story is already in background saving mode, can't switch flow to `+e);this.state.SwitchFlow_Internal(e)}RemoveFlow(e){this.state.RemoveFlow_Internal(e)}SwitchToDefaultFlow(){this.state.SwitchToDefaultFlow_Internal()}Continue(){return this.ContinueAsync(0),this.currentText}get canContinue(){return this.state.canContinue}get asyncContinueComplete(){return!this._asyncContinueActive}ContinueAsync(e){this._hasValidatedExternals||this.ValidateExternalBindings(),this.ContinueInternal(e)}ContinueInternal(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;this._profiler!=null&&this._profiler.PreContinue();let t=e>0;if(this._recursiveContinueCount++,this._asyncContinueActive)this._asyncContinueActive&&!t&&(this._asyncContinueActive=!1);else{if(this._asyncContinueActive=t,!this.canContinue)throw Error(`Can't continue - should check canContinue before calling Continue`);this._state.didSafeExit=!1,this._state.ResetOutput(),this._recursiveContinueCount==1&&this._state.variablesState.StartVariableObservation()}let n=new ff;n.Start();let r=!1;this._sawLookaheadUnsafeFunctionAfterNewline=!1;do{try{r=this.ContinueSingleStep()}catch(e){if(!(e instanceof Md))throw e;this.AddError(e.message,void 0,e.useEndLineNumber);break}if(r||this._asyncContinueActive&&n.ElapsedMilliseconds>e)break}while(this.canContinue);n.Stop();let i=null;if(!r&&this.canContinue||(this._stateSnapshotAtLastNewline!==null&&this.RestoreStateSnapshot(),this.canContinue||(this.state.callStack.canPopThread&&this.AddError(`Thread available to pop, threads should always be flat by the end of evaluation?`),this.state.generatedChoices.length!=0||this.state.didSafeExit||this._temporaryEvaluationContainer!=null||(this.state.callStack.CanPop(bd.Tunnel)?this.AddError(`unexpectedly reached end of content. Do you need a '->->' to return from a tunnel?`):this.state.callStack.CanPop(bd.Function)?this.AddError(`unexpectedly reached end of content. Do you need a '~ return'?`):this.state.callStack.canPop?this.AddError(`unexpectedly reached end of content for unknown reason. Please debug compiler!`):this.AddError(`ran out of content. Do you need a '-> DONE' or '-> END'?`))),this.state.didSafeExit=!1,this._sawLookaheadUnsafeFunctionAfterNewline=!1,this._recursiveContinueCount==1&&(i=this._state.variablesState.CompleteVariableObservation()),this._asyncContinueActive=!1,this.onDidContinue!==null&&this.onDidContinue()),this._recursiveContinueCount--,this._profiler!=null&&this._profiler.PostContinue(),this.state.hasError||this.state.hasWarning){if(this.onError===null){let e=new kd;throw e.Append(`Ink had `),this.state.hasError&&(e.Append(`${this.state.currentErrors.length}`),e.Append(this.state.currentErrors.length==1?` error`:` errors`),this.state.hasWarning&&e.Append(` and `)),this.state.hasWarning&&(e.Append(`${this.state.currentWarnings.length}`),e.Append(this.state.currentWarnings.length==1?` warning`:` warnings`),this.state.hasWarning&&e.Append(` and `)),e.Append(`. It is strongly suggested that you assign an error handler to story.onError. The first issue was: `),e.Append(this.state.hasError?this.state.currentErrors[0]:this.state.currentWarnings[0]),new Md(e.toString())}if(this.state.hasError)for(let e of this.state.currentErrors)this.onError(e,xd.Error);if(this.state.hasWarning)for(let e of this.state.currentWarnings)this.onError(e,xd.Warning);this.ResetErrors()}i!=null&&Object.keys(i).length>0&&this._state.variablesState.NotifyObservers(i)}ContinueSingleStep(){if(this._profiler!=null&&this._profiler.PreStep(),this.Step(),this._profiler!=null&&this._profiler.PostStep(),this.canContinue||this.state.callStack.elementIsEvaluateFromGame||this.TryFollowDefaultInvisibleChoice(),this._profiler!=null&&this._profiler.PreSnapshot(),!this.state.inStringEvaluation){if(this._stateSnapshotAtLastNewline!==null){if(this._stateSnapshotAtLastNewline.currentTags===null)return q(`this._stateAtLastNewline.currentTags`);if(this.state.currentTags===null)return q(`this.state.currentTags`);let t=this.CalculateNewlineOutputStateChange(this._stateSnapshotAtLastNewline.currentText,this.state.currentText,this._stateSnapshotAtLastNewline.currentTags.length,this.state.currentTags.length);if(t==e.OutputStateChange.ExtendedBeyondNewline||this._sawLookaheadUnsafeFunctionAfterNewline)return this.RestoreStateSnapshot(),!0;t==e.OutputStateChange.NewlineRemoved&&this.DiscardSnapshot()}this.state.outputStreamEndsInNewline&&(this.canContinue?this._stateSnapshotAtLastNewline??this.StateSnapshot():this.DiscardSnapshot())}return this._profiler!=null&&this._profiler.PostSnapshot(),!1}CalculateNewlineOutputStateChange(t,n,r,i){if(t===null)return q(`prevText`);if(n===null)return q(`currText`);let a=n.length>=t.length&&t.length>0&&n.charAt(t.length-1)==`
`;if(r==i&&t.length==n.length&&a)return e.OutputStateChange.NoChange;if(!a)return e.OutputStateChange.NewlineRemoved;if(i>r)return e.OutputStateChange.ExtendedBeyondNewline;for(let r=t.length;r<n.length;r++){let t=n.charAt(r);if(t!=` `&&t!=`	`)return e.OutputStateChange.ExtendedBeyondNewline}return e.OutputStateChange.NoChange}ContinueMaximally(){this.IfAsyncWeCant(`ContinueMaximally`);let e=new kd;for(;this.canContinue;)e.Append(this.Continue());return e.toString()}ContentAtPath(e){return this.mainContentContainer.ContentAtPath(e)}KnotContainerWithName(e){let t=this.mainContentContainer.namedContent.get(e);return t instanceof Wd?t:null}PointerAtPath(e){if(e.length==0)return Kd.Null;let t=new Kd,n=e.length,r=null;return e.lastComponent===null?q(`path.lastComponent`):(e.lastComponent.isIndex?(n=e.length-1,r=this.mainContentContainer.ContentAtPath(e,void 0,n),t.container=r.container,t.index=e.lastComponent.index):(r=this.mainContentContainer.ContentAtPath(e),t.container=r.container,t.index=-1),r.obj==null||r.obj==this.mainContentContainer&&n>0?this.Error(`Failed to find content at path '`+e+`', and no approximation of it was possible.`):r.approximate&&this.Warning(`Failed to find content at path '`+e+`', so it was approximated to: '`+r.obj.path+`'.`),t)}StateSnapshot(){this._stateSnapshotAtLastNewline=this._state,this._state=this._state.CopyAndStartPatching(!1)}RestoreStateSnapshot(){this._stateSnapshotAtLastNewline===null&&q(`_stateSnapshotAtLastNewline`),this._stateSnapshotAtLastNewline.RestoreAfterPatch(),this._state=this._stateSnapshotAtLastNewline,this._stateSnapshotAtLastNewline=null,this._asyncSaving||this._state.ApplyAnyPatch()}DiscardSnapshot(){this._asyncSaving||this._state.ApplyAnyPatch(),this._stateSnapshotAtLastNewline=null}CopyStateForBackgroundThreadSave(){if(this.IfAsyncWeCant(`start saving on a background thread`),this._asyncSaving)throw Error(`Story is already in background saving mode, can't call CopyStateForBackgroundThreadSave again!`);let e=this._state;return this._state=this._state.CopyAndStartPatching(!0),this._asyncSaving=!0,e}BackgroundSaveComplete(){this._stateSnapshotAtLastNewline===null&&this._state.ApplyAnyPatch(),this._asyncSaving=!1}Step(){let e=!0,t=this.state.currentPointer.copy();if(t.isNull)return;let n=K(t.Resolve(),Wd);for(;n&&(this.VisitContainer(n,!0),n.content.length!=0);)t=Kd.StartOf(n),n=K(t.Resolve(),Wd);this.state.currentPointer=t.copy(),this._profiler!=null&&this._profiler.Step(this.state.callStack);let r=t.Resolve(),i=this.PerformLogicAndFlowControl(r);if(this.state.currentPointer.isNull)return;i&&(e=!1);let a=K(r,Jd);if(a){let t=this.ProcessChoice(a);t&&this.state.generatedChoices.push(t),r=null,e=!1}if(r instanceof Wd&&(e=!1),e){let e=K(r,Vd);if(e&&e.contextIndex==-1){let t=this.state.callStack.ContextForVariableNamed(e.variableName);r=new Vd(e.variableName,t)}this.state.inExpressionEvaluation?this.state.PushEvaluationStack(r):this.state.PushToOutputStream(r)}this.NextContent();let o=K(r,J);o&&o.commandType==J.CommandType.StartThread&&this.state.callStack.PushThread()}VisitContainer(e,t){e.countingAtStartOnly&&!t||(e.visitsShouldBeCounted&&this.state.IncrementVisitCountForContainer(e),e.turnIndexShouldBeCounted&&this.state.RecordTurnIndexVisitToContainer(e))}VisitChangedContainersDueToDivert(){let e=this.state.previousPointer.copy(),t=this.state.currentPointer.copy();if(t.isNull||t.index==-1)return;if(this._prevContainers.length=0,!e.isNull){let t=K(e.Resolve(),Wd)||K(e.container,Wd);for(;t;)this._prevContainers.push(t),t=K(t.parent,Wd)}let n=t.Resolve();if(n==null)return;let r=K(n.parent,Wd),i=!0;for(;r&&(this._prevContainers.indexOf(r)<0||r.countingAtStartOnly);){let e=r.content.length>0&&n==r.content[0]&&i;e||(i=!1),this.VisitContainer(r,e),n=r,r=K(r.parent,Wd)}}PopChoiceStringAndTags(e){let t=Sd(this.state.PopEvaluationStack(),zd);for(;this.state.evaluationStack.length>0&&K(this.state.PeekEvaluationStack(),$d)!=null;){let t=K(this.state.PopEvaluationStack(),$d);t&&e.push(t.text)}return t.value}ProcessChoice(e){let t=!0;if(e.hasCondition){let e=this.state.PopEvaluationStack();this.IsTruthy(e)||(t=!1)}let n=``,r=``,i=[];if(e.hasChoiceOnlyContent&&(r=this.PopChoiceStringAndTags(i)||``),e.hasStartContent&&(n=this.PopChoiceStringAndTags(i)||``),e.onceOnly&&this.state.VisitCountForContainer(e.choiceTarget)>0&&(t=!1),!t)return null;let a=new ef;return a.targetPath=e.pathOnChoice,a.sourcePath=e.path.toString(),a.isInvisibleDefault=e.isInvisibleDefault,a.threadAtGeneration=this.state.callStack.ForkThread(),a.tags=i.reverse(),a.text=(n+r).replace(/^[ \t]+|[ \t]+$/g,``),a}IsTruthy(e){if(e instanceof Fd){let t=e;if(t instanceof Bd){let e=t;return this.Error(`Shouldn't use a divert target (to `+e.targetPath+`) as a conditional value. Did you intend a function call 'likeThis()' or a read count check 'likeThis'? (no arrows)`),!1}return t.isTruthy}return!1}PerformLogicAndFlowControl(e){if(e==null)return!1;if(e instanceof qd){let t=e;if(t.isConditional){let e=this.state.PopEvaluationStack();if(!this.IsTruthy(e))return!0}if(t.hasVariableTarget){let e=t.variableDivertName,n=this.state.variablesState.GetVariableWithName(e);if(n==null)this.Error(`Tried to divert using a target from a variable that could not be found (`+e+`)`);else if(!(n instanceof Bd)){let t=K(n,Ld),r=`Tried to divert to a target from a variable, but the variable (`+e+`) didn't contain a divert target, it `;t instanceof Ld&&t.value==0?r+=`was empty/null (the value 0).`:r+=`contained '`+n+`'.`,this.Error(r)}let r=Sd(n,Bd);this.state.divertedPointer=this.PointerAtPath(r.targetPath)}else{if(t.isExternal)return this.CallExternalFunction(t.targetPathString,t.externalArgs),!0;this.state.divertedPointer=t.targetPointer.copy()}return t.pushesToStack&&this.state.callStack.Push(t.stackPushType,void 0,this.state.outputStream.length),this.state.divertedPointer.isNull&&!t.isExternal&&(t&&t.debugMetadata&&t.debugMetadata.sourceName!=null?this.Error(`Divert target doesn't exist: `+t.debugMetadata.sourceName):this.Error(`Divert resolution failed: `+t)),!0}if(e instanceof J){let t=e;switch(t.commandType){case J.CommandType.EvalStart:this.Assert(!1===this.state.inExpressionEvaluation,`Already in expression evaluation?`),this.state.inExpressionEvaluation=!0;break;case J.CommandType.EvalEnd:this.Assert(!0===this.state.inExpressionEvaluation,`Not in expression evaluation mode`),this.state.inExpressionEvaluation=!1;break;case J.CommandType.EvalOutput:if(this.state.evaluationStack.length>0){let e=this.state.PopEvaluationStack();if(!(e instanceof Zd)){let t=new zd(e.toString());this.state.PushToOutputStream(t)}}break;case J.CommandType.NoOp:break;case J.CommandType.Duplicate:this.state.PushEvaluationStack(this.state.PeekEvaluationStack());break;case J.CommandType.PopEvaluatedValue:this.state.PopEvaluationStack();break;case J.CommandType.PopFunction:case J.CommandType.PopTunnel:let e=t.commandType==J.CommandType.PopFunction?bd.Function:bd.Tunnel,n=null;if(e==bd.Tunnel){let e=this.state.PopEvaluationStack();n=K(e,Bd),n===null&&this.Assert(e instanceof Zd,`Expected void if ->-> doesn't override target`)}if(this.state.TryExitFunctionEvaluationFromGame())break;if(this.state.callStack.currentElement.type==e&&this.state.callStack.canPop)this.state.PopCallStack(),n&&(this.state.divertedPointer=this.PointerAtPath(n.targetPath));else{let t=new Map;t.set(bd.Function,`function return statement (~ return)`),t.set(bd.Tunnel,`tunnel onwards statement (->->)`);let n=t.get(this.state.callStack.currentElement.type);this.state.callStack.canPop||(n=`end of flow (-> END or choice)`);let r=`Found `+t.get(e)+`, when expected `+n;this.Error(r)}break;case J.CommandType.BeginString:this.state.PushToOutputStream(t),this.Assert(!0===this.state.inExpressionEvaluation,`Expected to be in an expression when evaluating a string`),this.state.inExpressionEvaluation=!1;break;case J.CommandType.BeginTag:this.state.PushToOutputStream(t);break;case J.CommandType.EndTag:if(this.state.inStringEvaluation){let e=[],t=0;for(let n=this.state.outputStream.length-1;n>=0;--n){let r=this.state.outputStream[n];t++;let i=K(r,J);if(i!=null){if(i.commandType==J.CommandType.BeginTag)break;this.Error(`Unexpected ControlCommand while extracting tag from choice`);break}r instanceof zd&&e.push(r)}this.state.PopFromOutputStream(t);let n=new kd;for(let t of e.reverse())n.Append(t.toString());let r=new $d(this.state.CleanOutputWhitespace(n.toString()));this.state.PushEvaluationStack(r)}else this.state.PushToOutputStream(t);break;case J.CommandType.EndString:{let e=[],t=[],n=0;for(let r=this.state.outputStream.length-1;r>=0;--r){let i=this.state.outputStream[r];n++;let a=K(i,J);if(a&&a.commandType==J.CommandType.BeginString)break;i instanceof $d&&t.push(i),i instanceof zd&&e.push(i)}this.state.PopFromOutputStream(n);for(let e of t)this.state.PushToOutputStream(e);e=e.reverse();let r=new kd;for(let t of e)r.Append(t.toString());this.state.inExpressionEvaluation=!0,this.state.PushEvaluationStack(new zd(r.toString()));break}case J.CommandType.ChoiceCount:let r=this.state.generatedChoices.length;this.state.PushEvaluationStack(new Ld(r));break;case J.CommandType.Turns:this.state.PushEvaluationStack(new Ld(this.state.currentTurnIndex+1));break;case J.CommandType.TurnsSince:case J.CommandType.ReadCount:let i=this.state.PopEvaluationStack();if(!(i instanceof Bd)){let e=``;i instanceof Ld&&(e=`. Did you accidentally pass a read count ('knot_name') instead of a target ('-> knot_name')?`),this.Error(`TURNS_SINCE / READ_COUNT expected a divert target (knot, stitch, label name), but saw `+i+e);break}let a,o=Sd(i,Bd),s=K(this.ContentAtPath(o.targetPath).correctObj,Wd);s==null?(a=t.commandType==J.CommandType.TurnsSince?-1:0,this.Warning(`Failed to find container for `+t.toString()+` lookup at `+o.targetPath.toString())):a=t.commandType==J.CommandType.TurnsSince?this.state.TurnsSinceForContainer(s):this.state.VisitCountForContainer(s),this.state.PushEvaluationStack(new Ld(a));break;case J.CommandType.Random:{let e=K(this.state.PopEvaluationStack(),Ld),t=K(this.state.PopEvaluationStack(),Ld);if(t==null||t instanceof Ld==0)return this.Error(`Invalid value for minimum parameter of RANDOM(min, max)`);if(e==null||e instanceof Ld==0)return this.Error(`Invalid value for maximum parameter of RANDOM(min, max)`);if(e.value===null)return q(`maxInt.value`);if(t.value===null)return q(`minInt.value`);let n=e.value-t.value+1;(!isFinite(n)||n>2**53-1)&&(n=2**53-1,this.Error(`RANDOM was called with a range that exceeds the size that ink numbers can use.`)),n<=0&&this.Error(`RANDOM was called with minimum as `+t.value+` and maximum as `+e.value+`. The maximum must be larger`);let r=new sf(this.state.storySeed+this.state.previousRandom).next(),i=r%n+t.value;this.state.PushEvaluationStack(new Ld(i)),this.state.previousRandom=r;break}case J.CommandType.SeedRandom:let c=K(this.state.PopEvaluationStack(),Ld);if(c==null||c instanceof Ld==0)return this.Error(`Invalid value passed to SEED_RANDOM`);if(c.value===null)return q(`minInt.value`);this.state.storySeed=c.value,this.state.previousRandom=0,this.state.PushEvaluationStack(new Zd);break;case J.CommandType.VisitIndex:let l=this.state.VisitCountForContainer(this.state.currentPointer.container)-1;this.state.PushEvaluationStack(new Ld(l));break;case J.CommandType.SequenceShuffleIndex:let u=this.NextSequenceShuffleIndex();this.state.PushEvaluationStack(new Ld(u));break;case J.CommandType.StartThread:break;case J.CommandType.Done:this.state.callStack.canPopThread?this.state.callStack.PopThread():(this.state.didSafeExit=!0,this.state.currentPointer=Kd.Null);break;case J.CommandType.End:this.state.ForceEnd();break;case J.CommandType.ListFromInt:let d=K(this.state.PopEvaluationStack(),Ld),f=Sd(this.state.PopEvaluationStack(),zd);if(d===null)throw new Md(`Passed non-integer when creating a list element from a numerical value.`);let p=null;if(this.listDefinitions===null)return q(`this.listDefinitions`);let m=this.listDefinitions.TryListGetDefinition(f.value,null);if(!m.exists)throw new Md(`Failed to find LIST called `+f.value);{if(d.value===null)return q(`minInt.value`);let e=m.result.TryGetItemWithValue(d.value,Ad.Null);e.exists&&(p=new Hd(e.result,d.value))}p??=new Hd,this.state.PushEvaluationStack(p);break;case J.CommandType.ListRange:let h=K(this.state.PopEvaluationStack(),Fd),g=K(this.state.PopEvaluationStack(),Fd),_=K(this.state.PopEvaluationStack(),Hd);if(_===null||g===null||h===null)throw new Md(`Expected list, minimum and maximum for LIST_RANGE`);if(_.value===null)return q(`targetList.value`);let v=_.value.ListWithSubRange(g.valueObject,h.valueObject);this.state.PushEvaluationStack(new Hd(v));break;case J.CommandType.ListRandom:{let e=this.state.PopEvaluationStack();if(e===null)throw new Md(`Expected list for LIST_RANDOM`);let t=e.value,n=null;if(t===null)throw q(`list`);if(t.Count==0)n=new jd;else{let e=new sf(this.state.storySeed+this.state.previousRandom).next(),r=e%t.Count,i=t.entries();for(let e=0;e<=r-1;e++)i.next();let a=i.next().value,o={Key:Ad.fromSerializedKey(a[0]),Value:a[1]};if(o.Key.originName===null)return q(`randomItem.Key.originName`);n=new jd(o.Key.originName,this),n.Add(o.Key,o.Value),this.state.previousRandom=e}this.state.PushEvaluationStack(new Hd(n));break}default:this.Error(`unhandled ControlCommand: `+t)}return!0}if(e instanceof Xd){let t=e,n=this.state.PopEvaluationStack();return this.state.variablesState.Assign(t,n),!0}if(e instanceof Yd){let t=e,n=null;if(t.pathForCount!=null){let e=t.containerForCount;n=new Ld(this.state.VisitCountForContainer(e))}else n=this.state.variablesState.GetVariableWithName(t.name),n??=(this.Warning(`Variable not found: '`+t.name+`'. Using default value of 0 (false). This can happen with temporary variables if the declaration hasn't yet been hit. Globals are always given a default value on load if a value doesn't exist in the save state.`),new Ld(0));return this.state.PushEvaluationStack(n),!0}if(e instanceof Qd){let t=e,n=this.state.PopEvaluationStack(t.numberOfParameters),r=t.Call(n);return this.state.PushEvaluationStack(r),!0}return!1}ChoosePathString(e){let t=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1],n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[];if(this.IfAsyncWeCant(`call ChoosePathString right now`),this.onChoosePathString!==null&&this.onChoosePathString(e,n),t)this.ResetCallstack();else if(this.state.callStack.currentElement.type==bd.Function){let t=``,n=this.state.callStack.currentElement.currentPointer.container;throw n!=null&&(t=`(`+n.path.toString()+`) `),Error(`Story was running a function `+t+`when you called ChoosePathString(`+e+`) - this is almost certainly not not what you want! Full stack trace: 
`+this.state.callStack.callStackTrace)}this.state.PassArgumentsToEvaluationStack(n),this.ChoosePath(new vd(e))}IfAsyncWeCant(e){if(this._asyncContinueActive)throw Error(`Can't `+e+`. Story is in the middle of a ContinueAsync(). Make more ContinueAsync() calls or a single Continue() call beforehand.`)}ChoosePath(e){let t=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1];this.state.SetChosenPath(e,t),this.VisitChangedContainersDueToDivert()}ChooseChoiceIndex(e){let t=this.currentChoices;this.Assert(e>=0&&e<t.length,`choice out of range`);let n=t[e];return this.onMakeChoice!==null&&this.onMakeChoice(n),n.threadAtGeneration===null?q(`choiceToChoose.threadAtGeneration`):n.targetPath===null?q(`choiceToChoose.targetPath`):(this.state.callStack.currentThread=n.threadAtGeneration,void this.ChoosePath(n.targetPath))}HasFunction(e){try{return this.KnotContainerWithName(e)!=null}catch{return!1}}EvaluateFunction(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];if(this.onEvaluateFunction!==null&&this.onEvaluateFunction(e,t),this.IfAsyncWeCant(`evaluate a function`),e==null)throw Error(`Function is null`);if(e==``||e.trim()==``)throw Error(`Function is empty or white space.`);let r=this.KnotContainerWithName(e);if(r==null)throw Error(`Function doesn't exist: '`+e+`'`);let i=[];i.push(...this.state.outputStream),this._state.ResetOutput(),this.state.StartFunctionEvaluationFromGame(r,t);let a=new kd;for(;this.canContinue;)a.Append(this.Continue());let o=a.toString();this._state.ResetOutput(i);let s=this.state.CompleteFunctionEvaluationFromGame();return this.onCompleteEvaluateFunction!=null&&this.onCompleteEvaluateFunction(e,t,o,s),n?{returned:s,output:o}:s}EvaluateExpression(e){let t=this.state.callStack.elements.length;this.state.callStack.Push(bd.Tunnel),this._temporaryEvaluationContainer=e,this.state.GoToStart();let n=this.state.evaluationStack.length;return this.Continue(),this._temporaryEvaluationContainer=null,this.state.callStack.elements.length>t&&this.state.PopCallStack(),this.state.evaluationStack.length>n?this.state.PopEvaluationStack():null}CallExternalFunction(e,t){if(e===null)return q(`funcName`);let n=this._externals.get(e),r=null,i=n!==void 0;if(i&&!n.lookAheadSafe&&this._state.inStringEvaluation&&this.Error(`External function `+e+` could not be called because 1) it wasn't marked as lookaheadSafe when BindExternalFunction was called and 2) the story is in the middle of string generation, either because choice text is being generated, or because you have ink like "hello {func()}". You can work around this by generating the result of your function into a temporary variable before the string or choice gets generated: ~ temp x = `+e+`()`),i&&!n.lookAheadSafe&&this._stateSnapshotAtLastNewline!==null)return void(this._sawLookaheadUnsafeFunctionAfterNewline=!0);if(!i){if(this.allowExternalFunctionFallbacks)return r=this.KnotContainerWithName(e),this.Assert(r!==null,`Trying to call EXTERNAL function '`+e+`' which has not been bound, and fallback ink function could not be found.`),this.state.callStack.Push(bd.Function,void 0,this.state.outputStream.length),void(this.state.divertedPointer=Kd.StartOf(r));this.Assert(!1,`Trying to call EXTERNAL function '`+e+`' which has not been bound (and ink fallbacks disabled).`)}let a=[];for(let e=0;e<t;++e){let e=Sd(this.state.PopEvaluationStack(),Fd).valueObject;a.push(e)}a.reverse();let o=n.function(a),s=null;o==null?s=new Zd:(s=Fd.Create(o),this.Assert(s!==null,`Could not create ink value from returned object of type `+typeof o)),this.state.PushEvaluationStack(s)}BindExternalFunctionGeneral(e,t){let n=!(arguments.length>2&&arguments[2]!==void 0)||arguments[2];this.IfAsyncWeCant(`bind an external function`),this.Assert(!this._externals.has(e),`Function '`+e+`' has already been bound.`),this._externals.set(e,{function:t,lookAheadSafe:n})}TryCoerce(e){return e}BindExternalFunction(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];this.Assert(t!=null,`Can't bind a null function`),this.BindExternalFunctionGeneral(e,(e=>{this.Assert(e.length>=t.length,`External function expected `+t.length+` arguments`);let n=[];for(let t=0,r=e.length;t<r;t++)n[t]=this.TryCoerce(e[t]);return t.apply(null,n)}),n)}UnbindExternalFunction(e){this.IfAsyncWeCant(`unbind an external a function`),this.Assert(this._externals.has(e),`Function '`+e+`' has not been bound.`),this._externals.delete(e)}ValidateExternalBindings(){let e=null,t=null,n=arguments[1]||new Set;if(arguments[0]instanceof Wd&&(e=arguments[0]),arguments[0]instanceof Od&&(t=arguments[0]),e===null&&t===null){if(this.ValidateExternalBindings(this._mainContentContainer,n),this._hasValidatedExternals=!0,n.size==0)this._hasValidatedExternals=!0;else{let e=`Error: Missing function binding for external`;e+=n.size>1?`s`:``,e+=`: '`,e+=Array.from(n).join(`', '`),e+=`' `,e+=this.allowExternalFunctionFallbacks?`, and no fallback ink function found.`:` (ink fallbacks disabled)`,this.Error(e)}}else if(e!=null){for(let t of e.content)t!=null&&t.hasValidName||this.ValidateExternalBindings(t,n);for(let[,t]of e.namedContent)this.ValidateExternalBindings(K(t,Od),n)}else if(t!=null){let e=K(t,qd);if(e&&e.isExternal){let t=e.targetPathString;if(t===null)return q(`name`);this._externals.has(t)||this.allowExternalFunctionFallbacks&&this.mainContentContainer.namedContent.has(t)||n.add(t)}}}ObserveVariable(e,t){if(this.IfAsyncWeCant(`observe a new variable`),this._variableObservers===null&&(this._variableObservers=new Map),!this.state.variablesState.GlobalVariableExistsWithName(e))throw Error(`Cannot observe variable '`+e+`' because it wasn't declared in the ink story.`);this._variableObservers.has(e)?this._variableObservers.get(e).push(t):this._variableObservers.set(e,[t])}ObserveVariables(e,t){for(let n=0,r=e.length;n<r;n++)this.ObserveVariable(e[n],t[n])}RemoveVariableObserver(e,t){if(this.IfAsyncWeCant(`remove a variable observer`),this._variableObservers!==null){if(t!=null){if(this._variableObservers.has(t)){if(e!=null){let n=this._variableObservers.get(t);n!=null&&(n.splice(n.indexOf(e),1),n.length===0&&this._variableObservers.delete(t))}else this._variableObservers.delete(t)}}else if(e!=null){let t=this._variableObservers.keys();for(let n of t){let t=this._variableObservers.get(n);t!=null&&(t.splice(t.indexOf(e),1),t.length===0&&this._variableObservers.delete(n))}}}}VariableStateDidChangeEvent(e,t){if(this._variableObservers===null)return;let n=this._variableObservers.get(e);if(n!==void 0){if(!(t instanceof Fd))throw Error(`Tried to get the value of a variable that isn't a standard type`);let r=Sd(t,Fd);for(let t of n)t(e,r.valueObject)}}get globalTags(){return this.TagsAtStartOfFlowContainerWithPathString(``)}TagsForContentAtPath(e){return this.TagsAtStartOfFlowContainerWithPathString(e)}TagsAtStartOfFlowContainerWithPathString(e){let t=new vd(e),n=this.ContentAtPath(t).container;if(n===null)return q(`flowContainer`);for(;;){let e=n.content[0];if(!(e instanceof Wd))break;n=e}let r=!1,i=null;for(let e of n.content){let t=K(e,J);if(t!=null)t.commandType==J.CommandType.BeginTag?r=!0:t.commandType==J.CommandType.EndTag&&(r=!1);else{if(!r)break;{let t=K(e,zd);t===null?this.Error(`Tag contained non-text content. Only plain text is allowed when using globalTags or TagsAtContentPath. If you want to evaluate dynamic content, you need to use story.Continue().`):(i===null&&(i=[]),t.value!==null&&i.push(t.value))}}}return i}BuildStringOfHierarchy(){let e=new kd;return this.mainContentContainer.BuildStringOfHierarchy(e,0,this.state.currentPointer.Resolve()),e.toString()}BuildStringOfContainer(e){let t=new kd;return e.BuildStringOfHierarchy(t,0,this.state.currentPointer.Resolve()),t.toString()}NextContent(){if(this.state.previousPointer=this.state.currentPointer.copy(),!(!this.state.divertedPointer.isNull&&(this.state.currentPointer=this.state.divertedPointer.copy(),this.state.divertedPointer=Kd.Null,this.VisitChangedContainersDueToDivert(),!this.state.currentPointer.isNull))&&!this.IncrementContentPointer()){let e=!1;this.state.callStack.CanPop(bd.Function)?(this.state.PopCallStack(bd.Function),this.state.inExpressionEvaluation&&this.state.PushEvaluationStack(new Zd),e=!0):this.state.callStack.canPopThread?(this.state.callStack.PopThread(),e=!0):this.state.TryExitFunctionEvaluationFromGame(),e&&!this.state.currentPointer.isNull&&this.NextContent()}}IncrementContentPointer(){let e=!0,t=this.state.callStack.currentElement.currentPointer.copy();if(t.index++,t.container===null)return q(`pointer.container`);for(;t.index>=t.container.content.length;){e=!1;let n=K(t.container.parent,Wd);if(n instanceof Wd==0)break;let r=n.content.indexOf(t.container);if(r==-1)break;if(t=new Kd(n,r),t.index++,e=!0,t.container===null)return q(`pointer.container`)}return e||(t=Kd.Null),this.state.callStack.currentElement.currentPointer=t.copy(),e}TryFollowDefaultInvisibleChoice(){let e=this._state.currentChoices,t=e.filter((e=>e.isInvisibleDefault));if(t.length==0||e.length>t.length)return!1;let n=t[0];return n.targetPath===null?q(`choice.targetPath`):n.threadAtGeneration===null?q(`choice.threadAtGeneration`):(this.state.callStack.currentThread=n.threadAtGeneration,this._stateSnapshotAtLastNewline!==null&&(this.state.callStack.currentThread=this.state.callStack.ForkThread()),this.ChoosePath(n.targetPath,!1),!0)}NextSequenceShuffleIndex(){let e=K(this.state.PopEvaluationStack(),Ld);if(!(e instanceof Ld))return this.Error(`expected number of elements in sequence for shuffle index`),0;let t=this.state.currentPointer.container;if(t===null)return q(`seqContainer`);if(e.value===null)return q(`numElementsIntVal.value`);let n=e.value,r=Sd(this.state.PopEvaluationStack(),Ld).value;if(r===null)return q(`seqCount`);let i=r/n,a=r%n,o=t.path.toString(),s=0;for(let e=0,t=o.length;e<t;e++)s+=o.charCodeAt(e)||0;let c=s+i+this.state.storySeed,l=new sf(Math.floor(c)),u=[];for(let e=0;e<n;++e)u.push(e);for(let e=0;e<=a;++e){let t=l.next()%u.length,n=u[t];if(u.splice(t,1),e==a)return n}throw Error(`Should never reach here`)}Error(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=new Md(e);throw n.useEndLineNumber=t,n}Warning(e){this.AddError(e,!0)}AddError(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=this.currentDebugMetadata,i=t?`WARNING`:`ERROR`;if(r!=null){let t=n?r.endLineNumber:r.startLineNumber;e=`RUNTIME `+i+`: '`+r.fileName+`' line `+t+`: `+e}else e=this.state.currentPointer.isNull?`RUNTIME `+i+`: `+e:`RUNTIME `+i+`: (`+this.state.currentPointer+`): `+e;this.state.AddError(e,t),t||this.state.ForceEnd()}Assert(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(e==0)throw t??=`Story assert`,Error(t+` `+this.currentDebugMetadata)}get currentDebugMetadata(){let e,t=this.state.currentPointer;if(!t.isNull&&t.Resolve()!==null&&(e=t.Resolve().debugMetadata,e!==null))return e;for(let n=this.state.callStack.elements.length-1;n>=0;--n)if(t=this.state.callStack.elements[n].currentPointer,!t.isNull&&t.Resolve()!==null&&(e=t.Resolve().debugMetadata,e!==null))return e;for(let t=this.state.outputStream.length-1;t>=0;--t)if(e=this.state.outputStream[t].debugMetadata,e!==null)return e;return null}get mainContentContainer(){return this._temporaryEvaluationContainer?this._temporaryEvaluationContainer:this._mainContentContainer}};pf.inkVersionCurrent=21,function(e){var t;(t=e.OutputStateChange||={})[t.NoChange=0]=`NoChange`,t[t.ExtendedBeyondNewline=1]=`ExtendedBeyondNewline`,t[t.NewlineRemoved=2]=`NewlineRemoved`}(pf||={});var mf={inkVersion:21,root:[[{"->":`the_shore`},[`done`,{"#n":`g-0`}],null],`done`,{play:[`ev`,{"VAR?":`scene`},`/ev`,[`du`,`ev`,`str`,`^shepherd`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`shepherd`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^gifts`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`gifts`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^cave`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`cave`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^athena`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`athena`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^leave_beach`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`leave_beach`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^lost_in_mist`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`lost_in_mist`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^spring`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`spring`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^headland`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`headland`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^ledge`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`ledge`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^town_road`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`town_road`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^herdsman`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`herdsman`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^well`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`well`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^goat_boy`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`goat_boy`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^dogs`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`dogs`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^gate`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`gate`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^farmer`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`farmer`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^prayer`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`prayer`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^fire`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`fire`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^farmhand`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`farmhand`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^night`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`night`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^voyage`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`voyage`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^morning`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`morning`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^passing`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`passing`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^footsteps`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`footsteps`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^message`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`message`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^visit`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`visit`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^leaves`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`leaves`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^reveal`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`reveal`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^embrace`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`embrace`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^homeward`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`homeward`},{"->":`play.35`},null]}],[`du`,`ev`,`str`,`^east_road`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`east_road`},{"->":`play.35`},null]}],`pop`,`nop`,`
`,`done`,null],shepherd:[`^The Phaeacians left me sleeping on this shore. Friend, what land is this? `,`#`,`^speaker:Odysseus`,`/#`,`
`,`^You must come from very far away. Even in Troy they know the name of Ithaca. `,`#`,`^speaker:Shepherd`,`/#`,`
`,`^Ithaca! I heard of it in Crete, before I fled … `,`#`,`^speaker:Odysseus`,`/#`,`
`,`ev`,!0,`/ev`,{"VAR=":`revealed`,re:!0},`^A Cretan now? Even at home you can’t resist a good lie. Look again. `,`#`,`^speaker:Athena `,`/#`,`#`,`^reveal`,`/#`,`
`,`^I covered the land in mist, so that you couldn’t know it. Now hide your gifts in the cave of the Nymphs, and come to me. `,`#`,`^speaker:Athena`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],gifts:[`ev`,{"VAR?":`climbed`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^I can’t roll that stone alone. `,`#`,`^sight`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,{"->":`gifts.4`},null]}],`nop`,`
`,`ev`,!0,`/ev`,{"VAR=":`gifts_hidden`,re:!0},`^The stone will hold. No one will find them. `,`#`,`^aside:Athena`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],cave:[`ev`,!0,`/ev`,{"VAR=":`saw_cave`,re:!0},`^I burned offerings to the Nymphs in here, before Troy. The bees never left. `,`#`,`^sight`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],athena:[[`^Suitors feast in your halls, and Penelope puts them off. Tell no one who you are until they have paid. Not even her. `,`#`,`^speaker:Athena`,`/#`,`
`,`ev`,!0,`/ev`,{"VAR=":`advised`,re:!0},`^Go first to your swineherd, Eumaeus. He loves you still. I’ll go to Sparta for your son. `,`#`,`^speaker:Athena`,`/#`,`
`,`ev`,`str`,`^Give me a face no one knows`,`/str`,`/ev`,{"*":`.^.c-0`,flg:4},`ev`,`str`,`^I’ll go as I am`,`/str`,`/ev`,{"*":`.^.c-1`,flg:4},{"c-0":[`
`,`ev`,!0,`/ev`,{"VAR=":`disguised`,re:!0},`^Then not even your own son will know you. `,`#`,`^aside:Athena`,`/#`,`
`,{"->":`.^.^.g-0`},null],"c-1":[`
`,`^Then be careful who sees you. `,`#`,`^aside:Athena`,`/#`,`
`,{"->":`.^.^.g-0`},null],"g-0":[`ev`,`void`,`/ev`,`->->`,null]}],null],leave_beach:[`ev`,!0,`/ev`,{"VAR=":`climbed`,re:!0},`ev`,{"VAR?":`advised`},`!`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^Then go. Your swineherd Eumaeus is up there. I’m needed in Sparta. `,`#`,`^aside:Athena`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],lost_in_mist:[`^I can’t make out a way up in this mist. `,`#`,`^sight`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],spring:[`ev`,!0,`/ev`,{"VAR=":`saw_face`,re:!0},`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^An old man looks up at me from the water. My own son would pass him by. `,`#`,`^sight`,`/#`,`
`,{"->":`spring.9`},null]}],[{"->":`.^.b`},{b:[`
`,`^Twenty years older. But anyone who knew me would know that face. `,`#`,`^sight`,`/#`,`
`,{"->":`spring.9`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],headland:[`ev`,!0,`/ev`,{"VAR=":`saw_ship`,re:!0},`^A ship close in under the rocks, with her sail down. What is she waiting for? `,`#`,`^sight`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],ledge:[`ev`,!0,`/ev`,{"VAR=":`watched`,re:!0},`^Eat, my beauties. Better you grow fat than those men in his hall. `,`#`,`^aside:Eumaeus`,`/#`,`
`,`^There. Your place, master, same as every day. `,`#`,`^aside:Eumaeus`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],town_road:[`ev`,!0,`/ev`,{"VAR=":`saw_town`,re:!0},`^That way is the town, and the men in my house. Eumaeus first. `,`#`,`^sight`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],herdsman:[`ev`,!0,`/ev`,{"VAR=":`met_herdsman`,re:!0},`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^Mind the boar, old man. He’s our fattest, so he’s for the suitors. They want another every day. `,`#`,`^speaker:Herdsman`,`/#`,`
`,`^Go on up to Eumaeus. He’s never turned a hungry man away. `,`#`,`^speaker:Herdsman`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],[{"->":`.^.b`},{b:[`
`,`^My lord! I took you for one of the suitors. This boar’s for them. They want our fattest, every day. `,`#`,`^speaker:Herdsman`,`/#`,`
`,`^You’re not one of them, are you? Then go up to Eumaeus. If they ask me, I met no one. `,`#`,`^speaker:Herdsman`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],well:[`ev`,!0,`/ev`,{"VAR=":`met_woman`,re:!0},`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^You’ve come a long way, old man. Drink. Nobody pays for water here. `,`#`,`^aside:Woman at the well`,`/#`,`
`,{"->":`well.9`},null]}],[{"->":`.^.b`},{b:[`
`,`^My lord. The jars are empty. Your friends had the last of the oil. `,`#`,`^aside:Woman at the well`,`/#`,`
`,{"->":`well.9`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],goat_boy:[`ev`,!0,`/ev`,{"VAR=":`met_boy`,re:!0},`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^Mind the brown one, grandfather. He butts. `,`#`,`^aside:Goat boy`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],[{"->":`.^.b`},{b:[`
`,`^They’re all we have left! You took the others! `,`#`,`^aside:Goat boy`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],dogs:[[`ev`,!0,`/ev`,{"VAR=":`met_dogs`,re:!0},`^Four dogs rush out barking. `,`#`,`^speaker:The farm`,`/#`,`
`,`ev`,`str`,`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`^Crouch & drop staff`,{"->":`dogs.0.16`},null]}],[{"->":`.^.b`},{b:[`^Crouch low`,{"->":`dogs.0.16`},null]}],`nop`,`/str`,`/ev`,{"*":`.^.c-0`,flg:4},`ev`,`str`,`^Call for help`,`/str`,`/ev`,{"*":`.^.c-1`,flg:4},{"c-0":[`
`,{"->":`.^.^.g-0`},null],"c-1":[`
`,`ev`,!0,`/ev`,{"VAR=":`called`,re:!0},{"->":`.^.^.g-0`},null],"g-0":[`ev`,`void`,`/ev`,`->->`,null]}],null],gate:[`ev`,{"VAR?":`called`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^Back! Away with you! Lucky I heard you shout, `,`ev`,{"f()":`stranger`},`out`,`/ev`,`^. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`gate.5`},null]}],[{"->":`.^.b`},{b:[`
`,`^Back! Away with you! Quick thinking, `,`ev`,{"f()":`stranger`},`out`,`/ev`,`^. They nearly tore you to pieces. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`gate.5`},null]}],`nop`,`
`,`ev`,{"VAR?":`met_boy`},{"VAR?":`disguised`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^The goat boy ran in here shouting that a suitor was coming. You don’t talk like one. There’s bread for you. Zeus watches over strangers. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`gate.15`},null]}],[{"->":`.^.b`},{b:[`
`,`^The suitors eat my master’s pigs. Still, there’s bread for you. Zeus watches over strangers. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`gate.15`},null]}],`nop`,`
`,[`ev`,{"VAR?":`disguised`},`!`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`^For a moment there, I nearly called you by his name. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`gate.20`},null]}],[`ev`,{"VAR?":`watched`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`^You’re looking at the empty stool. It’s his. Twenty years, and I still set a place for him. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`gate.20`},null]}],[{"->":`.^.b`},{b:[`
`,`^Twenty years, and I still set a place for him. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`gate.20`},null]}],`nop`,`
`,`ev`,!0,`/ev`,{"VAR=":`welcomed`,re:!0},`^Look round, if you like. When you’re tired, there’s room by my fire. `,`#`,`^aside:Eumaeus`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],stranger:[`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^old man`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.4`},null]}],`nop`,`
`,`ev`,`str`,`^stranger`,`/str`,`/ev`,`~ret`,null],wary:[`ev`,{"VAR?":`pressed`},{"VAR?":`apologised`},`!`,`&&`,`/ev`,`~ret`,null],can_prove:[`ev`,{"VAR?":`earshot`},`!`,{"VAR?":`claim`},`str`,`^known`,`/str`,`!=`,`&&`,{"f()":`wary`},`!`,`&&`,{"VAR?":`disguised`},`!`,{"VAR?":`observed`},`||`,{"VAR?":`weaving`},`||`,`&&`,`/ev`,`~ret`,`
`,null],to_say:[`ev`,{"VAR?":`claim`},`str`,`^known`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,{"->":`to_say.8`},null]}],`nop`,`
`,`ev`,{"VAR?":`claim`},`str`,`^none`,`/str`,`==`,{"VAR?":`tale`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^anywhere`,`/str`,`/ev`,`~ret`,{"->":`to_say.21`},null]}],`nop`,`
`,`ev`,{"VAR?":`claim`},`str`,`^none`,`/str`,`==`,{"f()":`wary`},`!`,{"VAR?":`disguised`},`!`,{"VAR?":`observed`},`||`,{"VAR?":`weaving`},`||`,`&&`,`||`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^apart`,`/str`,`/ev`,`~ret`,{"->":`to_say.41`},null]}],`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],farmer:[[[`ev`,{"VAR?":`earshot`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`^Mind your words. That lad carries every story to town. Now, who are you, `,`ev`,{"f()":`stranger`},`out`,`/ev`,`^? `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.4`},null]}],[`ev`,{"VAR?":`claim`},`str`,`^doubted`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`^No one can hear us now. My king had a scar on his leg, from a boar. A name isn’t enough. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.4`},null]}],[`ev`,{"VAR?":`tale`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`^No one can hear us now. Was there more to that story of yours? `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.4`},null]}],[{"->":`.^.b`},{b:[`
`,`^No one can hear us now. So, who are you, `,`ev`,{"f()":`stranger`},`out`,`/ev`,`^? `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.4`},null]}],`nop`,`
`,`ev`,`str`,`^Tell him I’m from Crete`,`/str`,{"VAR?":`tale`},`!`,{"VAR?":`claim`},`str`,`^none`,`/str`,`==`,`&&`,`/ev`,{"*":`.^.c-0`,flg:5},`ev`,`str`,`^Show him my scar`,`/str`,{"f()":`can_prove`},`/ev`,{"*":`.^.c-1`,flg:5},`ev`,`str`,`^Tell him my name`,`/str`,{"VAR?":`claim`},`str`,`^none`,`/str`,`==`,{"f()":`can_prove`},`!`,`&&`,`/ev`,{"*":`.^.c-2`,flg:5},`ev`,`str`,`^Ask to talk somewhere else`,`/str`,{"VAR?":`earshot`},{"VAR?":`apart`},`!`,`&&`,`/ev`,{"*":`.^.c-3`,flg:5},`ev`,`str`,`ev`,{"VAR?":`tale`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`^Keep my secret`,{"->":`.^.^.^.58`},null]}],[{"->":`.^.b`},{b:[`^Say nothing`,{"->":`.^.^.^.58`},null]}],`nop`,`/str`,`/ev`,{"*":`.^.c-4`,flg:4},{"c-0":[`
`,`ev`,!0,`/ev`,{"VAR=":`tale`,re:!0},`^I’m a Cretan. I fought at Troy, and I’ve heard that your king is alive. `,`#`,`^speaker:Odysseus`,`/#`,`
`,`^Every wanderer tells me that, and hopes for a cloak. Eat. You owe me no stories. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.g-0`},null],"c-1":[`
`,{"->t->":`show_scar`},{"->":`.^.^.g-0`},null],"c-2":[`
`,{"->t->":`give_name`},{"->":`.^.^.g-0`},null],"c-3":[`
`,`ev`,!0,`/ev`,{"VAR=":`apart`,re:!0},`^Under the big tree, then. I have to see to the old sow. The lad never goes near her. `,`#`,`^aside:Eumaeus`,`/#`,`
`,{"->":`.^.^.g-0`},null],"c-4":[`
`,{"->":`.^.^.g-0`},null],"g-0":[`ev`,`void`,`/ev`,`->->`,null]}],null],give_name:[`^I’m Odysseus. I’ve come home. `,`#`,`^speaker:Odysseus`,`/#`,`
`,`ev`,`str`,`^doubted`,`/str`,`/ev`,{"VAR=":`claim`,re:!0},`ev`,{"VAR?":`suspicion`},1,`+`,{"VAR=":`suspicion`,re:!0},`/ev`,`ev`,{"VAR?":`earshot`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^overheard`,`/str`,`/ev`,{"VAR=":`word`,re:!0},`^Another one! I’ve fed too many false kings. Eat your bread, and leave my master’s name alone. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,`^The king? He says he’s the king! Wait till they hear this in town! `,`#`,`^aside:Farmhand`,`/#`,`
`,`^There he goes. The whole town will have it by morning. `,`#`,`^aside:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.22`},null]}],[{"->":`.^.b`},{b:[`
`,`^I’ve fed too many men who told me that. Leave my master’s name alone. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.22`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],show_scar:[`^Look at my leg. A boar gave me that when I was a boy. `,`#`,`^speaker:Odysseus`,`/#`,`
`,`ev`,{"VAR?":`claim`},`str`,`^doubted`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,0,{"VAR?":`suspicion`},1,`-`,`MAX`,`/ev`,{"VAR=":`suspicion`,re:!0},`
`,{"->":`.^.^.^.13`},null]}],`nop`,`
`,`ev`,`str`,`^known`,`/str`,`/ev`,{"VAR=":`claim`,re:!0},`^My king. And my dogs nearly had you! `,`#`,`^speaker:Eumaeus`,`/#`,`
`,`^I won’t tell a soul. But your son must hear it from you, not from me. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],prayer:[`ev`,!0,`/ev`,{"VAR=":`observed`,re:!0},`ev`,{"VAR?":`claim`},`str`,`^known`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^Zeus, you’ve brought him home. Now bring his boy home safe. `,`#`,`^aside:Eumaeus`,`/#`,`
`,{"->":`prayer.13`},null]}],[{"->":`.^.b`},{b:[`
`,`^The first piece is for the gods. Zeus, send my master home. `,`#`,`^aside:Eumaeus`,`/#`,`
`,`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^He means it. If we were alone, he might believe my scar. `,`#`,`^sight`,`/#`,`
`,{"->":`.^.^.^.11`},null]}],[{"->":`.^.b`},{b:[`
`,`^He means it. Twenty years, and he still asks. `,`#`,`^sight`,`/#`,`
`,{"->":`.^.^.^.11`},null]}],`nop`,`
`,{"->":`prayer.13`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],fire:[[`ev`,{"f()":`wary`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`^There’s room at my fire. But I keep the queen’s business to myself. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`fire.4`},null]}],[`ev`,{"VAR?":`claim`},`str`,`^known`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`^Sit down, my king. If the lad asks, you’re a traveller with cold feet. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`fire.4`},null]}],[`ev`,{"VAR?":`sat`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`^There’s always room. The nights are cold up here. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`fire.4`},null]}],[{"->":`.^.b`},{b:[`
`,`^Sit down. My master used to sit there. His wife still keeps his place, too. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`fire.4`},null]}],`nop`,`
`,`ev`,!0,`/ev`,{"VAR=":`sat`,re:!0},{"->t->":`by_the_fire`},`ev`,`void`,`/ev`,`->->`,null],by_the_fire:[[`ev`,`str`,`^Ask about Penelope`,`/str`,{"VAR?":`weaving`},`!`,{"f()":`wary`},`!`,`&&`,`/ev`,{"*":`.^.c-0`,flg:5},`ev`,`str`,`^Ask who is loyal to her`,`/str`,{"VAR?":`pressed`},`!`,{"VAR?":`claim`},`str`,`^known`,`/str`,`!=`,`&&`,`/ev`,{"*":`.^.c-1`,flg:5},`ev`,`str`,`^Say I’m sorry`,`/str`,{"f()":`wary`},`/ev`,{"*":`.^.c-2`,flg:5},`ev`,`str`,`^Stay here for the night`,`/str`,`/ev`,{"*":`.^.c-3`,flg:4},`ev`,`str`,`^Get up again`,`/str`,`/ev`,{"*":`.^.c-4`,flg:4},{"c-0":[`
`,`ev`,!0,`/ev`,{"VAR=":`weaving`,re:!0},`^She told them she’d marry once her weaving was done. Every night she undid it. It fooled them for three years. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^`},{"->":`.^.^.g-0`},null],"c-1":[`
`,`ev`,!0,`/ev`,{"VAR=":`pressed`,re:!0},`ev`,{"VAR?":`suspicion`},1,`+`,{"VAR=":`suspicion`,re:!0},`/ev`,`^Who sent you to ask me that? I’ll give you bread, but I won’t give you names. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^`},{"->":`.^.^.g-0`},null],"c-2":[`
`,`ev`,!0,`/ev`,{"VAR=":`apologised`,re:!0},`ev`,0,{"VAR?":`suspicion`},1,`-`,`MAX`,`/ev`,{"VAR=":`suspicion`,re:!0},`
`,`^We’ve both had hard years. Let’s say no more about it. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^`},{"->":`.^.^.g-0`},null],"c-3":[`
`,`ev`,!0,`/ev`,{"VAR=":`staying`,re:!0},{"->":`.^.^.g-0`},null],"c-4":[`
`,{"->":`.^.^.g-0`},null],"g-0":[`ev`,`void`,`/ev`,`->->`,null]}],null],farmhand:[`ev`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,{"->t->":`to_town`},{"->":`.^.^.^.9`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,!0,`/ev`,{"VAR=":`heard`,re:!0},`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^Heard the news, grandfather? The suitors sent a ship out. They mean to kill the prince on his way home. `,`#`,`^speaker:Farmhand`,`/#`,`
`,{"->":`.^.^.^.10`},null]}],[{"->":`.^.b`},{b:[`
`,`^You’ll know more than I do, my lord. Your friends sent a ship out to catch the prince on his way home. `,`#`,`^speaker:Farmhand`,`/#`,`
`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,`ev`,{"VAR?":`saw_ship`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^The ship under the headland. So that’s who she’s waiting for. `,`#`,`^sight`,`/#`,`
`,{"->":`.^.^.^.17`},null]}],[{"->":`.^.b`},{b:[`
`,`^My son. And Athena has gone to fetch him. `,`#`,`^sight`,`/#`,`
`,{"->":`.^.^.^.17`},null]}],`nop`,`
`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],to_town:[[`^They’ll give me supper for this! The king, up at the pig farm! `,`#`,`^speaker:Farmhand`,`/#`,`
`,`ev`,`str`,`^Give him my silver to keep quiet`,`/str`,`/ev`,{"*":`.^.c-0`,flg:4},`ev`,`str`,`^Let him go`,`/str`,`/ev`,{"*":`.^.c-1`,flg:4},{"c-0":[`
`,`ev`,`str`,`^stopped`,`/str`,`/ev`,{"VAR=":`word`,re:!0},`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^For me? Then all I saw was an old beggar. I’ll go back up. `,`#`,`^speaker:Farmhand`,`/#`,`
`,{"->":`.^.^.^.12`},null]}],[{"->":`.^.b`},{b:[`
`,`^For me? Then all I saw was a traveller. I’ll go back up. `,`#`,`^speaker:Farmhand`,`/#`,`
`,{"->":`.^.^.^.12`},null]}],`nop`,`
`,{"->":`.^.^.g-0`},null],"c-1":[`
`,`ev`,`str`,`^spread`,`/str`,`/ev`,{"VAR=":`word`,re:!0},`^I’ll be there before dark! `,`#`,`^aside:Farmhand`,`/#`,`
`,{"->":`.^.^.g-0`},null],"g-0":[`ev`,`void`,`/ev`,`->->`,null]}],null],night:[`ev`,{"VAR?":`claim`},`str`,`^known`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^I have no bed fit for a king. Take my thick cloak, at least. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,`^Call me `,`ev`,{"f()":`stranger`},`out`,`/ev`,`^, as you did this morning. But I’ll take the cloak. `,`#`,`^speaker:Odysseus`,`/#`,`
`,{"->":`night.9`},null]}],[{"->":`.^.b`},{b:[`
`,`^One cold night outside Troy I had no cloak. Odysseus sent a man running to the ships, and I slept in the cloak he left behind. `,`#`,`^speaker:Odysseus`,`/#`,`
`,`^That’s a clever way to ask. Here, take mine for the night. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`night.9`},null]}],`nop`,`
`,`^He’s gone out to sleep beside the pigs, in the wind. No one told him to. `,`#`,`^sight`,`/#`,`
`,`ev`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^spread`,`/str`,`/ev`,{"VAR=":`word`,re:!0},{"->":`night.24`},null]}],`nop`,`
`,`ev`,!1,`/ev`,{"VAR=":`staying`,re:!0},`ev`,!0,`/ev`,{"VAR=":`slept`,re:!0},`ev`,`void`,`/ev`,`->->`,null],doubtful:[`ev`,{"VAR?":`suspicion`},0,`>`,{"VAR?":`word`},`str`,`^spread`,`/str`,`==`,`||`,`/ev`,`~ret`,null],too_far:[`ev`,{"VAR?":`suspicion`},2,`>=`,{"VAR?":`confided`},`!`,`&&`,`/ev`,`~ret`,null],ending:[`ev`,{"VAR?":`word`},`str`,`^spread`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^rumour`,`/str`,`/ev`,`~ret`,{"->":`ending.8`},null]}],`nop`,`
`,`ev`,{"VAR?":`suspicion`},0,`>`,{"VAR?":`confided`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^uneasy`,`/str`,`/ev`,`~ret`,{"->":`ending.19`},null]}],`nop`,`
`,`ev`,{"VAR?":`claim`},`str`,`^known`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^household`,`/str`,`/ev`,`~ret`,{"->":`ending.29`},null]}],`nop`,`
`,`ev`,`str`,`^secret`,`/str`,`/ev`,`~ret`,null],voyage:[`^Before dawn, Telemachus’s ship slips past the suitors with no lamp lit. `,`#`,`^sight`,`/#`,`
`,`^Put me ashore here. Then take the ship on to town. `,`#`,`^aside:Telemachus`,`/#`,`
`,`^I’ll go up to Eumaeus first. Don’t tell anyone where I am. `,`#`,`^aside:Telemachus`,`/#`,`
`,`ev`,`str`,`^ashore`,`/str`,`/ev`,{"VAR=":`son`,re:!0},`ev`,`void`,`/ev`,`->->`,null],morning:[`ev`,{"VAR?":`claim`},`str`,`^known`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^You’re awake, my king. There’s bread, and the fire’s lit. `,`#`,`^aside:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],[{"->":`.^.b`},{b:[`
`,`^You’re awake, `,`ev`,{"f()":`stranger`},`out`,`/ev`,`^. There’s bread, and the fire’s lit. `,`#`,`^aside:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],passing:[`ev`,!0,`/ev`,{"VAR=":`passed`,re:!0},`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^Good morning, grandfather. Is Eumaeus up yet? `,`#`,`^aside:Telemachus`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],[{"->":`.^.b`},{b:[`
`,`^Good morning, stranger. You look as if you’ve come a long way. `,`#`,`^aside:Telemachus`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,`^My son. He was a baby when I left. `,`#`,`^sight`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],footsteps:[`^Footsteps, and not one dog is barking. It must be a friend. `,`#`,`^sight`,`/#`,`
`,`^Telemachus! My dear boy, you’re alive! Let me look at you. `,`#`,`^aside:Eumaeus`,`/#`,`
`,`^I came to you first. Is my mother still holding out? `,`#`,`^aside:Telemachus`,`/#`,`
`,`ev`,`str`,`^greeted`,`/str`,`/ev`,{"VAR=":`son`,re:!0},`ev`,`void`,`/ev`,`->->`,null],message:[[`ev`,{"f()":`doubtful`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^Stay where you are, stranger. What do you want here? `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.5`},null]}],[{"->":`.^.b`},{b:[`
`,`^Don’t get up, stranger. I’ll find another seat. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.5`},null]}],`nop`,`
`,[`ev`,{"VAR?":`claim`},`str`,`^known`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`^He’s a friend of this house, my boy. You can trust him. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.11`},null]}],[`ev`,{"VAR?":`word`},`str`,`^spread`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`^He says he’s your father. The farmhand has taken that story to town, and the suitors will hear it. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.11`},null]}],[`ev`,{"VAR?":`suspicion`},0,`>`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`^Be careful, my boy. He asks too many questions. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.11`},null]}],[{"->":`.^.b`},{b:[`
`,`^He’s my guest, and he has nothing. I leave him in your care. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.11`},null]}],`nop`,`
`,`ev`,`str`,`^alone`,`/str`,`/ev`,{"VAR=":`son`,re:!0},`^Go down to my mother, Eumaeus. Tell her I’m safe, and tell no one else. `,`#`,`^speaker:Telemachus`,`/#`,`
`,`ev`,`str`,`^Tell him about the ship and the weaving`,`/str`,{"VAR?":`heard`},{"VAR?":`weaving`},`&&`,`/ev`,{"*":`.^.c-0`,flg:5},`ev`,`str`,`^Warn him about the suitors’ ship`,`/str`,{"VAR?":`heard`},{"VAR?":`weaving`},`!`,`&&`,`/ev`,{"*":`.^.c-1`,flg:5},`ev`,`str`,`^Tell him about the weaving`,`/str`,{"VAR?":`weaving`},{"VAR?":`heard`},`!`,`&&`,`/ev`,{"*":`.^.c-2`,flg:5},`ev`,`str`,`^Say nothing`,`/str`,`/ev`,{"*":`.^.c-3`,flg:4},{"c-0":[`
`,`ev`,!0,`/ev`,{"VAR=":`confided`,re:!0},`^The suitors have a ship out there, waiting to kill you. Your mother undid her weaving for three years to protect you. `,`#`,`^speaker:Odysseus`,`/#`,`
`,{"->":`.^.^.g-0`},null],"c-1":[`
`,`ev`,!0,`/ev`,{"VAR=":`confided`,re:!0},`^The suitors have a ship out there, waiting to kill you. Don’t let them catch you on the road. `,`#`,`^speaker:Odysseus`,`/#`,`
`,{"->":`.^.^.g-0`},null],"c-2":[`
`,`ev`,!0,`/ev`,{"VAR=":`confided`,re:!0},`^Your mother undid her weaving every night for three years. She did it to protect you. `,`#`,`^speaker:Odysseus`,`/#`,`
`,{"->":`.^.^.g-0`},null],"c-3":[`
`,{"->":`.^.^.g-0`},null],"g-0":[`ev`,{"VAR?":`confided`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^You listen well, for a stranger. Perhaps I was wrong about you. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.4`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null]}],null],visit:[[`^Your son can’t see me. The dogs can. Look at them. `,`#`,`^speaker:Athena`,`/#`,`
`,`ev`,{"f()":`too_far`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^He won’t stay alone with you. You gave them too many reasons to doubt you. He’s leaving for town. `,`#`,`^speaker:Athena`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,[`ev`,{"VAR?":`disguised`},`!`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`^It’s time. Tell him who you are, or let him go. `,`#`,`^speaker:Athena`,`/#`,`
`,{"->":`.^.^.^.14`},null]}],[`ev`,{"f()":`doubtful`},{"VAR?":`confided`},`!`,`&&`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`^He’s wary of you, and he won’t stay long. Let him see your own face now, or let him go. `,`#`,`^speaker:Athena`,`/#`,`
`,{"->":`.^.^.^.14`},null]}],[{"->":`.^.b`},{b:[`
`,`^It’s time. Let him see his father, or let him go. `,`#`,`^speaker:Athena`,`/#`,`
`,{"->":`.^.^.^.14`},null]}],`nop`,`
`,`ev`,`str`,`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`^Give me back my own face`,{"->":`.^.^.^.23`},null]}],[{"->":`.^.b`},{b:[`^I’ll tell him`,{"->":`.^.^.^.23`},null]}],`nop`,`/str`,`/ev`,{"*":`.^.c-0`,flg:4},`ev`,`str`,`^Let him go`,`/str`,`/ev`,{"*":`.^.c-1`,flg:4},{"c-0":[`
`,`ev`,`str`,`^chosen`,`/str`,`/ev`,{"VAR=":`son`,re:!0},`ev`,!0,`/ev`,{"VAR=":`shown`,re:!0},`^Then go to him. When you fight them, I’ll be there. `,`#`,`^aside:Athena`,`/#`,`
`,{"->":`.^.^.g-0`},null],"c-1":[`
`,`^Then you’ll have to find him again, in a house full of enemies. `,`#`,`^aside:Athena`,`/#`,`
`,{"->":`.^.^.g-0`},null],"g-0":[`ev`,`void`,`/ev`,`->->`,null]}],null],leaves:[`ev`,`str`,`^gone`,`/str`,`/ev`,{"VAR=":`son`,re:!0},`^Tell Eumaeus I’ve gone on ahead. `,`#`,`^aside:Telemachus`,`/#`,`
`,`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^I let him go, and he never knew me. Now I’ll have to find him in my own house. `,`#`,`^sight`,`/#`,`
`,{"->":`leaves.16`},null]}],[{"->":`.^.b`},{b:[`
`,`^I let him go, and he never knew me. I’ll need a beggar’s face to follow him. `,`#`,`^sight`,`/#`,`
`,`ev`,!0,`/ev`,{"VAR=":`aged`,re:!0},{"->":`leaves.16`},null]}],`nop`,`
`,`ev`,`str`,`^missed`,`/str`,`/ev`,{"VAR=":`ended`,re:!0},`ev`,`void`,`/ev`,`->->`,null],reveal:[`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"f()":`doubtful`},{"VAR?":`confided`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^Eumaeus warned me about you. An old man one moment, and now this! What are you? `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],[{"->":`.^.b`},{b:[`
`,`^Your clothes, your face … You weren’t like this before. You must be a god! `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,`^I’m no god. I’m your father. I’m the one you’ve been grieving for. `,`#`,`^speaker:Odysseus`,`/#`,`
`,`^No man can change like that. Some spirit is playing with me, to hurt me more. `,`#`,`^speaker:Telemachus`,`/#`,`
`,`^Athena made me old, and she made me young again. No other Odysseus is coming, Telemachus. I’m here. `,`#`,`^speaker:Odysseus`,`/#`,`
`,{"->":`reveal.5`},null]}],[{"->":`.^.b`},{b:[`
`,`^Why do you look at me like that? `,`#`,`^speaker:Telemachus`,`/#`,`
`,`^When I left, I could carry you on one arm. I’m your father. `,`#`,`^speaker:Odysseus`,`/#`,`
`,`^Men have promised me that all my life. Why should I believe you? `,`#`,`^speaker:Telemachus`,`/#`,`
`,`^Look at me. You have my eyes. Your mother said so the day you were born. `,`#`,`^speaker:Odysseus`,`/#`,`
`,{"->":`reveal.5`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],embrace:[`^Neither of us can speak. Twenty years, and here he is. `,`#`,`^sight`,`/#`,`
`,`^There are more than a hundred of them, Father. How can two of us fight so many? `,`#`,`^speaker:Telemachus`,`/#`,`
`,`^With Athena and Zeus beside us. Go home tomorrow. I’ll come after you, as a beggar. `,`#`,`^speaker:Odysseus`,`/#`,`
`,`ev`,{"f()":`ending`},`/ev`,[`du`,`ev`,`str`,`^household`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`^Eumaeus can let you in by the servants’ door. The three of us will keep the secret. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.22`},null]}],[`du`,`ev`,`str`,`^rumour`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`^Your name is already on its way to town. They’ll watch the gate. I’ll look for another way in. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.22`},null]}],[`du`,`ev`,`str`,`^uneasy`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`^You took too many risks here, Father. I won’t bring Eumaeus into this. You’ll have to come in alone. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.22`},null]}],[{"->":`.^.b`},{b:[`pop`,`
`,`^Then not even Mother can know. We’ll keep it between us. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.22`},null]}],`nop`,`
`,`ev`,`str`,`^known`,`/str`,`/ev`,{"VAR=":`son`,re:!0},`ev`,!0,`/ev`,{"VAR=":`aged`,re:!0},`ev`,`void`,`/ev`,`->->`,null],homeward:[`^Evening. Athena has made me old before Eumaeus can see me. `,`#`,`^sight`,`/#`,`
`,`^The queen knows you’re safe, my boy. But I saw a ship come in, full of spears. The suitors are back. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,`ev`,{"f()":`ending`},`/ev`,[`du`,`ev`,`str`,`^household`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`^Then watch the servants’ door for us tomorrow, old friend. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.17`},null]}],[`du`,`ev`,`str`,`^rumour`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`^Then keep our guest away from the main gate. Word travels fast. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.17`},null]}],[`du`,`ev`,`str`,`^uneasy`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`^I’ll go on ahead in the morning. Our guest can find his own way. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.17`},null]}],[{"->":`.^.b`},{b:[`pop`,`
`,`^I’ll go on ahead in the morning. Bring our guest down to town after me. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.17`},null]}],`nop`,`
`,`ev`,{"f()":`ending`},`/ev`,{"VAR=":`ended`,re:!0},`
`,`ev`,`void`,`/ev`,`->->`,null],east_road:[[`ev`,{"VAR?":`son`},`str`,`^`,`/str`,`==`,{"VAR?":`son`},`str`,`^ashore`,`/str`,`==`,`||`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^That’s the road to town. If I go now, I won’t be here when my son comes. `,`#`,`^speaker:Odysseus`,`/#`,`
`,{"->":`.^.^.^.15`},null]}],[{"->":`.^.b`},{b:[`
`,`^That’s the road to town. If I go now, my son won’t know who I was. `,`#`,`^speaker:Odysseus`,`/#`,`
`,{"->":`.^.^.^.15`},null]}],`nop`,`
`,`ev`,`str`,`^Go to town alone`,`/str`,`/ev`,{"*":`.^.c-0`,flg:4},`ev`,`str`,`^Go back to the farm`,`/str`,`/ev`,{"*":`.^.c-1`,flg:4},{"c-0":[`
`,`ev`,!0,`/ev`,{"VAR=":`early`,re:!0},`ev`,`str`,`^gone`,`/str`,`/ev`,{"VAR=":`son`,re:!0},`ev`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^spread`,`/str`,`/ev`,{"VAR=":`word`,re:!0},{"->":`.^.^.^.19`},null]}],`nop`,`
`,`ev`,`str`,`^missed`,`/str`,`/ev`,{"VAR=":`ended`,re:!0},`^Then I’ll look for him in my own house, with the suitors watching. `,`#`,`^sight`,`/#`,`
`,{"->":`.^.^.g-0`},null],"c-1":[`
`,{"->":`.^.^.g-0`},null],"g-0":[`ev`,`void`,`/ev`,`->->`,null]}],null],ending_card:[`ev`,{"VAR?":`ended`},`/ev`,[`du`,`ev`,`str`,`^secret`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^The secret reunion / Your son will go ahead. Eumaeus will bring a beggar to the palace. Only Telemachus knows who the beggar is.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,`str`,`^household`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^A trusted household / Eumaeus and Telemachus both know you. The servants’ door will be open, with a friend beside it.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,`str`,`^uneasy`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^An uneasy alliance / Your son believes you, but he doesn’t trust your judgement. You’ll have to get into the palace alone.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,`str`,`^rumour`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^A dangerous rumour / The farmhand took your name to town, and the suitors are watching the gate. Your son will have to find you another way in.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,`str`,`^missed`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`early`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^A missed reunion / You took the road to town alone. Your son came to the farm and found only a story about you.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^A missed reunion / Telemachus has gone to town without knowing his father. You’ll have to find another way to speak to him.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],the_shore:[[`^You wake beside a chest of gold. Mist on every side. A shepherd stands near the water.`,`
`,`ev`,`str`,`^Go to the shepherd`,`/str`,`/ev`,{"*":`.^.c-0`,flg:4},`ev`,`str`,`^Look for a way up`,`/str`,`/ev`,{"*":`.^.c-1`,flg:4},{"c-0":[`
`,{"->t->":`shepherd`},{"->":`beach`},null],"c-1":[`
`,{"->t->":`lost_in_mist`},{"->":`.^.^.^`},null]}],null],beach:[[`ev`,`str`,`^Carry the gifts to the cave`,`/str`,{"VAR?":`gifts_hidden`},`!`,`/ev`,{"*":`.^.c-0`,flg:5},`ev`,`str`,`^Look round the cave`,`/str`,{"VAR?":`saw_cave`},`!`,`/ev`,{"*":`.^.c-1`,flg:5},`ev`,`str`,`^Go to Athena`,`/str`,{"VAR?":`advised`},`!`,`/ev`,{"*":`.^.c-2`,flg:5},`ev`,`str`,`^Climb`,`/str`,`/ev`,{"*":`.^.c-3`,flg:4},{"c-0":[`
`,{"->t->":`gifts`},{"->":`beach`},null],"c-1":[`
`,{"->t->":`cave`},{"->":`beach`},null],"c-2":[`
`,{"->t->":`athena`},{"->":`beach`},null],"c-3":[`
`,{"->t->":`leave_beach`},{"->":`hill`},null]}],null],hill:[[`^The road bends away to the right. A goat path goes straight up.`,`
`,`ev`,`str`,`^Take the road`,`/str`,`/ev`,{"*":`.^.c-0`,flg:4},`ev`,`str`,`^Take the goat path`,`/str`,`/ev`,{"*":`.^.c-1`,flg:4},{"c-0":[`
`,`ev`,`str`,`^road`,`/str`,`/ev`,{"VAR=":`way`,re:!0},{"->":`road`},null],"c-1":[`
`,`ev`,`str`,`^goat`,`/str`,`/ev`,{"VAR=":`way`,re:!0},{"->":`goat_path`},null]}],null],road:[[`ev`,`str`,`^Turn off to the spring`,`/str`,{"VAR?":`saw_face`},`!`,`/ev`,{"*":`.^.c-0`,flg:5},`ev`,`str`,`^Stop at the well`,`/str`,{"VAR?":`met_woman`},`!`,`/ev`,{"*":`.^.c-1`,flg:5},`ev`,`str`,`^Speak to the man driving a boar`,`/str`,{"VAR?":`met_herdsman`},`!`,`/ev`,{"*":`.^.c-2`,flg:5},`ev`,`str`,`^Look along the road to town`,`/str`,{"VAR?":`saw_town`},`!`,`/ev`,{"*":`.^.c-3`,flg:5},`ev`,`str`,`^Go on to the farm`,`/str`,`/ev`,{"*":`.^.c-4`,flg:4},{"c-0":[`
`,{"->t->":`spring`},{"->":`road`},null],"c-1":[`
`,{"->t->":`well`},{"->":`road`},null],"c-2":[`
`,{"->t->":`herdsman`},{"->":`road`},null],"c-3":[`
`,{"->t->":`town_road`},{"->":`road`},null],"c-4":[`
`,{"->":`farm`},null]}],null],goat_path:[[`ev`,`str`,`^Pass the boy with the goats`,`/str`,{"VAR?":`met_boy`},`!`,`/ev`,{"*":`.^.c-0`,flg:5},`ev`,`str`,`^Walk out on the headland`,`/str`,{"VAR?":`saw_ship`},`!`,`/ev`,{"*":`.^.c-1`,flg:5},`ev`,`str`,`^Stop on the ledge above the yard`,`/str`,{"VAR?":`watched`},`!`,`/ev`,{"*":`.^.c-2`,flg:5},`ev`,`str`,`^Go down to the farm`,`/str`,`/ev`,{"*":`.^.c-3`,flg:4},{"c-0":[`
`,{"->t->":`goat_boy`},{"->":`.^.^.^`},null],"c-1":[`
`,{"->t->":`headland`},{"->":`.^.^.^`},null],"c-2":[`
`,{"->t->":`ledge`},{"->":`.^.^.^`},null],"c-3":[`
`,{"->":`farm`},null]}],null],farm:[{"->t->":`dogs`},{"->t->":`gate`},{"->":`yard`},null],yard:[[`ev`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`!=`,{"VAR?":`word`},`str`,`^spread`,`/str`,`!=`,`&&`,{"VAR?":`slept`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`^The farmhand sits mending a basket. Eumaeus goes to and fro between the pens, the fire and the big tree.`,`
`,{"->":`yard.0.17`},null]}],`nop`,`
`,`ev`,`str`,`^Speak to Eumaeus by the pens`,`/str`,{"f()":`to_say`},`str`,`^anywhere`,`/str`,`==`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`!=`,`&&`,{"VAR?":`word`},`str`,`^spread`,`/str`,`!=`,`&&`,`/ev`,{"*":`.^.c-0`,flg:5},`ev`,`str`,`^Speak to Eumaeus under the big tree`,`/str`,{"f()":`to_say`},`str`,`^`,`/str`,`!=`,`/ev`,{"*":`.^.c-1`,flg:5},`ev`,`str`,`^Stand near the fire while he eats`,`/str`,{"VAR?":`observed`},`!`,`/ev`,{"*":`.^.c-2`,flg:5},`ev`,`str`,`ev`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`^Go after the farmhand`,{"->":`yard.0.72`},null]}],[{"->":`.^.b`},{b:[`^Speak to the farmhand`,{"->":`yard.0.72`},null]}],`nop`,`/str`,{"VAR?":`heard`},`!`,{"VAR?":`word`},`str`,`^spread`,`/str`,`!=`,`&&`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`==`,`||`,`/ev`,{"*":`.^.c-3`,flg:5},`ev`,`str`,`^Sit by the fire`,`/str`,`/ev`,{"*":`.^.c-4`,flg:4},{"c-0":[`
`,`ev`,!0,`/ev`,{"VAR=":`earshot`,re:!0},{"->t->":`farmer`},{"->":`yard`},null],"c-1":[`
`,`ev`,!1,`/ev`,{"VAR=":`earshot`,re:!0},{"->t->":`farmer`},{"->":`yard`},null],"c-2":[`
`,{"->t->":`prayer`},{"->":`yard`},null],"c-3":[`
`,{"->t->":`farmhand`},{"->":`yard`},null],"c-4":[`
`,{"->t->":`fire`},`ev`,{"VAR?":`staying`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,{"->t->":`night`},{"->":`dawn`},{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`yard`},null]}],null],dawn:[{"->t->":`voyage`},{"->t->":`morning`},{"->t->":`footsteps`},{"->":`before_him`},null],before_him:[[`ev`,`str`,`^Sit down with them by the fire`,`/str`,`/ev`,{"*":`.^.c-0`,flg:4},`ev`,`str`,`^Walk out to the road to town`,`/str`,`/ev`,{"*":`.^.c-1`,flg:4},{"c-0":[`
`,{"->t->":`message`},`ev`,{"f()":`too_far`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,{"->t->":`visit`},{"->t->":`leaves`},{"->":`the_end`},{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->t->":`visit`},`ev`,{"VAR?":`son`},`str`,`^chosen`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,{"->t->":`reveal`},{"->t->":`embrace`},{"->t->":`homeward`},{"->":`the_end`},{"->":`.^.^.^.17`},null]}],`nop`,`
`,{"->t->":`leaves`},{"->":`the_end`},null],"c-1":[`
`,{"->t->":`east_road`},`ev`,{"VAR?":`ended`},`str`,`^missed`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,{"->":`the_end`},{"->":`.^.^.^.10`},null]}],`nop`,`
`,{"->":`.^.^.^`},null]}],null],the_end:[`ev`,{"f()":`ending_card`},`out`,`/ev`,`
`,`end`,null],journal_place:[[`ev`,{"VAR?":`welcomed`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^At Eumaeus’s farm`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.3`},null]}],[`ev`,{"VAR?":`climbed`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^On the hill`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.3`},null]}],[`ev`,{"VAR?":`revealed`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Phorcys Bay`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.3`},null]}],`nop`,`
`,`ev`,`str`,`^An unknown shore`,`/str`,`/ev`,`~ret`,null],journal_face:[[`ev`,{"VAR?":`aged`},{"VAR?":`disguised`},{"VAR?":`shown`},`!`,`&&`,`||`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Odysseus, with an old beggar’s face`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.2`},null]}],[`ev`,{"VAR?":`climbed`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Odysseus, in his own face`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.2`},null]}],`nop`,`
`,`ev`,`str`,`^Odysseus, King of Ithaca`,`/str`,`/ev`,`~ret`,null],journal_thought:[[`ev`,{"VAR?":`ended`},`str`,`^missed`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^My son is somewhere down there, and he doesn’t know I’m alive.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],[`ev`,{"VAR?":`son`},`str`,`^known`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^My son knows me. Now for the others.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],[`ev`,{"VAR?":`son`},`str`,`^chosen`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^What do I say to him, after twenty years?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],[`ev`,{"VAR?":`son`},`str`,`^alone`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He’s a grown man. I missed all of it.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],[`ev`,{"VAR?":`son`},`str`,`^greeted`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He runs to Eumaeus the way he should run to me.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],[`ev`,{"VAR?":`slept`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Athena promised to bring my son home.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],[`ev`,{"VAR?":`claim`},`str`,`^known`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^One man on this island knows me now.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],[`ev`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^That lad has my name, and he’s on his way to town with it.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],[`ev`,{"VAR?":`welcomed`},{"VAR?":`disguised`},`&&`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He feeds a beggar better than they feed on me.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],[`ev`,{"VAR?":`welcomed`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He nearly said my name. How long before someone does?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],[`ev`,{"VAR?":`climbed`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Twenty years. The hill is steeper than I remember.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],[`ev`,{"VAR?":`advised`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Not even Penelope may know.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],[`ev`,{"VAR?":`revealed`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Twenty years away. What has become of my house?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],`nop`,`
`,`ev`,`str`,`^Where have they left me? I know nothing of this shore.`,`/str`,`/ev`,`~ret`,null],journal_line:[{"temp=":`name`},`ev`,{"VAR?":`name`},`/ev`,[`du`,`ev`,`str`,`^shepherd`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^You woke on a shore you didn’t know. A young shepherd told you it was Ithaca. You told him you were a Cretan, and he turned out to be Athena.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^cave`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^You stood in the cave where you once burned offerings to the Nymphs.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^gifts`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`gifts_hidden`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You carried the Phaeacians’ gifts into the cave. Athena shut it with a stone.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^athena`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Athena told you about the suitors in your house. You asked her for a face no one knows, and she made you an old beggar. Then she went to Sparta for your son.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^Athena told you about the suitors in your house. You chose to go in your own face. Then she went to Sparta for your son.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^leave_beach`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`gifts_hidden`},`!`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You left the bay with the gifts still lying on the sand.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^well`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^A woman at the well gave you water, and asked for nothing.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^A woman at the well took you for one of the suitors’ friends.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^goat_boy`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^A boy with goats warned you about the brown one.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^A boy with goats took you for a suitor and ran.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^herdsman`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^One of Eumaeus’s men was driving a boar to the suitors. They want the fattest every day.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^spring`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You saw your new face in the spring.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^You saw your face in the spring, twenty years older.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^headland`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^A ship lay close in under the headland with her sail down.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^town_road`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^You looked along the road to town, and turned back.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^ledge`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^From the ledge you watched Eumaeus lay a place for a man who wasn’t there.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^dogs`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`called`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Four dogs rushed you at the farm. You called for help.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^Four dogs rushed you at the farm. You crouched, and they held off.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^gate`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Eumaeus drove the dogs away and gave you bread. He didn’t know who you were.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^farmer`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`claim`},`str`,`^known`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You showed Eumaeus the scar on your leg. He knows his king.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,`ev`,{"VAR?":`claim`},`str`,`^doubted`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You told Eumaeus your name. He has fed too many false kings to believe it.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.20`},null]}],`nop`,`
`,`ev`,{"VAR?":`tale`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You told Eumaeus you were a Cretan. He has heard too many tales from wanderers.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.26`},null]}],`nop`,`
`,`ev`,`str`,`^Eumaeus asked who you were. You kept it to yourself.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^prayer`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^You heard Eumaeus pray for his master.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^fire`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`weaving`},{"f()":`wary`},`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^By the fire, Eumaeus told you how Penelope undid her weaving every night. Then you asked who was loyal, and he stopped talking.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.8`},null]}],`nop`,`
`,`ev`,{"VAR?":`weaving`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^By the fire, Eumaeus told you how Penelope undid her weaving every night.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.14`},null]}],`nop`,`
`,`ev`,{"f()":`wary`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^By the fire, you asked Eumaeus who was loyal, and he stopped talking.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.20`},null]}],`nop`,`
`,`ev`,`str`,`^You sat by Eumaeus’s fire, where his master used to sit.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^farmhand`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`heard`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The farmhand told you the suitors have a ship waiting for your son.`,`/str`,{"f()":`farmhand_silence`},`+`,`/ev`,`~ret`,`
`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^The farmhand heard your name and ran for the town.`,`/str`,{"f()":`farmhand_silence`},`+`,`/ev`,`~ret`,`
`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^night`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`claim`},`str`,`^known`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You slept by the fire in Eumaeus’s cloak. He slept outside with the pigs.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,`ev`,`str`,`^You told a story about a cold night at Troy, and Eumaeus lent you his cloak. He slept outside with the pigs.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^voyage`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Before dawn, Telemachus’s ship slipped past the suitors. He came ashore in the bay where you woke.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^passing`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^You met your son on the road. He wished you good morning and walked on.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^footsteps`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Telemachus came to the farm, and the dogs ran to meet him. Eumaeus wept over him like a father.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^message`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`confided`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Telemachus sent Eumaeus to tell Penelope he was safe. You told him what you had learnt, and he thought better of you.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^Telemachus sent Eumaeus to tell Penelope he was safe. You were left alone with your son.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^visit`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Athena came into the yard. Only you and the dogs could see her.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^leaves`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Telemachus left for town. You didn’t tell him who you were.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^reveal`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`disguised`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Your son saw you with your own face and took you for a god.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^You told your son who you were. He has heard that promise all his life.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^embrace`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^He believed you. You held each other and wept.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^homeward`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Eumaeus came back at dusk. He had seen the suitors’ ship come in.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],[`du`,`ev`,`str`,`^east_road`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`early`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You took the road to town alone.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^You stood on the road to town, and turned back.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.34`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],farmhand_silence:[`ev`,{"VAR?":`word`},`/ev`,[`du`,`ev`,`str`,`^stopped`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^ You gave him your silver, and he kept your name to himself.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],[`du`,`ev`,`str`,`^spread`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^ By morning the town had your name.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],journal_person:[{"temp=":`i`},`ev`,{"VAR?":`i`},`/ev`,[`du`,`ev`,0,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Penelope / Your wife, Queen of Ithaca`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,1,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,[`ev`,{"VAR?":`son`},`str`,`^known`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Telemachus / Your son. He knows you now.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.4`},null]}],[`ev`,{"VAR?":`son`},`str`,`^`,`/str`,`!=`,{"VAR?":`son`},`str`,`^ashore`,`/str`,`!=`,`&&`,{"VAR?":`early`},`!`,`&&`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Telemachus / Your son. To him, you’re a stranger.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.4`},null]}],`nop`,`
`,`ev`,`str`,`^Telemachus / Your son. He was a baby when you left.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,2,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`revealed`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Athena / The goddess who looks after you`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,3,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`advised`},{"VAR?":`climbed`},`||`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Eumaeus / Your swineherd. He lives up the hill.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.8`},null]}],`nop`,`
`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,4,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`advised`},{"VAR?":`climbed`},`||`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The suitors / Men who want to marry Penelope. They live off your house while you are away.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.8`},null]}],`nop`,`
`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,5,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`met_woman`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The woman at the well / She draws water by the road.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,6,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`met_boy`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The goat boy / He minds the last of the goats.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,7,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`met_herdsman`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The herdsman / One of Eumaeus’s men`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,8,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`heard`},{"VAR?":`word`},`str`,`^quiet`,`/str`,`!=`,`||`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The farmhand / He helps Eumaeus, and tells the town everything he hears.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.12`},null]}],`nop`,`
`,{"->":`.^.^.^.14`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],journal_book:[{"temp=":`i`},`ev`,{"VAR?":`i`},`/ev`,[`du`,`ev`,0,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`climbed`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^13 · The mist lifts / Athena hides Ithaca in mist so that Odysseus does not know his own land. She comes to him as a young shepherd, and he tells her he is a Cretan. They hide his gifts in the cave of the Nymphs. Then she makes him an old beggar and leaves for Sparta. / The mist lifts sooner here. You can climb in your own face, or leave the gifts behind. The fisherman’s hut is invented. / `,`/str`,{"f()":`book_thirteen`},`+`,`/ev`,`~ret`,`
`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,1,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`welcomed`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^14 · The swineherd / Odysseus takes a rough path up through the woods. Four dogs rush him. He sits down and lets go of his stick, and Eumaeus drives them off. Eumaeus feeds him and speaks of the master he misses.`,`/str`,{"f()":`night_in_homer`},`+`,`str`,`^ / The choice of two ways, the woman at the well, the goat boy and the empty stool are invented. The daily boar for the suitors is Homer’s.`,`/str`,`+`,{"f()":`day_we_changed`},`+`,`str`,`^ / `,`/str`,`+`,{"f()":`book_fourteen`},`+`,{"f()":`day_at_the_farm`},`+`,`/ev`,`~ret`,`
`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,2,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`son`},`str`,`^`,`/str`,`!=`,{"VAR?":`son`},`str`,`^ashore`,`/str`,`!=`,`&&`,{"VAR?":`early`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^15 · The ship before dawn / Athena finds Telemachus in Sparta and warns him that the suitors are waiting for him at sea. He sails home by night, lands far from the town, sends his ship on and walks up to the swineherd’s. / His ship comes into the same bay where you woke. In Homer nobody sees it pass. / `,`/str`,{"f()":`book_fifteen`},`+`,`/ev`,`~ret`,`
`,{"->":`.^.^.^.19`},null]}],`nop`,`
`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,3,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`ended`},`str`,`^`,`/str`,`!=`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^16 · Father and son / The dogs run to Telemachus without barking, and Eumaeus kisses him like a lost son. Telemachus sends him to Penelope. Athena comes to the door, and only Odysseus and the dogs see her. She gives him back his own looks. Telemachus takes him for a god, and then they weep together. She makes him a beggar again before Eumaeus returns. / In Homer, Odysseus never lets his son go. Leaving for town alone is invented, and so is the warning you could give him. / `,`/str`,{"f()":`book_sixteen`},`+`,`/ev`,`~ret`,`
`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,{"->":`.^.^.^.9`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],book_thirteen:[[`ev`,{"VAR?":`gifts_hidden`},{"VAR?":`disguised`},`&&`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You hid the gifts and took the beggar’s face, as in Homer.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.3`},null]}],[`ev`,{"VAR?":`gifts_hidden`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You hid the gifts, as in Homer, but kept your own face.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.3`},null]}],[`ev`,{"VAR?":`disguised`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You took the beggar’s face, as in Homer, but left the gifts on the sand.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.3`},null]}],`nop`,`
`,`ev`,`str`,`^You kept your own face and left the gifts on the sand. Homer’s Odysseus does neither.`,`/str`,`/ev`,`~ret`,null],book_fourteen:[`ev`,{"VAR?":`way`},`str`,`^goat`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`called`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You came up the goat path and called for help when the dogs ran at you.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.5`},null]}],`nop`,`
`,`ev`,`str`,`^You came up the goat path and crouched when the dogs ran at you.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.8`},null]}],`nop`,`
`,`ev`,{"VAR?":`called`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You came up by the road and called for help when the dogs ran at you.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.14`},null]}],`nop`,`
`,`ev`,`str`,`^You came up by the road and crouched when the dogs ran at you.`,`/str`,`/ev`,`~ret`,null],night_in_homer:[`ev`,{"VAR?":`slept`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^ Odysseus tells him a long Cretan tale. Eumaeus believes all of it except that his master is alive. At night Odysseus hints that he is cold, with a story about a cloak at Troy. Eumaeus lends him one and goes out to sleep beside the pigs.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.4`},null]}],`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],day_we_changed:[`ev`,{"VAR?":`slept`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^ So is the farmhand. In Homer, Eumaeus only sees the scar in Book 21, just before the fight.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.4`},null]}],`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],day_at_the_farm:[`ev`,{"VAR?":`slept`},`!`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.5`},null]}],`nop`,`
`,`ev`,{"VAR?":`claim`},`/ev`,[`du`,`ev`,`str`,`^known`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^ You trusted Eumaeus with the truth, long before Homer’s Odysseus does.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],[`du`,`ev`,`str`,`^doubted`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^ You told Eumaeus your name, and he didn’t believe you.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],`pop`,`nop`,`
`,`ev`,{"VAR?":`tale`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^ You told him a Cretan tale and kept your secret, as in Homer.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.19`},null]}],`nop`,`
`,`ev`,`str`,`^ You kept your secret, as in Homer.`,`/str`,`/ev`,`~ret`,null],book_fifteen:[`ev`,{"VAR?":`passed`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You met him on the road, and he took you for a stranger.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.4`},null]}],`nop`,`
`,`ev`,`str`,`^You waited for him at the farm, as in Homer.`,`/str`,`/ev`,`~ret`,null],book_sixteen:[[`ev`,{"VAR?":`early`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You went to town alone, before he knew you.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.3`},null]}],[`ev`,{"VAR?":`ended`},`str`,`^missed`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You let him go, and he never knew you.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.3`},null]}],[`ev`,{"VAR?":`disguised`},`/ev`,{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You showed him his father’s face, as in Homer.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.3`},null]}],`nop`,`
`,`ev`,`str`,`^He had seen your own face from the start. You told him whose it was.`,`/str`,`/ev`,`~ret`,null],"global decl":[`ev`,`str`,`^`,`/str`,{"VAR=":`scene`},!1,{"VAR=":`revealed`},!1,{"VAR=":`gifts_hidden`},!1,{"VAR=":`saw_cave`},!1,{"VAR=":`advised`},!1,{"VAR=":`disguised`},!1,{"VAR=":`climbed`},`str`,`^`,`/str`,{"VAR=":`way`},!1,{"VAR=":`saw_face`},!1,{"VAR=":`saw_ship`},!1,{"VAR=":`saw_town`},!1,{"VAR=":`met_herdsman`},!1,{"VAR=":`met_woman`},!1,{"VAR=":`met_boy`},!1,{"VAR=":`watched`},!1,{"VAR=":`met_dogs`},!1,{"VAR=":`called`},!1,{"VAR=":`welcomed`},!1,{"VAR=":`earshot`},!1,{"VAR=":`apart`},!1,{"VAR=":`tale`},`str`,`^none`,`/str`,{"VAR=":`claim`},`str`,`^quiet`,`/str`,{"VAR=":`word`},0,{"VAR=":`suspicion`},!1,{"VAR=":`observed`},!1,{"VAR=":`weaving`},!1,{"VAR=":`pressed`},!1,{"VAR=":`apologised`},!1,{"VAR=":`heard`},!1,{"VAR=":`sat`},!1,{"VAR=":`staying`},!1,{"VAR=":`slept`},`str`,`^`,`/str`,{"VAR=":`son`},!1,{"VAR=":`passed`},!1,{"VAR=":`confided`},!1,{"VAR=":`shown`},!1,{"VAR=":`aged`},!1,{"VAR=":`early`},`str`,`^`,`/str`,{"VAR=":`ended`},`/ev`,`end`,null]}],listDefs:{}},hf={revealed:!1,gifts_hidden:!1,saw_cave:!1,advised:!1,disguised:!1,climbed:!1,way:``,saw_face:!1,saw_ship:!1,saw_town:!1,met_herdsman:!1,met_woman:!1,met_boy:!1,watched:!1,met_dogs:!1,called:!1,welcomed:!1,earshot:!1,apart:!1,tale:!1,claim:`none`,word:`quiet`,suspicion:0,observed:!1,weaving:!1,pressed:!1,apologised:!1,heard:!1,sat:!1,staying:!1,slept:!1,son:``,passed:!1,confided:!1,shown:!1,aged:!1,early:!1,ended:``},gf=new pf(mf),_f=new pf(mf),vf=(e,t)=>{for(let[n,r]of Object.entries(t))e.variablesState.$(n,r)};function yf(e){let t={...e};return(e,...n)=>(vf(gf,t),String(gf.EvaluateFunction(e,n)??``))}var bf=e=>[[`shepherd`,e.revealed],[`cave`,e.saw_cave],[`gifts`,e.gifts_hidden],[`athena`,e.advised],[`leave_beach`,e.climbed],[`well`,e.met_woman],[`town_road`,e.saw_town],[`herdsman`,e.met_herdsman],[`spring`,e.saw_face],[`goat_boy`,e.met_boy],[`headland`,e.saw_ship],[`ledge`,e.watched],[`dogs`,e.met_dogs],[`gate`,e.welcomed]].filter(([,e])=>e).map(([e])=>e);function xf(e,t){let n=_f;n.ResetState();let r=n.variablesState;return vf(n,t),r.$(`scene`,e),n.ChoosePathString(`play`),{next:()=>{let e=``;for(;!e&&n.canContinue;)e=n.Continue()?.trim()??``;for(let e of Object.keys(t))Object.assign(t,{[e]:r.$(e)});if(!e)return;let i=n.currentTags??[],a=e=>i.find(t=>t.startsWith(e+`:`))?.slice(e.length+1),o=a(`speaker`),s=a(`aside`);if(!o&&!s&&!i.includes(`sight`))throw Error(`climb.ink: nobody says "${e}"`);return{kind:o?`speech`:s?`aside`:`sight`,who:o??s??``,words:e,reveals:i.includes(`reveal`),answers:n.canContinue?[]:n.currentChoices.map(e=>e.text)}},answer:e=>n.ChooseChoiceIndex(e)}}var Sf={x:30,z:-4,y:4},Cf={x:43,z:-24,y:9},wf={x:11,z:-40,y:15},Tf=e=>new fa(e.map(([e,t,n])=>new N(e,t,n)),!1,`centripetal`);[Tf([[4,.05,8],[13,.6,9.5],[20,2.6,5],[25,4,.6],[35,4,.4],[44,5.4,-4],[49,7.2,-12],[46,8.8,-19],[41,9,-22.4],[34,10.6,-27],[27,13.4,-32],[20,15,-36],[8,15,-37.4],[-4,15.2,-40],[-10,17.4,-47],[-9,19.8,-55],[-1,22,-60.5],[10,24,-62],[20.5,24,-62],[20.5,24,-70.5]]),Tf([[24.5,15,-39],[27,15.6,-45],[28,19.5,-52],[26.5,23.4,-59],[24,24,-62]])].map(e=>e.getSpacedPoints(Math.round(e.getLength()*2))),{...Sf},{...Cf},{...wf};function Ef(e,t){Nu();let n=F.children.find(e=>e.name===`sea`);for(let e of F.children.filter(e=>e instanceof Ai&&e.geometry===n.geometry))e.scale.set(6,6,1),e.position.z=t;let r=n.material;r.fragmentShader=r.fragmentShader.replace(/float d=[^;]+;/,`float d=-(${e});`)}function Df([e,t,n]){let[r,i,a]=[[e,t],[t,n],[n,e]].map(([e,t])=>e.clone().lerp(t,.5));return[[e,r,a],[r,t,i],[a,i,n],[r,i,a]]}function Of(e){let{ground:t,fromPath:n,x:r,z:i}=e,a=Ql(1312),o=e.calm?.5:.8,s=Math.round(e.wide/o),c=Math.round(e.deep/o),l=[];for(let e=0;e<=c;e++)l.push(Array.from({length:s+1},(n,a)=>t(r+a*o,i+e*o)));let u=[],d=[],f=[],p=e.tones??{path:`#ffda99`,dry:`#d2ad44`,green:`#a8a83f`,rock:Au},m=new Wn(p.path),h=new Wn(p.dry),g=new Wn(p.green),_=new Wn,v=new N,y=new N,b=new N,x=new N(0,1,0),S=new N,C=l.map(e=>e.map(()=>[a(-.3,.3)*o,a(-.3,.3)*o])),w=(e,t)=>{let[n,a]=C[t][e];return new N(r+e*o+n,l[t][e],i+t*o+a)};for(let t=0;t<c;t++)for(let r=0;r<s;r++){let i=w(r,t),o=w(r,t+1),s=w(r+1,t),c=w(r+1,t+1);if(Math.max(i.y,o.y,s.y,c.y)<.06||e.hole?.((i.x+c.x)/2,(i.z+c.z)/2))continue;let l=e.calm?0:n(i.x,i.z),C=[[i,o,s],[s,o,c]],T=e.calm?n((i.x+c.x)/2,(i.z+c.z)/2):0,E=T>.7&&T<2.1?C.flatMap(Df).flatMap(Df):C;for(let t of E){[v,y,b].forEach((e,n)=>e.copy(t[n]));let r=e.calm?n((v.x+y.x+b.x)/3,(v.z+y.z+b.z)/3):l;S.copy(y).sub(v).cross(b.clone().sub(v)).normalize(),S.y<.74?_.set(p.rock[Math.floor(a(0,p.rock.length))]):e.calm?_.copy(m).lerp(h,tu((r-1.2+a(-.12,.12))*2)*tu((v.y-.05)*1.6)).lerp(g,tu((r-2.4)*.35)*tu((v.y-.4)*1.6)*tu(.45+.5*I(i.x*.19+2*I(i.z*.11)))):_.copy(m).lerp(h,tu((r-1.5+a(-.5,.5))*.4)).lerp(g,tu((r-3)*.2)*tu(.35+.5*I(i.x*.19+2*I(i.z*.11)))),_.multiplyScalar(e.calm?a(.965,1.02):a(.94,1.035)),e.calm&&S.y>=.74&&S.lerp(x,.75).normalize();for(let e of t)u.push(e.x,e.y,e.z),f.push(_.r,_.g,_.b),d.push(S.x,S.y,S.z)}}let T=new Br;T.setAttribute(`position`,new Or(u,3)),T.setAttribute(`color`,new Or(f,3)),T.setAttribute(`normal`,new Or(d,3));let E=new Ai(T,new Oa({vertexColors:!0,flatShading:!e.calm,roughness:1,side:2}));E.castShadow=E.receiveShadow=!0,F.add(E)}var kf=[`#e8d6c6`,`#dbc5b5`,`#f0e1d0`,`#cdb5a9`,`#e2cbb8`,`#d6c0b6`],Af=[`#b9c18a`,`#cfd6a4`,`#a0ab70`,`#e2e6bd`,`#adb67c`],jf=[`#8a5238`,`#74442f`,`#9a6041`];function Mf(e,t,n,r){let i=Ql(Math.imul(Math.round(e*100),73856093)^Math.imul(Math.round(n*100),19349663)),a=e=>e[Math.floor(i(0,e.length))],o=R(z,e,t,n),s=R(nu,e,t,n);o.scale.setScalar(r),s.scale.setScalar(r);let c=i(-.22,.22),l=[c,.98,i(-.1,.1)];U(o,jf[0],[0,-.1,0],[c*1.5,.52,0],.4,.25,7),U(o,jf[1],[c*1.5,.48,0],l,.26,.23,7);for(let e=0;e<5;e++){let t=e*1.26+i(-.2,.2);U(o,a(jf),[.1*L(t),.34,.1*I(t)],[.62*L(t),-.08,.55*I(t)],.17,.05,5)}let u=(e,t,n,r)=>{V(s,`#8c9862`,e,t-.04,n,r*.72,r*.42,r*.66,e*5);for(let o=0;o<24;o++){let o=i(0,Zl),c=i(-.25,1),l=Math.sqrt(1-Math.min(1,c*c)),u=[l*L(o),c*.75,l*I(o)],d=r*i(.5,.72),f=i(.24,.36),p=[-I(o)*.085,.02,L(o)*.085],m=(r,i)=>[e+u[0]*(d+r*f)+p[0]*i,t+u[1]*(d+r*f)+p[1]*i+r*.05,n+u[2]*(d+r*f)+p[2]*i],h=m(0,0),g=m(1,0),_=m(.45,1),v=m(.45,-1);uu(s,a(Af),[h,_,g,h,g,v])}},d=i(0,Zl);for(let e=0;e<6;e++){let t=d+e/6*Zl+i(-.25,.25),n=i(.85,1.15),r=i(1.65,2.05),s=[l[0]+n*.5*L(t),i(1.25,1.4),l[2]+n*.5*I(t)],c=[l[0]+n*L(t),r,l[2]+n*I(t)];U(o,a(jf),l,s,.15,.1,5),U(o,a(jf),s,c,.1,.05,5),u(c[0],c[1]+.08,c[2],i(.56,.7)),e%2&&u(c[0]*1.32,c[1]-.16,c[2]*1.32,.44)}U(o,a(jf),l,[l[0],2,l[2]],.13,.06,5),u(l[0],2.28,l[2]-.05,.76),u(l[0]+.45,2.16,l[2]+.3,.52)}var Nf={x:.9,z:2.7},Pf={x:-5.8,z:-2.3},Ff={x:-2.7,z:-.5},If={x:-2.4,z:-7.1},Lf={x:-2.4,z:-7.7},Rf={open:{x:.75,z:-4.7},shut:{x:-2.4,z:-4.95}},zf={x:3.9,z:2.6},Bf={x:5.4,z:-9.3},Y={x:39,z:-23.4,y:6.4,r:2.3},Vf={x:-10.4,z:-19.6},Hf={x:9.2,z:-51.6},Uf={x:20,z:-45.75,y:13,w:9.5,d:15.2},Wf={x:19.5,z:-38.2,r:1.6},Gf={x:18.4,z:-16,w:4.6,d:2.6},Kf={x:44.4,z:-8.2},qf={x:-5.6,z:-31},Jf={x:6.5,z:-78,y:24.5},Yf={x:-19.4,z:-23},Xf=[{x:13.9,z:-44.4,r:1.45,sows:3},{x:15.7,z:-41,r:1.05,sows:1},{x:23.9,z:-41.8,r:1.35,sows:2},{x:26.6,z:-45.3,r:1.6,sows:3},{x:12.7,z:-55.6,r:1.1,sows:2}],Zf={x:25.7,z:-49.2},Qf=[{x0:10.2,x1:14.6,z:-10.2,gap:.62},{x0:4.8,x1:12.4,z:-13.8,gap:.3},{x0:5.6,x1:11.8,z:-17.2,gap:.7}],$f=e=>new fa(e.map(([e,t])=>new N(e,0,t))),ep=[$f([[21.1,-38.2],[24.6,-38.9],[28,-41.8],[29,-46.6],[28.8,-52],[29.2,-57.4],[25,-60.6],[18,-61],[12.6,-59.4],[10.9,-55.4],[10.6,-50.7]]),$f([[10.9,-47.4],[11.4,-43.6],[13,-40],[15.4,-38.4],[17.9,-38.2]])],tp=ep.flatMap(e=>e.getSpacedPoints(24));function np(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],s=e[a];o.z>n!=s.z>n&&t<(s.x-o.x)*(n-o.z)/(s.z-o.z)+o.x&&(r=!r)}return r}var rp=(e,t)=>np(tp,e,t),ip=(e,t,n)=>{let r=tu((n-e)/(t-e));return r*r*(3-2*r)},ap=(e,t,n)=>e+(t-e)*n,op=e=>new fa(e.map(([e,t,n])=>new N(e,t,n)),!1,`centripetal`),sp=.36,cp=e=>{let t=op(e),n=e.length-1;return op(Array.from({length:n*12+1},(r,i)=>{let a=Math.min(n-1,Math.floor(i/12)),o=i/12-a,s=t.getPoint(i/(n*12)),[c,l]=[e[a],e[a+1]],u=l[1]-c[1],d=Math.hypot(l[0]-c[0],l[2]-c[2]),f=u>.9?tu(u/sp/d,.3,1):1;return[s.x,ap(c[1],l[1],tu((o-.5)/f+.5)),s.z]}))},lp=[[1,.05,.6],[6.7,2.55,-5.1],[10.6,2.6,-6.2],[15,2.65,-6.6],[24,4,-11],[28.4,6,-18.4],[25,7.9,-24.2],[17,9.6,-22.8],[9.6,11.2,-21.4],[7.4,12.4,-26],[12.4,13,-28],[17.4,13,-30.6],[20.2,13,-34.4],[19.5,13,-38.6],[18,13,-43.4],[18.6,13,-48.6]],up=[[31,3.8,-8.8],[39,3.5,-8],[50,3.3,-8.4]],dp=cp(lp),fp=op([...lp.slice(4,15).reverse(),...up]),pp=op([[6.3,2.5,-5.3],[3.1,2.6,-6.3],[2,2.8,-8.6],[1.8,3.2,-11.6],[-3.4,5.4,-17],[-1.4,7.8,-23.4],[-4.4,10.6,-31],[-2.6,13.2,-39.6],[3,15,-47],[9.2,15.6,-51.6],[11.6,13.9,-49],[15.4,13,-48.4]]),mp=[op([[24,4,-11],...up]),op([[28.4,6,-18.4],[33.5,6.2,-20.6],[35.8,6.4,-24.6],[39,6.4,-26.6]]),op([[-3.4,5.4,-17],[-7,6,-19],[-10.6,6.2,-19.6]])],hp=[dp,pp,...mp].map((e,t)=>({narrow:t?.65:0,marks:e.getSpacedPoints(Math.round(e.getLength()*1.6))})),gp=hp.flatMap(({marks:e,narrow:t})=>Array.from({length:Math.ceil(e.length/8)},(n,r)=>{let i=e.slice(r*8,r*8+8),{x:a,z:o}=i[i.length>>1];return{part:i,narrow:t,x:a,z:o,r:Math.max(...i.map(e=>Math.hypot(e.x-a,e.z-o)))}}));function _p(e,t){let n=1/0,r=0;for(let i of gp){let a=n-i.narrow+i.r,o=i.x-e,s=i.z-t;if(!(a<0||o*o+s*s>a*a))for(let a of i.part){let o=a.x-e,s=a.z-t,c=Math.sqrt(o*o+s*s)+i.narrow;c<n&&(n=c,r=a.y)}}return{distance:n,y:r}}function vp(e,t){let{marks:n}=hp[0];return n.some((r,i)=>i>0&&Math.hypot(r.x-e,r.z-t)<1.3&&Math.abs(r.y-n[i-1].y)>.13*r.distanceTo(n[i-1]))}function yp(e,t,n){let r=0,i=0;for(let{marks:a,narrow:o}of hp)for(let s of a){let a=Math.hypot(s.x-e,s.z-t)+o-n;if(a>3)continue;let c=Math.exp(-3*a);r+=c*s.y,i+=c}return r/i}var bp=e=>Math.exp(-e*e),xp=(e,t)=>Math.min(e+9.4-4.9*bp((t-3)/6)+4.4*bp((t+19.6)/4.6)+.7*I(.7*t),5.7+.12*e-t+.8*I(.45*e)),Sp=`min(p.x+9.4-4.9*exp(-pow(abs(p.y-3.)/6.,2.))+4.4*exp(-pow(abs(p.y+19.6)/4.6,2.))+.7*sin(.7*p.y),
  5.7+.12*p.x-p.y+.8*sin(.45*p.x))`,Cp=new fa([[-10.5,-4.4],[-7.4,-4.9],[-5,-5.6],[-2.4,-5.9],[.4,-5.4],[3.9,-2.3],[6.3,-.3],[7,2.2],[6,4.6],[5.4,7.6]].map(([e,t])=>new N(e,0,t))),wp=Cp.getSpacedPoints(90),Tp=[...wp,...[[5.4,30],[-40,30],[-40,-4.4]].map(([e,t])=>new N(e,0,t))],Ep=(e,t)=>np(Tp,e,t),Dp=(e,t)=>Ep(e,t)?0:Math.min(...wp.map(n=>Math.hypot(n.x-e,n.z-t))),Op=[[6,.2],[-5,1.6],[-12,4],[-20,6.6],[-30,10],[-40,13],[-52,15.4],[-62,17],[-72,22.6],[-104,27]];function kp(e){if(e>Op[0][0])return Op[0][1];for(let t=1;t<Op.length;t++){let[n,r]=Op[t-1],[i,a]=Op[t];if(e>=i)return ap(r,a,(n-e)/(n-i))}return 27}var Ap=[{x:If.x,z:If.z+.3,y:.04,w:2.9,d:2.6,soft:.8},{...Bf,y:2.55,w:2.2,d:2,soft:1.6},{...Uf,soft:2.2},{x:20,z:-4.6,y:2.4,w:2.4,d:1.5,soft:2},{...Gf,y:5.5,w:Gf.w+.8,soft:2.4},{...Jf,w:11.5,d:7.5,soft:3.5},{...qf,y:10.9,w:1.2,d:1.2,soft:1.4},{x:Y.x,z:Y.z-.8,y:Y.y,w:4.8,d:3.8,soft:2.4},{...Vf,y:6.2,w:1.8,d:1.8,soft:1.8},{...Hf,y:15.6,w:.9,d:.9,soft:1.2}];function jp(e,t){let n=kp(t)+.8*I(e*.17+t*.11)+.5*I(e*.37-t*.23);n*=ip(.7,5.5,xp(e,t));let r=Math.floor(n/3);n=(r+ip(.76,.96,n/3-r))*3,n=Math.max(n,2.5*ip(.2,1.5,xp(e,t))),n=ap(.03,n,ip(0,.9,Dp(e,t)));for(let r of Ap){let i=Math.hypot(Math.max(0,Math.abs(e-r.x)-r.w),Math.max(0,Math.abs(t-r.z)-r.d));n=ap(r.y,n,ip(.2,r.soft,i))}let{y:i,distance:a}=_p(e,t);return ap(a>1.4&&a<5.5?ap(i,yp(e,t,a),ip(1.4,2,a)):i,n,e<8&&t>-4.4||e<1.4&&t>-10?ip(1.25,1.75,a):ip(1.5,5,a))}var Mp=.4,Np=-18,Pp=-104,Fp=176,Ip=286,Lp=new Float32Array(Fp*Ip);for(let e=0;e<Ip;e++)for(let t=0;t<Fp;t++)Lp[e*Fp+t]=jp(Np+t*Mp,Pp+e*Mp);function Rp(e){return{x:Np+e%Fp*Mp,z:Pp+Math.floor(e/Fp)*Mp}}function X(e,t){let n=tu((e-Np)/Mp,0,174.999),r=tu((t-Pp)/Mp,0,284.999),i=Math.floor(n),a=Math.floor(r),o=a*Fp+i;return ap(ap(Lp[o],Lp[o+1],n-i),ap(Lp[o+Fp],Lp[o+Fp+1],n-i),r-a)}function zp(){Ef(Sp,-30),Of({x:Np,z:Pp,wide:70,deep:114,ground:(e,t)=>X(e,t)-(vp(e,t)?.22:0),fromPath:(e,t)=>_p(e,t).distance,tones:{path:`#ffdfa6`,dry:`#cfab45`,green:`#a3a43f`,rock:[...kf,...Au]},calm:!0,hole:(e,t)=>Math.hypot(e-Y.x,t-Y.z)<Y.r+.3})}var Bp=[],Vp=[],Hp=new Map,Up=(e,t)=>Math.floor(e/2)*1e3+Math.floor(t/2);function Wp(e){let[t,n,r]=e,i=r+.25;for(let r=Math.floor((t-i)/2);r<=(t+i)/2;r++)for(let t=Math.floor((n-i)/2);t<=(n+i)/2;t++){let n=Hp.get(r*1e3+t);n?n.push(e):Hp.set(r*1e3+t,[e])}}function Gp(e){Bp.push(e),Wp(e)}var Kp=(e,t,n)=>Gp([e,t,n]),qp=[];function Jp(e,t,n,r=0){qp.push([e,t,n]);let i=Math.max(r,Math.min(n,_p(e,t).distance-1.5));i>.15&&Kp(e,t,i)}function Yp(e,t,n){let r=[e,t,n];return Gp(r),(...e)=>{r.splice(0,3,...e),Hp=new Map,Bp.forEach(Wp),cm=void 0}}var Xp=(e,t,n,r)=>{Vp.push([e,t,n,r])};function Zp(e,t){return xp(e,t)>.9&&e>-16&&e<46&&t>-66&&!Hp.get(Up(e,t))?.some(([n,r,i])=>(e-n)**2+(t-r)**2<(i+.25)**2)&&!Vp.some(([n,r,i,a])=>e>n&&e<i&&t>r&&t<a)}function Qp(e){for(let t=0;t<6;t+=.2)for(let n=0;n<(t?16:1);n++){let r=e.x+t*Math.cos(n*Math.PI/8),i=e.z+t*Math.sin(n*Math.PI/8);if(Zp(r,i)&&Math.abs(X(r,i)-X(e.x,e.z))<1)return{x:r,z:i}}return e}var $p=Uint8Array.from(Lp,(e,t)=>{let{x:n,z:r}=Rp(t);return Number(_p(n,r).distance<2.1)}),em=Uint8Array.from(Lp,(e,t)=>{let{x:n,z:r}=Rp(t);return Number(_p(n,r).distance<1.3)}),tm=1.6,nm=(e,t)=>!!em[tu(Math.round((t-Pp)/Mp),0,285)*Fp+tu(Math.round((e-Np)/Mp),0,175)];function rm(e,t){let n=Math.hypot(t.x-e.x,t.z-e.z),r=Math.ceil(n/.3)||1,i=0;for(let n=0;n<r;n++){let a=(n+.5)/r;i+=nm(ap(e.x,t.x,a),ap(e.z,t.z,a))?1:tm}return i/r*n/Mp}var im=hp.map(({narrow:e},t)=>{let n=[dp,pp,...mp][t];return{half:e?.95:1.35,marks:n.getSpacedPoints(Math.round(n.getLength()*3))}});function am(e,t,n){let r=Math.hypot(t,n)||1,i=.6,a;for(let{half:o,marks:s}of im){let c=-1,l=o;if(s.forEach((t,n)=>{let r=Math.hypot(t.x-e.x,t.z-e.z);r<l&&([l,c]=[r,n])}),!(c<0))for(let e of[5,-5]){let o=s[c+e];if(!o)continue;let l=o.x-s[c].x,u=o.z-s[c].z,d=(l*t+u*n)/(Math.hypot(l,u)*r);d>i&&([i,a]=[d,o])}}return a}var om=(e,t)=>$p[tu(Math.round((t-Pp)/Mp),0,285)*Fp+tu(Math.round((e-Np)/Mp),0,175)]?.85:.42;function sm(e,t){let n=Math.hypot(t.x-e.x,t.z-e.z),r=Math.ceil(n/.2)||1,i=X(e.x,e.z);for(let a=1;a<=r;a++){let o=ap(e.x,t.x,a/r),s=ap(e.z,t.z,a/r),c=X(o,s);if(!Zp(o,s)||Math.abs(c-i)>om(o,s)*n/r+.002)return!1;i=c}return!0}var cm,lm=[1,-1,Fp,-176,177,175,-175,-177];function um(){let e=Uint8Array.from(Lp,(e,t)=>{let{x:n,z:r}=Rp(t);return Number(Zp(n,r))}),t=new Int32Array(Lp.length*8).fill(-1);for(let n=0;n<Lp.length;n++)e[n]&&lm.forEach((r,i)=>{let a=n+r;e[a]&&Math.abs(a%Fp-n%Fp)<2&&sm(Rp(n),Rp(a))&&(t[n*8+i]=a)});return t}var dm=()=>void(cm??=um());function fm(e,t){if(sm(e,t)&&(!nm(e.x,e.z)||!nm(t.x,t.z)||rm(e,t)<Math.hypot(t.x-e.x,t.z-e.z)/Mp*1.1))return[t];dm();let n=Math.round((e.x-Np)/Mp),r=Math.round((e.z-Pp)/Mp),i=-1,a=1/0;for(let t=r-2;t<=r+2;t++)for(let r=n-2;r<=n+2;r++){let n=t*Fp+r,o=Rp(n),s=Math.hypot(o.x-e.x,o.z-e.z);s<a&&Zp(o.x,o.z)&&sm(e,o)&&([a,i]=[s,n])}if(i<0)return[];let o=new Float32Array(Lp.length).fill(1/0),s=new Int32Array(Lp.length).fill(-1),c=[[i]];o[i]=0;let l=X(t.x,t.z),u=i,d=1/0;for(let e=0;e<c.length&&!(d<Mp&&e>o[u]*2+12);e++)for(let n of c[e]??[]){if(Math.floor(o[n]*2)<e)continue;let r=Rp(n),i=Math.hypot(r.x-t.x,r.z-t.z)+Math.max(0,Math.abs(Lp[n]-l)-.6);i<d-.01&&([d,u]=[i,n]);for(let e=0;e<8;e++){let t=cm[n*8+e];if(t<0)continue;let r=o[n]+(e<4?1:1.414)*(em[t]?1:tm);r<o[t]-.001&&(o[t]=r,s[t]=n,(c[Math.floor(r*2)]??=[]).push(t))}}let f=[];for(let e=u;e!==i;){f.unshift(Rp(e));let t=s[e];for(;t!==i&&sm(Rp(e),Rp(s[t]))&&rm(Rp(e),Rp(s[t]))<o[e]-o[s[t]]+.4;)t=s[t];e=t}return f.unshift(Rp(i)),f.length>1&&sm(e,f[1])&&f.shift(),d<1&&sm(f[f.length-1],t)&&f.push(t),f}function pm(e,t){let n=[];return t.forEach((r,i)=>{let a=i?t[i-1]:e,o=t[i+1];if(!o)return n.push(r);let s=Math.hypot(r.x-a.x,r.z-a.z),c=Math.hypot(o.x-r.x,o.z-r.z),l=Math.min(.9,s/2,c/2),u=[0,.2,.4,.6,.8,1].map(e=>{let t=(1-e)*(1-e)*l/(s||1),n=e*e*l/(c||1);return{x:r.x+(a.x-r.x)*t+(o.x-r.x)*n,z:r.z+(a.z-r.z)*t+(o.z-r.z)*n}}),d=u.every((e,t)=>!t||sm(u[t-1],e));n.push(...d?u:[r])}),n}var mm={value:new N},hm={value:new N(0,28,31).normalize()};function gm(e){mm.value.set(e.x,e.y+.95,e.z)}function _m(e){let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t.call(e,n,r),Object.assign(n.uniforms,{him:mm,toCamera:hm}),n.vertexShader=`varying vec3 leafAt;
`+n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
 leafAt=(modelMatrix*vec4(position,1.)).xyz;`),n.fragmentShader=`varying vec3 leafAt;
uniform vec3 him,toCamera;
`+n.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
 vec3 off=leafAt-him;
 float nearer=dot(off,toCamera);
 if(nearer>.5){
  float keep=.14+.86*smoothstep(.75,1.75,length(off-nearer*toCamera));
  vec2 cell=floor(gl_FragCoord.xy);
  if(fract(52.9829189*fract(dot(cell,vec2(.06711056,.00583715))))>keep) discard;
 }`)},e.needsUpdate=!0}function vm(e,t=13){let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry,r=Object.keys(n.attributes),i=n.attributes.position,a=new Map;for(let e=0;e<i.count;e+=3){let n=[Math.floor((i.getX(e)+i.getX(e+1)+i.getX(e+2))/3/t),Math.floor((i.getZ(e)+i.getZ(e+1)+i.getZ(e+2))/3/t)].join();a.has(n)||a.set(n,[]),a.get(n).push(e)}for(let t of a.values()){let i=new Br;for(let e of r){let r=n.attributes[e],a=r.itemSize,o=new Float32Array(t.length*3*a);t.forEach((e,t)=>{for(let n=0;n<3*a;n++)o[t*3*a+n]=r.getComponent(e+Math.floor(n/a),n%a)}),i.setAttribute(e,new Tr(o,a))}let a=new Ai(i,e.material);a.castShadow=e.castShadow,a.receiveShadow=e.receiveShadow,e.parent.add(a)}e.geometry.dispose(),e.removeFromParent()}function ym(e,t,n,r,i=e=>!0){let a=[F,z,nu],o=a.map(e=>e.children.length);e(),a.forEach((e,a)=>{let s=e.children.slice(o[a]);s.length&&(e.remove(...s),R(e,t,n,r).add(...s.filter(i)))})}function bm(e){let t=R(e);V(t,`#bf5820`,0,0,0,.34,.131,.235),V(t,`#f6a83c`,0,.043,0,.327,.118,.222);for(let e of[-1,0,1])B(t,`#ffe397`,e*.132,.15-.016*Math.abs(e),0,.04,.018,.19,-.33);return du(t,void 0,!1),t}function xm(){let e=R(F,6.36,ku,-4.24);for(let t of[-1,1]){for(let n of[-1,1])U(e,`#814026`,[t*.29,.04,n*.227],[t*.232,.51,n*.174],.067);B(e,`#9b5130`,0,.3,t*.194,.55,.059,.059)}for(let t of[-1,0,1])B(e,t===0?`#d18a42`:`#bb6b38`,0,.524,t*.202,.78,.1,.19);B(e,`#299391`,.105,.585,0,.34,.022,.63),B(e,`#23797d`,.105,.47,.308,.34,.25,.034),B(e,`#ffeca6`,.105,.39,.327,.34,.028,.015),H(e,`#b78a54`,0,.012,0,.45,.45,.018,12),du(e,void 0,!1);let t=bm(e);t.position.set(0,.69,0),t.scale.setScalar(.78);let n=R(F,12.18,ku+.04,3.97);B(n,`#268b8c`,0,.024,0,1.94,.043,1.06);for(let e of[-1,1]){for(let t of[.78,.86])B(n,`#ffe5ab`,e*t,.049,0,.046,.018,1.06);H(n,`#c6602c`,.57*e,.16,-.16,.14,.085,.24),H(n,`#7c2d22`,.57*e,.284,-.16,.112,.112,.016)}H(n,`#984828`,0,.09,0,.41,.32,.09),V(n,`#ffa93a`,0,.19,0,.36,.134,.23);for(let e of[-1,0,1])B(n,`#ffe28a`,e*.153,.312,0,.041,.024,.194,-.33);du(n,void 0,!1);let r=R(F,1.68,.08,3.93);for(let e=0;e<3;e++)for(let t=0;t<14;t++){let n=t*Math.PI/7,i=(t+1)*Math.PI/7,a=.24+e*.078;U(r,e===1?`#a3541e`:`#e3a842`,[a*L(n),.03*e,a*I(n)],[a*L(i),.03*e,a*I(i)],.052)}du(r,void 0,!1);let i=R(F,11.95,ku,-6.55);for(let e=-1;e<=1;e++)B(i,`#ffba54`,e*.082,.82,0,.06,.44,.25);du(i,void 0,!1);let a=R(F,6.17,ku,-6.94);for(let e=0;e<9;e++)V(a,`#ae7658`,.46*L(e*.7),.095,.46*I(e*.7),.18,.14,.16);du(a,void 0,!1);let o=R(a);for(let e=0;e<5;e++)V(o,e%2?`#ffdb57`:`#ff6d23`,.18*L(e*2),.26,.18*I(e*2),.15,.19+e*.046,.15);du(o,void 0,!1);let s=new po(`#ff952f`,1.7,3);return a.add(s),s.position.y=.62,{update(t,a){e.visible=!!a.welcomeAs&&(a.stage===`rescue`||a.stage===`farm`||a.stage===`cloak`),e.rotation.y=a.stage===`rescue`&&a.welcomeAs===`bare`?-.44:-.13,n.visible=a.privateClaim&&a.claim===`known`,r.visible=a.stage===`farm`&&!a.rope&&!a.helped,i.visible=a.helped,o.scale.y=.85+.13*I(t*8)+.14*I(19*t),s.intensity=o.scale.y*1.72}}}var Sm=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Cm=[[9.97,-5.5],[6.42,-3.07],[8.6,-6.16],[10.93,-4.72]];function wm(e){let t=R(F),n=R(t),r=R(n,0,.92,.47),i=R(n,0,.64,-.46),a=R(n),o=R(r),s=[],c=[],l=`#fff0c6`,u=[`#ce7735`,`#543637`,`#af5c2a`,`#d59962`][e],d=[`#823f20`,`#322531`,`#54291f`,`#aa582c`][e];V(a,u,0,.61,-.02,.296,.336,.633),V(a,d,0,.735,-.143,.288,.234,.49),V(a,l,0,.586,.312,.268,.333,.29),U(a,l,[0,.59,.31],[0,.99,.46],.239,.216),V(o,u,0,.15,.049,.345,.335,.328),V(o,l,0,.175,.287,.093,.225,.12),V(o,l,0,.026,.323,.209,.139,.205),V(o,`#251c24`,0,.081,.496,.11,.068,.063),V(o,`#451d24`,0,-.051,.322,.159,.077,.168),V(o,`#f77e70`,0,-.119,.42,.068,.083,.053);for(let e of[-1,1]){V(o,`#201921`,e*.159,.181,.318,.039,.049,.036),V(o,`#fffddd`,e*.157,.198,.35,.013),V(o,l,e*.166,.264,.274,.074,.038,.028);let n=R(r,e*.279,.358,.055);V(n,d,e*.057,-.167,-.052,.113,.246,.144).rotation.z=e*.3,du(n,void 0,!1),c.push(n);for(let n of[-1,1]){let r=R(t,e*.155,.6,n*.323);U(r,u,[0,0,0],[0,-.37,0],.11,.07),U(r,l,[0,-.34,0],[0,-.526,0],.071,.064),V(r,l,0,-.531,.046,.089,.082,.127),du(r,void 0,!1),s.push(r)}}U(i,u,[0,0,0],[0,.103,-.316],.087,.07),U(i,u,[0,.103,-.316],[0,.348,-.46],.072,.06),U(i,l,[0,.348,-.46],[0,.532,-.452],.074,.029);for(let e of[i,o,a])du(e,void 0,!1);let f=bu(0,0,0,.54,.73,.51),p=t.position;t.scale.setScalar(.68+e*.035);let[m,h]=Cm[e];function g(){p.set(m,ku,h)}g();function _(a,o,l,u,d,g,_={x:6,z:-6.35},v={x:3.86,z:-5.44}){let y=l===`welcome`,b=l===`visit`,x=-1.25+e*.76,S=m,C=h;u?(S=d.x+1.63*L(x),C=d.z+1.58*I(x)):y?(S=g.x+1.49*L(e*1.5+.25),C=g.z+1.37*I(e*1.5+.25)):b&&(S=_.x+e*1.14,C=_.z+e%2*.27);let w=Sm(p,{x:S,z:C}),T=Math.min(1,o*(u?7:4.85)/Math.max(w,.001)),E=w>.25?{x:S,z:C}:y?g:u?d:b?v:{x:5,z:-4};t.rotation.y=Math.atan2(E.x-p.x,E.z-p.z),p.x+=(S-p.x)*T,p.z+=(C-p.z)*T;let ee=w>.05?I(19*a+e):0;n.position.y=b?-.24:.095*Math.abs(ee)+.014*I(4*a+e),r.rotation.x=b?.53:u?-.18+.16*I(11*a+e):.09*I(2*a+e),r.rotation.z=y?.19*I(6*a+e):0,i.rotation.y=I(a*(y?19:4)+e)*(y?1.2:.29),i.rotation.x=b?-1:0,c.forEach(e=>e.rotation.x=ee*.41),s.forEach((e,t)=>e.rotation.x=b?1:ee*(t===0||t===3?.78:-.78)),f.position.copy(p),f.position.y+=.03}return{reset:g,update:_}}var Tm=()=>Cm.map((e,t)=>wm(t));function Em(){let e=R(F,3.45,0,4.18,-.68);for(let t=0;t<9;t++){let n=t/8*Math.PI;V(e,t%2?`#d79e78`:`#f0c899`,1.1*L(n),1.28*I(n),0,.48,.44,.42)}V(e,`#573937`,0,.15,-.13,.9,1.09,.25),du(e,void 0,!1);let t=R(e,1.06,.54,.25);V(t,`#e3ac84`,0,0,0,.9,.78,.42),du(t,void 0,!1);let n=R(F,1.68,0,3.93,-.4);B(n,`#8f4326`,0,.34,0,1.15,.63,.74),B(n,`#be6c31`,0,.72,-.28,1.14,.36,.17);for(let e of[-1,1])B(n,`#ffb643`,e*.38,.35,0,.094,.66,.78);for(let e=-2;e<=2;e++)H(n,`#ffd566`,e*.186,.68+.055*I(e*7),.06,.147,.143,.16);V(n,`#128489`,0,.36,.39,.09),du(n,void 0,!1);let r=bu(1.68,0,3.93,.87,.53,.52),i=R(F),a=new ha(.065),o=new vi({color:`#ffe691`});for(let e=0;e<36;e++)i.add(new Ai(a,o));let s=-10;return{spot:n.position,flash(e,t){s=e,i.position.copy(t)},update(e,a,o){n.visible=r.visible=!o,t.position.x=o?Math.max(0,t.position.x-a*1.4):1.06,t.rotation.z=-t.position.x;let c=(e-s)/1.25;i.visible=c>=0&&c<1,i.visible&&i.children.forEach((e,t)=>{let n=t*2.399+c*4,r=.36+c*(.6+.31*L(t));e.position.set(r*I(n),.3+t%8/4+c*.69,r*L(n)),e.scale.setScalar(Math.max(0,(1-c)*1.6))})}}}function Dm(){let e=R(F),t=R(e),n=R(e),r=`#934a25`,i=`#106879`,a=`#ffb438`;function o(e,t,n){let r=e/6-1;return[r*3.05,.07+t*.24+r**4*.91,n*(1.01-.109*(3-t))*(1-r*r*.948)]}for(let e=0;e<12;e++){for(let n of[-1,1])for(let s=0;s<3;s++){let c=o(e,s,n),l=o(e+1,s,n),u=o(e,s+1,n),d=o(e+1,s+1,n);uu(t,[r,`#673222`,i][s],[c,l,u,l,u,d]),U(t,s==2?a:`#582820`,u,d,s==2?.05:.026)}let n=o(e,0,1),s=o(e+1,0,1),c=o(e,0,-1);uu(t,r,[n,s,c,s,c,o(e+1,0,-1)])}for(let e=-2;e<3;e++)B(t,`#cd773a`,e*.71,.51,0,.247,.1,1.55-e*e*.076);for(let e of[-1,1])U(t,r,[3*e,1.36,0],[3.15*e,2.06,0],.122,.11),V(t,a,3.15*e,2.13,0,.149),U(t,`#f8d69d`,[3.15*e,2.05,0],[0,4.93,0],.022),U(t,r,[0,4.63,0],[2*e,4.63,0],.071),V(t,`#fff8da`,e*2.48,1.07,.399,.17,.148,.06),V(t,i,e*2.48,1.07,.446,.094);U(t,r,[0,.14,0],[0,5.14,0],.12,.072);for(let e=0;e<12;e++)for(let t=0;t<7;t++){let r=(e,t)=>[(e-6)*(.322+t*.008),4.6-.418*t-.26*I(e*Math.PI/12)*t/7,.1+I(Math.PI*t/7)*.72+.064*L(Math.PI*e)],o=r(e,t),s=r(e+1,t),c=r(e,t+1),l=r(e+1,t+1);uu(n,t===6||e===0||e===11?i:t===5?a:e%2?`#fff2c2`:`#fff9df`,[o,s,c,s,c,l])}V(n,i,0,3.32,.84,.649,.659,.111),V(n,a,0,3.32,.957,.362,.365,.058);for(let e=0;e<8;e++)U(n,a,[.392*L(e*Math.PI/4),3.32+.392*I(e*Math.PI/4),.952],[.545*L(e*Math.PI/4),3.32+.545*I(e*Math.PI/4),.947],.034);let s=bu(0,.02,0,2.87,1.12,.47);e.scale.setScalar(.77);let c=R(e,2.08,.48,.1,.99),l=`#df834c`,u=`#402535`;for(let e of[-1,1])U(c,l,[.125*e,0,0],[.115*e,.62,0],.084),V(c,u,.123*e,.037,.021,.104,.091,.143);V(c,`#f7e2b9`,0,.789,0,.338,.51,.254),V(c,`#3d4781`,0,.83,-.135,.331,.494,.219),V(c,a,.19,1.094,.122,.077),V(c,l,0,1.421,.014,.306,.331,.286),V(c,u,0,1.613,-.037,.349,.259,.32);for(let e of[-1,1])V(c,u,.118*e,1.4,.264,.031,.042,.031),B(c,u,.118*e,1.482,.256,.112,.024,.034),V(c,u,e*.27,1.541,.032,.088,.153,.149);U(c,l,[-.215,1.051,0],[-.344,.679,.164],.081);let d=R(e,2.24,1.51,-.098,.99);U(d,l,[0,0,0],[.119,.38,.12],.088,.065),V(d,l,.119,.38,.12,.09),du(c,void 0,!1),du(d,void 0,!1);for(let e of[t,n])du(e,void 0,!1);return{view:new N(-6.6,1.66,.52),update(t,r){let i=r>=0;if(e.visible=s.visible=i,!i)return;let a=1-(1-tu(r/4.1))**3;e.position.set(-17.8+7.32*a,.055*I(t*2),-1.12+.85*a),e.rotation.y=-.24+.49*a+.19*a,d.rotation.z=.46*I(t*4.2),e.rotation.z=.025*I(t*1.63),n.rotation.y=.052*I(t*1.42),s.position.x=e.position.x,s.position.z=e.position.z}}}var Om={inkVersion:21,root:[[[`done`,{"#n":`g-0`}],null],`done`,{who:[{"temp=":`name`},`ev`,{"VAR?":`in_game`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,{"->":`who.5`},null]}],`nop`,`
`,`ev`,{"VAR?":`name`},`str`,`^ · `,`/str`,`+`,`/ev`,`~ret`,null],thinks:[`ev`,{"VAR?":`in_game`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,{"->":`thinks.4`},null]}],`nop`,`
`,`ev`,`str`,`^Odysseus thinks · `,`/str`,`/ev`,`~ret`,null],climb_note:[`ev`,{"VAR?":`giftsHidden`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You climbed in your own face.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.4`},null]}],`nop`,`
`,`ev`,`str`,`^You climbed in your own face. The gifts still lie on the shore.`,`/str`,`/ev`,`~ret`,null],title:[`ev`,{"VAR?":`stage`},`/ev`,[`du`,`ev`,`str`,`^shore`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Ask the shepherd`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^smile`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^The mist lifts`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^gifts`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Hide the gifts`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^disguise`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Return to Athena`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^beggar`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^A stranger`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^dogs`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Climb to the farm`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^rescue`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^At the gate`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^farm`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Explore the farm`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^cloak`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Seek shelter at the hut`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^voyage`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^The crossing`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^welcome`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Footsteps at dawn`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^message`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Join Telemachus`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^bond`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^A confidence`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^visit`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Follow the dogs’ gaze`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^missed`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^A missed reunion`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^reveal`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Return to your son`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^embrace`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Father and son`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^return`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^A beggar’s face`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,`ev`,`str`,`^The disguise returns`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],[`du`,`ev`,`str`,`^end`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`result`},`str`,`^`,`/str`,`!=`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`result`},{"f()":`ending_title`},`/ev`,`~ret`,`
`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,`ev`,`str`,`^Journal`,`/str`,`/ev`,`~ret`,{"->":`title.23`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],scene:[`ev`,{"VAR?":`stage`},`/ev`,[`du`,`ev`,`str`,`^shore`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_shore`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^smile`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_smile`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^gifts`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_gifts`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^disguise`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_disguise`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^beggar`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_beggar`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^dogs`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_dogs`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^rescue`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_rescue`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^cloak`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_cloak`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^voyage`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_voyage`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^welcome`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_welcome`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^message`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_message`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^bond`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_bond`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^visit`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_visit`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^missed`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_missed`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^reveal`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_reveal`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^embrace`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_embrace`},{"->":`scene.21`},null]}],[`du`,`ev`,`str`,`^return`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,{"->t->":`scene_return`},{"->":`scene.21`},null]}],`pop`,`nop`,`
`,`done`,null],scene_shore:[`ev`,{"f()":`thinks`},`out`,`/ev`,`^Mist on every side. The paths, the long bay, the rocks: nothing is as I remember it. Have the Phaeacians cheated me and left me in a stranger’s land? `,`#`,`^thought:Odysseus `,`/#`,`#`,`^id:waking`,`/#`,`
`,`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^The Phaeacians left me sleeping on this shore. Friend, what land is this? `,`#`,`^speaker:Odysseus`,`/#`,`
`,`ev`,`str`,`^Shepherd`,`/str`,{"f()":`who`},`out`,`/ev`,`^You must come from very far away. Even in Troy they know the name of Ithaca. `,`#`,`^speaker:Shepherd`,`/#`,`
`,`ev`,{"f()":`thinks`},`out`,`/ev`,`^Ithaca … home. But I know no one here, so I must not show it. `,`#`,`^thought:Odysseus `,`/#`,`#`,`^id:ithaca`,`/#`,`
`,`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Ithaca! I heard of it in Crete, before I fled … `,`#`,`^speaker:Odysseus`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],scene_smile:[`ev`,`str`,`^Athena`,`/str`,{"f()":`who`},`out`,`/ev`,`^A Cretan now? Even at home you can’t resist a good lie. `,`#`,`^speaker:Athena`,`/#`,`
`,`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Athena! Is it truly home? `,`#`,`^speaker:Odysseus`,`/#`,`
`,`ev`,`str`,`^Athena`,`/str`,{"f()":`who`},`out`,`/ev`,`^Look again. `,`#`,`^speaker:Athena`,`/#`,`
`,`ev`,`str`,`^Athena`,`/str`,{"f()":`who`},`out`,`/ev`,`^I covered the land in mist, so that you couldn’t know it. I needed time to tell you everything. `,`#`,`^speaker:Athena `,`/#`,`#`,`^id:mist`,`/#`,`
`,`ev`,`str`,`^Athena`,`/str`,{"f()":`who`},`out`,`/ev`,`^The olive tree, the bay of Phorcys, the cave of the Nymphs. Let’s hide your gifts there. `,`#`,`^speaker:Athena`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],mist_clears_at:[`ev`,2,`/ev`,`~ret`,null],scene_gifts:[`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Every piece of gold, every cloak. The Phaeacians left it all. `,`#`,`^speaker:Odysseus`,`/#`,`
`,`ev`,`str`,`^Athena`,`/str`,{"f()":`who`},`out`,`/ev`,`^Help me roll the stone across the entrance. No one will find them. `,`#`,`^speaker:Athena`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],scene_disguise:[`ev`,`str`,`^Athena`,`/str`,{"f()":`who`},`out`,`/ev`,`^Suitors feast in your halls. Penelope puts them off, but they’re eating through your wealth. `,`#`,`^speaker:Athena`,`/#`,`
`,`ev`,`str`,`^Athena`,`/str`,{"f()":`who`},`out`,`/ev`,`^Tell no one who you are. Not your friends, not the town, not even Penelope, until the suitors have paid. `,`#`,`^speaker:Athena `,`/#`,`#`,`^id:silence`,`/#`,`
`,`ev`,`str`,`^Athena`,`/str`,{"f()":`who`},`out`,`/ev`,`^Go first to your swineherd, Eumaeus. He loves you still. I’ll go to Sparta for your son. `,`#`,`^speaker:Athena`,`/#`,`
`,`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Then give me a face that no one knows. `,`#`,`^speaker:Odysseus`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],scene_beggar:[`ev`,{"f()":`thinks`},`out`,`/ev`,`^My hands … an old man’s hands. Even my own son would pass me by. `,`#`,`^thought:Odysseus`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],scene_dogs:[[`ev`,`str`,`^The farm`,`/str`,{"f()":`who`},`out`,`/ev`,`^Four dogs rush out barking. The swineherd looks up from his work. `,`#`,`^speaker:The farm`,`/#`,`
`,`ev`,`str`,`ev`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`^Crouch low`,{"->":`.^.^.^.23`},null]}],[{"->":`.^.b`},{b:[`^Crouch & drop staff`,{"->":`.^.^.^.23`},null]}],`nop`,`/str`,`/ev`,{"*":`.^.c-0`,flg:4},`ev`,`str`,`^Call for help`,`/str`,`/ev`,{"*":`.^.c-1`,flg:4},{"c-0":[`
`,`ev`,`void`,`/ev`,`->->`,null],"c-1":[`
`,`ev`,!0,`/ev`,{"VAR=":`called`,re:!0},`ev`,`void`,`/ev`,`->->`,null]}],null],scene_rescue:[`ev`,{"VAR?":`welcomeAs`},`str`,`^`,`/str`,`!=`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`suppliedArrival`},`!`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Back! Away with you! `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`/ev`,{"->t->":`bread_lines`},{"->":`.^.^.^.9`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Back! Away with you! `,`#`,`^speaker:Eumaeus`,`/#`,`
`,`ev`,{"VAR?":`called`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^I heard you shout just in time. Give them a wide berth. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.18`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Quick thinking, stranger. They nearly tore you to pieces. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.10`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Quick thinking, old man. They nearly tore you to pieces. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,{"->":`.^.^.^.18`},null]}],`nop`,`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^The suitors eat my master’s pigs. Still, there’s bread for you. Zeus watches over strangers. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->t->":`dawn_lines`},{"->":`.^.^.^.9`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],bread_lines:[{"temp=":`isBare`},`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Here, stranger. Share my bread. Zeus watches over every guest. `,`#`,`^speaker:Eumaeus `,`/#`,`#`,`^id:bread`,`/#`,`
`,`ev`,{"VAR?":`isBare`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^For a moment there, I nearly called you by his name. `,`#`,`^speaker:Eumaeus `,`/#`,`#`,`^id:familiar`,`/#`,`
`,{"->":`.^.^.^.21`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Twenty years, and I still set a place for him. `,`#`,`^speaker:Eumaeus `,`/#`,`#`,`^id:place`,`/#`,`
`,{"->":`.^.^.^.21`},null]}],`nop`,`
`,{"->t->":`dawn_lines`},`ev`,`void`,`/ev`,`->->`,null],dawn_lines:[`ev`,{"f()":`thinks`},`out`,`/ev`,`^My son Telemachus is due at dawn. Will I know him when I see him? `,`#`,`^thought:Odysseus `,`/#`,`#`,`^id:dawn`,`/#`,`
`,`^Up to three errands before nightfall. Take the east road to leave without him. `,`#`,`^guidance `,`/#`,`#`,`^id:errands`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],listening:[`ev`,{"VAR?":`turn`},0,`==`,{"VAR?":`guise`},`str`,`^`,`/str`,`==`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`||`,`&&`,`/ev`,`~ret`,null],trusted:[`ev`,{"VAR?":`helped`},{"VAR?":`suspicion`},0,`==`,`&&`,`/ev`,`~ret`,null],wary:[`ev`,{"VAR?":`suspicion`},0,`>`,{"VAR?":`word`},`str`,`^spread`,`/str`,`==`,`||`,`/ev`,`~ret`,null],confidant:[`ev`,{"VAR?":`claim`},`str`,`^known`,`/str`,`==`,`/ev`,`~ret`,null],remembersFace:[`ev`,{"VAR?":`welcomeAs`},`str`,`^bare`,`/str`,`==`,`/ev`,`~ret`,null],emptyPlace:[`ev`,{"VAR?":`welcomeAs`},`str`,`^masked`,`/str`,`==`,{"VAR?":`claim`},`str`,`^none`,`/str`,`==`,`&&`,{"VAR?":`suspicion`},0,`==`,`&&`,`/ev`,`~ret`,null],canConfide:[`ev`,{"f()":`emptyPlace`},{"f()":`trusted`},`||`,{"VAR?":`observed`},`||`,`/ev`,`~ret`,`
`,null],proof:[{"temp=":`byWell`},`ev`,{"VAR?":`byWell`},{"f()":`remembersFace`},`&&`,{"f()":`trusted`},{"VAR?":`observed`},{"VAR?":`byWell`},`||`,`&&`,`||`,`/ev`,`~ret`,`
`,null],confidence:[`ev`,{"VAR?":`heard`},{"VAR?":`weaving`},`||`,`/ev`,`~ret`,null],ending:[`ev`,{"VAR?":`waiting`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^missed`,`/str`,`/ev`,`~ret`,{"->":`ending.4`},null]}],`nop`,`
`,`ev`,{"VAR?":`word`},`str`,`^spread`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^rumour`,`/str`,`/ev`,`~ret`,{"->":`ending.14`},null]}],`nop`,`
`,`ev`,{"VAR?":`suspicion`},0,`>`,{"VAR?":`helpedSon`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^uneasy`,`/str`,`/ev`,`~ret`,{"->":`ending.25`},null]}],`nop`,`
`,`ev`,{"f()":`confidant`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^household`,`/str`,`/ev`,`~ret`,{"->":`ending.31`},null]}],`nop`,`
`,`ev`,`str`,`^secret`,`/str`,`/ev`,`~ret`,null],opening:[`ev`,{"VAR?":`welcomeAs`},`str`,`^`,`/str`,`!=`,{"VAR?":`guise`},`str`,`^`,`/str`,`!=`,`&&`,{"VAR?":`turn`},0,`==`,`&&`,!1,{"f()":`proof`},`!`,`&&`,`/ev`,`~ret`,`
`,null],opening_visit:[`ev`,{"f()":`listening`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^bare`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.4`},null]}],`nop`,`
`,`ev`,{"f()":`remembersFace`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^late`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,`ev`,{"f()":`emptyPlace`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^masked`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.16`},null]}],`nop`,`
`,`ev`,`str`,`^guarded`,`/str`,`/ev`,`~ret`,null],opening_id:[`ev`,{"f()":`opening_visit`},`/ev`,[`du`,`ev`,`str`,`^masked`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^fire`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],[`du`,`ev`,`str`,`^bare`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^olives`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],[`du`,`ev`,`str`,`^late`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^voice`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^bay`,`/str`,`/ev`,`~ret`,null],opening_prompt:[`ev`,{"f()":`opening_visit`},`/ev`,[`du`,`ev`,`str`,`^masked`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^I could tell you about him by the fire. But who are you, stranger?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],[`du`,`ev`,`str`,`^bare`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Who are you? Careful, that lad hears everything. Beyond the olives, I draw water alone.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],[`du`,`ev`,`str`,`^late`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^There’s something familiar about you. I draw water alone beyond the olives. Who are you, stranger?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],[{"->":`.^.b`},{b:[`pop`,`
`,`ev`,`str`,`^The lad’s gone down to the bay. Just us now. Who are you, stranger?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],`nop`,`
`,null],menu:[`ev`,{"VAR?":`turn`},3,`>=`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,{"->":`menu.6`},null]}],`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,{"temp=":`open`},`ev`,`str`,`^shoreline`,`/str`,{"f()":`offered`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`open`},`str`,`^shoreline,`,`/str`,`+`,{"temp=":`open`,re:!0},`/ev`,{"->":`menu.21`},null]}],`nop`,`
`,`ev`,`str`,`^shepherd`,`/str`,{"f()":`offered`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`open`},`str`,`^shepherd,`,`/str`,`+`,{"temp=":`open`,re:!0},`/ev`,{"->":`menu.30`},null]}],`nop`,`
`,`ev`,`str`,`^rope`,`/str`,{"f()":`offered`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`open`},`str`,`^rope,`,`/str`,`+`,{"temp=":`open`,re:!0},`/ev`,{"->":`menu.39`},null]}],`nop`,`
`,`ev`,`str`,`^pen`,`/str`,{"f()":`offered`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`open`},`str`,`^pen,`,`/str`,`+`,{"temp=":`open`,re:!0},`/ev`,{"->":`menu.48`},null]}],`nop`,`
`,`ev`,`str`,`^grove`,`/str`,{"f()":`offered`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`open`},`str`,`^grove,`,`/str`,`+`,{"temp=":`open`,re:!0},`/ev`,{"->":`menu.57`},null]}],`nop`,`
`,`ev`,`str`,`^farmer`,`/str`,{"f()":`offered`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`open`},`str`,`^farmer,`,`/str`,`+`,{"temp=":`open`,re:!0},`/ev`,{"->":`menu.66`},null]}],`nop`,`
`,`ev`,`str`,`^well`,`/str`,{"f()":`offered`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`open`},`str`,`^well,`,`/str`,`+`,{"temp=":`open`,re:!0},`/ev`,{"->":`menu.75`},null]}],`nop`,`
`,`ev`,`str`,`^hearth`,`/str`,{"f()":`offered`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`open`},`str`,`^hearth,`,`/str`,`+`,{"temp=":`open`,re:!0},`/ev`,{"->":`menu.84`},null]}],`nop`,`
`,`ev`,{"VAR?":`open`},`str`,`^rest,`,`/str`,`+`,{"temp=":`open`,re:!0},`/ev`,`ev`,{"VAR?":`open`},`/ev`,`~ret`,null],offered:[{"temp=":`id`},`ev`,{"VAR?":`id`},`/ev`,[`du`,`ev`,`str`,`^shoreline`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`==`,{"VAR?":`turn`},2,`<`,{"VAR?":`heard`},`!`,`&&`,`||`,`/ev`,`~ret`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,`str`,`^shepherd`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`/ev`,`~ret`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,`str`,`^rope`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`helped`},`!`,{"VAR?":`rope`},`!`,`&&`,`/ev`,`~ret`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,`str`,`^pen`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`helped`},`!`,`/ev`,`~ret`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,`str`,`^grove`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`observed`},`!`,`/ev`,`~ret`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,`str`,`^farmer`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`claim`},`str`,`^none`,`/str`,`==`,{"VAR?":`tale`},`!`,!1,{"f()":`proof`},`||`,`&&`,`/ev`,`~ret`,`
`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,`str`,`^well`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`foundWell`},{"f()":`confidant`},`!`,`&&`,{"f()":`remembersFace`},{"VAR?":`claim`},`str`,`^none`,`/str`,`==`,{"VAR?":`tale`},`!`,{"f()":`trusted`},`||`,`&&`,`||`,`&&`,`/ev`,`~ret`,`
`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,`str`,`^hearth`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`asked`},`!`,{"VAR?":`pressed`},`!`,`&&`,`/ev`,`~ret`,{"->":`.^.^.^.14`},null]}],[`du`,`ev`,`str`,`^rest`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,!0,`/ev`,`~ret`,{"->":`.^.^.^.14`},null]}],`pop`,`nop`,`
`,`ev`,!1,`/ev`,`~ret`,null],second:[{"temp=":`id`},`ev`,{"VAR?":`id`},`/ev`,[`du`,`ev`,`str`,`^farmer`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,!0,`/ev`,`~ret`,{"->":`second.8`},null]}],[`du`,`ev`,`str`,`^well`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,!0,`/ev`,`~ret`,{"->":`second.8`},null]}],[`du`,`ev`,`str`,`^hearth`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"f()":`confidant`},`!`,`/ev`,`~ret`,`
`,{"->":`second.8`},null]}],`pop`,`nop`,`
`,`ev`,!1,`/ev`,`~ret`,null],free:[{"temp=":`id`},`ev`,{"VAR?":`id`},`str`,`^shepherd`,`/str`,`==`,{"VAR?":`id`},`str`,`^rope`,`/str`,`==`,`||`,{"VAR?":`id`},`str`,`^pen`,`/str`,`==`,{"VAR?":`rope`},`&&`,`||`,`/ev`,`~ret`,null],voice:[{"temp=":`id`},`ev`,{"VAR?":`id`},`/ev`,[`du`,`ev`,`str`,`^shepherd`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Athena · `,`/str`,`/ev`,`~ret`,{"->":`voice.13`},null]}],[`du`,`ev`,`str`,`^rope`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Odysseus thinks · `,`/str`,`/ev`,`~ret`,{"->":`voice.13`},null]}],[`du`,`ev`,`str`,`^pen`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Odysseus thinks · `,`/str`,`/ev`,`~ret`,{"->":`voice.13`},null]}],[`du`,`ev`,`str`,`^grove`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Odysseus thinks · `,`/str`,`/ev`,`~ret`,{"->":`voice.13`},null]}],[`du`,`ev`,`str`,`^rest`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Odysseus thinks · `,`/str`,`/ev`,`~ret`,{"->":`voice.13`},null]}],[`du`,`ev`,`str`,`^farmer`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Eumaeus · `,`/str`,`/ev`,`~ret`,{"->":`voice.13`},null]}],[`du`,`ev`,`str`,`^well`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Eumaeus · `,`/str`,`/ev`,`~ret`,{"->":`voice.13`},null]}],[`du`,`ev`,`str`,`^hearth`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Eumaeus · `,`/str`,`/ev`,`~ret`,{"->":`voice.13`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],label:[{"temp=":`id`},`ev`,{"VAR?":`id`},`/ev`,[`du`,`ev`,`str`,`^shoreline`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Stop the farmhand`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,`ev`,{"f()":`listening`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Meet the farmhand`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.16`},null]}],`nop`,`
`,`ev`,`str`,`^Visit the skiff`,`/str`,`/ev`,`~ret`,{"->":`label.14`},null]}],[`du`,`ev`,`str`,`^shepherd`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`metAthena`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Speak to Athena`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^Speak to the shepherd`,`/str`,`/ev`,`~ret`,{"->":`label.14`},null]}],[`du`,`ev`,`str`,`^rope`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Search the beach`,`/str`,`/ev`,`~ret`,{"->":`label.14`},null]}],[`du`,`ev`,`str`,`^pen`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Mend the pen`,`/str`,`/ev`,`~ret`,{"->":`label.14`},null]}],[`du`,`ev`,`str`,`^grove`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Watch from the olives`,`/str`,`/ev`,`~ret`,{"->":`label.14`},null]}],[`du`,`ev`,`str`,`^farmer`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Speak to Eumaeus`,`/str`,`/ev`,`~ret`,{"->":`label.14`},null]}],[`du`,`ev`,`str`,`^well`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Speak by the well`,`/str`,`/ev`,`~ret`,{"->":`label.14`},null]}],[`du`,`ev`,`str`,`^hearth`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Sit by the fire`,`/str`,`/ev`,`~ret`,{"->":`label.14`},null]}],[`du`,`ev`,`str`,`^rest`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Rest at the hut`,`/str`,`/ev`,`~ret`,{"->":`label.14`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],hint:[{"temp=":`id`},`ev`,{"VAR?":`id`},`/ev`,[`du`,`ev`,`str`,`^shoreline`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Last chance before he leaves`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,`ev`,`str`,`^Ask about the crossing before dusk`,`/str`,`/ev`,`~ret`,{"->":`hint.14`},null]}],[`du`,`ev`,`str`,`^shepherd`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Down on the shore · Free`,`/str`,`/ev`,`~ret`,{"->":`hint.14`},null]}],[`du`,`ev`,`str`,`^rope`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Look around the old cave · Free`,`/str`,`/ev`,`~ret`,{"->":`hint.14`},null]}],[`du`,`ev`,`str`,`^pen`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`rope`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Use the rope · Free`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^A spare rope would save time`,`/str`,`/ev`,`~ret`,{"->":`hint.14`},null]}],[`du`,`ev`,`str`,`^grove`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Find out where his loyalty lies`,`/str`,`/ev`,`~ret`,{"->":`hint.14`},null]}],[`du`,`ev`,`str`,`^farmer`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,!1,{"f()":`proof`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You can show your scar in private`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],`nop`,`
`,`ev`,{"f()":`listening`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The farmhand can hear you`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],`nop`,`
`,`ev`,`str`,`^Decide how much to tell him`,`/str`,`/ev`,`~ret`,{"->":`hint.14`},null]}],[`du`,`ev`,`str`,`^well`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,!0,{"f()":`proof`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Show your scar away from the yard`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],`nop`,`
`,`ev`,`str`,`^Only Eumaeus can hear you`,`/str`,`/ev`,`~ret`,{"->":`hint.14`},null]}],[`du`,`ev`,`str`,`^hearth`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`suspicion`},0,`>`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He’s wary of questions`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.8`},null]}],`nop`,`
`,`ev`,{"f()":`emptyPlace`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^A place set for someone absent`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.14`},null]}],`nop`,`
`,`ev`,{"f()":`canConfide`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Ask in confidence about Penelope`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.20`},null]}],`nop`,`
`,`ev`,`str`,`^He may need a reason to trust you`,`/str`,`/ev`,`~ret`,{"->":`hint.14`},null]}],[`du`,`ev`,`str`,`^rest`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Skip the remaining daylight`,`/str`,`/ev`,`~ret`,{"->":`hint.14`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],prompt:[{"temp=":`id`},`ev`,{"VAR?":`id`},`/ev`,[`du`,`ev`,`str`,`^shoreline`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He’s untying the skiff. Give him your last silver to keep the story out of town?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,`ev`,`str`,`^The lad knows every sailor in the bay. Ask him why the harbour is so quiet?`,`/str`,`/ev`,`~ret`,{"->":`prompt.14`},null]}],[`du`,`ev`,`str`,`^shepherd`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`metAthena`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^A familiar face draws eyes. Shall I give you the face of an old beggar?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^You walked past a goddess, Odysseus. Shall I give you a face no one here will know?`,`/str`,`/ev`,`~ret`,{"->":`prompt.14`},null]}],[`du`,`ev`,`str`,`^rope`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`rushed`},{"VAR?":`giftsHidden`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The gifts still glint in the open. Hide them and bring the rope back for the pen?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,`ev`,`str`,`^A coil of good rope lies beside the cave. I could put it to use at the pen.`,`/str`,`/ev`,`~ret`,{"->":`prompt.14`},null]}],[`du`,`ev`,`str`,`^pen`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`rope`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The rope I found fits the gate. I can mend it in minutes.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^The latch is fraying. Splicing it takes time. Perhaps there’s spare rope by the cave.`,`/str`,`/ev`,`~ret`,{"->":`prompt.14`},null]}],[`du`,`ev`,`str`,`^grove`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^From here I can hear Eumaeus at his evening prayers. Should I stay a while?`,`/str`,`/ev`,`~ret`,{"->":`prompt.14`},null]}],[`du`,`ev`,`str`,`^farmer`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"f()":`opening`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"f()":`opening_prompt`},`/ev`,`~ret`,`
`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,!1,{"f()":`proof`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^I’d know my king by the old scar on his leg. We’re alone. You can speak freely.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],`nop`,`
`,`ev`,{"f()":`listening`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Who are you, stranger? Mind your words. The lad in the straw hat carries every story to town.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.19`},null]}],`nop`,`
`,`ev`,{"VAR?":`guise`},`str`,`^`,`/str`,`!=`,{"VAR?":`turn`},0,`==`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The lad’s gone down to the bay. Just us now. Who are you, stranger?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.33`},null]}],`nop`,`
`,`ev`,`str`,`^You ask after Odysseus like a friend. Who are you, stranger?`,`/str`,`/ev`,`~ret`,{"->":`prompt.14`},null]}],[`du`,`ev`,`str`,`^well`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"f()":`remembersFace`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`guise`},`str`,`^late`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You have a different face, but I know that voice. My king carried a scar from a boar.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,`ev`,`str`,`^I’d still stand by my king. A boar left a scar on his leg. Could you be him?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,!0,{"f()":`proof`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You mended my gate. I’ll hear you out. My king had a scar from a boar. Do you?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],`nop`,`
`,`ev`,{"VAR?":`turn`},0,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Even that lad can’t hear us here. Now, stranger, who are you?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.21`},null]}],`nop`,`
`,`ev`,`str`,`^Only the olives are listening. Who are you, stranger?`,`/str`,`/ev`,`~ret`,{"->":`prompt.14`},null]}],[`du`,`ev`,`str`,`^hearth`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`suspicion`},0,`>`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^I’ll share my bread. I won’t share the queen’s business with someone I can’t trust.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.8`},null]}],`nop`,`
`,`ev`,{"f()":`emptyPlace`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^My master sat there. His wife still keeps his place, too.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.14`},null]}],`nop`,`
`,`ev`,{"f()":`canConfide`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Come closer. What do you want to know of the queen?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.20`},null]}],`nop`,`
`,`ev`,`str`,`^The queen has troubles enough. Why would a stranger ask about her?`,`/str`,`/ev`,`~ret`,{"->":`prompt.14`},null]}],[`du`,`ev`,`str`,`^rest`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^If I take my place by the hearth now, the day’s opportunities will pass.`,`/str`,`/ev`,`~ret`,{"->":`prompt.14`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],yes:[{"temp=":`id`},`ev`,{"VAR?":`id`},`/ev`,[`du`,`ev`,`str`,`^shoreline`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Buy his silence`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,`ev`,`str`,`^Ask about ships`,`/str`,`/ev`,`~ret`,{"->":`yes.14`},null]}],[`du`,`ev`,`str`,`^shepherd`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Take the disguise`,`/str`,`/ev`,`~ret`,{"->":`yes.14`},null]}],[`du`,`ev`,`str`,`^rope`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Take the rope`,`/str`,`/ev`,`~ret`,{"->":`yes.14`},null]}],[`du`,`ev`,`str`,`^pen`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`rope`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Use the rope`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^Splice the latch`,`/str`,`/ev`,`~ret`,{"->":`yes.14`},null]}],[`du`,`ev`,`str`,`^grove`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Listen quietly`,`/str`,`/ev`,`~ret`,{"->":`yes.14`},null]}],[`du`,`ev`,`str`,`^farmer`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"f()":`opening`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Tell a Cretan tale`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,{"VAR?":`tale`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Keep my secret`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.12`},null]}],`nop`,`
`,`ev`,`str`,`^Tell a Cretan tale`,`/str`,`/ev`,`~ret`,{"->":`yes.14`},null]}],[`du`,`ev`,`str`,`^well`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`claim`},`str`,`^doubted`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Leave it`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,`ev`,{"VAR?":`tale`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Keep my secret`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.16`},null]}],`nop`,`
`,`ev`,`str`,`^Tell a Cretan tale`,`/str`,`/ev`,`~ret`,{"->":`yes.14`},null]}],[`du`,`ev`,`str`,`^hearth`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`suspicion`},0,`>`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Offer an apology`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.8`},null]}],`nop`,`
`,`ev`,{"f()":`emptyPlace`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Ask about his wife`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.14`},null]}],`nop`,`
`,`ev`,{"VAR?":`observed`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Mention his prayer`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.20`},null]}],`nop`,`
`,`ev`,`str`,`^Ask about Penelope`,`/str`,`/ev`,`~ret`,{"->":`yes.14`},null]}],[`du`,`ev`,`str`,`^rest`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Rest until morning`,`/str`,`/ev`,`~ret`,{"->":`yes.14`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],no:[{"temp=":`id`},`ev`,{"VAR?":`id`},`/ev`,[`du`,`ev`,`str`,`^shepherd`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Stay as I am`,`/str`,`/ev`,`~ret`,{"->":`no.10`},null]}],[`du`,`ev`,`str`,`^farmer`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,!1,{"f()":`proof`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Show my scar`,`/str`,`/ev`,`~ret`,{"->":`no.5.b.7`},null]}],`nop`,`
`,`ev`,`str`,`^Reveal my name`,`/str`,`/ev`,`~ret`,{"->":`no.10`},null]}],[`du`,`ev`,`str`,`^well`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,!0,{"f()":`proof`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Show my scar`,`/str`,`/ev`,`~ret`,{"->":`no.6.b.7`},null]}],`nop`,`
`,`ev`,`str`,`^Reveal my name`,`/str`,`/ev`,`~ret`,{"->":`no.10`},null]}],[`du`,`ev`,`str`,`^hearth`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"f()":`confidant`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Leave it`,`/str`,`/ev`,`~ret`,{"->":`no.7.b.6`},null]}],`nop`,`
`,`ev`,`str`,`^Press for names`,`/str`,`/ev`,`~ret`,{"->":`no.10`},null]}],[`du`,`ev`,`str`,`^rest`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Keep exploring`,`/str`,`/ev`,`~ret`,{"->":`no.10`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^Leave it`,`/str`,`/ev`,`~ret`,null],name_spoken:[{"temp=":`inEarshot`},`ev`,{"VAR?":`inEarshot`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^overheard`,`/str`,`/ev`,{"VAR=":`word`,re:!0},{"->":`.^.^.^.5`},null]}],`nop`,`
`,`ev`,{"VAR?":`inEarshot`},`/ev`,`~ret`,null],action_done:[`ev`,{"VAR?":`turn`},2,`>=`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`==`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^spread`,`/str`,`/ev`,{"VAR=":`word`,re:!0},`ev`,`str`,`^Too late. The lad took your name to town. A suitor watches the road.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.12`},null]}],`nop`,`
`,`ev`,{"VAR?":`turn`},2,`==`,{"VAR?":`word`},`str`,`^stopped`,`/str`,`!=`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The farmhand has left for town.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.26`},null]}],`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],road_taken:[`ev`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^spread`,`/str`,`/ev`,{"VAR=":`word`,re:!0},{"->":`.^.^.^.8`},null]}],`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],town_note:[`ev`,{"VAR?":`word`},`/ev`,[`du`,`ev`,`str`,`^spread`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^The suitors have heard a rumour of your return.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],[`du`,`ev`,`str`,`^overheard`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^The lad knows your name. Reach the skiff before dusk.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],[`du`,`ev`,`str`,`^stopped`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^The farmhand agreed to keep quiet.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],`pop`,`nop`,`
`,`ev`,{"VAR?":`privateClaim`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Only Eumaeus heard you at the well. The road is quiet.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],`nop`,`
`,`ev`,`str`,`^No word of your return has reached town.`,`/str`,`/ev`,`~ret`,null],well_found:[`ev`,`str`,`^A well behind the olives. From here I can barely hear the yard.`,`/str`,`/ev`,`~ret`,null],bread_note:[`ev`,{"VAR?":`welcomeAs`},`str`,`^bare`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Over bread, Eumaeus almost called me by another name.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.8`},null]}],`nop`,`
`,`ev`,`str`,`^Eumaeus still sets a place for his absent master.`,`/str`,`/ev`,`~ret`,null],resolve:[{"temp=":`isSecond`},{"temp=":`id`},`ev`,{"VAR?":`turn`},3,`>=`,{"VAR?":`id`},{"f()":`offered`},`!`,`||`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.12`},null]}],`nop`,`
`,`ev`,{"VAR?":`isSecond`},{"VAR?":`id`},{"f()":`second`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.22`},null]}],`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,{"temp=":`text`},`ev`,{"VAR?":`id`},`/ev`,[`du`,`ev`,`str`,`^shepherd`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^late`,`/str`,`/ev`,{"VAR=":`guise`,re:!0},`ev`,!0,`/ev`,{"VAR=":`metAthena`,re:!0},`ev`,{"VAR?":`word`},`str`,`^quiet`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Athena brushes your cheek. Your back bends. A beggar’s staff rests in your hand.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.21`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^Athena changes your face. The farmhand still remembers the name you gave.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.21`},null]}],`nop`,`
`,`ev`,{"VAR?":`text`},`/ev`,`~ret`,{"->":`.^.^.^.43`},null]}],[`du`,`ev`,`str`,`^rope`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,!0,`/ev`,{"VAR=":`rope`,re:!0},`ev`,{"VAR?":`rushed`},{"VAR?":`giftsHidden`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,!0,`/ev`,{"VAR=":`giftsHidden`,re:!0},`ev`,0,{"VAR?":`suspicion`},1,`-`,`MAX`,`/ev`,{"VAR=":`suspicion`,re:!0},`
`,`ev`,`str`,`^You hide the gifts in the cave and take the rope. No riches left to give you away.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.14`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^You take the coil. Mending the pen will cost no daylight.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.14`},null]}],`nop`,`
`,{"->":`.^.^.^.43`},null]}],[`du`,`ev`,`str`,`^pen`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,!0,`/ev`,{"VAR=":`helped`,re:!0},`ev`,0,{"VAR?":`suspicion`},1,`-`,`MAX`,`/ev`,{"VAR=":`suspicion`,re:!0},`
`,`ev`,{"VAR?":`suspicion`},0,`>`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The gate holds. Eumaeus nods, but keeps watching you.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.22`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^Eumaeus tests the knot and smiles. He beckons you closer to the fire.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.22`},null]}],`nop`,`
`,{"->":`.^.^.^.43`},null]}],[`du`,`ev`,`str`,`^grove`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,!0,`/ev`,{"VAR=":`observed`,re:!0},`ev`,{"VAR?":`welcomeAs`},`str`,`^`,`/str`,`!=`,{"VAR?":`claim`},`str`,`^doubted`,`/str`,`==`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^“Zeus, send my master home.” He still hopes, even though he doubted me.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.21`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"f()":`confidant`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Eumaeus sets aside the finest cut. “Zeus, let his son come home safely too.”`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.6`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^“Zeus, send my master home.” He’s loyal. If I earn his trust, my scar could prove my name.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`.^.^.^.21`},null]}],`nop`,`
`,{"->":`.^.^.^.43`},null]}],[`du`,`ev`,`str`,`^well`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`id`},{"VAR?":`isSecond`},{"f()":`claim_words`},`/ev`,{"temp=":`text`,re:!0},`
`,{"->":`.^.^.^.43`},null]}],[`du`,`ev`,`str`,`^farmer`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`id`},{"VAR?":`isSecond`},{"f()":`claim_words`},`/ev`,{"temp=":`text`,re:!0},`
`,{"->":`.^.^.^.43`},null]}],[`du`,`ev`,`str`,`^hearth`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`isSecond`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,!0,`/ev`,{"VAR=":`pressed`,re:!0},`ev`,{"VAR?":`suspicion`},1,`+`,{"VAR=":`suspicion`,re:!0},`/ev`,`ev`,`str`,`^“Who sent you to ask which servants are loyal?” Eumaeus turns away. He’ll keep you away from the prince.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.7`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`suspicion`},0,`>`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`suspicion`},1,`-`,{"VAR=":`suspicion`,re:!0},`/ev`,`ev`,!0,`/ev`,{"VAR=":`asked`,re:!0},`ev`,`str`,`^You apologise. “We’ve both known hard days,” he says. “I’ll speak more gently of you.”`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.8`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"f()":`canConfide`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,!0,`/ev`,{"VAR=":`asked`,re:!0},`ev`,!0,`/ev`,{"VAR=":`weaving`,re:!0},`ev`,{"f()":`emptyPlace`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^“Penelope unpicked her weaving each night to keep the suitors waiting. She bought her son time.”`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.14`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^“The queen still weeps for him. She unpicked her weaving each night to keep the suitors waiting.” Your son might listen if you speak of her.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.14`},null]}],`nop`,`
`,{"->":`.^.^.^.6`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,!0,`/ev`,{"VAR=":`pressed`,re:!0},`ev`,{"VAR?":`suspicion`},1,`+`,{"VAR=":`suspicion`,re:!0},`/ev`,`ev`,`str`,`^“What business is she of yours?” Eumaeus draws the door shut. He suspects you’re here for the suitors.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`.^.^.^.8`},null]}],`nop`,`
`,{"->":`.^.^.^.7`},null]}],`nop`,`
`,{"->":`.^.^.^.43`},null]}],[`du`,`ev`,`str`,`^shoreline`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`word`},`str`,`^overheard`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^stopped`,`/str`,`/ev`,{"VAR=":`word`,re:!0},`ev`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The lad pockets your silver. “I saw a traveller. That’s all.” Your name is safe. Eumaeus still has doubts.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.16`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^The lad pockets your silver. “One old beggar on the hill. That’s all I saw.” Your name is safe. Eumaeus still has his doubts.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.16`},null]}],`nop`,`
`,{"->":`.^.^.^.11`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,!0,`/ev`,{"VAR=":`heard`,re:!0},`ev`,`str`,`^“The suitors took a ship to lie in wait for the prince.” You can warn Telemachus that his enemies may follow him home.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.11`},null]}],`nop`,`
`,{"->":`.^.^.^.43`},null]}],[`du`,`ev`,`str`,`^rest`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,2,`/ev`,{"VAR=":`turn`,re:!0},`ev`,`str`,`^You settle by the fire and let the last of the daylight slip away.`,`/str`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.43`},null]}],`pop`,`nop`,`
`,`ev`,{"VAR?":`text`},`str`,`^`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.53`},null]}],`nop`,`
`,`ev`,{"VAR?":`id`},`str`,`^rope`,`/str`,`==`,{"VAR?":`id`},`str`,`^pen`,`/str`,`==`,{"VAR?":`rope`},`&&`,`||`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`text`},`/ev`,`~ret`,{"->":`.^.^.^.71`},null]}],`nop`,`
`,`ev`,{"VAR?":`turn`},1,`+`,{"VAR=":`turn`,re:!0},`/ev`,`ev`,{"f()":`action_done`},`/ev`,{"temp=":`after`},`
`,`ev`,{"VAR?":`after`},`str`,`^`,`/str`,`!=`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`text`},`str`,`^ `,`/str`,`+`,{"VAR?":`after`},`+`,`/ev`,{"temp=":`text`,re:!0},{"->":`.^.^.^.92`},null]}],`nop`,`
`,`ev`,{"VAR?":`text`},`/ev`,`~ret`,null],claim_words:[{"temp=":`isSecond`},{"temp=":`id`},`ev`,{"VAR?":`isSecond`},`!`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`tale`},{"VAR?":`claim`},`str`,`^none`,`/str`,`!=`,`||`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.11`},null]}],`nop`,`
`,`ev`,!0,`/ev`,{"VAR=":`tale`,re:!0},`ev`,`str`,`^You tell a tale of Crete and a king still alive. Eumaeus shakes his head. “Eat. You owe me no stories.”`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],`nop`,`
`,`ev`,{"VAR?":`id`},`str`,`^well`,`/str`,`==`,{"f()":`proof`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`id`},`str`,`^well`,`/str`,`==`,`/ev`,{"VAR=":`privateClaim`,re:!0},`ev`,{"VAR?":`claim`},`str`,`^doubted`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,0,{"VAR?":`suspicion`},1,`-`,`MAX`,`/ev`,{"VAR=":`suspicion`,re:!0},`
`,{"->":`.^.^.^.17`},null]}],`nop`,`
`,`ev`,`str`,`^known`,`/str`,`/ev`,{"VAR=":`claim`,re:!0},`ev`,{"VAR?":`welcomeAs`},`str`,`^`,`/str`,`!=`,{"VAR?":`privateClaim`},`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He traces the scar and embraces you. “My king. Let the boy hear it from you.”`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.35`},null]}],`nop`,`
`,`ev`,{"VAR?":`privateClaim`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He touches the scar. “My king.” He sets out bread for two. “Let the boy hear it from you.”`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.41`},null]}],`nop`,`
`,`ev`,`str`,`^He traces the scar. “My king!” He embraces you. “Your son must hear it from you.”`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.18`},null]}],`nop`,`
`,`ev`,`str`,`^doubted`,`/str`,`/ev`,{"VAR=":`claim`,re:!0},`ev`,{"VAR?":`suspicion`},1,`+`,{"VAR=":`suspicion`,re:!0},`/ev`,`ev`,{"VAR?":`id`},`str`,`^well`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,!0,`/ev`,{"VAR=":`privateClaim`,re:!0},`ev`,{"VAR?":`guise`},`str`,`^`,`/str`,`!=`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^“I’ve heard too many tales of my master.” Eumaeus draws back. No one else heard your name.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],`nop`,`
`,`ev`,`str`,`^“I’ve fed too many false kings.” Eumaeus draws back. No one else heard your name.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.40`},null]}],`nop`,`
`,`ev`,{"f()":`listening`},{"f()":`name_spoken`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`guise`},`str`,`^`,`/str`,`!=`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^“I’ve heard too many tales of my master.” The farmhand heard you. Catch him at the skiff before your next errand.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,`ev`,`str`,`^“Another false king!” The farmhand heard you. Catch him at the skiff before your next errand.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.47`},null]}],`nop`,`
`,`ev`,{"VAR?":`guise`},`str`,`^`,`/str`,`!=`,{"VAR?":`turn`},0,`==`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^“I’ve heard too many tales of my master.” Eumaeus draws back. No one else heard your name.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.61`},null]}],`nop`,`
`,`ev`,`str`,`^“Don’t trade on a dead man’s name.” Eumaeus steps back. “I’ll warn the boy.”`,`/str`,`/ev`,`~ret`,null],scene_cloak:[`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^One cold night outside Troy I had no cloak. Odysseus sent a man off on an errand so I could use the cloak he left behind. `,`#`,`^speaker:Odysseus`,`/#`,`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^A clever way to ask. Here, take my spare cloak for the night. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],scene_voyage:[`ev`,`str`,`^At sea`,`/str`,{"f()":`who`},`out`,`/ev`,`^In Sparta, Athena warned Telemachus of the suitors’ ambush. His ship slips past them in the night. `,`#`,`^speaker:At sea`,`/#`,`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Put me ashore here at first light. Take the ship on to town. I’ll go to the swineherd. `,`#`,`^speaker:Telemachus`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],scene_welcome:[`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Listen. Footsteps, yet not a bark. Look at their tails! A friend is coming. `,`#`,`^speaker:Odysseus`,`/#`,`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Telemachus! My sweet boy, you’re alive. Let me look at you. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],scene_message:[`ev`,{"f()":`wary`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Stay there, stranger. What do you want with me? `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.5`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Stay seated, stranger. We’ll find room. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.5`},null]}],`nop`,`
`,`ev`,{"f()":`confidant`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^A friend of our house, my boy. You can trust him. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.12`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`word`},`str`,`^spread`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^The farmhand’s taken this man’s claim to town. The suitors will hear. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.10`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`suspicion`},0,`>`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Be careful, my boy. I don’t trust his questions. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.8`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`helped`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^He mended my gate without asking for a thing. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.6`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^A guest under my roof. I leave him in your care. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`.^.^.^.8`},null]}],`nop`,`
`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,{"->":`.^.^.^.12`},null]}],`nop`,`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Go quickly, Eumaeus. Tell my mother I’m safe. Tell her alone. `,`#`,`^speaker:Telemachus`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],both:[`ev`,{"VAR?":`welcomeAs`},`str`,`^`,`/str`,`!=`,{"VAR?":`heard`},`&&`,{"VAR?":`weaving`},`&&`,`/ev`,`~ret`,null],scene_bond:[`ev`,{"f()":`both`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Your mother undid the weaving to protect you. Now the suitors have a ship watching for you. `,`#`,`^speaker:Odysseus`,`/#`,`
`,{"->":`.^.^.^.5`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`heard`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Those men at sea will be coming back. Don’t let them catch you on the road. `,`#`,`^speaker:Odysseus`,`/#`,`
`,{"->":`.^.^.^.6`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Your mother undid the web at night. She’s been protecting your place here. `,`#`,`^speaker:Odysseus`,`/#`,`
`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`.^.^.^.5`},null]}],`nop`,`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^You’ve been listening. Perhaps I was too quick to judge you. `,`#`,`^speaker:Telemachus`,`/#`,`
`,`ev`,`void`,`/ev`,`->->`,null],scene_visit:[`ev`,`str`,`^Athena`,`/str`,{"f()":`who`},`out`,`/ev`,`^Your son can’t see me. But the dogs can. See how they shrink away? `,`#`,`^speaker:Athena`,`/#`,`
`,`ev`,{"VAR?":`suspicion`},2,`>=`,{"VAR?":`helpedSon`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Athena`,`/str`,{"f()":`who`},`out`,`/ev`,`^He won’t stay alone with you. You gave him too many reasons for doubt. He’s leaving for town. `,`#`,`^speaker:Athena`,`/#`,`
`,{"->":`.^.^.^.22`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Athena`,`/str`,{"f()":`who`},`out`,`/ev`,`^He was a baby when you left. Tell him who you are now, or let him go. `,`#`,`^speaker:Athena`,`/#`,`
`,{"->":`.^.^.^.10`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"f()":`wary`},{"VAR?":`helpedSon`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Athena`,`/str`,{"f()":`who`},`out`,`/ev`,`^Your son is wary. Show him your face now or he’ll leave without you. `,`#`,`^speaker:Athena`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^Athena`,`/str`,{"f()":`who`},`out`,`/ev`,`^It’s time. Let him see his father. If you wait, he’ll leave for town. `,`#`,`^speaker:Athena`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,{"->":`.^.^.^.22`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],scene_missed:[`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Tell Eumaeus I’ve gone ahead. `,`#`,`^speaker:Telemachus`,`/#`,`
`,`ev`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^I watched him go. Athena, give me a beggar’s face. I’ll find my son in the palace. `,`#`,`^speaker:Odysseus`,`/#`,`
`,{"->":`.^.^.^.21`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"f()":`thinks`},`out`,`/ev`,`^I watched him go. Now I’ll have to find my son in a palace full of enemies. `,`#`,`^thought:Odysseus`,`/#`,`
`,{"->":`.^.^.^.21`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],scene_reveal:[`ev`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Why do you look at me like that? `,`#`,`^speaker:Telemachus`,`/#`,`
`,`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^You were small enough to carry in one arm. I’m your father. `,`#`,`^speaker:Odysseus`,`/#`,`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Strangers have promised his return all my life. How can I believe you? `,`#`,`^speaker:Telemachus`,`/#`,`
`,`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Look at me, Telemachus. You have my eyes. Your mother always said so. `,`#`,`^speaker:Odysseus`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"f()":`wary`},{"VAR?":`helpedSon`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Eumaeus warned me about you. An old man one moment, a god the next! `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Your clothes, your face … you must be a god! `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^No god. I’m your father, the man you grieve for. `,`#`,`^speaker:Odysseus`,`/#`,`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^No mortal could change like this. Some spirit is playing with me. `,`#`,`^speaker:Telemachus`,`/#`,`
`,`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Athena made me old and made me young again. After twenty years, my son, I’m home. `,`#`,`^speaker:Odysseus`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],scene_embrace:[`ev`,`str`,`^The farm`,`/str`,{"f()":`who`},`out`,`/ev`,`^They hold each other and weep. For a long time neither can speak. `,`#`,`^speaker:The farm`,`/#`,`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^There are more than a hundred of them. How can the two of us stand against so many? `,`#`,`^speaker:Telemachus`,`/#`,`
`,`ev`,`str`,`^Odysseus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Athena and Zeus stand with us. Go on to the palace tomorrow. I’ll come later, as a beggar. `,`#`,`^speaker:Odysseus`,`/#`,`
`,`ev`,{"f()":`ending`},`/ev`,[`du`,`ev`,`str`,`^household`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Eumaeus can let you in by the servants’ door. The three of us will keep the secret. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.43`},null]}],[`du`,`ev`,`str`,`^rumour`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Your name’s already on the road to town. They’ll watch the gate. I’ll look for another way in. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.43`},null]}],[`du`,`ev`,`str`,`^uneasy`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Father, you risked too much. I won’t bring the servants into this. You’ll have to enter alone. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.43`},null]}],[{"->":`.^.b`},{b:[`pop`,`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Even Mother must wait. We’ll keep this between us. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.43`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],scene_return:[`ev`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Dusk`,`/str`,{"f()":`who`},`out`,`/ev`,`^Before Eumaeus returns, Athena gives you a beggar’s face for the road to town. `,`#`,`^speaker:Dusk`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^Dusk`,`/str`,{"f()":`who`},`out`,`/ev`,`^Athena makes you old again before Eumaeus returns. `,`#`,`^speaker:Dusk`,`/#`,`
`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,`ev`,`str`,`^Eumaeus`,`/str`,{"f()":`who`},`out`,`/ev`,`^The queen knows you’re safe. I saw another ship coming in. The suitors are back. `,`#`,`^speaker:Eumaeus`,`/#`,`
`,`ev`,{"f()":`ending`},`/ev`,[`du`,`ev`,`str`,`^household`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Watch the servants’ door for us tomorrow, old friend. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.30`},null]}],[`du`,`ev`,`str`,`^rumour`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Keep him clear of the main gate. Word travels fast. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.30`},null]}],[`du`,`ev`,`str`,`^uneasy`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^I’ll go ahead. Let the stranger find his own way. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.30`},null]}],[{"->":`.^.b`},{b:[`pop`,`
`,`ev`,`str`,`^Telemachus`,`/str`,{"f()":`who`},`out`,`/ev`,`^Tomorrow, bring our guest to town. I’ll go ahead. `,`#`,`^speaker:Telemachus`,`/#`,`
`,{"->":`.^.^.^.30`},null]}],`nop`,`
`,`ev`,`void`,`/ev`,`->->`,null],choice1:[`ev`,{"VAR?":`stage`},`/ev`,[`du`,`ev`,`str`,`^dogs`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Crouch low`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,`ev`,`str`,`^Crouch & drop staff`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],[`du`,`ev`,`str`,`^message`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"f()":`confidence`},`!`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],`nop`,`
`,`ev`,{"f()":`both`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Tell of loom and ambush`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.13`},null]}],`nop`,`
`,`ev`,{"VAR?":`heard`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Warn of the ambush`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.19`},null]}],`nop`,`
`,`ev`,`str`,`^Speak of the loom`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],[`du`,`ev`,`str`,`^visit`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`suspicion`},2,`>=`,{"VAR?":`helpedSon`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.11`},null]}],`nop`,`
`,`ev`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Tell him my name`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.21`},null]}],`nop`,`
`,`ev`,`str`,`^Show my face`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],choice2:[`ev`,{"VAR?":`stage`},`/ev`,[`du`,`ev`,`str`,`^dogs`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Call for help`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],[`du`,`ev`,`str`,`^message`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"f()":`confidence`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Say nothing`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`.^.^.^.7`},null]}],[`du`,`ev`,`str`,`^visit`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`suspicion`},2,`>=`,{"VAR?":`helpedSon`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.11`},null]}],`nop`,`
`,`ev`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Say nothing`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.21`},null]}],`nop`,`
`,`ev`,`str`,`^Stay hidden`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.7`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],ending_title:[{"temp=":`r`},`ev`,{"VAR?":`r`},`/ev`,[`du`,`ev`,`str`,`^secret`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^The secret reunion`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],[`du`,`ev`,`str`,`^household`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^A trusted household`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],[`du`,`ev`,`str`,`^uneasy`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^An uneasy alliance`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],[`du`,`ev`,`str`,`^rumour`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^A dangerous rumour`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],[`du`,`ev`,`str`,`^missed`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^A missed reunion`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],ending_text:[{"temp=":`r`},`ev`,{"VAR?":`r`},`/ev`,[`du`,`ev`,`str`,`^secret`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Your son goes ahead. Eumaeus will escort a stranger through the palace gates. Only Telemachus knows your face.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],[`du`,`ev`,`str`,`^household`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Eumaeus and Telemachus both know you. The swineherd will admit you through the servants’ entrance and keep watch.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],[`du`,`ev`,`str`,`^uneasy`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Your son believes you but refuses to bring the household into your plans. You must approach the palace without his escort.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],[`du`,`ev`,`str`,`^rumour`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^A farmhand carried your name to town. The suitors are watching the main gate. Your son must find another way in for you.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],[`du`,`ev`,`str`,`^missed`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Telemachus left for town without recognising you. You must find another chance to speak to him in private.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],impression_farmer:[`ev`,{"f()":`confidant`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He knows your name and has pledged his help.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.4`},null]}],`nop`,`
`,`ev`,{"VAR?":`suspicion`},0,`>`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He’s wary of you and protective of the prince.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.12`},null]}],`nop`,`
`,`ev`,{"VAR?":`claim`},`str`,`^doubted`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He doubts your claim but won’t turn you away.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.22`},null]}],`nop`,`
`,`ev`,{"f()":`trusted`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He trusts you as a guest. Your name is still safe.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.28`},null]}],`nop`,`
`,`ev`,`str`,`^He offers shelter to a stranger. His confidence must be earned.`,`/str`,`/ev`,`~ret`,null],impression_son:[`ev`,{"VAR?":`waiting`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He left without learning who you are.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.4`},null]}],`nop`,`
`,`ev`,{"VAR?":`met`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"f()":`ending`},`str`,`^uneasy`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He knows you but doubts your judgement.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],`nop`,`
`,`ev`,`str`,`^He knows you and will help.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,`ev`,{"f()":`wary`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Eumaeus fears for his safety. Expect a wary welcome.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.16`},null]}],`nop`,`
`,`ev`,{"VAR?":`guise`},`str`,`^bare`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^He was a baby when you left. Will he know you?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.26`},null]}],`nop`,`
`,`ev`,`str`,`^He hasn’t seen through your disguise.`,`/str`,`/ev`,`~ret`,null],account_title:[{"temp=":`i`},`ev`,{"VAR?":`i`},`/ev`,[`du`,`ev`,0,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^13 · The mist lifts`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,1,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^14 · The swineherd`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,2,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^15 · The crossing`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,3,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^16 · Father and son`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],account_homer:[{"temp=":`i`},`ev`,{"VAR?":`i`},`/ev`,[`du`,`ev`,0,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Athena veils Ithaca in mist, so that Odysseus does not know his own land and has time to hear her plan. She appears as a young shepherd. Odysseus invents a Cretan past. They hide his gifts in the cave of the Nymphs before she disguises him.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,1,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Odysseus sits down and drops his stick. Eumaeus drives off four dogs, feeds him and hears a long Cretan tale. He lends him a cloak.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,2,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Athena warns Telemachus in Sparta. He avoids the ambush, lands away from town and sends his ship ahead.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,3,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^The dogs welcome Telemachus. He sends Eumaeus to Penelope. Only Odysseus and the dogs see Athena. Father and son reunite and plan in secret.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],account_adaptation:[{"temp=":`i`},`ev`,{"VAR?":`i`},`/ev`,[`du`,`ev`,0,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`guise`},`str`,`^`,`/str`,`!=`,{"VAR?":`rushed`},`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The mist clears when Athena names the island, earlier than in Homer. After that the game lets you climb in your own face and seek her help later. The farmhand is invented.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.12`},null]}],`nop`,`
`,`ev`,`str`,`^The mist clears when Athena names the island, earlier than in Homer, so you can see the cave as she points to it. The game compresses the coastline. Athena’s owl is a visual clue. All dialogue is newly written.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,1,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`welcomeAs`},`str`,`^`,`/str`,`!=`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^The empty stool and the early chance to prove your name are inventions. In Homer, Eumaeus sees the scar in Book 21.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.10`},null]}],`nop`,`
`,`ev`,`str`,`^The well meeting, farm tasks, farmhand, lookout and deadline are inventions. Argos appears at the palace in Book 17.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,2,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^We reuse Phorcys Bay to show a landing elsewhere on Ithaca. The game skips his companions’ stories and the prophet Theoclymenus.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],[`du`,`ev`,3,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^The farmyard stands in for the hut and its surroundings. The conversation and the suitors’ return are condensed.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.9`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],account_journey:[{"temp=":`i`},`ev`,`str`,`^`,`/str`,`/ev`,{"temp=":`t`},`ev`,{"VAR?":`i`},`/ev`,[`du`,`ev`,0,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`suppliedArrival`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Story so far · The gifts were hidden. `,`/str`,`/ev`,{"temp=":`t`,re:!0},`ev`,{"VAR?":`welcomeAs`},`str`,`^bare`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`t`},`str`,`^Odysseus reached the farm in his own face.`,`/str`,`+`,{"temp=":`t`,re:!0},`/ev`,{"->":`.^.^.^.16`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`t`},`str`,`^Athena disguised Odysseus before the climb.`,`/str`,`+`,{"temp=":`t`,re:!0},`/ev`,{"->":`.^.^.^.16`},null]}],`nop`,`
`,`ev`,{"VAR?":`guise`},`str`,`^late`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`t`},`str`,`^ You returned for a disguise.`,`/str`,`+`,{"temp=":`t`,re:!0},`/ev`,{"->":`.^.^.^.26`},null]}],`nop`,`
`,`ev`,{"VAR?":`t`},`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,{"VAR?":`guise`},`str`,`^`,`/str`,`!=`,{"VAR?":`rushed`},`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You climbed without a disguise. `,`/str`,`/ev`,{"temp=":`t`,re:!0},`ev`,{"VAR?":`guise`},`str`,`^late`,`/str`,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`t`},`str`,`^You went back to Athena for one. `,`/str`,`+`,{"temp=":`t`,re:!0},`/ev`,{"->":`.^.^.^.15`},null]}],`nop`,`
`,`ev`,{"VAR?":`giftsHidden`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`t`},`str`,`^The gifts are safe.`,`/str`,`+`,{"temp=":`t`,re:!0},`/ev`,{"->":`.^.^.^.22`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`t`},`str`,`^You left the gifts in sight.`,`/str`,`+`,{"temp=":`t`,re:!0},`/ev`,{"->":`.^.^.^.22`},null]}],`nop`,`
`,`ev`,{"VAR?":`t`},`/ev`,`~ret`,{"->":`.^.^.^.18`},null]}],`nop`,`
`,`ev`,{"VAR?":`rushed`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You climbed straight to the farm. Athena disguised you on the steps. `,`/str`,`/ev`,{"temp=":`t`,re:!0},`ev`,{"VAR?":`rope`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`t`},`str`,`^You hid the gifts later.`,`/str`,`+`,{"temp=":`t`,re:!0},`/ev`,{"->":`.^.^.^.12`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`t`},`str`,`^Your gifts remained on the shore.`,`/str`,`+`,{"temp=":`t`,re:!0},`/ev`,{"->":`.^.^.^.12`},null]}],`nop`,`
`,`ev`,{"VAR?":`t`},`/ev`,`~ret`,{"->":`.^.^.^.24`},null]}],`nop`,`
`,`ev`,`str`,`^You hid the gifts and took the disguise, as in Homer.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.15`},null]}],[`du`,`ev`,1,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`suppliedArrival`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Story so far · Eumaeus drove off the dogs. `,`/str`,`/ev`,{"temp=":`t`,re:!0},{"->":`.^.^.^.7`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`called`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You called for help instead of crouching. `,`/str`,`/ev`,{"temp=":`t`,re:!0},{"->":`.^.^.^.6`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`rushed`},{"VAR?":`guise`},`str`,`^`,`/str`,`!=`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You crouched without a staff. `,`/str`,`/ev`,{"temp=":`t`,re:!0},{"->":`.^.^.^.12`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,`str`,`^You dropped the staff. `,`/str`,`/ev`,{"temp=":`t`,re:!0},{"->":`.^.^.^.12`},null]}],`nop`,`
`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`.^.^.^.7`},null]}],`nop`,`
`,`ev`,{"VAR?":`claim`},`str`,`^none`,`/str`,`!=`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`welcomeAs`},`str`,`^`,`/str`,`!=`,{"VAR?":`word`},`str`,`^quiet`,`/str`,`!=`,`&&`,{"VAR?":`privateClaim`},`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`t`},`str`,`^You gave your name in the yard, then proved it by the well. `,`/str`,`+`,{"temp=":`t`,re:!0},`/ev`,{"->":`.^.^.^.18`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`privateClaim`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`t`},`str`,`^Only Eumaeus heard your claim at the well. `,`/str`,`+`,{"temp=":`t`,re:!0},`/ev`,{"->":`.^.^.^.6`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`t`},`str`,`^You spoke your name early. `,`/str`,`+`,{"temp=":`t`,re:!0},`/ev`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`.^.^.^.18`},null]}],`nop`,`
`,`ev`,{"VAR?":`t`},`str`,`^In Homer, Eumaeus recognises the scar in Book 21.`,`/str`,`+`,{"temp=":`t`,re:!0},`/ev`,{"->":`.^.^.^.18`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`tale`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`t`},`str`,`^You told the Cretan story.`,`/str`,`+`,{"temp=":`t`,re:!0},`/ev`,{"->":`.^.^.^.6`},null]}],[{"->":`.^.b`},{b:[`
`,`ev`,{"VAR?":`t`},`str`,`^You kept your name secret without the Cretan story.`,`/str`,`+`,{"temp=":`t`,re:!0},`/ev`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,{"->":`.^.^.^.18`},null]}],`nop`,`
`,`ev`,{"VAR?":`t`},`/ev`,`~ret`,{"->":`.^.^.^.15`},null]}],[`du`,`ev`,2,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`earlyRoad`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You took the road alone. Your son made his own way to town.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,`str`,`^Your son came home under Athena’s guidance. He needed no signal from shore.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.15`},null]}],[`du`,`ev`,3,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,{"VAR?":`earlyRoad`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^You left without telling Telemachus who you are. He still thinks his father is missing.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.6`},null]}],`nop`,`
`,`ev`,{"VAR?":`result`},`str`,`^`,`/str`,`!=`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,{"VAR?":`result`},{"f()":`ending_text`},`/ev`,`~ret`,`
`,{"->":`.^.^.^.16`},null]}],`nop`,`
`,{"->":`.^.^.^.15`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],account_alternate:[{"temp=":`i`},`ev`,{"VAR?":`i`},0,`==`,{"VAR?":`rushed`},`&&`,{"VAR?":`earlyRoad`},{"VAR?":`i`},1,`>=`,`&&`,`||`,{"VAR?":`i`},1,`==`,{"VAR?":`called`},{"VAR?":`claim`},`str`,`^none`,`/str`,`!=`,`||`,{"VAR?":`tale`},`!`,`||`,`&&`,`||`,{"VAR?":`i`},3,`==`,{"VAR?":`result`},`str`,`^secret`,`/str`,`!=`,{"VAR?":`helpedSon`},`||`,`&&`,`||`,`/ev`,`~ret`,null],road_note:[`ev`,`str`,`^You chose the road before the reunion. The weaver in town might help you reach your son.`,`/str`,`/ev`,`~ret`,null],place_name:[`ev`,{"VAR?":`metAthena`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Phorcys Bay`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.4`},null]}],`nop`,`
`,`ev`,`str`,`^An unknown shore`,`/str`,`/ev`,`~ret`,null],mist_blocks:[`ev`,`str`,`^You can’t make out the way up in this mist.`,`/str`,`/ev`,`~ret`,null],scenery_label:[{"temp=":`id`},`ev`,{"VAR?":`id`},`/ev`,[`du`,`ev`,`str`,`^skiff`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Inspect the skiff`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.8`},null]}],[`du`,`ev`,`str`,`^house`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Look inside`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.8`},null]}],[`du`,`ev`,`str`,`^pen`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^Watch the pigs`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.8`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],scenery_text:[{"temp=":`id`},`ev`,{"VAR?":`id`},`/ev`,[`du`,`ev`,`str`,`^skiff`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^A little fishing boat. The Phaeacian ship is long gone.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.8`},null]}],[`du`,`ev`,`str`,`^house`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^A bed of brushwood. The smoke smells of olive wood.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.8`},null]}],[`du`,`ev`,`str`,`^pen`,`/str`,`==`,`/ev`,{"->":`.^.b`,c:!0},{b:[`pop`,`
`,`ev`,`str`,`^He keeps the pen in good repair. Whom does he expect to come home?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.8`},null]}],`pop`,`nop`,`
`,`ev`,`str`,`^`,`/str`,`/ev`,`~ret`,null],journal_note:[{"temp=":`isFree`},{"temp=":`book`},`ev`,{"VAR?":`book`},13,`==`,{"VAR?":`metAthena`},`!`,`&&`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Where have they left me? I know nothing of this shore.`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.11`},null]}],`nop`,`
`,`ev`,{"VAR?":`book`},13,`==`,`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Twenty years away. What has become of my house?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.19`},null]}],`nop`,`
`,`ev`,{"VAR?":`isFree`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
`,`ev`,`str`,`^Who can I trust before nightfall?`,`/str`,`/ev`,`~ret`,{"->":`.^.^.^.25`},null]}],`nop`,`
`,`ev`,`str`,`^My son’s safety depends on secrecy.`,`/str`,`/ev`,`~ret`,null],"global decl":[`ev`,!1,{"VAR=":`in_game`},`str`,`^`,`/str`,{"VAR=":`stage`},`str`,`^`,`/str`,{"VAR=":`guise`},!1,{"VAR=":`called`},`str`,`^`,`/str`,{"VAR=":`welcomeAs`},!1,{"VAR=":`suppliedArrival`},!1,{"VAR=":`giftsHidden`},0,{"VAR=":`turn`},!1,{"VAR=":`foundWell`},!1,{"VAR=":`privateClaim`},!1,{"VAR=":`rushed`},!1,{"VAR=":`metAthena`},!1,{"VAR=":`rope`},!1,{"VAR=":`helped`},!1,{"VAR=":`observed`},!1,{"VAR=":`asked`},!1,{"VAR=":`weaving`},!1,{"VAR=":`pressed`},!1,{"VAR=":`heard`},!1,{"VAR=":`tale`},`str`,`^none`,`/str`,{"VAR=":`claim`},0,{"VAR=":`suspicion`},`str`,`^quiet`,`/str`,{"VAR=":`word`},!1,{"VAR=":`helpedSon`},!1,{"VAR=":`waiting`},!1,{"VAR=":`met`},`str`,`^`,`/str`,{"VAR=":`result`},!1,{"VAR=":`earlyRoad`},`/ev`,`end`,null]}],listDefs:{}},km=`turn.foundWell.privateClaim.rushed.guise.welcomeAs.suppliedArrival.metAthena.giftsHidden.rope.helped.observed.asked.weaving.pressed.heard.tale.claim.suspicion.word.helpedSon.waiting.met.result.called.earlyRoad`.split(`.`),Am=new pf(Om);function jm(e,t){Am.ResetState();let n=Am.variablesState;n.$(`in_game`,!0),n.$(`stage`,t);for(let t of km)t in e&&n.$(t,e[t]??``)}var Mm=(e,t)=>t+`|`+km.map(t=>e[t]).join(`|`),Nm=new Map;function Pm(e,t,...n){let r=t+`(`+n.join(`,`)+`)`+Mm(e,``);return Nm.has(r)||(Nm.size>2e4&&Nm.clear(),jm(e,``),Nm.set(r,Am.EvaluateFunction(t,n,!1))),Nm.get(r)}Object.fromEntries([`secret`,`household`,`uneasy`,`rumour`,`missed`].map(e=>[e,[Pm({},`ending_title`,e),Pm({},`ending_text`,e)]]));var Fm=`#ffbd41`;function Im(e){let t=R(F,24.8+e*1.05,ku,-4.1+e%2*1.02),n=R(t),r=[`#ffebc2`,`#d28a52`,`#fff7df`][e],i=`#613a31`;V(n,r,0,.69,0,.34,.39,.6),V(n,r,0,1.02,.44,.24,.37,.243),V(n,r,0,1.25,.57,.246,.27,.3),V(n,i,0,1.14,.787,.171,.143,.135),V(n,r,0,.99,.724,.072,.194,.076),U(n,r,[0,.84,-.47],[0,1.03,-.66],.081),H(n,`#ba3620`,0,.977,.41,.248,.262,.077),V(n,Fm,0,.89,.66,.068);let a=[];for(let e of[-1,1]){V(n,i,e*.156,1.29,.75,.047),U(n,r,[e*.16,1.34,.5],[e*.39,1.29,.39],.085,.047),U(n,i,[e*.122,1.4,.545],[e*.154,1.685,.41],.063,.044),U(n,i,[e*.154,1.685,.41],[e*.19,1.68,.26],.044,.012);for(let n of[-1,1]){let o=R(t,e*.17,.53,n*.333);H(o,r,0,-.215,0,.084,.05,.47),V(o,i,0,-.46,.02,.075,.093,.091),du(o,void 0,!1),a.push(o)}}du(n,void 0,!1);let o=bu(0,ku,0,.66,.83);return(r,i,s,c,l)=>{o.visible=t.visible=l,t.position.set(i,ku,s),o.position.set(i,ku+.048,s),t.rotation.y=c?1.57:-1.19+I(r*.87+e)*.43,n.rotation.x=.085*I(r*3+e)+(c?0:.3),a.forEach((t,n)=>t.rotation.x=c?.63*I(14*r+e)*(n===0||n===3?1:-1):0)}}var Lm=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function Rm({him:e,still:t,indoors:n,hearth:r}){let i=Math.max(0,xp(e.x,e.z)),a=Math.exp(-i/7),o=tu((e.y-2)/11),s=Math.exp(-Lm(e,r)/5),c=Lm(e,qf)<3.4&&t>.8;return{sea:Lm(e,Vf)<3?.55:Math.exp(-.1*i-.09*Math.max(0,e.y)),wind:n?0:o*(.3+.7*a)*(1-.8*s),spring:n?.25:Math.exp(-Lm(e,Y)/4.5),fire:s,lyre:c?tu((t-.8)/3):0}}var zm;function Bm(){let e=$u();if(e)return zm||(zm=e.ctx.createGain(),zm.gain.value=1.7,zm.connect(e.out)),{ctx:e.ctx,out:zm}}var Vm;function Hm({ctx:e}){if(!Vm){Vm=e.createBuffer(1,e.sampleRate*4,e.sampleRate);let t=Vm.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}let t=e.createBufferSource();return t.buffer=Vm,t.loop=!0,t}function Um(e,t,n,r,i,a=0,o=0){let{ctx:s,out:c}=e,l=s.currentTime+.01+o,u=Hm(e),d=s.createBiquadFilter(),f=s.createGain(),p=s.createStereoPanner();d.type=t,d.frequency.value=n,f.gain.setValueAtTime(1e-5,l),f.gain.linearRampToValueAtTime(r,l+Math.min(.012,i/4)),f.gain.exponentialRampToValueAtTime(1e-5,l+i),p.pan.value=tu(a,-.8,.8),u.connect(d).connect(f).connect(p).connect(c),u.start(l,Math.random()*3),u.stop(l+i+.02)}function Wm({ctx:e,out:t},n,r,i,a=0){let o=e.currentTime+.01+a,s=e.createStereoPanner();s.pan.value=tu(i,-.8,.8),s.connect(t);for(let[t,i,a]of[[1,1,.55],[1.52,.6,.34],[2.76,.35,.16],[4.1,.16,.07]]){let c=e.createOscillator(),l=e.createGain();c.frequency.value=n*t,l.gain.setValueAtTime(1e-5,o),l.gain.linearRampToValueAtTime(r*i,o+.004),l.gain.exponentialRampToValueAtTime(1e-5,o+a),c.connect(l).connect(s),c.start(o),c.stop(o+a+.02)}}function Gm(e,t){let n=Bm();if(!(!n||e>9))for(let e=0;e<16;e++)Um(n,`bandpass`,900+500*Math.random(),.05*(1-e/18),.05,t/8+e*.03,e*.055+Math.random()*.02)}function Km(){let e=Bm();if(!e)return;let{ctx:t,out:n}=e;Um(e,`bandpass`,1500,.035,1.1);for(let e=0;e<13;e++){let r=t.currentTime+.05+e*.075+Math.random()*.03,i=t.createOscillator(),a=t.createGain(),o=380+e*34+Math.random()*90;i.frequency.setValueAtTime(o,r),i.frequency.exponentialRampToValueAtTime(o*1.7,r+.05),a.gain.setValueAtTime(1e-5,r),a.gain.linearRampToValueAtTime(.03,r+.008),a.gain.exponentialRampToValueAtTime(1e-5,r+.07),i.connect(a).connect(n),i.start(r),i.stop(r+.09)}}function qm(){let e,t,n,r,i=0,a=1,o=0,s=[];function c(i){let a=(e,t,n)=>{let r=i.ctx.createBiquadFilter(),a=i.ctx.createGain(),o=Hm(i);return r.type=e,r.frequency.value=t,r.Q.value=n,a.gain.value=0,o.connect(r).connect(a).connect(i.out),o.start(0,Math.random()*3),{filter:r,gain:a}},o=a(`bandpass`,480,1.1);e=o.gain,t=o.filter,n=a(`bandpass`,1900,.7).gain,r=a(`lowpass`,230,.4).gain}return l=>{let u=Bm();if(!u)return;e||c(u);let{him:d,t:f,gone:p,goats:m,hearth:h}=l,g=u.ctx.currentTime,_=Rm(l),v=(e,t)=>e.gain.setTargetAtTime(t,g,.35),y=.55+.3*I(f*.41)+.15*I(f*1.13+2);if(v(e,.3*_.wind*y),t.frequency.setTargetAtTime(380+330*y,g,.5),v(n,.075*_.spring*(.9+.1*I(f*7))),v(r,.16*_.fire),rd(.34*_.sea),dd(_.lyre>0,.22*_.lyre),_.fire>.12&&g>o&&(o=g+.05+Math.random()**2*.7,Um(u,`highpass`,1700+2200*Math.random(),.11*_.fire*(.3+Math.random()),.018+.03*Math.random(),(h.x-d.x)/8)),m.forEach((e,t)=>{if(s[t]??=g+Math.random()*2,g<s[t])return;s[t]=g+(e.startled?.16:.9+3.2*Math.random());let n=Lm(e,d);if(n>26)return;let r=.05*Math.exp(-n/7.5),i=[610,742,548,830,676][t%5],a=(e.x-d.x)/8;Wm(u,i,r,a),Math.random()<.5&&Wm(u,i*1.01,r*.6,a,.13)}),i+=p,i>.86){i=0,a=-a;let e=.8+.4*Math.random();d.y<.7&&xp(d.x,d.z)<8?Um(u,`bandpass`,1300,.03*e,.13,a*.1):l.indoors||vp(d.x,d.z)?(Um(u,`lowpass`,420,.13*e,.07,a*.1),Um(u,`bandpass`,2300,.035*e,.03,a*.1)):Um(u,`lowpass`,300,.16*e,.09,a*.1)}}}var Jm=[`#7f9a3a`,`#96ad45`,`#6b8834`,`#abbd52`],Ym=`#8a4f2e`,Xm=`#6b3a24`;function Zm(e,t,n,r,i=0){Jp(e,n,r*.8);let a=Math.floor(Math.abs(I(e*12.9+n*78.2))*4);for(let o=0;o<4;o++){let s=i+o*1.7,c=o?r*.55:0,l=r*(o?.62:.85);V(nu,Jm[(a+o)%4],e+c*L(s),t+l*.55,n+c*I(s),l,l*.82,l,s,o>1)}}function Qm(e,t,n,r,i,a=7){for(let o=0;o<a;o++){let s=o*2.4,c=r*Math.sqrt((o+.5)/a);V(nu,i[o%i.length],e+c*L(s),t+o%3*.05,n+c*I(s),.1,.085,.1,o,!0)}}function $m(e,t){let n=X(e,t),r=R(z,e,n,t,-.12);for(let e=0;e<2;e++)for(let t=0;t<11;t++){let n=(t+e*.5)/11*Zl;B(r,eu(Au),.78*I(n),.17+e*.33,.78*L(n),.46,.32,.34,n)}H(r,`#16707f`,0,.5,0,.62,.62,.05,14),H(r,`#2fb9bd`,.05,.53,.06,.4,.4,.02,12);for(let e of[-1,1])U(r,Ym,[e*.86,0,0],[e*.8,1.72,0],.11,.09);U(r,Ym,[-1.12,1.62,0],[1.12,1.76,0],.11,.1),H(r,`#e2b76c`,0,1.69,0,.17,.17,.4).rotation.z=Math.PI/2,U(r,`#e2b76c`,[0,1.55,0],[0,1.05,0],.025),H(r,Xm,0,.9,0,.19,.14,.28);for(let e=-4;e<=4;e++)for(let t=0;t<2;t++)B(r,eu(Au),e*.5+t%2*.2,.17+t*.32,-1.55+.05*e*e*.4,.5,.33,.42,e*.05);for(let[r,i,a,o]of[[-1.75,.2,.42,3],[-1.25,.42,.38,4],[-.7,.35,.3,2],[.55,.38,.27,1],[1.5,.15,.4,3]]){Zm(e+r,n+i,t-1.85,a,r*7);for(let s=0;s<o;s++)V(nu,s%2?`#ef7f97`:`#d8416d`,e+r+.34*I(s*2.3+r*5),n+i+a*(.75+.35*L(s*1.9+r)),t-1.6,.1,.09,.1,s,!0)}Ru(r,1.35,0,.35,.72),Ru(r,1.62,0,-.3,.52),Kp(e,t,1.05),Kp(e-1.3,t-1.6,.6),Kp(e+1.3,t-1.6,.6)}function eh(){let e=Y.y,t={x:Y.x-3.1,z:Y.z-1.5},n=R(z,t.x,e,t.z,.3);B(n,`#f3e2cd`,0,.42,0,.92,.84,.62),B(n,`#fff1dc`,0,.88,0,1.14,.14,.8),B(n,`#2f8c91`,0,.7,.32,.92,.1,.02),H(n,`#c8662f`,.22,1.02,0,.2,.09,.15),V(n,`#7a2c56`,.22,1.08,0,.14,.04,.14);for(let[e,t,r]of[[-.28,.1,`#e8a93a`],[-.14,.2,`#d8542f`],[-.32,-.12,`#b9c24e`]])V(n,r,e,1.02,t,.1);Kp(t.x,t.z,.7),Qm(t.x-.1,e+.12,t.z+.75,.3,[`#fff6e2`],4),Ru(z,t.x-.95,e,t.z+.25,.62);for(let[t,n,r]of[[-4.4,-3.2,.7],[-1.4,-4.6,.6],[3.9,-2.6,.55],[4.6,.4,.5],[-3.6,2.1,.6],[3.2,2.9,.65]])Zm(Y.x+t,e,Y.z+n,r,t);for(let t=0;t<16;t++){let n=.2+t*.13,r=Y.x+(Y.r+.75)*L(n),i=Y.z+(Y.r+.75)*I(n);U(nu,t%3?`#8aa33c`:`#a9b84c`,[r,e,i],[r+.1*I(t*4),e+.65+.3*I(t*2)**2,i],.035,.01,4)}let r=new Ai(new ga(.3,1.75),new vi({color:`#8ff0ea`,transparent:!0,opacity:.85,side:2}));r.position.set(Y.x+1.85,e+.8,Y.z-1.3),r.rotation.set(-.2,-.2,0),F.add(r);for(let[t,n,r,i]of[[2.35,.8,-1.9,.6],[1.35,.75,-2.15,.62],[1.9,1.5,-2.3,1]])V(z,eu(Au),Y.x+t,e+n*.6,Y.z+r,i,n,i,t);let i=Array.from({length:5},()=>{let e=new Ai(new ha(.09),new vi({color:`#e9fffb`}));return F.add(e),e});return t=>{r.scale.x=1+.16*I(t*9),i.forEach((n,r)=>{let i=(t*1.4+r/5)%1;n.position.set(Y.x+1.8+.4*L(r*2.6)*i,e+.45*I(i*Math.PI)-.05,Y.z-1.15+.4*I(r*2.6)*i),n.scale.setScalar(1-i*.8)})}}function th(){let e=Gf.x-5.6,t=Gf.z+.5,n=R(z,e,X(e,t),t,.25);for(let[e,t,r]of[[-.95,1.5,-.7],[.95,1.62,-.62],[-1.02,1.12,.75],[1,1.2,.8]])U(n,Ym,[e,-.2,r],[e*.96,t,r*.96],.06,.045);for(let e=0;e<6;e++){let t=e/6,r=(e+1)/6,i=(e,t)=>[-1.05+2.1*e,(t?1.52:1.13)+.1*e-.16*I(e*Math.PI),t?-.78:.86];uu(n,e%2?`#fff0cf`:`#c2452f`,[i(t,!0),i(t,!1),i(r,!1),i(t,!0),i(r,!1),i(r,!0)])}B(n,`#2f8c91`,.1,.05,.1,1.35,.05,.85,.12),B(n,`#f2b84b`,.1,.075,.1,.16,.02,.85,.12),H(n,`#b9793a`,-.75,.16,.25,.25,.19,.28),V(n,`#e8a54a`,-.78,.33,.22,.15,.09,.11),V(n,`#d98d38`,-.66,.32,.32,.12,.08,.1),Ru(n,.85,0,.45,.42),Kp(e,t,1.05)}function nh(){let e=Uf.y;for(let t=0;t<4;t++)for(let n=0;n<6-t;n++)U(z,n%2?Ym:`#a2653c`,[13.75+.02*n,e+.14+t*.23,-54.6+n*.26+t*.13],[14.65,e+.14+t*.23,-54.6+n*.26+t*.13],.13);let t=R(z,24,e,-47.6,-.24);for(let e of[-1,1])U(t,Ym,[e*1.5,0,0],[e*1.56,1.85,0],.07,.05);U(t,`#e2b76c`,[-1.55,1.78,0],[1.55,1.78,0],.02);for(let[e,n,r,i,a]of[[-.9,.7,.95,`#de7a3a`,`#fff0cf`],[0,.62,.7,`#fff4de`,`#2f8c91`],[.86,.75,1.05,`#2f8c91`,`#f2b84b`]])B(t,i,e,1.76-r/2,0,n,r,.045),B(t,a,e,1.8-r,.012,n+.01,.1,.05);Kp(24,-47.6,.5),Ru(z,21.8,e,-39.7,.95),Ru(z,22.5,e,-39.9,.6),Kp(22.1,-39.8,.6);for(let[t,n,r]of[[17.2,-39.6,`#8a5a2c`],[21.6,-50.1,`#8a5a2c`]]){H(z,`#c98f45`,t,e+.22,n,.36,.27,.42,12),H(z,`#a86d31`,t,e+.4,n,.38,.37,.07,12);for(let i=0;i<9;i++)V(z,r,t+.2*L(i*2.4)*Math.sqrt(i/9),e+.45,n+.2*I(i*2.4)*Math.sqrt(i/9),.075);Kp(t,n,.3)}for(let[t,n]of[[14.4,-51.4],[15.1,-50.9],[18.1,-39.1],[27.6,-42.6],[12.6,-47],[27.9,-50.6]])Zm(t,e,n,.42,t),t<15&&Qm(t,e+.62,n+.12,.25,[`#fff6e2`],3)}var rh=[];function ih(){let e=[[1.3,-20],[2.3,-21.6],[-4.4,-24],[-6.2,-22.8],[-6.4,-20.6]].map(([e,t],n)=>{let r=F.children.length,i=Im(n%3),a=F.children.slice(r),o=R(F);return o.add(...a),{x:e,z:t,dx:0,dz:0,hop:0,turn:n*1.9,pose:i,parts:a,holder:o}});return e.forEach(e=>rh.push({x:e.x,z:e.z,startled:!1})),(t,n,r)=>e.forEach((e,i)=>{let a=e.x+e.dx-r.x,o=e.z+e.dz-r.z,s=Math.hypot(a,o)||1,c=s<3&&Math.hypot(e.dx,e.dz)<6;if(c){let t=e.dx+a/s*n*4.4,r=e.dz+(o-.8)/s*n*4.4;Zp(e.x+t,e.z+r)&&([e.dx,e.dz]=[t,r]),e.turn=Math.atan2(a,o-.8)}else s>9?(e.dx*=1-n*.3,e.dz*=1-n*.3):e.turn+=n*.25*I(t*.4+i*2);e.hop+=(Number(c)-e.hop)*Math.min(1,n*7);let l=e.x+e.dx,u=e.z+e.dz;Object.assign(rh[i],{x:l,z:u,startled:c}),e.pose(t,l,u,c,s<30),e.parts[0].rotation.y=e.turn,e.holder.position.y=X(l,u)-ku+e.hop*.42*Math.abs(I(t*8.5+i))})}function ah(){let e=Ql(303),t=[{x:20.2,z:-9.8},{x:8.4,z:-24.6},{x:30.5,z:-22.8},{x:-.6,z:-35.4}].map(t=>({...t,up:0,flying:!1,birds:Array.from({length:6},()=>{let t=R(F),n=R(t);return V(n,`#7a5a44`,0,.12,0,.08,.08,.14),V(n,`#f3dfc0`,0,.1,.05,.065,.06,.09),V(n,`#5b4335`,0,.2,.12,.06),du(n,void 0,!1),{root:t,wings:[-1,1].map(e=>{let n=R(t,0,.14,0);return uu(n,`#5b4335`,[[0,0,-.07],[0,0,.09],[e*.3,0,-.06]]),du(n,void 0,!1),{w:n,s:e}}),x:e(-1.2,1.2),z:e(-.8,.8),a:e(-.8,.8),k:e(.8,1.2)}})}));return(e,n,r)=>{for(let i of t){let t=Math.hypot(i.x-r.x,i.z-r.z);t<3.3&&(i.flying||Gm(t,i.x-r.x),i.flying=!0),t>14&&(i.flying=!1),i.up+=(+!!i.flying-i.up)*Math.min(1,n*.75),i.birds.forEach((n,r)=>{let a=i.up,o=i.x+n.x+a*(9*n.k+2*I(e+r)),s=i.z+n.z-a*(5+3*n.a);n.root.visible=a<.97&&t<26,n.root.position.set(o,X(i.x+n.x,i.z+n.z)+a*9*n.k,s),n.root.rotation.y=a>.02?2+n.a:r*2+.6*I(e*.7+r),n.root.rotation.x=a>.02?0:.5*Math.max(0,I(e*5+r*3));for(let{w:t,s:i}of n.wings)t.rotation.z=a>.02?i*I(e*24+r)*.9:i*-1.1})}}}function oh(){$m(19.9,-4.9),th(),nh();let e=[eh(),ih(),ah()];return(t,n,r)=>{for(let i of e)i(t,n,r)}}function sh(){let e=Ql(1700),t=Jf.y,n=R(z,Jf.x,t,Jf.z),r=(e,t,r,i,a,o=0)=>{B(n,`#ffe9c6`,e,o+a/2,t,r,a,i),B(n,`#b5472d`,e,o+a-.32,t,r+.06,.22,i+.06),B(n,`#fff3dc`,e,o+a+.12,t,r+.5,.26,i+.5),B(n,`#d9a566`,e,o+a+.27,t,r-.3,.08,i-.3)};r(0,-3,8.4,6,4.2),r(-.6,-5.2,6.2,3.6,2.8,4.2),r(-7,-1.4,4.4,8.6,3),r(7,-1.8,4.4,7.8,3.3),r(7.4,-4.2,3,3.2,1.9,3.3);let i=(e,t,r,i=0)=>{H(n,`#c23b2a`,e,i+r/2,t,.3,.22,r,10),H(n,`#2b2a3d`,e,i+r-.1,t,.42,.34,.24,10),H(n,`#ffe9c6`,e,i+.08,t,.34,.36,.16,10)};B(n,`#fff3dc`,0,3.62,1.2,8,.34,2.6),B(n,`#2f7f8a`,0,3.38,2.42,8,.2,.12);for(let e of[-3,-1.05,1.05,3])i(e,2.1,3.4);B(n,`#3a2020`,0,1.35,.03,1.9,2.7,.1);for(let e of[-2.6,-.6,1.4])B(n,`#4b2d3b`,e,5.7,-3.36,.8,1.1,.08);for(let e of[-8,-6.2,6.2,8])B(n,`#4b2d3b`,e,1.8,e<0?2.94:2.14,.6,.9,.08);for(let t=0;t<26;t++){let r=-10.6+t*.85;if(!(Math.abs(r)<1.5))for(let t=0;t<3;t++)B(n,eu(Au),r+t%2*.3,.3+t*.55,6.4,.86,.56,.7,e(-.04,.04))}for(let e of[-1,1]){B(n,`#fff3dc`,e*1.55,1.3,6.4,.7,2.7,.9);for(let t=0;t<9;t++)B(n,eu(Au),e*10.4,.7,6-t*.85,.7,1.6,.84)}B(n,`#b5472d`,0,2.75,6.4,4,.36,1);for(let[e,t,n]of[[-11.6,4,6],[-12.4,1,7.4],[-10.8,-5,6.4],[11.8,4.6,6.6],[12.6,1.4,5.6],[11.4,-5.4,7]])Iu(Jf.x+e,Jf.z+t,n,X(Jf.x+e,Jf.z+t)-.1);for(let t=0;t<15;t++){let n=Jf.x+15+t%5*4.1+e(-.6,.6),r=Jf.z+11-Math.floor(t/5)*4.4+e(-.6,.6),i=e(1.9,2.8),a=R(z,n,X(n,r)-.3,r,e(-.16,.16));if(B(a,`#fff0d4`,0,i/2,0,2.7,i,2.3),t%3)B(a,`#c9703f`,0,i+.1,0,3,.22,2.6);else for(let e of[-1,1]){let t=R(a,0,i+.36,e*.66);t.rotation.x=e*.5,B(t,`#d9a34a`,0,0,0,3.1,.16,1.62)}B(a,`#5b3524`,-.4,.75,1.17,.6,1.2,.05),B(a,`#2f7f8a`,.7,1.25,1.17,.45,.5,.05),t%2&&Zm(n+1.9,X(n+1.9,r+.8),r+.8,.7,t)}let a=new vi({color:`#fff0df`,transparent:!0,opacity:.42,depthWrite:!1}),o=new ma(1),s=Array.from({length:16},()=>{let e=new Ai(o,a);return F.add(e),e});return e=>s.forEach((n,r)=>{let i=(e*.035+r/16)%1,a=r%2?6.4:.6;n.position.set(Jf.x+a+i*6+.4*I(e*.5+r),t+6+i*13,Jf.z-4),n.scale.setScalar(I(Math.min(1,i*1.1)*Math.PI)*(.5+i*1.7))})}var ch=`#7c4526`,lh=[`#839e3b`,`#9fb74a`,`#6c8a33`,`#b3c456`];function uh(){let e=Ql(1396);ph(e),mh(e),hh(e);for(let[e,t,n]of[[7.7,1.9,1.02],[8.9,-8.3,.85],[10.4,-3.1,1.1]])Cu(e,X(e,t)-.05,t,n),Jp(e,t,n,.5);for(let[e,t,n]of[[9.4,-11.6,4.8],[10.2,-11.2,3.6],[-6.6,-8.4,4.4],[-7.3,-9.2,5.4]])Iu(e,t,n,X(e,t)-.05);for(let[e,t,n]of[[6.3,4.9,.75],[5.2,5.9,.6],[7.2,3.9,.7],[6.6,-.9,.42],[1.3,-5.9,.42],[.9,-7.2,.5],[.7,-9.4,.7],[3.2,-9.6,.5],[-5.4,-5.3,.6],[4.4,.2,.36]])Zm(e,Math.max(0,X(e,t))-.05,t,n,e*3);for(let t=0;t<420;t++){let t=Cp.getPointAt(e(.12,.93)),n=t.x+e(-1.9,.2),r=t.z+e(0,1.9);!Ep(n,r)||xp(n,r)<1.2||I(n*1.7+r)<.1||Math.hypot(n-If.x,r-If.z)<3.2||fh(n,r,2.1)||Lu(n,.02,r,e(.11,.34))}for(let t=0;t<240;t++){let n=e(-7,7),r=e(-5,6),i=e(.03,.12);!Ep(n,r)||xp(n,r)<.3||fh(n,r,1.8)||V(z,eu([`#ce9964`,`#ffe6b6`,`#e0a976`,`#ffefbd`]),n,.03,r,i,i*.2,i*.6,t,!0)}}var dh=dp.getSpacedPoints(120).filter(e=>e.y<2.5),fh=(e,t,n)=>dh.some(r=>Math.hypot(r.x-e,r.z-t)<n);function ph(e){let t=Cp.getLength();for(let n=0;n<t;n+=e(.66,.92)){let r=Cp.getPointAt(n/t),i=Cp.getTangentAt(n/t),a={x:i.z,z:-i.x};if(fh(r.x,r.z,2.2)||Math.abs(r.x-If.x)<3.3&&r.z<-3||xp(r.x,r.z)<-.6)continue;let o=Math.max(.7,X(r.x+a.x*1.5,r.z+a.z*1.5)+e(-.12,.3));for(let t=0;t<3;t++){let n=o*[e(.25,.5),e(.66,.92),1.04][t],s=.42*t-.32,c=e(-.25,.25);V(z,eu(Au),r.x+a.x*s+i.x*c,n*.47-.08,r.z+a.z*s+i.z*c,e(.6,.98),n*.6,e(.62,1.05),e(0,3)).rotation.z=e(-.18,.18)}bu(r.x-a.x*.75,.02,r.z-a.z*.75,1.5,1.2,.21),Kp(r.x,r.z,.72)}}function mh(e){for(let[t,n,r]of[[-3.6,5.6,.72],[-6.9,.4,.8],[-7.8,-2.2,1.15],[-8.6,1.2,.7],[-6.6,6.4,1.2],[3.9,6.2,.85],[6.6,6.6,1.3],[.6,7.6,.55],[-9.2,-4.6,1.5]])for(let i=0;i<6;i++){let a=t+(i?e(-r,r):0),o=n+(i?e(-r,r):0),s=i?e(.11,r*.6):r;V(z,eu(Au),a,-.06,o,s,s*e(.6,1.2),s*.88,e(0,3)),bu(a,0,o,s*1.44,s*1.33),s>.32&&Kp(a,o,s*.72)}}function hh(e){let{x:t,z:n}=Bf,r=X(t,n),i=R(z,t,r,n,-.1);bu(t,r+.02,n+.2,3.3,2.4,.5),B(i,`#ffe4ae`,0,.86,0,3.5,1.76,2.4);for(let t of[-1,1]){uu(i,`#ffde9e`,[[1.75*t,1.72,-1.2],[1.75*t,1.72,1.2],[1.75*t,2.56,0]]);for(let n=0;n<4;n++)B(i,eu(Au),t*1.71,.21+.41*n,1.14,e(.26,.4),.38,.28,e(-.05,.05));let n=R(i,0,2.6,0);n.scale.setScalar(.57),n.rotation.x=t*.499,Eu(n,`c`,t)}let a=R(i,0,.22,0);a.scale.setScalar(.57),Du(a,`c`);for(let t=0;t<8;t++)B(i,eu(Au),t*.45-1.55,.14,1.21,.43,e(.24,.42),.2);B(i,`#82442a`,-.55,.72,1.23,1.06,1.44,.12),B(i,`#381f1e`,-.55,.68,1.3,.84,1.32,.04);for(let e=0;e<5;e++)B(i,`#9b522a`,-.89+e*.12,.68,1.34,.11,1.3,.05);B(i,`#f5ce95`,-.55,.06,1.5,1.24,.14,.5),B(i,`#42292a`,.85,1.05,1.22,.6,.6,.1),B(i,`#367573`,.42,1.05,1.28,.27,.64,.07),B(i,`#367573`,1.28,1.05,1.28,.27,.64,.07);for(let e of[-1.75,.62])U(i,ch,[e,0,2.62],[e,1.86,2.58],.09,.075),B(i,`#8c512c`,e,1.8,1.95,.13,.12,1.6);for(let e=0;e<5;e++)B(i,`#804223`,-.57,1.88,1.4+e*.3,2.9,.09,.11);for(let a=0;a<58;a++){let o=-.57+e(-1.6,1.6),s=e(1.35,2.95),c=s>2.6&&e()<.4?e(.1,.5):0;V(nu,eu(lh),t+o*L(.1)-s*I(.1),r+e(1.86,2.08)-c,n+s*L(.1)+o*I(.1),.29,.16,.23,a,!0),a%5==0&&V(i,`#583462`,o,1.68-c,s,.075,.17,.09)}Ru(i,-1.4,0,1.75,.85),Ru(i,-1.95,0,2.05,.55),Ru(i,1.75,0,1.75,.95),B(i,`#9b5a30`,.75,.42,1.62,1.05,.09,.36);for(let e of[-1,1])B(i,`#7c4526`,.75+e*.4,.2,1.62,.1,.4,.3);V(i,`#e8a54a`,.55,.53,1.6,.14,.09,.11),U(i,ch,[2.75,0,.8],[2.8,1.7,.8],.07,.05),U(i,`#e2b76c`,[1.72,1.5,1.12],[2.8,1.6,.8],.02);for(let e=0;e<=7;e++){let t=e/7,n=1.8+t*.9;U(i,`#c9a26a`,[n,1.5+.1*t-.12*I(t*Math.PI),1.1-t*.3],[n+.05,.4+.2*I(e*1.4)**2,1.16-t*.3],.014,.014,3),e<6&&U(i,`#c9a26a`,[1.8,1.4-e*.16,1.12],[2.72,1.5-e*.17,.82],.012,.012,3)}for(let[e,t]of[[2.1,1.25],[2.4,1.4],[2.3,1.05]])H(i,`#c8662f`,e,.09,t,.13,.13,.12,8);for(let[e,r,i]of[[-.9,0,1.5],[.9,0,1.5],[-1.6,1.9,.55],[.62,2.6,.2],[.8,1.6,.5],[2.3,1,.65]])Kp(t+e,n+r,i)}var gh=[];function _h(e,t,n){let r={intensity:0,color:new Wn(e),position:new N,distance:t,decay:n};return gh.push(r),r}function vh(){let e=[];F.traverse(t=>t instanceof po&&e.push(t));for(let t of e)t.removeFromParent();let t=new po;return F.add(t),e=>{let n,r=1/0;for(let t of gh){let i=Math.hypot(t.position.x-e.x,t.position.z-e.z);t.intensity>.01&&i<r&&([n,r]=[t,i])}t.intensity=0,n&&(t.color.copy(n.color),t.position.copy(n.position),t.distance=n.distance,t.decay=n.decay,t.intensity=n.intensity*tu((21-r)/6))}}var yh=[`#b394a6`,`#9a83a0`,`#c2a3aa`,`#8d7a9a`];function bh(){let e=Ql(1396);xh(),Sh(),Kp(Pf.x,Pf.z,.95);let t=(e,t)=>[If.x+e,If.z+t];for(let[e,n,r,i,a]of[[-2.4,1.75,1.05,2.1,0],[-3,-.8,1.2,2.5,1],[-2.1,-2.5,1.25,2.7,1],[0,-3.1,1.4,2.9,1],[2.1,-2.5,1.25,2.6,1],[2.9,-.8,1.15,2.4,1],[2.35,1.75,1,2,0]]){let[o,s]=t(e,n);V(z,eu(Au),o,i*.45,s,r,i*.75,r*.95,e*3),a&&V(z,eu(yh),o-e*.2,i*.35,s-(n-.4)*.2,r*.86,i*.66,r*.8,e*5),Kp(o,s,r*.86)}let n=document.createElement(`canvas`);n.width=n.height=64;let r=n.getContext(`2d`),i=r.createRadialGradient(32,26,0,32,32,32);i.addColorStop(0,`#6b5670`),i.addColorStop(.6,`#8a7283e0`),i.addColorStop(1,`#b08a7800`),r.fillStyle=i,r.fillRect(0,0,64,64);let a=new Ai(new ta(3,24),new Oa({map:new Xi(n),roughness:1,transparent:!0,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(If.x,.09,If.z-.4),a.receiveShadow=!0,F.add(a);for(let[e,n,r]of[[-1.35,-1.55,.42],[1.25,-1.65,-.36]]){let[i,a]=t(e,n),o=R(z,i,.06,a,r);for(let e of[-1,1])V(o,`#d9c6c4`,e*.56,.72,0,.13,.78,.13,e);B(o,`#cdb7b8`,0,1.42,0,1.42,.17,.2);for(let e=0;e<9;e++){let t=.72+.3*I(e*1.9)**2;B(o,e%3?`#7a2c86`:`#9d46a0`,(e-4)*.108,1.36-t/2,.03,.1,t,.045)}Kp(i,a,.45)}for(let[e,n,r]of[[-2,.15,.36],[-1.75,-.6,.27],[-1.45,.4,.21]]){let[i,a]=t(e,n);V(z,`#d8c2b6`,i,.08+r,a,r,r*1.15,r),H(z,`#c4a89e`,i,.1+r*2.1,a,r*.5,r*.36,r*.4),V(z,`#f2a52b`,i,.1+r*2.26,a,r*.4,.05,r*.4);for(let e of[-1,1])V(z,`#c4a89e`,i+e*r,.1+r*1.5,a,.06,r*.4,.07)}Kp(...t(-1.85,-.1),.35);let[o,s]=t(1.75,.1);for(let t=0;t<10;t++){let n=t/10*Zl;V(z,eu([`#d8c2b6`,`#c9b1ad`]),o+.6*L(n),.1,s+.6*I(n),.2,e(.13,.2),.19,n)}let c=new Ai(new ta(.56,14),new vi({color:`#49d2cf`}));c.rotation.x=-Math.PI/2,c.position.set(o,.16,s),F.add(c),Kp(o,s,.45),V(z,eu(Au),If.x+2.8,2.2,If.z-.5,.62,.5,.6);let l=R(F);for(let[e,t,n,r,i,a]of[[-1.7,2.35,.55,1.5,.85,1.25],[.1,2.75,.75,1.5,.8,1.15],[1.75,2.35,.55,1.4,.85,1.25],[-1.5,2.9,-1.2,1.75,.95,1.5],[.9,3.05,-1.3,1.85,1.05,1.6],[-.2,3.1,-2.6,1.7,1,1.2]])V(l,eu(Au),If.x+e,t,If.z+n,r,i,a,e*2+n);for(let t=0;t<26;t++){let n=e(-2.1,2.1),r=e()<.5?e(0,.75):0;V(l,eu([`#5f7a35`,`#7d9440`,`#4c6530`]),If.x+n,2.75-.13*n*n-r,If.z+1.75-.08*n*n+e(-.1,.1),e(.14,.3),e(.12,.2),.15,t,!0)}let u=new Oa({vertexColors:!0,flatShading:!0,roughness:1,side:2,transparent:!0});du(l,u).renderOrder=2;let d=document.createElement(`canvas`);d.width=4,d.height=64;let f=d.getContext(`2d`),p=f.createLinearGradient(0,0,0,64);p.addColorStop(0,`#fff`),p.addColorStop(1,`#fff0`),f.fillStyle=p,f.fillRect(0,0,4,64);let m=new Ai(new na(.3,.95,3.2,14,1,!0),new vi({color:`#fff0b8`,map:new Xi(d),transparent:!0,opacity:0,depthWrite:!1,side:2,blending:2}));m.position.set(If.x+.1,1.65,If.z-.9),F.add(m);let h=_h(`#bfe6ff`,6,1.2);h.position.set(If.x+.3,1.9,If.z+.3);let g=Array.from({length:9},(e,t)=>{let n=new Ai(new ha(.05),new vi({color:t%3?`#ffbf2e`:`#5a3413`}));return n.scale.z=1.6,F.add(n),e=>{let r=e*(.5+.05*t)+t*2.1,i=.5+.5*I(r);n.position.set(If.x-1.7+i*1.5+.35*I(e*3.1+t*5),.95+.35*I(e*2.3+t)+.3*i,If.z+.2+i*2.9+.25*L(e*3.7+t)),n.rotation.y=r*3}}),_=R(F,Rf.open.x,.9,Rf.open.z);V(_,`#e3b48f`,0,0,0,1.15,1.08,.72),du(_);let v=Yp(Rf.open.x,Rf.open.z,.8),y=0,b=!1;return{seal(e=0){b||(b=!0,y=e,v(Rf.shut.x,Rf.shut.z,1.15))},update(e,t,n){u.opacity+=(+!n-u.opacity)*(1-Math.exp(-t*6)),u.depthWrite=u.opacity>.9,m.material.opacity=(1-u.opacity)*(.3+.04*I(e*1.1)),h.intensity=(1-u.opacity)*9;for(let t of g)t(e);b&&(y=Math.min(1,y+t*.75));let r=y*y*(3-2*y);_.position.x=Rf.open.x+(Rf.shut.x-Rf.open.x)*r,_.position.z=Rf.open.z+(Rf.shut.z-Rf.open.z)*r,_.children[0].rotation.z=-(Rf.shut.x-Rf.open.x)*r*.9}}}function xh(){let e=[z,nu].map(e=>e.children.length);Mf(Pf.x,0,Pf.z,1.95),[z,nu].forEach((t,n)=>{for(let r of t.children.slice(e[n]))r.rotation.order=`ZYX`,r.rotation.z=.2});for(let e=0;e<7;e++){let t=.4+e*.85;U(z,e%2?`#734732`:`#855035`,[Pf.x+.5*L(t),.3,Pf.z+.5*I(t)],[Pf.x+1.55*L(t),-.05,Pf.z+1.4*I(t)],.2,.06,5)}}function Sh(){let e=R(z,Nf.x-.3,.05,Nf.z+.85,.35);B(e,`#7a2c56`,0,.03,0,2.1,.06,1.05);for(let t of[-1,1])B(e,`#f0b546`,t*.9,.065,0,.09,.02,1.05),B(e,`#2b8a8a`,t*.74,.065,0,.07,.02,1.05);for(let[t,n,r,i,a]of[[.25,.05,.75,.36,.3],[.6,-.22,.4,.26,1],[-.2,.22,.44,.22,-.5]])V(e,`#fff4de`,t,.09,n,r,.09,i,a);V(e,`#fff9ea`,-.72,.12,0,.26,.11,.36)}function Ch(e,t){let n=new Ln;V(n,e,0,.494,0,.384,.379,.62);for(let t of[-1,1]){for(let r of[-1,1])H(n,e,t*.186,.17,r*.31,.103,.078,.31,6);V(n,`#30202b`,.137*t,.46,.755,.034),H(n,`#c9564d`,t*.2,.66,.5,.012,.119,.234,4).rotation.z=-.42*t}if(V(n,e,0,.42,.51,.312,.29,.283),V(n,`#ffac94`,0,.36,.81,.153,.106,.075),t){V(n,t,0,.66,-.04,.27,.25,.57);for(let e of[-1,1])H(n,`#fff3d6`,e*.15,.4,.8,.008,.035,.17,5)}return du(n)}function wh(e,t,n){let{geometry:r,material:i}=Ch(t,n),a=new Hi(r,i,e.length),o=bu(0,-9,0,1,1,.52),s=new Hi(o.geometry,o.material,e.length);F.remove(o),a.frustumCulled=s.frustumCulled=!1,a.receiveShadow=!0,F.add(s,a);let c=Ql(e.length*7+3),l=e.map(e=>({...e,pace:c(.16,.5),phase:c(0,Zl),roam:e.shy?.55:.12,dx:0,dz:0,turn:c(0,Zl)})),u=new In,d=new In;return d.rotation.x=-Math.PI/2,(e,t,n)=>{l.forEach((r,i)=>{if(e>.2&&Math.abs(r.z-n.z)>26)return;let o=e*r.pace+r.phase,c={x:r.x+r.dx-n.x,z:r.z+r.dz-n.z},l=Math.hypot(c.x,c.z)||1,f=r.shy&&l<1.9;if(f){r.dx+=c.x/l*t*3.4,r.dz+=c.z/l*t*3.4;let e=Math.atan2(c.x,c.z)-r.turn;r.turn+=Math.atan2(I(e),Math.cos(e))*Math.min(1,t*9)}else r.dx*=1-Math.min(1,t*.25),r.dz*=1-Math.min(1,t*.25),r.turn+=t*r.pace*.5*I(o*.7);let p=r.x+r.dx+r.roam*I(o),m=r.z+r.dz+r.roam*Math.cos(o*.8),h=X(p,m);u.position.set(p,h+(f?.07*Math.abs(I(e*17)):0),m),u.rotation.set(f?0:.1+.09*I(o*6),r.turn,0),u.scale.setScalar(r.size),u.updateMatrix(),a.setMatrixAt(i,u.matrix),d.position.set(p,h+.05,m),d.scale.set(r.size*.6,r.size*.6,1),d.updateMatrix(),s.setMatrixAt(i,d.matrix)}),a.instanceMatrix.needsUpdate=s.instanceMatrix.needsUpdate=!0}}function Th(){let e=Ch(`#b9785a`,`#4d2f2c`),t=bu(0,0,0,.8,.8,.52);return e.scale.setScalar(1.18),F.add(e),{mesh:e,shadow:t}}var Eh=[`#5f7a35`,`#7d9440`,`#4c6530`,`#94a550`],Dh=[`#c79a4c`,`#b5873f`,`#d8b063`,`#e2c07a`];function Oh(e,t,n,r,i=e=>0){let a=e.getLength();for(let o=0;o<a;){let s=r(.36,.66),c=Math.min(1,(o+s/2)/a),l=e.getPointAt(c),u=e.getTangentAt(c),d=Math.atan2(-u.z,u.x),f=t*(1-i(c))*(.9+.13*I(o*1.3));if(o+=s*.86,f<.15){if(r()<.55){let e=r(.12,.28),t=l.x+r(-.8,.8),n=l.z+r(-.2,1.2);V(z,eu(kf),t,X(t,n),n,e,e*.7,e,o)}}else for(let e=0;e<f;){let t=r(.24,.4);V(z,eu(kf),l.x+r(-.07,.07),X(l.x,l.z)+e+t*.36,l.z+r(-.07,.07),s*.64,t*.66,n*r(.5,.64),d+r(-.25,.25)),e+=t*.82}}}var kh=(e,t)=>new pa(new N(e.x,0,e.z),new N(t.x,0,t.z)),Ah=(e,t,n,r)=>new fa(Array.from({length:9},(i,a)=>{let o=a/9*Zl,s=n*(1+.09*I(a*2.4+r));return new N(e+s*L(o),0,t+s*I(o))}),!0);function jh(){let e=Ql(1412);for(let t of ep){Oh(t,1.02,.62,e);let n=t.getLength();for(let e=.2;e<n;e+=.45){let r=t.getPointAt(e/n);Kp(r.x,r.z,.36)}for(let r=0;r<n;r+=.24){if(I(r*.8+n)+.6*I(r*2.1)<-.1)continue;let i=t.getPointAt(r/n),a=i.x+e(-.2,.2),o=i.z+e(-.2,.2),s=X(i.x,i.z)+e(.95,1.3),c=e(.2,.4);V(nu,eu(Eh),a,s,o,c,c*.75,c,r,!0),e()<.5&&V(nu,`#fff6e6`,a+e(-.2,.2),s+c*.6,o+e(0,.25),.075,.06,.075,r)}}for(let e of[-1,1]){let t=Wf.x+e*(Wf.r-.05),n=X(t,Wf.z);U(z,`#7a4a2c`,[t,n-.1,Wf.z],[t+e*.12,n+1.75+e*.12,Wf.z+.05],.15,.11)}let t={x:Wf.x+1.65,y:Uf.y+1.95,z:Wf.z+.08};V(z,`#f1dfbd`,t.x,t.y,t.z,.2,.17,.24);for(let e of[-1,1])U(z,`#fff3d6`,[t.x+e*.08,t.y-.04,t.z+.18],[t.x+e*.2,t.y+.12,t.z+.3],.04,.012,5);let n=[],r=[];Xf.forEach(({x:t,z:r,r:i,sows:a},o)=>{Oh(Ah(t,r,i,o),.42,.4,e),Kp(t,r,i+.2);let s=X(t,r);if(o%2==0){let n=3.6+o*.7,a=t+i*.5*L(n),c=r+i*.5*I(n),l=R(z,a,s+1.15,c,o*1.3);l.rotation.z=.12;for(let t=0;t<9;t++){let n=t/9*Zl;U(l,eu(Dh),[0,.34,0],[.88*L(n),e(-.16,-.06),.88*I(n)],.13,.3,5)}for(let e of[.4,2.5,4.6])U(z,`#7a4a2c`,[a+.6*L(e),s,c+.6*I(e)],[a+.5*L(e),s+1.15,c+.5*I(e)],.055)}for(let s=0;s<a;s++){let c=s/a*Zl+o,l=a>1?i*.42:0;n.push({x:t+l*L(c),z:r+.15+l*I(c),size:e(.68,.84),shy:!1})}}),Kp(Zf.x,Zf.z,.65),Mf(Zf.x,Uf.y-.05,Zf.z,1.4);let i={x:Zf.x-1.5,z:Zf.z+1.3};n.push({...i,size:.9,shy:!0});for(let t=0;t<5;t++)r.push({x:i.x+.95*L(t*1.3+.4),z:i.z+.8*I(t*1.3+.4),size:e(.34,.42),shy:!0});let a=[];for(let t=0;t<400&&a.length<11;t++){let t=e(0,Zl),n=Math.sqrt(e()),r=Gf.x+n*Gf.w*L(t),i=Gf.z+n*Gf.d*I(t);a.some(e=>Math.hypot(e.x-r,e.z-i)<1.7)||a.push({x:r,z:i,size:e(.7,1),shy:!0})}let o=[wh(n,`#fc9a7c`),wh(r,`#ffb294`),wh(a.slice(0,5),`#a9694f`,`#4d2f2c`),wh(a.slice(5),`#fc9a7c`,`#8b4c3c`)],s=Nh();return(e,t,n)=>{for(let r of o)r(e,t,n);s(e)}}function Mh(e){let t=Ql(58),n=`#e23a26`,r=`#fff6e2`;for(let[i,a,o,s]of[[22.6,-8.6,n,9],[31.4,-14.8,r,7],[6,-23.6,n,8],[-3.2,-13.2,r,8],[-7,-28.6,n,7],[25.4,-37.4,n,6]])for(let n=0;n<s;n++){let r=t(0,Zl),s=1.3*t()**1.4,c=i+s*L(r),l=a+s*I(r);if(!e(c,l))continue;let u=X(c,l),d=t(.2,.42),f=t(.075,.115);U(nu,`#7d9440`,[c,u,l],[c,u+d,l],.018,.012,3),V(nu,o,c,u+d,l,f,f*.8,f,n)}}function Nh(){let e=new vi({color:`#fff3df`,transparent:!0,opacity:.34,depthWrite:!1}),t=new ma(1),n={x:13.5+zu.x,z:-45.5+zu.z},r=Array.from({length:11},()=>{let n=new Ai(t,e);return F.add(n),n});return t=>{e.opacity=.34*(1-.65*Hu.value),r.forEach((e,i)=>{let a=(t*.045+i/r.length)%1;e.position.set(n.x+a*3.4+.3*I(t*.7+i*2),Uf.y+2.6+a*11,n.z+.2*L(t*.5+i)),e.scale.setScalar(I(Math.min(1,a*1.12)*Math.PI)*(.35+a*.95))})}}function Ph(){let e=Ql(20);for(let{x0:t,x1:n,z:r,gap:i}of Qf){Oh(kh({x:t,z:r},{x:n,z:r+.5}),.8,.6,e,e=>Math.max(0,1.15-Math.abs(e-i)*7)+.22*I(e*23)**2);let a=n-t,o=1.15/7;Xp(t-.3,r-.4,t+a*(i-o),r+.8),Xp(t+a*(i+o),r-.4,n+.3,r+.8);for(let n=0;n<a/1.15;n++){let i=t+.6+n*1.15,a=r-1.5+e(-.15,.15),o=X(i,a),s=e()<.35?e(.5,1):e(-.12,.12);if(!(e()<.18)){U(z,`#8a6a4c`,[i,o-.05,a],[i+s,o+1.15-Math.abs(s)*.6,a],.055,.04,5);for(let t=0;t<3;t++)U(z,`#5c4233`,[i+e(-.1,.1),o+t*.3,a+.06],[i+s*.7+e(-.45,.45),o+.35+t*.28,a+.1],.045,.02,4)}}}}var Fh={x:13.5,y:Uf.y-ku,z:-45.5},Ih=new N(Ff.x-1.68,.02,Ff.z-3.93);function Lh(){let e=F.children.length;zp();let t=F.children.slice(e);ym(Vu,.2,0,2.6),Kp(-4.8,2.8,1.5),bu(Ff.x,.03,Ff.z,1.5,1,.3);let n,r,i,a;ym(()=>{let e=F.children.length;n=Em(),[r,i,a]=F.children.slice(e)},Ih.x,Ih.y,Ih.z,e=>e!==r),uh();let o=bh(),s=Ku(),c,l,u=[];ym(()=>{Bu(),c=xm(),l=Tm(),u.push(Gu())},Fh.x,Fh.y,Fh.z,e=>e.position.z>-14),Xp(Fh.x+1,Fh.z-14.5,Fh.x+8.55,Fh.z-7.3),Xp(Fh.x+9.3,Fh.z-10.85,Fh.x+14.8,Fh.z-6.35),Kp(Fh.x+6.36,Fh.z-4.24,.4),Kp(Fh.x+6.17,Fh.z-6.94,.5);let d=jh();Ph(),Rh(),ym(()=>u.push(Gu()),Y.x+4.6-12,Y.y-ku,Y.z+1.2+8.3);let f=zh(),p=oh(),m=sh();Bh(),Vh(),du(z),pu();for(let e of nu.children)e instanceof Ai&&_m(e.material);for(let e of[...t,...z.children,...nu.children])e instanceof Ai&&e.name!==`sea`&&e.geometry.attributes.color&&vm(e);return{gifts:n,nymphs:o,place(e,t,n){i.position.copy(e).sub(Ih),i.rotation.y=t,a.position.set(i.position.x,n?-5:.02,i.position.z)},dogs:l,update(e,t,n,r){d(e,t,n);for(let t of u)for(let n of t)n(e);c.update(e,{stage:`farm`,welcomeAs:r?`masked`:``,rope:!0}),f(e),p(e,t,n),m(e),s(e)}}}function Rh(){let e=new Ai(new ga(11,11),new vi({color:`#0d4c5e`}));e.rotation.x=-Math.PI/2,e.position.set(Y.x,Y.y-3.4,Y.z-2),F.add(e);let t=new Ai(new ta(Y.r+.7,28),new vi({color:`#2fb9bd`,transparent:!0,opacity:.4,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.set(Y.x,Y.y-.1,Y.z),F.add(t),Kp(Y.x,Y.z,Y.r);let n=Ql(41);for(let e=0;e<32;e++){let t=e/32*Zl,r=Y.r+.42+n(-.08,.1),i=L(t)<-.5;V(z,eu(kf),Y.x+r*I(t),Y.y+(i?-.06:.04),Y.z+r*L(t),.42,i?.12:n(.24,.42),.5,t)}for(let[e,t,n,r]of[[2.4,-7,2.9,4.6],[4.8,-5.2,2.2,3.4],[-.4,-8,2.3,3.5],[5.2,-8,2.8,5.4],[2.8,-8.6,2.2,6.6]])V(z,eu(kf),Y.x+e,Y.y+r*.35,Y.z+t,n,r,n,e);Kp(Y.x+3,Y.z-7,3)}function zh(){let e=F.children.length;Dm();let[t,n]=F.children.slice(e),[,r,i,a]=t.children;for(let e of[r,i,a])e.visible=!1;t.position.set(Yf.x,0,Yf.z),t.rotation.y=-.5,t.scale.setScalar(.95),n.position.set(Yf.x,.03,Yf.z);let o=[-1.5,-.1,1.3].map((e,t)=>{let n=Wu(t===1?`antinous`:`guest`);return n.root.position.set(Yf.x+e*L(.5),.32,Yf.z+e*I(.5)),n.root.rotation.y=.9+t*.5,n.root.scale.multiplyScalar(.8),n});for(let[e,t,n,r]of[[-4.6,-2.4,1.9,2.4],[-3,-4.2,2.3,3.4],[.4,-4.6,1.7,2],[-5.6,.8,1.2,1.1]])V(z,eu(kf),Yf.x+e,.2,Yf.z+t,n,r,n,e);return e=>{t.position.y=.05*I(e*1.4),o.forEach((t,n)=>t.pose(e+n*2,0,.016))}}function Bh(){let e=Ql(9),t=dp.getLength(),n=[`#ffe1b0`,`#ffe6bc`,`#ffedca`],r=e=>dp.getTangentAt(tu(e/t)).y,i=(e,n)=>{let r=dp.getPointAt(tu(e/t)),i=dp.getTangentAt(tu(e/t)),a=Math.atan2(i.x,i.z);return{x:r.x+n*L(a),y:r.y,z:r.z-n*I(a),a}},a=!1,o=0,s=1;for(let c=.4,l=0;c<t-6;c+=.45,l++){let t=r(c)>.13;if(t!==a){o++,s=o<3?1.25:1;for(let e of[-1,1]){let t=i(c,e*(s>1?1.72:1.42));V(z,eu(Au),t.x,t.y,t.z,.42,.42,.4,l),o>2&&o%4!=1||(H(z,`#7c3a26`,t.x,t.y+.5,t.z,.17,.1,.17),H(z,`#35202a`,t.x,t.y+.59,t.z,.12,.12,.02))}}if(a=t,!t)continue;let u=i(c,0),d=R(z,u.x,u.y,u.z,u.a),f=e(-.7,.7),p=s>1?u.y+.3:.66;B(d,eu(Au),0,-.03-p/2,0,2.5*s,p,.5);for(let t of[-1,1])B(d,eu(n),(t*1.25*s+f)/2,0,0,1.24*s-f*t,.12,.47,e(-.012,.012)),l%2||B(d,eu(Au),t*(s>1?1.72:1.42),s>1?.2-p/2:-.12,.1,.44,s>1?p+.36:e(.62,.76),.88,e(-.06,.06))}for(let n=0;n<t-8;n+=.56){let{x:t,z:a}=i(n,0);if(!(r(n)>.1||!(t>14&&a>-9||a<-31&&a>-38)))for(let t of[-1,1]){if(e()<.16)continue;let r=i(n+(t>0?.24:0),t*.36+e(-.05,.05));B(z,eu(Au),r.x,X(r.x,r.z)+.01,r.z,e(.6,.7),.09,e(.46,.52),r.a+e(-.05,.05))}}for(let[n,i,a]of[[dp,210,1.2],[pp,190,.9]])for(let o=0;o<i;o++){let i=e(.02,.97),s=n.getPointAt(i);if(n===dp&&r(i*t)>.1)continue;let c=s.x+e(-a,a),l=s.z+e(-a,a),u=e(.04,.17);V(z,eu([`#ffe9b8`,`#edb571`,`#ffefbc`]),c,X(c,l)+.01,l,u,n===dp?.014:u*e(.1,.5),u*.6,o,!0)}}function Vh(){let e=Ql(77),t=[[Bf.x,Bf.z+1,3.4],[7.4,1.2,2.6],[2.6,-7,1.6],[If.x,If.z-.5,4],[Y.x+1,Y.z-1,6.5],[Vf.x,Vf.z,3.6],[Hf.x,Hf.z,3],[qf.x,qf.z,2.4],[-5,-22.4,2.4],[1.6,-20.8,1.8],[Jf.x-5,Jf.z+12,5],[Jf.x+4,Jf.z+12,5],[Jf.x,Jf.z+3,12],[19.9,-5.4,3],[19.9,-1.6,3.4],[Gf.x-5.6,Gf.z+.5,2],[Gf.x,Gf.z,Gf.w]],n=(e,n,r)=>xp(e,n)>1.8&&!Ep(e,n)&&_p(e,n).distance>r+1.2&&!(r>.5&&Math.abs(e-Uf.x)<Uf.w+r+.4&&n>Uf.z-Uf.d-r&&n<Wf.z+1.4+r)&&!Qf.some(({x0:t,x1:i,z:a})=>e>t-r-.6&&e<i+r+.6&&n>a-2.4-r&&n<a+1.2+r)&&!t.some(([t,i,a])=>Math.hypot(t-e,i-n)<a+r),r=(e,t,n)=>{let r=X(e,t)+n;for(let i=.6;i<=n*1.3;i+=.7)if((_p(e,t-i).distance<(n>3.4?2.2:3)||rp(e,t-i)||Ep(e,t-i))&&r>X(e,t-i)+i*.9-.3)return!0;return!1};Mh((e,t)=>xp(e,t)>3&&_p(e,t).distance>1.5&&(!rp(e,t)||t>-46)&&Math.hypot(e-Y.x,t-Y.z)>Y.r+1);for(let t=-100;t<13;t+=1.3)for(let n=-9;n<49;n+=1.3){let r=n+e(-.5,.5),i=t+e(-.5,.5),a=e(.6,1.2),o=e();if(_p(r,i).distance<2.7||xp(r,i)<.2||Math.hypot(r-If.x,i-If.z)<3.4||r<8.4&&i>-7||Math.hypot(r-19.9,i+5.4)<2.4||Math.hypot(r-Gf.x+5.6,i-Gf.z-.5)<1.8||Math.abs(r-Gf.x)<Gf.w+1.2&&Math.abs(i-Gf.z)<Gf.d+.9||Math.hypot(r-Y.x,i-Y.z)<Y.r+1.8)continue;let s=[[0,0],[.6,0],[-.6,0],[0,.6],[0,-.6]].map(([e,t])=>X(r+e,i+t)),c=Math.max(...s),l=Math.min(...s);if(c-l<.62){c-l>.3&&o<.3&&l>.4&&!rp(r,i)&&Zm(r,s[0]-.1,i,e(.45,.8),o*20);continue}if(o<.3){if(l<.25)continue;Zm(r,s[0]-.05,i,e(.6,1.05),o*20);continue}let u=c+e(-.35,.05),d=u-l+.5,f=eu(o<.7?Au:kf);o<.9?V(z,f,r,u-d*.5,i,a*1.05,d*.62,a,o*9):H(z,f,r,u-d/2,i,a*.84,a*1.06,d,o<.95?5:6).rotation.set(e(-.1,.1),e(0,Zl),e(-.1,.1)),Kp(r,i,a*.88)}for(let t=0,r=0;t<9e3&&r<60;t++){let i=e(-9,47),a=e(-60,3),o=_p(i,a).distance;o<1.9||o>3.4||xp(i,a)<2||!n(i,a,.4)||Math.abs(X(i,a-.5)-X(i,a+.5))<.7||(Zm(i,X(i,a)-.12,a,e(.28,.55),t),r++)}for(let t=0;t<7e3;t++){let t=e(-9,47),n=e(-60,-1),r=_p(t,n).distance;r<e(1.5,2.1)||r>e(2,6)||rp(t,n)||Math.hypot(t-Y.x,n-Y.z)<Y.r+.9||Math.hypot(t-If.x,n-If.z)<3.2||Lu(t,X(t,n),n,e(.12,.34))}let i=[],a=(e,t,n)=>i.every(([r,i])=>Math.hypot(r-e,i-t)>n);for(let t=0;t<900&&i.length<120;t++){let o=e(-9,48),s=e(-76,4);for(let c=0;c<4;c++){let l=o+e(-3.4,3.4),u=s+e(-2.6,2.6),d=e(.75,1.3);if(!n(l,u,.9)||r(l,u,3.3*d)||!a(l,u,2.7))continue;i.push([l,u]),(c===1?Mf:Cu)(l,X(l,u)-.05,u,d),Jp(l,u,d,.5);let f=l+e(-1.6,1.6),p=u+e(.4,1.4);e()<.45&&n(f,p,.6)&&Zm(f,X(f,p)-.05,p,e(.35,.65),t+c)}}for(let t=0,o=0;t<2500&&o<74;t++){let t=e(-9,48),s=e(-98,0),c=e(3,6.2);n(t,s,.8)&&!r(t,s,c)&&a(t,s,1.5)&&(Math.abs(t-Jf.x)<13&&Math.abs(s-Jf.z)<9||(i.push([t,s]),Iu(t,s,c,X(t,s)-.05),Jp(t,s,c*.14,.35),o++))}for(let t=0;t<5600;t++){let r=e(-16,50),i=e(-74,8);if(xp(r,i)<.9)continue;let a=X(r,i);Math.hypot(X(r+.4,i)-X(r-.4,i),X(r,i+.4)-X(r,i-.4))>.66||a>.35&&n(r,i,.1)&&(!rp(r,i)||t%3==0)&&Lu(r,a,i,e(.13,.4))}}var Hh=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function Uh(e,t,n,r,i=2.9){let a=e.root.position,o=Hh(a,t),s=o>.06?Math.min(o,n*i):0;s&&(a.x+=(t.x-a.x)/o*s,a.z+=(t.z-a.z)/o*s);let c=s?t:r,l=Math.atan2(c.x-a.x,c.z-a.z)-e.root.rotation.y;return e.root.rotation.y+=Math.atan2(Math.sin(l),Math.cos(l))*(1-Math.exp(-n*9)),a.y=X(a.x,a.z),s}function Wh(e){let t=[],n;return(r,i,a,o)=>{let s=e.root.position;for((!n||Hh(n,r)>.3)&&(n={...r},t=Hh(s,r)>.3?fm({x:s.x,z:s.z},r):[]);t.length&&Hh(s,t[0])<.08;)t.shift();return Uh(e,t[0]??r,i,a,o)}}function Gh(e,t,n){let r=new Wn(t),i=new Wn(n);e.root.traverse(e=>{let t=e instanceof Ai&&e.geometry.attributes.color;if(t)for(let e=0;e<t.count;e++)Math.abs(t.getX(e)-r.r)+Math.abs(t.getZ(e)-r.b)<.01&&t.setXYZ(e,i.r,i.g,i.b)})}function Kh(e,t){e.root.rotation.order=`YXZ`,e.root.rotation.x=t?-1.42:0,t&&(e.root.position.y+=.34)}var qh={x:Fh.x+6.17,z:Fh.z-6.94},Jh={x:18.2,z:-51.3},Yh={x:21.2,z:-51.4},Xh={x:Zf.x-1.5,z:Zf.z+1.3},Zh={x:23.3,z:-49.6},Qh={x:23.7,z:-44.9},$h={x:20.1,z:-48.6},eg=[{at:{x:16.5,z:-45.7},face:Xf[0],stay:22},{at:{x:20.9,z:-51.2},face:qh,stay:15},{at:Zh,face:Xh,stay:26}],tg=1,ng=2;function rg(e){let t=Wh(e),n=0,r=0,i=!1,a=Wu(`hand`),o={x:16.6,z:-42.9},s=dp.getLength();Gh(a,`#ffc363`,`#7fa06a`),a.root.scale.multiplyScalar(.88),a.root.traverse(e=>e.castShadow=!1);let c=0;for(let e=0,t=1/0;e<s;e+=.5){let n=Hh(dp.getPointAt(e/s),Wf);n<t&&([t,c]=[n,e])}let l=e=>{let{x:t,z:n}=dp.getPointAt(Math.max(0,c-e)/s);return Qp({x:t,z:n})},u=l(13),d=l(38),f=Wh(a),p=!1,m=R(F,o.x+.75,Uf.y,o.z+.35);H(m,`#b5873f`,0,.17,0,.3,.21,.32,9),H(m,`#6b4425`,0,.32,0,.25,.25,.03,9);for(let e=0;e<7;e++){let t=e/7*Zl;V(m,`#e2c07a`,.29*L(t),.36,.29*I(t),.05,.09)}return du(m),Kp(o.x+.75,o.z+.35,.35),{lad:a.root.position,earshot:()=>a.root.visible&&Hh(a.root.position,e.root.position)<6,atFire:e=>n===tg&&!!r&&e-r>1.2,returning(){let{x:t,z:n}=l(9);e.root.position.set(t,X(t,n),n)},back:()=>Hh(e.root.position,$h)<.3,eumaeus(a){let{t:o,dt:s,him:c,facts:l}=a,u=e.root.position;if(e.root.visible=!a.sent?.gone,a.sent){let{at:n,face:r,pace:i,hugs:c}=a.sent,l=t(n,s,r,i);return e.pose(o,l,s,a.speaker===`Eumaeus`,!1,!1,c&&!l),Kh(e,!1),!!a.sent.leaves&&!l}let d=!1,f=!1,p=0;if(a.scene===`fire`||a.scene===`night`&&a.talking)p=t(Yh,s,c),d=!p;else if(a.scene===`night`||a.asleep)p=t(Qh,s,{x:Qh.x+3,z:Qh.z+1}),f=!p;else{l.apart&&l.claim===`none`&&!l.slept&&(i||(i=!0,n=ng,r=0));let{at:d,face:f,stay:m}=eg[n],h=Hh(u,c),g=a.scene===`farmer`&&a.talking,_=g||a.sought||h<1.9&&!!r,v=l.suspicion>0&&!g,y=g||h<4.5&&!v?c:h<4.5?{x:2*u.x-c.x,z:2*u.z-c.z}:f;p=_?Uh(e,u,s,y):t(d,s,y),_||p||r||(r=o);let b=i&&n===ng&&!l.tale;r&&!_&&o-r>m&&!(b&&l.claim===`none`)&&(n=(n+1)%eg.length,r=0)}return e.pose(o,p,s,a.speaker===`Eumaeus`,!1,d),Kh(e,f),!1},farmhand(e){let{t,dt:n,him:r,facts:i}=e,s=a.root.position,c=i.word===`overheard`,l=i.word===`spread`,m=l?d:c?u:o;p||(p=!0,s.set(m.x,X(m.x,m.z),m.z),a.root.visible=!l),i.son&&(a.root.visible=!1),l&&(i.slept||Hh(s,r)>20&&!e.talking)&&(a.root.visible=!1);let h=e.scene===`farmhand`&&e.talking,g=Hh(s,r)<4,_=h||e.sought&&Hh(s,r)<4?Uh(a,s,n,r):f(m,n,g||c?r:{x:o.x+1.4,z:o.z+.6},3.1),v=e.asleep&&!c&&!_;a.pose(t+1.7,_,n,e.speaker===`Farmhand`,!1,!_&&!h&&!v),_||h||v||(a.right.rotation.x-=.6+.2*I(t*5)),Kh(a,v)}}}var ig=20,ag=2e3,og=500,sg=1e3,cg=.92,lg=5e3,ug=()=>({ms:0,frames:0,usual:0,drops:[],dropped:0,skips:0,places:{},minutes:[],notes:{}});function dg(e,t){let n,r=0,i,a=0,o={place:``,doing:``},s=-1/0,c=[],l=[],u=[];function d(){i&&=(i.lost<3?e.skips++:(e.dropped++,e.places[i.place].drops++,e.drops.push(i),e.drops.sort((e,t)=>t.lost-e.lost),e.drops.length=Math.min(e.drops.length,ig)),void 0)}function f(){d(),n=void 0,r=0,c=[],l=[],u=[]}function p(e){s=e,o=t()}let m=t=>e.places[t]??={ms:0,frames:0,drops:0,triangles:0,tardy:0,late:0,code:0,worst:0};function h(t){let h=n===void 0?0:t-n;if(n=t,h>lg)return f();if(!h)return;if(r<ag){r+=h;return}if(l.push(h),l.length===60){let t=l.sort((e,t)=>e-t).slice(15,45),n=t.reduce((e,t)=>e+t,0)/t.length;e.usual=Math.min(e.usual||1/0,n),l=[]}t-s>og&&p(t);let g=m(o.place),_=e.minutes[Math.floor(e.ms/6e4)]??={ms:0,frames:0};for(let t of[e,g,_])t.ms+=h,t.frames++;let v=u[0];v&&(g.triangles=Math.max(g.triangles,v.triangles),g.code+=v.code,g.worst=Math.max(g.worst,v.code)),c.push(h);let y=c.reduce((e,t)=>e+t,0);for(;y-c[0]>=og;)y-=c.shift();if(!e.usual)return;let b=h/e.usual,x=c.length*1e3/y,S=b>1.7,C=y>=og*.8&&x*e.usual<cg*1e3;if(S?g.late++:b>1.15&&g.tardy++,S||C){i||=(p(t),m(o.place),{...o,at:e.ms-c.reduce((t,n)=>t+(n>e.usual*1.1?n:0),0),ms:0,lowest:1/0,longest:0,lost:0,triangles:0,calls:0,code:0,notes:[]}),b>1.1&&(a=e.ms),i.ms=a-i.at,i.longest=Math.max(i.longest,h);for(let e of u)i.triangles=Math.max(i.triangles,e.triangles),i.calls=Math.max(i.calls,e.calls),i.code=Math.max(i.code,e.code)}if(S)for(let t of u){for(let n of t.notes)i.notes.includes(n)||i.notes.push(n),t.late||e.notes[n].late++;t.late=!0}i&&(i.lost+=Math.max(0,b-1),i.lowest=Math.min(i.lowest,x),e.ms-a>sg&&d())}function g(t){if(!(r<ag)){for(let n of t.notes)(e.notes[n]??={times:0,late:0}).times++;u=[t,...u.slice(0,1)]}}return{begins:h,drew:g,rest:f}}var fg=e=>{let t=Math.floor(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`},pg=e=>Math.round(e/1e3)+`k`,mg=({ms:e,frames:t})=>e?Math.round(t*1e3/e):0,hg=(e,{frames:t})=>(100*e/(t||1)).toFixed(1)+`%`;function gg(e,t){let n=[`ODYSSEY · FRAME RATE REPORT`,...t,`Recorded ${fg(e.ms)} · average ${mg(e)} FPS · at best ${e.usual?Math.round(1e3/e.usual):`?`} FPS`,`${e.dropped} drops · ${e.skips} skips too short to see (1 or 2 frames)`,``,`MINUTE BY MINUTE (FPS)`,e.minutes.map(mg).join(` `),``,`PLACES`,...Object.entries(e.places).map(([e,t])=>[`${e}: ${fg(t.ms)}, ${mg(t)} FPS, ${t.drops} drops`,`   ${hg(t.tardy,t)} of frames a little late, ${hg(t.late,t)} very late`,`   up to ${pg(t.triangles)} triangles, our code ${(t.code/t.frames).toFixed(1)} ms, at most ${t.worst.toFixed(1)}`].join(`
`)),``,`ONE-OFF WORK, AND HOW OFTEN A LATE FRAME FOLLOWED`,...Object.entries(e.notes).map(([e,t])=>`${e}: ${t.late} of ${t.times}`),``,`WORST DROPS`,...e.drops.map((e,t)=>[`${t+1}. at ${fg(e.at)}, ${e.place}, ${e.doing}`,`   down to ${Math.round(e.lowest)} FPS for ${(e.ms/1e3).toFixed(1)} s, longest frame ${Math.round(e.longest)} ms, ${Math.round(e.lost)} frames lost`,`   ${pg(e.triangles)} triangles, ${e.calls} calls, our code ${e.code.toFixed(1)} ms`,`   just before: ${e.notes.join(`, `)||`nothing unusual`}`].join(`
`))];return e.drops.length||n.push(`None.`),n.join(`
`)}function _g({toggle:e,copy:t,text:n,display:r},i,a,o){i+=`:2`;let s=!1,c,l,u=-1;try{let e=JSON.parse(localStorage.getItem(i)??`null`);e&&({on:s,log:c}=e)}catch{}s&&c&&(l=dg(c,a));function d(){if(c)try{localStorage.setItem(i,JSON.stringify({on:s,log:c}))}catch{}}function f(){u!==(s?c.dropped:-1)&&(u=s?c.dropped:-1,s?r.dataset.drops=String(u):delete r.dataset.drops)}function p(){e.setAttribute(`aria-pressed`,String(s)),e.textContent=`Record frame drops · `+(s?`On`:`Off`),t.hidden=!c,t.textContent=`Copy report`,n.hidden=!0,f()}p(),e.onclick=()=>{l?.rest(),s=!s,l=s?dg(c=ug(),a):void 0,p(),d()},t.onclick=async()=>{l?.rest(),n.value=gg(c,o()),n.hidden=!1;try{await navigator.clipboard.writeText(n.value),t.textContent=`Copied. You can paste it now.`}catch{n.select(),t.textContent=`Select the text below and copy it`}};let m=()=>{l?.rest(),d()};return addEventListener(`pagehide`,m),document.addEventListener(`visibilitychange`,m),{begins(e,t){l&&(t||document.hidden?l.rest():l.begins(e),f())},drew:e=>l?.drew(e()),paint:p}}function vg(){let e=1/60,t=0;return n=>{if(Math.abs(n-e)>.003)return e+=(n-e)*.1,t=0,n;e+=(n-e)*.02,t+=n-e;let r=t*.05;return t-=r,e+r}}function yg(e,t){let n=`ithaca-show-fps`,r=!1,i,a=0;try{r=localStorage.getItem(n)===`1`}catch{}function o(){i=void 0,a=0,t.textContent=`— FPS`}function s(){o(),t.hidden=!r,e.setAttribute(`aria-pressed`,String(r)),e.textContent=`Show frame rate · `+(r?`On`:`Off`)}return s(),e.onclick=()=>{r=!r,s();try{localStorage.setItem(n,r?`1`:`0`)}catch{}},document.addEventListener(`visibilitychange`,o),(e,n)=>{if(!r)return;if(n||document.hidden){i!==void 0&&o();return}if(i===void 0){i=e;return}a++;let s=e-i;s>=600&&(t.textContent=Math.round(a*1e3/s)+` FPS`,i=e,a=0)}}var bg={mist:`When the mist lifted`,hill:`At the foot of the hill`,gate:`Outside Eumaeus’s gate`,evening:`Before nightfall at the farm`,morning:`The morning your son came home`,alone:`Alone with your son`},xg=e=>document.getElementById(e),Sg=xg(`panel`),Cg=()=>Sg.open;function wg(e,t=``,...n){let r=document.createElement(e);return r.append(t,...n),r}var Tg=(e,t)=>wg(`p`,``,wg(`strong`,e),t);function Eg(e,t){let n=yf(e),r=e=>Array.from({length:12},(t,r)=>n(e,r)).filter(Boolean).map(e=>e.split(` / `));xg(`where`).textContent=n(`journal_place`),xg(`face`).textContent=n(`journal_face`),xg(`thought`).textContent=n(`journal_thought`);let i=t.map(e=>n(`journal_line`,e)).filter(Boolean);xg(`lived`).hidden=!i.length,xg(`past`).replaceChildren(...i.map(e=>wg(`p`,e))),xg(`names`).replaceChildren(...r(`journal_person`).map(([e,t])=>Tg(e,t)));let a=r(`journal_book`);xg(`later`).hidden=!!a.length,xg(`books`).replaceChildren(...a.map(([e,t,n,r])=>wg(`details`,``,wg(`summary`,e),Tg(`In the poem`,t),Tg(`What we changed`,n),Tg(`Your journey`,r))))}function Dg(e,t){function n(e){for(let t of[`notes`,`menu`,`sure`])xg(t).hidden=t!==e;Sg.open||(t.opened(),Sg.showModal()),Sg.scrollTop=0}function r(e,t,r){xg(`question`).textContent=e,xg(`yes`).textContent=t,xg(`yes`).onclick=r,n(`sure`)}function i(){xg(`marks`).replaceChildren(...e().marks.slice().reverse().map(e=>{let n=wg(`button`,bg[e.name]);return n.onclick=()=>r(`Go back to this moment: “${bg[e.name]}”? Whatever you did after it will be forgotten.`,`Go back`,()=>t.back(e)),n})),xg(`back`).hidden=!e().marks.length,n(`menu`)}let a=()=>r(`Start again from the shore? This journey will be forgotten.`,`Start again`,t.afresh),o=()=>{let{facts:t,lived:r}=e();Eg(t,r),n(`notes`)};return xg(`journal`).onclick=o,xg(`pause`).onclick=i,xg(`restart`).onclick=a,xg(`no`).onclick=i,xg(`close`).onclick=xg(`resume`).onclick=()=>Sg.close(),Sg.onclick=e=>{e.target===Sg&&Sg.close()},addEventListener(`keydown`,e=>{Sg.open||e.repeat||e.ctrlKey||e.metaKey||e.altKey||(e.key===`Escape`?(e.preventDefault(),i()):e.key.toLowerCase()===`j`?o():e.key.toLowerCase()===`f`&&xg(`fpsToggle`).click())}),{restart:a}}function Og(e){let t=F.children.find(e=>e instanceof Qa),n=e.target.position,r=new N(-47,86,49),i=new N(-84,60,36),a=new N(76,66,34),o=new N,s=(e,t)=>{let n=new Wn(e),r=new Wn(t);return(e,t)=>e.copy(n).lerp(r,t)},c=s(`#ffe9c4`,`#ffd293`),l=s(`#fff3ff`,`#efdcf8`),u=s(`#ffd0bf`,`#f3bf9f`),d={value:0},f=F.getObjectByName(`sea`).material;f.uniforms.gold=d,f.fragmentShader=f.fragmentShader.replace(`uniform float t,dusk;`,`uniform float t,dusk,gold;`).replace(`gl_FragColor=vec4(c,1.);`,`c=mix(c,c*vec3(1.05,.84,.78)+vec3(.13,.045,.01),gold);
 c+=gold*vec3(.5,.27,.08)*smoothstep(.62,.95,noise(vec2(p.x*1.1+.3*t,p.y*7.)))*step(0.,f);
 gl_FragColor=vec4(c,1.);`);let p=document.createElement(`canvas`);p.width=p.height=64;let m=p.getContext(`2d`),h=m.createRadialGradient(32,32,0,32,32,32);h.addColorStop(0,`#ffffff`),h.addColorStop(.3,`#ffffff70`),h.addColorStop(1,`#ffffff00`),m.fillStyle=h,m.fillRect(0,0,64,64);let g=new Xi(p),_=(e,t,n,r,i)=>{let a=new di(new Zr({map:g,color:i,transparent:!0,depthWrite:!1,blending:2,opacity:0}));return a.position.set(e,t,n),a.scale.setScalar(r),F.add(a),a},v={x:Fh.x+6.17,y:Uf.y+.5,z:Fh.z-6.94},y=_(v.x,v.y,v.z+.4,5.2,`#ff8a2c`),b=_(Fh.x+3.25,Uf.y+.9,Fh.z-7.6,3.6,`#ff9a35`),x=_(Fh.x+5.75,Uf.y+1.5,Fh.z-7.8,3.4,`#ffae4a`),S=_h(`#ff8b36`,8.5,1.4);S.position.set(v.x,v.y+.7,v.z+.3);let C=Ql(88),w=Array.from({length:22},(e,t)=>{let n=C(11.5,28),r=C(-52,-35),i=_(n,X(n,r)+C(.5,1.7),r,.3,`#fff08a`),a=i.position.y;return(e,o)=>{i.visible=o>.01,i.visible&&(i.position.set(n+.7*I(.5*e+t),a+.25*L(1.4*e+t),r+.5*L(.4*e+t)),i.material.opacity=tu(.5+.6*L(t*13+e*1.7))*o)}}),T=new Wn(`#8fa8ff`),E=new Wn(`#5f6fc0`),ee=new Wn(`#3b3f78`),te=new Wn(`#ffd9bd`),D=-1,ne=-1,re=0,O=!1,ie=!1,k=0,ae=0;return(s,f,p=0,m=!1)=>{re+=(p-re)*(1-Math.exp(-s*.8));let h=m!==O;O=m,Hu.value=re;let g=tu((f-.6)/11.6);D=D<0?g:D+(g-D)*(1-Math.exp(-s*.9));let _=fu.value,v=.9+.06*I(9*_)+.04*L(17*_),C=tu((D-.45)/.5);o.copy(r).lerp(O?a:i,D),c(e.color,D),O&&e.color.lerp(te,D),e.color.lerp(T,re),e.intensity=2.45+.6*D-2.15*re,l(t.color,D).lerp(E,re),u(t.groundColor,D).lerp(ee,re),t.intensity=1.7-.1*D-.35*re,d.value=D*(1-re)*(O?.5:1),y.material.opacity=(.5+.25*re)*C*v,b.material.opacity=.5*C,x.material.opacity=.6*C,S.intensity=(11+9*re)*C*v;for(let e of w)e(_,O?0:tu((D-.8)/.2));let A=Math.abs(D-ne);if(ae=Math.abs(g-D)<.02?ae+s:0,ne>=0){ie||=h||A>.5||A>.12&&ae>1,k=tu(k+(ie?s:-s)/1.4);let t=k*k*(3-2*k);if(e.shadow.intensity=1-t,e.intensity*=1-.25*t,!ie||k<1)return!1;ie=!1}return ne=D,e.position.copy(n).add(o),!0}}var kg=(e,t,n)=>{let r=t-e;return e+Math.atan2(I(r),L(r))*Math.min(1,n)},Ag=(e,t)=>Math.atan2(t.x-e.x,t.z-e.z),jg=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function Mg(){let e=Wu(`maid`),t={x:21.15,z:-4.2},n={...t};Kp(t.x,t.z,.45);let r=R(e.root,.12,1.12,.72);H(r,`#c8662f`,0,0,0,.21,.1,.14),H(r,`#4fd0d2`,0,.065,0,.17,.17,.02),du(r,void 0,!1);let i=0,a=0,o=Wu(`hand`),s={x:-4.7,z:-20.9},c={...s};o.root.scale.multiplyScalar(.72);let l=X(s.x-.8,s.z-.3),u=R(F);V(u,Au[1],s.x-.8,l+.12,s.z-.3,.55,.42,.5),du(u),Kp(s.x-.8,s.z-.3,.5);let d=pp.getLength(),f={x:14.3,z:-49.6},p=0;for(let e=0,t=1/0;e<d;e+=.5){let n=jg(pp.getPointAt(e/d),s);n<t&&([t,p]=[n,e])}let m=-1;for(let{root:t}of[e,o])t.traverse(e=>e.castShadow=!1);return{woman:e.root.position,boy:o.root.position,boyGone:()=>o.root.visible=!1,boyAt:()=>({...c}),update(l,u,h,g,_,v){let y=jg(h,n)<6.6,b=y&&g,x=y&&!g;i+=(Number(b)-i)*Math.min(1,u*5),a+=(Number(x)-a)*Math.min(1,u*4),n.x=t.x+.5*a,n.z=t.z+.75*a,e.root.position.set(n.x,X(n.x,n.z),n.z),e.root.rotation.y=kg(e.root.rotation.y,y?Ag(n,h):-1.9,u*3),e.pose(l,0,u,v===`Woman at the well`&&!b),e.root.rotation.x=y?0:.09+.09*I(l*2.2),e.head.rotation.x+=.5*a,e.root.rotation.x+=.16*a,e.right.rotation.x-=1.15*i,e.arm.rotation.x-=1.15*i,r.visible=i>.4;let S=0;if(_!==!1&&_>1.1){m<0&&(m=_>60?1/0:0);let e={...c};m+=u*5.6;let t=p+m;if(t<d-1){let e=pp.getPointAt(tu(t/d)),n=Math.min(1,u*6),r=.9*Math.exp(-m/4);c.x+=(e.x-r-c.x)*n,c.z+=(e.z-c.z)*n}else{let e=jg(c,f),t=e?Math.min(1,u*5/e):0;m===1/0&&Object.assign(c,f),c.x+=(f.x-c.x)*t,c.z+=(f.z-c.z)*t}S=jg(e,c),o.root.rotation.y=kg(o.root.rotation.y,S>.005?Ag(e,c):Ag(c,h),u*9)}else{let e=jg(h,s)<5.4,t=e&&!g?1:0;c.x+=(s.x-.5*t-c.x)*Math.min(1,u*4),c.z+=(s.z+.7*t-c.z)*Math.min(1,u*4),o.root.rotation.y=kg(o.root.rotation.y,e?Ag(c,h):.5+.7*I(l*.23),u*4)}o.root.position.set(c.x,X(c.x,c.z),c.z),o.pose(l+3,S,u,v===`Goat boy`&&!g,g&&jg(h,s)<5.4&&jg(h,s)>1)}}}var Ng={facts:{revealed:!0,saw_cave:!0,gifts_hidden:!0,advised:!0,disguised:!0,climbed:!0},lived:[`shepherd`,`cave`,`gifts`,`athena`,`leave_beach`],x:1,z:-3},Pg={facts:{...Ng.facts,way:`road`,met_dogs:!0,welcomed:!0},lived:[...Ng.lived,`dogs`,`gate`],x:19,z:-44},Fg={facts:{...Pg.facts,sat:!0,heard:!0,slept:!0},lived:[...Pg.lived,`farmhand`,`fire`,`night`],x:18.2,z:-51.3},Ig={hill:Ng,farm:Pg,ship:Fg,reunion:{facts:{...Fg.facts,son:`alone`},lived:[...Fg.lived,`voyage`,`morning`,`footsteps`,`message`],x:18.2,z:-51.3}};function Lg(e){let t=new URLSearchParams(location.search),n=Ig[t.get(`from`)??``];if(!n&&!t.has(`again`))return e;let r=e+`:again`;if(n)try{localStorage.setItem(r,JSON.stringify({...n,facts:{...hf,...n.facts}})),t.delete(`from`),t.set(`again`,``),history.replaceState(null,``,`?`+t)}catch{}return r}var Rg=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),zg=e=>It.smootherstep(e,0,1),Bg={x:19.6,z:-43.6},Vg={x:.1,z:4.3},Hg={x:18.3,z:-45.2},Ug={x:22.6,z:-49.4},Wg={x:12.4,z:-28};function Gg(){let e=F.children.length;Dm();let[t,n]=F.children.slice(e),[,r,i,a]=t.children;t.visible=n.visible=!1,i.position.set(2.24,.5,.3),i.scale.setScalar(1.3),a.position.set(2.46,1.84,.1),a.scale.setScalar(1.3);let o=_h(`#ff9b46`,7,1.5);o.position.set(Yf.x,1.7,Yf.z);let s=new fa([[-27.4,-38],[-27.2,-24],[-25.5,-12],[-20,0],[-13,8],[-6.5,9.2],[-1.6,7.9]].map(([e,t])=>new N(e,0,t))),c=s.getLength(),l=new N,u=new N,d=t.position,f=0,p=0,m=()=>c-f,h=()=>zg((13-m())/11);return{inBay:()=>m()<17,hails:()=>m()<9.5,docked:()=>m()<.3,view(e,t){let n=.5*zg((13-Rg(d,Yf))/6),r=(e,t,n)=>e+(t-e)*n,i=zg(e/2.2),a=(e,t,a,o)=>r(r(r(e,t,n),a,h()),o,i);return{x:a(d.x,Yf.x,-.8,t.x),z:a(d.z,Yf.z,1,t.z-1.5),wide:a(13.5,15,10.8,10.5)}},update(e,h,g,_){if(t.visible=n.visible=g,o.intensity=g?(9+1.5*I(9*e))*zg((m()-17)/8):0,g){if(_)p=Math.min(2.7,p+h*1.2),d.x+=p*h,d.z+=.27*p*h;else{let e=2.6+3.2*zg((f-15)/9);f=Math.min(c,f+h*Math.min(e,.12+m()*.62)),s.getPointAt(f/c,d),s.getTangentAt(f/c,l),t.rotation.y=Math.atan2(-l.z,l.x)}d.y=.055*I(e*2),t.rotation.z=.025*I(e*1.63),r.rotation.y=.052*I(e*1.42),i.visible=!_,a.visible=!_&&m()<13,a.rotation.z=.46*I(e*4.2),n.position.set(d.x,.03,d.z),u.set(2.2,3.9,0),t.localToWorld(u)}},bow:u}}function Kg(){let e=Wu(`son`),t=e.root.position,n=Wh(e),r=dp.getLength(),i=Gg();e.root.traverse(e=>e.castShadow=!1),e.root.visible=!1;let a=0,o=!1,s=!1,c=r;for(let e=0,t=1/0;e<r;e+=.5){let n=Rg(dp.getPointAt(e/r),Wf);n<t&&([t,c]=[n,e])}let l=({x:e,z:n})=>t.set(e,X(e,n),n);return{son:e,at:t,sea:i,near:()=>a>c-7,here:()=>Rg(t,Hg)<.3,lands(){s=o=!0,a=0,l(Vg),e.root.visible=!0},climbs(){s=o=!0,a=Math.max(a,r*.4),l(dp.getPointAt(a/r))},sits(){o=s=!0,l(Yh)},update(i){let{t:u,dt:d,him:f,facts:p}=i,m=p.son;if(i.atSea&&!s)return;!o&&m&&(o=!0,m===`ashore`?this.climbs():l(Yh));let h=m===`gone`;if(e.root.visible=(s||!!m)&&!(h&&(p.early||Rg(t,Wg)<.4)),!e.root.visible){e.pose(u,0,d);return}let g=0,_=!1,v=i.scene===`footsteps`&&this.here();if(i.hugging)g=Uh(e,{x:f.x+.82,z:f.z+.05},d,f);else if(i.dusk)g=n(Yh,d,f),_=!g;else if(v)g=Uh(e,t,d,f);else if(m===`ashore`||!m){if(a<c){a+=d*(i.scene===`passing`?1.1:3);let t=dp.getPointAt(tu(a/r));g=Uh(e,t,d,f,3.6)}else g=n(Hg,d,f,3)}else if(h)g=n(Wg,d,f,3.2);else if(m===`chosen`){let e=Rg(t,f)<6;g=n(Yh,d,f),_=!g&&!e}else{let e=(p.suspicion>0||p.word===`spread`)&&!p.confided;g=n(e?Ug:Yh,d,f),_=!g&&!e&&m!==`greeted`}e.pose(u,g,d,i.speaker===`Telemachus`,!1,_,(i.hugging||v)&&!g),Kh(e,!1)},eumaeus(e){let n=e.facts.son;if(e.scene===`footsteps`&&Rg(t,Hg)<2.5)return{at:{x:t.x+.3,z:t.z-.85},face:t,pace:5.5,hugs:!0};if(n===`ashore`)return{at:{x:20.9,z:-51.2},face:t};if(n===`greeted`)return{at:$h,face:t};if(e.dusk)return{at:$h,face:e.him,pace:3.4};if(n===`known`)return e.facts.ended?{at:$h,face:e.him}:{at:Wg,face:Wg,gone:!0};if(n===`alone`||n===`chosen`||n===`gone`)return e.facts.early?void 0:{at:Wg,face:Wg,pace:3.3,leaves:!0,gone:this.left}},left:!1}}var{renderer:qg,cam:Jg,sun:Yg}=Uu();document.body.prepend(qg.domElement);var Xg=e=>document.getElementById(e),Zg=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Qg=Lh(),$g=Wu(`king`),e_=Wu(`beggar`),t_=[Wu(`king`),Wu(`beggar`)],n_=Wu(`shepherd`),r_=qu(),i_=Wu(`farmer`),a_=Wu(`hand`),o_=Wu(`trader`),s_=Mg(),c_=Th();o_.root.position.set(Gf.x-4.4,X(Gf.x-4.4,Gf.z+1.6),Gf.z+1.6);var l_={x:o_.root.position.x,z:o_.root.position.z};n_.root.position.set(zf.x,X(zf.x,zf.z),zf.z),r_.root.position.copy(n_.root.position);for(let e of t_)e.root.scale.y=-1;var u_={x:Fh.x+9,z:Fh.z-5.6},d_={x:Fh.x+7.2,z:Fh.z-3.6};i_.root.position.set(u_.x,Uf.y,u_.z);var f_=rg(i_),p_=Kg(),m_=R(F);V(m_,`#8f4a2c`,0,0,0,.62,.3,.98),V(m_,`#b5673a`,0,.05,-.62,.5,.25,.34),du(m_,void 0,!1),m_.visible=!1;for(let e of[$g,e_,i_,a_,o_].map(e=>e.root))e.traverse(e=>e.castShadow=!1);c_.mesh.castShadow=!1;var h_=R(F);B(h_,`#fff1ce`,0,0,0,.3,.03,.3,.785),du(h_,new vi({vertexColors:!0}),!1);var g_=`ithaca-climb@`+location.pathname,__=Lg(g_),Z={...hf},v_=!1,y_=0,b_=[],x_=[],Q=new N(Nf.x,0,Nf.z),S_=[];function C_(){S_.push(`journey saved`);try{localStorage.setItem(__,JSON.stringify({facts:Z,x:Q.x,z:Q.z,finished:v_,driven:y0,lived:b_,marks:x_}))}catch{}}try{let e=JSON.parse(localStorage.getItem(__)??`null`);e&&(Z={...hf,...e.facts},v_=e.finished&&!!Z.ended,y_=e.driven??0,Q.set(e.x,0,e.z),Z.met_dogs&&!Z.welcomed&&(Z.met_dogs=!1),x_=e.marks??[],b_=(e.lived??bf(Z)).filter(e=>e!==`dogs`||Z.met_dogs))}catch{Z={...hf}}Object.assign(Q,Qp(Q)),Q.y=X(Q.x,Q.z);var w_=``,T_=()=>w_=yf(Z)(`to_say`);T_();var $=0,E_,D_,O_=0,k_=0,A_,j_,M_,N_=()=>D_?.kind===`speech`;function P_(e,t,n){for(;E_&&!N_();)I_();E_=xf(e,Z),A_=e,e!==`lost_in_mist`&&!b_.includes(e)&&b_.push(e),j_=n,M_=t,I_()}function F_(e,{x:t,z:n}){x_=x_.filter(t=>t.name!==e),x_.push({name:e,facts:{...Z},x:t,z:n,driven:y0,lived:[...b_]})}function I_(){if(D_=E_?.next(),O_=$,!D_){let e=j_;A_===`shepherd`&&F_(`mist`,Q),E_=A_=j_=M_=void 0,T_(),C_(),B_(),e?.()}else k_=$+Math.max(3.4,D_.words.split(` `).length*.42),D_.reveals?(Qg.gifts.flash($,R_(n_.root.position)),sd()):D_.kind===`sight`?_d():gd(D_.who),N_()&&F1(),B_()}function L_(e){if(!D_?.answers.length)return;hd(!!e);let t=Z.disguised,n=!Z.shown;E_.answer(e),I_(),(Z.disguised&&!t||Z.shown&&n)&&(Qg.gifts.flash($,R_(Q)),sd())}var R_=e=>e.clone().sub(Ih),z_={wide:0,tall:0};function B_(){S_.push(`words changed`);let e=Xg(`speech`);e.hidden=!N_(),Xg(`sight`).classList.toggle(`on`,D_?.kind===`sight`),Xg(`aside`).classList.toggle(`on`,D_?.kind===`aside`),D_&&(D_.kind===`sight`&&(Xg(`sight`).textContent=D_.words),D_.kind===`aside`&&(Xg(`aside`).innerHTML=`<b></b><span></span>`,Xg(`aside`).children[0].textContent=D_.who,Xg(`aside`).children[1].textContent=D_.words,z_.wide=Xg(`aside`).offsetWidth,z_.tall=Xg(`aside`).offsetHeight),N_()&&(Xg(`speaker`).textContent=D_.who,Xg(`line`).textContent=D_.words,Xg(`next`).hidden=!!D_.answers.length,Xg(`answers`).hidden=!D_.answers.length,Xg(`answers`).replaceChildren(...D_.answers.map((e,t)=>{let n=document.createElement(`button`);return n.textContent=e,n.onclick=e=>{e.stopPropagation(),L_(t)},n}))))}Xg(`speech`).onclick=()=>{N_()&&!D_.answers.length&&$-O_>.3&&I_()};var V_=new N(Ff.x,.1,Ff.z),H_=[{at:n_.root.position,reach:1.75,label:`Speak to the shepherd`,open:()=>!Z.revealed,begin:()=>P_(`shepherd`,n_.root.position)},{at:r_.root.position,reach:1.75,label:`Speak to Athena`,open:()=>Z.revealed&&!Z.advised&&!Z.climbed,begin:()=>P_(`athena`,r_.root.position)},{at:V_,reach:1.5,label:`Take up the gifts`,open:()=>Z.revealed&&!Z.gifts_hidden&&!y1&&!b1&&!x1,begin:()=>{Z.climbed?(P_(`gifts`),y1=!0):b1=!0}}],U_={at:a_.root.position,reach:2,label:`Speak to the herdsman`,open:()=>Z.climbed&&!Z.met_herdsman&&a_.root.visible,begin:()=>P_(`herdsman`,a_.root.position)},W_=!1,G_=0,K_=!!Z.son,q_=()=>Z.welcomed&&!Z.slept&&!W_,J_={at:i_.root.position,reach:1.9,label:`Speak to Eumaeus`,open:()=>q_()&&A_!==`farmer`&&(w_===`anywhere`||w_===`apart`&&!f_.earshot()),begin:()=>{Z.earshot=f_.earshot(),P_(`farmer`,i_.root.position)}},Y_={at:f_.lad,reach:1.9,get label(){return Z.word===`overheard`?`Stop the farmhand`:`Speak to the farmhand`},open:()=>q_()&&Z.word!==`spread`&&(!Z.heard||Z.word===`overheard`),begin:()=>P_(`farmhand`,f_.lad)};H_.push(U_,J_,Y_,{at:new N(Jh.x,Uf.y,Jh.z),reach:1.1,label:`Sit by the fire`,open:q_,begin:()=>{F1(),W_=!0,P_(`fire`,i_.root.position,()=>{Z.staying?(Z.staying=!1,F_(`evening`,{x:Jh.x,z:Jh.z}),P_(`night`,i_.root.position,()=>G_=$)):W_=!1})}});var X_=()=>r1?.45:Z_>=0?[1,.5,.12][Z_]:A_===`night`||G_&&!K_?1:A_===`fire`?.4:Z.sat&&!K_?.25:0,Z_=-1,Q_=0,$_=!1,e1=0,t1=Z.son===`alone`?.01:0,n1=!1,r1=!1,i1=!1,a1=!1,o1=0,s1=!1,c1=0,l1,u1,d1=e=>u1={from:w0.clone(),zoom:Jg.zoom,at:$,long:e};function f1(e){l1||(l1=e,c1=$+.55,Xg(`veil`).classList.add(`on`))}var p1=()=>A_===`voyage`&&!(Z.son?p_.sea.docked():D_?.kind!==`sight`||p_.sea.hails());function m1(){if(l1&&$>c1){let e=l1;l1=void 0,s1=!0,e(),Xg(`veil`).classList.remove(`on`)}l1||(G_&&Z_<0&&$>G_+3.4&&(Z_=0,Q_=$,d1(6)),Z_===0&&(!E_&&$>Q_+3.6&&P_(`voyage`,void 0,()=>{p_.lands(),e1=$}),p_.sea.inBay()&&(Z_=1,$_=!1)),A_===`voyage`&&D_?.kind===`sight`&&Xg(`sight`).classList.toggle(`on`,$<k_),Z_===1&&e1&&$>e1+3.4&&(Z_=2,$_=!1,d1(6.5)),Z_===2&&!u1&&(Z_=-1,$_=!1,e1=G_=0,K_=!0,W_=!1,p_.climbs(),F_(`morning`,{x:Jh.x,z:Jh.z}),P_(`morning`)),r1&&!E_&&!Z.ended&&f_.back()&&P_(`homeward`,i_.root.position,()=>{W_=!1,c0=$+2.5}))}function h1(){n1=!1,r1=W_=K_=!0,p_.sits(),p_.left=!1,f_.returning()}var g1={at:new N(Jh.x,Uf.y,Jh.z),reach:1.1,label:`Sit down with them`,open:()=>Z.son===`greeted`&&!W_,begin:()=>{F1(),W_=!0,P_(`message`,p_.at,()=>{W_=!1,t1=$,F_(`alone`,{x:Jh.x,z:Jh.z})})}},_1={at:r_.root.position,reach:1.75,label:`Speak to Athena`,open:()=>a1&&Z.son===`alone`&&A_!==`visit`,begin:()=>P_(`visit`,r_.root.position,()=>{o1=$+1.2,Z.son!==`chosen`&&P_(`leaves`,void 0,()=>c0=$+3)})},v1={at:p_.at,reach:1.9,label:`Speak to Telemachus`,open:()=>Z.son===`chosen`&&!n1&&A_!==`reveal`,begin:()=>P_(`reveal`,p_.at,()=>{n1=!0,P_(`embrace`,p_.at,()=>f1(h1))})};H_.push(g1,_1,v1),Z.slept&&!Z.son&&(G_=.01,W_=!0),[`alone`,`chosen`,`gone`].includes(Z.son)&&(p_.left=!0);var y1=!1,b1=!1,x1=!1,S1,C1=new N;function w1(e,t=0){return C1.copy(e),C1.y+=t,C1.project(Jg),{x:(C1.x+1)/2*innerWidth,y:(1-C1.y)/2*innerHeight}}var T1=3.63,E1=()=>b1?T1*.72:T1,D1=[],O1,k1=1,A1=0,j1=0,M1=0,N1=new Map,P1=new Set;function F1(){D1=[],S1=void 0,O1=void 0,P1.clear()}var I1=new Po,L1=new Lt;function R1(e,t){L1.set(e/innerWidth*2-1,1-t/innerHeight*2),I1.setFromCamera(L1,Jg);let n=I1.ray.origin.clone(),r=I1.ray.direction.clone().multiplyScalar(.25);for(let e=0;e<600&&(n.add(r),!(n.y<=Math.max(0,X(n.x,n.z))));e++);return n}var z1=qg.domElement,B1=()=>{let[e,t]=N1.values();return t?Math.hypot(e.x-t.x,e.y-t.y):0};z1.onpointerdown=e=>{e.button||N_()||(Z_>=0?Z_===1&&E_&&!p1()?$-O_>.6&&I_():$_=!0:(z1.setPointerCapture(e.pointerId),N1.set(e.pointerId,{x:e.clientX,y:e.clientY}),A1=B1(),O1=N1.size===1?{x:e.clientX,y:e.clientY,since:performance.now(),moved:!1}:void 0))},z1.onpointermove=e=>{let t=N1.get(e.pointerId);if(t&&(O1&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>0&&(O1.moved||=Math.hypot(e.clientX-O1.x,e.clientY-O1.y)>12,O1.moved&&Object.assign(O1,{x:e.clientX,y:e.clientY})),Object.assign(t,{x:e.clientX,y:e.clientY}),N1.size===2)){let e=B1();A1&&(k1=tu(k1*e/A1,.7,1.8)),A1=e}};var V1=()=>!!O1&&(O1.moved||performance.now()-O1.since>220);z1.onpointerup=z1.onpointercancel=e=>{N1.delete(e.pointerId);let t=O1;t&&e.type===`pointerup`&&!V1()?H1(t.x,t.y):t&&(D1=[]),O1=void 0},z1.addEventListener(`wheel`,e=>{e.preventDefault(),k1=tu(k1*Math.exp(-e.deltaY*.0012),.7,1.8)},{passive:!1});function H1(e,t){let n=Math.max(34,innerWidth*.08),r=H_.find(r=>{if(!r.open())return!1;let i=w1(r.at,r.at===V_?.4:1);return Math.hypot(i.x-e,(i.y-t)*.7)<n});if(r)U1(r);else{S1=void 0;let n=R1(e,t);D1=e0(Zg(n,Y)<Y.r+.5?{x:Y.x,z:Y.z-Y.r-.35}:n)}}function U1(e){Zg(Q,e.at)<e.reach?e.begin():(S1=e,D1=e0(e.at))}Xg(`action`).onclick=()=>{let e=W1();e&&!N_()&&e.begin()};var W1=()=>H_.find(e=>e.open()&&Zg(Q,e.at)<e.reach+.75),G1={w:[0,-1],arrowup:[0,-1],s:[0,1],arrowdown:[0,1],a:[-1,0],arrowleft:[-1,0],d:[1,0],arrowright:[1,0]};addEventListener(`keydown`,e=>{let t=e.key.toLowerCase();Cg()||(N_()?t!==` `&&t!==`enter`&&t!==`e`||e.repeat||D_.answers.length||e.target instanceof HTMLButtonElement||I_():t in G1?(D1=[],S1=void 0,P1.add(t)):t===`e`&&Xg(`action`).click())}),addEventListener(`keyup`,e=>P1.delete(e.key.toLowerCase())),addEventListener(`blur`,()=>P1.clear());var K1=28/Math.hypot(28,31),q1=0,J1=1;function Y1(){let[e,t]=yf(Z)(`ending_card`).split(` / `);Xg(`ending`).textContent=e,Xg(`comes`).textContent=t,Xg(`end`).hidden=!v_}function X1(e,t,n,r=!1){let i=Math.atan2(e,t);for(let e of[0,.25,.5,.8,1.1,1.4,-.25,-.5,-.8,-1.1,-1.4]){let t=e*J1,a=n*Math.cos(t*.8),o={x:Q.x+Math.sin(i+t)*a,z:Q.z+Math.cos(i+t)*a};if(r||sm(Q,o))return!Z.revealed&&Q1(o)?(!Z1&&!E_&&(Z1=!0,P_(`lost_in_mist`)),0):(Q.x=o.x,Q.z=o.z,q1=i+t,e<0&&(J1=-J1),a)}return 0}var Z1=!1,Q1=e=>X(e.x,e.z)>.5||e.z<-5.2;function $1(e){if(N_()||W_||n1||Z_>=0)return 0;let t=0,n=0;for(let e of P1)t+=G1[e][0],n+=G1[e][1];if(V1()){D1=[],S1=void 0;let e=w1(C1.copy(Q).sub(T0).add(w0),.3);if(t=O1.x-e.x,n=(O1.y-e.y)/K1,Math.hypot(t,n)<16)return 0}if(t||n){let r=am(Q,t,n);return r?X1(r.x-Q.x,r.z-Q.z,E1()*e):X1(t,n,E1()*e)}if(S1&&Zg(Q,S1.at)<S1.reach){let e=S1;return F1(),e.begin(),0}return D1.length?t0(E1()*e):(S1=void 0,0)}var e0=e=>pm(Q,fm(Q,e));function t0(e){let t=0;for(;D1.length&&e-t>1e-4;){let n=D1[0],r=Zg(Q,n);if(r<.001){D1.shift();continue}let i=X1(n.x-Q.x,n.z-Q.z,Math.min(r,e-t),!0);if(i<1e-4){D1=[];break}t+=i}return D1.length===1&&Zg(Q,D1[0])<.05&&(D1=[]),t}var n0=(e,t)=>(2*X(e,t)+X(e+.5,t)+X(e-.5,t)+X(e,t+.5)+X(e,t-.5))/6,r0=pp.getPointAt(.74),i0=dp.getPointAt(.72),a0=-1e3,o0=0,s0=0,c0=0,l0=()=>rp(Q.x,Q.z)&&Q.x>12&&Q.z<Wf.z-2.6,u0={x:Wf.x,z:Wf.z+2},d0=(e,t)=>j1>.7&&Zg(Q,e)<t,f0=()=>!Z.gifts_hidden&&Zg(Q,If)<2.6&&Q.z<Rf.shut.z;function p0(){b1&&Zg(Q,Lf)<1.25&&(b1=!1,x1=!0,V_.set(Lf.x,.1,Lf.z-.55),fd()),b1&&Q.y>.85&&(b1=!1,V_.copy(Q)),x1&&!E_&&Q.z>Rf.shut.z+1.5&&(x1=!1,Qg.nymphs.seal(),P_(`gifts`)),b1?(V_.set(Q.x+.62*I($g.root.rotation.y),Q.y+.62,Q.z+.62*Math.cos($g.root.rotation.y)),Qg.place(V_,$g.root.rotation.y,!0)):Qg.place(V_,x1?.1:-.4,!1)}function m0(){if(p0(),rp(Q.x,Q.z)||Object.assign(u0,{x:Q.x,z:Q.z}),Z.revealed&&!Z.climbed&&Q.y>1&&(F_(`hill`,{x:1,z:.6}),P_(`leave_beach`),o0=$+(Z.advised?.6:4.6)),Zg(Q,r0)<3&&(Z.way=`goat`),Zg(Q,i0)<3&&(Z.way=`road`),!Z.met_dogs&&!s0&&l0()&&(F1(),s0=$+.95,id()),s0&&$>s0&&(s0=0,F_(`gate`,u0),P_(`dogs`,i_.root.position,()=>P_(`gate`,i_.root.position))),c0&&$>c0&&(c0=0,v_=!0,C_(),Y1()),!E_&&!Z.saw_cave&&f0()&&j1>.9&&P_(`cave`),m1(),t1&&!a1&&(p_.left||$>t1+9)&&Z.son===`alone`&&(a1=!0,r_.root.position.set(Bg.x,X(Bg.x,Bg.z),Bg.z),Qg.gifts.flash($,R_(r_.root.position)),sd()),o1&&$>o1&&(a1=!1),E_||s0||!Z.climbed||Z.son===`ashore`&&Z_<0&&(rp(Q.x,Q.z)?p_.near()&&P_(`footsteps`):!Z.passed&&Zg(Q,p_.at)<3.4&&P_(`passing`),E_))return;let e=Zg(Q,Kf);if(e>7)i1=!1;else if(Z.welcomed&&e<2.6&&!i1&&!Z.ended&&[``,`ashore`,`greeted`,`alone`].includes(Z.son)){i1=!0,P_(`east_road`,void 0,()=>{Z.early&&(c0=$+2)});return}q_()&&!Z.observed&&f_.atFire($)&&Zg(Q,i_.root.position)<7&&P_(`prayer`),!Z.met_boy&&Zg(Q,s_.boy)<3.3?(a0=$,P_(`goat_boy`)):!Z.met_woman&&d0(s_.woman,2.9)?(P_(`well`),Z.disguised&&Km()):!Z.saw_face&&d0(Y,3.4)&&Q.z<Y.z-1.4?P_(`spring`):!Z.saw_ship&&d0(Vf,2.2)?P_(`headland`):!Z.saw_town&&!Z.welcomed&&Zg(Q,Kf)<2.6?P_(`town_road`):!Z.watched&&!Z.met_dogs&&d0(Hf,1.8)&&P_(`ledge`)}function h0(e,t){let n={x:Q.x+(Q.x>Uf.x?-1.75:1.75),z:Q.z-.5},r=Z.met_dogs&&N_(),i=A_===`ledge`&&D_?.words.startsWith(`There`),a=Uh(i_,r?n:i?d_:u_,e,r||Z.met_dogs?Q:i?{x:Fh.x+6.4,z:Fh.z-4.2}:{x:Fh.x+12,z:Fh.z-8},r?6:2.9);i_.pose($,a,e,t)}function g0(e){let t=D_&&D_.kind!==`sight`?D_.who:``;s_.update($,e,Q,Z.disguised,!Z.disguised&&Z.met_boy&&$-a0,t),Z.son&&Z.met_boy&&!Z.disguised&&s_.boyGone(),n_.root.visible=!Z.revealed,n_.root.rotation.y=Math.atan2(Q.x-zf.x,Q.z-zf.z),n_.pose($,0,e,t===`Shepherd`),r_.update($,Q,t===`Athena`,!a1&&(!Z.revealed||Z.climbed&&$>o0));let n={t:$,dt:e,him:Q,facts:Z,scene:A_,speaker:t,hugging:n1,dusk:r1,atSea:Z_>=0};p_.sea.update($,e,Z_>=0,!!e1),p_.update(n);let r=r=>({t:$,dt:e,him:Q,facts:Z,scene:A_,talking:N_(),speaker:t,sought:S1===r,asleep:!!G_,sent:p_.eumaeus(n)});f_.farmhand(r(Y_)),Z.welcomed&&A_!==`gate`?p_.left=f_.eumaeus(r(J_))||p_.left:h0(e,t===`Eumaeus`);let i=C1.clone().set(Q.x-Fh.x,ku,Q.z-Fh.z),a=!!s0||Z.met_dogs&&!Z.welcomed&&!!E_,o=e=>new N(e.x-Fh.x,ku,e.z-Fh.z),s=Z.son===`ashore`&&Z_<0&&p_.near()?`welcome`:a1?`visit`:`farm`;for(let t of Qg.dogs)t.update($,e,s,a,i,o(p_.at),o({x:13,z:-51.4}),o(Bg))}var _0=fp.getLength(),v0=new N,y0=y_,b0=0;function x0(e){let t=a_.root,n=Z.climbed&&y0<_0;t.visible=c_.mesh.visible=c_.shadow.visible=n;let r=Zg(Q,t.position),i=M_===t.position&&!!E_,a=0;if(n){let n=!Z.disguised&&r<5&&b0<3.4;n&&(b0+=e),!i&&!n&&S1!==U_&&(a=e*1.5),y0+=a;let o=e=>fp.getPointAt(tu(e/_0),v0),s=o(y0+1.9),c=c_.mesh;c.rotation.y=Math.atan2(s.x-c.position.x||.01,s.z-c.position.z||.01),c.position.set(s.x,X(s.x,s.z),s.z),c.position.y+=a?.05*Math.abs(I($*9)):0,c.rotation.z=a?.05*I($*9):0,c_.shadow.position.set(s.x,c.position.y+.05,s.z);let l=o(y0),u=Math.atan2(c.position.x-l.x,c.position.z-l.z),d=(n||i?Math.atan2(Q.x-l.x,Q.z-l.z):u)-t.rotation.y;t.position.set(l.x,X(l.x,l.z),l.z),t.rotation.y+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-e*8))}a_.pose($,a,e,D_?.who===`Herdsman`);let o=Z.climbed&&Zg(Q,l_)<6.5,s=o&&!Z.disguised,c=Zg(Q,Gf)||1,l=(e,t)=>e+(t-e)/c*Math.min(1.9,c*.6),u=Uh(o_,s?{x:l(Q.x,Gf.x),z:l(Q.z,Gf.z)}:l_,e,o?Q:{x:l_.x+4,z:l_.z-.4});o_.pose($,u,e,!1,o&&Z.disguised)}function S0(e,t){let n=q1-$g.root.rotation.y;$g.root.rotation.y+=Math.atan2(Math.sin(n),Math.cos(n))*(1-Math.exp(-e*14));let r=D_?.kind===`speech`&&D_.who===`Odysseus`,i=G_?!0:A_===`night`&&D_?.kind===`sight`,a=A_===`gate`&&!Z.called||W_&&!i;if(m_.visible=i,i){let e=$g.root.rotation.y;m_.position.set(Q.x-.85*I(e),Q.y+.42,Q.z-.85*Math.cos(e)),m_.rotation.y=e}let o=Zg(Q,Y)<5.5,s=Z.aged?!n1&&Z.son!==`chosen`:Z.disguised&&!Z.shown;[$g,e_].forEach((n,c)=>{n.root.visible=s===!!c,n.root.position.copy(Q),n.root.rotation.y=$g.root.rotation.y,n.pose($,t,e,r,!1,a,n1),Kh(n,i);let l=t_[c];l.root.visible=o&&n.root.visible,l.root.position.set(Q.x,2*(Y.y-.1)-Q.y,Q.z),l.root.rotation.y=$g.root.rotation.y,l.pose($,t,e)})}var C0=new N(0,28,31).multiplyScalar(1.6),w0=new N,T0=new N,E0=+!Z.revealed,D0=6.5,O0=document.querySelector(`#mist canvas`);{let e=O0.getContext(`2d`),t=O0.width/2,n=e.createRadialGradient(t,t,0,t,t,t);n.addColorStop(.55/D0,`#d4eeeb00`),n.addColorStop(1/D0,`#cfe9ea99`),n.addColorStop(2.2/D0,`#d9eeeef2`),e.fillStyle=n,e.fillRect(0,0,O0.width,O0.height)}function k0(){let e=innerWidth/innerHeight;Jg.top=Math.max(16.95,10.3/e)/2,Jg.bottom=-Jg.top,Jg.right=Jg.top*e,Jg.left=-Jg.right,Jg.updateProjectionMatrix(),qg.setPixelRatio(Math.min(devicePixelRatio,1.7)),qg.setSize(innerWidth,innerHeight)}addEventListener(`resize`,k0);var A0=[[{x:1,z:-1},9.5],[{x:19.9,z:-4},4.5],[Y,5],[Uf,14]],j0=1,M0=0,N0=0,P0=new N,F0=new N;function I0(e,t=!1){t||=s1,s1=!1;let n=A0.some(([e,t])=>Zg(Q,e)<t)?1:.87;j0+=(n-j0)*(t?1:1-Math.exp(-e*.9));let r=k1;N_()&&M_?(r=tu(Jg.right*1.5/(Zg(Q,M_)+2.4),1.15,2.1),T0.copy(Q).lerp(M_,.5),T0.y+=1-Jg.top*.3/r):(T0.copy(Q),T0.x+=.6,T0.y+=.9,T0.z-=1.9+(Q.y<2.4?2.3*tu(1-(2.7-Q.z)*.21):0),r*=j0,(G_||A_===`night`)&&(T0.lerp(C1.set(Qh.x,Uf.y,Qh.z),.42),r*=Math.min(1,Jg.right*2/12.5)),j1>.35&&Zg(Q,Vf)<2.4?(T0.lerp(C1.set(Yf.x,0,Yf.z),.5),r*=Math.min(1,Jg.right*2/15.5)):j1>.35&&Zg(Q,Hf)<2&&!Z.welcomed&&(T0.lerp(C1.set(d_.x,Uf.y,d_.z),.6),r*=Math.min(1,Jg.right*2/17.5)));let i=3.4,a=N_()?0:tu((6.5-Zg(Q,qf))/4.5)*(j1>.4?1:.42);if(M0+=(a-M0)*(t?1:1-Math.exp(-e*1.8)),M0>.002){let e=Math.min(1,Jg.right*2/40,Jg.top*2/89);T0.lerp(C1.set(3.5,12,-48),M0),r*=e**+M0,i-=1.9*Math.min(1,M0*3)}if(Z_===0||Z_===1){let{x:e,z:t,wide:n}=p_.sea.view(e1?$-e1:0,p_.at);T0.set(e,.6+(e1?p_.at.y:0),t),r=Math.min(1,Jg.right*2/n),i=4}if(u1){let e=($-u1.at)/u1.long,t=zg(e);w0.lerpVectors(u1.from,T0,t),Jg.zoom=u1.zoom**(1-t)*r**t*(1-.42*I(Math.PI*t)),P0.set(0,0,0),N0=0,e>=1&&(u1=void 0)}else if(t)w0.copy(T0),Jg.zoom=r,P0.set(0,0,0),N0=0;else{let t=i*2,n=Math.exp(-t*e);C1.copy(w0).sub(T0),F0.copy(C1).multiplyScalar(t).add(P0).multiplyScalar(e),w0.copy(T0).addScaledVector(C1.add(F0),n),P0.addScaledVector(F0,-t).multiplyScalar(n);let a=Jg.zoom-r,o=(N0+t*a)*e;Jg.zoom=r+(a+o)*n,N0=(N0-t*o)*n}Jg.position.copy(w0).add(C0),Jg.lookAt(w0),Jg.updateProjectionMatrix(),Jg.updateMatrixWorld()}Jg.far=160,Yg.position.set(-32,92,16),Yg.target.position.set(15,6,-33),Object.assign(Yg.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:1,far:220}),Yg.shadow.camera.updateProjectionMatrix(),Yg.shadow.mapSize.set(4096,4096),Yg.shadow.normalBias=.04;var L0=Og(Yg),R0=vh();Z.gifts_hidden&&Qg.nymphs.seal(1);function z0(){return Z_===0&&$>Q_+3?`At sea`:Z_===1?`Phorcys Bay`:Z.revealed?f0()?`The cave of the Nymphs`:rp(Q.x,Q.z)?`Eumaeus’s farm`:Zg(Q,Kf)<5?`The road to town`:Zg(Q,Y)<7?`Arethusa’s spring`:Zg(Q,Vf)<3?`The headland`:Q.y>.9?`The hill`:`Phorcys Bay`:`An unknown shore`}var B0=Z.revealed;function V0(){let e=z0();Xg(`place`).textContent!==e&&(Xg(`place`).textContent=e);let t=String(ed());Xg(`audio`).ariaPressed!==t&&(Xg(`audio`).ariaPressed=t);let n=Xg(`action`),r=N_()||S1||s0||W_?void 0:W1();if(n.hidden=!r,r&&n.textContent!==r.label&&(n.textContent=r.label),B0||=M1>2.5,Xg(`hint`).classList.toggle(`on`,!B0&&!r&&$>.8),D_?.kind===`aside`){let e={Athena:r_.root.position,"Woman at the well":s_.woman,"Goat boy":s_.boy,Farmhand:f_.lad,Telemachus:Z_<0||e1?p_.at:p_.sea.bow}[D_.who]??i_.root.position,t=w1(e,e===p_.sea.bow?0:2.7),n=z_.wide/2+10,r=tu(t.x,n,innerWidth-n),i=tu(t.y,84+z_.tall,innerHeight-90),a=w1(Q,2.4).y,o=w1(Q).y;i>a&&i-z_.tall<o&&(i=Math.max(o,w1(e).y)+z_.tall+14),Xg(`aside`).style.transform=`translate(${r.toFixed(1)}px, ${i.toFixed(1)}px)`}let i=Xg(`mist`);if(i.hidden=E0<.01,!i.hidden){let e=w1(Q,.9),t=Math.min(innerWidth,innerHeight)*(.34+.4*(1-E0));O0.style.transform=`translate(${e.x}px, ${e.y}px) scale(${t*D0/500})`,i.style.opacity=String(E0)}}var H0=g_+`:sound`,U0=!1,W0=!1;try{W0=localStorage.getItem(H0)===`true`}catch{}function G0(e){let t=navigator.audioSession;t&&(t.type=e?`playback`:`auto`),U0!==e&&(U0=Qu()),e?td():setTimeout(()=>!U0&&nd(!0),900)}Xg(`audio`).onclick=()=>{W0=!(U0&&ed()),G0(W0);try{localStorage.setItem(H0,String(W0))}catch{}};function K0(e){W0&&!Xg(`audio`).contains(e.target)&&(U0?td():G0(!0))}for(let e of[`pointerup`,`touchend`,`click`,`keyup`])addEventListener(e,K0,!0);document.addEventListener(`visibilitychange`,()=>U0&&nd(document.hidden));var q0=!1;function J0(e){q0=!0;try{e?localStorage.setItem(__,JSON.stringify(e)):localStorage.removeItem(__)}catch{}location.reload()}var Y0=Dg(()=>({facts:Z,lived:b_,marks:x_}),{back:e=>J0({...e,finished:!1,marks:x_.slice(0,x_.indexOf(e)+1)}),afresh:()=>J0(),opened:()=>{cv.paint(),F1(),C_()}});Xg(`again`).onclick=Y0.restart,Xg(`stay`).onclick=()=>Xg(`end`).hidden=!0,addEventListener(`pagehide`,()=>!q0&&C_());var X0=qm(),Z0=e=>({him:Z_===0||Z_===1?w0:Q,t:$,gone:e,still:j1,indoors:f0(),hearth:qh,goats:rh}),Q0=0,$0=!1;function ev(e){let t=$_?e*3.5:e;$+=t,fu.value=$,E0+=(+!Z.revealed-E0)*Math.min(1,t*1.1),$0=L0(t,Q.y,X_(),K_||Z_>=0||!!G_&&$>G_+1)||$0;let n=$1(t);M1+=n,j1=n?0:j1+t;let r=n0(Q.x,Q.z);Q.y+=(r-Q.y)*(1-Math.exp(-t*11)),j1>.4&&Zg(Q,Y)<3.4&&(q1=Math.atan2(Y.x-Q.x,Y.z-Q.z)),M_&&(N_()||n1)&&(q1=Math.atan2(M_.x-Q.x,M_.z-Q.z)),W_&&(Q.x+=(Jh.x-Q.x)*Math.min(1,t*5),Q.z+=(Jh.z-Q.z)*Math.min(1,t*5),q1=Math.atan2(qh.x-Q.x,qh.z-Q.z)),E_&&!N_()&&(D_?.kind===`sight`&&n&&$-O_>1.4&&(k_=$),$>=k_&&!p1()&&I_()),m0(),g0(t),x0(t),S0(t,n),gm(Q),Qg.gifts.update($,t,Z.gifts_hidden),Qg.nymphs.update($,t,f0()),Qg.update($,t,Q,Z.watched||Z.welcomed),od(Math.min(Zg(Q,Gf)-3,Math.max(0,Zg(Q,{x:Wf.x,z:Wf.z-6})-6)));let i=D1[D1.length-1];h_.visible=!!i&&!N_(),i&&(h_.position.set(i.x,X(i.x,i.z)+.1,i.z),h_.rotation.y=$,h_.scale.setScalar(.8+.15*I($*6))),X0(Z0(n)),$-Q0>3&&n&&(Q0=$,C_())}var tv=new URLSearchParams(location.search).has(`check`),nv=0,rv=0,iv=vg(),av=yg(Xg(`fpsToggle`),Xg(`fps`)),ov={shapes:0,pictures:0,shaders:0};function sv(){let{memory:e,programs:t}=qg.info,n={shapes:e.geometries,pictures:e.textures,shaders:t?.length??0};for(let e of[`shapes`,`pictures`,`shaders`])n[e]>ov[e]&&S_.push(`new `+e),ov[e]=n[e]}var cv=_g({toggle:Xg(`dropsToggle`),copy:Xg(`dropsCopy`),text:Xg(`drops`),display:Xg(`fps`)},g_+`:drops`,()=>({place:z0()+(u1||Z_>=0?`, camera moving`:``),doing:[`(${Q.x.toFixed(0)}, ${Q.z.toFixed(0)})`,Z_>=0?[`out to the ship`,`into the bay`,`back up the hill`][Z_]:N_()?`talking`:j1?`standing`:`walking`,X_()>.7?`night`:X_()>.2?`half dark`:`day`,...A_?[`scene `+A_]:[]].join(`, `)}),()=>[navigator.userAgent,`Screen ${innerWidth} × ${innerHeight} at ${devicePixelRatio}x, drawn at ${z1.width} × ${z1.height}`,`Build `+import.meta.url.split(`/`).pop()]);function lv(){let e=[],t=[];F.traverse(n=>{n.visible||e.push(n),n.frustumCulled&&t.push(n)});for(let t of e)t.visible=!0;for(let e of t)e.frustumCulled=!1;qg.shadowMap.needsUpdate=!0,qg.render(F,Jg);for(let t of e)t.visible=!1;for(let e of t)e.frustumCulled=!0;dm();for(let{at:e}of H_)fm(e,Wf)}function uv(e){rv||lv();let t=performance.now();av(e,Cg()),cv.begins(e,Cg());let n=iv(tu((e-nv)/1e3,0,.1));nv=e,Cg()||(ev(n),I0(n,!rv)),V0(),R0(w0),qg.shadowMap.needsUpdate=rv++<1||$0,$0&&S_.push(`shadows redrawn`),$0=!1,qg.render(F,Jg),sv(),cv.drew(()=>({triangles:qg.info.render.triangles,calls:qg.info.render.calls,code:performance.now()-t,notes:S_})),S_=[],rv===2&&(document.body.classList.add(`ready`),Xg(`boot`).classList.add(`done`),tv&&qg.setAnimationLoop(null))}k0(),B_(),Y1(),Z.son===`known`&&!Z.ended&&h1(),qg.setAnimationLoop(uv),tv&&Object.assign(window,{climb:{facts:()=>({...Z}),at:()=>({x:Q.x,y:Q.y,z:Q.z}),beat:()=>D_&&{...D_},go:(e,t)=>(D1=e0({x:e,z:t})).length,herdsman:()=>({x:a_.root.position.x,z:a_.root.position.z,visible:a_.root.visible}),goal:e=>H_[e].open()&&U1(H_[e]),forward:()=>N_()&&!D_.answers.length&&I_(),reply:L_,put:(e,t)=>{D1=[],Q.set(e,X(e,t),t)},growing:()=>qp,cost:()=>({...qg.info.render}),draw:(e=performance.now())=>uv(e),walking:()=>!!D1.length,zoom:()=>Jg.zoom,view:()=>({look:w0.toArray(),sun:Yg.position.x,shadows:Yg.shadow.intensity}),hears:()=>Rm(Z0(0)),boy:()=>s_.boyAt(),farm:()=>({eumaeus:{x:i_.root.position.x,z:i_.root.position.z},lad:{x:f_.lad.x,z:f_.lad.z},earshot:f_.earshot(),seated:W_,asleep:!!G_,hour:X_(),leg:Z_,son:{x:p_.at.x,z:p_.at.z},athena:a1}),seek:e=>{let t=H_.find(t=>t.open()&&t.label===e);return t&&U1(t),!!t},pass:e=>{for(let t=0;t<e;t+=.033)ev(.033),I0(.033)},steer:(e,t)=>X1(e-Q.x,t-Q.z,Math.min(.12,Zg(Q,{x:e,z:t}))),way:e=>(e===`road`?dp:pp).getSpacedPoints(60).map(({x:e,z:t})=>({x:e,z:t})),length:e=>(e===`road`?dp:pp).getLength()}});