(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,ee=1029,O=1030,k=1031,te=1033,A=33776,ne=33777,j=33778,re=33779,M=35840,ie=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,N=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,De=36492,Oe=36494,ke=36495,Ae=36283,je=36284,Me=36285,Ne=36286,Pe=2300,Fe=2301,P=2302,Ie=2303,Le=2400,Re=2401,F=2402,ze=3200,Be=`srgb`,I=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $e(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,L(...e))}function et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rt[e&255]+rt[e>>8&255]+rt[e>>16&255]+rt[e>>24&255]+`-`+rt[t&255]+rt[t>>8&255]+`-`+rt[t>>16&15|64]+rt[t>>24&255]+`-`+rt[n&63|128]+rt[n>>8&255]+`-`+rt[n>>16&255]+rt[n>>24&255]+rt[r&255]+rt[r>>8&255]+rt[r>>16&255]+rt[r>>24&255]).toLowerCase()}function st(e,t,n){return Math.max(t,Math.min(n,e))}function ct(e,t){return(e%t+t)%t}function lt(e,t,n){return(1-n)*e+n*t}function ut(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function dt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ft(e,t){if(t.constructor===Float32Array)return e;let n=dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pt(e,t){if(t.constructor===Float32Array)return e;let n=dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ht.copy(this).projectOnVector(e),this.sub(ht)}reflect(e){return this.sub(ht.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ht=new B,gt=new mt,_t=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return $e(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vt.makeScale(e,t)),this}rotate(e){return $e(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vt.makeRotation(-e)),this}translate(e,t){return $e(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vt=new _t,yt=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bt=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xt(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ct(e.r),e.g=Ct(e.g),e.b=Ct(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wt(e.r),e.g=wt(e.g),e.b=wt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:yt,fromXYZ:bt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:r,transfer:He,toXYZ:yt,fromXYZ:bt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),e}var St=xt();function Ct(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Tt,Et=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tt===void 0&&(Tt=Je(`canvas`)),Tt.width=e.width,Tt.height=e.height;let t=Tt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Tt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ct(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ct(t[e]/255)*255):t[e]=Ct(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Dt=0,Ot=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dt++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(kt(r[t].image)):e.push(kt(r[t]))}else e=kt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function kt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Et.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var At=0,jt=new B,Mt=class r extends nt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:At++}),this.uuid=ot(),this.name=``,this.source=new Ot(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jt).x}get height(){return this.source.getSize(jt).y}get depth(){return this.source.getSize(jt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mt.DEFAULT_IMAGE=null,Mt.DEFAULT_MAPPING=300,Mt.DEFAULT_ANISOTROPY=1;var Nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pt=class extends nt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Mt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ot(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ft=class extends Pt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},It=class extends Mt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Lt=class extends Mt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Rt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/zt.setFromMatrixColumn(e,0).length(),i=1/zt.setFromMatrixColumn(e,1).length(),a=1/zt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vt,e,Ht)}lookAt(e,t,n){let r=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Ut.crossVectors(n,Gt),Ut.lengthSq()===0&&(Math.abs(n.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Ut.crossVectors(n,Gt)),Ut.normalize(),Wt.crossVectors(Gt,Ut),r[0]=Ut.x,r[4]=Wt.x,r[8]=Gt.x,r[1]=Ut.y,r[5]=Wt.y,r[9]=Gt.y,r[2]=Ut.z,r[6]=Wt.z,r[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],te=r[10],A=r[14],ne=r[3],j=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*O+c*ne,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*ee+s*A+c*M,i[1]=l*x+u*T+d*O+f*ne,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*ee+d*A+f*M,i[2]=p*x+m*T+h*O+g*ne,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*ee+h*A+g*M,i[3]=_*x+v*T+y*O+b*ne,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*ee+y*A+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=zt.set(r[0],r[1],r[2]).length(),o=zt.set(r[4],r[5],r[6]).length(),s=zt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Bt.copy(this);let c=1/a,l=1/o,u=1/s;return Bt.elements[0]*=c,Bt.elements[1]*=c,Bt.elements[2]*=c,Bt.elements[4]*=l,Bt.elements[5]*=l,Bt.elements[6]*=l,Bt.elements[8]*=u,Bt.elements[9]*=u,Bt.elements[10]*=u,t.setFromRotationMatrix(Bt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zt=new B,Bt=new Rt,Vt=new B(0,0,0),Ht=new B(1,1,1),Ut=new B,Wt=new B,Gt=new B,Kt=new Rt,qt=new mt,Jt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-st(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qt.setFromEuler(this),this.setFromQuaternion(qt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jt.DEFAULT_ORDER=`XYZ`;var Yt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Xt=0,Zt=new B,Qt=new mt,$t=new Rt,en=new B,tn=new B,nn=new B,rn=new mt,an=new B(1,0,0),on=new B(0,1,0),sn=new B(0,0,1),cn={type:`added`},ln={type:`removed`},un={type:`childadded`,child:null},dn={type:`childremoved`,child:null},fn=class e extends nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xt++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Jt,r=new mt,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Rt},normalMatrix:{value:new _t}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qt.setFromAxisAngle(e,t),this.quaternion.multiply(Qt),this}rotateOnWorldAxis(e,t){return Qt.setFromAxisAngle(e,t),this.quaternion.premultiply(Qt),this}rotateX(e){return this.rotateOnAxis(an,e)}rotateY(e){return this.rotateOnAxis(on,e)}rotateZ(e){return this.rotateOnAxis(sn,e)}translateOnAxis(e,t){return Zt.copy(e).applyQuaternion(this.quaternion),this.position.add(Zt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(an,e)}translateY(e){return this.translateOnAxis(on,e)}translateZ(e){return this.translateOnAxis(sn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($t.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?en.copy(e):en.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),tn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$t.lookAt(tn,en,this.up):$t.lookAt(en,tn,this.up),this.quaternion.setFromRotationMatrix($t),r&&($t.extractRotation(r.matrixWorld),Qt.setFromRotationMatrix($t),this.quaternion.premultiply(Qt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cn),un.child=e,this.dispatchEvent(un),un.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ln),dn.child=e,this.dispatchEvent(dn),dn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$t.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$t.multiply(e.parent.matrixWorld)),e.applyMatrix4($t),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cn),un.child=e,this.dispatchEvent(un),un.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tn,e,nn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tn,rn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};fn.DEFAULT_UP=new B(0,1,0),fn.DEFAULT_MATRIX_AUTO_UPDATE=!0,fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=class extends fn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mn={type:`move`},hn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_n={h:0,s:0,l:0},vn={h:0,s:0,l:0};function yn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var bn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Be){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=St.workingColorSpace){if(e=ct(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yn(i,r,e+1/3),this.g=yn(i,r,e),this.b=yn(i,r,e-1/3)}return St.colorSpaceToWorking(this,r),this}setStyle(e,t=Be){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Be){let n=gn[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ct(e.r),this.g=Ct(e.g),this.b=Ct(e.b),this}copyLinearToSRGB(e){return this.r=wt(e.r),this.g=wt(e.g),this.b=wt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Be){return St.workingToColorSpace(xn.copy(this),e),Math.round(st(xn.r*255,0,255))*65536+Math.round(st(xn.g*255,0,255))*256+Math.round(st(xn.b*255,0,255))}getHexString(e=Be){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(xn.copy(this),t);let n=xn.r,r=xn.g,i=xn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Be){St.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,r=xn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_n),this.setHSL(_n.h+e,_n.s+t,_n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL(vn);let n=lt(_n.h,vn.h,t),r=lt(_n.s,vn.s,t),i=lt(_n.l,vn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new bn;bn.NAMES=gn;var Sn=class extends fn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new B,wn=new B,Tn=new B,En=new B,Dn=new B,On=new B,kn=new B,An=new B,jn=new B,Mn=new B,Nn=new Nt,Pn=new Nt,Fn=new Nt,In=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Cn.subVectors(e,t),r.cross(Cn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Cn.subVectors(r,t),wn.subVectors(n,t),Tn.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(wn),s=Cn.dot(Tn),c=wn.dot(wn),l=wn.dot(Tn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,En)!==null&&En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,En)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,En.x),s.addScaledVector(a,En.y),s.addScaledVector(o,En.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Nn.setScalar(0),Pn.setScalar(0),Fn.setScalar(0),Nn.fromBufferAttribute(e,t),Pn.fromBufferAttribute(e,n),Fn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Nn,i.x),a.addScaledVector(Pn,i.y),a.addScaledVector(Fn,i.z),a}static isFrontFacing(e,t,n,r){return Cn.subVectors(n,t),wn.subVectors(e,t),Cn.cross(wn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),Cn.cross(wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Dn.subVectors(r,n),On.subVectors(i,n),An.subVectors(e,n);let s=Dn.dot(An),c=On.dot(An);if(s<=0&&c<=0)return t.copy(n);jn.subVectors(e,r);let l=Dn.dot(jn),u=On.dot(jn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Dn,a);Mn.subVectors(e,i);let f=Dn.dot(Mn),p=On.dot(Mn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(On,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return kn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(kn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Dn,a).addScaledVector(On,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ln=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,zn):zn.fromBufferAttribute(r,t),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Bn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Bn.copy(e.boundingBox)),Bn.applyMatrix4(e.matrixWorld),this.union(Bn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qn),Jn.subVectors(this.max,qn),Vn.subVectors(e.a,qn),Hn.subVectors(e.b,qn),Un.subVectors(e.c,qn),Wn.subVectors(Hn,Vn),Gn.subVectors(Un,Hn),Kn.subVectors(Vn,Un);let t=[0,-Wn.z,Wn.y,0,-Gn.z,Gn.y,0,-Kn.z,Kn.y,Wn.z,0,-Wn.x,Gn.z,0,-Gn.x,Kn.z,0,-Kn.x,-Wn.y,Wn.x,0,-Gn.y,Gn.x,0,-Kn.y,Kn.x,0];return!Zn(t,Vn,Hn,Un,Jn)||(t=[1,0,0,0,1,0,0,0,1],!Zn(t,Vn,Hn,Un,Jn))?!1:(Yn.crossVectors(Wn,Gn),t=[Yn.x,Yn.y,Yn.z],Zn(t,Vn,Hn,Un,Jn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rn=[new B,new B,new B,new B,new B,new B,new B,new B],zn=new B,Bn=new Ln,Vn=new B,Hn=new B,Un=new B,Wn=new B,Gn=new B,Kn=new B,qn=new B,Jn=new B,Yn=new B,Xn=new B;function Zn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Xn.fromArray(e,a);let o=i.x*Math.abs(Xn.x)+i.y*Math.abs(Xn.y)+i.z*Math.abs(Xn.z),s=t.dot(Xn),c=n.dot(Xn),l=r.dot(Xn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Qn=new B,$n=new z,er=0,tr=class extends nt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:er++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:dt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix3(e),this.setXY(t,$n.x,$n.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix3(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix4(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyNormalMatrix(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.transformDirection(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ft(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pt(e,this.array):Math.round(e*t)}},nr=class extends tr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},rr=class extends tr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ir=class extends tr{constructor(e,t,n){super(new Float32Array(e),t,n)}},ar=new Ln,or=new B,sr=new B,cr=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ar.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;or.subVectors(e,this.center);let t=or.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(or,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(or.copy(e.center).add(sr)),this.expandByPoint(or.copy(e.center).sub(sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},lr=0,ur=new Rt,dr=new fn,fr=new B,pr=new Ln,mr=new Ln,hr=new B,gr=class e extends nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lr++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ke(e)?rr:nr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new _t().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ur.makeRotationFromQuaternion(e),this.applyMatrix4(ur),this}rotateX(e){return ur.makeRotationX(e),this.applyMatrix4(ur),this}rotateY(e){return ur.makeRotationY(e),this.applyMatrix4(ur),this}rotateZ(e){return ur.makeRotationZ(e),this.applyMatrix4(ur),this}translate(e,t,n){return ur.makeTranslation(e,t,n),this.applyMatrix4(ur),this}scale(e,t,n){return ur.makeScale(e,t,n),this.applyMatrix4(ur),this}lookAt(e){return dr.lookAt(e),dr.updateMatrix(),this.applyMatrix4(dr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ir(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pr.setFromBufferAttribute(n),this.morphTargetsRelative?(hr.addVectors(this.boundingBox.min,pr.min),this.boundingBox.expandByPoint(hr),hr.addVectors(this.boundingBox.max,pr.max),this.boundingBox.expandByPoint(hr)):(this.boundingBox.expandByPoint(pr.min),this.boundingBox.expandByPoint(pr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(pr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mr.setFromBufferAttribute(n),this.morphTargetsRelative?(hr.addVectors(pr.min,mr.min),pr.expandByPoint(hr),hr.addVectors(pr.max,mr.max),pr.expandByPoint(hr)):(pr.expandByPoint(mr.min),pr.expandByPoint(mr.max))}pr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)hr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(hr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)hr.fromBufferAttribute(a,t),o&&(fr.fromBufferAttribute(e,t),hr.add(fr)),r=Math.max(r,n.distanceToSquared(hr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new tr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new tr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hr.fromBufferAttribute(e,t),hr.normalize(),e.setXYZ(t,hr.x,hr.y,hr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new tr(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=We,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ot()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var yr=new B,br=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:dt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix4(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.applyNormalMatrix(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yr.fromBufferAttribute(this,t),yr.transformDirection(e),this.setXYZ(t,yr.x,yr.y,yr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ze(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new tr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ze(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ft(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pt(e,this.data.array):Math.round(e*t)}},xr=new B,Sr=new B,Cr=new _t,wr=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xr.subVectors(n,t).cross(Sr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cr.getNormalMatrix(e),r=this.coplanarPoint(xr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tr=0,Er=class extends nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Dr=class extends Er{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new bn(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Or,kr=new B,Ar=new B,jr=new B,Mr=new z,Nr=new z,Pr=new Rt,Fr=new B,Ir=new B,Lr=new B,Rr=new z,zr=new z,Br=new z,Vr=class extends fn{constructor(e=new Dr){if(super(),this.isSprite=!0,this.type=`Sprite`,Or===void 0){Or=new gr;let e=new _r(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute(`position`,new br(e,3,0,!1)),Or.setAttribute(`uv`,new br(e,2,3,!1))}this.geometry=Or,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ar.setFromMatrixScale(this.matrixWorld),Pr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ar.multiplyScalar(-jr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Hr(Fr.set(-.5,-.5,0),jr,a,Ar,r,i),Hr(Ir.set(.5,-.5,0),jr,a,Ar,r,i),Hr(Lr.set(.5,.5,0),jr,a,Ar,r,i),Rr.set(0,0),zr.set(1,0),Br.set(1,1);let o=e.ray.intersectTriangle(Fr,Ir,Lr,!1,kr);if(o===null&&(Hr(Ir.set(-.5,.5,0),jr,a,Ar,r,i),zr.set(0,1),o=e.ray.intersectTriangle(Fr,Lr,Ir,!1,kr),o===null))return;let s=e.ray.origin.distanceTo(kr);s<e.near||s>e.far||t.push({distance:s,point:kr.clone(),uv:In.getInterpolation(kr,Fr,Ir,Lr,Rr,zr,Br,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Hr(e,t,n,r,i,a){Mr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Nr.copy(Mr):(Nr.x=a*Mr.x-i*Mr.y,Nr.y=i*Mr.x+a*Mr.y),e.copy(t),e.x+=Nr.x,e.y+=Nr.y,e.applyMatrix4(Pr)}var Ur=new B,Wr=new B,Gr=new B,Kr=new B,qr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wr.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),Kr.copy(this.origin).sub(Wr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Gr),o=Kr.dot(this.direction),s=-Kr.dot(Gr),c=Kr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wr).addScaledVector(Gr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ur.subVectors(e.center,this.origin);let n=Ur.dot(this.direction),r=Ur.dot(Ur)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,te,A,ne;if(y>=b&&y>=x?(w=s,D=u,k=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,te=_,A=v):(S=l,C=c,T=f,E=d,ee=h,O=m,te=v,A=_)):b>=x?(w=c,D=d,k=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,te=v,A=g):(S=s,C=l,T=u,E=f,ee=p,O=h,te=g,A=v)):(w=l,D=f,k=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,te=g,A=_):(S=c,C=s,T=d,E=u,ee=m,O=p,te=_,A=g)),w===0)return null;let j=S/w,re=C/w,M=1/w,ie=T-j*D,ae=E-re*D,oe=ee-j*k,se=O-re*k,ce=te-j*ne,le=A-re*ne,ue=ce*se-le*oe,N=ie*le-ae*ce,de=oe*ae-se*ie;if(r){if(ue<0||N<0||de<0)return null}else if((ue<0||N<0||de<0)&&(ue>0||N>0||de>0))return null;let fe=ue+N+de;if(fe===0)return null;let pe=M*(ue*D+N*k+de*ne);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jr=class extends Er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new bn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yr=new Rt,Xr=new qr,Zr=new cr,Qr=new B,$r=new B,ei=new B,ti=new B,ni=new B,ri=new B,ii=new B,ai=new B,oi=class extends fn{constructor(e=new gr,t=new Jr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ri.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ni.fromBufferAttribute(s,e),a?ri.addScaledVector(ni,r):ri.addScaledVector(ni.sub(t),r))}t.add(ri)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Xr.copy(e.ray).recast(e.near),Zr.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Zr,Qr)===null||Xr.origin.distanceToSquared(Qr)>(e.far-e.near)**2)||(Yr.copy(i).invert(),Xr.copy(e.ray).applyMatrix4(Yr),(n.boundingBox===null||Xr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ci(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ci(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ci(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ci(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function si(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ai.copy(s),ai.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ai);return l<n.near||l>n.far?null:{distance:l,point:ai.clone(),object:e}}function ci(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,$r),e.getVertexPosition(c,ei),e.getVertexPosition(l,ti);let u=si(e,t,n,r,$r,ei,ti,ii);if(u){let e=new B;In.getBarycoord(ii,$r,ei,ti,e),i&&(u.uv=In.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=In.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=In.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};In.getNormal($r,ei,ti,t.normal),u.face=t,u.barycoord=e}return u}var li=class extends Mt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ui=new cr,di=new z(.5,.5),fi=new B,pi=class{constructor(e=new wr,t=new wr,n=new wr,r=new wr,i=new wr,a=new wr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){return ui.center.set(0,0,0),ui.radius=.7071067811865476+di.distanceTo(e.center),ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fi.x=r.normal.x>0?e.max.x:e.min.x,fi.y=r.normal.y>0?e.max.y:e.min.y,fi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mi=new Rt,hi=class e{constructor(){this.coordinateSystem=Ge,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];mi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pi),n[e].setFromProjectionMatrix(mi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gi=class extends Mt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_i=class extends Mt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vi=class extends Mt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ot(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yi=class extends vi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bi=class extends Mt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xi=class e extends gr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ir(c,3)),this.setAttribute(`normal`,new ir(l,3)),this.setAttribute(`uv`,new ir(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Si=class e extends gr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new ir(a,3)),this.setAttribute(`normal`,new ir(o,3)),this.setAttribute(`uv`,new ir(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ci=class e extends gr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new ir(u,3)),this.setAttribute(`normal`,new ir(d,3)),this.setAttribute(`uv`,new ir(f,2));function _(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wi=class e extends gr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new ir(i,3)),this.setAttribute(`normal`,new ir(i.slice(),3)),this.setAttribute(`uv`,new ir(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ti=class e extends wi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ei=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new Rt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(st(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(st(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Di(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Oi=new B,ki=new B,Ai=new Di,ji=new Di,Mi=new Di,Ni=class extends Ei{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ki.subVectors(r[0],r[1]).add(r[0]),c=ki);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Oi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Oi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ai.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ji.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Mi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ai.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ji.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Mi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ai.calc(s),ji.calc(s),Mi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},Pi=class e extends wi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Fi=class e extends wi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ii=class e extends gr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ir(p,3)),this.setAttribute(`normal`,new ir(m,3)),this.setAttribute(`uv`,new ir(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function Li(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(zi(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(zi(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ri(e){let t={};for(let n=0;n<e.length;n++){let r=Li(e[n]);for(let e in r)t[e]=r[e]}return t}function zi(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Bi(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Vi(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:St.workingColorSpace}var Hi={clone:Li,merge:Ri},Ui=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wi=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gi=class extends Er{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ui,this.fragmentShader=Wi,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Li(e.uniforms),this.uniformsGroups=Bi(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new bn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Nt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new _t().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Rt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ki=class extends Gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},qi=class extends Er{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new bn(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ji=class extends Er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ze,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yi=class extends Er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xi(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Zi(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Qi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},$i=class extends Qi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Le,endingEnd:Le}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Re:i=e,o=2*t-n;break;case F:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Re:a=e,s=2*n-t;break;case F:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ea=class extends Qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ta=class extends Qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},na=class extends Qi{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=aa(n,t,g,y,r);i[p]=ra(x,o,_,b,m)}return i}};function ra(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ia(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function aa(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ra(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ia(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var oa=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Xi(t,this.TimeBufferType),this.values=Xi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xi(e.times,Array),values:Xi(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Zi(e.settings)&&(n.settings={inTangents:Xi(e.settings.inTangents,Array),outTangents:Xi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $i(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new na(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pe:t=this.InterpolantFactoryMethodDiscrete;break;case Fe:t=this.InterpolantFactoryMethodLinear;break;case P:t=this.InterpolantFactoryMethodSmooth;break;case Ie:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pe;case this.InterpolantFactoryMethodLinear:return Fe;case this.InterpolantFactoryMethodSmooth:return P;case this.InterpolantFactoryMethodBezier:return Ie}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Zi(this.settings)&&(sa(this.settings.inTangents,e),sa(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Zi(this.settings)&&(ca(this.settings.inTangents,e),ca(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===P,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Zi(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sa(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ca(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}oa.prototype.ValueTypeName=``,oa.prototype.TimeBufferType=Float32Array,oa.prototype.ValueBufferType=Float32Array,oa.prototype.DefaultInterpolation=Fe;var la=class extends oa{constructor(e,t,n){super(e,t,n)}};la.prototype.ValueTypeName=`bool`,la.prototype.ValueBufferType=Array,la.prototype.DefaultInterpolation=Pe,la.prototype.InterpolantFactoryMethodLinear=void 0,la.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends oa{constructor(e,t,n,r){super(e,t,n,r)}};ua.prototype.ValueTypeName=`color`;var da=class extends oa{constructor(e,t,n,r){super(e,t,n,r)}};da.prototype.ValueTypeName=`number`;var fa=class extends Qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mt.slerpFlat(i,0,a,c-o,a,c,s);return i}},pa=class extends oa{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fa(this.times,this.values,this.getValueSize(),e)}};pa.prototype.ValueTypeName=`quaternion`,pa.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends oa{constructor(e,t,n){super(e,t,n)}};ma.prototype.ValueTypeName=`string`,ma.prototype.ValueBufferType=Array,ma.prototype.DefaultInterpolation=Pe,ma.prototype.InterpolantFactoryMethodLinear=void 0,ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ha=class extends oa{constructor(e,t,n,r){super(e,t,n,r)}};ha.prototype.ValueTypeName=`vector`;var ga=class extends fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new bn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_a=class extends ga{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},va=new Rt,ya=new B,ba=new B,xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pi,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ya.setFromMatrixPosition(e.matrixWorld),t.position.copy(ya),ba.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ba),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(va,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(va)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sa=new B,Ca=new mt,wa=new B,Ta=class extends fn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sa,Ca,wa),wa.x===1&&wa.y===1&&wa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ca,wa.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Sa,Ca,wa),wa.x===1&&wa.y===1&&wa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,Ca,wa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ea=new B,Da=new z,Oa=new z,ka=class extends Ta{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ea.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ea.x,Ea.y).multiplyScalar(-e/Ea.z),Ea.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ea.x,Ea.y).multiplyScalar(-e/Ea.z)}getViewSize(e,t){return this.getViewBounds(e,Da,Oa),t.subVectors(Oa,Da)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Aa=class extends Ta{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ja=class extends xa{constructor(){super(new Aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends ga{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new ja}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Na=-90,Pa=1,Fa=class extends fn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ka(Na,Pa,e,t);r.layers=this.layers,this.add(r);let i=new ka(Na,Pa,e,t);i.layers=this.layers,this.add(i);let a=new ka(Na,Pa,e,t);a.layers=this.layers,this.add(a);let o=new ka(Na,Pa,e,t);o.layers=this.layers,this.add(o);let s=new ka(Na,Pa,e,t);s.layers=this.layers,this.add(s);let c=new ka(Na,Pa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ia=class extends ka{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},La=`\\[\\]\\.:\\/`,Ra=RegExp(`[\\[\\]\\.:\\/]`,`g`),za=`[^\\[\\]\\.:\\/]`,Ba=`[^`+La.replace(`\\.`,``)+`]`,Va=`((?:WC+[\\/:])*)`.replace(`WC`,za),Ha=`(WCOD+)?`.replace(`WCOD`,Ba),Ua=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,za),Wa=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,za),Ga=RegExp(`^`+Va+Ha+Ua+Wa+`$`),Ka=[`material`,`materials`,`bones`,`map`],qa=class{constructor(e,t,n){let r=n||Ja.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ja=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ra,``)}static parseTrackName(e){let t=Ga.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ka.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ja.Composite=qa,Ja.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ja.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ja.prototype.GetterByBindingType=[Ja.prototype._getValue_direct,Ja.prototype._getValue_array,Ja.prototype._getValue_arrayElement,Ja.prototype._getValue_toArray],Ja.prototype.SetterByBindingTypeAndVersioning=[[Ja.prototype._setValue_direct,Ja.prototype._setValue_direct_setNeedsUpdate,Ja.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ja.prototype._setValue_array,Ja.prototype._setValue_array_setNeedsUpdate,Ja.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ja.prototype._setValue_arrayElement,Ja.prototype._setValue_arrayElement_setNeedsUpdate,Ja.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ja.prototype._setValue_fromArray,Ja.prototype._setValue_fromArray_setNeedsUpdate,Ja.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ya=new Rt,Xa=class{constructor(e,t,n=0,r=1/0){this.ray=new qr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Yt,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):R(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ya.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ya),this}intersectObject(e,t=!0,n=[]){return Qa(e,this,n,t),n.sort(Za),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Qa(e[r],this,n,t);return n.sort(Za),n}};function Za(e,t){return e.distance-t.distance}function Qa(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Qa(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function $a(e,t,n,r){let i=eo(r);switch(n){case S:return e*t;case D:case ee:return e*t/i.components*i.byteLength;case O:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case A:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case M:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case De:case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function eo(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function to(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function no(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var ro={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},V={common:{diffuse:{value:new bn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bn(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new bn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new bn(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},io={basic:{uniforms:Ri([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:ro.meshbasic_vert,fragmentShader:ro.meshbasic_frag},lambert:{uniforms:Ri([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new bn(0)},envMapIntensity:{value:1}}]),vertexShader:ro.meshlambert_vert,fragmentShader:ro.meshlambert_frag},phong:{uniforms:Ri([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new bn(0)},specular:{value:new bn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ro.meshphong_vert,fragmentShader:ro.meshphong_frag},standard:{uniforms:Ri([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new bn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ro.meshphysical_vert,fragmentShader:ro.meshphysical_frag},toon:{uniforms:Ri([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new bn(0)}}]),vertexShader:ro.meshtoon_vert,fragmentShader:ro.meshtoon_frag},matcap:{uniforms:Ri([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:ro.meshmatcap_vert,fragmentShader:ro.meshmatcap_frag},points:{uniforms:Ri([V.points,V.fog]),vertexShader:ro.points_vert,fragmentShader:ro.points_frag},dashed:{uniforms:Ri([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ro.linedashed_vert,fragmentShader:ro.linedashed_frag},depth:{uniforms:Ri([V.common,V.displacementmap]),vertexShader:ro.depth_vert,fragmentShader:ro.depth_frag},normal:{uniforms:Ri([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:ro.meshnormal_vert,fragmentShader:ro.meshnormal_frag},sprite:{uniforms:Ri([V.sprite,V.fog]),vertexShader:ro.sprite_vert,fragmentShader:ro.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ro.background_vert,fragmentShader:ro.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:ro.backgroundCube_vert,fragmentShader:ro.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ro.cube_vert,fragmentShader:ro.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ro.equirect_vert,fragmentShader:ro.equirect_frag},distance:{uniforms:Ri([V.common,V.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ro.distance_vert,fragmentShader:ro.distance_frag},shadow:{uniforms:Ri([V.lights,V.fog,{color:{value:new bn(0)},opacity:{value:1}}]),vertexShader:ro.shadow_vert,fragmentShader:ro.shadow_frag}};io.physical={uniforms:Ri([io.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new bn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new bn(0)},specularColor:{value:new bn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:ro.meshphysical_vert,fragmentShader:ro.meshphysical_frag};var ao={r:0,b:0,g:0},oo=new Rt,so=new _t;so.set(-1,0,0,0,1,0,0,0,1);function co(e,t,n,r,i,a){let o=new bn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new oi(new xi(1,1,1),new Gi({name:`BackgroundCubeMaterial`,uniforms:Li(io.backgroundCube.uniforms),vertexShader:io.backgroundCube.vertexShader,fragmentShader:io.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(oo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(so),l.material.toneMapped=St.getTransfer(i.colorSpace)!==He,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new oi(new Ii(2,2),new Gi({name:`BackgroundMaterial`,uniforms:Li(io.background.uniforms),vertexShader:io.background.vertexShader,fragmentShader:io.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=St.getTransfer(i.colorSpace)!==He,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ao,Vi(e)),n.buffers.color.setClear(ao.r,ao.g,ao.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function lo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function uo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function fo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(L(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function po(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wr,s=new _t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var mo=class extends Ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xi(5,5,5),i=new Gi({name:`CubemapFromEquirect`,uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new oi(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Fa(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ho=256,go=3,_o=20,vo=256,yo=16,bo=3,xo=new B,So=new bn,Co=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fa(1,10,null),this._boxMesh=new oi(new xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=xo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(So));let h=new Fa(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ao(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ko(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ho,ut(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ho:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wo(e,!1,!1),n=Math.log2(e)-go;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ao()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ko()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Eo(),this._integrationMaterial=Do());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/yo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-bo)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(vo*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Oo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function wo(e,t,n){return new mo(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:I,depthBuffer:n})}function To(e,t,n){return new Gi({name:e,uniforms:t,vertexShader:ro.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Eo(){return To(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vo}u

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
	`)}function Do(){return To(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yo}},`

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
	`)}function Oo(){return To(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_o}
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
	`)}function ko(){return To(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ao(){return To(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new mo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Co(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Co(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Mo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&$e(`WebGLRenderer: `+e+` extension not supported.`),t}}}function No(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?rr:nr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Po(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Fo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Io(e,t,n){let r=new WeakMap,i=new Nt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new It(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new z(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Lo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ro={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function zo(e,t,n,r,i,a){let o=new Ft(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new gr;u.setAttribute(`position`,new ir([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ir([0,2,0,0,2,0],2));let d=new Ki({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oi(u,d),p=new Aa(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Ft(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Ft(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},St.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ro[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Bo=new Mt,Vo=new vi(1,1),Ho=new yi(1),Uo=new It,Wo=new Lt,Go=new gi,Ko=[],qo=[],Jo=new Float32Array(16),Yo=new Float32Array(9),Xo=new Float32Array(4);function Zo(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ko[i];if(a===void 0&&(a=new Float32Array(i),Ko[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Qo(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function $o(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function es(e,t){let n=qo[t];n===void 0&&(n=new Int32Array(t),qo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ts(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ns(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qo(n,t))return;e.uniform2fv(this.addr,t),$o(n,t)}}function rs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Qo(n,t))return;e.uniform3fv(this.addr,t),$o(n,t)}}function is(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qo(n,t))return;e.uniform4fv(this.addr,t),$o(n,t)}}function as(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Qo(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),$o(n,t)}else{if(Qo(n,r))return;Xo.set(r),e.uniformMatrix2fv(this.addr,!1,Xo),$o(n,r)}}function os(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Qo(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),$o(n,t)}else{if(Qo(n,r))return;Yo.set(r),e.uniformMatrix3fv(this.addr,!1,Yo),$o(n,r)}}function ss(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Qo(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),$o(n,t)}else{if(Qo(n,r))return;Jo.set(r),e.uniformMatrix4fv(this.addr,!1,Jo),$o(n,r)}}function cs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qo(n,t))return;e.uniform2iv(this.addr,t),$o(n,t)}}function us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qo(n,t))return;e.uniform3iv(this.addr,t),$o(n,t)}}function ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qo(n,t))return;e.uniform4iv(this.addr,t),$o(n,t)}}function fs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ps(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qo(n,t))return;e.uniform2uiv(this.addr,t),$o(n,t)}}function ms(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qo(n,t))return;e.uniform3uiv(this.addr,t),$o(n,t)}}function hs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qo(n,t))return;e.uniform4uiv(this.addr,t),$o(n,t)}}function gs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function _s(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?gs(Vo):Bo,n.setTexture2D(t||a,i)}function vs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Wo,i)}function ys(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?gs(Ho):Go,n.setTextureCube(t||a,i)}function bs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Uo,i)}function xs(e){switch(e){case 5126:return ts;case 35664:return ns;case 35665:return rs;case 35666:return is;case 35674:return as;case 35675:return os;case 35676:return ss;case 5124:case 35670:return cs;case 35667:case 35671:return ls;case 35668:case 35672:return us;case 35669:case 35673:return ds;case 5125:return fs;case 36294:return ps;case 36295:return ms;case 36296:return hs;case 35678:case 36198:case 36298:case 36306:case 35682:return _s;case 35679:case 36299:case 36307:return vs;case 35680:case 36300:case 36308:case 36293:return ys;case 36289:case 36303:case 36311:case 36292:return bs}}function Ss(e,t){e.uniform1fv(this.addr,t)}function Cs(e,t){let n=Zo(t,this.size,2);e.uniform2fv(this.addr,n)}function ws(e,t){let n=Zo(t,this.size,3);e.uniform3fv(this.addr,n)}function Ts(e,t){let n=Zo(t,this.size,4);e.uniform4fv(this.addr,n)}function Es(e,t){let n=Zo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ds(e,t){let n=Zo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Os(e,t){let n=Zo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ks(e,t){e.uniform1iv(this.addr,t)}function As(e,t){e.uniform2iv(this.addr,t)}function js(e,t){e.uniform3iv(this.addr,t)}function Ms(e,t){e.uniform4iv(this.addr,t)}function Ns(e,t){e.uniform1uiv(this.addr,t)}function Ps(e,t){e.uniform2uiv(this.addr,t)}function Fs(e,t){e.uniform3uiv(this.addr,t)}function Is(e,t){e.uniform4uiv(this.addr,t)}function Ls(e,t,n){let r=this.cache,i=t.length,a=es(n,i);Qo(r,a)||(e.uniform1iv(this.addr,a),$o(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?gs(Vo):Bo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Rs(e,t,n){let r=this.cache,i=t.length,a=es(n,i);Qo(r,a)||(e.uniform1iv(this.addr,a),$o(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Wo,a[e])}function zs(e,t,n){let r=this.cache,i=t.length,a=es(n,i);Qo(r,a)||(e.uniform1iv(this.addr,a),$o(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?gs(Ho):Go;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Bs(e,t,n){let r=this.cache,i=t.length,a=es(n,i);Qo(r,a)||(e.uniform1iv(this.addr,a),$o(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Uo,a[e])}function Vs(e){switch(e){case 5126:return Ss;case 35664:return Cs;case 35665:return ws;case 35666:return Ts;case 35674:return Es;case 35675:return Ds;case 35676:return Os;case 5124:case 35670:return ks;case 35667:case 35671:return As;case 35668:case 35672:return js;case 35669:case 35673:return Ms;case 5125:return Ns;case 36294:return Ps;case 36295:return Fs;case 36296:return Is;case 35678:case 36198:case 36298:case 36306:case 35682:return Ls;case 35679:case 36299:case 36307:return Rs;case 35680:case 36300:case 36308:case 36293:return zs;case 36289:case 36303:case 36311:case 36292:return Bs}}var Hs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xs(t.type)}},Us=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vs(t.type)}},Ws=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Gs=/(\w+)(\])?(\[|\.)?/g;function Ks(e,t){e.seq.push(t),e.map[t.id]=t}function qs(e,t,n){let r=e.name,i=r.length;for(Gs.lastIndex=0;;){let a=Gs.exec(r),o=Gs.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ks(n,l===void 0?new Hs(s,e,t):new Us(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ws(s),Ks(n,e)),n=e}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);qs(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ys(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Xs=37297,Zs=0;function Qs(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var $s=new _t;function ec(e){St._getMatrix($s,St.workingColorSpace,e);let t=`mat3( ${$s.elements.map(e=>e.toFixed(4))} )`;switch(St.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function tc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Qs(e.getShaderSource(t),r)}return i}function nc(e,t){let n=ec(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var rc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ic(e,t){let n=rc[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var ac=new B;function oc(){return St.getLuminanceCoefficients(ac),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ac.x.toFixed(4)}, ${ac.y.toFixed(4)}, ${ac.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function sc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(uc).join(`
`)}function cc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function lc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function uc(e){return e!==``}function dc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pc=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(e){return e.replace(pc,hc)}function hc(e,t){let n=ro[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return mc(n)}var gc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _c(e){return e.replace(gc,vc)}function vc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function yc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var bc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function xc(e){return bc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Sc={302:`ENVMAP_MODE_REFRACTION`};function Cc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Sc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var wc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Tc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:wc[e.combine]||`ENVMAP_BLENDING_NONE`}function Ec(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=xc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Cc(n),d=Tc(n),f=sc(n),p=cc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(uc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(uc).join(`
`),g.length>0&&(g+=`
`)):(h=[yc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(uc).join(`
`),g=[yc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ro.tonemapping_pars_fragment,n.toneMapping===0?``:ic(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ro.colorspace_pars_fragment,nc(`linearToOutputTexel`,n.outputColorSpace),oc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(uc).join(`
`)),o=mc(o),o=dc(o,n),o=fc(o,n),s=mc(s),s=dc(s,n),s=fc(s,n),o=_c(o),s=_c(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Ys(i,i.VERTEX_SHADER,v),x=Ys(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=tc(i,b,`vertex`),n=tc(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Js(i,m),w=lc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Xs)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Zs++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Dc=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kc(e),t.set(e,n)),n}},kc=class{constructor(e){this.id=Dc++,this.code=e,this.usedTimes=0}};function Ac(e){return e===1030||e===37490||e===36285}function jc(e,t,n,r,i,a){let o=new Yt,s=new Oc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,ee,O;if(x){let e=io[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,O=t.id}let k=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,ne=m.isBatchedMesh===!0,j=!!i.map,re=!!i.matcap,M=!!b,ie=M&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,N=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,Oe=ve&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=ye&&!!i.transmissionMap,Ne=ye&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,P=i.alphaTest>0,Ie=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Re=e.toneMapping);let F=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ne,batchingColor:ne&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:j,matcap:re,envMap:M,envMapMode:M&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?F.length-1:null,envMapSize:ie?F[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&Ac(i.normalMap.format),metalnessMap:N,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:P,alphaHash:Ie,combine:i.combine,mapUv:j&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:N&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:ke&&p(i.specularMap.channel),specularColorMapUv:Ae&&p(i.specularColorMap.channel),specularIntensityMapUv:je&&p(i.specularIntensityMap.channel),transmissionMapUv:Me&&p(i.transmissionMap.channel),thicknessMapUv:Ne&&p(i.thicknessMap.channel),alphaMapUv:Fe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(j||Fe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:j&&i.map.isVideoTexture===!0&&St.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&St.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=io[t];n=Hi.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Ec(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Mc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Nc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Pc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Fc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Nc),r.length>1&&r.sort(t||Pc),i.length>1&&i.sort(t||Pc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ic(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Fc,e.set(t,[i])):n>=r.length?(i=new Fc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Lc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new bn};break;case`SpotLight`:n={position:new B,direction:new B,color:new bn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new bn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new bn,groundColor:new bn};break;case`RectAreaLight`:n={color:new bn,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function Rc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var zc=0;function Bc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Vc(e){let t=new Lc,n=Rc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new Rt,o=new Rt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Bc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=zc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Hc(e){let t=new Vc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Uc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Hc(e),t.set(n,[a])):r>=i.length?(a=new Hc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Wc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gc=`uniform sampler2D shadow_pass;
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
}`,Kc=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],qc=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Jc=new Rt,Yc=new B,Xc=new B;function Zc(e,t,n){let i=new pi,a=new z,s=new z,c=new Nt,l=new Ji,u=new Yi,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:Wc,fragmentShader:Gc}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new gr;y.setAttribute(`position`,new tr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new oi(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Ft(a.x,a.y,{format:O,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new vi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new mo(a.x),p.map.depthTexture=new yi(a.x,m)):(p.map=new Ft(a.x,a.y),p.map.depthTexture=new vi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Yc.setFromMatrixPosition(d.matrixWorld),e.position.copy(Yc),Xc.copy(e.position),Xc.add(Kc[t]),e.up.copy(qc[t]),e.lookAt(Xc),e.updateMatrixWorld(),n.makeTranslation(-Yc.x,-Yc.y,-Yc.z),Jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Jc,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ft(a.x,a.y,{format:O,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Qc(e,t){function n(){let t=!1,n=new Nt,r=null,i=new Nt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new bn(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,te=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,j=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ne=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(re)[1]),ne=j>=1);let M=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new Nt().fromArray(ae),ce=new Nt().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),N(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),N(e.CULL_FACE),_e(0);function N(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(N(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):N(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(N(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function xe(t){t!==O&&(ne&&e.lineWidth(t),O=t)}function Se(t,n,r){t?(N(e.POLYGON_OFFSET_FILL),(k!==n||te!==r)&&(k=n,te=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?N(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+A-1),M!==t&&(e.activeTexture(t),M=t)}function Te(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+A-1:M);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function Ee(){let t=ie[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function P(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function F(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Be(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function I(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},M=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new bn(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,te=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:N,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:P,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:Be,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:F,reset:I}}function $c(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Je(`canvas`)}function ee(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(e){l.generateMipmap(e)}function te(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function A(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ve:St.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function ne(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function j(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function M(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),M(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),M(e),ue(e)}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ue(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&oe(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let N=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(e,t){let n=f.get(e);if(e.isVideoTexture&&Ae(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Se(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let me={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},he={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ge={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function _e(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,me[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,me[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,me[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,he[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,he[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ge[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ve(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ie),re(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=de(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&le(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function xe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ve(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=St.getPrimaries(St.workingColorSpace),n=t.colorSpace===``?null:St.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=ee(t.image,!1,p.maxTextureSize);e=je(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=A(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);_e(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=j(t,e);if(t.isDepthTexture)u=ne(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&be(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=$a(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=$a(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Me(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Me(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);O(t)&&t.mipmapsAutoUpdate===!0&&k(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n){if(t.image.length!==6)return;let r=ve(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=St.getPrimaries(St.workingColorSpace),o=t.colorSpace===``?null:St.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=ee(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=je(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=A(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=j(t,h);_e(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=ne(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Me(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}O(t)&&t.mipmapsAutoUpdate===!0&&k(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=A(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),ke(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Oe(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function we(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=ne(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;ke(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Oe(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Oe(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=A(i.internalFormat,a,o,i.normalized,i.colorSpace);ke(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Oe(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Oe(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Te(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?pe(t.depthTexture,0):fe(t.depthTexture,0);let o=i.__webglTexture,s=Oe(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)ke(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)ke(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Te(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Te(t.__webglFramebuffer[0],e,0):Te(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),we(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),we(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let De=[];function Oe(e){return Math.min(p.maxSamples,e.samples)}function ke(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ae(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(St.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=N;return e>=p.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=fe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=pe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Ce(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ee(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ae),re(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&ke(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=A(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Oe(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),we(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),_e(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ce(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);O(t)?k(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),_e(o,r),Ce(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),O(r)&&k(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),_e(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Ce(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);O(t)?k(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ee(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(O(r)&&r.mipmapsAutoUpdate===!0){let t=te(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(ke(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(De.length=0,De.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&De.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,De))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ke,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function el(e,t){function n(n,r=``){let i,a=St.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var tl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nl=`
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

}`,rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gi({vertexShader:tl,fragmentShader:nl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oi(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},il=class extends nt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new rl,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],ee=new z,O=null,k=null,te=new ka;te.viewport=new Nt;let A=new ka;A.viewport=new Nt;let ne=[te,A],j=new Ia,re=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hn,C[e]=t),t.getHandSpace()};function ie(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,M=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Ft(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new vi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ft(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=A.near=te.near=t,j.far=A.far=te.far=n,(re!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,M=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,A.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let le=null;function ue(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new ka,o.layers.enable(n),o.viewport=new Nt,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new bi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let N=new to;N.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},al=new Rt,ol=new _t;ol.set(-1,0,0,0,1,0,0,0,1);function sl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Vi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(al.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ol),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function cl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var ll=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ul=null;function dl(){return ul===null&&(ul=new li(ll,16,16,O,g),ul.name=`DFG_LUT`,ul.minFilter=o,ul.magFilter=o,ul.wrapS=t,ul.wrapT=t,ul.generateMipmaps=!1,ul.needsUpdate=!0),ul}var fl=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([te,k,ee]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,A=null,ne=[],j=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=Be;let le=0,ue=0,N=null,de=-1,fe=null,pe=new Nt,me=new Nt,he=null,ge=new bn(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new Nt(0,0,ve,ye),we=new Nt(0,0,ve,ye),Te=!1,Ee=new pi,De=new hi,Oe=!1,ke=!1,Ae=new Rt,je=new B,Me=new Nt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return N===null?be:1}let P=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,F,ze,I,Ve,He,Ue,We,Ke,qe,Je,Xe,Qe,$e,tt,nt,rt,it,at,ot,st,ct;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,dt,!1),t.addEventListener(`webglcontextrestored`,ft,!1),t.addEventListener(`webglcontextcreationerror`,pt,!1),P===null){let t=`webgl2`;if(P=Ie(t,e),P===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}lt()}catch(e){throw t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),R(`WebGLRenderer: `+e.message),e}function lt(){Le=new Mo(P),Le.init(),ot=new el(P,Le),Re=new fo(P,Le,e,ot),F=new Qc(P,Le),Re.reversedDepthBuffer&&h&&F.buffers.depth.setReversed(!0),oe=P.createFramebuffer(),se=P.createFramebuffer(),ce=P.createFramebuffer(),ze=new Fo(P),I=new Mc,Ve=new $c(P,Le,F,I,Re,ot,ze),He=new jo(M),Ue=new no(P),st=new lo(P,Ue),We=new No(P,Ue,ze,st),Ke=new Lo(P,We,Ue,st,ze),rt=new Io(P,Re,Ve),$e=new po(I),qe=new jc(M,He,Le,Re,st,$e),Je=new sl(M,I),Xe=new Ic,Qe=new Uc(Le),nt=new co(M,He,F,Ke,x,s),tt=new Zc(M,Ke,Re),ct=new cl(P,ze,Re,F),it=new uo(P,Le,ze),at=new Po(P,Le,ze),ze.programs=qe.programs,M.capabilities=Re,M.extensions=Le,M.properties=I,M.renderLists=Xe,M.shadowMap=tt,M.state=F,M.info=ze}S!==1009&&(re=new zo(S,t.width,t.height,o,r,i));let ut=new il(M,P);this.xr=ut,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){ut.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(Fe()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=C.has(t)}if(e){let e=N.texture.type,t=w.has(e),n=nt.getClearColor(),r=nt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),nt.dispose(),Xe.dispose(),Qe.dispose(),Ve.dispose(),I.dispose(),He.dispose(),Ke.dispose(),We.dispose(),st.dispose(),ct.dispose(),qe.dispose(),ut.dispose(),ut.removeEventListener(`sessionstart`,yt),ut.removeEventListener(`sessionend`,bt),xt.stop()};function dt(e){e.preventDefault(),Ze(`WebGLRenderer: Context Lost.`),ie=!0}function ft(){Ze(`WebGLRenderer: Context Restored.`),ie=!1;let e=ze.autoReset,t=tt.enabled,n=tt.autoUpdate,r=tt.needsUpdate,i=tt.type;lt(),ze.autoReset=e,tt.enabled=t,tt.autoUpdate=n,tt.needsUpdate=r,tt.type=i}function pt(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function z(e){let t=e.target;t.removeEventListener(`dispose`,z),mt(t)}function mt(e){ht(e),I.remove(e)}function ht(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Pt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;st.setup(i,r,s,n,c);let h,g=it;if(c!==null&&(h=Ue.get(c),g=at,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),Oe===!0&&$e.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,kt(e,t,r),e.side=0,e.needsUpdate=!0,kt(e,t,r),e.side=2):kt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),A=Qe.get(n),A.init(t),j.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ae!==null&&ae.updateLights(A.state.lightsArray),ke=this.localClippingEnabled,Oe=$e.init(this.clippingPlanes,ke),Oe===!0&&$e.setGlobalState(this.clippingPlanes,t),ae!==null&&tt.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),A=j.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new to;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,ut.setAnimationLoop(e),e===null?xt.stop():xt.start()},ut.addEventListener(`sessionstart`,yt),ut.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=ut.enabled===!0&&ut.isPresenting===!0,r=re!==null&&(N===null||n)&&re.begin(M,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(t),t=ut.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,N),A=Qe.get(e,j.length),A.init(t),A.state.textureUnits=Ve.getTextureUnits(),j.push(A),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Ee.setFromProjectionMatrix(Ae,Ge,t.reversedDepth),ke=this.localClippingEnabled,Oe=$e.init(this.clippingPlanes,ke),O=Xe.get(e,ne.length),O.init(),ne.push(O),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&Ct(e,t,-1/0,M.sortObjects)}Ct(e,t,0,M.sortObjects),O.finish(),ae!==null&&ae.updateLights(A.state.lightsArray),M.sortObjects===!0&&O.sort(xe,Se),Pe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Pe&&nt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&$e.beginShadows();let i=A.state.shadowsArray;if(tt.render(i,e,t),Oe===!0&&$e.endShadows(),(r&&re.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tt(n,r,e,i[t]);Pe&&nt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wt(O,e,n,n.viewport)}}else r.length>0&&Tt(n,r,e,t),Pe&&nt.render(e),wt(O,e,t)}N!==null&&ue===0&&(Ve.updateMultisampleRenderTarget(N),Ve.updateRenderTargetMipmap(N)),r&&re.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),st.resetDefaultState(),de=-1,fe=null,j.pop(),j.length>0?(A=j[j.length-1],Ve.setTextureUnits(A.state.textureUnits),Oe===!0&&$e.setGlobalState(M.clippingPlanes,A.state.camera)):A=null,ne.pop(),O=ne.length>0?ne[ne.length-1]:null,ae!==null&&ae.renderEnd()};function Ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=Ke.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Me.z,s,t)}}else a.visible&&O.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ct(i[e],t,n,r)}function wt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Oe===!0&&$e.setGlobalState(M.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new Ft(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),u=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ge),_e=M.getClearAlpha(),_e<1&&M.setClearColor(0xffffff,.5),M.clear(),Pe&&nt.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Oe===!0&&$e.setGlobalState(M.clippingPlanes,r),Et(e,n,r),Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Dt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a))}M.setRenderTarget(s,u,d),M.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),M.toneMapping=f}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Dt(o,t,n,s,l,c)}}function Dt(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Ot(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function kt(e,t,n){t.isScene!==!0&&(t=Ne);let r=I.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,z),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Mt(e,s),d}else s.uniforms=qe.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,M),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=$e.uniform),Mt(e,s),r.needsLights=Lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ot(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function At(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=kt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function jt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Js.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Mt(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t,n,r,i){t.isScene!==!0&&(t=Ne),Ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:St.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=A.state.lights;if(Oe===!0&&(ke===!0||e!==fe)){let t=e===fe&&r.id===de;$e.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==$e.numPlanes||v.numIntersection!==$e.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ot(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?At(r,t,i,s,h):kt(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),ee=v.uniforms;if(F.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,Ve),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,Ve),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,Ve),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,Ve)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,Ve))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,Ve),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,Ve),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,Ve));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&rt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=dl()),w){if(E.setValue(P,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&It(ee,T),a&&r.fog===!0&&Je.refreshFogUniforms(ee,a),Je.refreshMaterialUniforms(ee,r,be,ye,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution}Js.upload(P,jt(v),ee,Ve)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Js.upload(P,jt(v),ee,Ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ct.update(n,S),ct.bind(n,S)}}return S}function It(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)Ve.setupRenderTarget(e);else if(o.__hasExternalTextures)Ve.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ve.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ve.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=oe),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function zt(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=zt(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,ot.convert(c),ot.convert(l),a)}finally{let e=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=zt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,ot.convert(l),ot.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await et(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ve.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ot.convert(t.format),_=ot.convert(t.type),v;t.isData3DTexture?(Ve.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ve.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(Ve.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,se),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&Ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ve.setTextureCube(e,0):e.isData3DTexture?Ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ve.setTexture2DArray(e,0):Ve.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){le=0,ue=0,N=null,F.reset(),st.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}},pl=new Sn,ml=Math.PI,hl=2*ml,gl=Math.sin,_l=Math.cos;function vl(e){return(t=0,n=1)=>t+(n-t)*((e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296)}var yl=vl(618),bl=e=>e[Math.floor(yl(0,e.length))],xl=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),H=(e,t=0,n=0,r=0,i=0)=>{let a=new pn;return e.add(a),a.position.set(t,n,r),a.rotation.y=i,a},U=H(pl),Sl=H(pl),Cl=new xi,wl=new Ti(1),Tl=new Pi(1),El=new Map,Dl=new qi({vertexColors:!0,flatShading:!0,roughness:1,side:2}),Ol=new Jr;function kl(e,t,n,r,i,a,o=1,s=1,c=1,l=0){let u=new oi(t,Ol);return u.userData.c=n,u.scale.set(o,s,c),u.position.set(r,i,a),u.rotation.y=l,e.add(u),u}var W=(e,t,n,r,i,a,o,s,c=0)=>kl(e,Cl,t,n,r,i,a,o,s,c),G=(e,t,n,r,i,a,o=a,s=a,c=0,l=!1)=>kl(e,l?Tl:wl,t,n,r,i,a,o,s,c);function K(e,t,n,r,i,a,o,s,c=9){let l=[a,o,c].join();return El.has(l)||El.set(l,new Ci(a,o,1,c)),kl(e,El.get(l),t,n,r,i,1,s,1)}function q(e,t,n,r,i,a=i,o=7){let s=new B(...n),c=new B(...r),l=s.clone().lerp(c,.5),u=K(e,t,l.x,l.y,l.z,a,i,s.distanceTo(c),o);return u.quaternion.setFromUnitVectors(new B(0,1,0),c.sub(s).normalize()),u}function Al(e,t,n){let r=new gr;return r.setAttribute(`position`,new ir(n.flat(),3)),kl(e,r,t,0,0,0)}function jl(e,t=Dl,n=!0){e.updateWorldMatrix(!0,!0);let r=e.matrixWorld.clone().invert(),i=[],a=[],o=new B,s=new bn;e.traverse(e=>{if(!(e instanceof oi))return;let t=r.clone().multiply(e.matrixWorld),n=e.geometry.attributes.position,c=e.geometry.index;s.set(e.userData.c);for(let e=0;e<(c?.count??n.count);e++)o.fromBufferAttribute(n,c?c.getX(e):e).applyMatrix4(t),i.push(o.x,o.y,o.z),a.push(s.r,s.g,s.b)}),e.clear();let c=new gr;c.setAttribute(`position`,new ir(i,3)),c.setAttribute(`color`,new ir(a,3));let l=new oi(c,t);return l.castShadow=n,l.receiveShadow=!0,e.add(l),l}var Ml=document.createElement(`canvas`);Ml.width=Ml.height=64;var Nl=Ml.getContext(`2d`),Pl=Nl.createRadialGradient(32,32,0,32,32,32);Pl.addColorStop(0,`#fff`),Pl.addColorStop(.48,`#ffffff90`),Pl.addColorStop(1,`#ffffff00`),Nl.fillStyle=Pl,Nl.fillRect(0,0,64,64);var Fl=new _i(Ml),Il=new Ii(2,2),Ll=new Map;function Rl(e,t,n,r,i=r,a=.36){Ll.has(a)||Ll.set(a,new Jr({color:4924727,map:Fl,transparent:!0,depthWrite:!1,opacity:a}));let o=new oi(Il,Ll.get(a));return o.position.set(e,t+.022,n),o.rotation.x=-ml/2,o.scale.set(r,i,1),pl.add(o),o}var zl={a:{base:`#8a6430`,straw:[`#e8c36a`,`#f0cf7d`,`#dbb455`,`#f4d98e`,`#e2b95c`,`#d2a24a`],edge:[`#b88a38`,`#a57a30`],ridge:`#c9a24a`,wood:`#7a4a26`,spars:0},b:{base:`#5d4a30`,straw:[`#a58d62`,`#8f7a55`,`#b09a6e`,`#7c6a4a`,`#9a8a62`,`#8a8a55`],edge:[`#6b5a3d`,`#5a4a32`],ridge:`#6b5a3d`,wood:`#5a3a20`,spars:0},c:{base:`#7a5a34`,straw:[`#d8b878`,`#c9a566`,`#e3c78a`,`#bf9a5e`,`#d3ad6c`,`#e8cf94`],edge:[`#8a6a3c`,`#7a5a34`],ridge:`#8d6a3a`,wood:`#6a3b1f`,spars:4}};function Bl(e,t,n){let r=vl(480+(n>0?1:2)+t.charCodeAt(0)),i=zl[t],a=e=>e[Math.floor(r(0,e.length))];if(W(e,i.base,0,.02,1.78*n,7.5,.34,3.6),t===`c`)return Hl(e,n,r,i);for(let t=0;t<12;t++){let o=.15+t*.28;for(let s=0;s<31;s++){let c=-3.55+s*.24+r(-.04,.04),l=.2+t*.006+r(0,.05);q(e,a(i.straw),[c,l+.07,o*n],[c+r(-.05,.05),l-.03,(o+.5)*n],.12,.1,5)}W(e,a(i.edge),0,.12,(o+.36)*n,7.3,.03,.04)}for(let t=0;t<24;t++){let o=-3.5+t*.3+r(-.05,.05),s=r(.25,.65);q(e,a(i.straw),[o,.2,3.35*n],[o+r(-.05,.05),.2-s,(3.62+r(0,.18))*n],.19,.12,5)}for(let t of[-1,1])for(let r=0;r<7;r++)q(e,a(i.straw),[t*3.62,.14,(.15+r*.5)*n],[t*3.7,.05,(.6+r*.5)*n],.14,.1,5)}function Vl(e,t){let n=zl[t],r=vl(77+t.charCodeAt(0));if(t===`c`){q(e,n.straw[3],[-3.8,4.55,0],[3.8,4.55,0],.34,.34,8);for(let t=0;t<6;t++)W(e,n.wood,-3.2+t*1.28,4.55,0,.12,.74,.78);return}q(e,n.ridge,[-3.8,4.45,0],[3.8,4.45,0],.2,.2,6);for(let t=0;t<40;t++){let i=-3.7+t*.185+r(-.04,.04),a=r(-.12,.12);q(e,n.straw[t%n.straw.length],[i,4.4,r(-.15,.15)],[i+r(-.1,.1),4.72+r(0,.14),a],.09,.05,5)}let i=n.spars;for(let t=0;t<i;t++){let r=-3+t*6/(i-1);for(let t of[-1,1])q(e,n.wood,[r-t*.4,4,-.55],[r+t*.15,5,.2*t],.05,.05,5)}}function Hl(e,t,n,r){for(let i=0;i<21;i++){let a=-3.5+i*.35,o=r.straw[i%r.straw.length];for(let s=0;s<4;s++){let c=a+(s-1.5)*.085+n(-.012,.012),l=3.3+n(-.12,.2);q(e,s%2?o:r.straw[(i+s)%r.straw.length],[c,.2+n(0,.03),.05*t],[c+n(-.02,.02),.17,l*t],.055,.05,4)}W(e,r.edge[0],a+.17,.17,1.7*t,.025,.03,3.3)}for(let n of[.45,1.25,2.05,2.85]){q(e,r.wood,[-3.7,.3,n*t],[3.7,.3,n*t],.075,.075,5);for(let r=0;r<21;r++)W(e,`#3b2a1a`,-3.5+r*.35,.31,n*t,.2,.09,.1)}}function Ul(e,t,n,r=Kl){Yl(e,t,.38),Rl(e,r,t,.98),q(U,`#653627`,[e,r,t],[e,r+n*.75,t],.15,.067);for(let i=0;i<5;i++){let a=n*(.134-.016*i);G(Sl,bl([`#394f24`,`#526a26`,`#476427`,`#627525`]),e+.04*gl(i*2),r+n*(.32+.134*i),t,a,n*.24,a,i)}}function Wl(e,t,n,r){let i=bl([`#d89629`,`#efbc42`,`#a7a332`,`#db9724`,`#d5bc43`,`#edc546`]);for(let a=0;a<4;a++){let o=yl(0,hl),s=_l(o)*r,c=gl(o)*r,l=e+s*.45,u=n+c*.45;Al(Sl,a%2?i:bl([`#ffde64`,`#f7cd48`,`#afad3b`]),[[l-c*.26,t,u+s*.26],[l+s*yl(.1,.77),t+r*yl(.6,1.76),u+c*.5],[l+c*.26,t,u-s*.26]])}}function Gl(e,t,n,r,i){let a=H(e,t,n,r,yl(-.5,.5));a.scale.setScalar(i),G(a,`#c35a2a`,0,.45,0,.4,.53,.4),K(a,`#d97939`,0,.87,0,.171,.24,.28),K(a,`#f49951`,0,1,0,.232,.21,.096),K(a,`#502622`,0,1.051,0,.17,.17,.01),K(a,`#7f3421`,0,.56,0,.4,.395,.077),K(a,`#ffd68d`,0,.61,0,.398,.4,.028);for(let e of[-1,1])q(a,`#af4520`,[e*.14,.9,0],[e*.413,.8,0],.055),q(a,`#af4520`,[e*.413,.8,0],[e*.35,.57,0],.055)}var Kl=2.55,ql=[`#ffe6bf`,`#ecc198`,`#f6d3af`,`#dfb38d`,`#f5d7ad`,`#ffe5bf`],Jl=[];function Yl(e,t,n){Jl.push([e,t,n])}var Xl=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Zl=[[9.97,-5.5],[6.42,-3.07],[8.6,-6.16],[10.93,-4.72]];function Ql(e){let t=H(pl),n=H(t),r=H(n,0,.92,.47),i=H(n,0,.64,-.46),a=H(n),o=H(r),s=[],c=[],l=`#fff0c6`,u=[`#ce7735`,`#543637`,`#af5c2a`,`#d59962`][e],d=[`#823f20`,`#322531`,`#54291f`,`#aa582c`][e];G(a,u,0,.61,-.02,.296,.336,.633),G(a,d,0,.735,-.143,.288,.234,.49),G(a,l,0,.586,.312,.268,.333,.29),q(a,l,[0,.59,.31],[0,.99,.46],.239,.216),G(o,u,0,.15,.049,.345,.335,.328),G(o,l,0,.175,.287,.093,.225,.12),G(o,l,0,.026,.323,.209,.139,.205),G(o,`#251c24`,0,.081,.496,.11,.068,.063),G(o,`#451d24`,0,-.051,.322,.159,.077,.168),G(o,`#f77e70`,0,-.119,.42,.068,.083,.053);for(let e of[-1,1]){G(o,`#201921`,e*.159,.181,.318,.039,.049,.036),G(o,`#fffddd`,e*.157,.198,.35,.013),G(o,l,e*.166,.264,.274,.074,.038,.028);let n=H(r,e*.279,.358,.055);G(n,d,e*.057,-.167,-.052,.113,.246,.144).rotation.z=e*.3,jl(n,void 0,!1),c.push(n);for(let n of[-1,1]){let r=H(t,e*.155,.6,n*.323);q(r,u,[0,0,0],[0,-.37,0],.11,.07),q(r,l,[0,-.34,0],[0,-.526,0],.071,.064),G(r,l,0,-.531,.046,.089,.082,.127),jl(r,void 0,!1),s.push(r)}}q(i,u,[0,0,0],[0,.103,-.316],.087,.07),q(i,u,[0,.103,-.316],[0,.348,-.46],.072,.06),q(i,l,[0,.348,-.46],[0,.532,-.452],.074,.029);for(let e of[i,o,a])jl(e,void 0,!1);let f=Rl(0,0,0,.54,.73,.51),p=t.position;t.scale.setScalar(.68+e*.035);let[m,h]=Zl[e];function g(){p.set(m,Kl,h)}g();function _(a,o,l,u,d,g,_={x:6,z:-6.35},v={x:3.86,z:-5.44}){let y=l===`welcome`,b=l===`visit`,x=-1.25+e*.76,S=m,C=h;u?(S=d.x+1.63*_l(x),C=d.z+1.58*gl(x)):y?(S=g.x+1.49*_l(e*1.5+.25),C=g.z+1.37*gl(e*1.5+.25)):b&&(S=_.x+e*1.14,C=_.z+e%2*.27);let w=Xl(p,{x:S,z:C}),T=Math.min(1,o*(u?7:4.85)/Math.max(w,.001)),E=w>.25?{x:S,z:C}:y?g:u?d:b?v:{x:5,z:-4};t.rotation.y=Math.atan2(E.x-p.x,E.z-p.z),p.x+=(S-p.x)*T,p.z+=(C-p.z)*T;let D=w>.05?gl(19*a+e):0;n.position.y=b?-.24:.095*Math.abs(D)+.014*gl(4*a+e),r.rotation.x=b?.53:u?-.18+.16*gl(11*a+e):.09*gl(2*a+e),r.rotation.z=y?.19*gl(6*a+e):0,i.rotation.y=gl(a*(y?19:4)+e)*(y?1.2:.29),i.rotation.x=b?-1:0,c.forEach(e=>e.rotation.x=D*.41),s.forEach((e,t)=>e.rotation.x=b?1:D*(t===0||t===3?.78:-.78)),f.position.copy(p),f.position.y+=.03}return{reset:g,update:_,parts:{root:t,trunk:n,head:r,tail:i,ears:c,legs:s,shadow:f}}}function $l(e){let t=e===`beggar`,n=e===`queen`||e===`nurse`||e===`maid`,r=n||e===`guest`||e===`weaver`||e===`son`||e===`hand`||e===`shepherd`,i=t||e===`shepherd`,a=H(pl),o=H(a),s=H(o),c=H(o,0,1.72,.12);a.name=e;let l=H(o,0,1.41,0),u=H(l,0,-1.41,0),d=[],f=[],p=`#db7d42`,m={king:`#932f40`,queen:`#97295e`,nurse:`#477d86`,maid:`#ba5727`,medon:`#35877b`,guest:`#97589c`,antinous:`#751630`,bard:`#4286ae`,weaver:`#1489a6`,baker:`#f5e4bd`,goatherd:`#824040`,trader:`#658446`,servant:`#702c52`,hand:`#ffc363`,beggar:`#544575`,farmer:`#de6321`,son:`#ffebba`,shepherd:`#4ba692`}[e],h=e===`son`?`#304079`:t?`#242056`:`#8f411e`,g=e===`nurse`?`#efe4cc`:e===`bard`?`#ddd1a4`:e===`trader`?`#81786e`:e===`farmer`?`#e4dbcb`:t?`#b5a89f`:e===`shepherd`?`#7d3a1f`:`#332438`,_=H(a);if(K(s,m,0,.975,0,.325,.463,.732,11),K(s,h,0,.634,0,.457,.475,.074,11),K(s,`#f9b456`,0,.685,0,.453,.457,.024,11),G(s,m,0,1.245,.006,.442,.31,.331),K(s,`#682f1e`,0,.974,0,.402,.422,.133,11),W(s,`#e5a144`,0,.994,.4,.21,.135,.057),G(s,`#995428`,-.361,.913,.241,.16,.21,.12),t)for(let e=0;e<10;e++){let t=(e,t)=>{let n=(e/10-.5)*3.76;return[gl(n)*(.47+t*.16),1.413-t*(1.02+.093*gl(e*4)),-_l(n)*(.352+t*.3)-t*.136]},n=t(e,0),r=t(e+1,0),i=t(e,1),a=t(e+1,1);if(Al(u,e%3==1?`#31275d`:`#3b3277`,[n,i,a,n,r,a]),q(u,`#c18943`,i,a,.013),e===5)for(let n=0;n<9;n++){let[r,i,a]=t(e,n/10);q(u,`#e89c55`,[r-.044,i-.02,a-.024],[r+.05,i+.02,a-.024],.01)}}t&&jl(u,void 0,!1);for(let t of[-1,1]){let n=H(a,t*.185,.74,0),s=H(o,t*.39,1.32,0);K(n,p,0,-.318,0,.134,.103,.553),K(n,`#713922`,0,-.534,0,.12,.104,.16),K(n,`#d89856`,0,-.48,0,.122,.117,.039),G(n,`#522923`,0,-.651,.045,.143,.102,.21),G(n,p,0,-.625,.115,.129,.069,.145),W(n,`#8d4728`,0,-.57,.085,.244,.062,.076),jl(n,void 0,!1),d.push(n);let c=t===1&&i?.475:.197;if(q(s,p,[0,0,0],[t*.114,-.334,.076],.119,.108),q(s,p,[t*.114,-.334,.076],[t*.137,-.43,c],.113,.081),G(s,p,t*.137,-.43,c,.122,.126,.12),q(s,m,[0,.02,0],[t*.07,-.211,.047],.175,.15),e===`farmer`&&t===-1){let e=H(s,-.15,-.85,.23);K(e,`#9c542f`,0,0,0,.24,.192,.36),K(e,`#653219`,0,.182,0,.196,.19,.012);for(let t of[-1,1])K(e,`#402e2b`,0,.11*t,0,.23+.017*t,.228+.017*t,.046),q(e,`#593522`,[.216*t,.147,0],[0,.42,0],.026)}jl(s,void 0,!1),t===1&&i&&(s.add(_),q(_,`#783c21`,[.145,-1.303,.56],[.145,.176,.44],.043,.051),q(_,`#874b26`,[.145,.14,.44],[.187,.31,.482],.057,.062),q(_,`#efac53`,[.145,.018,.45],[.145,.102,.444],.057),r&&(q(_,`#874b26`,[.187,.31,.482],[.28,.57,.48],.06),q(_,`#874b26`,[.28,.57,.48],[.5,.52,.48],.06),q(_,`#874b26`,[.5,.52,.48],[.53,.4,.48],.06)),jl(_,void 0,!1)),f.push(s)}G(s,{king:`#ba3644`,queen:`#ee4773`,nurse:`#89c9be`,maid:`#dd8b37`,medon:`#ffcc81`,guest:`#dab2dd`,antinous:`#cb2c33`,bard:`#ffe2aa`,weaver:`#57c9cd`,baker:`#ce6334`,goatherd:`#b72431`,trader:`#efa43d`,servant:`#a53b51`,hand:`#bc4433`,beggar:`#574b9d`,farmer:`#ffae30`,shepherd:`#f1c47c`,son:`#405193`}[e],0,1.432,.014,.524,.197,.464),G(s,`#f9c154`,-.285,1.456,.368,.093),G(c,g,0,.03,-.053,.446,.472,.427),G(c,p,0,-.015,.093,.381,.403,.358),r||G(c,g,0,-.242,.215,.379,.337,.302);for(let t of[-1,1])if(G(c,p,t*.372,-.006,.09,.086,.124,.079),G(c,`#211828`,t*.157,.034,.41,.037,.065,.033),G(c,`#fff3c5`,t*.16,.06,.436,.011),G(c,e===`farmer`?`#817060`:g,t*.161,.127,.399,.122,.044,.039).rotation.z=.16*t,!r){G(c,e===`king`?`#271c29`:`#ffedcb`,t*.088,-.154,.497,.143,.063,.066).rotation.z=-.27*t;for(let e=0;e<4;e++)G(c,g,t*(.31-e*.077),-.22-e*.041,.322+e*.037,.096,.16,.083)}G(c,p,0,-.059,.476,.087,.111,.103);for(let e=0;e<11;e++)G(c,g,.341*gl(e*2),.24+.04*gl(e*4),.32*_l(e*2)+.026,.131,.159,.127);if(t){G(c,`#433581`,0,.09,-.126,.521,.538,.501),G(c,`#564794`,0,.327,.04,.473,.236,.442);for(let e of[-1,1])G(c,`#4f408e`,e*.403,.026,.112,.109,.367,.197).rotation.z=e*.25;for(let e=0;e<10;e++)q(c,`#e5a04f`,[-.03,.084+.531*gl(e*.213),-.122-.503*_l(e*.213)],[.048,.101+.531*gl(e*.213),-.118-.503*_l(e*.213)],.012)}else{r&&G(c,`#933f2f`,0,-.149,.423,.064,.015,.036);let t=e===`queen`?`#561149`:e===`nurse`?`#234658`:e===`maid`?`#862426`:e===`antinous`?`#7d1230`:e===`guest`?`#794080`:e===`medon`?`#086655`:e===`bard`?`#006386`:e===`weaver`?`#047e9a`:e===`goatherd`?`#611b39`:e===`son`?`#3d4781`:e===`shepherd`?`#348777`:e===`king`?`#a41235`:`#b64621`;if(K(c,e===`king`?`#f4ac37`:t,0,.225,0,.455,.461,.076,14),n){let n=e===`queen`,r=e===`nurse`,i=n?`#ffcb53`:`#fff0c7`;K(s,m,0,.59,0,.365,.55,1.03,14),K(s,i,0,.17,0,.543,.56,.062,14),G(c,g,0,.26,-.402,.347,.32,.34);for(let e of[-1,1])if(G(c,i,e*.413,-.1,.124,.061,.088,.062),n)for(let t=0;t<3;t++)G(c,g,e*.389,-t*.142,.016,.105,.132,.119);if(K(c,i,0,.298,0,.454,.481,.105,16),n){G(c,`#1ad3c2`,0,.3,.478,.088,.122,.05);for(let e=-3;e<=3;e++)G(c,i,.409*gl(e*.41),.39,.415*_l(e*.41),.047,.092,.059);G(s,t,0,1.24,-.291,.53,1.04,.257)}else r&&G(c,`#fbefca`,0,.36,-.075,.472,.214,.461)}if(e===`weaver`){K(s,m,0,.68,0,.38,.51,.91,11),G(c,g,0,.22,-.46,.28),G(c,`#0995a2`,0,.33,-.054,.481,.227,.446);for(let e of[-1,1])G(c,`#ffca4c`,e*.385,-.11,.136,.052)}if(e===`baker`&&G(c,`#ffefd0`,0,.32,-.06,.49,.25,.49),e===`antinous`||e===`guest`){K(c,`#ffbd3e`,0,.27,0,.478,.483,.072,15);for(let e=-3;e<=3;e++)G(c,`#ffd969`,.44*gl(e*.38),.34,.44*_l(e*.38),.07,.133,.04).rotation.z=-.68}if(e===`goatherd`||e===`antinous`)for(let e of[-1,1])G(c,`#1d1321`,e*.147,.116,.429,.142,.04,.03).rotation.z=e*.34;e===`hand`||e===`trader`?(K(c,`#cc802d`,0,.305,0,.62,.64,.057,14),K(c,`#eab054`,0,.422,0,.24,.44,.24,12),K(c,`#9b3e23`,0,.375,0,.385,.43,.072,12)):e!==`farmer`&&(G(s,t,0,.95,-.334,.47,.73,.205),q(s,t,[.33,1.43,.18],[-.28,1.05,.28],.118),G(s,`#ffcc5f`,.25,1.41,.391,.09)),r&&a.scale.setScalar(e===`queen`?1.04:e===`son`?.94:.88)}let v=H(a,.78,.079,0);t&&(q(v,`#773c21`,[0,0,-.8],[0,0,.8],.05),q(v,`#efac53`,[0,0,.48],[0,0,.59],.058)),t&&jl(v,void 0,!1),jl(s,void 0,!1),jl(c,void 0,!1);let y=Rl(0,0,0,.68,.51,.55),b=0,x=0,S=0;function C(e,n,r,s=!1,u=!1,p=!1,m=!1){let h=1-Math.exp(-r*14);b+=n*3.44,x+=(Number(n>0)-x)*h,S+=(Number(s)-S)*h;let g=gl(b),C=_l(b);o.position.y=.018*gl(2.61*e)+.061*Math.abs(C)*x,o.rotation.x=t?.084+.062*x:.007,o.rotation.y=.07*g*x,o.rotation.z=.027*g*x,c.rotation.y=.124*gl(e*1.52)*(1-S),c.rotation.x=.042*_l(e*2.38)+S*.105*gl(e*7)-x*.074,l.rotation.x=.067+.21*x+.053*gl(e*3)+.053*C*x,l.rotation.z=.047*gl(3*e)+.088*g*x;for(let t=0;t<2;t++){let n=t?1:-1;d[t].rotation.x=n*g*.59*x,d[t].position.y=.74+.097*Math.max(0,-C*n)*x-.083*g*g*x;let r=i?t===0:t===1,a=r?S*(.8+.33*gl(4*e)):0;f[t].rotation.x=-n*g*(r?.43:.154)*x-a,f[t].rotation.z=n*a*.32}if(u){let t=.5+.5*gl(e*2);f[1].rotation.z+=t*(2.25+.24*gl(e*10))}if(y.visible=a.visible,v.visible=p,_.visible=!p,p){o.position.y-=.44,o.rotation.x=.32;for(let e of d)e.position.y-=.44,e.rotation.x=-1.21}m&&(f[0].rotation.x=f[1].rotation.x=-1.02,f[0].rotation.z=-.42,f[1].rotation.z=.42,c.rotation.y=.65,o.rotation.x=-.06),y.position.copy(a.position),y.position.y+=.025}return{root:a,pose:C,head:c,arm:f[0],right:f[1]}}function eu(){return[[10.5,-7.7],[12,-9.22],[13.41,-7.86]].map(([e,t],n)=>{let r=H(pl),i=H(r),a=H(r,0,.49,.51),o=n==0?`#ffb680`:`#fc8a72`;G(i,o,0,.494,0,.384,.379,.62);for(let e of[-1,1]){for(let t of[-1,1])K(i,o,e*.186,.17,t*.31,.103,.078,.31);G(a,`#30202b`,.137*e,.044,.245,.034),G(a,`#d5534c`,.049*e,-.058,.36,.022,.041,.02),K(a,`#df6057`,e*.208,.227,0,.012,.119,.234,4).rotation.z=-.42*e}if(G(a,o,0,0,0,.312,.29,.283),G(a,`#ffac94`,0,-.059,.301,.153,.106,.075),!n)for(let e of[-1,1])G(i,`#814938`,.243*e,.67,.16*e,.142,.169,.163);jl(i,void 0,!1),jl(a,void 0,!1);let s=Rl(e,Kl+.05,t,.615,.634);return i=>{let o=i*.56+n*2;r.position.set(e+.39*gl(o),Kl+.05,t+.34*_l(o)),r.rotation.y=o+ml/2,a.rotation.x=.24+.37*gl(o*4),s.position.x=r.position.x,s.position.z=r.position.z}})}var tu=class e{constructor(){if(this._components=[],this._componentsString=null,this._isRelative=!1,typeof arguments[0]==`string`){let e=arguments[0];this.componentsString=e}else if(arguments[0]instanceof e.Component&&arguments[1]instanceof e){let e=arguments[0],t=arguments[1];this._components.push(e),this._components=this._components.concat(t._components)}else if(arguments[0]instanceof Array){let e=arguments[0],t=!!arguments[1];this._components=this._components.concat(e),this._isRelative=t}}get isRelative(){return this._isRelative}get componentCount(){return this._components.length}get head(){return this._components.length>0?this._components[0]:null}get tail(){if(this._components.length>=2){let t=this._components.slice(1,this._components.length);return new e(t)}return e.self}get length(){return this._components.length}get lastComponent(){let e=this._components.length-1;return e>=0?this._components[e]:null}get containsNamedComponent(){for(let e=0,t=this._components.length;e<t;e++)if(!this._components[e].isIndex)return!0;return!1}static get self(){let t=new e;return t._isRelative=!0,t}GetComponent(e){return this._components[e]}PathByAppendingPath(t){let n=new e,r=0;for(let e=0;e<t._components.length&&t._components[e].isParent;++e)r++;for(let e=0;e<this._components.length-r;++e)n._components.push(this._components[e]);for(let e=r;e<t._components.length;++e)n._components.push(t._components[e]);return n}get componentsString(){return this._componentsString??(this._componentsString=this._components.join(`.`),this.isRelative&&(this._componentsString=`.`+this._componentsString)),this._componentsString}set componentsString(t){if(this._components.length=0,this._componentsString=t,this._componentsString==null||this._componentsString==``)return;this._componentsString[0]==`.`&&(this._isRelative=!0,this._componentsString=this._componentsString.substring(1));let n=this._componentsString.split(`.`);for(let t of n)/^(\-|\+)?([0-9]+|Infinity)$/.test(t)?this._components.push(new e.Component(parseInt(t))):this._components.push(new e.Component(t))}toString(){return this.componentsString}Equals(e){if(e==null||e._components.length!=this._components.length||e.isRelative!=this.isRelative)return!1;for(let t=0,n=e._components.length;t<n;t++)if(!e._components[t].Equals(this._components[t]))return!1;return!0}PathByAppendingComponent(t){let n=new e;return n._components.push(...this._components),n._components.push(t),n}},nu,J,ru,iu;function Y(e,t){return e instanceof t?lu(e):null}function au(e,t){if(e instanceof t)return lu(e);throw Error(`${e} is not of type ${t}`)}function ou(e){return e.hasValidName&&e.name?e:null}function su(e){return e===void 0?null:e}function cu(e){return typeof e==`object`&&typeof e.Equals==`function`}function lu(e,t){return e}tu.parentId=`^`,function(e){class t{constructor(e){this.index=-1,this.name=null,typeof e==`string`?this.name=e:this.index=e}get isIndex(){return this.index>=0}get isParent(){return this.name==e.parentId}static ToParent(){return new t(e.parentId)}toString(){return this.isIndex?this.index.toString():this.name}Equals(e){return e!=null&&e.isIndex==this.isIndex&&(this.isIndex?this.index==e.index:this.name==e.name)}}e.Component=t}(tu||={}),function(e){function t(e,t){if(!e)throw t!==void 0&&console.warn(t),console.trace&&console.trace(),Error(``)}e.AssertType=function(e,n,r){t(e instanceof n,r)},e.Assert=t}(nu||={});var uu=class extends Error{};function X(e){throw new uu(`${e} is null or undefined`)}var du=class{constructor(){this.parent=null,this._debugMetadata=null,this._path=null}get debugMetadata(){return this._debugMetadata===null&&this.parent?this.parent.debugMetadata:this._debugMetadata}set debugMetadata(e){this._debugMetadata=e}get ownDebugMetadata(){return this._debugMetadata}DebugLineNumberOfPath(e){if(e===null)return null;let t=this.rootContentContainer;if(t){let n=t.ContentAtPath(e).obj;if(n){let e=n.debugMetadata;if(e!==null)return e.startLineNumber}}return null}get path(){if(this._path==null){if(this.parent==null)this._path=new tu;else{let e=[],t=this,n=Y(t.parent,Du);for(;n!==null;){let r=ou(t);if(r!=null&&r.hasValidName){if(r.name===null)return X(`namedChild.name`);e.unshift(new tu.Component(r.name))}else e.unshift(new tu.Component(n.content.indexOf(t)));t=n,n=Y(n.parent,Du)}this._path=new tu(e)}}return this._path}ResolvePath(e){if(e===null)return X(`path`);if(e.isRelative){let t=Y(this,Du);return t===null&&(nu.Assert(this.parent!==null,`Can't resolve relative path because we don't have a parent`),t=Y(this.parent,Du),nu.Assert(t!==null,`Expected parent to be a container`),nu.Assert(e.GetComponent(0).isParent),e=e.tail),t===null?X(`nearestContainer`):t.ContentAtPath(e)}{let t=this.rootContentContainer;return t===null?X(`contentContainer`):t.ContentAtPath(e)}}ConvertPathToRelative(e){let t=this.path,n=Math.min(e.length,t.length),r=-1;for(let i=0;i<n;++i){let n=t.GetComponent(i),a=e.GetComponent(i);if(!n.Equals(a))break;r=i}if(r==-1)return e;let i=t.componentCount-1-r,a=[];for(let e=0;e<i;++e)a.push(tu.Component.ToParent());for(let t=r+1;t<e.componentCount;++t)a.push(e.GetComponent(t));return new tu(a,!0)}CompactPathString(e){let t=null,n=null;return e.isRelative?(n=e.componentsString,t=this.path.PathByAppendingPath(e).componentsString):(n=this.ConvertPathToRelative(e).componentsString,t=e.componentsString),n.length<t.length?n:t}get rootContentContainer(){let e=this;for(;e.parent;)e=e.parent;return Y(e,Du)}Copy(){throw Error(`Not Implemented: Doesn't support copying`)}SetChild(e,t,n){e[t]&&(e[t]=null),e[t]=n,e[t]&&(e[t].parent=this)}Equals(e){return e===this}},fu=class{constructor(e){e=e===void 0?``:e.toString(),this.string=e}get Length(){return this.string.length}Append(e){e!==null&&(this.string+=e)}AppendLine(e){e!==void 0&&this.Append(e),this.string+=`
`}AppendFormat(e){var t=[...arguments].slice(1);this.string+=e.replace(/{(\d+)}/g,((e,n)=>t[n]===void 0?e:t[n]))}toString(){return this.string}Clear(){this.string=``}},pu=class e{constructor(){if(this.originName=null,this.itemName=null,arguments[1]!==void 0){let e=arguments[0],t=arguments[1];this.originName=e,this.itemName=t}else if(arguments[0]){let e=arguments[0].toString().split(`.`);this.originName=e[0],this.itemName=e[1]}}static get Null(){return new e(null,null)}get isNull(){return this.originName==null&&this.itemName==null}get fullName(){return(this.originName===null?`?`:this.originName)+`.`+this.itemName}toString(){return this.fullName}Equals(t){if(t instanceof e){let e=t;return e.itemName==this.itemName&&e.originName==this.originName}return!1}copy(){return new e(this.originName,this.itemName)}serialized(){return JSON.stringify({originName:this.originName,itemName:this.itemName})}static fromSerializedKey(t){let n=JSON.parse(t);if(!e.isLikeInkListItem(n))return e.Null;let r=n;return new e(r.originName,r.itemName)}static isLikeInkListItem(e){return typeof e==`object`&&!(!e.hasOwnProperty(`originName`)||!e.hasOwnProperty(`itemName`))&&(typeof e.originName==`string`||typeof e.originName===null)&&(typeof e.itemName==`string`||typeof e.itemName===null)}},mu=class e extends Map{constructor(){if(super(arguments[0]instanceof e?arguments[0]:[]),this.origins=null,this._originNames=[],arguments[0]instanceof e){let e=arguments[0],t=e.originNames;t!==null&&(this._originNames=t.slice()),e.origins!==null&&(this.origins=e.origins.slice())}else if(typeof arguments[0]==`string`){let e=arguments[0],t=arguments[1];if(this.SetInitialOriginName(e),t.listDefinitions===null)return X(`originStory.listDefinitions`);let n=t.listDefinitions.TryListGetDefinition(e,null);if(!n.exists)throw Error(`InkList origin could not be found in story when constructing new list: `+e);if(n.result===null)return X(`def.result`);this.origins=[n.result]}else if(typeof arguments[0]==`object`&&arguments[0].hasOwnProperty(`Key`)&&arguments[0].hasOwnProperty(`Value`)){let e=arguments[0];this.Add(e.Key,e.Value)}}static FromString(t,n){if(t==null||t==``)return new e;let r=n.listDefinitions?.FindSingleItemListWithName(t);if(r)return r.value===null?X(`listValue.value`):new e(r.value);throw Error(`Could not find the InkListItem from the string '`+t+`' to create an InkList because it doesn't exist in the original list definition in ink.`)}AddItem(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(t instanceof pu){let e=t;if(e.originName==null)return void this.AddItem(e.itemName);if(this.origins===null)return X(`this.origins`);for(let t of this.origins)if(t.name==e.originName){let n=t.TryGetValueForItem(e,0);if(n.exists)return void this.Add(e,n.result);throw Error(`Could not add the item `+e+` to this list because it doesn't exist in the original list definition in ink.`)}throw Error(`Failed to add item to list because the item was from a new list definition that wasn't previously known to this list. Only items from previously known lists can be used, so that the int value can be found.`)}if(t!==null){let r=t,i=null;if(this.origins===null)return X(`this.origins`);for(let e of this.origins){if(r===null)return X(`itemName`);if(e.ContainsItemWithName(r)){if(i!=null)throw Error(`Could not add the item `+r+` to this list because it could come from either `+e.name+` or `+i.name);i=e}}if(i==null){if(n==null)throw Error(`Could not add the item `+r+` to this list because it isn't known to any list definitions previously associated with this list.`);{let t=e.FromString(r,n).orderedItems[0];this.Add(t.Key,t.Value)}}else{let e=new pu(i.name,r),t=i.ValueForItem(e);this.Add(e,t)}}}ContainsItemNamed(e){for(let[t]of this)if(pu.fromSerializedKey(t).itemName==e)return!0;return!1}ContainsKey(e){return this.has(e.serialized())}Add(e,t){let n=e.serialized();if(this.has(n))throw Error(`The Map already contains an entry for ${e}`);this.set(n,t)}Remove(e){return this.delete(e.serialized())}get Count(){return this.size}get originOfMaxItem(){if(this.origins==null)return null;let e=this.maxItem.Key.originName,t=null;return this.origins.every((n=>n.name!=e||(t=n,!1))),t}get originNames(){if(this.Count>0){this._originNames==null&&this.Count>0?this._originNames=[]:(this._originNames||=[],this._originNames.length=0);for(let[e]of this){let t=pu.fromSerializedKey(e);if(t.originName===null)return X(`item.originName`);this._originNames.push(t.originName)}}return this._originNames}SetInitialOriginName(e){this._originNames=[e]}SetInitialOriginNames(e){this._originNames=e==null?null:e.slice()}get maxItem(){let e={Key:pu.Null,Value:0};for(let[t,n]of this){let r=pu.fromSerializedKey(t);(e.Key.isNull||n>e.Value)&&(e={Key:r,Value:n})}return e}get minItem(){let e={Key:pu.Null,Value:0};for(let[t,n]of this){let r=pu.fromSerializedKey(t);(e.Key.isNull||n<e.Value)&&(e={Key:r,Value:n})}return e}get inverse(){let t=new e;if(this.origins!=null)for(let e of this.origins)for(let[n,r]of e.items){let e=pu.fromSerializedKey(n);this.ContainsKey(e)||t.Add(e,r)}return t}get all(){let t=new e;if(this.origins!=null)for(let e of this.origins)for(let[n,r]of e.items){let e=pu.fromSerializedKey(n);t.set(e.serialized(),r)}return t}Union(t){let n=new e(this);for(let[e,r]of t)n.set(e,r);return n}Intersect(t){let n=new e;for(let[e,r]of this)t.has(e)&&n.set(e,r);return n}HasIntersection(e){for(let[t]of this)if(e.has(t))return!0;return!1}Without(t){let n=new e(this);for(let[e]of t)n.delete(e);return n}Contains(e){if(typeof e==`string`)return this.ContainsItemNamed(e);let t=e;if(t.size==0||this.size==0)return!1;for(let[e]of t)if(!this.has(e))return!1;return!0}GreaterThan(e){return this.Count!=0&&(e.Count==0||this.minItem.Value>e.maxItem.Value)}GreaterThanOrEquals(e){return this.Count!=0&&(e.Count==0||this.minItem.Value>=e.minItem.Value&&this.maxItem.Value>=e.maxItem.Value)}LessThan(e){return e.Count!=0&&(this.Count==0||this.maxItem.Value<e.minItem.Value)}LessThanOrEquals(e){return e.Count!=0&&(this.Count==0||this.maxItem.Value<=e.maxItem.Value&&this.minItem.Value<=e.minItem.Value)}MaxAsList(){return this.Count>0?new e(this.maxItem):new e}MinAsList(){return this.Count>0?new e(this.minItem):new e}ListWithSubRange(t,n){if(this.Count==0)return new e;let r=this.orderedItems,i=0,a=2**53-1;Number.isInteger(t)?i=t:t instanceof e&&t.Count>0&&(i=t.minItem.Value),Number.isInteger(n)?a=n:n instanceof e&&n.Count>0&&(a=n.maxItem.Value);let o=new e;o.SetInitialOriginNames(this.originNames);for(let e of r)e.Value>=i&&e.Value<=a&&o.Add(e.Key,e.Value);return o}Equals(t){if(t instanceof e==0||t.Count!=this.Count)return!1;for(let[e]of this)if(!t.has(e))return!1;return!0}get orderedItems(){let e=[];for(let[t,n]of this){let r=pu.fromSerializedKey(t);e.push({Key:r,Value:n})}return e.sort(((e,t)=>e.Key.originName===null?X(`x.Key.originName`):t.Key.originName===null?X(`y.Key.originName`):e.Value==t.Value?e.Key.originName.localeCompare(t.Key.originName):e.Value<t.Value?-1:+(e.Value>t.Value))),e}get singleItem(){for(let e of this.orderedItems)return e.Key;return null}toString(){let e=this.orderedItems,t=new fu;for(let n=0;n<e.length;n++){n>0&&t.Append(`, `);let r=e[n].Key;if(r.itemName===null)return X(`item.itemName`);t.Append(r.itemName)}return t.toString()}valueOf(){return NaN}},hu=class extends Error{constructor(e){super(e),this.useEndLineNumber=!1,this.message=e,this.name=`StoryException`}};function gu(e,t,n){if(e===null)return{result:n,exists:!1};let r=e.get(t);return r===void 0?{result:n,exists:!1}:{result:r,exists:!0}}var _u=class e extends du{static Create(e,t){if(t){if(t===J.Int&&Number.isInteger(Number(e)))return new bu(Number(e));if(t===J.Float&&!isNaN(e))return new xu(Number(e))}return typeof e==`boolean`?new yu(!!e):typeof e==`string`?new Su(String(e)):Number.isInteger(Number(e))?new bu(Number(e)):isNaN(e)?e instanceof tu?new Cu(au(e,tu)):e instanceof mu?new Tu(au(e,mu)):null:new xu(Number(e))}Copy(){return au(e.Create(this.valueObject),du)}BadCastException(e){return new hu(`Can't cast `+this.valueObject+` from `+this.valueType+` to `+e)}},vu=class extends _u{constructor(e){super(),this.value=e}get valueObject(){return this.value}toString(){return this.value===null?X(`Value.value`):this.value.toString()}},yu=class extends vu{constructor(e){super(e||!1)}get isTruthy(){return!!this.value}get valueType(){return J.Bool}Cast(e){if(this.value===null)return X(`Value.value`);if(e==this.valueType)return this;if(e==J.Int)return new bu(+!!this.value);if(e==J.Float)return new xu(+!!this.value);if(e==J.String)return new Su(this.value?`true`:`false`);throw this.BadCastException(e)}toString(){return this.value?`true`:`false`}},bu=class extends vu{constructor(e){super(e||0)}get isTruthy(){return this.value!=0}get valueType(){return J.Int}Cast(e){if(this.value===null)return X(`Value.value`);if(e==this.valueType)return this;if(e==J.Bool)return new yu(this.value!==0);if(e==J.Float)return new xu(this.value);if(e==J.String)return new Su(``+this.value);throw this.BadCastException(e)}},xu=class extends vu{constructor(e){super(e||0)}get isTruthy(){return this.value!=0}get valueType(){return J.Float}Cast(e){if(this.value===null)return X(`Value.value`);if(e==this.valueType)return this;if(e==J.Bool)return new yu(this.value!==0);if(e==J.Int)return new bu(this.value);if(e==J.String)return new Su(``+this.value);throw this.BadCastException(e)}},Su=class extends vu{constructor(e){if(super(e||``),this._isNewline=this.value==`
`,this._isInlineWhitespace=!0,this.value===null)return X(`Value.value`);this.value.length>0&&this.value.split(``).every((e=>e==` `||e==`	`||(this._isInlineWhitespace=!1,!1)))}get valueType(){return J.String}get isTruthy(){return this.value===null?X(`Value.value`):this.value.length>0}get isNewline(){return this._isNewline}get isInlineWhitespace(){return this._isInlineWhitespace}get isNonWhitespace(){return!this.isNewline&&!this.isInlineWhitespace}Cast(e){if(e==this.valueType)return this;if(e==J.Int){let t=function(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=parseInt(e);return Number.isNaN(n)?{result:t,exists:!1}:{result:n,exists:!0}}(this.value);if(t.exists)return new bu(t.result);throw this.BadCastException(e)}if(e==J.Float){let t=function(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,n=parseFloat(e);return Number.isNaN(n)?{result:t,exists:!1}:{result:n,exists:!0}}(this.value);if(t.exists)return new xu(t.result);throw this.BadCastException(e)}throw this.BadCastException(e)}},Cu=class extends vu{constructor(){super(arguments.length>0&&arguments[0]!==void 0?arguments[0]:null)}get valueType(){return J.DivertTarget}get targetPath(){return this.value===null?X(`Value.value`):this.value}set targetPath(e){this.value=e}get isTruthy(){throw Error(`Shouldn't be checking the truthiness of a divert target`)}Cast(e){if(e==this.valueType)return this;throw this.BadCastException(e)}toString(){return`DivertTargetValue(`+this.targetPath+`)`}},wu=class e extends vu{constructor(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1;super(e),this._contextIndex=t}get contextIndex(){return this._contextIndex}set contextIndex(e){this._contextIndex=e}get variableName(){return this.value===null?X(`Value.value`):this.value}set variableName(e){this.value=e}get valueType(){return J.VariablePointer}get isTruthy(){throw Error(`Shouldn't be checking the truthiness of a variable pointer`)}Cast(e){if(e==this.valueType)return this;throw this.BadCastException(e)}toString(){return`VariablePointerValue(`+this.variableName+`)`}Copy(){return new e(this.variableName,this.contextIndex)}},Tu=class e extends vu{get isTruthy(){return this.value===null?X(`this.value`):this.value.Count>0}get valueType(){return J.List}Cast(e){if(this.value===null)return X(`Value.value`);if(e==J.Int){let e=this.value.maxItem;return e.Key.isNull?new bu(0):new bu(e.Value)}if(e==J.Float){let e=this.value.maxItem;return e.Key.isNull?new xu(0):new xu(e.Value)}if(e==J.String){let e=this.value.maxItem;return e.Key.isNull?new Su(``):new Su(e.Key.toString())}if(e==this.valueType)return this;throw this.BadCastException(e)}constructor(e,t){super(null),e||t?e instanceof mu?this.value=new mu(e):e instanceof pu&&typeof t==`number`&&(this.value=new mu({Key:e,Value:t})):this.value=new mu}static RetainListOriginsForAssignment(t,n){let r=Y(t,e),i=Y(n,e);return i&&i.value===null?X(`newList.value`):r&&r.value===null?X(`oldList.value`):void(r&&i&&i.value.Count==0&&i.value.SetInitialOriginNames(r.value.originNames))}};(function(e){e[e.Bool=-1]=`Bool`,e[e.Int=0]=`Int`,e[e.Float=1]=`Float`,e[e.List=2]=`List`,e[e.String=3]=`String`,e[e.DivertTarget=4]=`DivertTarget`,e[e.VariablePointer=5]=`VariablePointer`})(J||={});var Eu=class e{constructor(){this.obj=null,this.approximate=!1}get correctObj(){return this.approximate?null:this.obj}get container(){return this.obj instanceof Du?this.obj:null}copy(){let t=new e;return t.obj=this.obj,t.approximate=this.approximate,t}},Du=class e extends du{constructor(){super(...arguments),this.name=null,this._content=[],this.namedContent=new Map,this.visitsShouldBeCounted=!1,this.turnIndexShouldBeCounted=!1,this.countingAtStartOnly=!1,this._pathToFirstLeafContent=null}get hasValidName(){return this.name!=null&&this.name.length>0}get content(){return this._content}set content(e){this.AddContent(e)}get namedOnlyContent(){let e=new Map;for(let[t,n]of this.namedContent){let r=au(n,du);e.set(t,r)}for(let t of this.content){let n=ou(t);n!=null&&n.hasValidName&&e.delete(n.name)}return e.size==0&&(e=null),e}set namedOnlyContent(e){let t=this.namedOnlyContent;if(t!=null)for(let[e]of t)this.namedContent.delete(e);if(e!=null)for(let[,t]of e){let e=ou(t);e!=null&&this.AddToNamedContentOnly(e)}}get countFlags(){let t=0;return this.visitsShouldBeCounted&&(t|=e.CountFlags.Visits),this.turnIndexShouldBeCounted&&(t|=e.CountFlags.Turns),this.countingAtStartOnly&&(t|=e.CountFlags.CountStartOnly),t==e.CountFlags.CountStartOnly&&(t=0),t}set countFlags(t){let n=t;(n&e.CountFlags.Visits)>0&&(this.visitsShouldBeCounted=!0),(n&e.CountFlags.Turns)>0&&(this.turnIndexShouldBeCounted=!0),(n&e.CountFlags.CountStartOnly)>0&&(this.countingAtStartOnly=!0)}get pathToFirstLeafContent(){return this._pathToFirstLeafContent??=this.path.PathByAppendingPath(this.internalPathToFirstLeafContent),this._pathToFirstLeafContent}get internalPathToFirstLeafContent(){let t=[],n=this;for(;n instanceof e;)n.content.length>0&&(t.push(new tu.Component(0)),n=n.content[0]);return new tu(t)}AddContent(e){if(e instanceof Array){let t=e;for(let e of t)this.AddContent(e)}else{let t=e;if(this._content.push(t),t.parent)throw Error(`content is already in `+t.parent);t.parent=this,this.TryAddNamedContent(t)}}TryAddNamedContent(e){let t=ou(e);t!=null&&t.hasValidName&&this.AddToNamedContentOnly(t)}AddToNamedContentOnly(e){if(nu.AssertType(e,du,`Can only add Runtime.Objects to a Runtime.Container`),au(e,du).parent=this,e.name===null)return X(`namedContentObj.name`);this.namedContent.set(e.name,e)}ContentAtPath(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:-1;r==-1&&(r=t.length);let i=new Eu;i.approximate=!1;let a=this,o=this;for(let s=n;s<r;++s){let n=t.GetComponent(s);if(a==null){i.approximate=!0;break}let c=a.ContentWithPathComponent(n);if(c==null){i.approximate=!0;break}let l=Y(c,e);if(s<r-1&&l==null){i.approximate=!0;break}o=c,a=l}return i.obj=o,i}InsertContent(e,t){if(this.content.splice(t,0,e),e.parent)throw Error(`content is already in `+e.parent);e.parent=this,this.TryAddNamedContent(e)}AddContentsOfContainer(e){this.content.push(...e.content);for(let t of e.content)t.parent=this,this.TryAddNamedContent(t)}ContentWithPathComponent(e){if(e.isIndex)return e.index>=0&&e.index<this.content.length?this.content[e.index]:null;if(e.isParent)return this.parent;{if(e.name===null)return X(`component.name`);let t=gu(this.namedContent,e.name,null);return t.exists?au(t.result,du):null}}BuildStringOfHierarchy(){let t;if(arguments.length==0)return t=new fu,this.BuildStringOfHierarchy(t,0,null),t.toString();t=arguments[0];let n=arguments[1],r=arguments[2];function i(){for(let e=0;e<4*n;++e)t.Append(` `)}i(),t.Append(`[`),this.hasValidName&&t.AppendFormat(` ({0})`,this.name),this==r&&t.Append(`  <---`),t.AppendLine(),n++;for(let a=0;a<this.content.length;++a){let o=this.content[a];o instanceof e?o.BuildStringOfHierarchy(t,n,r):(i(),o instanceof Su?(t.Append(`"`),t.Append(o.toString().replace(`
`,`\\n`)),t.Append(`"`)):t.Append(o.toString())),a!=this.content.length-1&&t.Append(`,`),o instanceof e||o!=r||t.Append(`  <---`),t.AppendLine()}let a=new Map;for(let[e,t]of this.namedContent)this.content.indexOf(au(t,du))>=0||a.set(e,t);if(a.size>0){i(),t.AppendLine(`-- named: --`);for(let[,i]of a)nu.AssertType(i,e,`Can only print out named Containers`),i.BuildStringOfHierarchy(t,n,r),t.AppendLine()}n--,i(),t.Append(`]`)}};(function(e){var t;(t=e.CountFlags||={})[t.Start=0]=`Start`,t[t.Visits=1]=`Visits`,t[t.Turns=2]=`Turns`,t[t.CountStartOnly=4]=`CountStartOnly`})(Du||={});var Ou=class extends du{toString(){return`Glue`}},Z=class e extends du{get commandType(){return this._commandType}constructor(){let t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:e.CommandType.NotSet;super(),this._commandType=t}Copy(){return new e(this.commandType)}static EvalStart(){return new e(e.CommandType.EvalStart)}static EvalOutput(){return new e(e.CommandType.EvalOutput)}static EvalEnd(){return new e(e.CommandType.EvalEnd)}static Duplicate(){return new e(e.CommandType.Duplicate)}static PopEvaluatedValue(){return new e(e.CommandType.PopEvaluatedValue)}static PopFunction(){return new e(e.CommandType.PopFunction)}static PopTunnel(){return new e(e.CommandType.PopTunnel)}static BeginString(){return new e(e.CommandType.BeginString)}static EndString(){return new e(e.CommandType.EndString)}static NoOp(){return new e(e.CommandType.NoOp)}static ChoiceCount(){return new e(e.CommandType.ChoiceCount)}static Turns(){return new e(e.CommandType.Turns)}static TurnsSince(){return new e(e.CommandType.TurnsSince)}static ReadCount(){return new e(e.CommandType.ReadCount)}static Random(){return new e(e.CommandType.Random)}static SeedRandom(){return new e(e.CommandType.SeedRandom)}static VisitIndex(){return new e(e.CommandType.VisitIndex)}static SequenceShuffleIndex(){return new e(e.CommandType.SequenceShuffleIndex)}static StartThread(){return new e(e.CommandType.StartThread)}static Done(){return new e(e.CommandType.Done)}static End(){return new e(e.CommandType.End)}static ListFromInt(){return new e(e.CommandType.ListFromInt)}static ListRange(){return new e(e.CommandType.ListRange)}static ListRandom(){return new e(e.CommandType.ListRandom)}static BeginTag(){return new e(e.CommandType.BeginTag)}static EndTag(){return new e(e.CommandType.EndTag)}toString(){return`ControlCommand `+this.commandType.toString()}};(function(e){var t;(t=e.CommandType||={})[t.NotSet=-1]=`NotSet`,t[t.EvalStart=0]=`EvalStart`,t[t.EvalOutput=1]=`EvalOutput`,t[t.EvalEnd=2]=`EvalEnd`,t[t.Duplicate=3]=`Duplicate`,t[t.PopEvaluatedValue=4]=`PopEvaluatedValue`,t[t.PopFunction=5]=`PopFunction`,t[t.PopTunnel=6]=`PopTunnel`,t[t.BeginString=7]=`BeginString`,t[t.EndString=8]=`EndString`,t[t.NoOp=9]=`NoOp`,t[t.ChoiceCount=10]=`ChoiceCount`,t[t.Turns=11]=`Turns`,t[t.TurnsSince=12]=`TurnsSince`,t[t.ReadCount=13]=`ReadCount`,t[t.Random=14]=`Random`,t[t.SeedRandom=15]=`SeedRandom`,t[t.VisitIndex=16]=`VisitIndex`,t[t.SequenceShuffleIndex=17]=`SequenceShuffleIndex`,t[t.StartThread=18]=`StartThread`,t[t.Done=19]=`Done`,t[t.End=20]=`End`,t[t.ListFromInt=21]=`ListFromInt`,t[t.ListRange=22]=`ListRange`,t[t.ListRandom=23]=`ListRandom`,t[t.BeginTag=24]=`BeginTag`,t[t.EndTag=25]=`EndTag`,t[t.TOTAL_VALUES=26]=`TOTAL_VALUES`})(Z||={}),function(e){e[e.Tunnel=0]=`Tunnel`,e[e.Function=1]=`Function`,e[e.FunctionEvaluationFromGame=2]=`FunctionEvaluationFromGame`}(ru||={});var ku=class e{constructor(){this.container=null,this.index=-1,arguments.length===2&&(this.container=arguments[0],this.index=arguments[1])}Resolve(){return this.index<0?this.container:this.container==null?null:this.container.content.length==0?this.container:this.index>=this.container.content.length?null:this.container.content[this.index]}get isNull(){return this.container==null}get path(){return this.isNull?null:this.index>=0?this.container.path.PathByAppendingComponent(new tu.Component(this.index)):this.container.path}toString(){return this.container?`Ink Pointer -> `+this.container.path.toString()+` -- index `+this.index:`Ink Pointer (null)`}copy(){return new e(this.container,this.index)}static StartOf(t){return new e(t,0)}static get Null(){return new e(null,-1)}},Au=class e extends du{get targetPath(){if(this._targetPath!=null&&this._targetPath.isRelative){let e=this.targetPointer.Resolve();e&&(this._targetPath=e.path)}return this._targetPath}set targetPath(e){this._targetPath=e,this._targetPointer=ku.Null}get targetPointer(){if(this._targetPointer.isNull){let e=this.ResolvePath(this._targetPath).obj;if(this._targetPath===null)return X(`this._targetPath`);if(this._targetPath.lastComponent===null)return X(`this._targetPath.lastComponent`);if(this._targetPath.lastComponent.isIndex){if(e===null)return X(`targetObj`);this._targetPointer.container=e.parent instanceof Du?e.parent:null,this._targetPointer.index=this._targetPath.lastComponent.index}else this._targetPointer=ku.StartOf(e instanceof Du?e:null)}return this._targetPointer.copy()}get targetPathString(){return this.targetPath==null?null:this.CompactPathString(this.targetPath)}set targetPathString(e){this.targetPath=e==null?null:new tu(e)}get hasVariableTarget(){return this.variableDivertName!=null}constructor(e){super(),this._targetPath=null,this._targetPointer=ku.Null,this.variableDivertName=null,this.pushesToStack=!1,this.stackPushType=0,this.isExternal=!1,this.externalArgs=0,this.isConditional=!1,this.pushesToStack=!1,e!==void 0&&(this.pushesToStack=!0,this.stackPushType=e)}Equals(t){let n=t;return n instanceof e&&this.hasVariableTarget==n.hasVariableTarget&&(this.hasVariableTarget?this.variableDivertName==n.variableDivertName:this.targetPath===null?X(`this.targetPath`):this.targetPath.Equals(n.targetPath))}toString(){if(this.hasVariableTarget)return`Divert(variable: `+this.variableDivertName+`)`;if(this.targetPath==null)return`Divert(null)`;{let e=new fu,t=this.targetPath.toString();return e.Append(`Divert`),this.isConditional&&e.Append(`?`),this.pushesToStack&&(this.stackPushType==ru.Function?e.Append(` function`):e.Append(` tunnel`)),e.Append(` -> `),e.Append(this.targetPathString),e.Append(` (`),e.Append(t),e.Append(`)`),e.toString()}}},ju=class extends du{constructor(){let e=!(arguments.length>0&&arguments[0]!==void 0)||arguments[0];super(),this._pathOnChoice=null,this.hasCondition=!1,this.hasStartContent=!1,this.hasChoiceOnlyContent=!1,this.isInvisibleDefault=!1,this.onceOnly=!0,this.onceOnly=e}get pathOnChoice(){if(this._pathOnChoice!=null&&this._pathOnChoice.isRelative){let e=this.choiceTarget;e&&(this._pathOnChoice=e.path)}return this._pathOnChoice}set pathOnChoice(e){this._pathOnChoice=e}get choiceTarget(){return this._pathOnChoice===null?X(`ChoicePoint._pathOnChoice`):this.ResolvePath(this._pathOnChoice).container}get pathStringOnChoice(){return this.pathOnChoice===null?X(`ChoicePoint.pathOnChoice`):this.CompactPathString(this.pathOnChoice)}set pathStringOnChoice(e){this.pathOnChoice=new tu(e)}get flags(){let e=0;return this.hasCondition&&(e|=1),this.hasStartContent&&(e|=2),this.hasChoiceOnlyContent&&(e|=4),this.isInvisibleDefault&&(e|=8),this.onceOnly&&(e|=16),e}set flags(e){this.hasCondition=(1&e)>0,this.hasStartContent=(2&e)>0,this.hasChoiceOnlyContent=(4&e)>0,this.isInvisibleDefault=(8&e)>0,this.onceOnly=(16&e)>0}toString(){return this.pathOnChoice===null?X(`ChoicePoint.pathOnChoice`):`Choice: -> `+this.pathOnChoice.toString()}},Mu=class extends du{get containerForCount(){return this.pathForCount===null?null:this.ResolvePath(this.pathForCount).container}get pathStringForCount(){return this.pathForCount===null?null:this.CompactPathString(this.pathForCount)}set pathStringForCount(e){this.pathForCount=e===null?null:new tu(e)}constructor(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;super(),this.pathForCount=null,this.name=e}toString(){return this.name==null?`read_count(`+this.pathStringForCount+`)`:`var(`+this.name+`)`}},Nu=class extends du{constructor(e,t){super(),this.variableName=e||null,this.isNewDeclaration=!!t,this.isGlobal=!1}toString(){return`VarAssign to `+this.variableName}},Pu=class extends du{toString(){return`Void`}},Fu=class e extends du{static CallWithName(t){return new e(t)}static CallExistsWithName(e){return this.GenerateNativeFunctionsIfNecessary(),this._nativeFunctions.get(e)}get name(){return this._name===null?X(`NativeFunctionCall._name`):this._name}set name(t){this._name=t,this._isPrototype||(e._nativeFunctions===null?X(`NativeFunctionCall._nativeFunctions`):this._prototype=e._nativeFunctions.get(this._name)||null)}get numberOfParameters(){return this._prototype?this._prototype.numberOfParameters:this._numberOfParameters}set numberOfParameters(e){this._numberOfParameters=e}Call(e){if(this._prototype)return this._prototype.Call(e);if(this.numberOfParameters!=e.length)throw Error(`Unexpected number of parameters`);let t=!1;for(let n of e){if(n instanceof Pu)throw new hu(`Attempting to perform `+this.name+` on a void value. Did you forget to "return" a value from a function you called here?`);n instanceof Tu&&(t=!0)}if(e.length==2&&t)return this.CallBinaryListOperation(e);let n=this.CoerceValuesToSingleType(e),r=n[0].valueType;return r==J.Int||r==J.Float||r==J.String||r==J.DivertTarget||r==J.List?this.CallType(n):null}CallType(t){let n=au(t[0],vu),r=n.valueType,i=n,a=t.length;if(a==2||a==1){if(this._operationFuncs===null)return X(`NativeFunctionCall._operationFuncs`);let o=this._operationFuncs.get(r);if(!o){let e=J[r];throw new hu(`Cannot perform operation `+this.name+` on `+e)}if(a==2){let e=au(t[1],vu),n=o;if(i.value===null||e.value===null)return X(`NativeFunctionCall.Call BinaryOp values`);let r=n(i.value,e.value);return vu.Create(r)}{let t=o;if(i.value===null)return X(`NativeFunctionCall.Call UnaryOp value`);let r=t(i.value);return this.name===e.Int?vu.Create(r,J.Int):this.name===e.Float?vu.Create(r,J.Float):vu.Create(r,n.valueType)}}throw Error(`Unexpected number of parameters to NativeFunctionCall: `+t.length)}CallBinaryListOperation(e){if((this.name==`+`||this.name==`-`)&&e[0]instanceof Tu&&e[1]instanceof bu)return this.CallListIncrementOperation(e);let t=au(e[0],vu),n=au(e[1],vu);if(!(this.name!=`&&`&&this.name!=`||`||t.valueType==J.List&&n.valueType==J.List)){if(this._operationFuncs===null)return X(`NativeFunctionCall._operationFuncs`);let e=this._operationFuncs.get(J.Int);return e===null?X(`NativeFunctionCall.CallBinaryListOperation op`):new yu(function(e){if(typeof e==`boolean`)return e;throw Error(`${e} is not a boolean`)}(e(+!!t.isTruthy,+!!n.isTruthy)))}if(t.valueType==J.List&&n.valueType==J.List)return this.CallType([t,n]);throw new hu(`Can not call use `+this.name+` operation on `+J[t.valueType]+` and `+J[n.valueType])}CallListIncrementOperation(e){let t=au(e[0],Tu),n=au(e[1],bu),r=new mu;if(t.value===null)return X(`NativeFunctionCall.CallListIncrementOperation listVal.value`);for(let[e,i]of t.value){let a=pu.fromSerializedKey(e);if(this._operationFuncs===null)return X(`NativeFunctionCall._operationFuncs`);let o=this._operationFuncs.get(J.Int);if(n.value===null)return X(`NativeFunctionCall.CallListIncrementOperation intVal.value`);let s=o(i,n.value),c=null;if(t.value.origins===null)return X(`NativeFunctionCall.CallListIncrementOperation listVal.value.origins`);for(let e of t.value.origins)if(e.name==a.originName){c=e;break}if(c!=null){let e=c.TryGetItemWithValue(s,pu.Null);e.exists&&r.Add(e.result,s)}}return new Tu(r)}CoerceValuesToSingleType(e){let t=J.Int,n=null;for(let r of e){let e=au(r,vu);e.valueType>t&&(t=e.valueType),e.valueType==J.List&&(n=Y(e,Tu))}let r=[];if(J[t]==J[J.List])for(let t of e){let e=au(t,vu);if(e.valueType==J.List)r.push(e);else{if(e.valueType!=J.Int)throw new hu(`Cannot mix Lists and `+J[e.valueType]+` values in this operation`);{let t=parseInt(e.valueObject);if(n=au(n,Tu),n.value===null)return X(`NativeFunctionCall.CoerceValuesToSingleType specialCaseList.value`);let i=n.value.originOfMaxItem;if(i===null)return X(`NativeFunctionCall.CoerceValuesToSingleType list`);let a=i.TryGetItemWithValue(t,pu.Null);if(!a.exists)throw new hu(`Could not find List item with the value `+t+` in `+i.name);{let e=new Tu(a.result,t);r.push(e)}}}}else for(let n of e){let e=au(n,vu).Cast(t);r.push(e)}return r}constructor(){if(super(),this._name=null,this._numberOfParameters=0,this._prototype=null,this._isPrototype=!1,this._operationFuncs=null,arguments.length===0)e.GenerateNativeFunctionsIfNecessary();else if(arguments.length===1){let t=arguments[0];e.GenerateNativeFunctionsIfNecessary(),this.name=t}else if(arguments.length===2){let e=arguments[0],t=arguments[1];this._isPrototype=!0,this.name=e,this.numberOfParameters=t}}static Identity(e){return e}static GenerateNativeFunctionsIfNecessary(){this._nativeFunctions??(this._nativeFunctions=new Map,this.AddIntBinaryOp(this.Add,((e,t)=>e+t)),this.AddIntBinaryOp(this.Subtract,((e,t)=>e-t)),this.AddIntBinaryOp(this.Multiply,((e,t)=>e*t)),this.AddIntBinaryOp(this.Divide,((e,t)=>Math.floor(e/t))),this.AddIntBinaryOp(this.Mod,((e,t)=>e%t)),this.AddIntUnaryOp(this.Negate,(e=>-e)),this.AddIntBinaryOp(this.Equal,((e,t)=>e==t)),this.AddIntBinaryOp(this.Greater,((e,t)=>e>t)),this.AddIntBinaryOp(this.Less,((e,t)=>e<t)),this.AddIntBinaryOp(this.GreaterThanOrEquals,((e,t)=>e>=t)),this.AddIntBinaryOp(this.LessThanOrEquals,((e,t)=>e<=t)),this.AddIntBinaryOp(this.NotEquals,((e,t)=>e!=t)),this.AddIntUnaryOp(this.Not,(e=>e==0)),this.AddIntBinaryOp(this.And,((e,t)=>e!=0&&t!=0)),this.AddIntBinaryOp(this.Or,((e,t)=>e!=0||t!=0)),this.AddIntBinaryOp(this.Max,((e,t)=>Math.max(e,t))),this.AddIntBinaryOp(this.Min,((e,t)=>Math.min(e,t))),this.AddIntBinaryOp(this.Pow,((e,t)=>e**+t)),this.AddIntUnaryOp(this.Floor,e.Identity),this.AddIntUnaryOp(this.Ceiling,e.Identity),this.AddIntUnaryOp(this.Int,e.Identity),this.AddIntUnaryOp(this.Float,(e=>e)),this.AddFloatBinaryOp(this.Add,((e,t)=>e+t)),this.AddFloatBinaryOp(this.Subtract,((e,t)=>e-t)),this.AddFloatBinaryOp(this.Multiply,((e,t)=>e*t)),this.AddFloatBinaryOp(this.Divide,((e,t)=>e/t)),this.AddFloatBinaryOp(this.Mod,((e,t)=>e%t)),this.AddFloatUnaryOp(this.Negate,(e=>-e)),this.AddFloatBinaryOp(this.Equal,((e,t)=>e==t)),this.AddFloatBinaryOp(this.Greater,((e,t)=>e>t)),this.AddFloatBinaryOp(this.Less,((e,t)=>e<t)),this.AddFloatBinaryOp(this.GreaterThanOrEquals,((e,t)=>e>=t)),this.AddFloatBinaryOp(this.LessThanOrEquals,((e,t)=>e<=t)),this.AddFloatBinaryOp(this.NotEquals,((e,t)=>e!=t)),this.AddFloatUnaryOp(this.Not,(e=>e==0)),this.AddFloatBinaryOp(this.And,((e,t)=>e!=0&&t!=0)),this.AddFloatBinaryOp(this.Or,((e,t)=>e!=0||t!=0)),this.AddFloatBinaryOp(this.Max,((e,t)=>Math.max(e,t))),this.AddFloatBinaryOp(this.Min,((e,t)=>Math.min(e,t))),this.AddFloatBinaryOp(this.Pow,((e,t)=>e**+t)),this.AddFloatUnaryOp(this.Floor,(e=>Math.floor(e))),this.AddFloatUnaryOp(this.Ceiling,(e=>Math.ceil(e))),this.AddFloatUnaryOp(this.Int,(e=>Math.floor(e))),this.AddFloatUnaryOp(this.Float,e.Identity),this.AddStringBinaryOp(this.Add,((e,t)=>e+t)),this.AddStringBinaryOp(this.Equal,((e,t)=>e===t)),this.AddStringBinaryOp(this.NotEquals,((e,t)=>e!==t)),this.AddStringBinaryOp(this.Has,((e,t)=>e.includes(t))),this.AddStringBinaryOp(this.Hasnt,((e,t)=>!e.includes(t))),this.AddListBinaryOp(this.Add,((e,t)=>e.Union(t))),this.AddListBinaryOp(this.Subtract,((e,t)=>e.Without(t))),this.AddListBinaryOp(this.Has,((e,t)=>e.Contains(t))),this.AddListBinaryOp(this.Hasnt,((e,t)=>!e.Contains(t))),this.AddListBinaryOp(this.Intersect,((e,t)=>e.Intersect(t))),this.AddListBinaryOp(this.Equal,((e,t)=>e.Equals(t))),this.AddListBinaryOp(this.Greater,((e,t)=>e.GreaterThan(t))),this.AddListBinaryOp(this.Less,((e,t)=>e.LessThan(t))),this.AddListBinaryOp(this.GreaterThanOrEquals,((e,t)=>e.GreaterThanOrEquals(t))),this.AddListBinaryOp(this.LessThanOrEquals,((e,t)=>e.LessThanOrEquals(t))),this.AddListBinaryOp(this.NotEquals,((e,t)=>!e.Equals(t))),this.AddListBinaryOp(this.And,((e,t)=>e.Count>0&&t.Count>0)),this.AddListBinaryOp(this.Or,((e,t)=>e.Count>0||t.Count>0)),this.AddListUnaryOp(this.Not,(e=>+(e.Count==0))),this.AddListUnaryOp(this.Invert,(e=>e.inverse)),this.AddListUnaryOp(this.All,(e=>e.all)),this.AddListUnaryOp(this.ListMin,(e=>e.MinAsList())),this.AddListUnaryOp(this.ListMax,(e=>e.MaxAsList())),this.AddListUnaryOp(this.Count,(e=>e.Count)),this.AddListUnaryOp(this.ValueOfList,(e=>e.maxItem.Value)),this.AddOpToNativeFunc(this.Equal,2,J.DivertTarget,(e,t)=>e.Equals(t)),this.AddOpToNativeFunc(this.NotEquals,2,J.DivertTarget,(e,t)=>!e.Equals(t)))}AddOpFuncForType(e,t){this._operationFuncs??=new Map,this._operationFuncs.set(e,t)}static AddOpToNativeFunc(t,n,r,i){if(this._nativeFunctions===null)return X(`NativeFunctionCall._nativeFunctions`);let a=this._nativeFunctions.get(t);a||(a=new e(t,n),this._nativeFunctions.set(t,a)),a.AddOpFuncForType(r,i)}static AddIntBinaryOp(e,t){this.AddOpToNativeFunc(e,2,J.Int,t)}static AddIntUnaryOp(e,t){this.AddOpToNativeFunc(e,1,J.Int,t)}static AddFloatBinaryOp(e,t){this.AddOpToNativeFunc(e,2,J.Float,t)}static AddFloatUnaryOp(e,t){this.AddOpToNativeFunc(e,1,J.Float,t)}static AddStringBinaryOp(e,t){this.AddOpToNativeFunc(e,2,J.String,t)}static AddListBinaryOp(e,t){this.AddOpToNativeFunc(e,2,J.List,t)}static AddListUnaryOp(e,t){this.AddOpToNativeFunc(e,1,J.List,t)}toString(){return`Native "`+this.name+`"`}};Fu.Add=`+`,Fu.Subtract=`-`,Fu.Divide=`/`,Fu.Multiply=`*`,Fu.Mod=`%`,Fu.Negate=`_`,Fu.Equal=`==`,Fu.Greater=`>`,Fu.Less=`<`,Fu.GreaterThanOrEquals=`>=`,Fu.LessThanOrEquals=`<=`,Fu.NotEquals=`!=`,Fu.Not=`!`,Fu.And=`&&`,Fu.Or=`||`,Fu.Min=`MIN`,Fu.Max=`MAX`,Fu.Pow=`POW`,Fu.Floor=`FLOOR`,Fu.Ceiling=`CEILING`,Fu.Int=`INT`,Fu.Float=`FLOAT`,Fu.Has=`?`,Fu.Hasnt=`!?`,Fu.Intersect=`^`,Fu.ListMin=`LIST_MIN`,Fu.ListMax=`LIST_MAX`,Fu.All=`LIST_ALL`,Fu.Count=`LIST_COUNT`,Fu.ValueOfList=`LIST_VALUE`,Fu.Invert=`LIST_INVERT`,Fu._nativeFunctions=null;var Iu=class extends du{constructor(e){super(),this.text=e.toString()||``}toString(){return`# `+this.text}},Lu=class e extends du{constructor(){super(...arguments),this.text=``,this.index=0,this.threadAtGeneration=null,this.sourcePath=``,this.targetPath=null,this.isInvisibleDefault=!1,this.tags=null,this.originalThreadIndex=0}get pathStringOnChoice(){return this.targetPath===null?X(`Choice.targetPath`):this.targetPath.toString()}set pathStringOnChoice(e){this.targetPath=new tu(e)}Clone(){let t=new e;return t.text=this.text,t.sourcePath=this.sourcePath,t.index=this.index,t.targetPath=this.targetPath,t.originalThreadIndex=this.originalThreadIndex,t.isInvisibleDefault=this.isInvisibleDefault,this.threadAtGeneration!==null&&(t.threadAtGeneration=this.threadAtGeneration.Copy()),t}},Ru=class{constructor(e,t){this._name=e||``,this._items=null,this._itemNameToValues=t||new Map}get name(){return this._name}get items(){if(this._items==null){this._items=new Map;for(let[e,t]of this._itemNameToValues){let n=new pu(this.name,e);this._items.set(n.serialized(),t)}}return this._items}ValueForItem(e){if(!e.itemName)return 0;let t=this._itemNameToValues.get(e.itemName);return t===void 0?0:t}ContainsItem(e){return!!e.itemName&&e.originName==this.name&&this._itemNameToValues.has(e.itemName)}ContainsItemWithName(e){return this._itemNameToValues.has(e)}TryGetItemWithValue(e,t){for(let[t,n]of this._itemNameToValues)if(n==e)return{result:new pu(this.name,t),exists:!0};return{result:pu.Null,exists:!1}}TryGetValueForItem(e,t){if(!e.itemName)return{result:0,exists:!1};let n=this._itemNameToValues.get(e.itemName);return n?{result:n,exists:!0}:{result:0,exists:!1}}},zu=class{constructor(e){this._lists=new Map,this._allUnambiguousListValueCache=new Map;for(let t of e){this._lists.set(t.name,t);for(let[e,n]of t.items){let t=pu.fromSerializedKey(e),r=new Tu(t,n);if(!t.itemName)throw Error(`item.itemName is null or undefined.`);this._allUnambiguousListValueCache.set(t.itemName,r),this._allUnambiguousListValueCache.set(t.fullName,r)}}}get lists(){let e=[];for(let[,t]of this._lists)e.push(t);return e}TryListGetDefinition(e,t){if(e===null)return{result:t,exists:!1};let n=this._lists.get(e);return n?{result:n,exists:!0}:{result:t,exists:!1}}FindSingleItemListWithName(e){if(e===null)return X(`name`);let t=this._allUnambiguousListValueCache.get(e);return t===void 0?null:t}},Bu=class e{static JArrayToRuntimeObjList(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=e.length;t&&n--;let r=[];for(let t=0;t<n;t++){let n=e[t],i=this.JTokenToRuntimeObject(n);if(i===null)return X(`runtimeObj`);r.push(i)}return r}static WriteDictionaryRuntimeObjs(e,t){e.WriteObjectStart();for(let[n,r]of t)e.WritePropertyStart(n),this.WriteRuntimeObject(e,r),e.WritePropertyEnd();e.WriteObjectEnd()}static WriteListRuntimeObjs(e,t){e.WriteArrayStart();for(let n of t)this.WriteRuntimeObject(e,n);e.WriteArrayEnd()}static WriteIntDictionary(e,t){e.WriteObjectStart();for(let[n,r]of t)e.WriteIntProperty(n,r);e.WriteObjectEnd()}static WriteRuntimeObject(t,n){let r=Y(n,Du);if(r)return void this.WriteRuntimeContainer(t,r);let i=Y(n,Au);if(i){let e,n=`->`;i.isExternal?n=`x()`:i.pushesToStack&&(i.stackPushType==ru.Function?n=`f()`:i.stackPushType==ru.Tunnel&&(n=`->t->`)),e=i.hasVariableTarget?i.variableDivertName:i.targetPathString,t.WriteObjectStart(),t.WriteProperty(n,e),i.hasVariableTarget&&t.WriteProperty(`var`,!0),i.isConditional&&t.WriteProperty(`c`,!0),i.externalArgs>0&&t.WriteIntProperty(`exArgs`,i.externalArgs),t.WriteObjectEnd();return}let a=Y(n,ju);if(a)return t.WriteObjectStart(),t.WriteProperty(`*`,a.pathStringOnChoice),t.WriteIntProperty(`flg`,a.flags),void t.WriteObjectEnd();let o=Y(n,yu);if(o)return void t.WriteBool(o.value);let s=Y(n,bu);if(s)return void t.WriteInt(s.value);let c=Y(n,xu);if(c)return void t.WriteFloat(c.value);let l=Y(n,Su);if(l)return void(l.isNewline?t.Write(`
`,!1):(t.WriteStringStart(),t.WriteStringInner(`^`),t.WriteStringInner(l.value),t.WriteStringEnd()));let u=Y(n,Tu);if(u)return void this.WriteInkList(t,u);let d=Y(n,Cu);if(d)return t.WriteObjectStart(),d.value===null?X(`divTargetVal.value`):(t.WriteProperty(`^->`,d.value.componentsString),void t.WriteObjectEnd());let f=Y(n,wu);if(f)return t.WriteObjectStart(),t.WriteProperty(`^var`,f.value),t.WriteIntProperty(`ci`,f.contextIndex),void t.WriteObjectEnd();if(Y(n,Ou))return void t.Write(`<>`);let p=Y(n,Z);if(p)return void t.Write(e._controlCommandNames[p.commandType]);let m=Y(n,Fu);if(m){let e=m.name;e==`^`&&(e=`L^`),t.Write(e);return}let h=Y(n,Mu);if(h){t.WriteObjectStart();let e=h.pathStringForCount;e==null?t.WriteProperty(`VAR?`,h.name):t.WriteProperty(`CNT?`,e),t.WriteObjectEnd();return}let g=Y(n,Nu);if(g){t.WriteObjectStart();let e=g.isGlobal?`VAR=`:`temp=`;t.WriteProperty(e,g.variableName),g.isNewDeclaration||t.WriteProperty(`re`,!0),t.WriteObjectEnd();return}if(Y(n,Pu))return void t.Write(`void`);let _=Y(n,Iu);if(_)return t.WriteObjectStart(),t.WriteProperty(`#`,_.text),void t.WriteObjectEnd();let v=Y(n,Lu);if(!v)throw Error(`Failed to convert runtime object to Json token: `+n);this.WriteChoice(t,v)}static JObjectToDictionaryRuntimeObjs(e){let t=new Map;for(let n in e)if(e.hasOwnProperty(n)){let r=this.JTokenToRuntimeObject(e[n]);if(r===null)return X(`inkObject`);t.set(n,r)}return t}static JObjectToIntDictionary(e){let t=new Map;for(let n in e)e.hasOwnProperty(n)&&t.set(n,parseInt(e[n]));return t}static JTokenToRuntimeObject(t){if(typeof t==`number`&&!isNaN(t)||typeof t==`boolean`)return vu.Create(t);if(typeof t==`string`){let n=t.toString(),r=/^([0-9]+.[0-9]+f)$/.exec(n);if(r)return new xu(parseFloat(r[0]));let i=n[0];if(i==`^`)return new Su(n.substring(1));if(i==`
`&&n.length==1)return new Su(`
`);if(n==`<>`)return new Ou;for(let t=0;t<e._controlCommandNames.length;++t)if(n==e._controlCommandNames[t])return new Z(t);if(n==`L^`&&(n=`^`),Fu.CallExistsWithName(n))return Fu.CallWithName(n);if(n==`->->`)return Z.PopTunnel();if(n==`~ret`)return Z.PopFunction();if(n==`void`)return new Pu}if(typeof t==`object`&&!Array.isArray(t)){let e,n=t;if(n[`^->`])return e=n[`^->`],new Cu(new tu(e.toString()));if(n[`^var`]){e=n[`^var`];let t=new wu(e.toString());return`ci`in n&&(e=n.ci,t.contextIndex=parseInt(e)),t}let r=!1,i=!1,a=ru.Function,o=!1;if((e=n[`->`])?r=!0:(e=n[`f()`])?(r=!0,i=!0,a=ru.Function):(e=n[`->t->`])?(r=!0,i=!0,a=ru.Tunnel):(e=n[`x()`])&&(r=!0,o=!0,i=!1,a=ru.Function),r){let t=new Au;t.pushesToStack=i,t.stackPushType=a,t.isExternal=o;let r=e.toString();return(e=n.var)?t.variableDivertName=r:t.targetPathString=r,t.isConditional=!!n.c,o&&(e=n.exArgs)&&(t.externalArgs=parseInt(e)),t}if(e=n[`*`]){let t=new ju;return t.pathStringOnChoice=e.toString(),(e=n.flg)&&(t.flags=parseInt(e)),t}if(e=n[`VAR?`])return new Mu(e.toString());if(e=n[`CNT?`]){let t=new Mu;return t.pathStringForCount=e.toString(),t}let s=!1,c=!1;if((e=n[`VAR=`])?(s=!0,c=!0):(e=n[`temp=`])&&(s=!0,c=!1),s){let t=new Nu(e.toString(),!n.re);return t.isGlobal=c,t}if(n[`#`]!==void 0)return e=n[`#`],new Iu(e.toString());if(e=n.list){let t=e,r=new mu;if(e=n.origins){let t=e;r.SetInitialOriginNames(t)}for(let e in t)if(t.hasOwnProperty(e)){let n=t[e],i=new pu(e),a=parseInt(n);r.Add(i,a)}return new Tu(r)}if(n.originalChoicePath!=null)return this.JObjectToChoice(n)}if(Array.isArray(t))return this.JArrayToContainer(t);if(t==null)return null;throw Error(`Failed to convert token to runtime object: `+this.toJson(t,[`parent`]))}static toJson(e,t,n){return JSON.stringify(e,((e,n)=>t?.some((t=>t===e))?void 0:n),n)}static WriteRuntimeContainer(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];if(e.WriteArrayStart(),t===null)return X(`container`);for(let n of t.content)this.WriteRuntimeObject(e,n);let r=t.namedOnlyContent,i=t.countFlags,a=t.name!=null&&!n,o=r!=null||i>0||a;if(o&&e.WriteObjectStart(),r!=null)for(let[t,n]of r){let r=t,i=Y(n,Du);e.WritePropertyStart(r),this.WriteRuntimeContainer(e,i,!0),e.WritePropertyEnd()}i>0&&e.WriteIntProperty(`#f`,i),a&&e.WriteProperty(`#n`,t.name),o?e.WriteObjectEnd():e.WriteNull(),e.WriteArrayEnd()}static JArrayToContainer(e){let t=new Du;t.content=this.JArrayToRuntimeObjList(e,!0);let n=e[e.length-1];if(n!=null){let e=new Map;for(let r in n)if(r==`#f`)t.countFlags=parseInt(n[r]);else if(r==`#n`)t.name=n[r].toString();else{let t=this.JTokenToRuntimeObject(n[r]),i=Y(t,Du);i&&(i.name=r),e.set(r,t)}t.namedOnlyContent=e}return t}static JObjectToChoice(e){let t=new Lu;return t.text=e.text.toString(),t.index=parseInt(e.index),t.sourcePath=e.originalChoicePath.toString(),t.originalThreadIndex=parseInt(e.originalThreadIndex),t.pathStringOnChoice=e.targetPath.toString(),t.tags=this.JArrayToTags(e),t.isInvisibleDefault=!!e.isInvisibleDefault,t}static JArrayToTags(e){return e.tags?e.tags:null}static WriteChoice(e,t){e.WriteObjectStart(),e.WriteProperty(`text`,t.text),e.WriteIntProperty(`index`,t.index),e.WriteProperty(`originalChoicePath`,t.sourcePath),e.WriteIntProperty(`originalThreadIndex`,t.originalThreadIndex),e.WriteProperty(`targetPath`,t.pathStringOnChoice),e.WriteProperty(`isInvisibleDefault`,t.isInvisibleDefault),this.WriteChoiceTags(e,t),e.WriteObjectEnd()}static WriteChoiceTags(e,t){if(t.tags&&t.tags.length>0){e.WritePropertyStart(`tags`),e.WriteArrayStart();for(let n of t.tags)e.Write(n);e.WriteArrayEnd(),e.WritePropertyEnd()}}static WriteInkList(e,t){let n=t.value;if(n===null)return X(`rawList`);e.WriteObjectStart(),e.WritePropertyStart(`list`),e.WriteObjectStart();for(let[t,r]of n){let n=pu.fromSerializedKey(t),i=r;if(n.itemName===null)return X(`item.itemName`);e.WritePropertyNameStart(),e.WritePropertyNameInner(n.originName?n.originName:`?`),e.WritePropertyNameInner(`.`),e.WritePropertyNameInner(n.itemName),e.WritePropertyNameEnd(),e.Write(i),e.WritePropertyEnd()}if(e.WriteObjectEnd(),e.WritePropertyEnd(),n.Count==0&&n.originNames!=null&&n.originNames.length>0){e.WritePropertyStart(`origins`),e.WriteArrayStart();for(let t of n.originNames)e.Write(t);e.WriteArrayEnd(),e.WritePropertyEnd()}e.WriteObjectEnd()}static ListDefinitionsToJToken(e){let t={};for(let n of e.lists){let e={};for(let[t,r]of n.items){let n=pu.fromSerializedKey(t);if(n.itemName===null)return X(`item.itemName`);e[n.itemName]=r}t[n.name]=e}return t}static JTokenToListDefinitions(e){let t=e,n=[];for(let e in t)if(t.hasOwnProperty(e)){let r=e.toString(),i=t[e],a=new Map;for(let n in i)if(t.hasOwnProperty(e)){let e=i[n];a.set(n,parseInt(e))}let o=new Ru(r,a);n.push(o)}return new zu(n)}};Bu._controlCommandNames=(()=>{let e=[];e[Z.CommandType.EvalStart]=`ev`,e[Z.CommandType.EvalOutput]=`out`,e[Z.CommandType.EvalEnd]=`/ev`,e[Z.CommandType.Duplicate]=`du`,e[Z.CommandType.PopEvaluatedValue]=`pop`,e[Z.CommandType.PopFunction]=`~ret`,e[Z.CommandType.PopTunnel]=`->->`,e[Z.CommandType.BeginString]=`str`,e[Z.CommandType.EndString]=`/str`,e[Z.CommandType.NoOp]=`nop`,e[Z.CommandType.ChoiceCount]=`choiceCnt`,e[Z.CommandType.Turns]=`turn`,e[Z.CommandType.TurnsSince]=`turns`,e[Z.CommandType.ReadCount]=`readc`,e[Z.CommandType.Random]=`rnd`,e[Z.CommandType.SeedRandom]=`srnd`,e[Z.CommandType.VisitIndex]=`visit`,e[Z.CommandType.SequenceShuffleIndex]=`seq`,e[Z.CommandType.StartThread]=`thread`,e[Z.CommandType.Done]=`done`,e[Z.CommandType.End]=`end`,e[Z.CommandType.ListFromInt]=`listInt`,e[Z.CommandType.ListRange]=`range`,e[Z.CommandType.ListRandom]=`lrnd`,e[Z.CommandType.BeginTag]=`#`,e[Z.CommandType.EndTag]=`/#`;for(let t=0;t<Z.CommandType.TOTAL_VALUES;++t)if(e[t]==null)throw Error(`Control command not accounted for in serialisation`);return e})();var Vu=class e{get elements(){return this.callStack}get depth(){return this.elements.length}get currentElement(){let e=this._threads[this._threads.length-1].callstack;return e[e.length-1]}get currentElementIndex(){return this.callStack.length-1}get currentThread(){return this._threads[this._threads.length-1]}set currentThread(e){nu.Assert(this._threads.length==1,`Shouldn't be directly setting the current thread when we have a stack of them`),this._threads.length=0,this._threads.push(e)}get canPop(){return this.callStack.length>1}constructor(){if(this._threadCounter=0,this._startOfRoot=ku.Null,arguments[0]instanceof Yu){let e=arguments[0];this._startOfRoot=ku.StartOf(e.rootContentContainer),this.Reset()}else{let e=arguments[0];this._threads=[];for(let t of e._threads)this._threads.push(t.Copy());this._threadCounter=e._threadCounter,this._startOfRoot=e._startOfRoot.copy()}}Reset(){this._threads=[],this._threads.push(new e.Thread),this._threads[0].callstack.push(new e.Element(ru.Tunnel,this._startOfRoot))}SetJsonToken(t,n){this._threads.length=0;let r=t.threads;for(let t of r){let r=t,i=new e.Thread(r,n);this._threads.push(i)}this._threadCounter=parseInt(t.threadCounter),this._startOfRoot=ku.StartOf(n.rootContentContainer)}WriteJson(e){e.WriteObject((e=>{e.WritePropertyStart(`threads`),e.WriteArrayStart();for(let t of this._threads)t.WriteJson(e);e.WriteArrayEnd(),e.WritePropertyEnd(),e.WritePropertyStart(`threadCounter`),e.WriteInt(this._threadCounter),e.WritePropertyEnd()}))}PushThread(){let e=this.currentThread.Copy();this._threadCounter++,e.threadIndex=this._threadCounter,this._threads.push(e)}ForkThread(){let e=this.currentThread.Copy();return this._threadCounter++,e.threadIndex=this._threadCounter,e}PopThread(){if(!this.canPopThread)throw Error(`Can't pop thread`);this._threads.splice(this._threads.indexOf(this.currentThread),1)}get canPopThread(){return this._threads.length>1&&!this.elementIsEvaluateFromGame}get elementIsEvaluateFromGame(){return this.currentElement.type==ru.FunctionEvaluationFromGame}Push(t){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,r=arguments.length>2&&arguments[2]!==void 0?arguments[2]:0,i=new e.Element(t,this.currentElement.currentPointer,!1);i.evaluationStackHeightWhenPushed=n,i.functionStartInOutputStream=r,this.callStack.push(i)}CanPop(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;return!!this.canPop&&(e==null||this.currentElement.type==e)}Pop(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;if(!this.CanPop(e))throw Error(`Mismatched push/pop in Callstack`);this.callStack.pop()}GetTemporaryVariableWithName(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1;t==-1&&(t=this.currentElementIndex+1);let n=gu(this.callStack[t-1].temporaryVariables,e,null);return n.exists?n.result:null}SetTemporaryVariable(e,t,n){let r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:-1;r==-1&&(r=this.currentElementIndex+1);let i=this.callStack[r-1];if(!n&&!i.temporaryVariables.get(e))throw Error(`Could not find temporary variable to set: `+e);let a=gu(i.temporaryVariables,e,null);a.exists&&Tu.RetainListOriginsForAssignment(a.result,t),i.temporaryVariables.set(e,t)}ContextForVariableNamed(e){return this.currentElement.temporaryVariables.get(e)?this.currentElementIndex+1:0}ThreadWithIndex(e){let t=this._threads.filter((t=>{if(t.threadIndex==e)return t}));return t.length>0?t[0]:null}get callStack(){return this.currentThread.callstack}get callStackTrace(){let e=new fu;for(let t=0;t<this._threads.length;t++){let n=this._threads[t],r=t==this._threads.length-1;e.AppendFormat(`=== THREAD {0}/{1} {2}===
`,t+1,this._threads.length,r?`(current) `:``);for(let t=0;t<n.callstack.length;t++){n.callstack[t].type==ru.Function?e.Append(`  [FUNCTION] `):e.Append(`  [TUNNEL] `);let r=n.callstack[t].currentPointer;if(!r.isNull){if(e.Append(`<SOMEWHERE IN `),r.container===null)return X(`pointer.container`);e.Append(r.container.path.toString()),e.AppendLine(`>`)}}}return e.toString()}};(function(e){class t{constructor(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];this.evaluationStackHeightWhenPushed=0,this.functionStartInOutputStream=0,this.currentPointer=t.copy(),this.inExpressionEvaluation=n,this.temporaryVariables=new Map,this.type=e}Copy(){let e=new t(this.type,this.currentPointer,this.inExpressionEvaluation);return e.temporaryVariables=new Map(this.temporaryVariables),e.evaluationStackHeightWhenPushed=this.evaluationStackHeightWhenPushed,e.functionStartInOutputStream=this.functionStartInOutputStream,e}}e.Element=t;class n{constructor(){if(this.threadIndex=0,this.previousPointer=ku.Null,this.callstack=[],arguments[0]&&arguments[1]){let e=arguments[0],n=arguments[1];this.threadIndex=parseInt(e.threadIndex);let r=e.callstack;for(let e of r){let r,i=e,a=parseInt(i.type),o=ku.Null,s=i.cPath;if(s!==void 0){r=s.toString();let e=n.ContentAtPath(new tu(r));if(o.container=e.container,o.index=parseInt(i.idx),e.obj==null)throw Error(`When loading state, internal story location couldn't be found: `+r+`. Has the story changed since this save data was created?`);e.approximate&&(o.container===null?n.Warning(`When loading state, exact internal story location couldn't be found: '`+r+`' and it may not be recoverable. Has the story changed since this save data was created?`):n.Warning(`When loading state, exact internal story location couldn't be found: '`+r+`', so it was approximated to '`+o.container.path.toString()+`' to recover. Has the story changed since this save data was created?`))}let c=!!i.exp,l=new t(a,o,c),u=i.temp;u===void 0?l.temporaryVariables.clear():l.temporaryVariables=Bu.JObjectToDictionaryRuntimeObjs(u),this.callstack.push(l)}let i=e.previousContentObject;if(i!==void 0){let e=new tu(i.toString());this.previousPointer=n.PointerAtPath(e)}}}Copy(){let e=new n;e.threadIndex=this.threadIndex;for(let t of this.callstack)e.callstack.push(t.Copy());return e.previousPointer=this.previousPointer.copy(),e}WriteJson(e){e.WriteObjectStart(),e.WritePropertyStart(`callstack`),e.WriteArrayStart();for(let t of this.callstack){if(e.WriteObjectStart(),!t.currentPointer.isNull){if(t.currentPointer.container===null)return X(`el.currentPointer.container`);e.WriteProperty(`cPath`,t.currentPointer.container.path.componentsString),e.WriteIntProperty(`idx`,t.currentPointer.index)}e.WriteProperty(`exp`,t.inExpressionEvaluation),e.WriteIntProperty(`type`,t.type),t.temporaryVariables.size>0&&(e.WritePropertyStart(`temp`),Bu.WriteDictionaryRuntimeObjs(e,t.temporaryVariables),e.WritePropertyEnd()),e.WriteObjectEnd()}if(e.WriteArrayEnd(),e.WritePropertyEnd(),e.WriteIntProperty(`threadIndex`,this.threadIndex),!this.previousPointer.isNull){let t=this.previousPointer.Resolve();if(t===null)return X(`this.previousPointer.Resolve()`);e.WriteProperty(`previousContentObject`,t.path.toString())}e.WriteObjectEnd()}}e.Thread=n})(Vu||={});var Hu=class e extends class{}{variableChangedEvent(e,t){for(let n of this.variableChangedEventCallbacks)n(e,t)}StartVariableObservation(){this._batchObservingVariableChanges=!0,this._changedVariablesForBatchObs=new Set}CompleteVariableObservation(){this._batchObservingVariableChanges=!1;let e=new Map;if(this._changedVariablesForBatchObs!=null)for(let e of this._changedVariablesForBatchObs){let t=this._globalVariables.get(e);this.variableChangedEvent(e,t)}if(this.patch!=null)for(let t of this.patch.changedVariables){let n=this.patch.TryGetGlobal(t,null);n.exists&&e.set(t,n)}return this._changedVariablesForBatchObs=null,e}NotifyObservers(e){for(let[t,n]of e)this.variableChangedEvent(t,n)}get callStack(){return this._callStack}set callStack(e){this._callStack=e}$(e,t){if(t===void 0){let t=null;return this.patch!==null&&(t=this.patch.TryGetGlobal(e,null),t.exists)?t.result.valueObject:(t=this._globalVariables.get(e),t===void 0&&(t=this._defaultGlobalVariables.get(e)),t===void 0?null:t.valueObject)}{if(this._defaultGlobalVariables.get(e)===void 0)throw new hu(`Cannot assign to a variable (`+e+`) that hasn't been declared in the story`);let n=vu.Create(t);if(n==null)throw Error(t==null?`Cannot pass null to VariableState`:`Invalid value passed to VariableState: `+t.toString());this.SetGlobal(e,n)}}constructor(e,t){super(),this.variableChangedEventCallbacks=[],this.patch=null,this._defaultGlobalVariables=new Map,this._changedVariablesForBatchObs=new Set,this._batchObservingVariableChanges=!1,this._globalVariables=new Map,this._callStack=e,this._listDefsOrigin=t;try{return new Proxy(this,{get:(e,t)=>t in e?e[t]:e.$(t),set:(e,t,n)=>(t in e?e[t]=n:e.$(t,n),!0),ownKeys:e=>[...new Set([...e._defaultGlobalVariables.keys(),...e._globalVariables.keys()])],getOwnPropertyDescriptor:(e,t)=>({enumerable:!0,configurable:!0,value:e.$(t)})})}catch{}}ApplyPatch(){if(this.patch===null)return X(`this.patch`);for(let[e,t]of this.patch.globals)this._globalVariables.set(e,t);if(this._changedVariablesForBatchObs!==null)for(let e of this.patch.changedVariables)this._changedVariablesForBatchObs.add(e);this.patch=null}SetJsonToken(e){this._globalVariables.clear();for(let[t,n]of this._defaultGlobalVariables){let r=e[t];if(r!==void 0){let e=Bu.JTokenToRuntimeObject(r);if(e===null)return X(`tokenInkObject`);this._globalVariables.set(t,e)}else this._globalVariables.set(t,n)}}WriteJson(t){t.WriteObjectStart();for(let[n,r]of this._globalVariables){let i=n,a=r;if(e.dontSaveDefaultValues&&this._defaultGlobalVariables.has(i)){let e=this._defaultGlobalVariables.get(i);if(this.RuntimeObjectsEqual(a,e))continue}t.WritePropertyStart(i),Bu.WriteRuntimeObject(t,a),t.WritePropertyEnd()}t.WriteObjectEnd()}RuntimeObjectsEqual(e,t){if(e===null)return X(`obj1`);if(t===null)return X(`obj2`);if(e.constructor!==t.constructor)return!1;let n=Y(e,yu);if(n!==null)return n.value===au(t,yu).value;let r=Y(e,bu);if(r!==null)return r.value===au(t,bu).value;let i=Y(e,xu);if(i!==null)return i.value===au(t,xu).value;let a=Y(e,vu),o=Y(t,vu);if(a!==null&&o!==null)return cu(a.valueObject)&&cu(o.valueObject)?a.valueObject.Equals(o.valueObject):a.valueObject===o.valueObject;throw Error(`FastRoughDefinitelyEquals: Unsupported runtime object type: `+e.constructor.name)}GetVariableWithName(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:-1,n=this.GetRawVariableWithName(e,t),r=Y(n,wu);return r!==null&&(n=this.ValueAtVariablePointer(r)),n}TryGetDefaultVariableValue(e){let t=gu(this._defaultGlobalVariables,e,null);return t.exists?t.result:null}GlobalVariableExistsWithName(e){return this._globalVariables.has(e)||this._defaultGlobalVariables!==null&&this._defaultGlobalVariables.has(e)}GetRawVariableWithName(e,t){let n=null;if(t==0||t==-1){let t=null;if(this.patch!==null&&(t=this.patch.TryGetGlobal(e,null),t.exists)||(t=gu(this._globalVariables,e,null),t.exists)||this._defaultGlobalVariables!==null&&(t=gu(this._defaultGlobalVariables,e,null),t.exists))return t.result;if(this._listDefsOrigin===null)return X(`VariablesState._listDefsOrigin`);let n=this._listDefsOrigin.FindSingleItemListWithName(e);if(n)return n}return n=this._callStack.GetTemporaryVariableWithName(e,t),n}ValueAtVariablePointer(e){return this.GetVariableWithName(e.variableName,e.contextIndex)}Assign(e,t){let n=e.variableName;if(n===null)return X(`name`);let r=-1,i=!1;if(i=e.isNewDeclaration?e.isGlobal:this.GlobalVariableExistsWithName(n),e.isNewDeclaration){let e=Y(t,wu);e!==null&&(t=this.ResolveVariablePointer(e))}else{let e=null;do e=Y(this.GetRawVariableWithName(n,r),wu),e!=null&&(n=e.variableName,r=e.contextIndex,i=r==0);while(e!=null)}i?this.SetGlobal(n,t):this._callStack.SetTemporaryVariable(n,t,e.isNewDeclaration,r)}SnapshotDefaultGlobals(){this._defaultGlobalVariables=new Map(this._globalVariables)}RetainListOriginsForAssignment(e,t){let n=au(e,Tu),r=au(t,Tu);n.value&&r.value&&r.value.Count==0&&r.value.SetInitialOriginNames(n.value.originNames)}SetGlobal(e,t){let n=null;if(this.patch===null&&(n=gu(this._globalVariables,e,null)),this.patch!==null&&(n=this.patch.TryGetGlobal(e,null),n.exists||(n=gu(this._globalVariables,e,null))),Tu.RetainListOriginsForAssignment(n.result,t),e===null)return X(`variableName`);if(this.patch===null?this._globalVariables.set(e,t):this.patch.SetGlobal(e,t),this.variableChangedEvent!==null&&n!==null&&t!==n.result){if(this._batchObservingVariableChanges){if(this._changedVariablesForBatchObs===null)return X(`this._changedVariablesForBatchObs`);this.patch===null?this._changedVariablesForBatchObs!==null&&this._changedVariablesForBatchObs.add(e):this.patch.AddChangedVariable(e)}else this.variableChangedEvent(e,t)}}ResolveVariablePointer(e){let t=e.contextIndex;return t==-1&&(t=this.GetContextIndexOfVariableNamed(e.variableName)),Y(this.GetRawVariableWithName(e.variableName,t),wu)??new wu(e.variableName,t)}GetContextIndexOfVariableNamed(e){return this.GlobalVariableExistsWithName(e)?0:this._callStack.currentElementIndex}ObserveVariableChange(e){this.variableChangedEventCallbacks.push(e)}};Hu.dontSaveDefaultValues=!0;var Uu=class{constructor(e){this.seed=e%0x7fffffff,this.seed<=0&&(this.seed+=0x7ffffffe)}next(){return this.seed=48271*this.seed%0x7fffffff}nextFloat(){return(this.next()-1)/0x7ffffffe}},Wu=class{get globals(){return this._globals}get changedVariables(){return this._changedVariables}get visitCounts(){return this._visitCounts}get turnIndices(){return this._turnIndices}constructor(){if(this._changedVariables=new Set,this._visitCounts=new Map,this._turnIndices=new Map,arguments.length===1&&arguments[0]!==null){let e=arguments[0];this._globals=new Map(e._globals),this._changedVariables=new Set(e._changedVariables),this._visitCounts=new Map(e._visitCounts),this._turnIndices=new Map(e._turnIndices)}else this._globals=new Map,this._changedVariables=new Set,this._visitCounts=new Map,this._turnIndices=new Map}TryGetGlobal(e,t){return e!==null&&this._globals.has(e)?{result:this._globals.get(e),exists:!0}:{result:t,exists:!1}}SetGlobal(e,t){this._globals.set(e,t)}AddChangedVariable(e){return this._changedVariables.add(e)}TryGetVisitCount(e,t){return this._visitCounts.has(e)?{result:this._visitCounts.get(e),exists:!0}:{result:t,exists:!1}}SetVisitCount(e,t){this._visitCounts.set(e,t)}SetTurnIndex(e,t){this._turnIndices.set(e,t)}TryGetTurnIndex(e,t){return this._turnIndices.has(e)?{result:this._turnIndices.get(e),exists:!0}:{result:t,exists:!1}}},Gu=class e{static TextToDictionary(t){return new e.Reader(t).ToDictionary()}static TextToArray(t){return new e.Reader(t).ToArray()}};(function(e){e.Reader=class{constructor(e){if(JSON.parse(`0`,((e,t,n)=>n!=null))){let t=(e,t,n)=>Number.isInteger(t)&&n.source.endsWith(`.0`)?n.source+`f`:t;this._rootObject=JSON.parse(e,t)}else{let t=e.replace(/(,\s*)([0-9]+\.[0]+)([,]*)/g,`$1"$2f"$3`);this._rootObject=JSON.parse(t)}}ToDictionary(){return this._rootObject}ToArray(){return this._rootObject}};class t{constructor(){this._currentPropertyName=null,this._currentString=null,this._stateStack=[],this._collectionStack=[],this._propertyNameStack=[],this._jsonObject=null}WriteObject(e){this.WriteObjectStart(),e(this),this.WriteObjectEnd()}WriteObjectStart(){this.StartNewObject(!0);let t={};if(this.state===e.Writer.State.Property){this.Assert(this.currentCollection!==null),this.Assert(this.currentPropertyName!==null);let e=this._propertyNameStack.pop();this.currentCollection[e]=t,this._collectionStack.push(t)}else this.state===e.Writer.State.Array?(this.Assert(this.currentCollection!==null),this.currentCollection.push(t),this._collectionStack.push(t)):(this.Assert(this.state===e.Writer.State.None),this._jsonObject=t,this._collectionStack.push(t));this._stateStack.push(new e.Writer.StateElement(e.Writer.State.Object))}WriteObjectEnd(){this.Assert(this.state===e.Writer.State.Object),this._collectionStack.pop(),this._stateStack.pop()}WriteProperty(e,t){if(this.WritePropertyStart(e),arguments[1]instanceof Function)(0,arguments[1])(this);else{let e=arguments[1];this.Write(e)}this.WritePropertyEnd()}WriteIntProperty(e,t){this.WritePropertyStart(e),this.WriteInt(t),this.WritePropertyEnd()}WriteFloatProperty(e,t){this.WritePropertyStart(e),this.WriteFloat(t),this.WritePropertyEnd()}WritePropertyStart(t){this.Assert(this.state===e.Writer.State.Object),this._propertyNameStack.push(t),this.IncrementChildCount(),this._stateStack.push(new e.Writer.StateElement(e.Writer.State.Property))}WritePropertyEnd(){this.Assert(this.state===e.Writer.State.Property),this.Assert(this.childCount===1),this._stateStack.pop()}WritePropertyNameStart(){this.Assert(this.state===e.Writer.State.Object),this.IncrementChildCount(),this._currentPropertyName=``,this._stateStack.push(new e.Writer.StateElement(e.Writer.State.Property)),this._stateStack.push(new e.Writer.StateElement(e.Writer.State.PropertyName))}WritePropertyNameEnd(){this.Assert(this.state===e.Writer.State.PropertyName),this.Assert(this._currentPropertyName!==null),this._propertyNameStack.push(this._currentPropertyName),this._currentPropertyName=null,this._stateStack.pop()}WritePropertyNameInner(t){this.Assert(this.state===e.Writer.State.PropertyName),this.Assert(this._currentPropertyName!==null),this._currentPropertyName+=t}WriteArrayStart(){this.StartNewObject(!0);let t=[];if(this.state===e.Writer.State.Property){this.Assert(this.currentCollection!==null),this.Assert(this.currentPropertyName!==null);let e=this._propertyNameStack.pop();this.currentCollection[e]=t,this._collectionStack.push(t)}else this.state===e.Writer.State.Array?(this.Assert(this.currentCollection!==null),this.currentCollection.push(t),this._collectionStack.push(t)):(this.Assert(this.state===e.Writer.State.None),this._jsonObject=t,this._collectionStack.push(t));this._stateStack.push(new e.Writer.StateElement(e.Writer.State.Array))}WriteArrayEnd(){this.Assert(this.state===e.Writer.State.Array),this._collectionStack.pop(),this._stateStack.pop()}Write(e){e===null?console.error(`Warning: trying to write a null value`):(this.StartNewObject(!1),this._addToCurrentObject(e))}WriteBool(e){e!==null&&(this.StartNewObject(!1),this._addToCurrentObject(e))}WriteInt(e){e!==null&&(this.StartNewObject(!1),this._addToCurrentObject(Math.floor(e)))}WriteFloat(e){e!==null&&(this.StartNewObject(!1),e==1/0?this._addToCurrentObject(34e37):e==-1/0?this._addToCurrentObject(-34e37):isNaN(e)?this._addToCurrentObject(0):this._addToCurrentObject(e))}WriteNull(){this.StartNewObject(!1),this._addToCurrentObject(null)}WriteStringStart(){this.StartNewObject(!1),this._currentString=``,this._stateStack.push(new e.Writer.StateElement(e.Writer.State.String))}WriteStringEnd(){this.Assert(this.state==e.Writer.State.String),this._stateStack.pop(),this._addToCurrentObject(this._currentString),this._currentString=null}WriteStringInner(t){this.Assert(this.state===e.Writer.State.String),t===null?console.error(`Warning: trying to write a null string`):this._currentString+=t}toString(){return this._jsonObject===null?``:JSON.stringify(this._jsonObject)}StartNewObject(t){t?this.Assert(this.state===e.Writer.State.None||this.state===e.Writer.State.Property||this.state===e.Writer.State.Array):this.Assert(this.state===e.Writer.State.Property||this.state===e.Writer.State.Array),this.state===e.Writer.State.Property&&this.Assert(this.childCount===0),this.state!==e.Writer.State.Array&&this.state!==e.Writer.State.Property||this.IncrementChildCount()}get state(){return this._stateStack.length>0?this._stateStack[this._stateStack.length-1].type:e.Writer.State.None}get childCount(){return this._stateStack.length>0?this._stateStack[this._stateStack.length-1].childCount:0}get currentCollection(){return this._collectionStack.length>0?this._collectionStack[this._collectionStack.length-1]:null}get currentPropertyName(){return this._propertyNameStack.length>0?this._propertyNameStack[this._propertyNameStack.length-1]:null}IncrementChildCount(){this.Assert(this._stateStack.length>0);let e=this._stateStack.pop();e.childCount++,this._stateStack.push(e)}Assert(e){if(!e)throw Error(`Assert failed while writing JSON`)}_addToCurrentObject(t){this.Assert(this.currentCollection!==null),this.state===e.Writer.State.Array?(this.Assert(Array.isArray(this.currentCollection)),this.currentCollection.push(t)):this.state===e.Writer.State.Property&&(this.Assert(!Array.isArray(this.currentCollection)),this.Assert(this.currentPropertyName!==null),this.currentCollection[this.currentPropertyName]=t,this._propertyNameStack.pop())}}e.Writer=t,function(t){var n;(n=t.State||={})[n.None=0]=`None`,n[n.Object=1]=`Object`,n[n.Array=2]=`Array`,n[n.Property=3]=`Property`,n[n.PropertyName=4]=`PropertyName`,n[n.String=5]=`String`,t.StateElement=class{constructor(t){this.type=e.Writer.State.None,this.childCount=0,this.type=t}}}(t=e.Writer||={})})(Gu||={});var Ku=class{constructor(){let e=arguments[0],t=arguments[1];if(this.name=e,this.callStack=new Vu(t),arguments[2]){let e=arguments[2];this.callStack.SetJsonToken(e.callstack,t),this.outputStream=Bu.JArrayToRuntimeObjList(e.outputStream),this.currentChoices=Bu.JArrayToRuntimeObjList(e.currentChoices);let n=e.choiceThreads;n!==void 0&&this.LoadFlowChoiceThreads(n,t)}else this.outputStream=[],this.currentChoices=[]}WriteJson(e){e.WriteObjectStart(),e.WriteProperty(`callstack`,(e=>this.callStack.WriteJson(e))),e.WriteProperty(`outputStream`,(e=>Bu.WriteListRuntimeObjs(e,this.outputStream)));let t=!1;for(let n of this.currentChoices){if(n.threadAtGeneration===null)return X(`c.threadAtGeneration`);n.originalThreadIndex=n.threadAtGeneration.threadIndex,this.callStack.ThreadWithIndex(n.originalThreadIndex)===null&&(t||(t=!0,e.WritePropertyStart(`choiceThreads`),e.WriteObjectStart()),e.WritePropertyStart(n.originalThreadIndex),n.threadAtGeneration.WriteJson(e),e.WritePropertyEnd())}t&&(e.WriteObjectEnd(),e.WritePropertyEnd()),e.WriteProperty(`currentChoices`,(e=>{e.WriteArrayStart();for(let t of this.currentChoices)Bu.WriteChoice(e,t);e.WriteArrayEnd()})),e.WriteObjectEnd()}LoadFlowChoiceThreads(e,t){for(let n of this.currentChoices){let r=this.callStack.ThreadWithIndex(n.originalThreadIndex);if(r!==null)n.threadAtGeneration=r.Copy();else{let r=e[`${n.originalThreadIndex}`];n.threadAtGeneration=new Vu.Thread(r,t)}}}},qu=class e{ToJson(){let e=new Gu.Writer;return this.WriteJson(e),e.toString()}toJson(){let e=arguments.length>0&&arguments[0]!==void 0&&arguments[0];return this.ToJson(e)}LoadJson(e){let t=Gu.TextToDictionary(e);this.LoadJsonObj(t),this.onDidLoadState!==null&&this.onDidLoadState()}VisitCountAtPathString(e){let t;if(this._patch!==null){let n=this.story.ContentAtPath(new tu(e)).container;if(n===null)throw Error(`Content at path not found: `+e);if(t=this._patch.TryGetVisitCount(n,0),t.exists)return t.result}return t=gu(this._visitCounts,e,null),t.exists?t.result:0}VisitCountForContainer(e){if(e===null)return X(`container`);if(!e.visitsShouldBeCounted)return this.story.Error(`Read count for target (`+e.name+` - on `+e.debugMetadata+`) unknown. The story may need to be compiled with countAllVisits flag (-c).`),0;if(this._patch!==null){let t=this._patch.TryGetVisitCount(e,0);if(t.exists)return t.result}let t=e.path.toString(),n=gu(this._visitCounts,t,null);return n.exists?n.result:0}IncrementVisitCountForContainer(e){if(this._patch!==null){let t=this.VisitCountForContainer(e);t++,this._patch.SetVisitCount(e,t);return}let t=e.path.toString(),n=gu(this._visitCounts,t,null);n.exists?this._visitCounts.set(t,n.result+1):this._visitCounts.set(t,1)}RecordTurnIndexVisitToContainer(e){if(this._patch!==null)return void this._patch.SetTurnIndex(e,this.currentTurnIndex);let t=e.path.toString();this._turnIndices.set(t,this.currentTurnIndex)}TurnsSinceForContainer(e){if(e.turnIndexShouldBeCounted||this.story.Error(`TURNS_SINCE() for target (`+e.name+` - on `+e.debugMetadata+`) unknown. The story may need to be compiled with countAllVisits flag (-c).`),this._patch!==null){let t=this._patch.TryGetTurnIndex(e,0);if(t.exists)return this.currentTurnIndex-t.result}let t=e.path.toString(),n=gu(this._turnIndices,t,0);return n.exists?this.currentTurnIndex-n.result:-1}get callstackDepth(){return this.callStack.depth}get outputStream(){return this._currentFlow.outputStream}get currentChoices(){return this.canContinue?[]:this._currentFlow.currentChoices}get generatedChoices(){return this._currentFlow.currentChoices}get currentErrors(){return this._currentErrors}get currentWarnings(){return this._currentWarnings}get variablesState(){return this._variablesState}set variablesState(e){this._variablesState=e}get callStack(){return this._currentFlow.callStack}get evaluationStack(){return this._evaluationStack}get currentTurnIndex(){return this._currentTurnIndex}set currentTurnIndex(e){this._currentTurnIndex=e}get currentPathString(){let e=this.currentPointer;return e.isNull?null:e.path===null?X(`pointer.path`):e.path.toString()}get previousPathString(){let e=this.previousPointer;return e.isNull?null:e.path===null?X(`previousPointer.path`):e.path.toString()}get currentPointer(){return this.callStack.currentElement.currentPointer.copy()}set currentPointer(e){this.callStack.currentElement.currentPointer=e.copy()}get previousPointer(){return this.callStack.currentThread.previousPointer.copy()}set previousPointer(e){this.callStack.currentThread.previousPointer=e.copy()}get canContinue(){return!this.currentPointer.isNull&&!this.hasError}get hasError(){return this.currentErrors!=null&&this.currentErrors.length>0}get hasWarning(){return this.currentWarnings!=null&&this.currentWarnings.length>0}get currentText(){if(this._outputStreamTextDirty){let e=new fu,t=!1;for(let n of this.outputStream){let r=Y(n,Su);if(t||r===null){let e=Y(n,Z);e!==null&&(e.commandType==Z.CommandType.BeginTag?t=!0:e.commandType==Z.CommandType.EndTag&&(t=!1))}else e.Append(r.value)}this._currentText=this.CleanOutputWhitespace(e.toString()),this._outputStreamTextDirty=!1}return this._currentText}CleanOutputWhitespace(e){let t=new fu,n=-1,r=0;for(let i=0;i<e.length;i++){let a=e.charAt(i),o=a==` `||a==`	`;o&&n==-1&&(n=i),o||(a!=`
`&&n>0&&n!=r&&t.Append(` `),n=-1),a==`
`&&(r=i+1),o||t.Append(a)}return t.toString()}get currentTags(){if(this._outputStreamTagsDirty){this._currentTags=[];let e=!1,t=new fu;for(let n of this.outputStream){let r=Y(n,Z);if(r!=null){if(r.commandType==Z.CommandType.BeginTag){if(e&&t.Length>0){let e=this.CleanOutputWhitespace(t.toString());this._currentTags.push(e),t.Clear()}e=!0}else if(r.commandType==Z.CommandType.EndTag){if(t.Length>0){let e=this.CleanOutputWhitespace(t.toString());this._currentTags.push(e),t.Clear()}e=!1}}else if(e){let e=Y(n,Su);e!==null&&t.Append(e.value)}else{let e=Y(n,Iu);e!=null&&e.text!=null&&e.text.length>0&&this._currentTags.push(e.text)}}if(t.Length>0){let e=this.CleanOutputWhitespace(t.toString());this._currentTags.push(e),t.Clear()}this._outputStreamTagsDirty=!1}return this._currentTags}get currentFlowName(){return this._currentFlow.name}get currentFlowIsDefaultFlow(){return this._currentFlow.name==this.kDefaultFlowName}get aliveFlowNames(){if(this._aliveFlowNamesDirty){if(this._aliveFlowNames=[],this._namedFlows!=null)for(let e of this._namedFlows.keys())e!=this.kDefaultFlowName&&this._aliveFlowNames.push(e);this._aliveFlowNamesDirty=!1}return this._aliveFlowNames}get inExpressionEvaluation(){return this.callStack.currentElement.inExpressionEvaluation}set inExpressionEvaluation(e){this.callStack.currentElement.inExpressionEvaluation=e}constructor(e){this.kInkSaveStateVersion=10,this.kMinCompatibleLoadVersion=8,this.onDidLoadState=null,this._currentErrors=null,this._currentWarnings=null,this.divertedPointer=ku.Null,this._currentTurnIndex=0,this.storySeed=0,this.previousRandom=0,this.didSafeExit=!1,this._currentText=null,this._currentTags=null,this._outputStreamTextDirty=!0,this._outputStreamTagsDirty=!0,this._patch=null,this._aliveFlowNames=null,this._namedFlows=null,this.kDefaultFlowName=`DEFAULT_FLOW`,this._aliveFlowNamesDirty=!0,this.story=e,this._currentFlow=new Ku(this.kDefaultFlowName,e),this.OutputStreamDirty(),this._aliveFlowNamesDirty=!0,this._evaluationStack=[],this._variablesState=new Hu(this.callStack,e.listDefinitions),this._visitCounts=new Map,this._turnIndices=new Map,this.currentTurnIndex=-1;let t=new Date().getTime();this.storySeed=new Uu(t).next()%100,this.previousRandom=0,this.GoToStart()}GoToStart(){this.callStack.currentElement.currentPointer=ku.StartOf(this.story.mainContentContainer)}SwitchFlow_Internal(e){if(e===null)throw Error(`Must pass a non-null string to Story.SwitchFlow`);if(this._namedFlows===null&&(this._namedFlows=new Map,this._namedFlows.set(this.kDefaultFlowName,this._currentFlow)),e===this._currentFlow.name)return;let t,n=gu(this._namedFlows,e,null);n.exists?t=n.result:(t=new Ku(e,this.story),this._namedFlows.set(e,t),this._aliveFlowNamesDirty=!0),this._currentFlow=t,this.variablesState.callStack=this._currentFlow.callStack,this.OutputStreamDirty()}SwitchToDefaultFlow_Internal(){this._namedFlows!==null&&this.SwitchFlow_Internal(this.kDefaultFlowName)}RemoveFlow_Internal(e){if(e===null)throw Error(`Must pass a non-null string to Story.DestroyFlow`);if(e===this.kDefaultFlowName)throw Error(`Cannot destroy default flow`);if(this._currentFlow.name===e&&this.SwitchToDefaultFlow_Internal(),this._namedFlows===null)return X(`this._namedFlows`);this._namedFlows.delete(e),this._aliveFlowNamesDirty=!0}CopyAndStartPatching(t){let n=new e(this.story);if(n._patch=new Wu(this._patch),n._currentFlow.name=this._currentFlow.name,n._currentFlow.callStack=new Vu(this._currentFlow.callStack),n._currentFlow.outputStream.push(...this._currentFlow.outputStream),n.OutputStreamDirty(),t)for(let e of this._currentFlow.currentChoices)n._currentFlow.currentChoices.push(e.Clone());else n._currentFlow.currentChoices.push(...this._currentFlow.currentChoices);if(this._namedFlows!==null){n._namedFlows=new Map;for(let[e,t]of this._namedFlows)n._namedFlows.set(e,t),n._aliveFlowNamesDirty=!0;n._namedFlows.set(this._currentFlow.name,n._currentFlow)}return this.hasError&&(n._currentErrors=[],n._currentErrors.push(...this.currentErrors||[])),this.hasWarning&&(n._currentWarnings=[],n._currentWarnings.push(...this.currentWarnings||[])),n.variablesState=this.variablesState,n.variablesState.callStack=n.callStack,n.variablesState.patch=n._patch,n.evaluationStack.push(...this.evaluationStack),this.divertedPointer.isNull||(n.divertedPointer=this.divertedPointer.copy()),n.previousPointer=this.previousPointer.copy(),n._visitCounts=this._visitCounts,n._turnIndices=this._turnIndices,n.currentTurnIndex=this.currentTurnIndex,n.storySeed=this.storySeed,n.previousRandom=this.previousRandom,n.didSafeExit=this.didSafeExit,n}RestoreAfterPatch(){this.variablesState.callStack=this.callStack,this.variablesState.patch=this._patch}ApplyAnyPatch(){if(this._patch!==null){this.variablesState.ApplyPatch();for(let[e,t]of this._patch.visitCounts)this.ApplyCountChanges(e,t,!0);for(let[e,t]of this._patch.turnIndices)this.ApplyCountChanges(e,t,!1);this._patch=null}}ApplyCountChanges(e,t,n){(n?this._visitCounts:this._turnIndices).set(e.path.toString(),t)}WriteJson(e){if(e.WriteObjectStart(),e.WritePropertyStart(`flows`),e.WriteObjectStart(),this._namedFlows!==null)for(let[t,n]of this._namedFlows)e.WriteProperty(t,(e=>n.WriteJson(e)));else e.WriteProperty(this._currentFlow.name,(e=>this._currentFlow.WriteJson(e)));if(e.WriteObjectEnd(),e.WritePropertyEnd(),e.WriteProperty(`currentFlowName`,this._currentFlow.name),e.WriteProperty(`variablesState`,(e=>this.variablesState.WriteJson(e))),e.WriteProperty(`evalStack`,(e=>Bu.WriteListRuntimeObjs(e,this.evaluationStack))),!this.divertedPointer.isNull){if(this.divertedPointer.path===null)return X(`divertedPointer`);e.WriteProperty(`currentDivertTarget`,this.divertedPointer.path.componentsString)}e.WriteProperty(`visitCounts`,(e=>Bu.WriteIntDictionary(e,this._visitCounts))),e.WriteProperty(`turnIndices`,(e=>Bu.WriteIntDictionary(e,this._turnIndices))),e.WriteIntProperty(`turnIdx`,this.currentTurnIndex),e.WriteIntProperty(`storySeed`,this.storySeed),e.WriteIntProperty(`previousRandom`,this.previousRandom),e.WriteIntProperty(`inkSaveVersion`,this.kInkSaveStateVersion),e.WriteIntProperty(`inkFormatVersion`,Yu.inkVersionCurrent),e.WriteObjectEnd()}LoadJsonObj(e){let t=e,n=t.inkSaveVersion;if(n==null)throw Error(`ink save format incorrect, can't load.`);if(parseInt(n)<this.kMinCompatibleLoadVersion)throw Error(`Ink save format isn't compatible with the current version (saw '`+n+`', but minimum is `+this.kMinCompatibleLoadVersion+`), so can't load.`);let r=t.flows;if(r!=null){let e=r;Object.keys(e).length===1?this._namedFlows=null:this._namedFlows===null?this._namedFlows=new Map:this._namedFlows.clear();let n=Object.entries(e);for(let[t,r]of n){let n=t,i=r,a=new Ku(n,this.story,i);if(Object.keys(e).length===1)this._currentFlow=new Ku(n,this.story,i);else{if(this._namedFlows===null)return X(`this._namedFlows`);this._namedFlows.set(n,a)}}if(this._namedFlows!=null&&this._namedFlows.size>1){let e=t.currentFlowName;this._currentFlow=this._namedFlows.get(e)}}else{this._namedFlows=null,this._currentFlow.name=this.kDefaultFlowName,this._currentFlow.callStack.SetJsonToken(t.callstackThreads,this.story),this._currentFlow.outputStream=Bu.JArrayToRuntimeObjList(t.outputStream),this._currentFlow.currentChoices=Bu.JArrayToRuntimeObjList(t.currentChoices);let e=t.choiceThreads;this._currentFlow.LoadFlowChoiceThreads(e,this.story)}this.OutputStreamDirty(),this._aliveFlowNamesDirty=!0,this.variablesState.SetJsonToken(t.variablesState),this.variablesState.callStack=this._currentFlow.callStack,this._evaluationStack=Bu.JArrayToRuntimeObjList(t.evalStack);let i=t.currentDivertTarget;if(i!=null){let e=new tu(i.toString());this.divertedPointer=this.story.PointerAtPath(e)}this._visitCounts=Bu.JObjectToIntDictionary(t.visitCounts),this._turnIndices=Bu.JObjectToIntDictionary(t.turnIndices),this.currentTurnIndex=parseInt(t.turnIdx),this.storySeed=parseInt(t.storySeed),this.previousRandom=parseInt(t.previousRandom)}ResetErrors(){this._currentErrors=null,this._currentWarnings=null}ResetOutput(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;this.outputStream.length=0,e!==null&&this.outputStream.push(...e),this.OutputStreamDirty()}PushToOutputStream(e){let t=Y(e,Su);if(t!==null){let e=this.TrySplittingHeadTailWhitespace(t);if(e!==null){for(let t of e)this.PushToOutputStreamIndividual(t);this.OutputStreamDirty();return}}this.PushToOutputStreamIndividual(e),this.OutputStreamDirty()}PopFromOutputStream(e){this.outputStream.splice(this.outputStream.length-e,e),this.OutputStreamDirty()}TrySplittingHeadTailWhitespace(e){let t=e.value;if(t===null)return X(`single.value`);let n=-1,r=-1;for(let e=0;e<t.length;e++){let i=t[e];if(i!=`
`){if(i==` `||i==`	`)continue;break}n==-1&&(n=e),r=e}let i=-1,a=-1;for(let e=t.length-1;e>=0;e--){let n=t[e];if(n!=`
`){if(n==` `||n==`	`)continue;break}i==-1&&(i=e),a=e}if(n==-1&&i==-1)return null;let o=[],s=0,c=t.length;if(n!=-1){if(n>0){let e=new Su(t.substring(0,n));o.push(e)}o.push(new Su(`
`)),s=r+1}if(i!=-1&&(c=a),c>s){let e=t.substring(s,c);o.push(new Su(e))}if(i!=-1&&a>r&&(o.push(new Su(`
`)),i<t.length-1)){let e=t.length-i-1,n=new Su(t.substring(i+1,i+1+e));o.push(n)}return o}PushToOutputStreamIndividual(e){let t=Y(e,Ou),n=Y(e,Su),r=!0;if(t)this.TrimNewlinesFromOutputStream(),r=!0;else if(n){let e=-1,t=this.callStack.currentElement;t.type==ru.Function&&(e=t.functionStartInOutputStream);let i=-1;for(let t=this.outputStream.length-1;t>=0;t--){let n=this.outputStream[t],r=n instanceof Z?n:null;if((n instanceof Ou?n:null)!=null){i=t;break}if(r!=null&&r.commandType==Z.CommandType.BeginString){t>=e&&(e=-1);break}}let a=-1;if(a=i!=-1&&e!=-1?Math.min(e,i):i==-1?e:i,a!=-1){if(n.isNewline)r=!1;else if(n.isNonWhitespace&&(i>-1&&this.RemoveExistingGlue(),e>-1)){let e=this.callStack.elements;for(let t=e.length-1;t>=0;t--){let n=e[t];if(n.type!=ru.Function)break;n.functionStartInOutputStream=-1}}}else n.isNewline&&(!this.outputStreamEndsInNewline&&this.outputStreamContainsContent||(r=!1))}if(r){if(e===null)return X(`obj`);this.outputStream.push(e),this.OutputStreamDirty()}}TrimNewlinesFromOutputStream(){let e=-1,t=this.outputStream.length-1;for(;t>=0;){let n=this.outputStream[t],r=Y(n,Z),i=Y(n,Su);if(r!=null||i!=null&&i.isNonWhitespace)break;i!=null&&i.isNewline&&(e=t),t--}if(e>=0)for(t=e;t<this.outputStream.length;)Y(this.outputStream[t],Su)?this.outputStream.splice(t,1):t++;this.OutputStreamDirty()}RemoveExistingGlue(){for(let e=this.outputStream.length-1;e>=0;e--){let t=this.outputStream[e];if(t instanceof Ou)this.outputStream.splice(e,1);else if(t instanceof Z)break}this.OutputStreamDirty()}get outputStreamEndsInNewline(){if(this.outputStream.length>0)for(let e=this.outputStream.length-1;e>=0&&!(this.outputStream[e]instanceof Z);e--){let t=this.outputStream[e];if(t instanceof Su){if(t.isNewline)return!0;if(t.isNonWhitespace)break}}return!1}get outputStreamContainsContent(){for(let e of this.outputStream)if(e instanceof Su)return!0;return!1}get inStringEvaluation(){for(let e=this.outputStream.length-1;e>=0;e--){let t=Y(this.outputStream[e],Z);if(t instanceof Z&&t.commandType==Z.CommandType.BeginString)return!0}return!1}PushEvaluationStack(e){let t=Y(e,Tu);if(t){let e=t.value;if(e===null)return X(`rawList`);if(e.originNames!=null){e.origins||=[],e.origins.length=0;for(let t of e.originNames){if(this.story.listDefinitions===null)return X(`StoryState.story.listDefinitions`);let n=this.story.listDefinitions.TryListGetDefinition(t,null);if(n.result===null)return X(`StoryState def.result`);e.origins.indexOf(n.result)<0&&e.origins.push(n.result)}}}if(e===null)return X(`obj`);this.evaluationStack.push(e)}PopEvaluationStack(e){if(e===void 0)return su(this.evaluationStack.pop());if(e>this.evaluationStack.length)throw Error(`trying to pop too many objects`);return su(this.evaluationStack.splice(this.evaluationStack.length-e,e))}PeekEvaluationStack(){return this.evaluationStack[this.evaluationStack.length-1]}ForceEnd(){this.callStack.Reset(),this._currentFlow.currentChoices.length=0,this.currentPointer=ku.Null,this.previousPointer=ku.Null,this.didSafeExit=!0}TrimWhitespaceFromFunctionEnd(){nu.Assert(this.callStack.currentElement.type==ru.Function);let e=this.callStack.currentElement.functionStartInOutputStream;e==-1&&(e=0);for(let t=this.outputStream.length-1;t>=e;t--){let e=this.outputStream[t],n=Y(e,Su),r=Y(e,Z);if(n!=null){if(r||!n.isNewline&&!n.isInlineWhitespace)break;this.outputStream.splice(t,1),this.OutputStreamDirty()}}}PopCallStack(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:null;this.callStack.currentElement.type==ru.Function&&this.TrimWhitespaceFromFunctionEnd(),this.callStack.Pop(e)}SetChosenPath(e,t){this._currentFlow.currentChoices.length=0;let n=this.story.PointerAtPath(e);n.isNull||n.index!=-1||(n.index=0),this.currentPointer=n,t&&this.currentTurnIndex++}StartFunctionEvaluationFromGame(e,t){this.callStack.Push(ru.FunctionEvaluationFromGame,this.evaluationStack.length),this.callStack.currentElement.currentPointer=ku.StartOf(e),this.PassArgumentsToEvaluationStack(t)}PassArgumentsToEvaluationStack(e){if(e!==null)for(let t=0;t<e.length;t++){if(!(typeof e[t]==`number`||typeof e[t]==`string`||typeof e[t]==`boolean`||e[t]instanceof mu))throw Error(`ink arguments when calling EvaluateFunction / ChoosePathStringWithParameters must benumber, string, bool or InkList. Argument was `+(su(e[t])===null?`null`:e[t].constructor.name));this.PushEvaluationStack(vu.Create(e[t]))}}TryExitFunctionEvaluationFromGame(){return this.callStack.currentElement.type==ru.FunctionEvaluationFromGame&&(this.currentPointer=ku.Null,this.didSafeExit=!0,!0)}CompleteFunctionEvaluationFromGame(){if(this.callStack.currentElement.type!=ru.FunctionEvaluationFromGame)throw Error(`Expected external function evaluation to be complete. Stack trace: `+this.callStack.callStackTrace);let e=this.callStack.currentElement.evaluationStackHeightWhenPushed,t=null;for(;this.evaluationStack.length>e;){let e=this.PopEvaluationStack();t===null&&(t=e)}if(this.PopCallStack(ru.FunctionEvaluationFromGame),t){if(t instanceof Pu)return null;let e=au(t,vu);return e.valueType==J.DivertTarget?`-> `+e.valueObject.toString():e.valueObject}return null}AddError(e,t){t?(this._currentWarnings??=[],this._currentWarnings.push(e)):(this._currentErrors??=[],this._currentErrors.push(e))}OutputStreamDirty(){this._outputStreamTextDirty=!0,this._outputStreamTagsDirty=!0}},Ju=class{constructor(){this.startTime=void 0}get ElapsedMilliseconds(){return this.startTime===void 0?0:new Date().getTime()-this.startTime}Start(){this.startTime=new Date().getTime()}Stop(){this.startTime=void 0}};(function(e){e[e.Author=0]=`Author`,e[e.Warning=1]=`Warning`,e[e.Error=2]=`Error`})(iu||={}),Number.isInteger||(Number.isInteger=function(e){return typeof e==`number`&&isFinite(e)&&e>-0x20000000000000&&e<0x20000000000000&&Math.floor(e)===e});var Yu=class e extends du{get currentChoices(){let e=[];if(this._state===null)return X(`this._state`);for(let t of this._state.currentChoices)t.isInvisibleDefault||(t.index=e.length,e.push(t));return e}get currentText(){return this.IfAsyncWeCant(`call currentText since it's a work in progress`),this.state.currentText}get currentTags(){return this.IfAsyncWeCant(`call currentTags since it's a work in progress`),this.state.currentTags}get currentErrors(){return this.state.currentErrors}get currentWarnings(){return this.state.currentWarnings}get currentFlowName(){return this.state.currentFlowName}get currentFlowIsDefaultFlow(){return this.state.currentFlowIsDefaultFlow}get aliveFlowNames(){return this.state.aliveFlowNames}get hasError(){return this.state.hasError}get hasWarning(){return this.state.hasWarning}get variablesState(){return this.state.variablesState}get listDefinitions(){return this._listDefinitions}get state(){return this._state}StartProfiling(){}EndProfiling(){}constructor(){let t;super(),this.inkVersionMinimumCompatible=18,this.onError=null,this.onDidContinue=null,this.onMakeChoice=null,this.onEvaluateFunction=null,this.onCompleteEvaluateFunction=null,this.onChoosePathString=null,this._prevContainers=[],this.allowExternalFunctionFallbacks=!1,this._listDefinitions=null,this._variableObservers=null,this._hasValidatedExternals=!1,this._temporaryEvaluationContainer=null,this._asyncContinueActive=!1,this._stateSnapshotAtLastNewline=null,this._sawLookaheadUnsafeFunctionAfterNewline=!1,this._recursiveContinueCount=0,this._asyncSaving=!1,this._profiler=null;let n=null,r=null;if(arguments[0]instanceof Du)t=arguments[0],arguments[1]!==void 0&&(n=arguments[1]),this._mainContentContainer=t;else if(typeof arguments[0]==`string`){let e=arguments[0];r=Gu.TextToDictionary(e)}else r=arguments[0];if(n!=null&&(this._listDefinitions=new zu(n)),this._externals=new Map,r!==null){let t=r,n=t.inkVersion;if(n==null)throw Error(`ink version number not found. Are you sure it's a valid .ink.json file?`);let i=parseInt(n);if(i>e.inkVersionCurrent)throw Error(`Version of ink used to build story was newer than the current version of the engine`);if(i<this.inkVersionMinimumCompatible)throw Error(`Version of ink used to build story is too old to be loaded by this version of the engine`);i!=e.inkVersionCurrent&&console.warn(`WARNING: Version of ink ${e.inkVersionCurrent} used to build story doesn't match current version of engine (${i}). Non-critical, but recommend synchronising.`);let a,o=t.root;if(o==null)throw Error(`Root node for ink not found. Are you sure it's a valid .ink.json file?`);(a=t.listDefs)&&(this._listDefinitions=Bu.JTokenToListDefinitions(a)),this._mainContentContainer=au(Bu.JTokenToRuntimeObject(o),Du),this.ResetState()}}ToJson(t){let n=!1;if(t||=(n=!0,new Gu.Writer),t.WriteObjectStart(),t.WriteIntProperty(`inkVersion`,e.inkVersionCurrent),t.WriteProperty(`root`,(e=>Bu.WriteRuntimeContainer(e,this._mainContentContainer))),this._listDefinitions!=null){t.WritePropertyStart(`listDefs`),t.WriteObjectStart();for(let e of this._listDefinitions.lists){t.WritePropertyStart(e.name),t.WriteObjectStart();for(let[n,r]of e.items){let e=pu.fromSerializedKey(n),i=r;t.WriteIntProperty(e.itemName,i)}t.WriteObjectEnd(),t.WritePropertyEnd()}t.WriteObjectEnd(),t.WritePropertyEnd()}if(t.WriteObjectEnd(),n)return t.toString()}ResetState(){this.IfAsyncWeCant(`ResetState`),this._state=new qu(this),this._state.variablesState.ObserveVariableChange(this.VariableStateDidChangeEvent.bind(this)),this.ResetGlobals()}ResetErrors(){if(this._state===null)return X(`this._state`);this._state.ResetErrors()}ResetCallstack(){if(this.IfAsyncWeCant(`ResetCallstack`),this._state===null)return X(`this._state`);this._state.ForceEnd()}ResetGlobals(){if(this._mainContentContainer.namedContent.get(`global decl`)){let e=this.state.currentPointer.copy();this.ChoosePath(new tu(`global decl`),!1),this.ContinueInternal(),this.state.currentPointer=e}this.state.variablesState.SnapshotDefaultGlobals()}SwitchFlow(e){if(this.IfAsyncWeCant(`switch flow`),this._asyncSaving)throw Error(`Story is already in background saving mode, can't switch flow to `+e);this.state.SwitchFlow_Internal(e)}RemoveFlow(e){this.state.RemoveFlow_Internal(e)}SwitchToDefaultFlow(){this.state.SwitchToDefaultFlow_Internal()}Continue(){return this.ContinueAsync(0),this.currentText}get canContinue(){return this.state.canContinue}get asyncContinueComplete(){return!this._asyncContinueActive}ContinueAsync(e){this._hasValidatedExternals||this.ValidateExternalBindings(),this.ContinueInternal(e)}ContinueInternal(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;this._profiler!=null&&this._profiler.PreContinue();let t=e>0;if(this._recursiveContinueCount++,this._asyncContinueActive)this._asyncContinueActive&&!t&&(this._asyncContinueActive=!1);else{if(this._asyncContinueActive=t,!this.canContinue)throw Error(`Can't continue - should check canContinue before calling Continue`);this._state.didSafeExit=!1,this._state.ResetOutput(),this._recursiveContinueCount==1&&this._state.variablesState.StartVariableObservation()}let n=new Ju;n.Start();let r=!1;this._sawLookaheadUnsafeFunctionAfterNewline=!1;do{try{r=this.ContinueSingleStep()}catch(e){if(!(e instanceof hu))throw e;this.AddError(e.message,void 0,e.useEndLineNumber);break}if(r||this._asyncContinueActive&&n.ElapsedMilliseconds>e)break}while(this.canContinue);n.Stop();let i=null;if(!r&&this.canContinue||(this._stateSnapshotAtLastNewline!==null&&this.RestoreStateSnapshot(),this.canContinue||(this.state.callStack.canPopThread&&this.AddError(`Thread available to pop, threads should always be flat by the end of evaluation?`),this.state.generatedChoices.length!=0||this.state.didSafeExit||this._temporaryEvaluationContainer!=null||(this.state.callStack.CanPop(ru.Tunnel)?this.AddError(`unexpectedly reached end of content. Do you need a '->->' to return from a tunnel?`):this.state.callStack.CanPop(ru.Function)?this.AddError(`unexpectedly reached end of content. Do you need a '~ return'?`):this.state.callStack.canPop?this.AddError(`unexpectedly reached end of content for unknown reason. Please debug compiler!`):this.AddError(`ran out of content. Do you need a '-> DONE' or '-> END'?`))),this.state.didSafeExit=!1,this._sawLookaheadUnsafeFunctionAfterNewline=!1,this._recursiveContinueCount==1&&(i=this._state.variablesState.CompleteVariableObservation()),this._asyncContinueActive=!1,this.onDidContinue!==null&&this.onDidContinue()),this._recursiveContinueCount--,this._profiler!=null&&this._profiler.PostContinue(),this.state.hasError||this.state.hasWarning){if(this.onError===null){let e=new fu;throw e.Append(`Ink had `),this.state.hasError&&(e.Append(`${this.state.currentErrors.length}`),e.Append(this.state.currentErrors.length==1?` error`:` errors`),this.state.hasWarning&&e.Append(` and `)),this.state.hasWarning&&(e.Append(`${this.state.currentWarnings.length}`),e.Append(this.state.currentWarnings.length==1?` warning`:` warnings`),this.state.hasWarning&&e.Append(` and `)),e.Append(`. It is strongly suggested that you assign an error handler to story.onError. The first issue was: `),e.Append(this.state.hasError?this.state.currentErrors[0]:this.state.currentWarnings[0]),new hu(e.toString())}if(this.state.hasError)for(let e of this.state.currentErrors)this.onError(e,iu.Error);if(this.state.hasWarning)for(let e of this.state.currentWarnings)this.onError(e,iu.Warning);this.ResetErrors()}i!=null&&Object.keys(i).length>0&&this._state.variablesState.NotifyObservers(i)}ContinueSingleStep(){if(this._profiler!=null&&this._profiler.PreStep(),this.Step(),this._profiler!=null&&this._profiler.PostStep(),this.canContinue||this.state.callStack.elementIsEvaluateFromGame||this.TryFollowDefaultInvisibleChoice(),this._profiler!=null&&this._profiler.PreSnapshot(),!this.state.inStringEvaluation){if(this._stateSnapshotAtLastNewline!==null){if(this._stateSnapshotAtLastNewline.currentTags===null)return X(`this._stateAtLastNewline.currentTags`);if(this.state.currentTags===null)return X(`this.state.currentTags`);let t=this.CalculateNewlineOutputStateChange(this._stateSnapshotAtLastNewline.currentText,this.state.currentText,this._stateSnapshotAtLastNewline.currentTags.length,this.state.currentTags.length);if(t==e.OutputStateChange.ExtendedBeyondNewline||this._sawLookaheadUnsafeFunctionAfterNewline)return this.RestoreStateSnapshot(),!0;t==e.OutputStateChange.NewlineRemoved&&this.DiscardSnapshot()}this.state.outputStreamEndsInNewline&&(this.canContinue?this._stateSnapshotAtLastNewline??this.StateSnapshot():this.DiscardSnapshot())}return this._profiler!=null&&this._profiler.PostSnapshot(),!1}CalculateNewlineOutputStateChange(t,n,r,i){if(t===null)return X(`prevText`);if(n===null)return X(`currText`);let a=n.length>=t.length&&t.length>0&&n.charAt(t.length-1)==`
`;if(r==i&&t.length==n.length&&a)return e.OutputStateChange.NoChange;if(!a)return e.OutputStateChange.NewlineRemoved;if(i>r)return e.OutputStateChange.ExtendedBeyondNewline;for(let r=t.length;r<n.length;r++){let t=n.charAt(r);if(t!=` `&&t!=`	`)return e.OutputStateChange.ExtendedBeyondNewline}return e.OutputStateChange.NoChange}ContinueMaximally(){this.IfAsyncWeCant(`ContinueMaximally`);let e=new fu;for(;this.canContinue;)e.Append(this.Continue());return e.toString()}ContentAtPath(e){return this.mainContentContainer.ContentAtPath(e)}KnotContainerWithName(e){let t=this.mainContentContainer.namedContent.get(e);return t instanceof Du?t:null}PointerAtPath(e){if(e.length==0)return ku.Null;let t=new ku,n=e.length,r=null;return e.lastComponent===null?X(`path.lastComponent`):(e.lastComponent.isIndex?(n=e.length-1,r=this.mainContentContainer.ContentAtPath(e,void 0,n),t.container=r.container,t.index=e.lastComponent.index):(r=this.mainContentContainer.ContentAtPath(e),t.container=r.container,t.index=-1),r.obj==null||r.obj==this.mainContentContainer&&n>0?this.Error(`Failed to find content at path '`+e+`', and no approximation of it was possible.`):r.approximate&&this.Warning(`Failed to find content at path '`+e+`', so it was approximated to: '`+r.obj.path+`'.`),t)}StateSnapshot(){this._stateSnapshotAtLastNewline=this._state,this._state=this._state.CopyAndStartPatching(!1)}RestoreStateSnapshot(){this._stateSnapshotAtLastNewline===null&&X(`_stateSnapshotAtLastNewline`),this._stateSnapshotAtLastNewline.RestoreAfterPatch(),this._state=this._stateSnapshotAtLastNewline,this._stateSnapshotAtLastNewline=null,this._asyncSaving||this._state.ApplyAnyPatch()}DiscardSnapshot(){this._asyncSaving||this._state.ApplyAnyPatch(),this._stateSnapshotAtLastNewline=null}CopyStateForBackgroundThreadSave(){if(this.IfAsyncWeCant(`start saving on a background thread`),this._asyncSaving)throw Error(`Story is already in background saving mode, can't call CopyStateForBackgroundThreadSave again!`);let e=this._state;return this._state=this._state.CopyAndStartPatching(!0),this._asyncSaving=!0,e}BackgroundSaveComplete(){this._stateSnapshotAtLastNewline===null&&this._state.ApplyAnyPatch(),this._asyncSaving=!1}Step(){let e=!0,t=this.state.currentPointer.copy();if(t.isNull)return;let n=Y(t.Resolve(),Du);for(;n&&(this.VisitContainer(n,!0),n.content.length!=0);)t=ku.StartOf(n),n=Y(t.Resolve(),Du);this.state.currentPointer=t.copy(),this._profiler!=null&&this._profiler.Step(this.state.callStack);let r=t.Resolve(),i=this.PerformLogicAndFlowControl(r);if(this.state.currentPointer.isNull)return;i&&(e=!1);let a=Y(r,ju);if(a){let t=this.ProcessChoice(a);t&&this.state.generatedChoices.push(t),r=null,e=!1}if(r instanceof Du&&(e=!1),e){let e=Y(r,wu);if(e&&e.contextIndex==-1){let t=this.state.callStack.ContextForVariableNamed(e.variableName);r=new wu(e.variableName,t)}this.state.inExpressionEvaluation?this.state.PushEvaluationStack(r):this.state.PushToOutputStream(r)}this.NextContent();let o=Y(r,Z);o&&o.commandType==Z.CommandType.StartThread&&this.state.callStack.PushThread()}VisitContainer(e,t){e.countingAtStartOnly&&!t||(e.visitsShouldBeCounted&&this.state.IncrementVisitCountForContainer(e),e.turnIndexShouldBeCounted&&this.state.RecordTurnIndexVisitToContainer(e))}VisitChangedContainersDueToDivert(){let e=this.state.previousPointer.copy(),t=this.state.currentPointer.copy();if(t.isNull||t.index==-1)return;if(this._prevContainers.length=0,!e.isNull){let t=Y(e.Resolve(),Du)||Y(e.container,Du);for(;t;)this._prevContainers.push(t),t=Y(t.parent,Du)}let n=t.Resolve();if(n==null)return;let r=Y(n.parent,Du),i=!0;for(;r&&(this._prevContainers.indexOf(r)<0||r.countingAtStartOnly);){let e=r.content.length>0&&n==r.content[0]&&i;e||(i=!1),this.VisitContainer(r,e),n=r,r=Y(r.parent,Du)}}PopChoiceStringAndTags(e){let t=au(this.state.PopEvaluationStack(),Su);for(;this.state.evaluationStack.length>0&&Y(this.state.PeekEvaluationStack(),Iu)!=null;){let t=Y(this.state.PopEvaluationStack(),Iu);t&&e.push(t.text)}return t.value}ProcessChoice(e){let t=!0;if(e.hasCondition){let e=this.state.PopEvaluationStack();this.IsTruthy(e)||(t=!1)}let n=``,r=``,i=[];if(e.hasChoiceOnlyContent&&(r=this.PopChoiceStringAndTags(i)||``),e.hasStartContent&&(n=this.PopChoiceStringAndTags(i)||``),e.onceOnly&&this.state.VisitCountForContainer(e.choiceTarget)>0&&(t=!1),!t)return null;let a=new Lu;return a.targetPath=e.pathOnChoice,a.sourcePath=e.path.toString(),a.isInvisibleDefault=e.isInvisibleDefault,a.threadAtGeneration=this.state.callStack.ForkThread(),a.tags=i.reverse(),a.text=(n+r).replace(/^[ \t]+|[ \t]+$/g,``),a}IsTruthy(e){if(e instanceof vu){let t=e;if(t instanceof Cu){let e=t;return this.Error(`Shouldn't use a divert target (to `+e.targetPath+`) as a conditional value. Did you intend a function call 'likeThis()' or a read count check 'likeThis'? (no arrows)`),!1}return t.isTruthy}return!1}PerformLogicAndFlowControl(e){if(e==null)return!1;if(e instanceof Au){let t=e;if(t.isConditional){let e=this.state.PopEvaluationStack();if(!this.IsTruthy(e))return!0}if(t.hasVariableTarget){let e=t.variableDivertName,n=this.state.variablesState.GetVariableWithName(e);if(n==null)this.Error(`Tried to divert using a target from a variable that could not be found (`+e+`)`);else if(!(n instanceof Cu)){let t=Y(n,bu),r=`Tried to divert to a target from a variable, but the variable (`+e+`) didn't contain a divert target, it `;t instanceof bu&&t.value==0?r+=`was empty/null (the value 0).`:r+=`contained '`+n+`'.`,this.Error(r)}let r=au(n,Cu);this.state.divertedPointer=this.PointerAtPath(r.targetPath)}else{if(t.isExternal)return this.CallExternalFunction(t.targetPathString,t.externalArgs),!0;this.state.divertedPointer=t.targetPointer.copy()}return t.pushesToStack&&this.state.callStack.Push(t.stackPushType,void 0,this.state.outputStream.length),this.state.divertedPointer.isNull&&!t.isExternal&&(t&&t.debugMetadata&&t.debugMetadata.sourceName!=null?this.Error(`Divert target doesn't exist: `+t.debugMetadata.sourceName):this.Error(`Divert resolution failed: `+t)),!0}if(e instanceof Z){let t=e;switch(t.commandType){case Z.CommandType.EvalStart:this.Assert(!1===this.state.inExpressionEvaluation,`Already in expression evaluation?`),this.state.inExpressionEvaluation=!0;break;case Z.CommandType.EvalEnd:this.Assert(!0===this.state.inExpressionEvaluation,`Not in expression evaluation mode`),this.state.inExpressionEvaluation=!1;break;case Z.CommandType.EvalOutput:if(this.state.evaluationStack.length>0){let e=this.state.PopEvaluationStack();if(!(e instanceof Pu)){let t=new Su(e.toString());this.state.PushToOutputStream(t)}}break;case Z.CommandType.NoOp:break;case Z.CommandType.Duplicate:this.state.PushEvaluationStack(this.state.PeekEvaluationStack());break;case Z.CommandType.PopEvaluatedValue:this.state.PopEvaluationStack();break;case Z.CommandType.PopFunction:case Z.CommandType.PopTunnel:let e=t.commandType==Z.CommandType.PopFunction?ru.Function:ru.Tunnel,n=null;if(e==ru.Tunnel){let e=this.state.PopEvaluationStack();n=Y(e,Cu),n===null&&this.Assert(e instanceof Pu,`Expected void if ->-> doesn't override target`)}if(this.state.TryExitFunctionEvaluationFromGame())break;if(this.state.callStack.currentElement.type==e&&this.state.callStack.canPop)this.state.PopCallStack(),n&&(this.state.divertedPointer=this.PointerAtPath(n.targetPath));else{let t=new Map;t.set(ru.Function,`function return statement (~ return)`),t.set(ru.Tunnel,`tunnel onwards statement (->->)`);let n=t.get(this.state.callStack.currentElement.type);this.state.callStack.canPop||(n=`end of flow (-> END or choice)`);let r=`Found `+t.get(e)+`, when expected `+n;this.Error(r)}break;case Z.CommandType.BeginString:this.state.PushToOutputStream(t),this.Assert(!0===this.state.inExpressionEvaluation,`Expected to be in an expression when evaluating a string`),this.state.inExpressionEvaluation=!1;break;case Z.CommandType.BeginTag:this.state.PushToOutputStream(t);break;case Z.CommandType.EndTag:if(this.state.inStringEvaluation){let e=[],t=0;for(let n=this.state.outputStream.length-1;n>=0;--n){let r=this.state.outputStream[n];t++;let i=Y(r,Z);if(i!=null){if(i.commandType==Z.CommandType.BeginTag)break;this.Error(`Unexpected ControlCommand while extracting tag from choice`);break}r instanceof Su&&e.push(r)}this.state.PopFromOutputStream(t);let n=new fu;for(let t of e.reverse())n.Append(t.toString());let r=new Iu(this.state.CleanOutputWhitespace(n.toString()));this.state.PushEvaluationStack(r)}else this.state.PushToOutputStream(t);break;case Z.CommandType.EndString:{let e=[],t=[],n=0;for(let r=this.state.outputStream.length-1;r>=0;--r){let i=this.state.outputStream[r];n++;let a=Y(i,Z);if(a&&a.commandType==Z.CommandType.BeginString)break;i instanceof Iu&&t.push(i),i instanceof Su&&e.push(i)}this.state.PopFromOutputStream(n);for(let e of t)this.state.PushToOutputStream(e);e=e.reverse();let r=new fu;for(let t of e)r.Append(t.toString());this.state.inExpressionEvaluation=!0,this.state.PushEvaluationStack(new Su(r.toString()));break}case Z.CommandType.ChoiceCount:let r=this.state.generatedChoices.length;this.state.PushEvaluationStack(new bu(r));break;case Z.CommandType.Turns:this.state.PushEvaluationStack(new bu(this.state.currentTurnIndex+1));break;case Z.CommandType.TurnsSince:case Z.CommandType.ReadCount:let i=this.state.PopEvaluationStack();if(!(i instanceof Cu)){let e=``;i instanceof bu&&(e=`. Did you accidentally pass a read count ('knot_name') instead of a target ('-> knot_name')?`),this.Error(`TURNS_SINCE / READ_COUNT expected a divert target (knot, stitch, label name), but saw `+i+e);break}let a,o=au(i,Cu),s=Y(this.ContentAtPath(o.targetPath).correctObj,Du);s==null?(a=t.commandType==Z.CommandType.TurnsSince?-1:0,this.Warning(`Failed to find container for `+t.toString()+` lookup at `+o.targetPath.toString())):a=t.commandType==Z.CommandType.TurnsSince?this.state.TurnsSinceForContainer(s):this.state.VisitCountForContainer(s),this.state.PushEvaluationStack(new bu(a));break;case Z.CommandType.Random:{let e=Y(this.state.PopEvaluationStack(),bu),t=Y(this.state.PopEvaluationStack(),bu);if(t==null||t instanceof bu==0)return this.Error(`Invalid value for minimum parameter of RANDOM(min, max)`);if(e==null||e instanceof bu==0)return this.Error(`Invalid value for maximum parameter of RANDOM(min, max)`);if(e.value===null)return X(`maxInt.value`);if(t.value===null)return X(`minInt.value`);let n=e.value-t.value+1;(!isFinite(n)||n>2**53-1)&&(n=2**53-1,this.Error(`RANDOM was called with a range that exceeds the size that ink numbers can use.`)),n<=0&&this.Error(`RANDOM was called with minimum as `+t.value+` and maximum as `+e.value+`. The maximum must be larger`);let r=new Uu(this.state.storySeed+this.state.previousRandom).next(),i=r%n+t.value;this.state.PushEvaluationStack(new bu(i)),this.state.previousRandom=r;break}case Z.CommandType.SeedRandom:let c=Y(this.state.PopEvaluationStack(),bu);if(c==null||c instanceof bu==0)return this.Error(`Invalid value passed to SEED_RANDOM`);if(c.value===null)return X(`minInt.value`);this.state.storySeed=c.value,this.state.previousRandom=0,this.state.PushEvaluationStack(new Pu);break;case Z.CommandType.VisitIndex:let l=this.state.VisitCountForContainer(this.state.currentPointer.container)-1;this.state.PushEvaluationStack(new bu(l));break;case Z.CommandType.SequenceShuffleIndex:let u=this.NextSequenceShuffleIndex();this.state.PushEvaluationStack(new bu(u));break;case Z.CommandType.StartThread:break;case Z.CommandType.Done:this.state.callStack.canPopThread?this.state.callStack.PopThread():(this.state.didSafeExit=!0,this.state.currentPointer=ku.Null);break;case Z.CommandType.End:this.state.ForceEnd();break;case Z.CommandType.ListFromInt:let d=Y(this.state.PopEvaluationStack(),bu),f=au(this.state.PopEvaluationStack(),Su);if(d===null)throw new hu(`Passed non-integer when creating a list element from a numerical value.`);let p=null;if(this.listDefinitions===null)return X(`this.listDefinitions`);let m=this.listDefinitions.TryListGetDefinition(f.value,null);if(!m.exists)throw new hu(`Failed to find LIST called `+f.value);{if(d.value===null)return X(`minInt.value`);let e=m.result.TryGetItemWithValue(d.value,pu.Null);e.exists&&(p=new Tu(e.result,d.value))}p??=new Tu,this.state.PushEvaluationStack(p);break;case Z.CommandType.ListRange:let h=Y(this.state.PopEvaluationStack(),vu),g=Y(this.state.PopEvaluationStack(),vu),_=Y(this.state.PopEvaluationStack(),Tu);if(_===null||g===null||h===null)throw new hu(`Expected list, minimum and maximum for LIST_RANGE`);if(_.value===null)return X(`targetList.value`);let v=_.value.ListWithSubRange(g.valueObject,h.valueObject);this.state.PushEvaluationStack(new Tu(v));break;case Z.CommandType.ListRandom:{let e=this.state.PopEvaluationStack();if(e===null)throw new hu(`Expected list for LIST_RANDOM`);let t=e.value,n=null;if(t===null)throw X(`list`);if(t.Count==0)n=new mu;else{let e=new Uu(this.state.storySeed+this.state.previousRandom).next(),r=e%t.Count,i=t.entries();for(let e=0;e<=r-1;e++)i.next();let a=i.next().value,o={Key:pu.fromSerializedKey(a[0]),Value:a[1]};if(o.Key.originName===null)return X(`randomItem.Key.originName`);n=new mu(o.Key.originName,this),n.Add(o.Key,o.Value),this.state.previousRandom=e}this.state.PushEvaluationStack(new Tu(n));break}default:this.Error(`unhandled ControlCommand: `+t)}return!0}if(e instanceof Nu){let t=e,n=this.state.PopEvaluationStack();return this.state.variablesState.Assign(t,n),!0}if(e instanceof Mu){let t=e,n=null;if(t.pathForCount!=null){let e=t.containerForCount;n=new bu(this.state.VisitCountForContainer(e))}else n=this.state.variablesState.GetVariableWithName(t.name),n??=(this.Warning(`Variable not found: '`+t.name+`'. Using default value of 0 (false). This can happen with temporary variables if the declaration hasn't yet been hit. Globals are always given a default value on load if a value doesn't exist in the save state.`),new bu(0));return this.state.PushEvaluationStack(n),!0}if(e instanceof Fu){let t=e,n=this.state.PopEvaluationStack(t.numberOfParameters),r=t.Call(n);return this.state.PushEvaluationStack(r),!0}return!1}ChoosePathString(e){let t=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1],n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:[];if(this.IfAsyncWeCant(`call ChoosePathString right now`),this.onChoosePathString!==null&&this.onChoosePathString(e,n),t)this.ResetCallstack();else if(this.state.callStack.currentElement.type==ru.Function){let t=``,n=this.state.callStack.currentElement.currentPointer.container;throw n!=null&&(t=`(`+n.path.toString()+`) `),Error(`Story was running a function `+t+`when you called ChoosePathString(`+e+`) - this is almost certainly not not what you want! Full stack trace: 
`+this.state.callStack.callStackTrace)}this.state.PassArgumentsToEvaluationStack(n),this.ChoosePath(new tu(e))}IfAsyncWeCant(e){if(this._asyncContinueActive)throw Error(`Can't `+e+`. Story is in the middle of a ContinueAsync(). Make more ContinueAsync() calls or a single Continue() call beforehand.`)}ChoosePath(e){let t=!(arguments.length>1&&arguments[1]!==void 0)||arguments[1];this.state.SetChosenPath(e,t),this.VisitChangedContainersDueToDivert()}ChooseChoiceIndex(e){let t=this.currentChoices;this.Assert(e>=0&&e<t.length,`choice out of range`);let n=t[e];return this.onMakeChoice!==null&&this.onMakeChoice(n),n.threadAtGeneration===null?X(`choiceToChoose.threadAtGeneration`):n.targetPath===null?X(`choiceToChoose.targetPath`):(this.state.callStack.currentThread=n.threadAtGeneration,void this.ChoosePath(n.targetPath))}HasFunction(e){try{return this.KnotContainerWithName(e)!=null}catch{return!1}}EvaluateFunction(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:[],n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];if(this.onEvaluateFunction!==null&&this.onEvaluateFunction(e,t),this.IfAsyncWeCant(`evaluate a function`),e==null)throw Error(`Function is null`);if(e==``||e.trim()==``)throw Error(`Function is empty or white space.`);let r=this.KnotContainerWithName(e);if(r==null)throw Error(`Function doesn't exist: '`+e+`'`);let i=[];i.push(...this.state.outputStream),this._state.ResetOutput(),this.state.StartFunctionEvaluationFromGame(r,t);let a=new fu;for(;this.canContinue;)a.Append(this.Continue());let o=a.toString();this._state.ResetOutput(i);let s=this.state.CompleteFunctionEvaluationFromGame();return this.onCompleteEvaluateFunction!=null&&this.onCompleteEvaluateFunction(e,t,o,s),n?{returned:s,output:o}:s}EvaluateExpression(e){let t=this.state.callStack.elements.length;this.state.callStack.Push(ru.Tunnel),this._temporaryEvaluationContainer=e,this.state.GoToStart();let n=this.state.evaluationStack.length;return this.Continue(),this._temporaryEvaluationContainer=null,this.state.callStack.elements.length>t&&this.state.PopCallStack(),this.state.evaluationStack.length>n?this.state.PopEvaluationStack():null}CallExternalFunction(e,t){if(e===null)return X(`funcName`);let n=this._externals.get(e),r=null,i=n!==void 0;if(i&&!n.lookAheadSafe&&this._state.inStringEvaluation&&this.Error(`External function `+e+` could not be called because 1) it wasn't marked as lookaheadSafe when BindExternalFunction was called and 2) the story is in the middle of string generation, either because choice text is being generated, or because you have ink like "hello {func()}". You can work around this by generating the result of your function into a temporary variable before the string or choice gets generated: ~ temp x = `+e+`()`),i&&!n.lookAheadSafe&&this._stateSnapshotAtLastNewline!==null)return void(this._sawLookaheadUnsafeFunctionAfterNewline=!0);if(!i){if(this.allowExternalFunctionFallbacks)return r=this.KnotContainerWithName(e),this.Assert(r!==null,`Trying to call EXTERNAL function '`+e+`' which has not been bound, and fallback ink function could not be found.`),this.state.callStack.Push(ru.Function,void 0,this.state.outputStream.length),void(this.state.divertedPointer=ku.StartOf(r));this.Assert(!1,`Trying to call EXTERNAL function '`+e+`' which has not been bound (and ink fallbacks disabled).`)}let a=[];for(let e=0;e<t;++e){let e=au(this.state.PopEvaluationStack(),vu).valueObject;a.push(e)}a.reverse();let o=n.function(a),s=null;o==null?s=new Pu:(s=vu.Create(o),this.Assert(s!==null,`Could not create ink value from returned object of type `+typeof o)),this.state.PushEvaluationStack(s)}BindExternalFunctionGeneral(e,t){let n=!(arguments.length>2&&arguments[2]!==void 0)||arguments[2];this.IfAsyncWeCant(`bind an external function`),this.Assert(!this._externals.has(e),`Function '`+e+`' has already been bound.`),this._externals.set(e,{function:t,lookAheadSafe:n})}TryCoerce(e){return e}BindExternalFunction(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2];this.Assert(t!=null,`Can't bind a null function`),this.BindExternalFunctionGeneral(e,(e=>{this.Assert(e.length>=t.length,`External function expected `+t.length+` arguments`);let n=[];for(let t=0,r=e.length;t<r;t++)n[t]=this.TryCoerce(e[t]);return t.apply(null,n)}),n)}UnbindExternalFunction(e){this.IfAsyncWeCant(`unbind an external a function`),this.Assert(this._externals.has(e),`Function '`+e+`' has not been bound.`),this._externals.delete(e)}ValidateExternalBindings(){let e=null,t=null,n=arguments[1]||new Set;if(arguments[0]instanceof Du&&(e=arguments[0]),arguments[0]instanceof du&&(t=arguments[0]),e===null&&t===null){if(this.ValidateExternalBindings(this._mainContentContainer,n),this._hasValidatedExternals=!0,n.size==0)this._hasValidatedExternals=!0;else{let e=`Error: Missing function binding for external`;e+=n.size>1?`s`:``,e+=`: '`,e+=Array.from(n).join(`', '`),e+=`' `,e+=this.allowExternalFunctionFallbacks?`, and no fallback ink function found.`:` (ink fallbacks disabled)`,this.Error(e)}}else if(e!=null){for(let t of e.content)t!=null&&t.hasValidName||this.ValidateExternalBindings(t,n);for(let[,t]of e.namedContent)this.ValidateExternalBindings(Y(t,du),n)}else if(t!=null){let e=Y(t,Au);if(e&&e.isExternal){let t=e.targetPathString;if(t===null)return X(`name`);this._externals.has(t)||this.allowExternalFunctionFallbacks&&this.mainContentContainer.namedContent.has(t)||n.add(t)}}}ObserveVariable(e,t){if(this.IfAsyncWeCant(`observe a new variable`),this._variableObservers===null&&(this._variableObservers=new Map),!this.state.variablesState.GlobalVariableExistsWithName(e))throw Error(`Cannot observe variable '`+e+`' because it wasn't declared in the ink story.`);this._variableObservers.has(e)?this._variableObservers.get(e).push(t):this._variableObservers.set(e,[t])}ObserveVariables(e,t){for(let n=0,r=e.length;n<r;n++)this.ObserveVariable(e[n],t[n])}RemoveVariableObserver(e,t){if(this.IfAsyncWeCant(`remove a variable observer`),this._variableObservers!==null){if(t!=null){if(this._variableObservers.has(t)){if(e!=null){let n=this._variableObservers.get(t);n!=null&&(n.splice(n.indexOf(e),1),n.length===0&&this._variableObservers.delete(t))}else this._variableObservers.delete(t)}}else if(e!=null){let t=this._variableObservers.keys();for(let n of t){let t=this._variableObservers.get(n);t!=null&&(t.splice(t.indexOf(e),1),t.length===0&&this._variableObservers.delete(n))}}}}VariableStateDidChangeEvent(e,t){if(this._variableObservers===null)return;let n=this._variableObservers.get(e);if(n!==void 0){if(!(t instanceof vu))throw Error(`Tried to get the value of a variable that isn't a standard type`);let r=au(t,vu);for(let t of n)t(e,r.valueObject)}}get globalTags(){return this.TagsAtStartOfFlowContainerWithPathString(``)}TagsForContentAtPath(e){return this.TagsAtStartOfFlowContainerWithPathString(e)}TagsAtStartOfFlowContainerWithPathString(e){let t=new tu(e),n=this.ContentAtPath(t).container;if(n===null)return X(`flowContainer`);for(;;){let e=n.content[0];if(!(e instanceof Du))break;n=e}let r=!1,i=null;for(let e of n.content){let t=Y(e,Z);if(t!=null)t.commandType==Z.CommandType.BeginTag?r=!0:t.commandType==Z.CommandType.EndTag&&(r=!1);else{if(!r)break;{let t=Y(e,Su);t===null?this.Error(`Tag contained non-text content. Only plain text is allowed when using globalTags or TagsAtContentPath. If you want to evaluate dynamic content, you need to use story.Continue().`):(i===null&&(i=[]),t.value!==null&&i.push(t.value))}}}return i}BuildStringOfHierarchy(){let e=new fu;return this.mainContentContainer.BuildStringOfHierarchy(e,0,this.state.currentPointer.Resolve()),e.toString()}BuildStringOfContainer(e){let t=new fu;return e.BuildStringOfHierarchy(t,0,this.state.currentPointer.Resolve()),t.toString()}NextContent(){if(this.state.previousPointer=this.state.currentPointer.copy(),!(!this.state.divertedPointer.isNull&&(this.state.currentPointer=this.state.divertedPointer.copy(),this.state.divertedPointer=ku.Null,this.VisitChangedContainersDueToDivert(),!this.state.currentPointer.isNull))&&!this.IncrementContentPointer()){let e=!1;this.state.callStack.CanPop(ru.Function)?(this.state.PopCallStack(ru.Function),this.state.inExpressionEvaluation&&this.state.PushEvaluationStack(new Pu),e=!0):this.state.callStack.canPopThread?(this.state.callStack.PopThread(),e=!0):this.state.TryExitFunctionEvaluationFromGame(),e&&!this.state.currentPointer.isNull&&this.NextContent()}}IncrementContentPointer(){let e=!0,t=this.state.callStack.currentElement.currentPointer.copy();if(t.index++,t.container===null)return X(`pointer.container`);for(;t.index>=t.container.content.length;){e=!1;let n=Y(t.container.parent,Du);if(n instanceof Du==0)break;let r=n.content.indexOf(t.container);if(r==-1)break;if(t=new ku(n,r),t.index++,e=!0,t.container===null)return X(`pointer.container`)}return e||(t=ku.Null),this.state.callStack.currentElement.currentPointer=t.copy(),e}TryFollowDefaultInvisibleChoice(){let e=this._state.currentChoices,t=e.filter((e=>e.isInvisibleDefault));if(t.length==0||e.length>t.length)return!1;let n=t[0];return n.targetPath===null?X(`choice.targetPath`):n.threadAtGeneration===null?X(`choice.threadAtGeneration`):(this.state.callStack.currentThread=n.threadAtGeneration,this._stateSnapshotAtLastNewline!==null&&(this.state.callStack.currentThread=this.state.callStack.ForkThread()),this.ChoosePath(n.targetPath,!1),!0)}NextSequenceShuffleIndex(){let e=Y(this.state.PopEvaluationStack(),bu);if(!(e instanceof bu))return this.Error(`expected number of elements in sequence for shuffle index`),0;let t=this.state.currentPointer.container;if(t===null)return X(`seqContainer`);if(e.value===null)return X(`numElementsIntVal.value`);let n=e.value,r=au(this.state.PopEvaluationStack(),bu).value;if(r===null)return X(`seqCount`);let i=r/n,a=r%n,o=t.path.toString(),s=0;for(let e=0,t=o.length;e<t;e++)s+=o.charCodeAt(e)||0;let c=s+i+this.state.storySeed,l=new Uu(Math.floor(c)),u=[];for(let e=0;e<n;++e)u.push(e);for(let e=0;e<=a;++e){let t=l.next()%u.length,n=u[t];if(u.splice(t,1),e==a)return n}throw Error(`Should never reach here`)}Error(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=new hu(e);throw n.useEndLineNumber=t,n}Warning(e){this.AddError(e,!0)}AddError(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=this.currentDebugMetadata,i=t?`WARNING`:`ERROR`;if(r!=null){let t=n?r.endLineNumber:r.startLineNumber;e=`RUNTIME `+i+`: '`+r.fileName+`' line `+t+`: `+e}else e=this.state.currentPointer.isNull?`RUNTIME `+i+`: `+e:`RUNTIME `+i+`: (`+this.state.currentPointer+`): `+e;this.state.AddError(e,t),t||this.state.ForceEnd()}Assert(e){let t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(e==0)throw t??=`Story assert`,Error(t+` `+this.currentDebugMetadata)}get currentDebugMetadata(){let e,t=this.state.currentPointer;if(!t.isNull&&t.Resolve()!==null&&(e=t.Resolve().debugMetadata,e!==null))return e;for(let n=this.state.callStack.elements.length-1;n>=0;--n)if(t=this.state.callStack.elements[n].currentPointer,!t.isNull&&t.Resolve()!==null&&(e=t.Resolve().debugMetadata,e!==null))return e;for(let t=this.state.outputStream.length-1;t>=0;--t)if(e=this.state.outputStream[t].debugMetadata,e!==null)return e;return null}get mainContentContainer(){return this._temporaryEvaluationContainer?this._temporaryEvaluationContainer:this._mainContentContainer}};Yu.inkVersionCurrent=21,function(e){var t;(t=e.OutputStateChange||={})[t.NoChange=0]=`NoChange`,t[t.ExtendedBeyondNewline=1]=`ExtendedBeyondNewline`,t[t.NewlineRemoved=2]=`NewlineRemoved`}(Yu||={});var Xu={inkVersion:21,root:[[[`done`,{"#n":`g-0`}],null],`done`,{who:[{"temp=":`name`},`ev`,{"VAR?":`in_game`},`/ev`,[{"->":`.^.b`,c:!0},{b:[`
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
`,`ev`,`str`,`^My son’s safety depends on secrecy.`,`/str`,`/ev`,`~ret`,null],"global decl":[`ev`,!1,{"VAR=":`in_game`},`str`,`^`,`/str`,{"VAR=":`stage`},`str`,`^`,`/str`,{"VAR=":`guise`},!1,{"VAR=":`called`},`str`,`^`,`/str`,{"VAR=":`welcomeAs`},!1,{"VAR=":`suppliedArrival`},!1,{"VAR=":`giftsHidden`},0,{"VAR=":`turn`},!1,{"VAR=":`foundWell`},!1,{"VAR=":`privateClaim`},!1,{"VAR=":`rushed`},!1,{"VAR=":`metAthena`},!1,{"VAR=":`rope`},!1,{"VAR=":`helped`},!1,{"VAR=":`observed`},!1,{"VAR=":`asked`},!1,{"VAR=":`weaving`},!1,{"VAR=":`pressed`},!1,{"VAR=":`heard`},!1,{"VAR=":`tale`},`str`,`^none`,`/str`,{"VAR=":`claim`},0,{"VAR=":`suspicion`},`str`,`^quiet`,`/str`,{"VAR=":`word`},!1,{"VAR=":`helpedSon`},!1,{"VAR=":`waiting`},!1,{"VAR=":`met`},`str`,`^`,`/str`,{"VAR=":`result`},!1,{"VAR=":`earlyRoad`},`/ev`,`end`,null]}],listDefs:{}},Zu=`turn.foundWell.privateClaim.rushed.guise.welcomeAs.suppliedArrival.metAthena.giftsHidden.rope.helped.observed.asked.weaving.pressed.heard.tale.claim.suspicion.word.helpedSon.waiting.met.result.called.earlyRoad`.split(`.`),Qu=new Yu(Xu);function $u(e,t){Qu.ResetState();let n=Qu.variablesState;n.$(`in_game`,!0),n.$(`stage`,t);for(let t of Zu)t in e&&n.$(t,e[t]??``)}var ed=(e,t)=>t+`|`+Zu.map(t=>e[t]).join(`|`),td=new Map;function nd(e,t,...n){let r=t+`(`+n.join(`,`)+`)`+ed(e,``);return td.has(r)||(td.size>2e4&&td.clear(),$u(e,``),td.set(r,Qu.EvaluateFunction(t,n,!1))),td.get(r)}Object.fromEntries([`secret`,`household`,`uneasy`,`rumour`,`missed`].map(e=>[e,[nd({},`ending_title`,e),nd({},`ending_text`,e)]]));var rd=`#ffe8b2`,id=`#bb3823`,ad=`#ffbe35`,od=`#fff5d9`;function sd(){let e=H(pl),t=H(e),n=H(e,0,1.14,.86),r=H(e,0,1.21,-.82),i=`#ae4f26`,a=`#482731`;G(t,rd,0,.97,0,.56,.56,1.06),G(t,i,0,1.05,-.49,.56,.49,.61),G(t,i,0,1.02,.56,.49,.51,.63);for(let e of[-1,1])G(t,i,e*.46,.97,.14,.116,.232,.258);K(t,id,0,1.05,.877,.34,.32,.133),K(t,ad,0,.78,1.05,.09,.167,.21),G(n,i,0,.18,.26,.419,.434,.413),G(n,rd,0,.21,.56,.147,.337,.132),G(n,`#ed9891`,0,-.027,.651,.372,.218,.218);for(let e of[-1,1])G(n,a,e*.181,.003,.833,.041,.058,.036),G(n,a,e*.259,.238,.543,.065,.089,.053),G(n,od,e*.261,.266,.595,.019),G(n,i,e*.482,.395,.209,.236,.104,.12).rotation.z=.28*e,q(n,rd,[e*.231,.472,.256],[e*.364,.71,.167],.092,.013);q(r,i,[0,0,0],[0,-.78,-.256],.037),G(r,a,0,-.79,-.26,.082,.18,.09);for(let e of[n,t,r])jl(e,void 0,!1);let o=[];for(let t of[-.269,.269])for(let n of[-.583,.583]){let r=H(e,t,.74,n);K(r,n<0?i:rd,0,-.279,0,.142,.103,.57),K(r,a,0,-.633,.017,.106,.123,.168),jl(r,void 0,!1),o.push(r)}return{root:e,body:t,head:n,tail:r,legs:o}}var cd=`#ffbd41`;function ld(e){let t=H(pl,24.8+e*1.05,Kl,-4.1+e%2*1.02),n=H(t),r=[`#ffebc2`,`#d28a52`,`#fff7df`][e],i=`#613a31`;G(n,r,0,.69,0,.34,.39,.6),G(n,r,0,1.02,.44,.24,.37,.243),G(n,r,0,1.25,.57,.246,.27,.3),G(n,i,0,1.14,.787,.171,.143,.135),G(n,r,0,.99,.724,.072,.194,.076),q(n,r,[0,.84,-.47],[0,1.03,-.66],.081),K(n,`#ba3620`,0,.977,.41,.248,.262,.077),G(n,cd,0,.89,.66,.068);let a=[];for(let e of[-1,1]){G(n,i,e*.156,1.29,.75,.047),q(n,r,[e*.16,1.34,.5],[e*.39,1.29,.39],.085,.047),q(n,i,[e*.122,1.4,.545],[e*.154,1.685,.41],.063,.044),q(n,i,[e*.154,1.685,.41],[e*.19,1.68,.26],.044,.012);for(let n of[-1,1]){let o=H(t,e*.17,.53,n*.333);K(o,r,0,-.215,0,.084,.05,.47),G(o,i,0,-.46,.02,.075,.093,.091),jl(o,void 0,!1),a.push(o)}}jl(n,void 0,!1);let o=Rl(0,Kl,0,.66,.83);return(r,i,s,c,l)=>{o.visible=t.visible=l,t.position.set(i,Kl,s),o.position.set(i,Kl+.048,s),t.rotation.y=c?1.57:-1.19+gl(r*.87+e)*.43,n.rotation.x=.085*gl(r*3+e)+(c?0:.3),a.forEach((t,n)=>t.rotation.x=c?.63*gl(14*r+e)*(n===0||n===3?1:-1):0)}}var ud=[`#e8d6c6`,`#dbc5b5`,`#f0e1d0`,`#cdb5a9`,`#e2cbb8`,`#d6c0b6`],dd=[`#b9c18a`,`#cfd6a4`,`#a0ab70`,`#e2e6bd`,`#adb67c`],fd=[`#8a5238`,`#74442f`,`#9a6041`];function pd(e,t,n,r){let i=vl(Math.imul(Math.round(e*100),73856093)^Math.imul(Math.round(n*100),19349663)),a=e=>e[Math.floor(i(0,e.length))],o=H(U,e,t,n),s=H(Sl,e,t,n);o.scale.setScalar(r),s.scale.setScalar(r);let c=i(-.22,.22),l=[c,.98,i(-.1,.1)];q(o,fd[0],[0,-.1,0],[c*1.5,.52,0],.4,.25,7),q(o,fd[1],[c*1.5,.48,0],l,.26,.23,7);for(let e=0;e<5;e++){let t=e*1.26+i(-.2,.2);q(o,a(fd),[.1*_l(t),.34,.1*gl(t)],[.62*_l(t),-.08,.55*gl(t)],.17,.05,5)}let u=(e,t,n,r)=>{G(s,`#8c9862`,e,t-.04,n,r*.72,r*.42,r*.66,e*5);for(let o=0;o<24;o++){let o=i(0,hl),c=i(-.25,1),l=Math.sqrt(1-Math.min(1,c*c)),u=[l*_l(o),c*.75,l*gl(o)],d=r*i(.5,.72),f=i(.24,.36),p=[-gl(o)*.085,.02,_l(o)*.085],m=(r,i)=>[e+u[0]*(d+r*f)+p[0]*i,t+u[1]*(d+r*f)+p[1]*i+r*.05,n+u[2]*(d+r*f)+p[2]*i],h=m(0,0),g=m(1,0),_=m(.45,1),v=m(.45,-1);Al(s,a(dd),[h,_,g,h,g,v])}},d=i(0,hl);for(let e=0;e<6;e++){let t=d+e/6*hl+i(-.25,.25),n=i(.85,1.15),r=i(1.65,2.05),s=[l[0]+n*.5*_l(t),i(1.25,1.4),l[2]+n*.5*gl(t)],c=[l[0]+n*_l(t),r,l[2]+n*gl(t)];q(o,a(fd),l,s,.15,.1,5),q(o,a(fd),s,c,.1,.05,5),u(c[0],c[1]+.08,c[2],i(.56,.7)),e%2&&u(c[0]*1.32,c[1]-.16,c[2]*1.32,.44)}q(o,a(fd),l,[l[0],2,l[2]],.13,.06,5),u(l[0],2.28,l[2]-.05,.76),u(l[0]+.45,2.16,l[2]+.3,.52)}var md={x:30,z:-4,y:4},hd={x:43,z:-24,y:9},gd={x:11,z:-40,y:15},_d=e=>new Ni(e.map(([e,t,n])=>new B(e,t,n)),!1,`centripetal`);[_d([[4,.05,8],[13,.6,9.5],[20,2.6,5],[25,4,.6],[35,4,.4],[44,5.4,-4],[49,7.2,-12],[46,8.8,-19],[41,9,-22.4],[34,10.6,-27],[27,13.4,-32],[20,15,-36],[8,15,-37.4],[-4,15.2,-40],[-10,17.4,-47],[-9,19.8,-55],[-1,22,-60.5],[10,24,-62],[20.5,24,-62],[20.5,24,-70.5]]),_d([[24.5,15,-39],[27,15.6,-45],[28,19.5,-52],[26.5,23.4,-59],[24,24,-62]])].map(e=>e.getSpacedPoints(Math.round(e.getLength()*2))),{...md},{...hd},{...gd};var vd={x:-2.4,z:-7.1},yd={x:5.4,z:-9.3},bd={x:39,z:-23.4,y:6.4,r:2.3},xd={x:-10.4,z:-19.6},Sd={x:9.2,z:-51.6},Cd={x:20,z:-45.75,y:13,w:9.5,d:15.2},wd={x:18.4,z:-16,w:4.6,d:2.6},Td={x:64.2,z:-30.4,y:9.4},Ed={x:43.2,z:-65,y:19.4},Dd={x:28.6,z:-75.2,y:21.4},Od={x:-5.6,z:-31},kd={x:6.5,z:-78,y:24.5},Ad=e=>new Ni(e.map(([e,t])=>new B(e,0,t)));[Ad([[21.1,-38.2],[24.6,-38.9],[28,-41.8],[29,-46.6],[28.8,-52],[29.2,-57.4],[25,-60.6],[18,-61],[12.6,-59.4],[10.9,-55.4],[10.6,-50.7]]),Ad([[10.9,-47.4],[11.4,-43.6],[13,-40],[15.4,-38.4],[17.9,-38.2]])].flatMap(e=>e.getSpacedPoints(24));function jd(e,t,n){let r=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){let o=e[i],s=e[a];o.z>n!=s.z>n&&t<(s.x-o.x)*(n-o.z)/(s.z-o.z)+o.x&&(r=!r)}return r}var Md=(e,t,n)=>{let r=xl((n-e)/(t-e));return r*r*(3-2*r)},Nd=(e,t,n)=>e+(t-e)*n,Pd=e=>new Ni(e.map(([e,t,n])=>new B(e,t,n)),!1,`centripetal`),Fd=.36,Id=e=>{let t=Pd(e),n=e.length-1;return Pd(Array.from({length:n*12+1},(r,i)=>{let a=Math.min(n-1,Math.floor(i/12)),o=i/12-a,s=t.getPoint(i/(n*12)),[c,l]=[e[a],e[a+1]],u=l[1]-c[1],d=Math.hypot(l[0]-c[0],l[2]-c[2]),f=u>.9?xl(u/Fd/d,.3,1):1;return[s.x,Nd(c[1],l[1],xl((o-.5)/f+.5)),s.z]}))},Ld=[[1,.05,.6],[6.7,2.55,-5.1],[10.6,2.6,-6.2],[15,2.65,-6.6],[24,4,-11],[28.4,6,-18.4],[25,7.9,-24.2],[17,9.6,-22.8],[9.6,11.2,-21.4],[7.4,12.4,-26],[12.4,13,-28],[17.4,13,-30.6],[20.2,13,-34.4],[19.5,13,-38.6],[18,13,-43.4],[18.6,13,-48.6]],Rd=[[31,3.8,-8.8],[39,3.5,-8],[50,3.3,-8.4]],zd=Pd([[50,3.3,-8.4],[57,4,-12],[61.5,6,-19],[62,8.2,-26],[60.6,9.6,-30.4],[60,10.8,-34],[58,13,-40],[54.5,14.2,-46],[51.5,15.4,-52],[49,16.6,-57],[47.2,17.8,-61.5],[45.2,18.9,-64.2],[43,19.4,-65]]),Bd=[[.58,-1,5.6,.95],[.7,1,5.4,.85],[.83,-1,5.8,1]].map(([e,t,n,r])=>{let i=zd.getPointAt(e),a=zd.getPointAt(Math.min(1,e+.01)),o=Math.hypot(a.x-i.x,a.z-i.z),s=(a.z-i.z)/o*t,c=-(a.x-i.x)/o*t;return{x:i.x+s*n,z:i.z+c*n,y:i.y,turn:Math.atan2(-s,-c),size:r}}),Vd=Id([[43.2,19.4,-65],[39.6,19.5,-66.2],[36.2,20.3,-69],[32.6,21.1,-72.6],[Dd.x,Dd.y,Dd.z],[24.6,22,-73.6],[20.8,22.9,-71.4],[17,23.7,-69.6],[13,24.1,-69],[9.4,24.3,-69.4],[7,24.4,-70.2]]),Hd=[[.1,-1,4.6,.92],[.2,1,4.8,.84],[.31,-1,5.2,1],[.4,1,6.2,.8],[.49,-1,6.6,.9],[.7,1,4.7,.96],[.8,1,6,.78]].map(([e,t,n,r])=>{let i=Vd.getPointAt(e),a=Vd.getPointAt(Math.min(1,e+.01)),o=Math.hypot(a.x-i.x,a.z-i.z),s=(a.z-i.z)/o*t,c=-(a.x-i.x)/o*t;return{x:i.x+s*n,z:i.z+c*n,y:i.y+(t>0?.4:-.5),turn:Math.atan2(-s,-c),size:r}}),Ud=Id(Ld);Pd([...Ld.slice(4,15).reverse(),...Rd]);var Wd=[Ud,Pd([[6.3,2.5,-5.3],[3.1,2.6,-6.3],[2,2.8,-8.6],[1.8,3.2,-11.6],[-3.4,5.4,-17],[-1.4,7.8,-23.4],[-4.4,10.6,-31],[-2.6,13.2,-39.6],[3,15,-47],[9.2,15.6,-51.6],[11.6,13.9,-49],[15.4,13,-48.4]]),Pd([[24,4,-11],...Rd]),Pd([[28.4,6,-18.4],[33.5,6.2,-20.6],[35.8,6.4,-24.6],[39,6.4,-26.6]]),Pd([[-3.4,5.4,-17],[-7,6,-19],[-10.6,6.2,-19.6]]),zd,Vd],Gd=e=>e===zd||e===Vd,Kd=Wd.map(e=>({town:Gd(e),narrow:e===Ud||e===zd||e===Vd?0:.65,marks:e.getSpacedPoints(Math.round(e.getLength()*1.6))})),qd=Kd.flatMap(({marks:e,narrow:t},n)=>Array.from({length:Math.ceil(e.length/8)},(r,i)=>{let a=e.slice(i*8,i*8+8),{x:o,z:s}=a[a.length>>1];return{part:a,narrow:t,town:Gd(Wd[n]),x:o,z:s,r:Math.max(...a.map(e=>Math.hypot(e.x-o,e.z-s)))}}));function Jd(e,t,n){let r=1/0,i=0;for(let a of qd){if(a.town&&!n)continue;let o=r-a.narrow+a.r,s=a.x-e,c=a.z-t;if(!(o<0||s*s+c*c>o*o))for(let n of a.part){let o=n.x-e,s=n.z-t,c=Math.sqrt(o*o+s*s)+a.narrow;c<r&&(r=c,i=n.y)}}return{distance:r,y:i}}var Yd=(e,t)=>Jd(e,t,!0);function Xd(e,t,n,r){let i=0,a=0;for(let{marks:o,narrow:s,town:c}of Kd)for(let l of o){if(c&&!r)continue;let o=Math.hypot(l.x-e,l.z-t)+s-n;if(o>3)continue;let u=Math.exp(-3*o);i+=u*l.y,a+=u}return i/a}var Zd=e=>Math.exp(-e*e),Qd=(e,t)=>Math.min(e+9.4-4.9*Zd((t-3)/6)+4.4*Zd((t+19.6)/4.6)+.7*gl(.7*t),5.7+.12*e-t+.8*gl(.45*e)),$d=new Ni([[-10.5,-4.4],[-7.4,-4.9],[-5,-5.6],[-2.4,-5.9],[.4,-5.4],[3.9,-2.3],[6.3,-.3],[7,2.2],[6,4.6],[5.4,7.6]].map(([e,t])=>new B(e,0,t))).getSpacedPoints(90),ef=[...$d,...[[5.4,30],[-40,30],[-40,-4.4]].map(([e,t])=>new B(e,0,t))],tf=(e,t)=>jd(ef,e,t),nf=(e,t)=>tf(e,t)?0:Math.min(...$d.map(n=>Math.hypot(n.x-e,n.z-t))),rf=[[6,.2],[-5,1.6],[-12,4],[-20,6.6],[-30,10],[-40,13],[-52,15.4],[-62,17],[-72,22.6],[-104,27]];function af(e){if(e>rf[0][0])return rf[0][1];for(let t=1;t<rf.length;t++){let[n,r]=rf[t-1],[i,a]=rf[t];if(e>=i)return Nd(r,a,(n-e)/(n-i))}return 27}var of=[{x:vd.x,z:vd.z+.3,y:.04,w:2.9,d:2.6,soft:.8},{...yd,y:2.55,w:2.2,d:2,soft:1.6},{...Cd,soft:2.2},{x:20,z:-4.6,y:2.4,w:2.4,d:1.5,soft:2},{...wd,y:5.5,w:wd.w+.8,soft:2.4},{...kd,z:kd.z-7,w:11.5,d:14.5,soft:3.5},{...Od,y:10.9,w:1.2,d:1.2,soft:1.4},{x:bd.x,z:bd.z-.8,y:bd.y,w:4.8,d:3.8,soft:2.4},{...xd,y:6.2,w:1.8,d:1.8,soft:1.8},{...Sd,y:15.6,w:.9,d:.9,soft:1.2},{...Td,w:2.8,d:2.4,soft:2.4,town:!0},{...Ed,w:2.4,d:2.4,soft:2.4,town:!0},{...Dd,w:3.4,d:3,soft:2.4,town:!0},...Hd.map(e=>({x:e.x,z:e.z,y:e.y,w:2.6*e.size,d:2.2*e.size,soft:2.6,town:!0})),...Bd.map(e=>({x:e.x,z:e.z,y:e.y,w:2.6*e.size,d:2.2*e.size,soft:2.6,town:!0}))];function sf(e,t,n=!0){let r=af(t)+.8*gl(e*.17+t*.11)+.5*gl(e*.37-t*.23);r*=Md(.7,5.5,Qd(e,t));let i=Math.floor(r/3);r=(i+Md(.76,.96,r/3-i))*3,r=Math.max(r,2.5*Md(.2,1.5,Qd(e,t))),r=Nd(.03,r,Md(0,.9,nf(e,t)));for(let i of of){if(i.town&&!n)continue;let a=Math.hypot(Math.max(0,Math.abs(e-i.x)-i.w),Math.max(0,Math.abs(t-i.z)-i.d));r=Nd(i.y,r,Md(.2,i.soft,a))}let{y:a,distance:o}=Jd(e,t,n);return Nd(o>1.4&&o<5.5?Nd(a,Xd(e,t,o,n),Md(1.4,2,o)):a,r,e<8&&t>-4.4||e<1.4&&t>-10?Md(1.25,1.75,o):Md(1.5,5,o))}var cf=.4,lf=-18,uf=-104,df=210,ff=286,pf=new Float32Array(df*ff);for(let e=0;e<ff;e++)for(let t=0;t<df;t++)pf[e*df+t]=sf(lf+t*cf,uf+e*cf);var mf=new Map;{let e=Kd.filter(e=>e.town).flatMap(e=>e.marks),t=Math.ceil(10/cf),n=new Set;for(let r of e){let e=Math.round((r.x-lf)/cf),i=Math.round((r.z-uf)/cf);for(let r=i-t;r<=i+t;r++)for(let a=e-t;a<=e+t;a++)a>=0&&a<df&&r>=0&&r<ff&&Math.hypot(a-e,r-i)*cf<=10&&n.add(r*df+a)}for(let e of n){let t=lf+e%df*cf,n=uf+Math.floor(e/df)*cf;mf.set(e,sf(t,n,!1))}}function hf(e){return{x:lf+e%df*cf,z:uf+Math.floor(e/df)*cf}}var gf=[],_f=new Map;function vf(e){let[t,n,r]=e,i=r+.25;for(let r=Math.floor((t-i)/2);r<=(t+i)/2;r++)for(let t=Math.floor((n-i)/2);t<=(n+i)/2;t++){let n=_f.get(r*1e3+t);n?n.push(e):_f.set(r*1e3+t,[e])}}function yf(e){gf.push(e),vf(e)}var bf=(e,t,n)=>yf([e,t,n]),xf=[];function Sf(e,t,n,r=0){xf.push([e,t,n]);let i=Math.max(r,Math.min(n,Yd(e,t).distance-1.5));i>.15&&bf(e,t,i)}Uint8Array.from(pf,(e,t)=>{let{x:n,z:r}=hf(t);return Number(Yd(n,r).distance<2.1)}),Uint8Array.from(pf,(e,t)=>{let{x:n,z:r}=hf(t);return Number(Yd(n,r).distance<1.3)}),Kd.map(({narrow:e},t)=>{let n=Wd[t];return{half:e?.95:1.35,marks:n.getSpacedPoints(Math.round(n.getLength()*3))}});var Cf=[`#7f9a3a`,`#96ad45`,`#6b8834`,`#abbd52`];function wf(e,t,n,r,i=0){Sf(e,n,r*.8);let a=Math.floor(Math.abs(gl(e*12.9+n*78.2))*4);for(let o=0;o<4;o++){let s=i+o*1.7,c=o?r*.55:0,l=r*(o?.62:.85);G(Sl,Cf[(a+o)%4],e+c*_l(s),t+l*.55,n+c*gl(s),l,l*.82,l,s,o>1)}}var Q=vl(77),Tf=e=>e[Math.floor(Q(0,e.length))],Ef=[`#e3ac77`,`#f1be83`,`#eec391`,`#efbe92`,`#fbd097`],Df=`#8a4f2e`,Of=[`#cfaa4e`,`#d4b157`,`#c7a247`,`#d9b65c`];function kf(e,t,n,r,i,a,o=Ef,s=ql,c=!1){if(W(U,o[0],(e+t)/2,(i+a)/2-.06,(n+r)/2,t-e,i-a,r-n),c){W(U,`#cfaa4e`,(e+t)/2,i-.03,(n+r)/2,t-e,.1,n-r);for(let a=0;a<(t-e)*(n-r)*.28;a++){let o=Q(.3,.9);K(U,Tf(Of),Q(e+o,Math.max(e+o,t-o)),i+.012+a%7*.0012,Q(r+o,Math.max(r+o,n-o)),o,o,.02,7)}for(let a=0;a<(t-e)*(n-r)*.11;a++){let o=Q(e+.3,t-.3),s=Q(r+.3,n-.5);Wl(o,i+.02,s,Q(.12,.3)),a%4==0&&G(U,Tf(jf),o+.4,i+.05,s+.2,.14,.08,.11,o)}}else for(let a=r;a<n-.1;){let r=Math.min(n-a,Q(1,1.6));for(let n=e;n<t-.1;){let e=Math.min(t-n,Q(.9,2.3));W(U,Tf(o),n+e/2,i-.02+Q(0,.035),a+r/2,e-.05,.1,r-.05),n+=e}a+=r}Nf(e,t,n,a,i,s)}var Af=[`#cfa58a`,`#bd9179`,`#dcb699`,`#c49a86`,`#b58a70`,`#e2c0a2`],jf=[`#f6e6d4`,`#efdac6`,`#fdf0de`],Mf=[`#8f9a4e`,`#a9ab5c`,`#7c8a43`];function Nf(e,t,n,r,i,a=Af){if(a.length===4&&a[0]===`#f3dcb8`){W(U,`#c9a07c`,(e+t)/2,r+.22,n+.06,t-e,.44,.2),W(U,a[1],(e+t)/2,(r+i)/2+.2,n+.03,t-e,i-r-.4,.12);for(let o=0;o<(t-e)*(i-r)*.5;o++)W(U,Tf(a),Q(e+.25,Math.max(e+.25,t-.25)),Q(r+.6,Math.max(r+.6,i-.15)),n+.09,Q(.25,.5),.14,.04);for(let i=e+.2;i<t-.2;i+=Q(.4,.7))G(U,Tf(Af),i,r+.16,n+.16,.24,.19,.16,i)}else{(a===ql||a===ud)&&(a=Af),W(U,`#6f4a3c`,(e+t)/2,(r+i)/2-.04,n-.06,t-e,i-r-.04,.2);for(let o=r,s=0;o<i-.2;s++){let r=Math.min(i-.12-o,Q(.38,.56));for(let i=e-s%2*.3;i<t-.12;){let e=Math.max(.24,Math.min(t-i,Q(.55,1.15)));G(U,Tf(a),i+e/2,o+r/2,n+.12+Q(-.05,.09),e*.56,r*.64,.3,Q(-.2,.2)),i+=e}o+=r*.93}for(let r=e;r<t-.1;){let e=Math.min(t-r,Q(.7,1.2));W(U,Tf(jf),r+e/2,i-.05,n+.14,e-.07,.22,.62,Q(-.04,.04)),r+=e}for(let i=e+Q(.2,1);i<t-.2;i+=Q(.9,2.2))Wl(i,r,n+.5,Q(.18,.34)),Q()<.35&&G(Sl,Tf(Mf),i,r+.12,n+.42,.26,.19,.2,i,!0)}}var Pf=[`#d9bfae`,`#c9ab9a`,`#e6d0c0`,`#bd9d8e`,`#d3b6a2`];function Ff(e,t,n,r,i,a){W(U,`#b8988a`,e,t+i*.42,n,r*.78,i*.84,a*.7,Q(-.12,.12));let o=Math.round(r*i*1.1)+3;for(let s=0;s<o;s++){let c=Q(.36,.72);G(U,Tf(Pf),e+Q(-r/2,r/2)*.9,t+(s+.5)/o*(i-c*.3),n+a*.32+Q(-.2,.25),c*1.05,c*.82,c*.8,Q(0,3),s%3==0)}for(let o=0;o<3;o++){let s=Q(.4,.66);G(U,Tf(Pf),e+Q(-r/2,r/2)*.7,t+i-.1,n+Q(-a/3,a/3),s*1.2,s*.6,s,o,!0)}Q()<.7&&G(Sl,Tf(Mf),e+Q(-r/3,r/3),t+i+.1,n+a*.3,Q(.3,.5),.3,.4,e,!0),Q()<.5&&Wl(e+Q(-r/2,r/2),t+Q(.3,i*.8),n+a/2,.24)}function If(e,t,n,r,i){let a=t;for(let o=0,s=r;a<t+i-.2&&!(o>3);o++,s*=.74){let r=Math.min(t+i-a,s*.55);for(let t=0;t<3;t++)G(U,Tf(Pf),e+(t-1)*s*.3+Q(-.08,.08),a+r*.4,n-o*.14+Q(-.08,.1),s*Q(.3,.4),r*Q(.62,.74),s*Q(.26,.34),Q(0,3),o>0&&t===1);a+=r*.8}G(Sl,Tf(Mf),e+Q(-r/4,r/4),a+.05,n-.2,.32,.22,.3,e,!0),Wl(e+r*.4,t+.02,n+.3,.3)}function Lf(e,t,n,r,i,a,o,s=0){let c=Math.round((a-r)/.32),l=(n-i)/c;for(let i=0;i<c;i++){let u=(i+.5)/c,d=r+(a-r)*(i+1)/c,f=e+s*Math.sin(u*5),p=n-i*l,m=o[i%o.length];W(U,`#`+new bn(m).multiplyScalar(.72).getHexString(),f,(d+r-.5)/2,p-l/2,t-.02,d-r+.5,l),W(U,m,f,d-.04,p-l/2,t,.13,l),W(U,`#`+new bn(m).multiplyScalar(1.2).getHexString(),f,d+.005,p-.06,t,.07,.13);for(let e of[-1,1])if(i%2==0){let n=f+e*(t/2+.2),o=p-l,s=r+(a-r)*Math.min(c,i+2)/c;G(U,Tf(Af),n,s-.34,o,.3,.34,l*1.25,Q(-.2,.2)),G(U,Tf(jf),n+Q(-.04,.04),s+.08,o,.27,.22,l*1.15,Q(-.3,.3)),Q()<.3&&Wl(n+e*.2,s+.1,o,.2)}}}var Rf=(e,t,n,r,i=0,a)=>{let o=pl.children.length;a();let s=pl.children.slice(o),c=H(pl);c.add(...s),c.updateWorldMatrix(!0,!0);let l=new Ln().setFromObject(c),u=l.getCenter(new B),d=H(pl,n,t,r,i);c.position.set(-u.x,-l.min.y,-u.z),d.add(c)};function zf(e,t,n,r,i){let a=(e+t)/2,o=((r-n)/2+.35)/3.3,s=o*.95,c=i+1.56*s,l=H(U,a,c,(n+r)/2);l.scale.set((t-e+.5)/7.5,s,o);for(let e of[-1,1]){let t=H(l);t.rotation.x=e*.499,Bl(t,`c`,e)}Vl(H(l,0,-4.2,0),`c`),q(U,`#9a6f3a`,[e-.25,c+.16,(n+r)/2],[t+.25,c+.16,(n+r)/2],.13,.13,8);for(let i=e+.15;i<t;i+=.6)W(U,`#5e361b`,i,c+.18,(n+r)/2,.08,.28,.32);for(let i of[e+.1,t-.1])for(let e of[-1,1])q(U,`#6a3b1f`,[i,c-.15,(n+r)/2-e*.45],[i,c+.75,(n+r)/2+e*.2],.05);for(let a of[e,t])Al(U,`#eccfa8`,[[a,i,n],[a,i,r],[a,c-.05,(n+r)/2]])}function Bf(e,t,n){W(U,`#76381f`,e,t+.98,n+.14,1.25,1.96,.1),W(U,`#3b2020`,e,t+.9,n+.2,.96,1.8,.05);for(let r=0;r<4;r++)W(U,r%2?`#9b522a`:`#8a4724`,e-.36+r*.24,t+.9,n+.24,.22,1.76,.05);W(U,`#6b3420`,e,t+2.02,n+.22,1.55,.2,.22),W(U,`#f6e6d4`,e,t+.1,n+.4,1.45,.2,.6),Gl(U,e+.95,t,n+.55,.62),Gl(U,e-.9,t,n+.45,.45)}function Vf(e,t,n,r){for(let i of[-1,1])q(U,`#6a3b1f`,[e+i*r/2,t,n],[e+i*r/2+Q(-.08,.08),t+2.25,n],.07);q(U,`#6a3b1f`,[e-r/2-.2,t+2.2,n],[e+r/2+.2,t+2.28,n],.06);for(let i=0;i<r*9;i++)G(Sl,Tf([`#8f9a4e`,`#a9ab5c`,`#7c8a43`,`#b9bd66`]),e+Q(-r/2-.3,r/2+.3),t+2.28+Q(-.16,.24),n+Q(-.3,.35),Q(.2,.36),Q(.14,.24),Q(.2,.3),i,!0);for(let i=0;i<r*2;i++){let i=e+Q(-r/2,r/2),a=n+Q(.1,.36);for(let e=0;e<5;e++)G(Sl,`#6e3b6c`,i+(e%2-.5)*.1,t+2.06-e*.055,a,.07)}}function Hf(e,t,n,r,i,a,o=[],s){let c=t-e,l=(e+t)/2,u=[`#f3dcb8`,`#f7e3c2`,`#eed2ab`,`#e8c9a4`];if(!s)W(U,u[2],l,i+a/2,(n+r)/2,c,a,r-n),Nf(e,t,r,i,i+a,u);else{let o=s.x-s.w/2,d=s.x+s.w/2,f=r-1.5;W(U,u[2],l,i+a/2,(n+f)/2,c,a,f-n),W(U,`#ffb648`,s.x,i+a/2,f+.03,s.w+.6,a,.04);for(let[n,s]of[[e,o],[d,t]])W(U,u[2],(n+s)/2,i+a/2,(f+r)/2,s-n-.02,a,r-f),Nf(n,s,r,i,i+a,u);W(U,u[2],s.x,i+s.low/2,r-.2,s.w,s.low,.4),Nf(o,d,r,i,i+s.low,u),W(U,u[2],s.x,i+(s.high+a)/2,r-.2,s.w,a-s.high,.4),Nf(o,d,r,i+s.high,i+a,u),W(U,Df,s.x,i+s.low,r+.22,s.w+.4,.12,.4),W(U,Df,s.x,i+s.high,r+.18,s.w+.4,.14,.3)}for(let[e,t]of o)W(U,`#3b2020`,e,i+t,r+.2,.5,.62,.16),W(U,Df,e,i+t+.36,r+.24,.72,.1,.2);W(U,`#a9765c`,l,i+a-.1,r+.14,c-.06,.2,.1),zf(e,t,n,r,i+a);for(let n=e+.4;n<t;n+=Q(.75,1.1))q(U,Df,[n,i+a-.14,r],[n+Q(-.04,.04),i+a-.16,r+Q(.38,.52)],.075)}var Uf=0,Wf=3.2,Gf=9.2,Kf=10.2,qf=5.2,Jf=e=>e<-23.3?e-qf:e,Yf=new Set,Xf=e=>{let t=U.children.length,n=Sl.children.length;e(),U.children.slice(t).forEach(e=>Yf.add(e)),Sl.children.slice(n).forEach(e=>Yf.add(e))};W(U,`#cfb06a`,0,-3,-24,60,5.8,110);for(let[e,t,n,r,i,a]of[[-14.5,-13,0,9,4.6,9],[14.5,-14,0,9,4.2,9],[-17,-29.5,0,8,11,24],[17,-30,0,9,10.6,24],[-17,-44,0,9,12.5,16],[17,-44,0,9,12.2,16]]){W(U,`#cdb878`,e,n+i/2,t,r,i,a),W(U,`#d9bf7c`,e,n+i,t,r-.6,.3,a-.6);for(let o=0;o<6;o++)Ff(e+Q(-r/2,r/2),n,t+a/2-.4,Q(1.6,2.8),i*Q(.55,1),1.4)}kf(-9.5,9.5,1,-13,.05,-1,Ef,ql,!0),Hf(-9.4,-.35,1.5,5.6,-.1,3.4,[[-6.8,2.3],[-4.1,1.3],[-2,2.4]]),Hf(2.35,9.3,1.5,4.5,-.1,3.1,[[3.9,2.1],[5.2,1.1],[7.4,2.1]]);for(let e of[-.25,2.25])W(U,`#fff0d4`,e,1.3,1.5,.35,2.7,.7);Bf(-5.4,-.1,5.6),Bf(6.4,-.1,4.5),Vf(-2.2,-.05,6.1,2.4),Vf(3.9,-.05,4.95,1.6),W(U,`#b3402a`,1,2.8,1.5,3.1,.34,.8);for(let[e,t]of[[-9.5,-2.1],[4.1,9.5]])Nf(e,t,1.2,0,1);((e,t,n,r)=>{for(let i=0;i<=8;i++)for(let a of[0,1])q(U,Df,[e+n*i/8,0,t+r*a],[e+n*i/8+Q(-.05,.05),.85,t+r*a],.07),i<8&&q(U,`#9b522a`,[e+n*i/8,.62,t+r*a],[e+n*(i+1)/8,.62,t+r*a],.05)})(-8.8,-7.6,4.6,3.6);var Zf=[];Rf(0,.1,-6.5,-5.8,0,()=>{Zf=eu();for(let e of Zf)e(1)}),Ff(-8,0,-11.2,3.4,2.6,2),kf(-.35,2.35,5.4,1.2,.02,-1);for(let e=5.6;e<21;e+=Q(.75,1))for(let t=-.9+Q(-.3,.3)+.3*Math.sin(e);t<2.5;){let n=Q(.7,1.3);W(U,Tf(ud),t+n/2,-.02+Q(0,.03),e,n-.12,.12,Q(.6,.8),Q(-.12,.12)),t+=n}for(let[e,t,n]of[[-3.6,6.8,.7],[-2.6,13.4,.6],[4.6,13,.8],[3.9,6,.5],[-5,16,.9]])wf(e,-.1,t,n);for(let[e,t]of[[-5.6,9.8],[6.4,8.4]])pd(e,-.1,t,1.1);Lf(1,3.2,-9,0,-13,Wf,ud),kf(-9.6,-.6,-11.2,-22,Wf,0,Ef,ql,!0),kf(2.6,9.6,-11.2,-22,Wf,0,Ef,ql,!0),kf(-.6,2.6,-13,-22,Wf,0,Ef,ql,!0);{let e=H(U,.1,Wf,-21.4);for(let t=0;t<6;t++)for(let n of[-1,1])W(e,Tf(ql),n*(1.75-t*.17+(t>3?-(t-3)*.12:0)),.24+t*.47,0,.95,.44,1.5);W(e,`#f0e1d0`,0,3,0,2.6,.5,1.6),W(e,`#2b2233`,0,1.3,-.35,2.3,2.9,.5),W(e,`#4fa6a8`,0,.25,.35,2.1,.12,1),W(e,`#8fd6cf`,-.3,.33,.5,.9,.03,.4);for(let t of[-1,1])W(e,`#e8d6c6`,t*1.15,.22,.75,.3,.5,1.5);W(e,`#f0e1d0`,0,.22,1.5,2.7,.5,.35),W(e,`#62b7b4`,0,.36,.95,2.05,.06,.9)}for(let[e,t]of[[-2.2,-19.6],[-2.8,-19.1],[2.3,-19.5]])Gl(U,e,Wf,t,.85);pd(-7.4,Wf,-15.6,1.25),wf(7.9,Wf,-20.2,.9),wf(8.6,Wf,-13,.7),W(U,`#f0e1d0`,5.6,3.5,-14.2,2.4,.3,.7),W(U,`#dbc5b5`,5.6,3.3000000000000003,-14.2,1.9,.3,.5),Xf(()=>{Lf(-4.2,1.7,-21.4,Wf,-31.8,Gf,ud,.25);for(let[e,t,n,r]of[[-6.1,-23.6,1.3,1.5],[-6.1,-27.4,5,1.5]])Ff(e,Wf,t,r,n,3.6);kf(-2.7,2.7,-21.9,-26,6.6,Wf,Ef,ql,!0);for(let[e,t,n,r,i]of[[-2.2,Wf,-21.25,1.9,2.7],[2.25,Wf,-21.25,1.6,1.9],[-.4,6.4,-22.5,2.6,1.6],[1.5,6.6,-25.4,2,1.8],[-1.5,8.600000000000001,-27.2,1.9,1.2]])If(e,t,n,r,i);kf(-2.7,2.7,-26,-30.8,8.600000000000001,6.6,Ef,ql,!0);for(let[e,t,n]of[[-1.7,-24.4,6.6],[1.8,-24.9,6.6],[.3,-29,8.600000000000001]])wf(e,n,t,.6);kf(6.9,9.6,-21.8,-31,6.1,Wf),kf(-9.6,-6.6,-21.8,-31,5.6,Wf),pd(8.3,6.1,-26,1.1),pd(-8.5,5.6,-24.4,.9),wf(8.2,6.1,-23,.6);for(let[e,t,n]of[[-8.4,2.2,2.6],[-7.4,1,2.9]])Ff(e,5.6,-28.2,t,n,2.4);W(U,ud[0],-7.65,6.9,-29.6,3.5,2.7,2.8),Hf(-9.4,-5.95,-31,-28.1,8.2,2.9,[[-8.7,1.8]],{x:-6.95,w:1.6,low:.75,high:2.45});for(let e of[-5.36,-3.5])W(U,`#f3dcb8`,e,10.25,-31.95,.36,2.3,.5);W(U,Df,-4.43,11.479999999999999,-31.95,2.5,.2,.62),W(U,`#d9b483`,-4.43,11.649999999999999,-31.95,2.7,.16,.8),Ul(-5.62,-31.35,4.4,Gf);for(let e of[-6.72,-5.38])W(U,Df,e,6.75,-25.3,.2,2.3,.3);W(U,Df,-6.05,7.95,-25.3,1.7,.2,.36);for(let e=0;e<5;e++)for(let t=0;t<2;t++)W(U,[`#fff3da`,`#dfc49b`,`#f2dbb4`][(e*2+t)%3],(e%2?[-6.45,-5.83]:[-6.27,-5.65])[t],5.82+e*.43,-25.32,(e%2?[.4,.76]:[.76,.4])[t],.37,.24,Q(-.05,.05));W(U,`#6b4630`,-6.05,6.75,-25.44,1.2,2.2,.1),Lf(4.6,3.6,-21.4,Wf,-31.8,Gf,[`#ffe6bf`,`#fff0d4`,`#f6d3af`]);for(let e of[-1,1]){for(let t=0;t<4;t++)W(U,`#fff0d4`,4.6+e*2.05,(4.1000000000000005+5.999999999999999*(t+1)/4)/2,-22.7-t*2.6,.55,4.1000000000000005+5.999999999999999*(t+1)/4,2.6);K(U,`#b3402a`,4.6+e*2.05,10.899999999999999,-31.4,.3,.24,1.9),K(U,`#b3402a`,4.6+e*2.05,4.6,-21.2,.3,.24,2.8)}}),kf(-9.6,-5.2,-25.6,-38,Gf,0,Ef,ql,!0),kf(-5.2,-3.2,-26.6,-38,Gf,3,Ef,ql,!0),kf(-3.2,2.6,-23.6,-38,Gf,3),kf(2.6,6.6,-26.6,-38,Gf,3),kf(6.6,10.2,-25.6,-38,Gf,0),Nf(-1.7,-1.1,-24,Gf,11.299999999999999);for(let e=-24;e>-36.5;e-=1.1)e<-26&&e>-28||(W(U,Tf([`#ffe9c6`,`#fff0d4`,`#f7dfb8`]),-1.4,10.2,e-.55,.6,2.1+Q(-.05,.05),1.1),W(U,`#b3402a`,-1.4,11.32,e-.55,.8,.16,1.12));for(let e of[-26.35,-28.25])W(U,`#fff0d4`,-1.4,10.5,e,.9,2.6,.42),W(U,`#1d6467`,-1.4,11.86,e,1.1,.2,.62);W(U,`#ffe6bf`,-1.4,9.25,-27.3,2.6,.08,1.5),K(U,`#cdb5a9`,-5.4,9.5,-30.4,.8,.9,.6),K(U,`#e8d6c6`,-5.4,9.95,-30.4,.5,.55,.32),q(U,Df,[-5.4,10.149999999999999,-30.4],[-4.5,10.25,-30],.05);for(let e=0;e<5;e++)Gl(U,-8.9+e%2*.7,Gf,-33+e*.75,1.05);Hf(-9.5,-7,-38.2,-36.5,Gf,2.5),W(U,Df,-8.25,10.18,-36.24,1.5,1.96,.2),W(U,`#a8322a`,-8.25,10.12,-36.14,1.14,1.8,.2);for(let e of[.45,1.4])W(U,`#6b3a24`,-8.25,Gf+e,-36.02,1.2,.14,.1);G(U,`#f0b04a`,-7.9,10.149999999999999,-36,.1,.13,.08),G(U,`#f0cfa2`,-3.2,9.7,-34.6,1.1,1,1.1),W(U,`#3b2020`,-3.2,9.649999999999999,-33.6,.7,.7,.2),K(U,`#7f2331`,4.6,9.245,-31.6,2.7,2.7,.06,28),K(U,`#f0b04a`,4.6,9.25,-31.6,2.5,2.5,.07,28),K(U,`#1d6467`,4.6,9.254999999999999,-31.6,2.35,2.35,.08,28),K(U,`#f0b04a`,4.6,9.26,-31.6,.6,.6,.09,12);for(let e=0;e<12;e++){let t=e*Math.PI/6;W(U,`#f0b04a`,4.6+1.3*Math.sin(t),9.299999999999999,-31.6+1.3*Math.cos(t),.22,.03,1.1,t)}W(U,`#fff0d4`,8.6,9.649999999999999,-31,1.5,.9,1),K(U,`#6b3a24`,8.6,10.18,-31,.4,.3,.16),G(U,`#ff9a2e`,8.6,10.399999999999999,-31,.22,.34,.22);function Qf(e,...t){for(let n=1;n<t.length;n++){let[r,i]=t[n-1],[a,o]=t[n],s=Math.hypot(a-r,o-i);for(let t=0;t<s;t+=.34){let n=$f(r,a,t/s)+Q(-.22,.22),c=$f(i,o,t/s)+Q(-.2,.2),l=Q(.5,.82);K(U,Tf([`#f4dc9c`,`#f7e2a8`,`#efd692`]),n,e+.03+Q(0,.01),c,l,l,.02,8),Q()<.2&&G(U,Tf(jf),n+Q(-1,1),e+.05,c+Q(-.3,.3),.09,.05,.08,t)}}}function $f(e,t,n){return e+(t-e)*n}Xf(()=>{Qf(.05,[1,.6],[1.2,-4],[.8,-8.6]),Qf(Wf,[1,-13.4],[.4,-17],[.3,-19]),Qf(Wf,[.4,-17],[-2.6,-18.6],[-4.2,-21]),Qf(Wf,[.4,-17],[3,-18.6],[4.6,-21])}),Xf(()=>{for(let[e,t,n]of[[-9,.2,.8],[-8.4,.3,.6],[8.6,.2,.75],[-9,-12.5,.9],[8.8,-12.4,.7]])Gl(U,e,.05,t,n);for(let[e,t,n]of[[-9.2,-2.5,.6],[9.2,-2.2,.7],[-9.3,-9.5,.5],[9.3,-8.5,.6]])wf(e,Uf,t,n)});function ep(e,t,n){for(let r of[0,2.1,4.2])q(U,`#5b2d1c`,[e+.3*Math.sin(r),t,n+.3*Math.cos(r)],[e,t+.85,n],.045);K(U,`#8a5a2c`,e,t+.95,n,.34,.2,.24,10);for(let[r,i,a]of[[-.11,.34,`#ff8a22`],[.09,.46,`#ffb12e`],[0,.26,`#ffe58a`]])K(U,a,e+r,t+1.06+i/2,n,.01,.13,i,6)}function tp(e,t,n){K(U,`#b4552f`,e,t+.24,n,.36,.26,.48,10);for(let r=0;r<6;r++)G(Sl,r%3?Tf(Mf):`#c4465a`,e+Q(-.24,.24),t+.56+Q(0,.2),n+Q(-.18,.18),.2,.17,.2,r,!0)}for(let e of[2.2,7])ep(e,Gf,-36.5);for(let[e,t]of[[-.4,-37.6],[.6,-37.6],[8.4,-37.6],[9.3,-37.6],[9.4,-25.9],[8.2,-25.8]])tp(e,Gf,t);K(U,`#fbe2b4`,4.6,9.235,-31.6,3.05,3.05,.05,28),K(U,`#1d6467`,4.6,9.229999999999999,-31.6,3.3,3.3,.04,28);for(let e of[-1,1]){W(U,`#f0b04a`,4.6+e*1.82,10.29,-45,.14,.06,13);for(let t=-38.8;t>-51.3;t-=.62)W(U,`#ffd98a`,4.6+e*1.5,10.309999999999999,t,.24,.03,.24,Math.PI/4)}K(U,`#f0b04a`,4.6,10.309999999999999,-43,1.3,1.3,.04,24),K(U,`#1d6467`,4.6,10.33,-43,1.14,1.14,.04,24);for(let e=0;e<12;e++)W(U,`#f0b04a`,4.6+.6*Math.sin(e*Math.PI/6),10.36,-43+.6*Math.cos(e*Math.PI/6),.14,.02,.8,e*Math.PI/6);for(let e of[2.2,7])ep(e,Kf,-39.2);function np(e,...t){for(let n=1;n<t.length;n++){let[r,i]=t[n-1],[a,o]=t[n],s=Math.hypot(a-r,o-i),c=-(o-i)/s,l=(a-r)/s;for(let t=.2;t<s;t+=Q(.3,.6)){let n=Q()<.5?-1:1,u=Q(.75,1.15),d=$f(r,a,t/s)+c*n*u,f=$f(i,o,t/s)+l*n*u;Wl(d,e+.02,f,Q(.22,.42)),Q()<.3&&G(U,Tf(jf),d+Q(-.2,.2),e+.05,f,Q(.08,.18),.07,.11,t),G(U,Tf([`#d9b861`,`#e3c46e`,`#cdac55`]),d-c*n*.35,e+.022,f-l*n*.35,Q(.22,.4),.015,Q(.2,.34),t)}}}function rp(e,t,n,r){for(let i=0;i<6;i++)G(U,Tf([`#a8a046`,`#97973f`,`#b5a94b`,`#bda443`]),e+Q(-r,r)*.7,t+.008+i*.003,n+Q(-r,r)*.4,r*Q(.45,.75),.012,r*Q(.3,.5),Q(0,3));for(let i=0;i<r*9;i++)Wl(e+Q(-r,r),t+.02,n+Q(-r,r)*.6,Q(.2,.42));if(r>.8)for(let i=0;i<3;i++)G(U,Tf(jf),e+Q(-r,r),t+.08,n+Q(-r,r)*.5,Q(.12,.26),.13,.17,i)}function ip(e,t,n,r,i){for(let a=0;a<r*16;a++){let o=e+Q(-r,r),s=n+Q(-r,r)*.45,c=Q(.14,.34);q(Sl,`#78922d`,[o,t,s],[o+Q(-.05,.05),t+c,s],.016),G(Sl,i,o,t+c,s,.075,.065,.075,a,!0)}}Xf(()=>{np(.05,[1,.6],[1.2,-4],[.8,-8.6]),np(Wf,[1,-13.4],[.4,-17],[-2.6,-18.6],[-4.2,-20.8]),np(Wf,[.4,-17],[3,-18.6],[4.6,-20.8]);for(let[e,t,n,r]of[[-3.2,-11.9,.7,`#fff6e2`],[6.8,-12,.8,`#c4465a`],[-7.6,-19.6,.8,`#f2c23e`]])ip(e,Wf,t,n,r);for(let[e,t,n,r]of[[-6.8,-.3,.8,`#c4465a`],[7.4,-9.8,.9,`#fff6e2`]])ip(e,.05,t,n,r);for(let[e,t,n]of[[-7,-.9,1.4],[-3.4,-.4,.8],[6.6,-.6,1.1],[-8.2,-5,1],[8.2,-3.6,1.2],[7.6,-9.6,1.3],[-7.6,-9.8,1.1],[3.6,-5.4,.7],[-3.4,-7.2,.6],[5,-11,.8]])rp(e,.05,t,n);for(let[e,t,n]of[[-3.4,-12.2,1],[6.6,-12.4,1.1],[-7.8,-19.2,1.2],[7.6,-19.4,1],[-7.6,-13,.9],[3.4,-14,.6],[-1.8,-15.6,.6],[7.8,-15,.8]])rp(e,Wf,t,n);pd(-8.6,Uf,-1.6,1.15),pd(8.5,Uf,-10.4,1.05),pd(8.2,Wf,-18.4,1.1),Vf(-6.6,Wf,-21.1,2.6);for(let e=0;e<4;e++)for(let t=0;t<7-e;t++)q(U,t%2?`#8a4f2e`:`#a2653c`,[8.5,.18+e*.23,-6.6-t*.26-e*.13],[9.4,.18+e*.23,-6.6-t*.26-e*.13],.13)}),Vf(-7.4,Gf,-37.3,2.2),Lf(4.6,4.2,-36.4,Gf,-38,Kf,[`#b3402a`,`#c9512f`]),Lf(-6,1.5,-36.8,Gf,-38,Kf,ud),kf(-9.6,10.2,-38,-52,Kf,8.2,[`#e9b98a`,`#f0c79b`,`#e6b083`]),W(U,`#7f2331`,4.6,10.25,-45,3.4,.08,13),W(U,`#8a4f2e`,7.1,10.92,-41.3,2,.12,.8);for(let e of[6.3,7.9])for(let t of[-41.6,-41])q(U,Df,[e,Kf,t],[e,10.899999999999999,t],.06);for(let[e,t]of[[6.5,-41.4],[7.7,-41.2]])K(U,`#f0b04a`,e,11.059999999999999,t,.1,.07,.18);G(U,`#c98a4b`,7.1,11.059999999999999,-41.35,.26,.13,.2);for(let e of[.2,9])for(let t of[-39,-44.5])K(U,`#a8322a`,e,12.1,t,.42,.33,3.8),W(U,`#fff0d4`,e,14.149999999999999,t,1.2,.36,1.2),K(U,`#1d6467`,e,10.399999999999999,t,.5,.55,.4);for(let e=0;e<11;e++){let t=-8.7+e*1.8;W(U,e%2?`#1d6467`:`#7f2331`,t,11.899999999999999,-52,1.78,3.2,.5),W(U,`#f0cfa2`,t,12,-51.72,.62,.62,.06).rotation.z=Math.PI/4}W(U,`#fff0d4`,.3,13.6,-52,19.9,.35,.7),W(U,`#fff0d4`,.3,10.35,-52,19.9,.4,.7);for(let[e,t]of[[-9.6,-7],[-5,1.9],[7.3,10.2]])W(U,`#fff0d4`,(e+t)/2,10.799999999999999,-38.3,t-e,1.2,.5),W(U,`#1d6467`,(e+t)/2,11.45,-38.3,t-e,.16,.62);for(let[e,t,n,r]of[[-13,4.7,-12,1.2],[13.4,4.3,-13,1.3],[-15,11.1,-22,1.3],[15.4,10.7,-23,1.2],[-14.6,11.1,-31,1.1],[15,12.3,-40,1.3],[-14.6,12.6,-41,1.3],[-13,0,-3,1.2],[13,0,-1,1.3]])pd(e,t,n,r);for(let e=0;e<26;e++){let t=e%2?1:-1,n=-Q(0,46),r=n>-9?0:n>-17.5?4.5:n>-36?11:12.5;wf(t*Q(11.6,15.5),r,n,Q(.5,1))}for(let e of[...U.children,...Sl.children])Yf.has(e)||(e.position.z=Jf(e.position.z));jl(U),jl(Sl);var ap=(e,t,n)=>e+(t-e)*n,op=(e,t,n)=>e>=t&&e<=n;function sp(e,t){if(t>.6)return t<5.8?op(e,0,2)?0:void 0:t<10.4&&op(e,-1,2.9)?0:void 0;if(!(t>-3&&!op(e,-.6,2.6))&&!(e<-5.7&&t<-28&&t>-33.3)){if(op(e,-.5,2.5)&&op(t,-13,-9))return ap(0,Wf,(-9-t)/4);if(op(t,-31.8,-21.4)){let n=(-21.4-t)/10.4,r=ap(Wf,Gf,n);if(Math.abs(e+4.2-.25*Math.sin(n*5))<.72||Math.abs(e-4.6)<1.65)return r}if(t<-21.4){if(t>-28.8)return;t+=qf}if(op(e,2.7,6.5)&&op(t,-38,-36.4))return ap(Gf,Kf,(-36.4-t)/1.6);if(op(e,-6.65,-5.35)&&op(t,-38,-36.8))return ap(Gf,Kf,(-36.8-t)/1.2);if(op(e,-9.2,9.2)&&op(t,-10.8,.6))return 0;if(op(e,-9.3,9.3)&&op(t,-21.4,-11.5))return Wf;if(op(e,-9.3,9.9)&&op(t,-37.8,-26.6)||op(e,-2.8,2.2)&&op(t,-26.6,-23.9))return Gf;if(op(e,-9.3,9.9)&&op(t,-51.5,-38))return t>-38.7&&!(op(e,-6.8,-5.2)||op(e,2.2,7))?void 0:Kf}}var cp=[[-2.2,-21.25,.75],[2.25,-21.25,.65],[-8.6,-1.6,.55],[8.5,-10.4,.55],[8.2,-18.4,.55],[8.9,-7.5,.8],[-2.2,-19.6,.45],[-2.8,-19.1,.45],[2.3,-19.5,.45],[-7.4,-15.6,.55],[5.6,-14.2,.9],[7.9,-20.2,.7],[8.6,-13,.6],[-5.4,-30.4,1],[-3.2,-34.6,1.2],[8.6,-31,.95],[9.4,-29.2,.5],[7.2,-29.4,.5],[.2,-39,.6],[9,-39,.6],[.2,-44.5,.6],[9,-44.5,.6],[2.55,-26.2,.3],[6.65,-26.2,.3],[2.55,-21.2,.3],[6.65,-21.2,.3],...[0,1,2,3,4].map(e=>[-8.9+e%2*.7,-33+e*.75,.5])],lp=[[-9,-4,-7.8,-3.8],[-9.6,-6.1,-12.4,-10.1],[-1.8,2,-21.6,-19.5],[-1.8,-1,-36.6,-28.1],[-1.8,-1,-26.5,-23.4],[6.1,8.1,-41.7,-40.9],[-9.7,-6.95,-38.5,-36.1]];for(let e of cp)e[1]=Jf(e[1]);for(let e of lp)e[3]<-23&&(e[2]-=qf,e[3]-=qf);cp.push([-5.36,-31.95,.2],[-3.5,-31.95,.2]);var up=[];function dp(e,t,n=!0){let r=sp(e,t);if(r!==void 0&&!cp.some(([n,r,i])=>Math.hypot(e-n,t-r)<i+.18)&&!lp.some(([n,r,i,a])=>e>n-.15&&e<r+.15&&t>i-.15&&t<a+.15)&&!(n&&up.some(r=>{let i=Math.hypot(e-r.x,t-r.z);return i<r.r&&(n===!0||i<Math.hypot(n.x-r.x,n.z-r.z))})))return r}function fp(e,t,n=!0){let r=Math.hypot(t.x-e.x,t.z-e.z),i=Math.max(1,Math.ceil(r/.12)),a=sp(e.x,e.z)??0;for(let r=1;r<=i;r++){let o=dp(ap(e.x,t.x,r/i),ap(e.z,t.z,r/i),n&&e);if(o===void 0||Math.abs(o-a)>.2)return!1;a=o}return!0}var pp=.4,mp=50,hp=e=>({x:-9.6+e%mp*pp,z:10.4-Math.floor(e/mp)*pp}),gp=new Map;for(let e=0;e<8650;e++){let t=hp(e);if(dp(t.x,t.z,!1)===void 0)continue;let n=[];for(let[r,i]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let a=e%mp+r,o=e+r+i*mp;a<0||a>=mp||o<0||o>=8650||fp(t,hp(o),!1)&&n.push(o)}gp.set(e,n)}function _p(e,t,n=!1){if(fp(e,t))return[t];let r=(e,t)=>{let n=-1,r=9e9;for(let i of gp.keys()){let a=hp(i),o=Math.hypot(a.x-e.x,a.z-e.z);o<r&&(!t||fp(e,a,!1))&&(r=o,n=i)}return n},i=r(e,!0),a=r(t,!1);if(i<0||a<0)return[];let o=new Map([[i,0]]),s=new Map,c=new Set([i]),l=hp(a);for(;c.size;){let e=-1,t=9e9;for(let n of c){let r=hp(n),i=o.get(n)+Math.hypot(r.x-l.x,r.z-l.z);i<t&&(t=i,e=n)}if(e===a)break;c.delete(e);let r=hp(e);for(let t of gp.get(e)){let i=hp(t);if(n&&t!==a&&up.some(e=>Math.hypot(i.x-e.x,i.z-e.z)<e.r+.15))continue;let l=o.get(e)+Math.hypot(r.x-i.x,r.z-i.z);l<(o.get(t)??9e9)&&(o.set(t,l),s.set(t,e),c.add(t))}}if(!s.has(a))return[];let u=[hp(a)];for(let e=a;s.has(e);)e=s.get(e),u.unshift(hp(e));let d=[],f=e;for(;u.length;){let e=u.length-1;for(;e>0&&!fp(f,u[e]);)e--;f=u[e],d.push(f),u.splice(0,e+1)}return d}var vp=(e,t,n,r,i=.62)=>{n=Jf(n);let a=$l(e),o=sp(t,n);a.root.position.set(t,o+.05,n),a.root.rotation.y=r;let s={x:t,z:n,r:i};return up.push(s),{p:a,turn:r,spot:s,looks:!1}},yp=$l(`beggar`),bp=H(pl,1.5,9.26,-41.35,.3);for(let[e,t,n,r,i]of[[0,0,1.05,.7,`#a9683c`],[.35,-.1,.8,.6,`#c58a55`],[-.45,.1,.6,.55,`#e6cfa6`]])G(bp,i,e,.04,t,n,.1,r);jl(bp,void 0,!1);var xp=$l(`queen`);xp.root.position.set(-6.95,7.5,-28.7);var Sp=[vp(`maid`,-6.7,-30.2,1.6),vp(`antinous`,5.5,-42,0),vp(`guest`,7.2,-42.6,-.4)];for(let e of Sp)e.looks=e.p.root.name===`guest`||e.p.root.name===`antinous`;function Cp(e,t,n,r=0,i={}){let a=$l(e),o=n.map(e=>({x:e.x,z:Jf(e.z)})),s=o.map((e,t)=>{let r=e;return[...n[t].via??[],o[(t+1)%o.length]].flatMap(e=>{let t=_p(r,e);return r=e,t})}),c=H(a.root);if(i.load===`jar`&&Gl(c,0,0,0,.62),i.load===`tray`){W(c,Df,0,0,0,1,.07,.6);for(let[e,t]of[[-.27,.05],[.05,-.1],[.3,.08]])G(c,`#d99a55`,e,.13,t,.19,.13,.16)}i.load&&jl(c,void 0,!1);let l={p:a,role:e,pace:t,halts:n,ways:s,load:c,looks:!!i.looks,halt:r,leg:-1,path:void 0,rest:n[r].rest,on:{...o[r]},off:0,blocked:0,head:n[r].face,holds:`none`,hold:0,r:.5,x:o[r].x,z:o[r].z},u=n[(r+n.length-1)%n.length];return l.holds=n[r].here??u.then??`none`,a.root.position.set(l.x,sp(l.x,l.z)+.05,l.z),a.root.rotation.y=l.head,up.push(l),l}var wp=[{x:-4.2,z:-21},{x:-3.96,z:-24},{x:-4.05,z:-26.6},{x:-4.34,z:-29.2},{x:-4.44,z:-32.2}],Tp=[...wp].reverse(),Ep=Math.PI,Dp=e=>({x:e,z:-19.15,rest:7,face:Ep,here:`set`,then:`head`,via:wp}),Op=(e,t)=>({x:e,z:t,rest:4,face:-Ep/2,then:`hip`,via:Tp}),kp=[Cp(`maid`,1.55,[Dp(1.35),Op(-7.3,-32.3)],0,{load:`jar`}),Cp(`maid`,1.55,[Dp(-.75),Op(-7.3,-31.4)],1,{load:`jar`})],Ap=[...kp,Cp(`farmer`,1.5,[{x:-3.5,z:-5.9,rest:26,face:-Ep/2,via:[{x:-1.6,z:-15},{x:-4.4,z:-17.2},...wp,{x:-2.4,z:-32.5}]},{x:.6,z:-29,rest:9,face:Ep/2,via:[{x:-2.4,z:-32.5},...Tp,{x:-4.4,z:-17.2},{x:-1.6,z:-15}]}]),Cp(`goatherd`,1.7,[{x:7.9,z:-28,rest:24,face:.1},{x:7.4,z:-8.2,rest:16,face:-.6}],0,{looks:!0}),Cp(`servant`,1.6,[{x:-3.2,z:-32.9,rest:6,face:Ep,then:`tray`,via:[{x:-6,z:-41.4},{x:-6,z:-44.2}]},{x:7,z:-40.3,rest:5,face:Ep,then:`none`,via:[{x:-6,z:-44.2},{x:-6,z:-41.4}]}],0,{load:`tray`})],jp={none:[0,0,0,0],head:[0,2.02,.05,0],hip:[-.62,.86,.12,.35],set:[0,.52,.95,0],tray:[0,1.12,.78,0]},Mp=-99,Np=0;function Pp(e,t,n=e.halts[t].rest,r){let i=e.halts[t],a=r??{x:i.x,z:Jf(i.z)},o=e.halts[(t+e.halts.length-1)%e.halts.length];Object.assign(e,{halt:t,leg:-1,path:void 0,rest:n,hold:0,off:0,blocked:0,head:i.face,holds:i.here??o.then??`none`,x:a.x,z:a.z}),e.on.x=a.x,e.on.z=a.z}function Fp(e,t,n,r=`none`){let i=e.on;e.path=n.flatMap(e=>{let t=_p(i,e);return i=e,t}),e.halt=(t+e.halts.length-1)%e.halts.length,e.leg=0,e.holds=r}var Ip=1e9,Lp=Cp(`guest`,1.7,[{x:5.9,z:-29.7,rest:Ip,face:-1.6},{x:4.6,z:-43.6,rest:Ip,face:.3}]),Rp=Cp(`guest`,1.7,[{x:5.5,z:-32.2,rest:Ip,face:-.9},{x:3.3,z:-44.2,rest:Ip,face:.6}]),zp=Cp(`son`,1.5,[{x:2.7,z:-29.7,rest:Ip,face:1.55},{x:3.3,z:-29.7,rest:Ip,face:1.55}]),Bp=[Lp,Rp,zp];Ap.push(...Bp);var Vp=Cp(`nurse`,1.3,[{x:-7.6,z:-28.7,rest:Ip,face:1.2},{x:-6.75,z:-35,rest:Ip,face:-2.2}]),Hp=Cp(`shepherd`,1.5,[{x:4.1,z:-5.4,rest:14,face:.9},{x:6.9,z:-17,rest:Ip,face:-1.9}]);Ap.push(Vp,Hp);{let e=H(Vp.p.root,.34,.8,.36);q(e,`#f0b04a`,[0,0,0],[.02,-.34,.03],.045),W(e,`#f0b04a`,.07,-.31,.03,.14,.05,.05),K(e,`#f0b04a`,0,.05,0,.09,.09,.05).rotation.x=Math.PI/2,jl(e,void 0,!1)}var Up=sd(),Wp={x:5.9,z:-4.6,r:.95};up.push(Wp),Up.root.traverse(e=>e.castShadow=!1);var Gp=0,Kp=!1;{let e=new oi(new Si(1,20),new Jr({color:`#4a2a2a`,transparent:!0,opacity:.2,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.scale.set(.7,1.2,1),e.position.y=.07,e.name=`shade`,Up.root.add(e)}function qp(e){let t=Hp.x-Wp.x,n=Hp.z-Wp.z,r=Math.hypot(t,n),i=0;if(Hp.halt===1&&Hp.leg<0&&r<2.4&&(Kp=!0),r>2.1&&!Kp){i=Math.min(r-2.1,1.7*e);let a=Wp.x+t/r*i,o=Wp.z+n/r*i;Math.hypot($.x-a,$.z-o)>1.05||Math.hypot($.x-Wp.x,$.z-Wp.z)<Math.hypot($.x-a,$.z-o)?(Wp.x=a,Wp.z=o,Up.root.rotation.y=Bm(Up.root.rotation.y,Math.atan2(t,n),e*3)):i=0}Gp+=i*3.4;let a=sp(Wp.x,Wp.z);Up.root.position.set(Wp.x,a===void 0?Up.root.position.y:ap(Up.root.position.y,a+.04,Math.min(1,e*9)),Wp.z),Up.legs.forEach((e,t)=>e.rotation.x=i?.32*Math.sin(Gp+(t%3?Math.PI:0)):e.rotation.x*.8),Up.head.rotation.x=.1+.07*Math.sin(Dm*.9),Up.tail.rotation.z=.25*Math.sin(Dm*1.7)}var Jp={x:1.4,z:-47.1};{let e=H(pl,Jp.x,10.25,Jp.z);W(e,Df,0,.36,0,.72,.1,.56);for(let t of[-.27,.27])for(let n of[-.2,.2])q(e,`#5b2d1c`,[t,.34,n],[t*1.2,0,n*1.2],.05);jl(e,void 0,!1)}{let e=H(zp.p.root,-.42,.86,.05);q(e,`#5b2d1c`,[0,.1,.12],[-.08,-.62,-.2],.06),q(e,`#f0b04a`,[0,.1,.12],[.02,.3,.2],.045),jl(e,void 0,!1)}function Yp(e,t){e.root.traverse(e=>{let n=e.isMesh&&e.geometry.attributes.color;if(n){for(let[e,r]of t){let t=new bn(e),i=new bn(r);for(let e=0;e<n.count;e++)Math.abs(n.getX(e)-t.r)+Math.abs(n.getY(e)-t.g)+Math.abs(n.getZ(e)-t.b)<.01&&n.setXYZ(e,i.r,i.g,i.b)}n.needsUpdate=!0}})}var Xp=[[`#97589c`,`#b8231c`],[`#794080`,`#6e0d10`],[`#751630`,`#b8231c`],[`#7d1230`,`#6e0d10`]];for(let e of[Lp.p,Rp.p,...Sp.map(e=>e.p)])Yp(e,Xp);Yp(zp.p,[[`#ffebba`,`#ffffff`],[`#3d4781`,`#1180e0`],[`#304079`,`#1180e0`]]);var Zp=H(zp.p.root);for(let e=0;e<9;e++){let t=-1.2+e%5*.6,n=1.36-e*.075,r=.4+(1.36-n)*.12;G(Zp,e%2?`#a3164a`:`#8a1240`,Math.sin(t)*r,n,Math.cos(t)*r*.86,.15,.19,.12,t)}jl(Zp,void 0,!1);var Qp=H(pl,0,0,0);for(let[e,t,n]of[[0,0,.36],[.3,.16,.22],[-.24,.24,.16]])G(Qp,`#8a1240`,e,0,t,n,.025,n*.8);jl(Qp,void 0,!1),Qp.visible=!1;var $p=H(Lp.p.right,.14,-.5,.3);K($p,`#f0b04a`,0,.08,0,.13,.08,.2),jl($p,void 0,!1);var em=H(pl);for(let e=0;e<6;e++)G(em,`#7a1537`,0,0,e/6,.07-e*.005,.07,.12);jl(em,void 0,!1),em.visible=!1;function tm(e,t){let n=0,r=e.halts[e.halt];if(e.hold>0)e.hold-=t,e.head=Bm(e.head,Math.atan2($.x-e.x,$.z-e.z),t*5);else if(e.leg<0){e.rest-=t,e.off*=1-Math.min(1,t*4);let n=e.looks&&Math.hypot($.x-e.x,$.z-e.z)<6.5&&Math.abs(sp($.x,$.z)-sp(e.x,e.z))<1.5;e.head=Bm(e.head,n?Math.atan2($.x-e.x,$.z-e.z):r.face,t*4);let i=e.role===`maid`&&e.halt===0,a=e.role===`maid`&&wh?e.halt===1:i&&(Dm-Mp<14||Np<3&&e===kp[0]&&$.z>-21.4);e.rest<=0&&!a&&(i&&(Mp=Dm),e.leg=0,e.holds=r.then??`none`)}else{let r=e.path??e.ways[e.halt],i=r[e.leg],a=i.x-e.on.x,o=i.z-e.on.z,s=Math.hypot(a,o),c=Math.min(s,e.pace*t),l=Math.hypot(e.x+a/(s||1)*c-$.x,e.z+o/(s||1)*c-$.z),u=Math.hypot(e.x-$.x,e.z-$.z),d=Ap.some(t=>{if(t===e||Ap.indexOf(t)>Ap.indexOf(e))return!1;let n=Math.hypot(t.x-e.x,t.z-e.z);return n<.95&&Math.hypot(e.x+a/(s||1)*c-t.x,e.z+o/(s||1)*c-t.z)<n});(l<.9&&l<u||d)&&e.blocked<2?e.blocked+=t:(l>1.4&&!d&&(e.blocked=0),e.on.x+=a/(s||1)*c,e.on.z+=o/(s||1)*c,n=c,s>.05&&(e.head=Bm(e.head,Math.atan2(a,o),t*6)),s<.05&&++e.leg>=r.length&&(e.leg=-1,e.path=void 0,e.halt=(e.halt+1)%e.halts.length,e.rest=e.halts[e.halt].rest,e.holds=e.halts[e.halt].here??e.holds));let f=e.blocked>=2?.6:.36;e.off+=((nm(e,f)?f:nm(e,.18)?.18:0)-e.off)*Math.min(1,t*4)}e.x=e.on.x-Math.cos(e.head)*e.off,e.z=e.on.z+Math.sin(e.head)*e.off,e.p.root.position.set(e.x,(sp(e.x,e.z)??sp(e.on.x,e.on.z))+.05,e.z),e.p.root.rotation.y=e.head,e.p.pose(Dm+e.pace*9,n,t);let[i,a,o,s]=jp[e.holds];e.load.visible=e.holds!==`none`,e.load.position.set(i,a,o),e.load.rotation.z=s,e.holds===`head`&&e.p.right.rotation.set(-2.75,0,-.25),(e.holds===`tray`||e.holds===`set`)&&(e.p.arm.rotation.x=e.p.right.rotation.x=-.75)}function nm(e,t){let n=dp(e.on.x-Math.cos(e.head)*t,e.on.z+Math.sin(e.head)*t,!1),r=sp(e.on.x,e.on.z);return n!==void 0&&Math.abs(n-r)<.4}Rf(0,9.25,9.4,Jf(-29.2),.5,()=>ld(1)),Rf(0,9.25,7.2,Jf(-29.4),-.6,()=>ld(0)),pl.traverse(e=>{e.isMesh&&e.material.transparent&&e.name!==`shade`&&(e.visible=!1)});var rm=new Ma(0xffc77e,3.05);rm.position.set(-26,44,22),rm.target.position.set(0,4,-26),Object.assign(rm.shadow.camera,{left:-34,right:34,top:38,bottom:-38,far:150}),rm.shadow.mapSize.set(2048,2048),rm.shadow.bias=-6e-4,rm.shadow.normalBias=.04,rm.castShadow=!0,pl.add(rm,rm.target,new _a(0xf3e4f6,0xd99a78,1.3)),pl.background=new bn(`#cdb878`);{let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`#ffffffcc`),n.addColorStop(1,`#ffffff00`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new _i(e);for(let[e,t,n,i]of[[2.2,10.5,Jf(-36.5),2.6],[7,10.5,Jf(-36.5),2.6],[2.2,11.5,Jf(-39.2),2.6],[7,11.5,Jf(-39.2),2.6],[8.6,10.5,Jf(-31),2.4],[-3.2,9.899999999999999,Jf(-33.4),2]]){let a=new Vr(new Dr({map:r,color:`#ff9a35`,transparent:!0,depthWrite:!1,blending:2,opacity:.55}));a.position.set(e,t,n),a.scale.set(i,i,1),pl.add(a)}}var im=(e,t,n)=>{for(let r=0;r<9;r++)G(U,Tf(jf),e+.4*Math.cos(r*.7),t+.08,n+.4*Math.sin(r*.7),.14,.1,.14,r);for(let[r,i,a]of[[-.11,.3,`#ff8a22`],[.1,.42,`#ffb12e`],[0,.24,`#ffe58a`]])K(U,a,e+r,t+.1+i/2,n,.01,.12,i,6)},am=[{x:-5.6,y:Uf,z:-1.6}],om={x:-3.2,y:10,z:Jf(-34.6)},sm=H(pl);for(let e of am)im(e.x,e.y+.05,e.z);{let e=U.children.filter(e=>e.userData.c);sm.add(...e),jl(sm,void 0,!1)}cp.push(...am.map(e=>[e.x,e.z,.55]));var cm=[...am,om].flatMap((e,t)=>Array.from({length:8},(n,r)=>{let i=new oi(new Pi(1),new Jr({color:`#fff3df`,transparent:!0,opacity:.2,depthWrite:!1}));return i.name=`shade`,pl.add(i),{m:i,h:e,u:r/8+t*.06}})),lm=Array.from({length:44},(e,t)=>{let n=new oi(new Fi(.035),new Jr({color:`#fff3b0`,transparent:!0,opacity:.8,depthWrite:!1,blending:2}));return n.name=`shade`,pl.add(n),{m:n,x:Q(-9,9),y:t<22?Q(.5,2.6):Wf+Q(.5,2.6),z:t<22?Q(-12,0):Q(-21,-12),p:Q(0,7)}}),um=[[-2.6,Uf,-8.2],[-1.9,Uf,-8.9],[-3.3,Uf,-9.1],[3.6,Wf,-15.2],[4.2,Wf,-16],[3,Wf,-16.3]].map(([e,t,n],r)=>{let i=H(pl),a=H(i);G(a,r%3?`#f4eee4`:`#b9b3bd`,0,.17,0,.13,.12,.2),G(a,`#f4eee4`,0,.29,.15,.08),q(a,`#e59a3a`,[0,.28,.21],[0,.26,.3],.028,.008),G(a,`#d9d3cb`,0,.17,-.2,.08,.04,.13),jl(a,void 0,!1);let o=[-1,1].map(e=>{let t=H(i,e*.09,.2,0);return Al(t,`#e9e3da`,[[0,0,-.14],[0,0,.1],[e*.34,.02,-.06]]),jl(t,void 0,!1),t});return i.position.set(e,t+.06,n),i.rotation.y=r*2.1,{g:i,wings:o,x:e,y:t+.06,z:n,away:0,i:r}}),dm=[Ql(0),Ql(2)],fm=[{x:3.4,z:-1.6},{x:-7.2,z:-2.8}];dm.forEach((e,t)=>{e.parts.shadow.visible=!1,e.parts.root.position.set(fm[t].x,.06,fm[t].z),e.parts.root.rotation.y=t?1.2:-.8});function pm(e){for(let e of cm){let t=(Dm*.07+e.u)%1;e.m.position.set(e.h.x+t*1.4+.2*Math.sin(Dm+t*6),e.h.y+.6+t*4.2,e.h.z),e.m.scale.setScalar(Math.sin(Math.min(1,t*1.1)*Math.PI)*(.14+t*.42))}for(let e of lm)e.m.position.set(e.x+.6*Math.sin(Dm*.21+e.p),e.y+.35*Math.sin(Dm*.4+e.p*2),e.z+.5*Math.cos(Dm*.17+e.p));for(let t of um){!t.away&&Math.hypot($.x-t.x,$.z-t.z)<1.9&&Math.abs(Om-t.y)<1&&(t.away=.001),t.away&&(t.away+=e,t.away>14&&Math.hypot($.x-t.x,$.z-t.z)>4&&(t.away=0));let n=Math.min(1,t.away/2.2),r=t.away>0&&t.away<2.2;t.g.position.set(t.x+n*(t.i%2?5:-5),t.y+n*5.5,t.z-n*3),t.g.visible=t.away<2.2,r&&(t.g.rotation.y=t.i%2?2.1:-2.1),t.g.rotation.x=!t.away&&Math.sin(Dm*2.3+t.i*1.7)>.6?.55:0,t.wings.forEach((e,n)=>e.rotation.z=r?(n?1:-1)*Math.sin(Dm*28+t.i):0)}dm.forEach((t,n)=>{let r=t.parts,i=r.root.position,a=Math.hypot($.x-i.x,$.z-i.z),o=Om<1,s=fm[n],c=!n&&o&&a<6&&$.z<.4&&$.z>-9?{x:$.x,z:$.z}:s,l=Math.hypot(c.x-i.x,c.z-i.z),u=l>(c===s?.1:1.6)?Math.min(l,2.4*e):0;u?(i.x+=(c.x-i.x)/l*u,i.z+=(c.z-i.z)/l*u,r.root.rotation.y=Bm(r.root.rotation.y,Math.atan2(c.x-i.x,c.z-i.z),e*7)):o&&a<5&&(r.root.rotation.y=Bm(r.root.rotation.y,Math.atan2($.x-i.x,$.z-i.z),e*3));let d=u?Math.sin(15*Dm+n):0;r.legs.forEach((e,t)=>e.rotation.x=d*(t===0||t===3?.7:-.7)),r.tail.rotation.y=Math.sin(Dm*(o&&a<4?15:3)+n)*(o&&a<4?.8:.2),r.head.rotation.x=.08*Math.sin(2*Dm+n),r.ears.forEach(e=>e.rotation.x=d*.4)})}var mm=e=>{let t=new oi(new Si(.5,18),new Jr({color:`#4a2a2a`,transparent:!0,opacity:.26,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.07,e.root.add(t),e.root.traverse(e=>e.castShadow=!1)};[yp,...Ap.map(e=>e.p)].forEach(mm),xp.root.traverse(e=>e.castShadow=!1);var hm=new fl({antialias:!0,powerPreference:`high-performance`});hm.shadowMap.enabled=!0,hm.shadowMap.type=1,hm.shadowMap.autoUpdate=!1,hm.shadowMap.needsUpdate=!0;var gm=hm.domElement;document.getElementById(`view`).append(gm);var _m=new Aa(-1,1,1,-1,.1,160),vm=new B(0,28,31).multiplyScalar(1.6),ym=new B,bm=new B,xm=28/Math.hypot(28,31);function Sm(){let e=innerWidth,t=innerHeight,n=e/t,r=Math.max(16.95,10.3/n)/1.16;hm.setPixelRatio(Math.min(2,devicePixelRatio)),hm.setSize(e,t),Object.assign(_m,{top:r/2,bottom:-r/2,right:r*n/2,left:-r*n/2}),_m.updateProjectionMatrix()}addEventListener(`resize`,Sm),Sm();var $={x:1,z:8.8},Cm=Math.PI,wm=[],Tm,Em=1,Dm=0,Om=0,km=!1,Am=new Set,jm={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};addEventListener(`keydown`,e=>{sg.hidden?(Zm&&(jm[e.key]||e.key===` `||e.key===`Enter`)&&(document.body.classList.remove(`asleep`),gh()),jm[e.key]&&(Am.add(e.key),e.preventDefault())):(e.key===` `||e.key===`Enter`)&&(e.preventDefault(),dg())}),addEventListener(`keyup`,e=>Am.delete(e.key)),addEventListener(`blur`,()=>Am.clear());var Mm=()=>!!Tm&&(Tm.moved||performance.now()-Tm.since>220),Nm=0;gm.onpointerdown=e=>{Zm?(document.body.classList.remove(`asleep`),gh()):(Nm=e.timeStamp,gm.setPointerCapture(e.pointerId),Tm={x:e.clientX,y:e.clientY,since:performance.now(),moved:!1})},gm.onpointermove=e=>{Tm&&(Tm.moved||=Math.hypot(e.clientX-Tm.x,e.clientY-Tm.y)>12,Tm.moved&&Object.assign(Tm,{x:e.clientX,y:e.clientY}))},gm.onpointerup=e=>{Tm&&!Tm.moved&&e.timeStamp-Nm<260?Fm(Tm.x,Tm.y):wm=[],Tm=void 0},gm.onpointercancel=()=>{Tm=void 0};var Pm=new Xa;function Fm(e,t){zm=0,Pm.setFromCamera(new z(e/innerWidth*2-1,1-t/innerHeight*2),_m);let n=Pm.ray.origin.clone(),r=Pm.ray.direction.clone().multiplyScalar(.1);for(let e=0;e<1600;e++){n.add(r);let e=sp(n.x,n.z);if(n.y<=(e??-.1))break}wm=_p($,{x:n.x,z:n.z})}var Im=3.63;function Lm(e,t,n){let r=Math.atan2(e,t);for(let e of[0,.25,.5,.8,1.1,1.4,-.25,-.5,-.8,-1.1,-1.4]){let t=e*Em,i=n*Math.cos(t*.8),a={x:$.x+Math.sin(r+t)*i,z:$.z+Math.cos(r+t)*i};if(fp($,a))return Object.assign($,a),Cm=r+t,e<0&&(Em=-Em),i}return 0}var Rm={to:{},left:9e9,since:0},zm=0,Bm=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*Math.min(1,n),Vm=new B;function Hm(e){let t=0,n=0;for(let e of Am)t+=jm[e][0],n+=jm[e][1];if(Mm()&&(wm=[],Vm.set($.x,Om+.3,$.z).project(_m),t=Tm.x-(Vm.x+1)/2*innerWidth,n=(Tm.y-(1-Vm.y)/2*innerHeight)/xm,Math.hypot(t,n)<16))return 0;if(t||n)return wm=[],Lm(t,n,Im*e);if(!wm.length)return 0;let r=wm[0],i=Math.hypot(r.x-$.x,r.z-$.z);if(i<.06)return wm.shift(),Hm(e);let a=wm[wm.length-1],o=Lm(r.x-$.x,r.z-$.z,Math.min(i,Im*e)),s=Math.hypot(r.x-$.x,r.z-$.z);if(r!==Rm.to||s<Rm.left-.02)Rm={to:r,left:s,since:Dm};else if(Dm-Rm.since>.35){if(Math.hypot(a.x-$.x,a.z-$.z)<1.3||++zm>16)wm=[],zm=0;else{let e=_p($,a,!0);e.length&&(wm=e),Rm={to:wm[0],left:9e9,since:Dm}}}return o}var Um=document.getElementById(`say`),Wm=[],Gm=0,Km=(e,...t)=>{for(let n of t)Wm.push({who:e,text:n})},qm=document.body.appendChild(document.createElement(`div`));qm.id=`bubble`;var Jm={who:``,text:``};function Ym(e){if(Gm-=e,Gm<.45&&(Um.classList.remove(`on`),qm.classList.remove(`on`)),Gm>0||!Wm.length)return;Jm=Wm.shift();let t=Jm.who?qm:Um;if(Um.classList.remove(`on`),qm.classList.remove(`on`),t.textContent=``,Jm.who){let e=document.createElement(`b`);e.textContent=Jm.who,t.append(e)}t.append(Jm.text),t.className=`on`,Gm=2.2+Jm.text.split(` `).length*.3}var Xm=!1,Zm=!1,Qm=-1,$m=!1,eh=0,th=-1,nh=``,rh=!1,ih=0,ah=!1,oh=!1,sh=!1,ch=0,lh={x:1.5,z:-41.4},uh=Ap[2],dh=Ap[1],fh=0,ph=()=>{Wm.length=0,Gm=Math.min(Gm,.3)},mh=()=>Qm>=0&&nh===``&&Lp.leg<0;function hh(){eh=1;try{let e=new AudioContext,t=e.sampleRate*4,n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0),i=0;for(let n=0;n<t;n++){let t=n/e.sampleRate;i+=(Math.random()*2-1-i)*.035,r[n]=i*3*Math.min(1,t*9)*Math.exp(-t*1.1)*(.65+.35*Math.sin(t*9+2*Math.sin(t*5)))}let a=e.createBufferSource(),o=e.createGain();a.buffer=n,o.gain.value=.7,a.connect(o).connect(e.destination),a.start(),a.onended=()=>void e.close()}catch{}}function gh(){Zm&&(Zm=!1,Qm=0,hh(),document.body.classList.add(`led`),Km(``,`Today I take back my house.
But I can’t do it alone.`))}function _h(e){nh=e,Lp.rest=Rp.rest=0}function vh(e){if(Qm<0)return;let t=Qm;Qm+=e;let n=e=>t<e&&Qm>=e,r=e=>Math.hypot($.x-e.x,$.z-e.z),i=($.x-zp.x)/(Lp.x-zp.x);fh=r(zp)<1.55?fh+e:0;let a=i>.1&&i<.92&&Math.abs($.z-ap(zp.z,Lp.z,i))<1.05||fh>.5;if(n(8)&&!Xm&&(Xm=!0,r(zp)<11&&Math.abs(Om-Gf)<1.5&&Km(`Suitor`,`Nobody has worse luck with guests than you, Telemachus.`)),n(12.5)&&Fp(dh,0,[{x:4.6,z:-42.6},{x:.8,z:-40.2},{x:-.4,z:-32.5},{x:-2.4,z:-32.5},...Tp,{x:-.75,z:-19.15}],`hip`),mh()&&(Qm>6&&a?(ph(),Xm||Km(`Suitor`,`Your guests get worse every day, Telemachus.`),Xm=!0,sh=th<.9,th<0?(th=0,Km(`Odysseus`,`Throw it at me, sir. I’m used to it.`),Km(`Suitor`,`I’m sure you are, old man.`)):sh?(Km(`Odysseus`,`Better me than him, sir.`),Km(`Suitor`,`I’m sure you’re used to it, old man.`)):(Km(`Odysseus`,`You’ve had your joke, sir. Go in and drink the rest.`),Km(`Suitor`,`Listen to him! The beggar gives orders.`)),_h(`stood`),Lp.rest=Rp.rest=sh?5.5:7):(n(14)&&(th=0),n(16)&&(zp.rest=0),n(18.5)&&(zp.rest=0),Qm>25&&_h($.z<-31.5&&$.z>-43&&$.x>-1.2?`held`:`away`))),th>=0&&(th+=e,th>.9&&!Qp.visible)){let e=sh?$:zp;Qp.visible=!0,Qp.position.set(e.x+.35,9.29,e.z+.35),e===zp&&(Zp.visible=!0)}nh&&!rh&&Oh<0&&Lp.halt===1&&Lp.z<-39.5&&r(zp)<2.4&&(rh=!0,nh===`stood`&&(Km(`Telemachus`,`That was mine to bear.`),Km(`Odysseus`,`I know. I’ve let you bear it long enough.`)),nh===`held`&&(Km(`Telemachus`,`I could have killed him.`),Km(`Odysseus`,`I know. I watched you choose not to.`)),nh===`away`&&(Km(`Telemachus`,`I did as you told me. I said nothing.`),Km(`Odysseus`,`That’s harder than fighting.`))),$.z<-24.4&&$.z>-30.5&&$.x<-3&&!ih&&Qm>5&&(ih=Qm,Wm.length=0,Km(``,`Twenty years, and she’s looking at me. She sees a beggar.`)),!ah&&Math.hypot($.x+5,$.z+25)<1.7&&(ah=!0,Wm.length=0,Km(``,`The door to our room, walled up. She has been keeping them out.`)),!oh&&$.z<-44.6&&(oh=!0,Km(``,`I know every stone in this house. I don’t know the men who stand on them.`))}var yh=new Set,bh=new Set,xh=new Set,Sh=!1,Ch=!1,wh=!1,Th=0,Eh=0,Dh=-1,Oh=-1,kh=0,Ah=0,jh=0,Mh=Ap[3],Nh={x:-1,z:-16.9},Ph={x:1.9,z:-17.5},Fh=(e,t)=>{xh.has(e)||(xh.add(e),Km(``,t))},Ih=e=>Math.hypot($.x-e.x,$.z-e.z),Lh=(e,t)=>Ih(e)<t&&Math.abs(Om+.05-e.p.root.position.y)<1.3,Rh=e=>e<-11.5&&e>-21.4;function zh(e){if(Zm||Oh>=0)return;let t=!Wm.length&&Gm<.5;t&&!yh.has(`nurse`)&&Lh(Vp,2.1)&&(yh.add(`nurse`),Vp.hold=7,ah?Km(`Eurycleia`,`She had your door walled up, child. She sleeps behind it alone.`):nh===`stood`?Km(`Eurycleia`,`The girls say a beggar stood up for the boy. Be careful, child.`):mh()&&Km(`Eurycleia`,`They have your boy in the court again, child.`),Km(`Eurycleia`,`There are fifty women in this house. Not all of them are yours.`));let n=Math.hypot($.x+8.2,$.z+40.6)<1.5;n&&!Sh&&Vp.leg<0&&Vp.halt===0&&(Vp.hold=0,Fp(Vp,1,[{x:-6.75,z:-40.2}])),n&&!Sh&&t&&Vp.halt===1&&Vp.leg<0&&(Sh=!0,yh.add(`nurse`),Km(`Eurycleia`,`Your weapons are in there. Nobody has asked me for the key.`),Km(`Odysseus`,`Today somebody will. Keep it on you.`)),!n&&Vp.halt===1&&Vp.leg<0&&Ih(Vp)>4&&Fp(Vp,0,[{x:-7.6,z:-33.9}]),nh&&!yh.has(`Eumaeus`)&&(rh||Lp.halt===1&&Qm>30)&&t&&(ch+=e,ch>1&&Ih(uh)>1.7&&Ih(uh)<16&&Math.abs(Om-Gf)<1.2&&(ch=-1.5,Fp(uh,1,[{x:$.x-1.2,z:$.z-.2}]))),bh.size&&Eh<=0&&!Wm.length&&Gm<.5&&Fh(`hall`,`The feast is soon. My place is the stool in the hall.`),t&&Lh(uh,2)&&!bh.has(`Eumaeus`)&&(mh()?yh.has(`early`)||(yh.add(`early`),uh.hold=4,Km(`Eumaeus`,`They’re at the boy again, and he’s all alone.`)):yh.has(`Eumaeus`)||(yh.add(`Eumaeus`),uh.hold=6.5,jh=Dm,Km(`Eumaeus`,nh===`stood`?`I saw you stand by the boy. Nobody asked you to.`:nh===`held`?`The boy looked at you before he stepped back. Why you?`:nh===`away`?`They threw wine at the boy, and nobody stood by him.`:`You slept badly, friend. So did I.`),Km(`Eumaeus`,`Come down to the water and wash.`))),jh&&uh.hold<=0&&Dm-jh>6&&(jh=0,Fp(uh,0,[Nh]),Fh(`follow`,`Eumaeus is going down to the spring. I’ll follow him.`));let r=yh.has(`Eumaeus`)&&Math.hypot(uh.x-Nh.x,uh.z-Nh.z)<.8&&uh.leg<0;r&&(uh.head=Bm(uh.head,Math.atan2($.x-uh.x,$.z-uh.z),e*4),uh.rest<1e6&&(uh.rest=2e6),bh.has(`Eumaeus`)&&Eh<=0&&(uh.rest=26,Fp(uh,0,[{x:-3.5,z:-5.9}])));let i=Hp.halt===1&&Hp.leg<0;if(t&&Lh(Hp,2.3)&&!yh.has(`Philoetius`)&&!mh()&&(yh.add(`Philoetius`),Hp.hold=5,Ah=0,Km(`Philoetius`,`My master could be in rags like yours, father, if he’s alive.`)),yh.has(`Philoetius`)&&!bh.has(`Philoetius`)&&Lh(Hp,2.8)&&(Ah+=e,Ah>5&&t&&!xh.has(`fight`)&&(xh.add(`fight`),Km(`Philoetius`,`If he came home today, I’d fight beside him.`))),t&&!wh&&!yh.has(`maid`)){for(let e of kp)if(e.halt===0&&e.leg<0&&Lh(e,1.8)){yh.add(`maid`),Km(`Maid`,`The queen hasn’t slept. She stands at that window.`);break}}let a=Rh($.z)&&Math.abs($.x-.3)<1.5&&$.z<-18.2,o=[];r&&!bh.has(`Eumaeus`)&&o.push([`Eumaeus`,uh]),yh.has(`Philoetius`)&&!bh.has(`Philoetius`)&&Rh(Hp.z)&&Math.hypot(Hp.x-Ph.x,Hp.z-Ph.z)<6&&o.push([`Philoetius`,Hp]),wh=a&&o.length>0,a&&!o.length&&!bh.size&&Fh(`water`,`The water covers every word. Two men could talk here.`),wh&&i&&o.some(([e])=>e===`Philoetius`)&&Math.hypot(Hp.x-Ph.x,Hp.z-Ph.z)>.6&&Fp(Hp,1,[Ph]),xh.has(`gone`)&&Mh.leg<0&&(Mh.rest=60,xh.delete(`gone`));let s=(wh||Eh>0)&&!xh.has(`gone`)&&Mh.x>2.6&&Mh.z>-31.4&&Mh.z<-13;if(Rh($.z)&&o.length&&!xh.has(`sent`)&&(xh.add(`sent`),Mh.leg<0&&(Mh.rest=Math.min(Mh.rest,.5))),s&&Dh<0&&!Ch&&(Dh=0,Mh.hold=2.4,Th=Math.min(Th,.4),Eh||(wh&&Fh(`scar`,`If I wash here, they’ll see the scar.`),Fh(`goats`,`Melanthius. He can’t hear us over the water. But he can see.`))),Dh>=0&&(Dh+=e,Dh>2.4&&Dh-e<=2.4&&Fp(Mh,1,[{x:4.3,z:-18.6}]),Dh>2.4&&Mh.leg<0&&(Mh.rest=Ip,Mh.head=Bm(Mh.head,Math.atan2($.x-Mh.x,$.z-Mh.z),e*5)),kh=wh||Eh>0?0:kh+e,kh>4&&Dh>5&&(Dh=-1,kh=0,xh.add(`gone`),Fp(Mh,1,[{x:7.4,z:-8.2}]))),wh?kp.some(e=>Math.hypot(e.x-.3,e.z+19.2)<2.4)?Fh(`girls`,`Not in front of the girls.`):(Fh(`scar`,`If I wash here, they’ll see the scar.`),!Wm.length&&Gm<1.2&&(Th+=e)):Th=Math.max(0,Th-e*3),Th>3.4){Th=0,Eh=9,ph();for(let[e]of o)bh.add(e);for(let[e]of o)Km(e,e===`Eumaeus`?`My king. You ate at my fire, and you never said.`:`It’s you. You’re here, and they made you beg.`);Km(`Odysseus`,o.length>1?`Not a word. Wait for my sign.`:o[0][0]===`Eumaeus`?`I had to know who was still mine.`:`Quietly. Dry your eyes, and wait for my sign.`)}Eh>0&&(Eh-=e,!Ch&&s&&(Ch=!0,Dh<0&&(Dh=0,Mh.hold=2.4),Km(``,bh.has(`Philoetius`)?`Melanthius saw a grown man cry over a beggar.`:`Melanthius saw Eumaeus bow to a beggar.`))),Qm>=0&&Ih(Jp)<2.2&&Fh(`stool`,`When I sit down, the morning is over.`),Qm>=0&&Ih(Jp)<.75&&!wm.length&&!Tm&&!Am.size&&xh.has(`stool`)&&!Wm.length&&Gm<2.6&&Bh()}function Bh(){Oh=0,mh()&&_h(`away`),Object.assign($,Jp),Cm=.75;let e=(e,t,n,r)=>{Math.hypot(e.x-n.x,e.z-n.z)>15&&(e.on.x=e.x=t.x,e.on.z=e.z=t.z),e.hold=0,Fp(e,1,[n]),Vh.set(e,r)};Vh.clear(),e(zp,zp.on,{x:2.9,z:-47.9},nh===`held`||nh===`stood`?-1.1:1.6),bh.has(`Eumaeus`)?e(uh,{x:-4.4,z:-32.4},{x:2.9,z:-44.6},-2.6):nh===`stood`&&e(uh,{x:-4.4,z:-32.4},{x:3.3,z:-41},-2.8),bh.has(`Philoetius`)&&e(Hp,{x:4.6,z:-31.2},{x:6.2,z:-44.5},-2.2),Ch&&e(Mh,{x:4.6,z:-31.2},{x:4.6,z:-44.2},-2.3),Sh&&e(Vp,Vp.on,{x:-7.3,z:-40.3},.4)}var Vh=new Map;function Hh(e){if(Oh<0)return;let t=Oh;Oh+=e;for(let[t,n]of Vh)t.leg<0&&(t.rest=Ip,t.head=Bm(t.head,n,e*4));if(t<8&&Oh>=8){let e=bh.size===2,t=[...bh][0];Km(``,e?`Two men by the door are mine, and they know it.`:t?`${t} is by the door. He knows me.`:nh===`stood`?`Eumaeus has come to the door. Nobody told him to.`:`Nobody in this hall knows me but my son.`),t&&!e&&t!==`Eumaeus`&&nh===`stood`&&Km(``,`Eumaeus has come too. Nobody told him to.`),Ch&&Km(``,`Melanthius hasn’t taken his eyes off me.`),Sh&&Km(``,`And Eurycleia has the key. That door stays shut.`)}}function Uh(){let e=Math.hypot(Lp.x-$.x,Lp.z-$.z);if(Qm<0||th<0)em.visible=!1;else{let e=th;e<1.6&&(Lp.p.right.rotation.x=-1.35*Math.sin(Math.min(1,e/1.6)*Math.PI)),em.visible=e>.45&&e<1.05;let t=sh?$:zp;em.position.set(Lp.x,Lp.p.root.position.y+1.35,Lp.z),em.rotation.y=Math.atan2(t.x-Lp.x,t.z-Lp.z),em.translateZ(.7),em.scale.z=Math.max(.3,Math.hypot(t.x-Lp.x,t.z-Lp.z)-1.1),em.position.y-=(e-.45)*.5}if(Lp.leg<0&&nh===`stood`)for(let e of[Lp,Rp])e.head=Math.atan2($.x-e.x,$.z-e.z);zp.leg<0&&Qm>=0&&((Qm>17&&Qm<18.6&&!nh||nh===`stood`||nh&&e>0)&&Oh<0&&(zp.head=Bm(zp.head,Math.atan2($.x-zp.x,$.z-zp.z),.09)),Qm>16&&Qm<19&&!nh&&zp.p.right.rotation.set(-.35,0,-.75)),Eh>0&&bh.has(`Philoetius`)?(Hp.p.arm.rotation.x=Hp.p.right.rotation.x=-2.1,Hp.p.root.rotation.x=.22):Hp.p.root.rotation.x=0,uh.p.root.rotation.x=Eh>0&&bh.has(`Eumaeus`)?.5*Math.min(1,(9-Eh)*1.5,Eh):0,yp.root.rotation.x=.42*Math.min(1,Math.max(0,(Th-1)/1.4))}var Wh=[[`The narrow stair`,e=>e.x<-2.9&&op(e.z,-31.6,-21.6)],[`The hall`,e=>e.z<-43.2],[`The servants’ yard`,e=>e.z<-31&&e.x<-1.4],[`Above the spring`,e=>e.z<-28.8&&e.z>-31.6&&e.x>-2.9&&e.x<2.4],[`The court`,e=>e.z<-28.8&&(e.x<4.6||e.z<-31)],[`The narrow stair`,e=>e.z<-21.6&&e.x<0],[`The broad stair`,e=>e.z<-21.6],[`The spring`,e=>e.z<-11.4],[`Inside the gate`,e=>e.z<1],[`The gate`,()=>!0]],Gh=document.getElementById(`place`);function Kh(e){Dm+=e;let t=Zm||Oh>=0?0:Hm(e);t&&($m=!0),Zm||vh(e),Ym(e),eh=Math.max(0,eh-e*1.1),rm.intensity=3.05+2.6*eh*eh,t&&!km&&(km=!0,document.body.classList.add(`led`)),Om+=(sp($.x,$.z)-Om)*(1-Math.exp(-e*16)),yp.root.position.set($.x,Om+.05,$.z),yp.root.rotation.y=Bm(yp.root.rotation.y,Cm,e*10),yp.pose(Dm,t,e,!1,!1,Zm),$.z<-13.2&&(Np+=e),zh(e),Hh(e);for(let t of Ap)tm(t,e);qp(e),Uh();for(let t of Sp){let n=t.looks&&Math.hypot($.x-t.spot.x,$.z-t.spot.z)<6.5&&Math.abs(Om-t.p.root.position.y)<1.5;t.p.root.rotation.y=Bm(t.p.root.rotation.y,n?Math.atan2($.x-t.spot.x,$.z-t.spot.z):t.turn,e*2.5),t.p.pose(Dm+t.spot.x,0,e)}for(let e of Zf)e(Dm);pm(e);let n=(Dm+4)%26,r=Math.min(1,Math.max(0,n/1.6),Math.max(0,(15-n)/1.6)),i=-6.95-1.35*(1-r);if(Qm>=0||Zm){let t=!Zm&&Qm>1.2&&(ih?Qm<ih+6:!(nh&&Lp.leg<0&&Qm>40)),n=t?-6.95:-8.3,r=xp.root.position.x,i=r+Math.sign(n-r)*Math.min(Math.abs(n-r),e*1.1);xp.pose(Dm,Math.abs(i-r),e),xp.root.position.x=i,xp.root.visible=i>-8.25,xp.root.rotation.y=Bm(xp.root.rotation.y,i===n?ih?.45:1:t?1.3:-1.3,e*4)}else xp.pose(Dm,Math.abs(i-xp.root.position.x),e),xp.root.position.x=i,xp.root.visible=r>0,xp.root.rotation.y=r===1?.25:n<5?1.2:-1.2;let a=Oh>14?`The morning ends here`:Wh.find(([,e])=>e($))[0];Gh.textContent!==a&&(Gh.textContent=a)}var qh=[[zp,`Telemachus`,`your son`],[Lp,`Suitor`,``],[Rp,`Suitor`,``],[uh,`Eumaeus`,`swineherd`],[Vp,`Eurycleia`,`your nurse`],[Hp,`Philoetius`,`cowherd`],[Mh,`Melanthius`,`goatherd`],[kp[0],`Maid`,``],[kp[1],`Maid`,``],[{p:xp},`Penelope`,`your wife`]].map(([e,t,n])=>{let r=document.body.appendChild(document.createElement(`div`));return r.className=`plate`,r.textContent=t,n&&(r.appendChild(document.createElement(`small`)).textContent=n),{p:e.p,name:t,el:r}}),Jh=()=>Jm.who===`Odysseus`?yp:Jm.who===`Maid`?[...kp].sort((e,t)=>Ih(e)-Ih(t))[0].p:qh.find(e=>e.name===Jm.who)?.p,Yh=new B;function Xh(e,t){return Yh.copy(e.root.position),Yh.y+=t,Yh.project(_m),[(Yh.x+1)/2*innerWidth,(1-Yh.y)/2*innerHeight]}function Zh(){let e=[],t=qm.classList.contains(`on`)?Jh():void 0;if(t){let[n,r]=Xh(t,2.7),i=qm.offsetWidth,a=qm.offsetHeight,o=Math.max(8,Math.min(innerWidth-i-8,n-i/2)),s=Math.max(64,Math.min(innerHeight-a-130,r-a));qm.style.transform=`translate(${o}px,${s}px)`,e.push([o,s,i,a])}for(let n of qh){let[r,i]=Xh(n.p,2.45),a=Qm>=0&&Qm<24&&(n.name===`Telemachus`||n.name===`Suitor`),o=n.p.root.position,s=!Zm&&Oh<0&&n.p!==t&&n.p.root.visible&&r>20&&r<innerWidth-20&&i>60&&i<innerHeight-140&&(a||Math.hypot(o.x-$.x,o.z-$.z)<7&&Math.abs(o.y-Om)<3.5);if(s){let t=n.el.offsetWidth,a=n.el.offsetHeight,o=r-t/2,c=i-a;for(let n=0;n<4;n++)for(let[n,r,i,s]of e)o<n+i&&n<o+t&&c<r+s&&r<c+a&&(c=r-a-1);s=c>56,s&&(n.el.style.transform=`translate(${o}px,${c}px)`,e.push([o,c,t,a]))}n.el.classList.toggle(`on`,s)}}var Qh=0,$h=0,eg=0,tg=new B;function ng(e){let t=+($.z<-13.5&&$.z>-21.4);Qh+=(t-Qh)*(e<0?1:1-Math.exp(-e*1.6));let n=$.z<-28.8&&$.z>-31.4&&op($.x,-2.9,2.3)?1:0;$h+=(n-$h)*(e<0?1:1-Math.exp(-e*1.6)),_m.zoom=1/(1+.16*$h+.24*Qh),_m.updateProjectionMatrix(),bm.set(ap($.x+.3,.2-1.2*Qh,.8*Math.max(Qh,$h)),Om+.9,$.z-1.9+4.6*$h-3*Qh);let r=Math.max(0,_m.right/_m.zoom-1.6);bm.x=Math.max(-9.9+Math.min(r,9.9),Math.min(10.4-Math.min(r,10.4),bm.x)),eg+=((Zm||Qm>=0&&Qm<($m?2.5:24)||Oh>1?1:0)-eg)*(e<0?1:1-Math.exp(-e*($m&&Oh<0?1.5:1.3))),eg>.001&&(_m.zoom/=1+.42*eg,_m.updateProjectionMatrix(),bm.lerp(Oh>=0?tg.set(-.8,Kf,-43.5):tg.set(-.6,10.1,-36.2),eg)),ym.lerp(bm,e<0?1:1-Math.exp(-e*3.4)),_m.position.copy(ym).add(vm),_m.lookAt(ym),_m.updateMatrixWorld(),Zh()}function rg(e,t){Object.assign($,e),Om=sp(e.x,e.z),Cm=yp.root.rotation.y=t,wm=[],Kh(.001),ng(-1)}var ig=[`After twenty years, Odysseus is home, dressed as a beggar.`,`Men feast in his house and court his wife, Penelope.`],ag={morning:[...ig,`Only his son and his old nurse know him. He slept by the door.`],gate:[...ig,`His house is at the top of the hill.`]},og=ag.morning,sg=document.getElementById(`intro`),cg=0,lg=0;function ug(){clearTimeout(lg),sg.hidden=!0,document.body.classList.remove(`telling`)}function dg(){if(clearTimeout(lg),cg>=og.length)return ug();sg.appendChild(document.createElement(`p`)).textContent=og[cg++],lg=setTimeout(dg,cg<og.length?2600:4500)}function fg(e){ug(),sg.textContent=``,cg=0,og=ag[e],(location.hash!==`#check`||location.search.includes(`intro`))&&(sg.hidden=!1,document.body.classList.add(`telling`),dg())}sg.onclick=dg;function pg(e){fg(e),Wm.length=0,Gm=0,Um.className=qm.className=``,Jm={who:``,text:``},Um.textContent=qm.textContent=``,Qm=-1,nh=``,rh=$m=ah=oh=!1,ih=0,th=-1,eg=+(e===`morning`),Zp.visible=Qp.visible=Xm=sh=!1,ch=0,yh.clear(),bh.clear(),xh.clear(),Vh.clear(),Sh=Ch=wh=Kp=!1,Th=Eh=kh=Ah=jh=fh=0,Dh=Oh=-1,Np=0,Mp=-99,zm=0;let t=e===`morning`;Zm=t,document.body.classList.toggle(`asleep`,t),bp.visible=t,km=!1,document.body.classList.remove(`led`),Pp(kp[0],0),Pp(dh,1,t?Ip:void 0,t?{x:5,z:-46}:void 0),t&&(dh.holds=`hip`),Pp(uh,+!!t,t?34:void 0),Pp(Ap[3],0),Pp(Ap[4],0),Pp(Lp,+!t),Pp(Rp,+!t),Pp(zp,0),Pp(Vp,0),Pp(Hp,0),Object.assign(Wp,{x:5.9,z:-4.6}),Up.root.rotation.y=-.5,Up.root.position.y=0,xp.root.position.x=-8.3,zp.p.root.visible=t,t?zp.halts[0].x=2.7:(zp.on.x=zp.x=60,zp.halts[0].x=60),t?rg(lh,.4):rg({x:1,z:8.8},Math.PI)}document.getElementById(`gate`).onclick=()=>pg(`gate`),document.getElementById(`morning`).onclick=()=>pg(`morning`),pg(`morning`);var mg=performance.now();location.hash!==`#check`&&hm.setAnimationLoop(()=>{let e=performance.now(),t=Math.min(.05,(e-mg)/1e3);mg=e,Kh(t),ng(t),hm.render(pl,_m)}),document.body.classList.add(`ready`),Object.assign(window,{walk:{pos:$,at:()=>[$.x,Om,$.z],folk:{nurse:Vp,swineherd:uh,cowman:Hp,goats:Mh,son:zp,beast:Wp},to:(e,t)=>(zm=0,wm=_p($,{x:e,z:t})).length,busy:()=>wm.length,run:e=>{for(let t=0;t<e*30;t++)Kh(1/30),ng(1/30)},draw:()=>(ng(0),hm.render(pl,_m),hm.info.render.triangles),from:rg,workers:Ap,wake:()=>{document.body.classList.remove(`asleep`),gh()},begin:pg,facts:()=>({tale:nh,told:rh,caught:sh,met:[...yh],known:[...bh],key:Sh,watched:Ch,seated:Oh>=0,washing:Th,wall:ah,window:!!ih,inside:oh,dawn:Qm,said:(Jm.who?Jm.who+` `:``)+Jm.text,stain:Zp.visible}),sees:(e,t,n)=>{let r=new B(e,t,n).project(_m);return[(r.x+1)/2*innerWidth,(1-r.y)/2*innerHeight]},page:Wh,name:()=>Gh.textContent}});