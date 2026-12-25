var wg=Object.defineProperty;var Sg=(n,t,e)=>t in n?wg(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var Ca=(n,t,e)=>Sg(n,typeof t!="symbol"?t+"":t,e);var Lp=0,zu=1,Dp=2;var sr=1,Fp=2,ia=3,bn=0,bi=1,Ze=2,rr=0,na=1,sa=2,Hu=3,Gu=4,Np=5;var ar=100,Up=101,kp=102,Op=103,Bp=104,zp=200,Hp=201,Gp=202,Vp=203,Vu=204,Wu=205,Wp=206,qp=207,$p=208,Xp=209,jp=210,Kp=211,Jp=212,Yp=213,Zp=214,Il=0,Ll=1,Dl=2,Gr=3,Fl=4,Nl=5,Ul=6,kl=7,dc=0,Qp=1,tm=2,zn=0,qu=1,$u=2,Xu=3,ju=4,Ku=5,Ju=6,vo=7;var Yu=300,fs=301,Is=302,bo=303,xo=304,Ol=1e3,Bi=1001,Bl=1002,Xe=1003,pc=1004;var Zu=1005;var We=1006,em=1007;var ds=1008;var zi=1009,Qu=1010,tf=1011,ra=1012,mc=1013,xn=1014,xi=1015,yn=1016,gc=1017,vc=1018,or=1020,ef=35902,nf=35899,sf=1021,rf=1022,yi=1023,Nn=1026,Hn=1027,af=1028,bc=1029,Ls=1030,xc=1031;var yc=1033,yo=33776,_o=33777,Mo=33778,wo=33779,_c=35840,Mc=35841,wc=35842,Sc=35843,Ec=36196,Tc=37492,Ac=37496,Rc=37488,Cc=37489,So=37490,Pc=37491,Ic=37808,Lc=37809,Dc=37810,Fc=37811,Nc=37812,Uc=37813,kc=37814,Oc=37815,Bc=37816,zc=37817,Hc=37818,Gc=37819,Vc=37820,Wc=37821,qc=36492,$c=36494,Xc=36495,jc=36283,Kc=36284,Eo=36285,Jc=36286;var Ba=2300,zl=2301,Rl=2302,Ru=2303,Cu=2400,Pu=2401,Iu=2402;var im=3200;var Yc=0,nm=1,ri="",Di="srgb",za="srgb-linear",Ha="linear",ke="srgb";var Cl=7680;var sm=519,rm=512,am=513,om=514,of=515,lm=516,cm=517,lf=518,cf=519,hf=35044,To=35048;var uf="300 es",en=2e3,Vr=2001;function Eg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Tg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tg.Float16Array=Float16Array);function Ag(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hm(){let n=Wr("canvas");return n.style.display="block",n}var qd={},qr=null;function Ga(...n){let t="THREE."+n.shift();qr?qr("log",t,...n):console.log(t,...n)}function um(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function te(...n){n=um(n);let t="THREE."+n.shift();if(qr)qr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Qt(...n){n=um(n);let t="THREE."+n.shift();if(qr)qr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Fn(...n){let t=n.join(" ");t in qd||(qd[t]=!0,te(...n))}function fm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var dm={[Il]:Il,[Dl]:Ul,[Fl]:Fl,[Gr]:Nl,[Ll]:Ll,[Ul]:Dl,[kl]:kl,[Nl]:Gr},Un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var iu=Math.PI/180,Hl=180/Math.PI;function lr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ti[n&255]+Ti[n>>8&255]+Ti[n>>16&255]+Ti[n>>24&255]+"-"+Ti[t&255]+Ti[t>>8&255]+"-"+Ti[t>>16&15|64]+Ti[t>>24&255]+"-"+Ti[e&63|128]+Ti[e>>8&255]+"-"+Ti[e>>16&255]+Ti[e>>24&255]+Ti[i&255]+Ti[i>>8&255]+Ti[i>>16&255]+Ti[i>>24&255]).toLowerCase()}function Te(n,t,e){return Math.max(t,Math.min(e,n))}function Rg(n,t){return(n%t+t)%t}function nu(n,t,e){return(1-e)*n+e*t}function Zc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Qc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function mm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var gf=class gf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gf.prototype.isVector2=!0;var Wt=gf,pi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],u=i[s+3],h=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==h||c!==d||f!==p){let g=l*h+c*d+f*p+u*v;g<0&&(h=-h,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let b=Math.acos(g),_=Math.sin(b);m=Math.sin(m*b)/_,o=Math.sin(o*b)/_,l=l*m+h*o,c=c*m+d*o,f=f*m+p*o,u=u*m+v*o}else{l=l*m+h*o,c=c*m+d*o,f=f*m+p*o,u=u*m+v*o;let b=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=b,c*=b,f*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],u=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*u+l*d-c*h,t[e+1]=l*p+f*h+c*u-o*d,t[e+2]=c*p+f*d+o*h-l*u,t[e+3]=f*p-o*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),u=o(r/2),h=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"YZX":this._x=h*f*u+c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u-h*d*p;break;case"XZY":this._x=h*f*u-c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u+h*d*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=i+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vf=class vf{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($d.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($d.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),f=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*f,this.y=i+l*f+o*c-r*u,this.z=s+l*u+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return su.copy(this).projectOnVector(t),this.sub(su)}reflect(t){return this.sub(su.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vf.prototype.isVector3=!0;var V=vf,su=new V,$d=new pi,bf=class bf{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],u=i[7],h=i[2],d=i[5],p=i[8],v=s[0],g=s[3],m=s[6],b=s[1],_=s[4],y=s[7],S=s[2],M=s[5],x=s[8];return r[0]=a*v+o*b+l*S,r[3]=a*g+o*_+l*M,r[6]=a*m+o*y+l*x,r[1]=c*v+f*b+u*S,r[4]=c*g+f*_+u*M,r[7]=c*m+f*y+u*x,r[2]=h*v+d*b+p*S,r[5]=h*g+d*_+p*M,r[8]=h*m+d*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=f*a-o*c,h=o*l-f*r,d=c*r-a*l,p=e*u+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-f*i)*v,t[2]=(o*i-s*a)*v,t[3]=h*v,t[4]=(f*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ru.makeScale(t,e)),this}rotate(t){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ru.makeRotation(-t)),this}translate(t,e){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};bf.prototype.isMatrix3=!0;var ee=bf,ru=new ee,Xd=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jd=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cg(){let n={enabled:!0,workingColorSpace:za,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ke&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ke&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?Ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[za]:{primaries:t,whitePoint:i,transfer:Ha,toXYZ:Xd,fromXYZ:jd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:t,whitePoint:i,transfer:ke,toXYZ:Xd,fromXYZ:jd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),n}var Ee=Cg();function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wr,Gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{wr===void 0&&(wr=Wr("canvas")),wr.width=t.width,wr.height=t.height;let s=wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=wr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cs(e[i]/255)*255):e[i]=cs(e[i]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pg=0,$r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=lr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(au(s[a].image)):r.push(au(s[a]))}else r=au(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function au(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var Ig=0,ou=new V,Ye=class n extends Un{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=We,a=ds,o=yi,l=zi,c=n.DEFAULT_ANISOTROPY,f=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=lr(),this.name="",this.source=new $r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ol:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case Bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ol:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case Bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Yu;Ye.DEFAULT_ANISOTROPY=1;var xf=class xf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Te(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,S=(m+1)/2,M=(f+h)/4,x=(u+v)/4,w=(p+g)/4;return _>y&&_>S?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=x/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=w/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(h-f)*(h-f));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-v)/b,this.z=(h-f)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xf.prototype.isVector4=!0;var Re=xf,Vl=class extends Un{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ye({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $r(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ki=class extends Vl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Va=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends Ye{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fc=class fc{constructor(t,e,i,s,r,a,o,l,c,f,u,h,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,f,u,h,d,p,v,g)}set(t,e,i,s,r,a,o,l,c,f,u,h,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=h,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),a=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*f,d=a*u,p=o*f,v=o*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,d=l*u,p=c*f,v=c*u;e[0]=h+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,d=l*u,p=c*f,v=c*u;e[0]=h-v*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,d=a*u,p=o*f,v=o*u;e[0]=l*f,e[4]=p*c-d,e[8]=h*c+v,e[1]=l*u,e[5]=v*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*f,e[4]=v-h*u,e[8]=p*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*u+p,e[10]=h-v*u}else if(t.order==="XZY"){let h=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+v,e[5]=a*f,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*f,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lg,t,Dg)}lookAt(t,e,i){let s=this.elements;return Xi.subVectors(t,e),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),Ms.crossVectors(i,Xi),Ms.lengthSq()===0&&(Math.abs(i.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),Ms.crossVectors(i,Xi)),Ms.normalize(),jo.crossVectors(Xi,Ms),s[0]=Ms.x,s[4]=jo.x,s[8]=Xi.x,s[1]=Ms.y,s[5]=jo.y,s[9]=Xi.y,s[2]=Ms.z,s[6]=jo.z,s[10]=Xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],u=i[5],h=i[9],d=i[13],p=i[2],v=i[6],g=i[10],m=i[14],b=i[3],_=i[7],y=i[11],S=i[15],M=s[0],x=s[4],w=s[8],I=s[12],A=s[1],L=s[5],C=s[9],P=s[13],N=s[2],H=s[6],O=s[10],B=s[14],X=s[3],W=s[7],J=s[11],ot=s[15];return r[0]=a*M+o*A+l*N+c*X,r[4]=a*x+o*L+l*H+c*W,r[8]=a*w+o*C+l*O+c*J,r[12]=a*I+o*P+l*B+c*ot,r[1]=f*M+u*A+h*N+d*X,r[5]=f*x+u*L+h*H+d*W,r[9]=f*w+u*C+h*O+d*J,r[13]=f*I+u*P+h*B+d*ot,r[2]=p*M+v*A+g*N+m*X,r[6]=p*x+v*L+g*H+m*W,r[10]=p*w+v*C+g*O+m*J,r[14]=p*I+v*P+g*B+m*ot,r[3]=b*M+_*A+y*N+S*X,r[7]=b*x+_*L+y*H+S*W,r[11]=b*w+_*C+y*O+S*J,r[15]=b*I+_*P+y*B+S*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],b=l*d-c*h,_=o*d-c*u,y=o*h-l*u,S=a*d-c*f,M=a*h-l*f,x=a*u-o*f;return e*(v*b-g*_+m*y)-i*(p*b-g*S+m*M)+s*(p*_-v*S+m*x)-r*(p*y-v*M+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],b=e*o-i*a,_=e*l-s*a,y=e*c-r*a,S=i*l-s*o,M=i*c-r*o,x=s*c-r*l,w=f*v-u*p,I=f*g-h*p,A=f*m-d*p,L=u*g-h*v,C=u*m-d*v,P=h*m-d*g,N=b*P-_*C+y*L+S*A-M*I+x*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/N;return t[0]=(o*P-l*C+c*L)*H,t[1]=(s*C-i*P-r*L)*H,t[2]=(v*x-g*M+m*S)*H,t[3]=(h*M-u*x-d*S)*H,t[4]=(l*A-a*P-c*I)*H,t[5]=(e*P-s*A+r*I)*H,t[6]=(g*y-p*x-m*_)*H,t[7]=(f*x-h*y+d*_)*H,t[8]=(a*C-o*A+c*w)*H,t[9]=(i*A-e*C-r*w)*H,t[10]=(p*M-v*y+m*b)*H,t[11]=(u*y-f*M-d*b)*H,t[12]=(o*I-a*L-l*w)*H,t[13]=(e*L-i*I+s*w)*H,t[14]=(v*_-p*S-g*b)*H,t[15]=(f*S-u*_+h*b)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,u=o+o,h=r*c,d=r*f,p=r*u,v=a*f,g=a*u,m=o*u,b=l*c,_=l*f,y=l*u,S=i.x,M=i.y,x=i.z;return s[0]=(1-(v+m))*S,s[1]=(d+y)*S,s[2]=(p-_)*S,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(h+m))*M,s[6]=(g+b)*M,s[7]=0,s[8]=(p+_)*x,s[9]=(g-b)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Sr.set(s[0],s[1],s[2]).length(),o=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fn.copy(this);let c=1/a,f=1/o,u=1/l;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=f,fn.elements[5]*=f,fn.elements[6]*=f,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=en,l=!1){let c=this.elements,f=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===en)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Vr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=en,l=!1){let c=this.elements,f=2/(e-t),u=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===en)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Vr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};fc.prototype.isMatrix4=!0;var Ae=fc,Sr=new V,fn=new Ae,Lg=new V(0,0,0),Dg=new V(1,1,1),Ms=new V,jo=new V,Xi=new V,Kd=new Ae,Jd=new pi,hs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hs.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fg=0,Yd=new V,Er=new pi,ss=new Ae,Ko=new V,Pa=new V,Ng=new V,Ug=new pi,Zd=new V(1,0,0),Qd=new V(0,1,0),tp=new V(0,0,1),ep={type:"added"},kg={type:"removed"},Tr={type:"childadded",child:null},lu={type:"childremoved",child:null},cu=!0,hu=!0,mi=class n extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new hs,i=new pi,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new ee}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=cu,this.matrixWorldAutoUpdate=hu,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(Zd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(tp,t)}translateOnAxis(t,e){return Yd.copy(t).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(tp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ko.copy(t):Ko.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Pa,Ko,this.up):ss.lookAt(Ko,Pa,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(ss),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ep),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kg),lu.child=t,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ep),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,t,Ng),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,Ug,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hu=t}};mi.DEFAULT_UP=new V(0,1,0);var di=class extends mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Og={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Og)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new di;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function uu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var he=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=Rg(t,1),e=Te(e,0,1),i=Te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=uu(a,r,t+1/3),this.g=uu(a,r,t),this.b=uu(a,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Di){function i(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Di){let i=gm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Di){return Ee.workingToColorSpace(Ai.copy(this),t),Math.round(Te(Ai.r*255,0,255))*65536+Math.round(Te(Ai.g*255,0,255))*256+Math.round(Te(Ai.b*255,0,255))}getHexString(t=Di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(Ai.copy(this),e);let i=Ai.r,s=Ai.g,r=Ai.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(Ai.copy(this),e),t.r=Ai.r,t.g=Ai.g,t.b=Ai.b,t}getStyle(t=Di){Ee.workingToColorSpace(Ai.copy(this),t);let e=Ai.r,i=Ai.g,s=Ai.b;return t!==Di?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(dn),this.setHSL(dn.h+t,dn.s+e,dn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(dn),t.getHSL(Ks),dn.s===0&&(dn.h=Ks.h),Ks.s===0&&(Ks.h=dn.h);let i=nu(dn.h,Ks.h,e),s=nu(dn.s,Ks.s,e),r=nu(dn.l,Ks.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ai=new he;he.NAMES=gm;var tr=class extends mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},pn=new V,rs=new V,fu=new V,as=new V,Ar=new V,Rr=new V,ip=new V,du=new V,pu=new V,mu=new V,gu=new Re,vu=new Re,bu=new Re,Kr=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),pn.subVectors(t,e),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){pn.subVectors(s,e),rs.subVectors(i,e),fu.subVectors(t,e);let a=pn.dot(pn),o=pn.dot(rs),l=pn.dot(fu),c=rs.dot(rs),f=rs.dot(fu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(c*l-o*f)*h,p=(a*f-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,as.x),l.addScaledVector(a,as.y),l.addScaledVector(o,as.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return gu.setScalar(0),vu.setScalar(0),bu.setScalar(0),gu.fromBufferAttribute(t,e),vu.fromBufferAttribute(t,i),bu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gu,r.x),a.addScaledVector(vu,r.y),a.addScaledVector(bu,r.z),a}static isFrontFacing(t,e,i,s){return pn.subVectors(i,e),rs.subVectors(t,e),pn.cross(rs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),pn.cross(rs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ar.subVectors(s,i),Rr.subVectors(r,i),du.subVectors(t,i);let l=Ar.dot(du),c=Rr.dot(du);if(l<=0&&c<=0)return e.copy(i);pu.subVectors(t,s);let f=Ar.dot(pu),u=Rr.dot(pu);if(f>=0&&u<=f)return e.copy(s);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(i).addScaledVector(Ar,a);mu.subVectors(t,r);let d=Ar.dot(mu),p=Rr.dot(mu);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Rr,o);let g=f*p-d*u;if(g<=0&&u-f>=0&&d-p>=0)return ip.subVectors(r,s),o=(u-f)/(u-f+(d-p)),e.copy(s).addScaledVector(ip,o);let m=1/(g+v+h);return a=v*m,o=h*m,e.copy(i).addScaledVector(Ar,a).addScaledVector(Rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ia),Yo.subVectors(this.max,Ia),Cr.subVectors(t.a,Ia),Pr.subVectors(t.b,Ia),Ir.subVectors(t.c,Ia),!xu(Bg,Cr,Pr,Ir,Yo)))return!1;ws.subVectors(Pr,Cr),Ss.subVectors(Ir,Pr),Js.subVectors(Cr,Ir);let e=[0,-ws.z,ws.y,0,-Ss.z,Ss.y,0,-Js.z,Js.y,ws.z,0,-ws.x,Ss.z,0,-Ss.x,Js.z,0,-Js.x,-ws.y,ws.x,0,-Ss.y,Ss.x,0,-Js.y,Js.x,0];return xu(e,Cr,Pr,Ir,Yo)?(Zo.crossVectors(ws,Ss),e=[Zo.x,Zo.y,Zo.z],xu(e,Cr,Pr,Ir,Yo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new V,new V,new V,new V,new V,new V,new V,new V],mn=new V,Jo=new kn,Cr=new V,Pr=new V,Ir=new V,ws=new V,Ss=new V,Js=new V,Ia=new V,Yo=new V,Zo=new V,Ys=new V,Bg=[1,0,0,0,1,0,0,0,1];function xu(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ys.fromArray(n,r);let o=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),l=t.dot(Ys),c=e.dot(Ys),f=i.dot(Ys);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var ni=new V,Qo=new Wt,zg=0,Oe=class extends Un{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hf,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=t!==void 0?Qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qo.fromBufferAttribute(this,e),Qo.applyMatrix3(t),this.setXY(e,Qo.x,Qo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix3(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mm(t,this.array)}};var Wa=class extends Oe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var qa=class extends Oe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Nt=class extends Oe{constructor(t,e,i){super(new Float32Array(t),e,i)}},Hg=new kn,La=new V,yu=new V,nn=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Hg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(La,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(yu)),this.expandByPoint(La.copy(t.center).sub(yu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gg=0,tn=new Ae,_u=new mi,Lr=new V,ji=new kn,Da=new kn,Ln=new V,tl=new V,el=new V,we=class n extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eg(t)?qa:Wa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,i){return tn.makeTranslation(t,e,i),this.applyMatrix4(tn),this}scale(t,e,i){return tn.makeScale(t,e,i),this.applyMatrix4(tn),this}lookAt(t){return _u.lookAt(t),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ji.setFromBufferAttribute(r),this.morphTargetsRelative?(tl.addVectors(this.boundingBox.min,ji.min),el.addVectors(this.boundingBox.max,ji.max),this.boundingBox.expandByPoint(tl),this.boundingBox.expandByPoint(el)):(this.boundingBox.expandByPoint(ji.min),this.boundingBox.expandByPoint(ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(ji.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(tl.addVectors(ji.min,Da.min),el.addVectors(ji.max,Da.max),ji.expandByPoint(tl),ji.expandByPoint(el)):(ji.expandByPoint(Da.min),ji.expandByPoint(Da.max))}ji.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ln.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ln));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Ln.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(t,c),Ln.add(Lr)),s=Math.max(s,i.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Oe(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new V,l[I]=new V;let f=new V,u=new V,h=new V,d=new Wt,p=new Wt,v=new Wt,g=new V,m=new V;function b(I,A,L){c[I]=c[A]=c[L]=1,f.fromBufferAttribute(i,I),u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,L),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,L),u.sub(f),h.sub(f),p.sub(d),v.sub(d);let C=1/(p.x*v.y-v.x*p.y);isFinite(C)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(C),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(C),o[I].add(g),o[A].add(g),o[L].add(g),l[I].add(m),l[A].add(m),l[L].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,A=_.length;I<A;++I){let L=_[I],C=L.start,P=L.count;for(let N=C,H=Math.min(t.count,C+P);N<H;N+=3)b(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new V,S=new V,M=new V,x=new V;function w(I){M.fromBufferAttribute(s,I),x.copy(M);let A=o[I];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),S.crossVectors(x,A);let C=S.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,C)}for(let I=0,A=i.count;I<A;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,f=new V,u=new V;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),v=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let m=0;m<f;m++)h[p++]=c[d++]}return new Oe(h,f,u)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=t(h,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],u=r[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ql=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hf,this.updateRanges=[],this.version=0,this.uuid=lr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=np(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=np(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function np(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=lr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Li=new V,$a=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Qc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Li.fromBufferAttribute(this,e),Li.applyMatrix4(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Li.fromBufferAttribute(this,e),Li.applyNormalMatrix(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Li.fromBufferAttribute(this,e),Li.transformDirection(t),this.setXYZ(e,Li.x,Li.y,Li.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):mm(t,this.data.array)}},Mu=new V,Vg=new V,Wg=new ee,gn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Mu.subVectors(i,e).cross(Vg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Wg.getNormalMatrix(t),s=this.coplanarPoint(Mu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qg=0,sn=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=na,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vu,this.blendDst=Wu,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cl,this.stencilZFail=Cl,this.stencilZPass=Cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new gn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Jr=class extends sn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dr,Fa=new V,Fr=new V,Nr=new V,Ur=new Wt,Na=new Wt,vm=new Ae,il=new V,Ua=new V,nl=new V,sp=new Wt,wu=new Wt,rp=new Wt,Xa=class extends mi{constructor(t=new Jr){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ql(e,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new $a(i,3,0,!1)),Dr.setAttribute("uv",new $a(i,2,3,!1))}this.geometry=Dr,this.material=t,this.center=new Wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fr.setFromMatrixScale(this.matrixWorld),vm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Nr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fr.multiplyScalar(-Nr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;sl(il.set(-.5,-.5,0),Nr,a,Fr,s,r),sl(Ua.set(.5,-.5,0),Nr,a,Fr,s,r),sl(nl.set(.5,.5,0),Nr,a,Fr,s,r),sp.set(0,0),wu.set(1,0),rp.set(1,1);let o=t.ray.intersectTriangle(il,Ua,nl,!1,Fa);if(o===null&&(sl(Ua.set(-.5,.5,0),Nr,a,Fr,s,r),wu.set(0,1),o=t.ray.intersectTriangle(il,nl,Ua,!1,Fa),o===null))return;let l=t.ray.origin.distanceTo(Fa);l<t.near||l>t.far||e.push({distance:l,point:Fa.clone(),uv:Kr.getInterpolation(Fa,il,Ua,nl,sp,wu,rp,new Wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function sl(n,t,e,i,s,r){Ur.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Na.x=r*Ur.x-s*Ur.y,Na.y=s*Ur.x+r*Ur.y):Na.copy(Ur),n.copy(t),n.x+=Na.x,n.y+=Na.y,n.applyMatrix4(vm)}var ls=new V,Su=new V,rl=new V,al=new V,er=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ls)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ls.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ls.copy(this.origin).addScaledVector(this.direction,e),ls.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Su.copy(t).add(e).multiplyScalar(.5),rl.copy(e).sub(t).normalize(),al.copy(this.origin).sub(Su);let r=t.distanceTo(e)*.5,a=-this.direction.dot(rl),o=al.dot(this.direction),l=-al.dot(rl),c=al.lengthSq(),f=Math.abs(1-a*a),u,h,d,p;if(f>0)if(u=a*l-o,h=a*o-l,p=r*f,u>=0)if(h>=-p)if(h<=p){let v=1/f;u*=v,h*=v,d=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c):h<=p?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Su).addScaledVector(rl,h),d}intersectSphere(t,e){if(t.radius<0)return null;ls.subVectors(t.center,this.origin);let i=ls.dot(this.direction),s=ls.dot(ls)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ls)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=i.x-a.x,b=i.y-a.y,_=i.z-a.z,y=Math.abs(l),S=Math.abs(c),M=Math.abs(f),x,w,I,A,L,C,P,N,H,O,B,X;if(y>=S&&y>=M?(I=l,C=u,H=p,X=m,l>=0?(x=c,w=f,A=h,L=d,P=v,N=g,O=b,B=_):(x=f,w=c,A=d,L=h,P=g,N=v,O=_,B=b)):S>=M?(I=c,C=h,H=v,X=b,c>=0?(x=f,w=l,A=d,L=u,P=g,N=p,O=_,B=m):(x=l,w=f,A=u,L=d,P=p,N=g,O=m,B=_)):(I=f,C=d,H=g,X=_,f>=0?(x=l,w=c,A=u,L=h,P=p,N=v,O=m,B=b):(x=c,w=l,A=h,L=u,P=v,N=p,O=b,B=m)),I===0)return null;let W=x/I,J=w/I,ot=1/I,dt=A-W*C,qt=L-J*C,tt=P-W*H,ft=N-J*H,At=O-W*X,Dt=B-J*X,mt=At*ft-Dt*tt,jt=dt*Dt-qt*At,Le=tt*qt-ft*dt;if(s){if(mt<0||jt<0||Le<0)return null}else if((mt<0||jt<0||Le<0)&&(mt>0||jt>0||Le>0))return null;let Bt=mt+jt+Le;if(Bt===0)return null;let de=ot*(mt*C+jt*H+Le*X);return(Bt>0?de<0:de>0)?null:this.at(de/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$l=class extends sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ap=new Ae,Zs=new er,ol=new nn,op=new V,ll=new V,cl=new V,hl=new V,lp=new V,cp=new V,hp=new V,ul=new Wt,fl=new Wt,dl=new Wt,Eu=new Re,pl=new Re,up=new V,ml=new V,ve=class extends mi{constructor(t=new we,e=new $l){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){pl.setScalar(0);for(let c=0,f=a.length;c<f;c++){let u=l[c];u!==0&&(Eu.fromBufferAttribute(a[c],e),o?pl.addScaledVector(Eu,u):pl.addScaledVector(Eu.sub(i),u))}i.add(pl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ol.copy(i.boundingSphere),ol.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(ol.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(ol,op)===null||Zs.origin.distanceToSquared(op)>(t.far-t.near)**2))&&(ap.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(ap),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=a[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,S=_;y<S;y+=3){let M=o.getX(y),x=o.getX(y+1),w=o.getX(y+2);s=gl(this,m,t,i,c,f,u,M,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let b=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);s=gl(this,a,t,i,c,f,u,b,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=a[g.materialIndex],b=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,S=_;y<S;y+=3){let M=y,x=y+1,w=y+2;s=gl(this,m,t,i,c,f,u,M,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let b=g,_=g+1,y=g+2;s=gl(this,a,t,i,c,f,u,b,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function $g(n,t,e,i,s,r,a,o){let l;if(t.side===bi?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===bn,o),l===null)return null;ml.copy(o),ml.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ml);return c<e.near||c>e.far?null:{distance:c,point:ml.clone(),object:n}}function gl(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ll),n.getVertexAttribute("position",l,cl),n.getVertexAttribute("position",c,hl);let f=$g(n,t,e,i,ll,cl,hl,up);if(f){let u=new V;Kr.getBarycoord(up,ll,cl,hl,u),s&&(n.getVertexAttribute("uv",o,ul),n.getVertexAttribute("uv",l,fl),n.getVertexAttribute("uv",c,dl),f.uv=new Wt().addScaledVector(ul,u.x).addScaledVector(fl,u.y).addScaledVector(dl,u.z)),r&&(n.getVertexAttribute("uv1",o,ul),n.getVertexAttribute("uv1",l,fl),n.getVertexAttribute("uv1",c,dl),f.uv1=new Wt().addScaledVector(ul,u.x).addScaledVector(fl,u.y).addScaledVector(dl,u.z)),a&&(n.getVertexAttribute("normal",o,lp),n.getVertexAttribute("normal",l,cp),n.getVertexAttribute("normal",c,hp),f.normal=new V().addScaledVector(lp,u.x).addScaledVector(cp,u.y).addScaledVector(hp,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new V,materialIndex:0};Kr.getNormal(ll,cl,hl,h.normal),f.face=h,f.barycoord=u}return f}var rn=class extends Ye{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Xe,f=Xe,u,h){super(null,a,o,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class extends Oe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Qs=new nn,Xg=new Wt(.5,.5),vl=new V,On=class{constructor(t=new gn,e=new gn,i=new gn,s=new gn,r=new gn,a=new gn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=en,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],u=r[5],h=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],b=r[12],_=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-a,d-f,m-p,S-b).normalize(),s[1].setComponents(c+a,d+f,m+p,S+b).normalize(),s[2].setComponents(c+o,d+u,m+v,S+_).normalize(),s[3].setComponents(c-o,d-u,m-v,S-_).normalize(),i)s[4].setComponents(l,h,g,y).normalize(),s[5].setComponents(c-l,d-h,m-g,S-y).normalize();else if(s[4].setComponents(c-l,d-h,m-g,S-y).normalize(),e===en)s[5].setComponents(c+l,d+h,m+g,S+y).normalize();else if(e===Vr)s[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){Qs.center.set(0,0,0);let e=Xg.distanceTo(t.center);return Qs.radius=.7071067811865476+e,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(vl.x=s.normal.x>0?t.max.x:t.min.x,vl.y=s.normal.y>0?t.max.y:t.min.y,vl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fp=new Ae,Xl=class n{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new On),i[s].setFromProjectionMatrix(fp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new On),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var ir=class extends sn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},jl=new V,Kl=new V,dp=new Ae,ka=new er,bl=new nn,Tu=new V,pp=new V,Yr=class extends mi{constructor(t=new we,e=new ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)jl.fromBufferAttribute(e,s-1),Kl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=jl.distanceTo(Kl);t.setAttribute("lineDistance",new Nt(i,1))}else te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bl.copy(i.boundingSphere),bl.applyMatrix4(s),bl.radius+=r,t.ray.intersectsSphere(bl)===!1)return;dp.copy(s).invert(),ka.copy(t.ray).applyMatrix4(dp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=i.index,h=i.attributes.position;if(f!==null){let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){let m=f.getX(v),b=f.getX(v+1),_=xl(this,t,ka,l,m,b,v);_&&e.push(_)}if(this.isLineLoop){let v=f.getX(p-1),g=f.getX(d),m=xl(this,t,ka,l,v,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){let m=xl(this,t,ka,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=xl(this,t,ka,l,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xl(n,t,e,i,s,r,a){let o=n.geometry.attributes.position;if(jl.fromBufferAttribute(o,s),Kl.fromBufferAttribute(o,r),e.distanceSqToSegment(jl,Kl,Tu,pp)>i)return;Tu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Tu);if(!(c<t.near||c>t.far))return{distance:c,point:pp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var mp=new V,gp=new V,ja=class extends Yr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)mp.fromBufferAttribute(e,s),gp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+mp.distanceTo(gp);t.setAttribute("lineDistance",new Nt(i,1))}else te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Jl=class extends sn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vp=new Ae,Lu=new er,yl=new nn,_l=new V,Ka=class extends mi{constructor(t=new we,e=new Jl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yl.copy(i.boundingSphere),yl.applyMatrix4(s),yl.radius+=r,t.ray.intersectsSphere(yl)===!1)return;vp.copy(s).invert(),Lu.copy(t.ray).applyMatrix4(vp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,v=d;p<v;p++){let g=c.getX(p);_l.fromBufferAttribute(u,g),bp(_l,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=h,v=d;p<v;p++)_l.fromBufferAttribute(u,p),bp(_l,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function bp(n,t,e,i,s,r,a){let o=Lu.distanceSqToPoint(n);if(o<e){let l=new V;Lu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ja=class extends Ye{constructor(t,e,i,s,r=We,a=We,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let f=this;function u(){f.needsUpdate=!0,f._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Ya=class extends Ye{constructor(t=[],e=fs,i,s,r,a,o,l,c,f){super(t,e,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ts=class extends Ye{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends Ye{constructor(t,e,i=xn,s,r,a,o=Xe,l=Xe,c,f=Nn,u=1){if(f!==Nn&&f!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Za=class extends us{constructor(t,e=xn,i=fs,s,r,a=Xe,o=Xe,l,c=Nn){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qa=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bn=class n extends we{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(u,2));function p(v,g,m,b,_,y,S,M,x,w,I){let A=y/x,L=S/w,C=y/2,P=S/2,N=M/2,H=x+1,O=w+1,B=0,X=0,W=new V;for(let J=0;J<O;J++){let ot=J*L-P;for(let dt=0;dt<H;dt++){let qt=dt*A-C;W[v]=qt*b,W[g]=ot*_,W[m]=N,c.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[m]=M>0?1:-1,f.push(W.x,W.y,W.z),u.push(dt/x),u.push(1-J/w),B+=1}}for(let J=0;J<w;J++)for(let ot=0;ot<x;ot++){let dt=h+ot+H*J,qt=h+ot+H*(J+1),tt=h+(ot+1)+H*(J+1),ft=h+(ot+1)+H*J;l.push(dt,qt,ft),l.push(qt,tt,ft),X+=6}o.addGroup(d,X,I),d+=X,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var to=class n extends we{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],d=[],p=0,v=[],g=i/2,m=0;b(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(d,2));function b(){let y=new V,S=new V,M=0,x=(e-t)/i;for(let w=0;w<=r;w++){let I=[],A=w/r,L=A*(e-t)+t;for(let C=0;C<=s;C++){let P=C/s,N=P*l+o,H=Math.sin(N),O=Math.cos(N);S.x=L*H,S.y=-A*i+g,S.z=L*O,u.push(S.x,S.y,S.z),y.set(H,x,O).normalize(),h.push(y.x,y.y,y.z),d.push(P,1-A),I.push(p++)}v.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let A=v[I][w],L=v[I+1][w],C=v[I+1][w+1],P=v[I][w+1];(t>0||I!==0)&&(f.push(A,L,P),M+=3),(e>0||I!==r-1)&&(f.push(L,C,P),M+=3)}c.addGroup(m,M,0),m+=M}function _(y){let S=p,M=new Wt,x=new V,w=0,I=y===!0?t:e,A=y===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*A,0),h.push(0,A,0),d.push(.5,.5),p++;let L=p;for(let C=0;C<=s;C++){let N=C/s*l+o,H=Math.cos(N),O=Math.sin(N);x.x=I*O,x.y=g*A,x.z=I*H,u.push(x.x,x.y,x.z),h.push(0,A,0),M.x=H*.5+.5,M.y=O*.5*A+.5,d.push(M.x,M.y),p++}for(let C=0;C<s;C++){let P=S+C,N=L+C;y===!0?f.push(N,N+1,P):f.push(N+1,N,P),w+=3}c.addGroup(m,w,y===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yl=class n extends we{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new V,y=new V,S=new V;for(let M=0;M<e.length;M+=3)d(e[M+0],_),d(e[M+1],y),d(e[M+2],S),l(_,y,S,b)}function l(b,_,y,S){let M=S+1,x=[];for(let w=0;w<=M;w++){x[w]=[];let I=b.clone().lerp(y,w/M),A=_.clone().lerp(y,w/M),L=M-w;for(let C=0;C<=L;C++)C===0&&w===M?x[w][C]=I:x[w][C]=I.clone().lerp(A,C/L)}for(let w=0;w<M;w++)for(let I=0;I<2*(M-w)-1;I++){let A=Math.floor(I/2);I%2===0?(h(x[w][A+1]),h(x[w+1][A]),h(x[w][A])):(h(x[w][A+1]),h(x[w+1][A+1]),h(x[w+1][A]))}}function c(b){let _=new V;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(b),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function f(){let b=new V;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let y=g(b)/2/Math.PI+.5,S=m(b)/Math.PI+.5;a.push(y,1-S)}p(),u()}function u(){for(let b=0;b<a.length;b+=6){let _=a[b+0],y=a[b+2],S=a[b+4],M=Math.max(_,y,S),x=Math.min(_,y,S);M>.9&&x<.1&&(_<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function d(b,_){let y=b*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){let b=new V,_=new V,y=new V,S=new V,M=new Wt,x=new Wt,w=new Wt;for(let I=0,A=0;I<r.length;I+=9,A+=6){b.set(r[I+0],r[I+1],r[I+2]),_.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),M.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),w.set(a[A+4],a[A+5]),S.copy(b).add(_).add(y).divideScalar(3);let L=g(S);v(M,A+0,b,L),v(x,A+2,_,L),v(w,A+4,y,L)}}function v(b,_,y,S){S<0&&b.x===1&&(a[_]=b.x-1),y.x===0&&y.z===0&&(a[_]=S/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};function jg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=bm(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Qg(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let f=o,u=l;for(let h=e;h<s;h+=e){let d=n[h],p=n[h+1];d<o&&(o=d),p<l&&(l=p),d>f&&(f=d),p>u&&(u=p)}c=Math.max(f-o,u-l),c=c!==0?32767/c:0}return eo(r,a,e,o,l,c,0),a}function bm(n,t,e,i,s){let r;if(s===hv(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=xp(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=xp(a/i|0,n[a],n[a+1],r);return r&&Zr(r,r.next)&&(no(r),r=r.next),r}function nr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Zr(e,e.next)||$e(e.prev,e,e.next)===0)){if(no(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function eo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&sv(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Jg(n,i,s,r):Kg(n)){t.push(l.i,n.i,c.i),no(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Yg(nr(n),t),eo(n,t,e,i,s,r,2)):a===2&&Zg(n,t,e,i,s,r):eo(nr(n),t,e,i,s,r,1);break}}}function Kg(n){let t=n.prev,e=n,i=n.next;if($e(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,f=Math.min(s,r,a),u=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=f&&p.x<=h&&p.y>=u&&p.y<=d&&Oa(s,o,r,l,a,c,p.x,p.y)&&$e(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Jg(n,t,e,i){let s=n.prev,r=n,a=n.next;if($e(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,u=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(f,u,h),v=Math.max(o,l,c),g=Math.max(f,u,h),m=Du(d,p,t,e,i),b=Du(v,g,t,e,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=m&&y&&y.z<=b;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Oa(o,f,l,u,c,h,_.x,_.y)&&$e(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Oa(o,f,l,u,c,h,y.x,y.y)&&$e(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Oa(o,f,l,u,c,h,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Oa(o,f,l,u,c,h,y.x,y.y)&&$e(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Yg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Zr(i,s)&&ym(i,e,e.next,s)&&io(i,s)&&io(s,i)&&(t.push(i.i,e.i,s.i),no(e),no(e.next),e=n=s),e=e.next}while(e!==n);return nr(e)}function Zg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ov(a,o)){let l=_m(a,o);a=nr(a,a.next),l=nr(l,l.next),eo(a,t,e,i,s,r,0),eo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Qg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=bm(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(av(c))}s.sort(tv);for(let r=0;r<s.length;r++)e=ev(s[r],e);return e}function tv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function ev(n,t){let e=iv(n,t);if(!e)return t;let i=_m(e,n);return nr(i,i.next),nr(e,e.next)}function iv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Zr(n,e))return e;do{if(Zr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&xm(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);io(e,n)&&(u<f||u===f&&(e.x>a.x||e.x===a.x&&nv(a,e)))&&(a=e,f=u)}e=e.next}while(e!==o);return a}function nv(n,t){return $e(n.prev,n,t.prev)<0&&$e(t.next,n,n.next)<0}function sv(n,t,e,i){let s=n;do s.z===0&&(s.z=Du(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,rv(s)}function rv(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Du(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function av(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function xm(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Oa(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&xm(n,t,e,i,s,r,a,o)}function ov(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!lv(n,t)&&(io(n,t)&&io(t,n)&&cv(n,t)&&($e(n.prev,n,t.prev)||$e(n,t.prev,t))||Zr(n,t)&&$e(n.prev,n,n.next)>0&&$e(t.prev,t,t.next)>0)}function $e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Zr(n,t){return n.x===t.x&&n.y===t.y}function ym(n,t,e,i){let s=wl($e(n,t,e)),r=wl($e(n,t,i)),a=wl($e(e,i,n)),o=wl($e(e,i,t));return!!(s!==r&&a!==o||s===0&&Ml(n,e,t)||r===0&&Ml(n,i,t)||a===0&&Ml(e,n,i)||o===0&&Ml(e,t,i))}function Ml(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function wl(n){return n>0?1:n<0?-1:0}function lv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ym(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function io(n,t){return $e(n.prev,n,n.next)<0?$e(n,t,n.next)>=0&&$e(n,n.prev,t)>=0:$e(n,t,n.prev)<0||$e(n,n.next,t)<0}function cv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function _m(n,t){let e=Fu(n.i,n.x,n.y),i=Fu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function xp(n,t,e,i){let s=Fu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function no(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Fu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hv(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Nu=class{static triangulate(t,e,i=2){return jg(t,e,i)}},so=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];yp(t),_p(i,t);let a=t.length;e.forEach(yp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,_p(i,e[l]);let o=Nu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function yp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function _p(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ro=class n extends Yl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var As=class n extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,u=t/o,h=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<f;m++){let b=m*h-a;for(let _=0;_<c;_++){let y=_*u-r;p.push(y,-b,0),v.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let _=b+c*m,y=b+c*(m+1),S=b+1+c*(m+1),M=b+1+c*m;d.push(_,y,M),d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(v,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ao=class n extends we{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],u=new V,h=new V,d=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let b=[],_=m/i,y=a+_*o,S=t*Math.cos(y),M=Math.sqrt(t*t-S*S),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let I=w/e,A=s+I*r;u.x=-M*Math.cos(A),u.y=S,u.z=M*Math.sin(A),p.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),g.push(I+x,1-_),b.push(c++)}f.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){let _=f[m][b+1],y=f[m][b],S=f[m+1][b],M=f[m+1][b+1];(m!==0||a>0)&&d.push(_,y,M),(m!==i-1||l<Math.PI)&&d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(v,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oo=class extends sn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new he(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function cr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Mp(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Mp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Ri(n){let t={};for(let e=0;e<n.length;e++){let i=cr(n[e]);for(let s in i)t[s]=i[s]}return t}function Mp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function uv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ff(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var Mm={clone:cr,merge:Ri},fv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fv,this.fragmentShader=dv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cr(t.uniforms),this.uniformsGroups=uv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new he().setHex(s.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ae().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zl=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var vi=class extends sn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yc,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qr=class extends sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ql=class extends sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Sl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Rs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tc=class extends Rs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pu:r=t,o=2*e-i;break;case Iu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:a=t,l=2*i-e;break;case Iu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),v=p*p,g=v*p,m=-h*g+2*h*v-h*p,b=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*p+1,_=(-1-d)*g+(1.5+d)*v+.5*p,y=d*g-d*v;for(let S=0;S!==o;++S)r[S]=m*a[f+S]+b*a[c+S]+_*a[l+S]+y*a[u+S];return r}},ec=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-e)/(s-e),u=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*f;return r}},ic=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nc=class extends Rs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let p=(i-e)/(s-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=d*h+p*2,b=u[m],_=u[m+1],y=t*h+p*2,S=f[y],M=f[y+1],x=mv(i,e,b,S,s);r[p]=wm(x,v,_,M,g)}return r}};function wm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function pv(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function mv(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=wm(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=pv(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ji=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kr(e,this.TimeBufferType),this.values=kr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:kr(t.times,Array),values:kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Sl(t.settings)&&(i.settings={inTangents:kr(t.settings.inTangents,Array),outTangents:kr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ba:e=this.InterpolantFactoryMethodDiscrete;break;case zl:e=this.InterpolantFactoryMethodLinear;break;case Rl:e=this.InterpolantFactoryMethodSmooth;break;case Ru:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return te("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return zl;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return Ru}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Sl(this.settings)&&(wp(this.settings.inTangents,t),wp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Sl(this.settings)&&(Sp(this.settings.inTangents,t),Sp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ag(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,h=u-i,d=u+i;for(let p=0;p!==i;++p){let v=e[u+p];if(v!==e[h+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Sp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ji.prototype.ValueTypeName="";Ji.prototype.TimeBufferType=Float32Array;Ji.prototype.ValueBufferType=Float32Array;Ji.prototype.DefaultInterpolation=zl;var Cs=class extends Ji{constructor(t,e,i){super(t,e,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Ba;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}};sc.prototype.ValueTypeName="color";var rc=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}};rc.prototype.ValueTypeName="number";var ac=class extends Rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)pi.slerpFlat(r,0,a,c-o,a,c,l);return r}},lo=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Ji{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Ba;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Ji{constructor(t,e,i,s){super(t,e,i,s)}};oc.prototype.ValueTypeName="vector";var Pl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Ep(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Ep(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ep(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var lc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sm=new lc,ta=class{constructor(t){this.manager=t!==void 0?t:Sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=new WeakMap,cc=class extends ta{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Pl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Or.get(a);u===void 0&&(u=[],Or.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=Wr("img");function l(){f(),e&&e(this);let u=Or.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}Or.delete(this),r.manager.itemEnd(t)}function c(u){f(),s&&s(u),Pl.remove(`image:${t}`);let h=Or.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(u)}Or.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pl.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var co=class extends ta{constructor(t){super(t)}load(t,e,i,s){let r=new Ye,a=new cc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},ho=class extends mi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new he(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},uo=class extends ho{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Au=new Ae,Tp=new V,Ap=new V,hc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=zi,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new On,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Tp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tp),Ap.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ap),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Au.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Au,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Au)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},El=new V,Tl=new pi,Dn=new V,fo=class extends mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(El,Tl,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Tl,Dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(El,Tl,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(El,Tl,Dn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Es=new V,Rp=new Wt,Cp=new Wt,fi=class extends fo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(iu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hl*2*Math.atan(Math.tan(iu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,Rp,Cp),e.subVectors(Cp,Rp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(iu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var po=class extends fo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uu=class extends hc{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mo=class extends ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.target=new mi,this.shadow=new Uu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vn=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Br=-90,zr=1,ea=class extends mi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fi(Br,zr,t,e);s.layers=this.layers,this.add(s);let r=new fi(Br,zr,t,e);r.layers=this.layers,this.add(r);let a=new fi(Br,zr,t,e);a.layers=this.layers,this.add(a);let o=new fi(Br,zr,t,e);o.layers=this.layers,this.add(o);let l=new fi(Br,zr,t,e);l.layers=this.layers,this.add(l);let c=new fi(Br,zr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===en)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},uc=class extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var df="\\[\\]\\.:\\/",gv=new RegExp("["+df+"]","g"),pf="[^"+df+"]",vv="[^"+df.replace("\\.","")+"]",bv=/((?:WC+[\/:])*)/.source.replace("WC",pf),xv=/(WCOD+)?/.source.replace("WCOD",vv),yv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pf),_v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pf),Mv=new RegExp("^"+bv+xv+yv+_v+"$"),wv=["material","materials","bones","map"],Al=["__proto__","constructor","prototype"],ku=class{constructor(t,e,i){let s=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gv,"")}static parseTrackName(t){let e=Mv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);wv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Al.includes(i)||Al.includes(e.objectIndex)||Al.includes(s)||Al.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=ku;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cw=new Float32Array(1);var Pp=new Ae,go=class{constructor(t,e,i=0,s=1/0){this.ray=new er(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pp),this}intersectObject(t,e=!0,i=[]){return Ou(t,this,i,e),i.sort(Ip),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ou(t[s],this,i,e);return i.sort(Ip),i}};function Ip(n,t){return n.distance-t.distance}function Ou(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Ou(r[a],t,e,!0)}}var yf=class yf{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};yf.prototype.isMatrix2=!0;var Bu=yf;function mf(n,t,e,i){let s=Sv(i);switch(e){case sf:return n*t;case af:return n*t/s.components*s.byteLength;case bc:return n*t/s.components*s.byteLength;case Ls:return n*t*2/s.components*s.byteLength;case xc:return n*t*2/s.components*s.byteLength;case rf:return n*t*3/s.components*s.byteLength;case yi:return n*t*4/s.components*s.byteLength;case yc:return n*t*4/s.components*s.byteLength;case yo:case _o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mo:case wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:case Sc:return Math.max(n,16)*Math.max(t,8)/4;case _c:case wc:return Math.max(n,8)*Math.max(t,8)/2;case Ec:case Tc:case Rc:case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ac:case So:case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case qc:case $c:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case jc:case Kc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Eo:case Jc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sv(n){switch(n){case zi:case Qu:return{byteLength:1,components:1};case ra:case tf:case yn:return{byteLength:2,components:1};case gc:case vc:return{byteLength:2,components:4};case xn:case mc:case xi:return{byteLength:4,components:1};case ef:case nf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $m(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Tv(n){let t=new WeakMap;function e(l,c){let f=l.array,u=l.usage,h=f.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,f,u),l.onUploadCallback();let p;if(f instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=n.HALF_FLOAT;else if(f instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=n.SHORT;else if(f instanceof Uint32Array)p=n.UNSIGNED_INT;else if(f instanceof Int32Array)p=n.INT;else if(f instanceof Int8Array)p=n.BYTE;else if(f instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,f){let u=c.array,h=c.updateRanges;if(n.bindBuffer(f,l),h.length===0)n.bufferSubData(f,0,u);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let v=h[d],g=h[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,v=h.length;p<v;p++){let g=h[p];n.bufferSubData(f,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var Av=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rv=`#ifdef USE_ALPHAHASH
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
#endif`,Cv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Fv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nv=`#ifdef USE_BATCHING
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
#endif`,Uv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ov=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zv=`#ifdef USE_IRIDESCENCE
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
#endif`,Hv=`#ifdef USE_BUMPMAP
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
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jv=`#define PI 3.141592653589793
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
} // validated`,Yv=`vec3 transformedNormal = objectNormal;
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
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ib="gl_FragColor = linearToOutputTexel( gl_FragColor );",nb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sb=`#ifdef USE_ENVMAP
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
#endif`,rb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ab=`#ifdef USE_ENVMAP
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
#endif`,ob=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lb=`#ifdef USE_ENVMAP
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
#endif`,cb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ub=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,db=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,bb=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,xb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_b=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wb=`PhysicalMaterial material;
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
#endif`,Sb=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Eb=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ab=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rb=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Cb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ib=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Db=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ub=`#if defined( USE_POINTS_UV )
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
#endif`,kb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ob=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gb=`#ifdef USE_MORPHTARGETS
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
#endif`,Vb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$b=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kb=`#ifdef USE_NORMALMAP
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
#endif`,Jb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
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
}`,fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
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
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`#include <common>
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
}`,Dx=`#if DEPTH_PACKING == 3200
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
}`,Fx=`#define DISTANCE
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
}`,Nx=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`uniform float scale;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define LAMBERT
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
}`,Wx=`#define MATCAP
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
}`,qx=`#define MATCAP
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
}`,$x=`#define NORMAL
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
}`,Xx=`#define NORMAL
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
}`,jx=`#define PHONG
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
}`,Kx=`#define PHONG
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
}`,Jx=`#define STANDARD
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
}`,Yx=`#define STANDARD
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
}`,Zx=`#define TOON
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
}`,Qx=`#define TOON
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
}`,t1=`uniform float size;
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
}`,e1=`uniform vec3 diffuse;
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
}`,i1=`#include <common>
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
}`,n1=`uniform vec3 color;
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
}`,s1=`uniform float rotation;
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
}`,r1=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:Av,alphahash_pars_fragment:Rv,alphamap_fragment:Cv,alphamap_pars_fragment:Pv,alphatest_fragment:Iv,alphatest_pars_fragment:Lv,aomap_fragment:Dv,aomap_pars_fragment:Fv,batching_pars_vertex:Nv,batching_vertex:Uv,begin_vertex:kv,beginnormal_vertex:Ov,bsdfs:Bv,iridescence_fragment:zv,bumpmap_pars_fragment:Hv,clipping_planes_fragment:Gv,clipping_planes_pars_fragment:Vv,clipping_planes_pars_vertex:Wv,clipping_planes_vertex:qv,color_fragment:$v,color_pars_fragment:Xv,color_pars_vertex:jv,color_vertex:Kv,common:Jv,defaultnormal_vertex:Yv,displacementmap_pars_vertex:Zv,displacementmap_vertex:Qv,emissivemap_fragment:tb,emissivemap_pars_fragment:eb,colorspace_fragment:ib,colorspace_pars_fragment:nb,envmap_fragment:sb,envmap_common_pars_fragment:rb,envmap_pars_fragment:ab,envmap_pars_vertex:ob,envmap_physical_pars_fragment:bb,envmap_vertex:lb,fog_vertex:cb,fog_pars_vertex:hb,fog_fragment:ub,fog_pars_fragment:fb,gradientmap_pars_fragment:db,lightmap_pars_fragment:pb,lights_lambert_fragment:mb,lights_lambert_pars_fragment:gb,lights_pars_begin:vb,lights_toon_fragment:xb,lights_toon_pars_fragment:yb,lights_phong_fragment:_b,lights_phong_pars_fragment:Mb,lights_physical_fragment:wb,lights_physical_pars_fragment:Sb,lights_fragment_begin:Eb,lights_fragment_maps:Tb,lights_fragment_end:Ab,lightprobes_pars_fragment:Rb,logdepthbuf_fragment:Cb,logdepthbuf_pars_fragment:Pb,logdepthbuf_pars_vertex:Ib,logdepthbuf_vertex:Lb,map_fragment:Db,map_pars_fragment:Fb,map_particle_fragment:Nb,map_particle_pars_fragment:Ub,metalnessmap_fragment:kb,metalnessmap_pars_fragment:Ob,morphinstance_vertex:Bb,morphcolor_vertex:zb,morphnormal_vertex:Hb,morphtarget_pars_vertex:Gb,morphtarget_vertex:Vb,normal_fragment_begin:Wb,normal_fragment_maps:qb,normal_pars_fragment:$b,normal_pars_vertex:Xb,normal_vertex:jb,normalmap_pars_fragment:Kb,clearcoat_normal_fragment_begin:Jb,clearcoat_normal_fragment_maps:Yb,clearcoat_pars_fragment:Zb,iridescence_pars_fragment:Qb,opaque_fragment:tx,packing:ex,premultiplied_alpha_fragment:ix,project_vertex:nx,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ax,roughnessmap_pars_fragment:ox,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:fx,skinning_pars_vertex:dx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:vx,tonemapping_fragment:bx,tonemapping_pars_fragment:xx,transmission_fragment:yx,transmission_pars_fragment:_x,uv_pars_fragment:Mx,uv_pars_vertex:wx,uv_vertex:Sx,worldpos_vertex:Ex,background_vert:Tx,background_frag:Ax,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Px,cube_frag:Ix,depth_vert:Lx,depth_frag:Dx,distance_vert:Fx,distance_frag:Nx,equirect_vert:Ux,equirect_frag:kx,linedashed_vert:Ox,linedashed_frag:Bx,meshbasic_vert:zx,meshbasic_frag:Hx,meshlambert_vert:Gx,meshlambert_frag:Vx,meshmatcap_vert:Wx,meshmatcap_frag:qx,meshnormal_vert:$x,meshnormal_frag:Xx,meshphong_vert:jx,meshphong_frag:Kx,meshphysical_vert:Jx,meshphysical_frag:Yx,meshtoon_vert:Zx,meshtoon_frag:Qx,points_vert:t1,points_frag:e1,shadow_vert:i1,shadow_frag:n1,sprite_vert:s1,sprite_frag:r1},Co=class extends Ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ya(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bn(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bi,blending:rr});r.uniforms.tEquirect.value=e;let a=new ve(s,r),o=e.minFilter;return e.minFilter===ds&&(e.minFilter=We),new ea(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ih=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ea(1,10,null),this._boxMesh=new ve(new Bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===fs||t.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Em(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nh(n,t,e){return new Co(n,{minFilter:ds,generateMipmaps:t,type:yn,colorSpace:za,depthBuffer:e})}function oa(n,t,e){return new qe({name:n,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:bi,blending:rr,depthTest:!1,depthWrite:!1})}function Em(n){return oa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tm(n){return oa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a1=256,Am=256,o1=512,wf=class{constructor(t){this._cubeMapGenerator=new ih(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zc(6/r),16),a1),o=Math.min(2*a,Am),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=nh(a,!1,!1),i.texture.minFilter=We);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=l1());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===fs||t.mapping===Is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zc(s),Am),o1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function l1(){return oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Pt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Vn={basic:{uniforms:Ri([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:Ri([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:Ri([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:Ri([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:Ri([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new he(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:Ri([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:Ri([Pt.points,Pt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:Ri([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:Ri([Pt.common,Pt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:Ri([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:Ri([Pt.sprite,Pt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:Ri([Pt.common,Pt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:Ri([Pt.lights,Pt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Vn.physical={uniforms:Ri([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var th={r:0,b:0,g:0},c1=new Ae,Xm=new ee;Xm.set(-1,0,0,0,1,0,0,0,1);function h1(n,t,e,i,s,r){let a=new he(0),o=s===!0?0:1,l,c,f=null,u=0,h=null,d=new WeakMap,p=null;function v(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let x=M.mapping;(x===fs||x===Is||x===bo||x===xo)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(S):M=t.get(M)}return M}function g(S){let M=S.background,x=d.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(S,x));let w=S.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==w){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new wf(n)),x.renderTarget=p.fromTexture(M,w,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(S){let M=!1,x=v(S);x===null?_(a,o):x&&x.isColor&&(_(x,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(S,M){let x=v(M);x&&x.isCubeTexture?(c===void 0&&(c=new ve(new Bn(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:cr(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xm),c.material.toneMapped=Ee.getTransfer(x.colorSpace)!==ke,(f!==x||u!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,h=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ve(new As(2,2),new qe({name:"BackgroundMaterial",uniforms:cr(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(x.colorSpace)!==ke,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,h=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function _(S,M){S.getRGB(th,ff(n)),e.buffers.color.setClear(th.r,th.g,th.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,_(a,o)},render:m,addToRenderList:b,dispose:y}}function u1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(L,C,P,N,H){let O=!1,B=u(L,N,P,C);r!==B&&(r=B,c(r.object)),O=d(L,N,P,H),O&&p(L,N,P,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(L,C,P,N),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function f(L){return n.deleteVertexArray(L)}function u(L,C,P,N){let H=N.wireframe===!0,O=i[C.id];O===void 0&&(O={},i[C.id]=O);let B=L.isInstancedMesh===!0?L.id:0,X=O[B];X===void 0&&(X={},O[B]=X);let W=X[P.id];W===void 0&&(W={},X[P.id]=W);let J=W[H];return J===void 0&&(J=h(l()),W[H]=J),J}function h(L){let C=[],P=[],N=[];for(let H=0;H<e;H++)C[H]=0,P[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:N,object:L,attributes:{},index:null}}function d(L,C,P,N){let H=r.attributes,O=C.attributes,B=0,X=P.getAttributes();for(let W in X)if(X[W].location>=0){let ot=H[W],dt=O[W];if(dt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor)),ot===void 0||ot.attribute!==dt||dt&&ot.data!==dt.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function p(L,C,P,N){let H={},O=C.attributes,B=0,X=P.getAttributes();for(let W in X)if(X[W].location>=0){let ot=O[W];ot===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ot=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ot=L.instanceColor));let dt={};dt.attribute=ot,ot&&ot.data&&(dt.data=ot.data),H[W]=dt,B++}r.attributes=H,r.attributesNum=B,r.index=N}function v(){let L=r.newAttributes;for(let C=0,P=L.length;C<P;C++)L[C]=0}function g(L){m(L,0)}function m(L,C){let P=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;P[L]=1,N[L]===0&&(n.enableVertexAttribArray(L),N[L]=1),H[L]!==C&&(n.vertexAttribDivisor(L,C),H[L]=C)}function b(){let L=r.newAttributes,C=r.enabledAttributes;for(let P=0,N=C.length;P<N;P++)C[P]!==L[P]&&(n.disableVertexAttribArray(P),C[P]=0)}function _(L,C,P,N,H,O,B){B===!0?n.vertexAttribIPointer(L,C,P,H,O):n.vertexAttribPointer(L,C,P,N,H,O)}function y(L,C,P,N){v();let H=N.attributes,O=P.getAttributes(),B=C.defaultAttributeValues;for(let X in O){let W=O[X];if(W.location>=0){let J=H[X];if(J===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let ot=J.normalized,dt=J.itemSize,qt=t.get(J);if(qt===void 0)continue;let tt=qt.buffer,ft=qt.type,At=qt.bytesPerElement,Dt=ft===n.INT||ft===n.UNSIGNED_INT||J.gpuType===mc;if(J.isInterleavedBufferAttribute){let mt=J.data,jt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Le=J.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Bt=0;Bt<W.locationSize;Bt++)m(W.location+Bt,mt.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Bt=0;Bt<W.locationSize;Bt++)g(W.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Bt=0;Bt<W.locationSize;Bt++)_(W.location+Bt,dt/W.locationSize,ft,ot,jt*At,(Le+dt/W.locationSize*Bt)*At,Dt)}else{if(J.isInstancedBufferAttribute){for(let mt=0;mt<W.locationSize;mt++)m(W.location+mt,J.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let mt=0;mt<W.locationSize;mt++)g(W.location+mt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let mt=0;mt<W.locationSize;mt++)_(W.location+mt,dt/W.locationSize,ft,ot,dt*At,dt/W.locationSize*mt*At,Dt)}}else if(B!==void 0){let ot=B[X];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(W.location,ot);break;case 3:n.vertexAttrib3fv(W.location,ot);break;case 4:n.vertexAttrib4fv(W.location,ot);break;default:n.vertexAttrib1fv(W.location,ot)}}}}b()}function S(){I();for(let L in i){let C=i[L];for(let P in C){let N=C[P];for(let H in N){let O=N[H];for(let B in O)f(O[B].object),delete O[B];delete N[H]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let C=i[L.id];for(let P in C){let N=C[P];for(let H in N){let O=N[H];for(let B in O)f(O[B].object),delete O[B];delete N[H]}}delete i[L.id]}function x(L){for(let C in i){let P=i[C];for(let N in P){let H=P[N];if(H[L.id]===void 0)continue;let O=H[L.id];for(let B in O)f(O[B].object),delete O[B];delete H[L.id]}}}function w(L){for(let C in i){let P=i[C],N=L.isInstancedMesh===!0?L.id:0,H=P[N];if(H!==void 0){for(let O in H){let B=H[O];for(let X in B)f(B[X].object),delete B[X];delete H[O]}delete P[N],Object.keys(P).length===0&&delete i[C]}}}function I(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function f1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),e.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function d1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==yi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==zi&&x!==xi&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(te("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,maxSamples:S,samples:M}}function p1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new gn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{let b=r?0:i,_=b*4,y=m.clippingState||null;l.value=y,y=f(p,h,_,d);for(let S=0;S!==_;++S)y[S]=e[S];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,h,d,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=d;_!==v;++_,y+=4)a.copy(u[_]).applyMatrix4(b,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Rm=256,m1=3,g1=20,jm=256,Km=16,v1=3,b1=new V,x1=new he,sh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ih(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=b1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(x1));let g=new ea(i,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rm,Zc(t))}_fromTexture(t,e){t.mapping===fs||t.mapping===Is?this._setSize(t.image.length===0?Rm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=nh(t,!1,!1),i=Math.log2(t)-m1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=y1(),this._integrationMaterial=_1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Km);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-v1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(jm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=M1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function y1(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jm}u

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
	`)}function _1(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Km}},`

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
	`)}function M1(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g1}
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
	`)}function w1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===bo||d===xo)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new Co(p.height);return v.fromEquirectangularTexture(n,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===bo||d===xo,v=d===fs||d===Is;if(p||v){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new sh(n)),g=p?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let b=h.image;return p&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new sh(n)),g=p?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function o(h,d){return d===bo?h.mapping=fs:d===xo&&(h.mapping=Is),h}function l(h){let d=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function S1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Fn("WebGLRenderer: "+i+" extension not supported."),s}}}function E1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function f(p){let v=p.attributes;for(let g in v)t.update(v[g],n.ARRAY_BUFFER)}function u(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let b=v!==null?v.count:g.count-1,_=g.count>=65535?qa:Wa,y=new _(Math.ceil(b/3)*6,1),S=y.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,I=0;w<b;w+=3){let A=x[w+0],L=x[w+1],C=x[w+2];S[I++]=A,S[I++]=L,S[I++]=L,S[I++]=C,S[I++]=C,S[I++]=A}}else{m=g.version;for(let x=0,w=0;x<b;x+=3){let I=x+0,A=x+1,L=x+2;S[w++]=I,S[w++]=A,S[w++]=A,S[w++]=L,S[w++]=L,S[w++]=I}}y.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function h(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:h,dispose:d}}function T1(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){n.drawElements(i,h,r,u*a),e.update(h,i,1)}function c(u,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,u*a,d),e.update(h,i,d))}function f(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function A1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function R1(n,t,e){let i=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==u){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*S*4*u),x=new Va(M,y,S,u);x.type=xi,x.needsUpdate=!0;let w=_*4;for(let A=0;A<u;A++){let L=g[A],C=m[A],P=b[A],N=y*S*4*A;for(let H=0;H<L.count;H++){let O=H*w;d===!0&&(s.fromBufferAttribute(L,H),M[N+O+0]=s.x,M[N+O+1]=s.y,M[N+O+2]=s.z,M[N+O+3]=0),p===!0&&(s.fromBufferAttribute(C,H),M[N+O+4]=s.x,M[N+O+5]=s.y,M[N+O+6]=s.z,M[N+O+7]=0),v===!0&&(s.fromBufferAttribute(P,H),M[N+O+8]=s.x,M[N+O+9]=s.y,M[N+O+10]=s.z,M[N+O+11]=P.itemSize===4?s.w:1)}}h={count:u,texture:x,size:new Wt(y,S)},i.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function C1(n,t,e,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var P1={[qu]:"LINEAR_TONE_MAPPING",[$u]:"REINHARD_TONE_MAPPING",[Xu]:"CINEON_TONE_MAPPING",[ju]:"ACES_FILMIC_TONE_MAPPING",[Ju]:"AGX_TONE_MAPPING",[vo]:"NEUTRAL_TONE_MAPPING",[Ku]:"CUSTOM_TONE_MAPPING"};function I1(n,t,e,i,s,r){let a=new Ki(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new we;f.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let u=new Zl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ve(f,u),d=new po(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,b=null,_=[],y=!1,S=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let w=0;w<_.length;w++){let I=_[w];I.setSize&&I.setSize(M,x)}},this.setEffects=function(M){_=M,y=_.length>0&&_[0].isRenderPass===!0;let x=a.width,w=a.height;_.length>0&&o===null&&(o=new Ki(x,w,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new Ki(x,w,{type:yn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&_.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new us(x,w),r===!0&&(c.format=Hn,c.type=or)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<_.length;A++){let L=_[A];L.setSize&&L.setSize(x,w),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,x){if(g||M.toneMapping===zn&&_.length===0)return!1;if(b=x,x!==null){let w=x.width,I=x.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=zn,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,g=!0;let x=performance.now(),w=(x-S)/1e3;S=x;let I=a,A=o;for(let L=0;L<_.length;L++){let C=_[L];C.enabled!==!1&&(C.render(M,A,I,w),C.needsSwap!==!1&&(I=A,A=A===o?l:o))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,u.defines={},Ee.getTransfer(p)===ke&&(u.defines.SRGB_TRANSFER="");let L=P1[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(b),M.render(h,d),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}var Jm=new Ye,Ym=new us(1,1),Zm=new Za(1),Qm=new Va,t0=new Wl,e0=new Ya,Cm=[],Pm=[],Im=new Float32Array(16),Lm=new Float32Array(9),Dm=new Float32Array(4);function la(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Cm[s];if(r===void 0&&(r=new Float32Array(s),Cm[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ai(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function oi(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ah(n,t){let e=Pm[t];e===void 0&&(e=new Int32Array(t),Pm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function L1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function D1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;n.uniform2fv(this.addr,t),oi(e,t)}}function F1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ai(e,t))return;n.uniform3fv(this.addr,t),oi(e,t)}}function N1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;n.uniform4fv(this.addr,t),oi(e,t)}}function U1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ai(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),oi(e,t)}else{if(ai(e,i))return;Dm.set(i),n.uniformMatrix2fv(this.addr,!1,Dm),oi(e,i)}}function k1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ai(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),oi(e,t)}else{if(ai(e,i))return;Lm.set(i),n.uniformMatrix3fv(this.addr,!1,Lm),oi(e,i)}}function O1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ai(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),oi(e,t)}else{if(ai(e,i))return;Im.set(i),n.uniformMatrix4fv(this.addr,!1,Im),oi(e,i)}}function B1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;n.uniform2iv(this.addr,t),oi(e,t)}}function H1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ai(e,t))return;n.uniform3iv(this.addr,t),oi(e,t)}}function G1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;n.uniform4iv(this.addr,t),oi(e,t)}}function V1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function W1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;n.uniform2uiv(this.addr,t),oi(e,t)}}function q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ai(e,t))return;n.uniform3uiv(this.addr,t),oi(e,t)}}function $1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;n.uniform4uiv(this.addr,t),oi(e,t)}}function oh(n){return n.version===0&&(n.compareFunction=cf,n.needsUpdate=!0),n}function X1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=oh(Ym):r=Jm,e.setTexture2D(t||r,s)}function j1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||t0,s)}function K1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=oh(Zm):r=e0,e.setTextureCube(t||r,s)}function J1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Qm,s)}function Y1(n){switch(n){case 5126:return L1;case 35664:return D1;case 35665:return F1;case 35666:return N1;case 35674:return U1;case 35675:return k1;case 35676:return O1;case 5124:case 35670:return B1;case 35667:case 35671:return z1;case 35668:case 35672:return H1;case 35669:case 35673:return G1;case 5125:return V1;case 36294:return W1;case 36295:return q1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return J1}}function Z1(n,t){n.uniform1fv(this.addr,t)}function Q1(n,t){let e=la(t,this.size,2);n.uniform2fv(this.addr,e)}function ty(n,t){let e=la(t,this.size,3);n.uniform3fv(this.addr,e)}function ey(n,t){let e=la(t,this.size,4);n.uniform4fv(this.addr,e)}function iy(n,t){let e=la(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ny(n,t){let e=la(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function sy(n,t){let e=la(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ry(n,t){n.uniform1iv(this.addr,t)}function ay(n,t){n.uniform2iv(this.addr,t)}function oy(n,t){n.uniform3iv(this.addr,t)}function ly(n,t){n.uniform4iv(this.addr,t)}function cy(n,t){n.uniform1uiv(this.addr,t)}function hy(n,t){n.uniform2uiv(this.addr,t)}function uy(n,t){n.uniform3uiv(this.addr,t)}function fy(n,t){n.uniform4uiv(this.addr,t)}function dy(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);ai(i,r)||(n.uniform1iv(this.addr,r),oi(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=oh(Ym):a=Jm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function py(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);ai(i,r)||(n.uniform1iv(this.addr,r),oi(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||t0,r[a])}function my(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);ai(i,r)||(n.uniform1iv(this.addr,r),oi(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=oh(Zm):a=e0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function gy(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);ai(i,r)||(n.uniform1iv(this.addr,r),oi(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Qm,r[a])}function vy(n){switch(n){case 5126:return Z1;case 35664:return Q1;case 35665:return ty;case 35666:return ey;case 35674:return iy;case 35675:return ny;case 35676:return sy;case 5124:case 35670:return ry;case 35667:case 35671:return ay;case 35668:case 35672:return oy;case 35669:case 35673:return ly;case 5125:return cy;case 36294:return hy;case 36295:return uy;case 36296:return fy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return gy}}var Sf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Y1(e.type)}},Ef=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vy(e.type)}},Tf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},_f=/(\w+)(\])?(\[|\.)?/g;function Fm(n,t){n.seq.push(t),n.map[t.id]=t}function by(n,t,e){let i=n.name,s=i.length;for(_f.lastIndex=0;;){let r=_f.exec(i),a=_f.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Fm(e,c===void 0?new Sf(o,n,t):new Ef(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Tf(o),Fm(e,u)),e=u}}}var aa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);by(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Nm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var xy=37297,yy=0;function _y(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Um=new ee;function My(n){Ee._getMatrix(Um,Ee.workingColorSpace,n);let t=`mat3( ${Um.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case Ha:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function km(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+_y(n.getShaderSource(t),o)}else return r}function wy(n,t){let e=My(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sy={[qu]:"Linear",[$u]:"Reinhard",[Xu]:"Cineon",[ju]:"ACESFilmic",[Ju]:"AgX",[vo]:"Neutral",[Ku]:"Custom"};function Ey(n,t){let e=Sy[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eh=new V;function Ty(){Ee.getLuminanceCoefficients(eh);let n=eh.x.toFixed(4),t=eh.y.toFixed(4),e=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ay(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function Ry(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Cy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ro(n){return n!==""}function Om(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function Af(n){return n.replace(Py,Iy)}function Iy(n,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Af(e)}var Ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zm(n){return n.replace(Ly,Dy)}function Dy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Fy={[sr]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};function Ny(n){return Fy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uy={[Is]:"ENVMAP_MODE_REFRACTION"};function ky(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Uy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Oy={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Qp]:"ENVMAP_BLENDING_MIX",[tm]:"ENVMAP_BLENDING_ADD"};function By(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Oy[n.combine]||"ENVMAP_BLENDING_NONE"}function zy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ny(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=ky(e),u=By(e),h=Ay(e),d=Ry(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ro).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ro).join(`
`),g.length>0&&(g+=`
`)):(v=[Hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),g=[Hm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?be.tonemapping_pars_fragment:"",e.toneMapping!==zn?Ey("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,wy("linearToOutputTexel",e.outputColorSpace),Ty(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ro).join(`
`)),a=Af(a),a=Om(a,e),a=Bm(a,e),o=Af(o),o=Om(o,e),o=Bm(o,e),a=zm(a),o=zm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===uf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+v+a,_=m+g+o,y=Nm(s,s.VERTEX_SHADER,b),S=Nm(s,s.FRAGMENT_SHADER,_);s.attachShader(p,y),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(S)||"",N=L.trim(),H=C.trim(),O=P.trim(),B=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,S);else{let W=km(s,y,"vertex"),J=km(s,S,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+W+`
`+J)}else N!==""?te("WebGLProgram: Program Info Log:",N):(H===""||O==="")&&(X=!1);X&&(A.diagnostics={runnable:B,programLog:N,vertexShader:{log:H,prefix:v},fragmentShader:{log:O,prefix:g}})}s.deleteShader(y),s.deleteShader(S),x=new aa(s,p),w=Cy(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,xy)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var Hy=0,Rf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Cf(t),e.set(t,i)),i}},Cf=class{constructor(t){this.id=Hy++,this.code=t,this.usedTimes=0}};function Gy(n){return n===Ls||n===So||n===Eo}function Vy(n,t,e,i,s,r){let a=new Xr,o=new Rf,l=new Set,c=[],f=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,I,A,L,C){let P=A.fog,N=L.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||H,O),X=h[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&te("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ot=J!==void 0?J.length:0,dt=0;N.morphAttributes.position!==void 0&&(dt=1),N.morphAttributes.normal!==void 0&&(dt=2),N.morphAttributes.color!==void 0&&(dt=3);let qt,tt,ft,At;if(X){let Ct=Vn[X];qt=Ct.vertexShader,tt=Ct.fragmentShader}else{qt=x.vertexShader,tt=x.fragmentShader;let Ct=o.getVertexShaderStage(x),ge=o.getFragmentShaderStage(x);o.update(x,Ct,ge),ft=Ct.id,At=ge.id}let Dt=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),jt=L.isInstancedMesh===!0,Le=L.isBatchedMesh===!0,Bt=!!x.map,de=!!x.matcap,pe=!!B,Yt=pe&&B.isPMREMTexture===!0,rt=!!x.aoMap,lt=!!x.lightMap,vt=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,Gt=!!x.displacementMap,kt=!!x.emissiveMap,Jt=!!x.metalnessMap,oe=!!x.roughnessMap,Pe=x.anisotropy>0,U=x.clearcoat>0,ue=x.diffuseRoughness>0,se=x.dispersion>0,re=x.retroreflectivity>0,ct=x.iridescence>0,Me=x.sheen>0,Ft=x.transmission>0,Tt=Pe&&!!x.anisotropyMap,D=U&&!!x.clearcoatMap,E=U&&!!x.clearcoatNormalMap,$=U&&!!x.clearcoatRoughnessMap,at=ue&&!!x.diffuseRoughnessMap,st=ct&&!!x.iridescenceMap,bt=ct&&!!x.iridescenceThicknessMap,_t=Me&&!!x.sheenColorMap,it=Me&&!!x.sheenRoughnessMap,nt=!!x.specularMap,xt=!!x.specularColorMap,Ot=!!x.specularIntensityMap,z=Ft&&!!x.transmissionMap,et=Ft&&!!x.thicknessMap,ht=!!x.gradientMap,gt=!!x.alphaMap,St=x.alphaTest>0,Rt=!!x.alphaHash,ae=!!x.extensions,ut=zn;x.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(ut=n.toneMapping);let me=Yt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,$t={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:qt,fragmentShader:tt,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:At,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Le,batchingColor:Le&&L._colorsTexture!==null,instancing:jt,instancingColor:jt&&L.instanceColor!==null,instancingMorph:jt&&L.morphTexture!==null,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:de,envMap:pe,envMapMode:pe&&B.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?me.length-1:null,envMapSize:Yt?me[0].width:null,aoMap:rt,lightMap:lt,bumpMap:vt,normalMap:yt,displacementMap:Gt,emissiveMap:kt,normalMapObjectSpace:yt&&x.normalMapType===nm,normalMapTangentSpace:yt&&x.normalMapType===Yc,packedNormalMap:yt&&x.normalMapType===Yc&&Gy(x.normalMap.format),metalnessMap:Jt,roughnessMap:oe,anisotropy:Pe,anisotropyMap:Tt,clearcoat:U,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:ue,diffuseRoughnessMap:at,dispersion:se,retroreflection:re,iridescence:ct,iridescenceMap:st,iridescenceThicknessMap:bt,sheen:Me,sheenColorMap:_t,sheenRoughnessMap:it,specularMap:nt,specularColorMap:xt,specularIntensityMap:Ot,transmission:Ft,transmissionMap:z,thicknessMap:et,gradientMap:ht,opaque:x.transparent===!1&&x.blending===na&&x.alphaToCoverage===!1,alphaMap:gt,alphaTest:St,alphaHash:Rt,combine:x.combine,mapUv:Bt&&d(x.map.channel),aoMapUv:rt&&d(x.aoMap.channel),lightMapUv:lt&&d(x.lightMap.channel),bumpMapUv:vt&&d(x.bumpMap.channel),normalMapUv:yt&&d(x.normalMap.channel),displacementMapUv:Gt&&d(x.displacementMap.channel),emissiveMapUv:kt&&d(x.emissiveMap.channel),metalnessMapUv:Jt&&d(x.metalnessMap.channel),roughnessMapUv:oe&&d(x.roughnessMap.channel),anisotropyMapUv:Tt&&d(x.anisotropyMap.channel),clearcoatMapUv:D&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(x.sheenRoughnessMap.channel),specularMapUv:nt&&d(x.specularMap.channel),specularColorMapUv:xt&&d(x.specularColorMap.channel),specularIntensityMapUv:Ot&&d(x.specularIntensityMap.channel),transmissionMapUv:z&&d(x.transmissionMap.channel),thicknessMapUv:et&&d(x.thicknessMap.channel),alphaMapUv:gt&&d(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(yt||Pe),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Bt||gt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:dt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&Ee.getTransfer(x.map.colorSpace)===ke,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(x.emissiveMap.colorSpace)===ke,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ze,flipSided:x.side===bi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let w=h[x.type],I;if(w){let A=Vn[w];I=Mm.clone(A.uniforms)}else I=x.uniforms;return I}function _(x,w){let I=f.get(w);return I!==void 0?++I.usedTimes:(I=new zy(n,w,x,s),c.push(I),f.set(w,I)),I}function y(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:b,acquireProgram:_,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:M}}function Wy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function qy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Gm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,v,g,m){let b=n[t];return b===void 0?(b={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},n[t]=b):(b.id=h.id,b.object=h,b.geometry=d,b.material=p,b.materialVariant=a(h),b.groupOrder=v,b.renderOrder=h.renderOrder,b.z=g,b.group=m),t++,b}function l(h,d,p,v,g,m,b){b.reversedDepth===!0&&(g=-g);let _=o(h,d,p,v,g,m);p.transmission>0?i.push(_):p.transparent===!0?s.push(_):e.push(_)}function c(h,d,p,v,g,m){let b=o(h,d,p,v,g,m);p.transmission>0?i.unshift(b):p.transparent===!0?s.unshift(b):e.unshift(b)}function f(h,d){e.length>1&&e.sort(h||qy),i.length>1&&i.sort(d||Gm),s.length>1&&s.sort(d||Gm)}function u(){for(let h=t,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function $y(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Vm,n.set(i,[a])):s>=r.length?(a=new Vm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Xy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new he};break;case"SpotLight":e={position:new V,direction:new V,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function jy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ky=0;function Jy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Yy(n){let t=new Xy,e=jy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Ae,a=new Ae;function o(c){let f=0,u=0,h=0,d=0,p=0,v=0,g=0,m=0,b=0,_=0,y=0,S=0,M=0,x=0,w=0,I=0;c.sort(Jy);for(let L=0,C=c.length;L<C;L++){let P=c[L],N=P.color,H=P.intensity,O=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ls?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=N.r*H,u+=N.g*H,h+=N.b*H;else if(P.isSunLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,J=e.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=J,i.sunShadowMap[p]=B;let ot=W.getViewportCount();for(let dt=0;dt<ot;dt++)i.sunShadowMatrix[v+dt]=W.getMatrix(dt),i.sunShadowCascade[v+dt]=W._cascadeData[dt];v+=ot,p++}i.sun[d]=X,d++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,J=e.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.directionalShadow[g]=J,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=P.shadow.matrix,S++}i.directional[g]=X,g++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(N).multiplyScalar(H),X.distance=O,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[b]=X;let W=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,W.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[b]=W.matrix,P.castShadow){let J=e.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.spotShadow[b]=J,i.spotShadowMap[b]=B,x++}b++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(N).multiplyScalar(H),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[_]=X,_++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let W=P.shadow,J=e.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=P.shadow.matrix,M++}i.point[m]=X,m++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(H),X.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[y]=X,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;let A=i.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==b||A.rectAreaLength!==_||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==w)&&(i.sun.length=d,i.directional.length=g,i.spot.length=b,i.rectArea.length=_,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,A.sunLength=d,A.directionalLength=g,A.pointLength=m,A.spotLength=b,A.rectAreaLength=_,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=w,i.version=Ky++)}function l(c,f){let u=0,h=0,d=0,p=0,v=0,g=0,m=f.matrixWorldInverse;for(let b=0,_=c.length;b<_;b++){let y=c[b];if(y.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let S=i.directional[h];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(y.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let S=i.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Wm(n){let t=new Yy(n),e=[],i=[],s=[];function r(u){f.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Wm(n),t.set(s,[o])):r>=a.length?(o=new Wm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,e_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],i_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],qm=new Ae,Ao=new V,Mf=new V;function n_(n,t,e){let i=new On,s=new Wt,r=new Wt,a=new Re,o=new Qr,l=new Ql,c={},f=e.maxTextureSize,u={[bn]:bi,[bi]:bn,[Ze]:Ze},h=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:Qy,fragmentShader:t_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new we;p.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ve(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let m=this.type;this.render=function(M,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Fp&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let I=n.getRenderTarget(),A=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),C=n.state;C.setBlending(rr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=m!==this.type;P&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=M.length;N<H;N++){let O=M[N],B=O.shadow;if(B===void 0){te("WebGLShadowMap:",O,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let X=B.getFrameExtents();s.multiply(X),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/X.x),s.x=r.x*X.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/X.y),s.y=r.y*X.y,B.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ia){if(O.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ki(s.x,s.y,{format:Ls,type:yn,minFilter:We,magFilter:We,generateMipmaps:!1}),B.map.texture.name=O.name+".shadowMap",B.map.depthTexture=new us(s.x,s.y,xi),B.map.depthTexture.name=O.name+".shadowMapDepth",B.map.depthTexture.format=Nn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Xe,B.map.depthTexture.magFilter=Xe}else O.isPointLight?(B.map=new Co(s.x),B.map.depthTexture=new Za(s.x,xn)):(B.map=new Ki(s.x,s.y),B.map.depthTexture=new us(s.x,s.y,xn)),B.map.depthTexture.name=O.name+".shadowMap",B.map.depthTexture.format=Nn,this.type===sr?(B.map.depthTexture.compareFunction=W?lf:of,B.map.depthTexture.minFilter=We,B.map.depthTexture.magFilter=We):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Xe,B.map.depthTexture.magFilter=Xe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let J=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();O.isPointLight!==!0&&B.updateMatrices(O,w);let ot=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let dt=0;dt<J;dt++){let qt=B.getCamera(dt);if(O.isPointLight){let tt=B.camera,ft=B.matrix,At=O.distance||tt.far;At!==tt.far&&(tt.far=At,tt.updateProjectionMatrix()),Ao.setFromMatrixPosition(O.matrixWorld),tt.position.copy(Ao),Mf.copy(tt.position),Mf.add(e_[dt]),tt.up.copy(i_[dt]),tt.lookAt(Mf),tt.updateMatrixWorld(),ft.makeTranslation(-Ao.x,-Ao.y,-Ao.z),qm.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),B._frustum.setFromProjectionMatrix(qm,tt.coordinateSystem,tt.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,dt),n.clear();else{dt===0&&(n.setRenderTarget(B.map),n.clear());let tt=B.getViewport(dt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),C.viewport(a)}i=B.getFrustum(dt),y(x,w,qt,O,ot,this.type)}B.isPointLightShadow!==!0&&this.type===ia&&b(B,w),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(I,A,L)};function b(M,x){let w=t.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ki(s.x,s.y,{format:Ls,type:yn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,w,h,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,w,d,v,null)}function _(M,x,w,I){let A=null,L=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=w.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=A.uuid,P=x.uuid,N=c[C];N===void 0&&(N={},c[C]=N);let H=N[P];H===void 0&&(H=A.clone(),N[P]=H,x.addEventListener("dispose",S)),A=H}if(A.visible=x.visible,A.wireframe=x.wireframe,I===ia?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=n.properties.get(A);C.light=w}return A}function y(M,x,w,I,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===ia)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let N=t.update(M),H=M.material;if(Array.isArray(H)){let O=N.groups;for(let B=0,X=O.length;B<X;B++){let W=O[B],J=H[W.materialIndex];if(J&&J.visible){let ot=_(M,J,I,L);M.onBeforeShadow(n,M,x,w,N,ot,W),n.renderBufferDirect(w,null,N,ot,M,W),M.onAfterShadow(n,M,x,w,N,ot,W)}}}else if(H.visible){let O=_(M,H,I,L);M.onBeforeShadow(n,M,x,w,N,O,null),n.renderBufferDirect(w,null,N,O,M,null),M.onAfterShadow(n,M,x,w,N,O,null)}}let P=M.children;for(let N=0,H=P.length;N<H;N++)y(P[N],x,w,I,A,L)}function S(M){M.target.removeEventListener("dispose",S);for(let w in c){let I=c[w],A=M.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function s_(n,t){function e(){let z=!1,et=new Re,ht=null,gt=new Re(0,0,0,0);return{setMask:function(St){ht!==St&&!z&&(n.colorMask(St,St,St,St),ht=St)},setLocked:function(St){z=St},setClear:function(St,Rt,ae,ut,me){me===!0&&(St*=ut,Rt*=ut,ae*=ut),et.set(St,Rt,ae,ut),gt.equals(et)===!1&&(n.clearColor(St,Rt,ae,ut),gt.copy(et))},reset:function(){z=!1,ht=null,gt.set(-1,0,0,0)}}}function i(){let z=!1,et=!1,ht=null,gt=null,St=null;return{setReversed:function(Rt){if(et!==Rt){let ae=t.get("EXT_clip_control");Rt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),et=Rt;let ut=St;St=null,this.setClear(ut)}},getReversed:function(){return et},setTest:function(Rt){Rt?mt(n.DEPTH_TEST):jt(n.DEPTH_TEST)},setMask:function(Rt){ht!==Rt&&!z&&(n.depthMask(Rt),ht=Rt)},setFunc:function(Rt){if(et&&(Rt=dm[Rt]),gt!==Rt){switch(Rt){case Il:n.depthFunc(n.NEVER);break;case Ll:n.depthFunc(n.ALWAYS);break;case Dl:n.depthFunc(n.LESS);break;case Gr:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case Nl:n.depthFunc(n.GEQUAL);break;case Ul:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=Rt}},setLocked:function(Rt){z=Rt},setClear:function(Rt){St!==Rt&&(St=Rt,et&&(Rt=1-Rt),n.clearDepth(Rt))},reset:function(){z=!1,ht=null,gt=null,St=null,et=!1}}}function s(){let z=!1,et=null,ht=null,gt=null,St=null,Rt=null,ae=null,ut=null,me=null;return{setTest:function($t){z||($t?mt(n.STENCIL_TEST):jt(n.STENCIL_TEST))},setMask:function($t){et!==$t&&!z&&(n.stencilMask($t),et=$t)},setFunc:function($t,Ct,ge){(ht!==$t||gt!==Ct||St!==ge)&&(n.stencilFunc($t,Ct,ge),ht=$t,gt=Ct,St=ge)},setOp:function($t,Ct,ge){(Rt!==$t||ae!==Ct||ut!==ge)&&(n.stencilOp($t,Ct,ge),Rt=$t,ae=Ct,ut=ge)},setLocked:function($t){z=$t},setClear:function($t){me!==$t&&(n.clearStencil($t),me=$t)},reset:function(){z=!1,et=null,ht=null,gt=null,St=null,Rt=null,ae=null,ut=null,me=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,f={},u={},h={},d=new WeakMap,p=[],v=null,g=!1,m=null,b=null,_=null,y=null,S=null,M=null,x=null,w=new he(0,0,0),I=0,A=!1,L=null,C=null,P=null,N=null,H=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=X>=2);let J=null,ot={},dt=n.getParameter(n.SCISSOR_BOX),qt=n.getParameter(n.VIEWPORT),tt=new Re().fromArray(dt),ft=new Re().fromArray(qt);function At(z,et,ht,gt){let St=new Uint8Array(4),Rt=n.createTexture();n.bindTexture(z,Rt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ae=0;ae<ht;ae++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(et+ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return Rt}let Dt={};Dt[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(n.DEPTH_TEST),a.setFunc(Gr),yt(!1),Gt(zu),mt(n.CULL_FACE),lt(rr);function mt(z){f[z]!==!0&&(n.enable(z),f[z]=!0)}function jt(z){f[z]!==!1&&(n.disable(z),f[z]=!1)}function Le(z,et){return z===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===et&&h[n.READ_FRAMEBUFFER]===et?!1:(n.bindFramebuffer(n.FRAMEBUFFER,et),h[n.DRAW_FRAMEBUFFER]=et,h[n.READ_FRAMEBUFFER]=et,!0):h[z]===et?!1:(n.bindFramebuffer(z,et),h[z]=et,!0)}function Bt(z){return z===n.FRAMEBUFFER&&(z=n.DRAW_FRAMEBUFFER),h[z]||null}function de(z,et){let ht=p,gt=!1;if(z){ht=d.get(et),ht===void 0&&(ht=[],d.set(et,ht));let St=z.textures;if(ht.length!==St.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let Rt=0,ae=St.length;Rt<ae;Rt++)ht[Rt]=n.COLOR_ATTACHMENT0+Rt;ht.length=St.length,gt=!0}}else ht[0]!==n.BACK&&(ht[0]=n.BACK,gt=!0);gt&&n.drawBuffers(ht)}function pe(z){return v!==z?(n.useProgram(z),v=z,!0):!1}let Yt={[ar]:n.FUNC_ADD,[Up]:n.FUNC_SUBTRACT,[kp]:n.FUNC_REVERSE_SUBTRACT};Yt[Op]=n.MIN,Yt[Bp]=n.MAX;let rt={[zp]:n.ZERO,[Hp]:n.ONE,[Gp]:n.SRC_COLOR,[Vu]:n.SRC_ALPHA,[jp]:n.SRC_ALPHA_SATURATE,[$p]:n.DST_COLOR,[Wp]:n.DST_ALPHA,[Vp]:n.ONE_MINUS_SRC_COLOR,[Wu]:n.ONE_MINUS_SRC_ALPHA,[Xp]:n.ONE_MINUS_DST_COLOR,[qp]:n.ONE_MINUS_DST_ALPHA,[Kp]:n.CONSTANT_COLOR,[Jp]:n.ONE_MINUS_CONSTANT_COLOR,[Yp]:n.CONSTANT_ALPHA,[Zp]:n.ONE_MINUS_CONSTANT_ALPHA};function lt(z,et,ht,gt,St,Rt,ae,ut,me,$t){if(z===rr){g===!0&&(jt(n.BLEND),g=!1);return}if(g===!1&&(mt(n.BLEND),g=!0),z!==Np){if(z!==m||$t!==A){if((b!==ar||S!==ar)&&(n.blendEquation(n.FUNC_ADD),b=ar,S=ar),$t)switch(z){case na:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sa:n.blendFunc(n.ONE,n.ONE);break;case Hu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qt("WebGLState: Invalid blending: ",z);break}else switch(z){case na:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hu:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",z);break}_=null,y=null,M=null,x=null,w.set(0,0,0),I=0,m=z,A=$t}return}St=St||et,Rt=Rt||ht,ae=ae||gt,(et!==b||St!==S)&&(n.blendEquationSeparate(Yt[et],Yt[St]),b=et,S=St),(ht!==_||gt!==y||Rt!==M||ae!==x)&&(n.blendFuncSeparate(rt[ht],rt[gt],rt[Rt],rt[ae]),_=ht,y=gt,M=Rt,x=ae),(ut.equals(w)===!1||me!==I)&&(n.blendColor(ut.r,ut.g,ut.b,me),w.copy(ut),I=me),m=z,A=!1}function vt(z,et){z.side===Ze?jt(n.CULL_FACE):mt(n.CULL_FACE);let ht=z.side===bi;et&&(ht=!ht),yt(ht),z.blending===na&&z.transparent===!1?lt(rr):lt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let gt=z.stencilWrite;o.setTest(gt),gt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Jt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):jt(n.SAMPLE_ALPHA_TO_COVERAGE)}function yt(z){L!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),L=z)}function Gt(z){z!==Lp?(mt(n.CULL_FACE),z!==C&&(z===zu?n.cullFace(n.BACK):z===Dp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):jt(n.CULL_FACE),C=z}function kt(z){z!==P&&(B&&n.lineWidth(z),P=z)}function Jt(z,et,ht){z?(mt(n.POLYGON_OFFSET_FILL),(N!==et||H!==ht)&&(N=et,H=ht,a.getReversed()&&(et=-et,ht=-ht),n.polygonOffset(et,ht))):jt(n.POLYGON_OFFSET_FILL)}function oe(z){z?mt(n.SCISSOR_TEST):jt(n.SCISSOR_TEST)}function Pe(z){z===void 0&&(z=n.TEXTURE0+O-1),J!==z&&(n.activeTexture(z),J=z)}function U(z,et,ht){ht===void 0&&(J===null?ht=n.TEXTURE0+O-1:ht=J);let gt=ot[ht];gt===void 0&&(gt={type:void 0,texture:void 0},ot[ht]=gt),(gt.type!==z||gt.texture!==et)&&(J!==ht&&(n.activeTexture(ht),J=ht),n.bindTexture(z,et||Dt[z]),gt.type=z,gt.texture=et)}function ue(){let z=ot[J];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function se(){try{n.compressedTexImage2D(...arguments)}catch(z){Qt("WebGLState:",z)}}function re(){try{n.compressedTexImage3D(...arguments)}catch(z){Qt("WebGLState:",z)}}function ct(){try{n.texSubImage2D(...arguments)}catch(z){Qt("WebGLState:",z)}}function Me(){try{n.texSubImage3D(...arguments)}catch(z){Qt("WebGLState:",z)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(z){Qt("WebGLState:",z)}}function Tt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){Qt("WebGLState:",z)}}function D(){try{n.texStorage2D(...arguments)}catch(z){Qt("WebGLState:",z)}}function E(){try{n.texStorage3D(...arguments)}catch(z){Qt("WebGLState:",z)}}function $(){try{n.texImage2D(...arguments)}catch(z){Qt("WebGLState:",z)}}function at(){try{n.texImage3D(...arguments)}catch(z){Qt("WebGLState:",z)}}function st(z){return u[z]!==void 0?u[z]:n.getParameter(z)}function bt(z,et){u[z]!==et&&(n.pixelStorei(z,et),u[z]=et)}function _t(z){tt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),tt.copy(z))}function it(z){ft.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ft.copy(z))}function nt(z,et){let ht=c.get(et);ht===void 0&&(ht=new WeakMap,c.set(et,ht));let gt=ht.get(z);gt===void 0&&(gt=n.getUniformBlockIndex(et,z.name),n.uniformBlockBinding(et,gt,gt),ht.set(z,gt))}function xt(z,et,ht){let St=c.get(et).get(z);l[St]!==ht&&(n.bindBufferBase(n.UNIFORM_BUFFER,St,ht),l[St]=ht)}function Ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},J=null,ot={},h={},l={},d=new WeakMap,p=[],v=null,g=!1,m=null,b=null,_=null,y=null,S=null,M=null,x=null,w=new he(0,0,0),I=0,A=!1,L=null,C=null,P=null,N=null,H=null,tt.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:jt,bindFramebuffer:Le,getBoundFramebuffer:Bt,drawBuffers:de,useProgram:pe,setBlending:lt,setMaterial:vt,setFlipSided:yt,setCullFace:Gt,setLineWidth:kt,setPolygonOffset:Jt,setScissorTest:oe,activeTexture:Pe,bindTexture:U,unbindTexture:ue,compressedTexImage2D:se,compressedTexImage3D:re,texImage2D:$,texImage3D:at,pixelStorei:bt,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:xt,texStorage2D:D,texStorage3D:E,texSubImage2D:ct,texSubImage3D:Me,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Tt,scissor:_t,viewport:it,reset:Ot}}function r_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,f=new WeakMap,u=new Set,h,d=new WeakMap,p=new Set,v=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return g?new OffscreenCanvas(D,E):Wr("canvas")}function b(D,E,$){let at=1,st=Tt(D);if((st.width>$||st.height>$)&&(at=$/Math.max(st.width,st.height)),at<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let bt=Math.floor(at*st.width),_t=Math.floor(at*st.height);h===void 0&&(h=m(bt,_t));let it=E?m(bt,_t):h;return it.width=bt,it.height=_t,it.getContext("2d").drawImage(D,0,0,bt,_t),te("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+bt+"x"+_t+")."),it}else return"data"in D&&te("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),D;return D}function _(D){return D.type===xi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function y(D){n.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(D,E,$,at,st,bt=!1){if(D!==null){if(n[D]!==void 0)return n[D];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let _t;at&&(_t=t.get("EXT_texture_norm16"),_t||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=E;if(E===n.RED&&($===n.FLOAT&&(it=n.R32F),$===n.HALF_FLOAT&&(it=n.R16F),$===n.UNSIGNED_BYTE&&(it=n.R8),$===n.UNSIGNED_SHORT&&_t&&(it=_t.R16_EXT),$===n.SHORT&&_t&&(it=_t.R16_SNORM_EXT)),E===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(it=n.R8UI),$===n.UNSIGNED_SHORT&&(it=n.R16UI),$===n.UNSIGNED_INT&&(it=n.R32UI),$===n.BYTE&&(it=n.R8I),$===n.SHORT&&(it=n.R16I),$===n.INT&&(it=n.R32I)),E===n.RG&&($===n.FLOAT&&(it=n.RG32F),$===n.HALF_FLOAT&&(it=n.RG16F),$===n.UNSIGNED_BYTE&&(it=n.RG8),$===n.UNSIGNED_SHORT&&_t&&(it=_t.RG16_EXT),$===n.SHORT&&_t&&(it=_t.RG16_SNORM_EXT)),E===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(it=n.RG8UI),$===n.UNSIGNED_SHORT&&(it=n.RG16UI),$===n.UNSIGNED_INT&&(it=n.RG32UI),$===n.BYTE&&(it=n.RG8I),$===n.SHORT&&(it=n.RG16I),$===n.INT&&(it=n.RG32I)),E===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(it=n.RGB8UI),$===n.UNSIGNED_SHORT&&(it=n.RGB16UI),$===n.UNSIGNED_INT&&(it=n.RGB32UI),$===n.BYTE&&(it=n.RGB8I),$===n.SHORT&&(it=n.RGB16I),$===n.INT&&(it=n.RGB32I)),E===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),$===n.UNSIGNED_INT&&(it=n.RGBA32UI),$===n.BYTE&&(it=n.RGBA8I),$===n.SHORT&&(it=n.RGBA16I),$===n.INT&&(it=n.RGBA32I)),E===n.RGB&&($===n.UNSIGNED_SHORT&&_t&&(it=_t.RGB16_EXT),$===n.SHORT&&_t&&(it=_t.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),E===n.RGBA){let nt=bt?Ha:Ee.getTransfer(st);$===n.FLOAT&&(it=n.RGBA32F),$===n.HALF_FLOAT&&(it=n.RGBA16F),$===n.UNSIGNED_BYTE&&(it=nt===ke?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&_t&&(it=_t.RGBA16_EXT),$===n.SHORT&&_t&&(it=_t.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(D,E){let $;return D?E===null||E===xn||E===or?$=n.DEPTH24_STENCIL8:E===xi?$=n.DEPTH32F_STENCIL8:E===ra&&($=n.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xn||E===or?$=n.DEPTH_COMPONENT24:E===xi?$=n.DEPTH_COMPONENT32F:E===ra&&($=n.DEPTH_COMPONENT16),$}function w(D,E){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==Xe&&D.minFilter!==We?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function I(D){let E=new WeakRef(D);i.get(D).__ref=E,p.add(E),v.register(D,E,E)}function A(D){let E=i.get(D).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function L(D){P(D.target)}function C(D){N(D.target)}function P(D){D.removeEventListener("dispose",L),A(D),O(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&u.delete(D)}function N(D){D.removeEventListener("dispose",C),A(D),X(D)}function H(){for(let D of p){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):P(E))}p.clear(),u.clear()}function O(D){let E=i.get(D);if(E.__webglInit===void 0)return;let $=D.source,at=d.get($);if(at){let st=at[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&B(D),Object.keys(at).length===0&&d.delete($)}i.remove(D)}function B(D){let E=i.get(D);n.deleteTexture(E.__webglTexture);let $=D.source,at=d.get($);delete at[E.__cacheKey],a.memory.textures--}function X(D){let E=i.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let $=D.depthTexture;if($&&$.renderTarget===D&&P($),D.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let bt=0;bt<E.__webglFramebuffer[st].length;bt++)n.deleteFramebuffer(E.__webglFramebuffer[st][bt]);else n.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)n.deleteFramebuffer(E.__webglFramebuffer[st]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let at=D.textures;for(let st=0,bt=at.length;st<bt;st++){let _t=i.get(at[st]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),a.memory.textures--),i.remove(at[st])}i.remove(D)}let W=0;function J(){W=0}function ot(){return W}function dt(D){W=D}function qt(){let D=W;return D>=s.maxTextures&&te("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,D}function tt(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function ft(D,E){let $=i.get(D);if(D.isVideoTexture&&Me(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let at=D.image;if(at===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{lt($,D,E);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+E)}function At(D,E){let $=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){lt($,D,E);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+E)}function Dt(D,E){let $=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){lt($,D,E);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+E)}function mt(D,E){let $=i.get(D);if(D.version>0&&$.__version!==D.version){vt($,D,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+E)}let jt={[Ol]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[Bl]:n.MIRRORED_REPEAT},Le={[Xe]:n.NEAREST,[pc]:n.NEAREST_MIPMAP_NEAREST,[Zu]:n.NEAREST_MIPMAP_LINEAR,[We]:n.LINEAR,[em]:n.LINEAR_MIPMAP_NEAREST,[ds]:n.LINEAR_MIPMAP_LINEAR},Bt={[rm]:n.NEVER,[cf]:n.ALWAYS,[am]:n.LESS,[of]:n.LEQUAL,[om]:n.EQUAL,[lf]:n.GEQUAL,[lm]:n.GREATER,[cm]:n.NOTEQUAL};function de(D,E){let $=E.magFilter,at=E.minFilter;if(E.type===xi&&E.format!==Nn&&E.format!==Hn&&t.has("OES_texture_float_linear")===!1&&(($!==Xe||at!==Xe&&at!==pc)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Xe,at=at!==Xe&&at!==We&&E.mipmaps.length>0?pc:Xe),n.texParameteri(D,n.TEXTURE_WRAP_S,jt[E.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,jt[E.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,jt[E.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Le[$]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Le[at]),E.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Bt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Xe||E.minFilter!==Zu&&E.minFilter!==ds||E.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function pe(D,E){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",L),I(E));let at=E.source,st=d.get(at);st===void 0&&(st={},d.set(at,st));let bt=tt(E);if(bt!==D.__cacheKey){st[bt]===void 0&&(st[bt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),st[bt].usedTimes++;let _t=st[D.__cacheKey];_t!==void 0&&(st[D.__cacheKey].usedTimes--,_t.usedTimes===0&&B(E)),D.__cacheKey=bt,D.__webglTexture=st[bt].texture}return $}function Yt(D,E,$){return Math.floor(Math.floor(D/$)/E)}function rt(D,E,$,at){let bt=D.updateRanges;if(bt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,$,at,E.data);else{bt.sort((Ot,z)=>Ot.start-z.start);let _t=0;for(let Ot=1;Ot<bt.length;Ot++){let z=bt[_t],et=bt[Ot],ht=z.start+z.count,gt=Yt(et.start,E.width,4),St=Yt(z.start,E.width,4);et.start<=ht+1&&gt===St&&Yt(et.start+et.count-1,E.width,4)===gt?z.count=Math.max(z.count,et.start+et.count-z.start):(++_t,bt[_t]=et)}bt.length=_t+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let Ot=0,z=bt.length;Ot<z;Ot++){let et=bt[Ot],ht=Math.floor(et.start/4),gt=Math.ceil(et.count/4),St=ht%E.width,Rt=Math.floor(ht/E.width),ae=gt,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,St),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(n.TEXTURE_2D,0,St,Rt,ae,ut,$,at,E.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt)}}function lt(D,E,$){let at=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(at=n.TEXTURE_3D);let st=pe(D,E),bt=E.source;e.bindTexture(at,D.__webglTexture,n.TEXTURE0+$);let _t=i.get(bt);if(bt.version!==_t.__version||st===!0){if(e.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ut=Ee.getPrimaries(Ee.workingColorSpace),me=E.colorSpace===ri?null:Ee.getPrimaries(E.colorSpace),$t=E.colorSpace===ri||ut===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let nt=b(E.image,!1,s.maxTextureSize);nt=Ft(E,nt);let xt=r.convert(E.format,E.colorSpace),Ot=r.convert(E.type),z=M(E.internalFormat,xt,Ot,E.normalized,E.colorSpace,E.isVideoTexture);de(at,E);let et,ht=E.mipmaps,gt=E.isVideoTexture!==!0,St=_t.__version===void 0||st===!0,Rt=bt.dataReady,ae=w(E,nt);if(E.isDepthTexture)z=x(E.format===Hn,E.type),St&&(gt?e.texStorage2D(n.TEXTURE_2D,1,z,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,z,nt.width,nt.height,0,xt,Ot,null));else if(E.isDataTexture)if(ht.length>0){gt&&St&&e.texStorage2D(n.TEXTURE_2D,ae,z,ht[0].width,ht[0].height);for(let ut=0,me=ht.length;ut<me;ut++)et=ht[ut],gt?Rt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,et.width,et.height,xt,Ot,et.data):e.texImage2D(n.TEXTURE_2D,ut,z,et.width,et.height,0,xt,Ot,et.data);E.generateMipmaps=!1}else gt?(St&&e.texStorage2D(n.TEXTURE_2D,ae,z,nt.width,nt.height),Rt&&rt(E,nt,xt,Ot)):e.texImage2D(n.TEXTURE_2D,0,z,nt.width,nt.height,0,xt,Ot,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){gt&&St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,z,ht[0].width,ht[0].height,nt.depth);for(let ut=0,me=ht.length;ut<me;ut++)if(et=ht[ut],E.format!==yi)if(xt!==null)if(gt){if(Rt)if(E.layerUpdates.size>0){let $t=mf(et.width,et.height,E.format,E.type);for(let Ct of E.layerUpdates){let ge=et.data.subarray(Ct*$t/et.data.BYTES_PER_ELEMENT,(Ct+1)*$t/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,Ct,et.width,et.height,1,xt,ge)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,nt.depth,xt,et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,z,et.width,et.height,nt.depth,0,et.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,et.width,et.height,nt.depth,xt,Ot,et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,z,et.width,et.height,nt.depth,0,xt,Ot,et.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{gt&&St&&e.texStorage2D(n.TEXTURE_2D,ae,z,ht[0].width,ht[0].height);for(let ut=0,me=ht.length;ut<me;ut++)et=ht[ut],E.format!==yi?xt!==null?gt?Rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,et.width,et.height,xt,et.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,z,et.width,et.height,0,et.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Rt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,et.width,et.height,xt,Ot,et.data):e.texImage2D(n.TEXTURE_2D,ut,z,et.width,et.height,0,xt,Ot,et.data)}else if(E.isDataArrayTexture)if(gt){if(St&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,z,nt.width,nt.height,nt.depth),Rt)if(E.layerUpdates.size>0){let ut=mf(nt.width,nt.height,E.format,E.type);for(let me of E.layerUpdates){let $t=nt.data.subarray(me*ut/nt.data.BYTES_PER_ELEMENT,(me+1)*ut/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,nt.width,nt.height,1,xt,Ot,$t)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,Ot,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,z,nt.width,nt.height,nt.depth,0,xt,Ot,nt.data);else if(E.isData3DTexture)gt?(St&&e.texStorage3D(n.TEXTURE_3D,ae,z,nt.width,nt.height,nt.depth),Rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,Ot,nt.data)):e.texImage3D(n.TEXTURE_3D,0,z,nt.width,nt.height,nt.depth,0,xt,Ot,nt.data);else if(E.isFramebufferTexture){if(St)if(gt)e.texStorage2D(n.TEXTURE_2D,ae,z,nt.width,nt.height);else{let ut=nt.width,me=nt.height;for(let $t=0;$t<ae;$t++)e.texImage2D(n.TEXTURE_2D,$t,z,ut,me,0,xt,Ot,null),ut>>=1,me>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ut=n.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ut){ut.appendChild(nt),u.add(E),ut.onpaint=ge=>{let ii=ge.changedElements;for(let hn of u)ii.includes(hn.image)&&(hn.needsUpdate=!0)},ut.requestPaint();return}let me;try{me=ut.getElementImageDefaultSize(nt)}catch(ge){if(ge.name!=="InvalidStateError")throw ge;ut.requestPaint();return}let $t=Math.ceil(me.width),Ct=Math.ceil(me.height);if($t===0||Ct===0)return;(St||D.__width!==$t||D.__height!==Ct)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,$t,Ct,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=$t,D.__height=Ct),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,nt,{width:$t,height:Ct}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ht.length>0){if(gt&&St){let ut=Tt(ht[0]);e.texStorage2D(n.TEXTURE_2D,ae,z,ut.width,ut.height)}for(let ut=0,me=ht.length;ut<me;ut++)et=ht[ut],gt?Rt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,xt,Ot,et):e.texImage2D(n.TEXTURE_2D,ut,z,xt,Ot,et);E.generateMipmaps=!1}else if(gt){if(St){let ut=Tt(nt);e.texStorage2D(n.TEXTURE_2D,ae,z,ut.width,ut.height)}Rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,Ot,nt)}else e.texImage2D(n.TEXTURE_2D,0,z,xt,Ot,nt);_(E)&&E.mipmapsAutoUpdate===!0&&y(at),_t.__version=bt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function vt(D,E,$){if(E.image.length!==6)return;let at=pe(D,E),st=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+$);let bt=i.get(st);if(st.version!==bt.__version||at===!0){e.activeTexture(n.TEXTURE0+$);let _t=Ee.getPrimaries(Ee.workingColorSpace),it=E.colorSpace===ri?null:Ee.getPrimaries(E.colorSpace),nt=E.colorSpace===ri||_t===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let xt=E.isCompressedTexture||E.image[0].isCompressedTexture,Ot=E.image[0]&&E.image[0].isDataTexture,z=[];for(let Ct=0;Ct<6;Ct++)!xt&&!Ot?z[Ct]=b(E.image[Ct],!0,s.maxCubemapSize):z[Ct]=Ot?E.image[Ct].image:E.image[Ct],z[Ct]=Ft(E,z[Ct]);let et=z[0],ht=r.convert(E.format,E.colorSpace),gt=r.convert(E.type),St=M(E.internalFormat,ht,gt,E.normalized,E.colorSpace),Rt=E.isVideoTexture!==!0,ae=bt.__version===void 0||at===!0,ut=st.dataReady,me=w(E,et);de(n.TEXTURE_CUBE_MAP,E);let $t;if(E.isDepthTexture){if(St=x(E.format===Hn,E.type),ae)if(Rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,St,et.width,et.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,et.width,et.height,0,ht,gt,null)}else if(xt){Rt&&ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,me,St,et.width,et.height);for(let Ct=0;Ct<6;Ct++){$t=z[Ct].mipmaps;for(let ge=0;ge<$t.length;ge++){let ii=$t[ge];E.format!==yi?ht!==null?Rt?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ge,0,0,ii.width,ii.height,ht,ii.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ge,St,ii.width,ii.height,0,ii.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ge,0,0,ii.width,ii.height,ht,gt,ii.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ge,St,ii.width,ii.height,0,ht,gt,ii.data)}}}else{if($t=E.mipmaps,Rt&&ae){$t.length>0&&me++;let Ct=Tt(z[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,me,St,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Ot){Rt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,z[Ct].width,z[Ct].height,ht,gt,z[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,z[Ct].width,z[Ct].height,0,ht,gt,z[Ct].data);for(let ge=0;ge<$t.length;ge++){let hn=$t[ge].image[Ct].image;Rt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ge+1,0,0,hn.width,hn.height,ht,gt,hn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ge+1,St,hn.width,hn.height,0,ht,gt,hn.data)}}else{Rt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ht,gt,z[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,ht,gt,z[Ct]);for(let ge=0;ge<$t.length;ge++){let ii=$t[ge];Rt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ge+1,0,0,ht,gt,ii.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,ge+1,St,ht,gt,ii.image[Ct])}}}_(E)&&E.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),bt.__version=st.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function yt(D,E,$,at,st,bt){let _t=r.convert($.format,$.colorSpace),it=r.convert($.type),nt=M($.internalFormat,_t,it,$.normalized,$.colorSpace),xt=i.get(E),Ot=i.get($);if(Ot.__renderTarget=E,!xt.__hasExternalTextures){let z=Math.max(1,E.width>>bt),et=Math.max(1,E.height>>bt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,bt,nt,z,et,E.depth,0,_t,it,null):e.texImage2D(st,bt,nt,z,et,0,_t,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),ct(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,st,Ot.__webglTexture,0,re(E)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,st,Ot.__webglTexture,bt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(D,E,$){if(n.bindRenderbuffer(n.RENDERBUFFER,D),E.depthBuffer){let at=E.depthTexture,st=at&&at.isDepthTexture?at.type:null,bt=x(E.stencilBuffer,st),_t=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ct(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re(E),bt,E.width,E.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,re(E),bt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,bt,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,D)}else{let at=E.textures;for(let st=0;st<at.length;st++){let bt=at[st],_t=r.convert(bt.format,bt.colorSpace),it=r.convert(bt.type),nt=M(bt.internalFormat,_t,it,bt.normalized,bt.colorSpace);ct(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re(E),nt,E.width,E.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,re(E),nt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,nt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(D,E,$){let at=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(E.depthTexture);st.__renderTarget=E;let bt=at?E.depthTexture.image[0]:E.depthTexture.image;(!st.__webglTexture||bt.width!==E.width||bt.height!==E.height)&&(bt.width=E.width,bt.height=E.height,E.depthTexture.needsUpdate=!0),at?mt(E.depthTexture,0):ft(E.depthTexture,0);let _t=st.__webglTexture,it=re(E),nt=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,xt=E.depthTexture.format===Hn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Nn)ct(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,nt,_t,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,xt,nt,_t,0);else if(E.depthTexture.format===Hn)ct(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,nt,_t,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,xt,nt,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(D){let E=i.get(D),$=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let at=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),at){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,at.removeEventListener("dispose",st)};at.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=at}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let at=0;at<6;at++)kt(E.__webglFramebuffer[at],D,at);else D.texture.mipmaps.length>0?kt(E.__webglFramebuffer[0],D,0):kt(E.__webglFramebuffer,D,0);else if($){E.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[at]),E.__webglDepthbuffer[at]===void 0)E.__webglDepthbuffer[at]=n.createRenderbuffer(),Gt(E.__webglDepthbuffer[at],D,!1);else{let st=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=E.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,bt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Gt(E.__webglDepthbuffer,D,!1);else{let st=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,bt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(D,E,$){let at=i.get(D);E!==void 0&&yt(at.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Jt(D)}function Pe(D){let E=D.texture,$=i.get(D),at=i.get(E);D.addEventListener("dispose",C),I(D);let st=D.textures,bt=D.isWebGLCubeRenderTarget===!0,_t=st.length>1;if(_t||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=E.version,a.memory.textures++),bt){$.__webglFramebuffer=[];for(let it=0;it<6;it++)if(E.mipmaps.length>0){$.__webglFramebuffer[it]=[];for(let nt=0;nt<E.mipmaps.length;nt++)$.__webglFramebuffer[it][nt]=n.createFramebuffer()}else $.__webglFramebuffer[it]=n.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let it=0;it<E.mipmaps.length;it++)$.__webglFramebuffer[it]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(_t)for(let it=0,nt=st.length;it<nt;it++){let xt=i.get(st[it]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&ct(D)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let it=0;it<st.length;it++){let nt=st[it];$.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[it]);let xt=r.convert(nt.format,nt.colorSpace),Ot=r.convert(nt.type),z=M(nt.internalFormat,xt,Ot,nt.normalized,nt.colorSpace,D.isXRRenderTarget===!0),et=re(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,z,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,$.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Gt($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(bt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),de(n.TEXTURE_CUBE_MAP,E);for(let it=0;it<6;it++)if(E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)yt($.__webglFramebuffer[it][nt],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,nt);else yt($.__webglFramebuffer[it],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);_(E)?y(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let it=0,nt=st.length;it<nt;it++){let xt=st[it],Ot=i.get(xt),z=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(z,Ot.__webglTexture),de(z,xt),yt($.__webglFramebuffer,D,xt,n.COLOR_ATTACHMENT0+it,z,0),_(xt)&&y(z)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(it=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,at.__webglTexture),de(it,E),E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)yt($.__webglFramebuffer[nt],D,E,n.COLOR_ATTACHMENT0,it,nt);else yt($.__webglFramebuffer,D,E,n.COLOR_ATTACHMENT0,it,0);_(E)?y(it):E.mipmaps.length>0&&n.texParameteri(it,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Jt(D)}function U(D){let E=D.textures;for(let $=0,at=E.length;$<at;$++){let st=E[$];if(_(st)&&st.mipmapsAutoUpdate===!0){let bt=S(D),_t=i.get(st).__webglTexture;e.bindTexture(bt,_t),y(bt),e.unbindTexture()}}}let ue=[];function se(D){if(D.samples>0){if(ct(D)===!1){let E=D.textures,$=D.width,at=D.height,st=n.COLOR_BUFFER_BIT,bt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(D),it=E.length>1;if(it)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Ot=i.get(E[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ot,0)}n.blitFramebuffer(0,0,$,at,0,0,$,at,st,n.NEAREST),l===!0&&(ue.length=0,ue.push(n.COLOR_ATTACHMENT0+xt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ue.push(bt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let Ot=i.get(E[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,Ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function re(D){return Math.min(s.maxSamples,D.samples)}function ct(D){let E=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Me(D){let E=a.render.frame;f.get(D)!==E&&(f.set(D,E),D.update())}function Ft(D,E){let $=D.colorSpace,at=D.format,st=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==za&&$!==ri&&(Ee.getTransfer($)===ke?(at!==yi||st!==zi)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",$)),E}function Tt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=J,this.getTextureUnits=ot,this.setTextureUnits=dt,this.setTexture2D=ft,this.setTexture2DArray=At,this.setTexture3D=Dt,this.setTextureCube=mt,this.rebindTextures=oe,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ct,this.dispose=H}function a_(n,t){function e(i,s=ri){let r,a=Ee.getTransfer(s);if(i===zi)return n.UNSIGNED_BYTE;if(i===gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ef)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qu)return n.BYTE;if(i===tf)return n.SHORT;if(i===ra)return n.UNSIGNED_SHORT;if(i===mc)return n.INT;if(i===xn)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===yn)return n.HALF_FLOAT;if(i===sf)return n.ALPHA;if(i===rf)return n.RGB;if(i===yi)return n.RGBA;if(i===Nn)return n.DEPTH_COMPONENT;if(i===Hn)return n.DEPTH_STENCIL;if(i===af)return n.RED;if(i===bc)return n.RED_INTEGER;if(i===Ls)return n.RG;if(i===xc)return n.RG_INTEGER;if(i===yc)return n.RGBA_INTEGER;if(i===yo||i===_o||i===Mo||i===wo)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_c||i===Mc||i===wc||i===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===Tc||i===Ac||i===Rc||i===Cc||i===So||i===Pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ec||i===Tc)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ac)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rc)return r.COMPRESSED_R11_EAC;if(i===Cc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===So)return r.COMPRESSED_RG11_EAC;if(i===Pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ic||i===Lc||i===Dc||i===Fc||i===Nc||i===Uc||i===kc||i===Oc||i===Bc||i===zc||i===Hc||i===Gc||i===Vc||i===Wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ic)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wc)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qc||i===$c||i===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===qc)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jc||i===Kc||i===Eo||i===Jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,Pf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Qa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new qe({vertexShader:o_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new As(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},If=class extends Un{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new Pf,m={},b=e.getContextAttributes(),_=null,y=null,S=[],M=[],x=new Wt,w=null,I=null,A=new fi;A.viewport=new Re;let L=new fi;L.viewport=new Re;let C=[A,L],P=new uc,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ft=S[tt];return ft===void 0&&(ft=new jr,S[tt]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(tt){let ft=S[tt];return ft===void 0&&(ft=new jr,S[tt]=ft),ft.getGripSpace()},this.getHand=function(tt){let ft=S[tt];return ft===void 0&&(ft=new jr,S[tt]=ft),ft.getHandSpace()};function O(tt){let ft=M.indexOf(tt.inputSource);if(ft===-1)return;let At=S[ft];At!==void 0&&(At.update(tt.inputSource,tt.frame,c||a),At.dispatchEvent({type:tt.type,data:tt.inputSource}))}function B(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let tt=0;tt<S.length;tt++){let ft=M[tt];ft!==null&&(M[tt]=null,S[tt].disconnect(ft))}N=null,H=null,g.reset();for(let tt in m)delete m[tt];if(t.setRenderTarget(_),d=null,h=null,u=null,s=null,y=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),I!==null){let tt=I.camera;tt.fov=I.fov,tt.zoom=I.zoom,tt.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),b.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Dt=null,mt=null;b.depth&&(mt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=b.stencil?Hn:Nn,Dt=b.stencil?or:xn);let jt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(jt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new Ki(h.textureWidth,h.textureHeight,{format:yi,type:zi,depthTexture:new us(h.textureWidth,h.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let At={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ki(d.framebufferWidth,d.framebufferHeight,{format:yi,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(tt){for(let ft=0;ft<tt.removed.length;ft++){let At=tt.removed[ft],Dt=M.indexOf(At);Dt>=0&&(M[Dt]=null,S[Dt].disconnect(At))}for(let ft=0;ft<tt.added.length;ft++){let At=tt.added[ft],Dt=M.indexOf(At);if(Dt===-1){for(let jt=0;jt<S.length;jt++)if(jt>=M.length){M.push(At),Dt=jt;break}else if(M[jt]===null){M[jt]=At,Dt=jt;break}if(Dt===-1)break}let mt=S[Dt];mt&&mt.connect(At)}}function W(tt,ft){ft===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ft.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ft=tt.near,At=tt.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(At=g.depthFar)),P.near=L.near=A.near=ft,P.far=L.far=A.far=At,(N!==P.near||H!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,H=P.far),P.layers.mask=tt.layers.mask|6,A.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Dt=tt.parent,mt=P.cameras;W(P,Dt);for(let jt=0;jt<mt.length;jt++)W(mt[jt],Dt);P.projectionMatrix.copy(A.projectionMatrix),P.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&tt.isPerspectiveCamera&&(I={camera:tt,fov:tt.fov,zoom:tt.zoom}),J(tt,P,Dt)};function J(tt,ft,At){At===null?tt.matrix.copy(ft.matrixWorld):(tt.matrix.copy(At.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ft.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ft.projectionMatrix),tt.projectionMatrixInverse.copy(ft.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Hl*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(tt){l=tt,h!==null&&(h.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(tt){return m[tt]};let ot=null;function dt(tt,ft){if(f=ft.getViewerPose(c||a),p=ft,f!==null){let At=f.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Dt=!1;At.length!==P.cameras.length&&(P.cameras.length=0,Dt=!0);for(let Bt=0;Bt<At.length;Bt++){let de=At[Bt],pe=null;if(d!==null)pe=d.getViewport(de);else{let rt=u.getViewSubImage(h,de);pe=rt.viewport,Bt===0&&(t.setRenderTargetTextures(y,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(y))}let Yt=C[Bt];Yt===void 0&&(Yt=new fi,Yt.layers.enable(Bt),Yt.viewport=new Re,C[Bt]=Yt),Yt.matrix.fromArray(de.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(de.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(pe.x,pe.y,pe.width,pe.height),Bt===0&&(P.matrix.copy(Yt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Dt===!0&&P.cameras.push(Yt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Bt=u.getDepthInformation(At[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Bt=0;Bt<At.length;Bt++){let de=At[Bt].camera;if(de){let pe=m[de];pe||(pe=new Qa,m[de]=pe);let Yt=u.getCameraImage(de);pe.sourceTexture=Yt}}}}for(let At=0;At<S.length;At++){let Dt=M[At],mt=S[At];Dt!==null&&mt!==void 0&&mt.update(Dt,ft,c||a)}ot&&ot(tt,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),p=null}let qt=new $m;qt.setAnimationLoop(dt),this.setAnimationLoop=function(tt){ot=tt},this.dispose=function(){}}},c_=new Ae,i0=new ee;i0.set(-1,0,0,0,1,0,0,0,1);function h_(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ff(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,_,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===bi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===bi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),_=b.envMap,y=b.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(i0),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function u_(n,t,e,i){let s={},r={};function a(b,_){let y=_.program;i.uniformBlockBinding(b,y,s[b.id])}function o(b,_){let y=s[b.id];y===void 0&&(p(b),y=l(b),s[b.id]=y,b.addEventListener("dispose",g));let S=_.program;i.updateUBOMapping(b,S);let M=t.render.frame;r[b.id]!==M&&(c(b),r[b.id]=M)}function l(b){let _=n.createBuffer(),y=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,S),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(b){let _=s[b.id],y=b.uniforms,S=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,x=y.length;M<x;M++){let w=y[M];if(Array.isArray(w))for(let I=0,A=w.length;I<A;I++)f(w[I],M,I,S);else f(w,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,_,y,S){if(h(b,_,y,S)===!0){let M=b.__offset,x=b.value;if(Array.isArray(x)){let w=0;for(let I=0;I<x.length;I++){let A=x[I],L=v(A,!0);u(A,b.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,b.__data)}}function u(b,_,y){typeof b=="number"||typeof b=="boolean"?_[y]=b:b.isMatrix3?(_[y]=b.elements[0],_[y+1]=b.elements[1],_[y+2]=b.elements[2],_[y+3]=0,_[y+4]=b.elements[3],_[y+5]=b.elements[4],_[y+6]=b.elements[5],_[y+7]=0,_[y+8]=b.elements[6],_[y+9]=b.elements[7],_[y+10]=b.elements[8],_[y+11]=0):ArrayBuffer.isView(b)?_.set(b.subarray(0,_.length-y),y):b.toArray(_,y)}function h(b,_,y,S){let M=b.value,x=_+"_"+y;if(Array.isArray(M)){S[x]===void 0&&(S[x]=[]);let w=S[x],I=!1;for(let A=0;A<M.length;A++)d(M[A],w,A)===!0&&(I=!0);return I}return d(M,S,x)}function d(b,_,y){if(_[y]===void 0)return typeof b=="number"||typeof b=="boolean"?_[y]=b:ArrayBuffer.isView(b)?_[y]=b.slice():_[y]=b.clone(),!0;{let S=_[y];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return _[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function p(b){let _=b.uniforms,y=0,S=16;for(let x=0,w=_.length;x<w;x++){let I=Array.isArray(_[x])?_[x]:[_[x]];for(let A=0,L=I.length;A<L;A++){let C=I[A],P=Array.isArray(C.value)?C.value:[C.value],N=Array.isArray(_[x])||Array.isArray(C.value),H=y;for(let B=0,X=P.length;B<X;B++){let W=P[B],J=v(W,N),ot=y%S,dt=ot%J.boundary,qt=ot+dt;y+=dt,qt!==0&&S-qt<J.storage&&(y+=S-qt),B===0&&(H=y),y+=J.storage}let O=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new O((y-H)/Float32Array.BYTES_PER_ELEMENT),C.__offset=H}}let M=y%S;return M>0&&(y+=S-M),b.__size=y,b.__cache={},this}function v(b,_){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):te("WebGLRenderer: Unsupported uniform value type.",b),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(b){let _=b.target;_.removeEventListener("dispose",g),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}var f_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function d_(){return Gn===null&&(Gn=new rn(f_,16,16,Ls,yn),Gn.name="DFG_LUT",Gn.minFilter=We,Gn.magFilter=We,Gn.wrapS=Bi,Gn.wrapT=Bi,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var rh=class{constructor(t={}){let{canvas:e=hm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=zi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=d,g=new Set([yc,xc,bc]),m=new Set([zi,xn,ra,or,gc,vc]),b=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,x=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,C=null,P=null,N=null,H=null;this._outputColorSpace=Di;let O=0,B=0,X=null,W=-1,J=null,ot=new Re,dt=new Re,qt=null,tt=new he(0),ft=0,At=e.width,Dt=e.height,mt=1,jt=null,Le=null,Bt=new Re(0,0,At,Dt),de=new Re(0,0,At,Dt),pe=!1,Yt=new On,rt=new Xl,lt=!1,vt=!1,yt=new Ae,Gt=new V,kt=new Re,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function Pe(){return X===null?mt:1}let U=i;function ue(T,G){return e.getContext(T,G)}let se,re,ct,Me,Ft,Tt,D,E,$,at,st,bt,_t,it,nt,xt,Ot,z,et,ht,gt,St,Rt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),U===null){let G="webgl2";if(U=ue(G,T),U===null)throw ue(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(T){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Qt("WebGLRenderer: "+T.message),T}function ae(){se=new S1(U),se.init(),gt=new a_(U,se),re=new d1(U,se,t,gt),ct=new s_(U,se),re.reversedDepthBuffer&&h&&ct.buffers.depth.setReversed(!0),P=U.createFramebuffer(),N=U.createFramebuffer(),H=U.createFramebuffer(),Me=new A1(U),Ft=new Wy,Tt=new r_(U,se,ct,Ft,re,gt,Me),D=new w1(A),E=new Tv(U),St=new u1(U,E),$=new E1(U,E,Me,St),at=new C1(U,$,E,St,Me),z=new R1(U,re,Tt),nt=new p1(Ft),st=new Vy(A,D,se,re,St,nt),bt=new h_(A,Ft),_t=new $y,it=new Zy(se),Ot=new h1(A,D,ct,at,p,l),xt=new n_(A,at,re),Rt=new u_(U,Me,re,ct),et=new f1(U,se,Me),ht=new T1(U,se,Me),Me.programs=st.programs,A.capabilities=re,A.extensions=se,A.properties=Ft,A.renderLists=_t,A.shadowMap=xt,A.state=ct,A.info=Me}v!==zi&&(I=new I1(v,e.width,e.height,o,s,r));let ut=new If(A,U);this.xr=ut,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(T){T===void 0||T===mt||(mt=T,this.setSize(At,Dt,!1))},this.getSize=function(T){return T.set(At,Dt)},this.setSize=function(T,G,Y=!0){if(ut.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}At=T,Dt=G,e.width=Math.floor(T*mt),e.height=Math.floor(G*mt),Y===!0&&(e.style.width=T+"px",e.style.height=G+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(At*mt,Dt*mt).floor()},this.setDrawingBufferSize=function(T,G,Y){At=T,Dt=G,mt=Y,e.width=Math.floor(T*Y),e.height=Math.floor(G*Y),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,G)},this.setEffects=function(T){if(v===zi){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let G=0;G<T.length;G++)if(T[G].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ot)},this.getViewport=function(T){return T.copy(Bt)},this.setViewport=function(T,G,Y,j){T.isVector4?Bt.set(T.x,T.y,T.z,T.w):Bt.set(T,G,Y,j),ct.viewport(ot.copy(Bt).multiplyScalar(Pe()).round())},this.getScissor=function(T){return T.copy(de)},this.setScissor=function(T,G,Y,j){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,G,Y,j),ct.scissor(dt.copy(de).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(T){ct.setScissorTest(pe=T)},this.setOpaqueSort=function(T){jt=T},this.setTransparentSort=function(T){Le=T},this.getClearColor=function(T){return T.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,Y=!0){let j=0;if(T){let K=!1;if(X!==null){let Mt=X.texture.format;K=g.has(Mt)}if(K){let Mt=X.texture.type,zt=m.has(Mt),wt=Ot.getClearColor(),Lt=Ot.getClearAlpha(),Kt=wt.r,le=wt.g,Se=wt.b;zt?(b[0]=Kt,b[1]=le,b[2]=Se,b[3]=Lt,U.clearBufferuiv(U.COLOR,0,b)):(_[0]=Kt,_[1]=le,_[2]=Se,_[3]=Lt,U.clearBufferiv(U.COLOR,0,_))}else j|=U.COLOR_BUFFER_BIT}G&&(j|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),I!==null&&I.dispose(),Ot.dispose(),_t.dispose(),it.dispose(),Tt.dispose(),Ft.dispose(),D.dispose(),at.dispose(),$.dispose(),St.dispose(),Rt.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Nd),ut.removeEventListener("sessionend",Ud),$s.stop()};function me(T){T.preventDefault(),Ga("WebGLRenderer: Context Lost."),L=!0}function $t(){Ga("WebGLRenderer: Context Restored."),L=!1;let T=Me.autoReset,G=xt.enabled,Y=xt.autoUpdate,j=xt.needsUpdate,K=xt.type;ae(),Me.autoReset=T,xt.enabled=G,xt.autoUpdate=Y,xt.needsUpdate=j,xt.type=K}function Ct(T){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ge(T){let G=T.target;G.removeEventListener("dispose",ge),ii(G)}function ii(T){hn(T),Ft.remove(T)}function hn(T){let G=Ft.get(T).programs;G!==void 0&&(G.forEach(function(Y){st.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&st.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,Y,j,K,Mt){G===null&&(G=Jt);let zt=K.isMesh&&K.matrixWorld.determinantAffine()<0,wt=yg(T,G,Y,j,K);ct.setMaterial(j,zt);let Lt=Y.index,Kt=1;if(j.wireframe===!0){if(Lt=$.getWireframeAttribute(Y),Lt===void 0)return;Kt=2}let le=Y.drawRange,Se=Y.attributes.position,Vt=le.start*Kt,xe=(le.start+le.count)*Kt;Mt!==null&&(Vt=Math.max(Vt,Mt.start*Kt),xe=Math.min(xe,(Mt.start+Mt.count)*Kt)),Lt!==null?(Vt=Math.max(Vt,0),xe=Math.min(xe,Lt.count)):Se!=null&&(Vt=Math.max(Vt,0),xe=Math.min(xe,Se.count));let Ke=xe-Vt;if(Ke<0||Ke===1/0)return;St.setup(K,j,wt,Y,Lt);let ze,Be=et;if(Lt!==null&&(ze=E.get(Lt),Be=ht,Be.setIndex(ze)),K.isMesh)j.wireframe===!0?(ct.setLineWidth(j.wireframeLinewidth*Pe()),Be.setMode(U.LINES)):Be.setMode(U.TRIANGLES);else if(K.isLine){let Si=j.linewidth;Si===void 0&&(Si=1),ct.setLineWidth(Si*Pe()),K.isLineSegments?Be.setMode(U.LINES):K.isLineLoop?Be.setMode(U.LINE_LOOP):Be.setMode(U.LINE_STRIP)}else K.isPoints?Be.setMode(U.POINTS):K.isSprite&&Be.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Be.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Si=K._multiDrawStarts,Ht=K._multiDrawCounts,Ii=K._multiDrawCount,De=Lt?E.get(Lt).bytesPerElement:1,Xs=Ft.get(j).currentProgram.getUniforms();for(let Ei=0;Ei<Ii;Ei++)Xs.setValue(U,"_gl_DrawID",Ei),Be.render(Si[Ei]/De,Ht[Ei])}else if(K.isInstancedMesh)Be.renderInstances(Vt,Ke,K.count);else if(Y.isInstancedBufferGeometry){let Si=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ht=Math.min(Y.instanceCount,Si);Be.renderInstances(Vt,Ke,Ht)}else Be.render(Vt,Ke)};function Fd(T,G,Y,j){C!==null&&T.isNodeMaterial&&C.setObject(j,T),lt===!0&&nt.setState(T,Y,!1),T.transparent===!0&&T.side===Ze&&T.forceSinglePass===!1?(T.side=bi,T.needsUpdate=!0,Ra(T,G,j),T.side=bn,T.needsUpdate=!0,Ra(T,G,j),T.side=Ze):Ra(T,G,j)}this.compile=function(T,G,Y=null){Y===null&&(Y=T),C!==null&&C.renderStart(T,G,Y),M=it.get(Y),M.init(G),w.push(M),Y.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),T!==Y&&T.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),C!==null&&C.updateLights(M.state.lightsArray),vt=this.localClippingEnabled,lt=nt.init(this.clippingPlanes,vt),lt===!0&&nt.setGlobalState(this.clippingPlanes,G),C!==null&&xt.render(M.state.shadowsArray,Y,G);let j=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Mt=K.material;if(Mt)if(Array.isArray(Mt))for(let zt=0;zt<Mt.length;zt++){let wt=Mt[zt];Fd(wt,Y,G,K),j.add(wt)}else Fd(Mt,Y,G,K),j.add(Mt)}),M=w.pop(),C!==null&&C.renderEnd(),j},this.compileAsync=function(T,G,Y=null){let j=this.compile(T,G,Y);return new Promise(K=>{function Mt(){if(j.forEach(function(zt){let Lt=Ft.get(zt).currentProgram;(Lt===void 0||Lt.isReady())&&j.delete(zt)}),j.size===0){K(T);return}setTimeout(Mt,10)}se.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let tu=null;function bg(T){tu&&tu(T)}function Nd(){$s.stop()}function Ud(){$s.start()}let $s=new $m;$s.setAnimationLoop(bg),typeof self<"u"&&$s.setContext(self),this.setAnimationLoop=function(T){tu=T,ut.setAnimationLoop(T),T===null?$s.stop():$s.start()},ut.addEventListener("sessionstart",Nd),ut.addEventListener("sessionend",Ud),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;C!==null&&C.renderStart(T,G);let Y=ut.enabled===!0&&ut.isPresenting===!0,j=I!==null&&(X===null||Y)&&I.begin(A,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,G,X),M=it.get(T,w.length),M.init(G),M.state.textureUnits=Tt.getTextureUnits(),w.push(M),yt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?rt.setFromArrayCamera(G):Yt.setFromProjectionMatrix(yt,en,G.reversedDepth),vt=this.localClippingEnabled,lt=nt.init(this.clippingPlanes,vt),S=_t.get(T,x.length),S.init(),x.push(S),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let zt=A.xr.getDepthSensingMesh();zt!==null&&eu(zt,G,-1/0,A.sortObjects)}eu(T,G,0,A.sortObjects),S.finish(),C!==null&&C.updateLights(M.state.lightsArray),A.sortObjects===!0&&S.sort(jt,Le),oe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,oe&&Ot.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),lt===!0&&nt.beginShadows();let K=M.state.shadowsArray;if(xt.render(K,T,G),lt===!0&&nt.endShadows(),(j&&I.hasRenderPass())===!1){let zt=S.opaque,wt=S.transmissive;if(M.setupLights(),G.isArrayCamera){let Lt=G.cameras;if(wt.length>0)for(let Kt=0,le=Lt.length;Kt<le;Kt++){let Se=Lt[Kt];Od(zt,wt,T,Se)}oe&&Ot.render(T);for(let Kt=0,le=Lt.length;Kt<le;Kt++){let Se=Lt[Kt];kd(S,T,Se,Se.viewport)}}else wt.length>0&&Od(zt,wt,T,G),oe&&Ot.render(T),kd(S,T,G)}X!==null&&B===0&&(Tt.updateMultisampleRenderTarget(X),Tt.updateRenderTargetMipmap(X)),j&&I.end(A),T.isScene===!0&&T.onAfterRender(A,T,G),St.resetDefaultState(),W=-1,J=null,w.pop(),w.length>0?(M=w[w.length-1],Tt.setTextureUnits(M.state.textureUnits),lt===!0&&nt.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,C!==null&&C.renderEnd()};function eu(T,G,Y,j){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let zt=G.isArrayCamera?rt:Yt;if(!T.frustumCulled||T.intersectsFrustum(zt)){j&&kt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(yt);let wt=at.update(T),Lt=T.material;Lt.visible&&S.push(T,wt,Lt,Y,kt.z,null,G)}}else if(T.isMesh||T.isLine||T.isPoints){let zt=G.isArrayCamera?rt:Yt;if(!T.frustumCulled||T.intersectsFrustum(zt)){let wt=at.update(T),Lt=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),kt.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),kt.copy(wt.boundingSphere.center)),kt.applyMatrix4(T.matrixWorld).applyMatrix4(yt)),Array.isArray(Lt)){let Kt=wt.groups;for(let le=0,Se=Kt.length;le<Se;le++){let Vt=Kt[le],xe=Lt[Vt.materialIndex];xe&&xe.visible&&S.push(T,wt,xe,Y,kt.z,Vt,G)}}else Lt.visible&&S.push(T,wt,Lt,Y,kt.z,null,G)}}}let Mt=T.children;for(let zt=0,wt=Mt.length;zt<wt;zt++)eu(Mt[zt],G,Y,j)}function kd(T,G,Y,j){let{opaque:K,transmissive:Mt,transparent:zt}=T;M.setupLightsView(Y),lt===!0&&nt.setGlobalState(A.clippingPlanes,Y),j&&ct.viewport(ot.copy(j)),K.length>0&&$o(K,G,Y),Mt.length>0&&$o(Mt,G,Y),zt.length>0&&$o(zt,G,Y),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Od(T,G,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[j.id]===void 0){let Vt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[j.id]=new Ki(1,1,{generateMipmaps:!0,type:Vt?yn:zi,minFilter:ds,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let Mt=M.state.transmissionRenderTarget[j.id],zt=j.viewport||ot;Mt.setSize(zt.z*A.transmissionResolutionScale,zt.w*A.transmissionResolutionScale);let wt=A.getRenderTarget(),Lt=A.getActiveCubeFace(),Kt=A.getActiveMipmapLevel();A.setRenderTarget(Mt),A.getClearColor(tt),ft=A.getClearAlpha(),ft<1&&A.setClearColor(16777215,.5),A.clear(),oe&&Ot.render(Y);let le=A.toneMapping;A.toneMapping=zn;let Se=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),M.setupLightsView(j),lt===!0&&nt.setGlobalState(A.clippingPlanes,j),$o(T,Y,j),Tt.updateMultisampleRenderTarget(Mt),Tt.updateRenderTargetMipmap(Mt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let xe=0,Ke=G.length;xe<Ke;xe++){let ze=G[xe],{object:Be,geometry:Si,material:Ht,group:Ii}=ze;if(Ht.side===Ze&&Be.layers.test(j.layers)){let De=Ht.side;Ht.side=bi,Ht.needsUpdate=!0,Bd(Be,Y,j,Si,Ht,Ii),Ht.side=De,Ht.needsUpdate=!0,Vt=!0}}Vt===!0&&(Tt.updateMultisampleRenderTarget(Mt),Tt.updateRenderTargetMipmap(Mt))}A.setRenderTarget(wt,Lt,Kt),A.setClearColor(tt,ft),Se!==void 0&&(j.viewport=Se),A.toneMapping=le}function $o(T,G,Y){let j=G.isScene===!0?G.overrideMaterial:null;for(let K=0,Mt=T.length;K<Mt;K++){let zt=T[K],{object:wt,geometry:Lt,group:Kt}=zt,le=zt.material;le.allowOverride===!0&&j!==null&&(le=j),wt.layers.test(Y.layers)&&Bd(wt,G,Y,Lt,le,Kt)}}function Bd(T,G,Y,j,K,Mt){C!==null&&K.isNodeMaterial&&C.setObject(T,K),T.onBeforeRender(A,G,Y,j,K,Mt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(A,G,Y,j,T,Mt),K.transparent===!0&&K.side===Ze&&K.forceSinglePass===!1?(K.side=bi,K.needsUpdate=!0,A.renderBufferDirect(Y,G,j,K,T,Mt),K.side=bn,K.needsUpdate=!0,A.renderBufferDirect(Y,G,j,K,T,Mt),K.side=Ze):A.renderBufferDirect(Y,G,j,K,T,Mt),T.onAfterRender(A,G,Y,j,K,Mt)}function zd(T){let G=0;for(let Y of T)Y.texture!==null&&G++;return G}function Ra(T,G,Y){G.isScene!==!0&&(G=Jt);let j=Ft.get(T),K=M.state.lights,Mt=M.state.shadowsArray,zt=K.state.version,wt=st.getParameters(T,K.state,Mt,G,Y,M.state.lightProbeGridArray),Lt=st.getProgramCacheKey(wt),Kt=j.programs;j.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?G.environment:null,j.fog=G.fog;let le=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;j.envMap=D.get(T.envMap||j.environment,le),j.envMapRotation=j.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,Kt===void 0&&(T.addEventListener("dispose",ge),Kt=new Map,j.programs=Kt,j.programVariants=new Map);let Se=Kt.get(Lt);if(Se!==void 0){if(j.currentProgram===Se&&j.lightsStateVersion===zt)return Gd(T,wt),Se}else wt.uniforms=st.getUniforms(T),C!==null&&T.isNodeMaterial&&C.build(T,Y,wt),T.onBeforeCompile(wt,A),Se=st.acquireProgram(wt,Lt),Kt.set(Lt,Se),j.uniforms=wt.uniforms;let Vt=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Vt.clippingPlanes=nt.uniform),Gd(T,wt),j.needsLights=Mg(T),j.lightsStateVersion=zt,j.needsLights&&(Vt.ambientLightColor.value=K.state.ambient,Vt.sunLights.value=K.state.sun,Vt.sunLightShadows.value=K.state.sunShadow,Vt.directionalLights.value=K.state.directional,Vt.directionalLightShadows.value=K.state.directionalShadow,Vt.spotLights.value=K.state.spot,Vt.spotLightShadows.value=K.state.spotShadow,Vt.rectAreaLights.value=K.state.rectArea,Vt.ltc_1.value=K.state.rectAreaLTC1,Vt.ltc_2.value=K.state.rectAreaLTC2,Vt.pointLights.value=K.state.point,Vt.pointLightShadows.value=K.state.pointShadow,Vt.hemisphereLights.value=K.state.hemi,Vt.sunShadowMatrix.value=K.state.sunShadowMatrix,Vt.sunShadowCascade.value=K.state.sunShadowCascade,Vt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Vt.spotLightMatrix.value=K.state.spotLightMatrix,Vt.spotLightMap.value=K.state.spotLightMap,Vt.pointShadowMatrix.value=K.state.pointShadowMatrix),j.numLightProbeGrids=zd(M.state.lightProbeGridArray),j.currentProgram=Se,j.uniformsList=null,Se}function xg(T,G,Y,j,K){let Mt=Ft.get(T),zt=Mt.currentProgram.id+","+j+","+K,wt=Mt.programVariants.get(zt);return wt===void 0?(wt=Ra(T,G,Y),Mt.programVariants.set(zt,wt)):(Mt.currentProgram=wt,Mt.uniformsList=null,Mt.outputColorSpace=j,Mt.toneMapping=K),wt}function Hd(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=aa.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function Gd(T,G){let Y=Ft.get(T);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function yg(T,G,Y,j,K){G.isScene!==!0&&(G=Jt),Tt.resetTextureUnits();let Mt=G.fog,zt=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?G.environment:null,wt=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Ee.workingColorSpace,Lt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Kt=D.get(j.envMap||zt,Lt),le=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Se=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Vt=!!Y.morphAttributes.position,xe=!!Y.morphAttributes.normal,Ke=!!Y.morphAttributes.color,ze=zn;j.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ze=A.toneMapping);let Be=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Si=Be!==void 0?Be.length:0,Ht=Ft.get(j),Ii=M.state.lights;if(lt===!0&&(vt===!0||T!==J)){let Ge=T===J&&j.id===W;nt.setState(j,T,Ge)}let De=!1,Xs=!1;j.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Ii.state.version||K.isBatchedMesh&&Ht.batching===!1||!K.isBatchedMesh&&Ht.batching===!0||K.isBatchedMesh&&Ht.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ht.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ht.instancing===!1||!K.isInstancedMesh&&Ht.instancing===!0||K.isSkinnedMesh&&Ht.skinning===!1||!K.isSkinnedMesh&&Ht.skinning===!0||K.isInstancedMesh&&Ht.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ht.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ht.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ht.instancingMorph===!1&&K.morphTexture!==null||Ht.envMap!==Kt||j.fog===!0&&Ht.fog!==Mt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==nt.numPlanes||Ht.numIntersection!==nt.numIntersection)||Ht.vertexAlphas!==le||Ht.vertexTangents!==Se||Ht.morphTargets!==Vt||Ht.morphNormals!==xe||Ht.morphColors!==Ke||Ht.morphTargetsCount!==Si||Ht.numLightProbeGrids!==zd(M.state.lightProbeGridArray)?De=!0:(Ht.outputColorSpace!==wt||Ht.toneMapping!==ze)&&(Xs=!0):(De=!0,Ht.__version=j.version);let Ei=Ht.currentProgram;(De===!0||Xs===!0)&&(Ei=Xs===!0?xg(j,G,K,wt,ze):Ra(j,G,K),C&&j.isNodeMaterial&&C.onUpdateProgram(j,Ei,Ht));let Xo=!1,_s=!1,js=!1,Ie=Ei.getUniforms(),hi=Ht.uniforms;if(ct.useProgram(Ei.program)&&(Xo=!0,_s=!0,js=!0),j.id!==W&&(W=j.id,_s=!0),Xo||J!==T){ct.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ie.setValue(U,"projectionMatrix",T.projectionMatrix),Ie.setValue(U,"viewMatrix",T.matrixWorldInverse);let si=Ie.map.cameraPosition;si!==void 0&&si.setValue(U,Gt.setFromMatrixPosition(T.matrixWorld)),re.logarithmicDepthBuffer&&Ie.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ie.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),J!==T&&(J=T,_s=!0,js=!0)}if(Ht.needsLights&&(Ii.state.sunShadowMap.length>0&&Ie.setValue(U,"sunShadowMap",Ii.state.sunShadowMap,Tt),Ii.state.directionalShadowMap.length>0&&Ie.setValue(U,"directionalShadowMap",Ii.state.directionalShadowMap,Tt),Ii.state.spotShadowMap.length>0&&Ie.setValue(U,"spotShadowMap",Ii.state.spotShadowMap,Tt),Ii.state.pointShadowMap.length>0&&Ie.setValue(U,"pointShadowMap",Ii.state.pointShadowMap,Tt)),K.isSkinnedMesh){Ie.setOptional(U,K,"bindMatrix"),Ie.setOptional(U,K,"bindMatrixInverse");let Ge=K.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Ie.setValue(U,"boneTexture",Ge.boneTexture,Tt))}K.isBatchedMesh&&(Ie.setOptional(U,K,"batchingTexture"),Ie.setValue(U,"batchingTexture",K._matricesTexture,Tt),Ie.setOptional(U,K,"batchingIdTexture"),Ie.setValue(U,"batchingIdTexture",K._indirectTexture,Tt),Ie.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&Ie.setValue(U,"batchingColorTexture",K._colorsTexture,Tt));let un=Y.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&z.update(K,Y,Ei),(_s||Ht.receiveShadow!==K.receiveShadow)&&(Ht.receiveShadow=K.receiveShadow,Ie.setValue(U,"receiveShadow",K.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&G.environment!==null&&(hi.envMapIntensity.value=G.environmentIntensity),hi.dfgLUT!==void 0&&(hi.dfgLUT.value=d_()),_s){if(Ie.setValue(U,"toneMappingExposure",A.toneMappingExposure),Ht.needsLights&&_g(hi,js),Mt&&j.fog===!0&&bt.refreshFogUniforms(hi,Mt),bt.refreshMaterialUniforms(hi,j,mt,Dt,M.state.transmissionRenderTarget[T.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Ge=y,si=0;for(let In of M.state.lightProbeGridArray)In.texture!==null&&(Ge.textures[si]=In.texture,Ge.min[si]=In.boundingBox.min,Ge.max[si]=In.boundingBox.max,Ge.resolution[si]=In.resolution,Ge.intensity[si]=In.intensity,si++);for(let In in Ge)Ge[In].length=si;hi.probesSH.value=Ge.textures,hi.probesMin.value=Ge.min,hi.probesMax.value=Ge.max,hi.probesResolution.value=Ge.resolution,hi.probesIntensity.value=Ge.intensity}aa.upload(U,Hd(Ht),hi,Tt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(aa.upload(U,Hd(Ht),hi,Tt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ie.setValue(U,"center",K.center),Ie.setValue(U,"modelViewMatrix",K.modelViewMatrix),Ie.setValue(U,"normalMatrix",K.normalMatrix),Ie.setValue(U,"modelMatrix",K.matrixWorld),j.uniformsGroups!==void 0){let Ge=j.uniformsGroups;for(let si=0,In=Ge.length;si<In;si++){let Wd=Ge[si];Rt.update(Wd,Ei),Rt.bind(Wd,Ei)}}return Ei}function _g(T,G){T.ambientLightColor.needsUpdate=G,T.sunLights.needsUpdate=G,T.sunLightShadows.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function Mg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,G,Y){let j=Ft.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ft.get(T.texture).__webglTexture=G,Ft.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Y,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){let Y=Ft.get(T);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,Y=0){X=T,O=G,B=Y;let j=null,K=!1,Mt=!1;if(T){let wt=Ft.get(T);if(wt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(U.FRAMEBUFFER,wt.__webglFramebuffer),ot.copy(T.viewport),dt.copy(T.scissor),qt=T.scissorTest,ct.viewport(ot),ct.scissor(dt),ct.setScissorTest(qt),W=-1;return}else if(wt.__webglFramebuffer===void 0)Tt.setupRenderTarget(T);else if(wt.__hasExternalTextures)Tt.rebindTextures(T,Ft.get(T.texture).__webglTexture,Ft.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let le=T.depthTexture;if(wt.__boundDepthTexture!==le){if(le!==null&&Ft.has(le)&&(T.width!==le.image.width||T.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(T)}}let Lt=T.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Mt=!0);let Kt=Ft.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Kt[G])?j=Kt[G][Y]:j=Kt[G],K=!0):T.samples>0&&Tt.useMultisampledRTT(T)===!1?j=Ft.get(T).__webglMultisampledFramebuffer:Array.isArray(Kt)?j=Kt[Y]:j=Kt,ot.copy(T.viewport),dt.copy(T.scissor),qt=T.scissorTest}else ot.copy(Bt).multiplyScalar(mt).round(),dt.copy(de).multiplyScalar(mt).round(),qt=pe;if(Y!==0&&(j=P),ct.bindFramebuffer(U.FRAMEBUFFER,j)&&ct.drawBuffers(T,j),ct.viewport(ot),ct.scissor(dt),ct.setScissorTest(qt),K){let wt=Ft.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,wt.__webglTexture,Y)}else if(Mt){let wt=G;for(let Lt=0;Lt<T.textures.length;Lt++){let Kt=Ft.get(T.textures[Lt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Lt,Kt.__webglTexture,Y,wt)}}else if(T!==null&&Y!==0){let wt=Ft.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wt.__webglTexture,Y)}W=-1};function Vd(T){let G=Ft.get(T);return(G.__readFormat!==T.format||G.__readType!==T.type)&&(G.__readFormat=T.format,G.__readType=T.type,G.__formatReadable=re.textureFormatReadable(T.format),G.__typeReadable=re.textureTypeReadable(T.type)),G}this.readRenderTargetPixels=function(T,G,Y,j,K,Mt,zt,wt=0){if(!(T&&T.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Lt=Lt[zt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Kt=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Lt);try{let le=T.textures[wt],Se=le.format,Vt=le.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+wt);let xe=Vd(le);if(xe.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-j&&Y>=0&&Y<=T.height-K&&U.readPixels(G,Y,j,K,gt.convert(Se),gt.convert(Vt),Mt)}finally{ct.bindFramebuffer(U.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(T,G,Y,j,K,Mt,zt,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(Lt=Lt[zt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(G>=0&&G<=T.width-j&&Y>=0&&Y<=T.height-K){let Kt=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,Lt);let le=T.textures[wt],Se=le.format,Vt=le.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+wt);let xe=Vd(le);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ke),U.bufferData(U.PIXEL_PACK_BUFFER,Mt.byteLength,U.STREAM_READ),U.readPixels(G,Y,j,K,gt.convert(Se),gt.convert(Vt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(U.READ_FRAMEBUFFER,Kt);let ze=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await fm(U,ze,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ke),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ke),U.deleteSync(ze),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,Y=0){let j=Math.pow(2,-Y),K=Math.floor(T.image.width*j),Mt=Math.floor(T.image.height*j),zt=G!==null?G.x:0,wt=G!==null?G.y:0;Tt.setTexture2D(T,0),ct.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,zt,wt,K,Mt),ct.unbindTexture()},this.copyTextureToTexture=function(T,G,Y=null,j=null,K=0,Mt=0){let zt,wt,Lt,Kt,le,Se,Vt,xe,Ke,ze=T.isCompressedTexture?T.mipmaps[Mt]:T.image;if(Y!==null)zt=Y.max.x-Y.min.x,wt=Y.max.y-Y.min.y,Lt=Y.isBox3?Y.max.z-Y.min.z:1,Kt=Y.min.x,le=Y.min.y,Se=Y.isBox3?Y.min.z:0;else{let Ie=Math.pow(2,-K);zt=Math.floor(T.width*Ie),wt=Math.floor(T.height*Ie),T.isDataArrayTexture?Lt=ze.depth:T.isData3DTexture?Lt=Math.floor(ze.depth*Ie):Lt=1,Kt=0,le=0,Se=0}j!==null?(Vt=j.x,xe=j.y,Ke=j.z):(Vt=0,xe=0,Ke=0);let Be=gt.convert(G.format),Si=gt.convert(G.type),Ht;G.isData3DTexture?(Tt.setTexture3D(G,0),Ht=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Tt.setTexture2DArray(G,0),Ht=U.TEXTURE_2D_ARRAY):(Tt.setTexture2D(G,0),Ht=U.TEXTURE_2D),ct.activeTexture(U.TEXTURE0),ct.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),ct.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ct.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);let Ii=ct.getParameter(U.UNPACK_ROW_LENGTH),De=ct.getParameter(U.UNPACK_IMAGE_HEIGHT),Xs=ct.getParameter(U.UNPACK_SKIP_PIXELS),Ei=ct.getParameter(U.UNPACK_SKIP_ROWS),Xo=ct.getParameter(U.UNPACK_SKIP_IMAGES);ct.pixelStorei(U.UNPACK_ROW_LENGTH,ze.width),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ze.height),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Kt),ct.pixelStorei(U.UNPACK_SKIP_ROWS,le),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,Se);let _s=T.isDataArrayTexture||T.isData3DTexture,js=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){let Ie=Ft.get(T),hi=Ft.get(G),un=Ft.get(Ie.__renderTarget),Ge=Ft.get(hi.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,un.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let si=0;si<Lt;si++)_s&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.get(T).__webglTexture,K,Se+si),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.get(G).__webglTexture,Mt,Ke+si)),U.blitFramebuffer(Kt,le,Kt+zt,le+wt,Vt,xe,Vt+zt,xe+wt,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Ft.has(T)){let Ie=Ft.get(T),hi=Ft.get(G);ct.bindFramebuffer(U.READ_FRAMEBUFFER,N),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let un=0;un<Lt;un++)_s?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.__webglTexture,K,Se+un):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ie.__webglTexture,K),js?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hi.__webglTexture,Mt,Ke+un):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hi.__webglTexture,Mt),K!==0?U.blitFramebuffer(Kt,le,Kt+zt,le+wt,Vt,xe,Vt+zt,xe+wt,U.COLOR_BUFFER_BIT,U.NEAREST):js?U.copyTexSubImage3D(Ht,Mt,Vt,xe,Ke+un,Kt,le,zt,wt):U.copyTexSubImage2D(Ht,Mt,Vt,xe,Kt,le,zt,wt);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else js?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Ht,Mt,Vt,xe,Ke,zt,wt,Lt,Be,Si,ze.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Ht,Mt,Vt,xe,Ke,ze.width,ze.height,Lt,Be,ze.data):U.texSubImage3D(Ht,Mt,Vt,xe,Ke,zt,wt,Lt,Be,Si,ze):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Mt,Vt,xe,zt,wt,Be,Si,ze.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Mt,Vt,xe,ze.width,ze.height,Be,ze.data):U.texSubImage2D(U.TEXTURE_2D,Mt,Vt,xe,zt,wt,Be,Si,ze);ct.pixelStorei(U.UNPACK_ROW_LENGTH,Ii),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,De),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Xs),ct.pixelStorei(U.UNPACK_SKIP_ROWS,Ei),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,Xo),Mt===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&U.generateMipmap(Ht),ct.unbindTexture()},this.initRenderTarget=function(T){Ft.get(T).__webglFramebuffer===void 0&&Tt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Tt.setTextureCube(T,0):T.isData3DTexture?Tt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Tt.setTexture2DArray(T,0):Tt.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){O=0,B=0,X=null,ct.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var Yi=Uint8Array,ha=Uint16Array,p_=Int32Array,n0=new Yi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),s0=new Yi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),m_=new Yi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),r0=function(n,t){for(var e=new ha(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new p_(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},a0=r0(n0,2),o0=a0.b,g_=a0.r;o0[28]=258,g_[258]=28;var l0=r0(s0,0),v_=l0.b,SE=l0.r,Ff=new ha(32768);for(Fe=0;Fe<32768;++Fe)ps=(Fe&43690)>>1|(Fe&21845)<<1,ps=(ps&52428)>>2|(ps&13107)<<2,ps=(ps&61680)>>4|(ps&3855)<<4,Ff[Fe]=((ps&65280)>>8|(ps&255)<<8)>>1;var ps,Fe,Po=(function(n,t,e){for(var i=n.length,s=0,r=new ha(t);s<i;++s)n[s]&&++r[n[s]-1];var a=new ha(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new ha(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var c=s<<4|n[s],f=t-n[s],u=a[n[s]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)o[Ff[u]>>l]=c}else for(o=new ha(i),s=0;s<i;++s)n[s]&&(o[s]=Ff[a[n[s]-1]++]>>15-n[s]);return o}),Io=new Yi(288);for(Fe=0;Fe<144;++Fe)Io[Fe]=8;var Fe;for(Fe=144;Fe<256;++Fe)Io[Fe]=9;var Fe;for(Fe=256;Fe<280;++Fe)Io[Fe]=7;var Fe;for(Fe=280;Fe<288;++Fe)Io[Fe]=8;var Fe,c0=new Yi(32);for(Fe=0;Fe<32;++Fe)c0[Fe]=5;var Fe;var b_=Po(Io,9,1);var x_=Po(c0,5,1),Lf=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},_n=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},Df=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},y_=function(n){return(n+7)/8|0},__=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Yi(n.subarray(t,e))};var M_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Mn=function(n,t,e){var i=new Error(t||M_[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Mn),!e)throw i;return i},w_=function(n,t,e,i){var s=n.length,r=i?i.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,f=t.f||0,u=t.p||0,h=t.b||0,d=t.l,p=t.d,v=t.m,g=t.n;if(!s||f&&!d)return o?new Yi(0):e.subarray(0,t.b||0);o&&(e=new Yi(s*3));var m=function(Bt){var de=e.length;if(Bt>de){var pe=new Yi(Math.max(de*2,Bt));pe.set(e),e=pe}};do{if(!d){f=_n(n,u,1);var b=_n(n,u+1,3);if(u+=3,b)if(b==1)d=b_,p=x_,v=9,g=5;else if(b==2){var M=_n(n,u,31)+257,x=_n(n,u+10,15)+4,w=M+_n(n,u+5,31)+1;u+=14;for(var I=new Yi(w),A=new Yi(19),L=0;L<x;++L)A[m_[L]]=_n(n,u+L*3,7);u+=x*3;for(var C=Lf(A),P=(1<<C)-1,N=Po(A,C,1),L=0;L<w;){var H=N[_n(n,u,P)];u+=H&15;var _=H>>4;if(_<16)I[L++]=_;else{var O=0,B=0;for(_==16?(B=3+_n(n,u,3),u+=2,O=I[L-1]):_==17?(B=3+_n(n,u,7),u+=3):_==18&&(B=11+_n(n,u,127),u+=7);B--;)I[L++]=O}}var X=I.subarray(0,M),W=I.subarray(M);v=Lf(X),g=Lf(W),d=Po(X,v,1),p=Po(W,g,1)}else Mn(1);else{var _=y_(u)+4,y=n[_-4]|n[_-3]<<8,S=_+y;if(S>s){l&&Mn(0);break}c&&m(h+y),e.set(n.subarray(_,Math.min(S,_+e.length-h)),h),t.b=h+=y,t.p=u=S*8,t.f=f;continue}if(u>a){l&&Mn(0);break}}c&&m(h+131072);for(var J=(1<<v)-1,ot=(1<<g)-1,dt=u;;dt=u){var O=d[Df(n,u)&J],qt=O>>4;if(u+=O&15,u>a){l&&Mn(0);break}if(O||Mn(2),qt<256)e[h++]=qt;else if(qt==256){dt=u,d=null;break}else{var tt=qt-254;if(qt>264){var L=qt-257,ft=n0[L];tt=_n(n,u,(1<<ft)-1)+o0[L],u+=ft}var At=p[Df(n,u)&ot],Dt=At>>4;At||Mn(3),u+=At&15;var W=v_[Dt];if(Dt>3){var ft=s0[Dt];W+=Df(n,u)&(1<<ft)-1,u+=ft}if(u>a){l&&Mn(0);break}c&&m(h+131072);var mt=h+tt;if(h<W){var jt=r-W,Le=Math.min(W,mt);for(jt+h<0&&Mn(3);h<Le;++h)e[h]=i[jt+h]}for(;h<mt;++h)e[h]=e[h-W]}}t.l=d,t.p=dt,t.b=h,t.f=f,d&&(f=1,t.m=v,t.d=p,t.n=g)}while(!f&&(c||h<e.length));return h!=e.length&&o?__(e,0,h):e.subarray(0,h)};var S_=new Yi(0);var E_=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Mn(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},T_=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0};function h0(n,t){var e=E_(n),i=n.length-e-8,s=T_(n);return(i<0||s>i*1032)&&Mn(6,"invalid gzip data"),w_(n.subarray(e,-8),{i:2},t&&t.out||new Yi(s),t&&t.dictionary)}var A_=typeof TextDecoder<"u"&&new TextDecoder,R_=0;try{A_.decode(S_,{stream:!0}),R_=1}catch{}var C_={uint8:Uint8Array,int8:Int8Array,uint16:Uint16Array,int16:Int16Array},u0=39.9,ch=820,f0=320;function d0(n){let t=h0(new Uint8Array(n)),e=new DataView(t.buffer,t.byteOffset),i=e.getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,4+i))),r=4+i,a={};for(let o in s){let[l,c,f,u]=s[o],h=c[0],d=c[1]||1,p=C_[l],v=p.BYTES_PER_ELEMENT,g=t.subarray(r,r+u),m=new p(h*d),b=new p(h*d);if(r+=u,v===1)new Uint8Array(m.buffer).set(g);else{let _=h*d,y=new Uint16Array(m.buffer);for(let S=0;S<_;S++)y[S]=g[S]|g[_+S]<<8}for(let _=0;_<d;_++){let y=0;for(let S=0;S<h;S++){let M=m[_*h+S];f?(y=y+M|0,b[S*d+_]=y):b[S*d+_]=M}}a[o]=b}return a}var P_=329,I_=129,lh=class{constructor(t){let e=this.h0=new Float32Array(t.length);for(let i=0;i<e.length;i++)e[i]=t[i]/100;this.use()}use(t,e,i,s){this.h=t||this.h0,this.w=e||P_,this.m=i||I_,this.s=s||5}at(t,e){let i=this.w,s=this.m,r=(t+ch)/this.s,a=(e+f0)/this.s;r=r<0?0:r>i-1.001?i-1.001:r,a=a<0?0:a>s-1.001?s-1.001:a;let o=r|0,l=a|0,c=r-o,f=a-l,u=this.h,h=l*i+o;return(u[h]*(1-c)+u[h+1]*c)*(1-f)+(u[h+i]*(1-c)+u[h+i+1]*c)*f}n(t,e,i){let r=(this.at(t+4,e)-this.at(t-4,e))/8,a=(this.at(t,e+4)-this.at(t,e-4))/8,o=1/Math.hypot(r,1,a);return i[0]=-r*o,i[1]=o,i[2]=-a*o,i}},ui=n=>n/u0-ch,_i=n=>n/u0-f0;function Wn(n,t,e){let i=!1;for(let s=0,r=n.length/2,a=r-1;s<r;a=s++){let o=n[2*s],l=n[2*s+1],c=n[2*a],f=n[2*a+1];l>e!=f>e&&t<(c-o)*(e-l)/(f-l)+o&&(i=!i)}return i}var li=Math.PI/180,L_=31.8557,D_=35.8427;function qn(n,t,e,i){let s=Date.UTC(n,t-1,e)/864e5+24405875e-1+(i-3)/24,r=(s-2451545)/36525,a=(280.46646+r*(36000.76983+3032e-7*r))%360,o=(357.52911+r*(35999.05029-1537e-7*r))*li,l=.016708634-r*(42037e-9+1267e-10*r),c=Math.sin(o)*(1.914602-r*(.004817+14e-6*r))+Math.sin(2*o)*(.019993-101e-6*r)+Math.sin(3*o)*289e-6,f=(125.04-1934.136*r)*li,u=(a+c-.00569-.00478*Math.sin(f))*li,h=(23+(26+(21.448-r*(46.815+r*(59e-5-r*.001813)))/60)/60+.00256*Math.cos(f))*li,d=Math.asin(Math.sin(h)*Math.sin(u)),p=Math.tan(h/2)**2,v=a*li,g=4/li*(p*Math.sin(2*v)-2*l*Math.sin(o)+4*l*p*Math.sin(o)*Math.cos(2*v)-.5*p*p*Math.sin(4*v)-1.25*l*l*Math.sin(2*o)),m=(((i*60+g+4*D_-180)%1440+1440)%1440/4-180)*li,b=L_*li,_=Math.asin(Math.sin(b)*Math.sin(d)+Math.cos(b)*Math.cos(d)*Math.cos(m));return{az:(Math.atan2(-Math.sin(m)*Math.cos(d),(Math.sin(d)-Math.sin(_)*Math.sin(b))/Math.cos(b))/li+360)%360,alt:_/li}}function ua(n,t,e,i=-.833){let s=(r,a)=>{let o=qn(n,t,e,a).alt>i;for(let l=0;l<30;l++){let c=(r+a)/2;qn(n,t,e,c).alt>i===o?a=c:r=c}return(r+a)/2};return[s(2,12.5),s(12.5,23)]}function Ds(n,t,e=[0,0,0]){let i=Math.cos(t*li);return e[0]=i*Math.cos((n-124.4)*li),e[1]=Math.sin(t*li),e[2]=i*Math.cos((n-214.4)*li),e}var p0=(n,t)=>{let e=n*Math.sin(124.4*li)+t*Math.sin(214.4*li),i=n*Math.cos(124.4*li)+t*Math.cos(214.4*li);return(Math.atan2(e,i)/li+360)%360},Nf=()=>{let n=new Date(Date.now()+108e5);return{y:n.getUTCFullYear(),m:n.getUTCMonth()+1,d:n.getUTCDate(),h:n.getUTCHours()+n.getUTCMinutes()/60}};var Lo=V,an=n=>new he(n),ie=n=>({value:n}),Et={uTime:ie(0),uNight:ie(0),uShade:ie(null),uPlot:ie(null),uCol:ie([]),uTint:ie(.8),uWin:ie(0),uLamp:ie(0),uGrow:ie(1),uCloud:ie(1),uAz:ie(new Wt(1,0)),uSky:ie(an("#cfe3ee")),uLab:ie(1),uArea:ie(0),uFar:ie(0),uWalk:ie(0),uBlink:ie(0),uCam:ie(new Lo),uFogC:ie(an("#dfe8ea")),uFogK:ie(0),uCut:ie(0),uNear:ie(0),uWipe:ie(-1e9),uMk:ie(null),uMs:ie(new Re(0,0,0,0)),uMl:ie(new Re(0,0,0,0)),uTall:ie(1),uPx:ie(1),uVS:ie(new he(.9,.82,.68))},fa=`
uniform sampler2D uMk;uniform vec4 uMs,uMl;
float seen(){if(uMl.w<.5)return 1.;vec2 n=gl_FragCoord.xy*uMs.xy+uMs.zw;n*=(1.+uMl.y*min(dot(n,n),1.5))*uMl.x;return 1.-smoothstep(.30,.70,texture2D(uMk,vec2(n.x+.5,.5-n.y*uMl.z)).r);}
`,uh=()=>({uMk:Et.uMk,uMs:Et.uMs,uMl:Et.uMl}),F_=`
uniform float uTime,uNight,uTint,uWin,uLamp,uCloud,uFar,uWalk,uBlink,uFogK,uCut,uWipe;uniform sampler2D uShade,uPlot;uniform vec3 uSky,uCam,uFogC,uVS;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec2 suv(vec2 p){return clamp((p+vec2(820.,320.))/vec2(1640.,640.),.002,.998);}
float aoAt(vec2 p){return texture2D(uShade,suv(p)*vec2(1.,.6667)).r;}
float lampAt(vec2 p){return texture2D(uShade,suv(p)*vec2(.5,.3333)+vec2(0.,.6667)).r;}
float cloudAt(vec2 p){float c=vn(p*.0031+vec2(uTime*.012,uTime*.004))*.65+vn(p*.0093+vec2(uTime*.02,0.))*.35;return 1.-uCloud*.34*smoothstep(.52,.74,c);}
vec3 fogIt(vec3 c,vec3 w){if(uFogK<=0.)return c;float d=distance(w,uCam);return mix(c,uFogC,uFogK*(1.-exp(-d*d*5.2e-7)));}
`,N_=`#include <aomap_fragment>
 {float ao_=ao0;reflectedLight.indirectDiffuse*=ao_;reflectedLight.directDiffuse*=mix(1.,ao_,.22)*cloudAt(vW.xz);}`;function wn(n,t){return n.onBeforeCompile=e=>{Object.assign(e.uniforms,Et),t.u&&Object.assign(e.uniforms,t.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+(t.vp||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(t.vn||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vb||"")+`
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+F_+(t.fp||"")).replace("#include <color_fragment>",`float ao0=1.;if(vW.x<uWipe&&uWipe<1e8)discard;
`+(t.fc||"")).replace("#include <emissivemap_fragment>",t.fe||"").replace("#include <aomap_fragment>",N_).replace("#include <opaque_fragment>",`outgoingLight=fogIt(outgoingLight,vW);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>t.key,n}var U_=["asph","side","track","plot","line","garden","patio","pool","isl","svc","tan","terr","grove","plough","red","pave","scrub","cream","orch","scrubtan","crop","grovered","yard","redsoil","pitch","sand","basin","lawn","path"],k_={asph:"#979a97",side:"#e8e3d7",track:"#e6d5b4",plot:"#dfcfac",line:"#f7f0df",garden:"#97b06f",patio:"#ece4d5",pool:"#46b7ca",isl:"#86ab64",svc:"#bdbb8e",tan:"#d6b98b",terr:"#ccb28c",grove:"#c69c76",plough:"#d1ab7d",red:"#c48a65",pave:"#ece5d8",scrub:"#a3ab84",cream:"#ecdcbe",orch:"#d2ab80",scrubtan:"#c3b78b",crop:"#88b066",grovered:"#b98162",yard:"#d6d1c5",redsoil:"#ba7a5c",pitch:"#469c60",sand:"#efdab0",basin:"#66bba6",lawn:"#8bb36d",path:"#ece5d8"},hh=[[-18,"#9db4ff",0,"#2a3d63","#1a2430",1.5,"#22365a","#0b1526","#152132",1],[-7,"#9db4ff",0,"#44598a","#2a3344",1.8,"#4c6194","#1b2d50","#22334f",1],[-3.6,"#ff9a5e",0,"#7f8ec4","#565468",1.95,"#c08c97","#405f92","#4d6493",1],[-1.2,"#ff9a5e",0,"#959fca","#756763",2,"#f0a988","#5a7bab","#8a93b5",1],[1.2,"#ff9450",3,"#a3b2d6","#8f7c6c",1.8,"#fac79f","#7ba0c8","#d8b9a6",1],[8,"#ffbd80",3.9,"#b3c8e4","#a08c74",1.75,"#fadcb8","#8fb9d6","#e6d6c1",1],[22,"#ffdfb2",4.1,"#c3d8ea","#ab9a80",1.8,"#eef0e8","#9cc7e2","#e9e8dd",1],[45,"#fff0d6",4.1,"#cbdeed","#b3a284",1.6,"#eaf1f1","#9fcae5","#e8ece4",1],[90,"#fff5e4",4,"#d0e1ee","#b6a689",1.5,"#eaf1f1","#9fcae5","#e9ede5",1]].map(n=>n.map((t,e)=>typeof t=="string"?an(t):t)),DE=an("#000");function O_(n){let t=0;for(;t<hh.length-2&&n>hh[t+1][0];)t++;let e=hh[t],i=hh[t+1],s=Math.min(1,Math.max(0,(n-e[0])/(i[0]-e[0])));return e.map((r,a)=>typeof r=="number"?r+(i[a]-r)*s:r.clone().lerp(i[a],s))}var Uf=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},fh=class{constructor(t,{hi:e=!0,ar:i=1}={}){this.hi=e;let s=this.r=new rh({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});s.outputColorSpace=Di,s.toneMapping=vo,s.shadowMap.enabled=!0,s.shadowMap.type=sr,s.shadowMap.autoUpdate=!1,s.info.autoReset=!1,this.scene=new tr,this.cam=new fi(30,i,1,9e3),this.cam.layers.enable(1);let r=this.sun=new mo("#fff",3);r.castShadow=!0,r.shadow.mapSize.setScalar(e?4096:2048),r.shadow.radius=1.6,r.layers.enable(2),r.layers.enable(3),this.scene.add(r,r.target),this.hemi=new uo("#fff","#888",1.4),this.hemi.layers.enable(2),this.hemi.layers.enable(3),this.scene.add(this.hemi),this.sdir=new Lo(0,1,0),this.shadow={x:0,z:0,s:0},this.dirtyShadow=!0}async load(t,e,i=""){let[s,r]=await Promise.all([fetch(t+"model.bin"+i).then(a=>a.arrayBuffer()),new co().loadAsync(t+"shade.webp"+i)]);return r.flipY=!1,r.colorSpace=ri,r.minFilter=We,r.generateMipmaps=!1,Et.uShade.value=r,this.meta=e,this.b=d0(s),this.g=new lh(this.b.hg),this.build(),this}build(){let t=this.b;Et.uCol.value=U_.map(s=>an(k_[s]));let e=this.meta.n;this.pd=new Uint8Array(e*4);let i=new rn(this.pd,e,1,yi);i.needsUpdate=!0,Et.uPlot.value=i,this.pt=i,this.sky(),this.table(),this.ground(),this.slab(),this.tiles(),this.houses(),this.trees(),this.lamps(),this.cars(),this.labels(),this.farLand(),this.pickSetup()}sky(){let t=this.skyM=new qe({side:bi,depthWrite:!1,uniforms:{uT:ie(an("#9cc6e0")),uH:ie(an("#e2ebec")),uG:ie(an("#e2e5df")),uS:ie(new Lo(0,1,0)),uSC:ie(an("#fff")),uN:ie(0),uTime:Et.uTime,uR:this.res=ie(new Wt(1,1))},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform vec3 uT,uH,uG,uS,uSC;uniform float uN,uTime;uniform vec2 uR;
      float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      void main(){vec3 v=normalize(d);float y=v.y;vec3 c=y>0.?mix(uH,uT,pow(min(y*1.7,1.),.62)):mix(uH,uG*mix(1.10,.86,smoothstep(.05,.85,length((gl_FragCoord.xy-.5*uR)/max(uR.x,uR.y))*1.25)),smoothstep(0.,.10,-y));   // a soft pool of light under the model
       float s=max(dot(v,uS),0.);float low=1.-smoothstep(.05,.5,uS.y);c+=uSC*(pow(s,6.)*.22*low+pow(s,48.)*.35+smoothstep(.99955,.9998,s)*3.)*(1.-uN)*step(-.02,y);
       if(uN>.02&&y>0.){vec3 q=floor(v*170.);float r=h(q);float st=smoothstep(.9965,1.,r)*smoothstep(.02,.3,y);vec3 f=fract(v*170.)-.5;c+=vec3(.9,.95,1.)*st*uN*smoothstep(.25,.0,dot(f,f))*(.7+.3*sin(uTime*2.+r*900.));}
       gl_FragColor=vec4(c,1.);
       #include <colorspace_fragment>
       gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/160.;   // fine grain, so wide screens show no rings
      }`}),e=new ve(new ao(4e3,48,24),t);e.frustumCulled=!1,e.renderOrder=-10,this.scene.add(e),this.skyMesh=e}ground(){let t=this.b,e=t.gc.length,i=new Float32Array(e*3),s=new Float32Array(e*3),r=[0,0,0];for(let c=0;c<e;c++){let f=ui(t.gx[2*c]),u=_i(t.gx[2*c+1]);i[3*c]=f,i[3*c+1]=this.g.at(f,u),i[3*c+2]=u,this.g.n(f,u,r),s.set(r,3*c)}let a=new we;a.setAttribute("position",new Oe(i,3)),a.setAttribute("normal",new Oe(s,3)),a.setAttribute("aC",new Oe(t.gc,1)),a.setAttribute("aP",new Oe(t.gp,1)),a.setIndex(new Oe(t.gi,1)),this.gpos=i;let o=wn(new vi,{key:"ground",vp:"attribute float aC,aP;flat varying float vC,vP;",vb:"vC=aC;vP=aP;",fp:"flat varying float vC,vP;uniform vec3 uCol[29];",fc:`int c=int(vC+.5);vec3 k=uCol[c];vec2 p=vW.xz;float a=vn(p*.031),b2=vn(p*.17),d2=vn(p*.9),px=length(fwidth(p));float fine=1.-smoothstep(.25,1.6,px);
     float lum=1.+(a-.5)*.13+(b2-.5)*.10+(d2-.5)*.10*fine;
     if(c==3){float gr=smoothstep(.38,.72,vn(p*.052+vP*3.1)*.6+vn(p*.21)*.4);k=mix(k,vec3(.40,.44,.20),gr*.55);k=mix(k,vec3(.86,.76,.58),smoothstep(.62,.86,vn(p*.075-vP*1.7))*.6);float nr=1.-smoothstep(.02,.16,px);if(nr>0.){float s1=vn(p*5.3),s2=vn(p*13.);k=mix(k,k*vec3(.62,.70,.45),smoothstep(.52,.78,s1*.6+s2*.4)*nr*(.35+.5*gr));k=mix(k,vec3(.88,.82,.70),smoothstep(.70,.80,vn(p*3.1+9.)*.55+s2*.45)*nr*.7);}}
     else if(c==9||c==16||c==19){k=mix(k,vec3(.30,.34,.15),smoothstep(.4,.75,vn(p*.045)*.6+vn(p*.19)*.4)*.45);}
     else if(c==13||c==10||c==23||c==14||c==21||c==18||c==12){vec2 q=c==13?vec2(.93,.36):(c==23?vec2(.35,.94):vec2(.78,-.62));float s=sin(dot(p,q)*2.05+b2*1.3);lum+=s*.045*(1.-smoothstep(.5,2.4,px));}
     else if(c==5||c==27||c==8){lum+=(vn(p*.42)-.5)*.22;k=mix(k,vec3(.47,.50,.20),smoothstep(.55,.9,vn(p*.09))*.35);}
     else if(c==24){vec2 q=(p-vec2(-547.75,-46.25))/vec2(16.75,10.75);vec2 e=abs(q)*vec2(16.75,10.75);float w=max(.12,px*.6);float l=max(max(1.-smoothstep(w,w*2.,abs(e.x-15.6)),1.-smoothstep(w,w*2.,abs(e.y-9.6)))*step(e.x,15.9)*step(e.y,9.9),max((1.-smoothstep(w,w*2.,e.x))*step(e.y,9.6),1.-smoothstep(w,w*2.,abs(length(e)-3.6))));k=mix(k,vec3(.93),l*.8);lum+=.05*sign(sin(p.x*1.5));}
     else if(c==7||c==26){float w=vn(p*1.4+uTime*.35)+vn(p*2.3-uTime*.28);k=mix(k,vec3(.75,.95,.97),smoothstep(1.15,1.5,w)*.55);}
     else if(c==0){lum=1.+(a-.5)*.05+(d2-.5)*.035*fine+(h21(floor(p*7.))-.5)*.035*(1.-smoothstep(.03,.12,px));}
     else if(c==1||c==28||c==6){vec2 q=abs(fract(p*.62)-.5);lum=1.+(d2-.5)*.05-.07*smoothstep(.455,.49,max(q.x,q.y))*(1.-smoothstep(.08,.35,px));}
     if(c>9&&c<24&&c!=15&&c!=22){float h=vW.y*.5,fw=fwidth(h);float l=1.-smoothstep(fw*.7,fw*1.6,abs(fract(h+.5)-.5));k*=1.-.13*l*(1.-smoothstep(.25,.6,fw));}
     k*=lum;vec4 st=vec4(0.);if(vP>-.5&&(c==3||c==4)){st=texelFetch(uPlot,ivec2(int(vP+.5),0),0);}
     diffuseColor.rgb=k;ao0=aoAt(p);`,fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.55,1.0,.55);if(c==7)totalEmissiveRadiance+=vec3(.05,.42,.5)*uNight*1.3;if(st.r>.2){vec3 gl=st.r>.7?vec3(.05,.95,.48):vec3(.35,.45,.62);totalEmissiveRadiance+=gl*st.g*(c==4?.9:.12)*(.25+uNight);}}"}),l=this.groundM=new ve(a,o);l.receiveShadow=!0,l.castShadow=!0,this.scene.add(l)}slab(){let t=this.b.bd,e=t.length/2,i=this.BOT=-20,s=[],r=[],a=[],o=[];for(let h=0;h<=e;h++){let d=h%e,p=(d+1)%e,v=(d+e-1)%e,g=ui(t[2*d]),m=_i(t[2*d+1]),b=ui(t[2*p])-ui(t[2*v]),_=_i(t[2*p+1])-_i(t[2*v+1]),y=Math.hypot(b,_),S=this.g.at(g,m);for(let M of[S,i])s.push(g,M,m),r.push(_/y,0,-b/y),a.push(S);if(h<e){let M=2*h;o.push(M,M+2,M+1,M+1,M+2,M+3)}}let l=0;for(let h=0;h<e;h++){let d=(h+1)%e;l+=ui(t[2*h])*_i(t[2*d+1])-ui(t[2*d])*_i(t[2*h+1])}if(l<0)for(let h=0;h<r.length;h++)r[h]=-r[h];let c=new we;c.setAttribute("position",new Nt(s,3)),c.setAttribute("normal",new Nt(r,3)),c.setAttribute("aT",new Nt(a,1)),c.setIndex(o);let f=wn(new vi({side:Ze}),{key:"slab",vp:"attribute float aT;varying float vT;",vb:"vT=aT;",fp:"varying float vT;",fc:`float d=vT-vW.y;float s=vW.x+vW.z*1.7;float w=(vn(vec2(s*.012,3.))-.5)*7.+(vn(vec2(s*.05,9.))-.5)*2.;float y=vW.y+w;
     vec3 k=mix(vec3(.60,.33,.20),vec3(.70,.45,.29),smoothstep(.0,3.,d));float band=vn(vec2(s*.006,y*.23)),b3=vn(vec2(s*.02,y*.9));
     vec3 lime=mix(vec3(.80,.66,.47),vec3(.93,.84,.66),smoothstep(.35,.65,band));lime=mix(lime,vec3(.66,.54,.40),smoothstep(.68,.82,band)*.7);lime*=.93+.14*b3;
     k=mix(k,lime,smoothstep(3.2+w*.25,5.5+w*.25,d));k*=mix(1.08,.92,smoothstep(8.,60.,d));k=mix(k,vec3(.42,.47,.22),1.-smoothstep(.25,.6,d));diffuseColor.rgb=k;ao0=mix(1.,.55,smoothstep(-6.,-20.,vW.y));`}),u=new ve(c,f);u.castShadow=!0,u.receiveShadow=!1,this.scene.add(u),this.slabM=u}table(){let t=this.tabM=new oo({color:"#2b3440",opacity:.26});t.depthWrite=!1;let e=new ve(new As(6e3,6e3).rotateX(-Math.PI/2),t);e.position.y=-21.5,e.receiveShadow=!1,e.renderOrder=-5,this.scene.add(e),this.tableMesh=e;let i=document.createElement("canvas");i.width=512,i.height=256;let s=i.getContext("2d"),r=this.b.bd,a=r.length/2,o=512/2800;s.fillStyle="#000",s.fillRect(0,0,512,256),s.fillStyle="#fff",s.beginPath();for(let p=0;p<a;p++)s.lineTo((ui(r[2*p])+1400)*o,(_i(r[2*p+1])+700)*o);s.fill();let l=s.getImageData(0,0,512,256),c=l.data,f=new Float32Array(512*256),u=new Float32Array(512*256);for(let p=0;p<f.length;p++)f[p]=c[4*p]/255;for(let p=0;p<3;p++){for(let g=0;g<256;g++)for(let m=0;m<512;m++){let b=0;for(let _=-9;_<=9;_++)b+=f[g*512+Math.min(511,Math.max(0,m+_))];u[g*512+m]=b/19}for(let g=0;g<256;g++)for(let m=0;m<512;m++){let b=0;for(let _=-9;_<=9;_++)b+=u[Math.min(255,Math.max(0,g+_))*512+m];f[g*512+m]=b/19}}let h=new Uint8Array(512*256*4);for(let p=0;p<f.length;p++)h[4*p]=h[4*p+1]=h[4*p+2]=f[p]*255,h[4*p+3]=255;let d=new rn(h,512,256);d.magFilter=d.minFilter=We,d.needsUpdate=!0,this.tabS=ie(new V(0,0,.3)),t.onBeforeCompile=p=>{p.uniforms.uBoard={value:d},p.uniforms.uOff=this.tabS,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=transformed.xz;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;uniform sampler2D uBoard;uniform vec3 uOff;float bd_(vec2 p){return texture2D(uBoard,clamp((p+vec2(1400.,700.))/vec2(2800.,1400.),0.,1.)).r;}`).replace(/gl_FragColor = vec4\( color[^;]*;/,"float a_=bd_(vQ);float c_=(bd_(vQ-uOff.xy*.35)+bd_(vQ-uOff.xy*.7)+bd_(vQ-uOff.xy))/3.;gl_FragColor=vec4(color,(.30*a_*a_+uOff.z*c_)*(1.-smoothstep(900.,1700.,length(vQ*vec2(.62,1.)))));")}}tiles(){let t=this.b,e=this.meta.plots,i=this.tid=Object.keys(e).filter(S=>e[S].st==="A"||e[S].st==="R"),s=new Map(i.map((S,M)=>[e[S].i,M]));this.tix=Object.fromEntries(i.map((S,M)=>[S,M]));let r=[],a=[],o=[],l=[],c=[],f=new Map,u=new Map,h=(S,M)=>{let x=S+"_"+M,w=f.get(x);if(w===void 0){w=r.length/3,f.set(x,w),r.push(ui(t.gx[2*S]),this.gpos[3*S+1],_i(t.gx[2*S+1]));let I=[0,0,0];this.g.n(r[3*w],r[3*w+2],I),a.push(...I),o.push(M),l.push(t.gc[S]===4?1:0)}return w},d=S=>t.gx[2*S]*65536+t.gx[2*S+1];for(let S=0;S<t.gi.length;S+=3){let M=t.gi[S],x=s.get(t.gp[M]);if(x===void 0||t.gc[M]!==3&&t.gc[M]!==4)continue;let w=[0,1,2].map(I=>t.gi[S+I]);c.push(...w.map(I=>h(I,x)));for(let I=0;I<3;I++){let A=d(w[I]),L=d(w[(I+1)%3]),C=x+"|"+L+"|"+A;u.has(C)?u.delete(C):u.set(x+"|"+A+"|"+L,[w[I],w[(I+1)%3],x])}}for(let[S,M,x]of u.values()){let w=ui(t.gx[2*S]),I=_i(t.gx[2*S+1]),A=ui(t.gx[2*M]),L=_i(t.gx[2*M+1]),C=Math.hypot(A-w,L-I)||1,P=r.length/3;for(let[N,H,O]of[[w,I,1],[A,L,1],[A,L,-1],[w,I,-1]])r.push(N,this.g.at(N,H)-(O<0?.6:0),H),a.push(-(L-I)/C,0,(A-w)/C),o.push(x+(O<0?.5:0)),l.push(2);c.push(P,P+2,P+1,P,P+3,P+2)}let p=new we;p.setAttribute("position",new Nt(r,3)),p.setAttribute("normal",new Nt(a,3)),p.setAttribute("aI",new Nt(o,1)),p.setAttribute("aE",new Nt(l,1)),p.setIndex(c);let v=i.length;this.td=new Float32Array(v*4);let g=this.tt=new rn(this.td,v,1,yi,xi);g.needsUpdate=!0,this.tU={uTile:ie(g)};let m="attribute float aI,aE;uniform sampler2D uTile;flat varying vec4 vS;varying float vE;varying float vSd;",b="{int i_=int(aI+.01);vec4 s_=texelFetch(uTile,ivec2(i_,0),0);vS=s_;vE=aE;float lo_=step(.25,fract(aI));vSd=1.-lo_;transformed.y+=mix(s_.r,0.,lo_);}",_=wn(new vi({transparent:!0}),{key:"tile",u:this.tU,vp:m,vb:b,fp:"flat varying vec4 vS;varying float vE,vSd;",fc:"if(vS.a<.02)discard;vec2 p=vW.xz;vec3 A=vec3(.0,.245,.088),R=vec3(.058,.082,.125);vec3 k=mix(R,A,vS.g);float edge=step(.5,vE)*step(vE,1.5),side=step(1.5,vE);k*=1.+(vn(p*.05)-.5)*.25;k=mix(k,k*2.1+vec3(.03),vS.b*.75);k=mix(k,mix(vec3(.42,.50,.62),vec3(.52,.92,.70),vS.g),edge*.85);k=mix(k,k*mix(.55,1.35,vSd),side);diffuseColor.rgb=k;diffuseColor.a=vS.a;ao0=mix(aoAt(p),1.,.55);",fe:"{vec3 gl=mix(vec3(.16,.22,.36),vec3(.02,.80,.36),vS.g);float e_=step(.5,vE);totalEmissiveRadiance+=gl*(uNight*(.30+.55*e_)+vS.b*(.10+.25*uNight+.2*e_));}"}),y=this.tileM=new ve(p,_);y.receiveShadow=!0,y.castShadow=!0,y.renderOrder=2,y.frustumCulled=!1,y.customDepthMaterial=this.depth(this.tU,m.replace("flat varying vec4 vS;varying float vE;varying float vSd;",""),b.replace("vS=s_;vE=aE;","").replace("vSd=1.-lo_;",""),"tileD"),this.scene.add(y)}tileGeo(t){let e=this.b,i=this.meta.plots[t].i,s=[],r=[],a=[],o=new Map,l=[0,0,0];for(let f=0;f<e.gi.length;f+=3){let u=e.gi[f];if(e.gp[u]===i)for(let h=0;h<3;h++){let d=e.gi[f+h],p=e.gx[2*d]*65536+e.gx[2*d+1],v=o.get(p);if(v===void 0){v=s.length/3,o.set(p,v);let g=ui(e.gx[2*d]),m=_i(e.gx[2*d+1]);s.push(g,this.g.at(g,m)+.05,m),this.g.n(g,m,l),r.push(...l)}a.push(v)}}let c=new we;return c.setAttribute("position",new Nt(s,3)),c.setAttribute("normal",new Nt(r,3)),c.setIndex(a),c}depth(t,e,i,s){let r=new Qr({side:Ze});return r.onBeforeCompile=a=>{Object.assign(a.uniforms,Et,t||{}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
`+e).replace("#include <begin_vertex>",`#include <begin_vertex>
`+i)},r.customProgramCacheKey=()=>s,r}houses(){let t=this.b,e=(f,u)=>{let h=t[f+"y"].length,d=new Float32Array(h*3);for(let v=0;v<h;v++)d[3*v]=ui(t[f+"x"][2*v]),d[3*v+1]=t[f+"y"][v]/100-20,d[3*v+2]=_i(t[f+"x"][2*v+1]);let p=new we;if(p.setAttribute("position",new Oe(d,3)),p.setAttribute("normal",new Oe(t[f+"n"],3,!0)),p.setIndex(new Oe(t[f+"i"],1)),u){let v=new Float32Array(h*2);for(let m=0;m<2*h;m++)v[m]=t.hu[m]/50;p.setAttribute("aU",new Oe(v,2)),p.setAttribute("aM",new Oe(t.hm,1)),p.setAttribute("aS",new Oe(t.hs,1));let g=new Float32Array(h);for(let m=0;m<h;m++)g[m]=t.hb[m]/100-20;p.setAttribute("aB",new Oe(g,1))}return p},i="uniform float uGrow;float gr_(float x){float t=clamp(uGrow*1.9-(x+800.)/1780.,0.,1.);float q=1.-pow(1.-t,3.);return q*(1.+.12*sin(t*3.1416)*(1.-t));}",s="attribute vec2 aU;attribute float aM,aS,aB;varying vec2 vU;flat varying float vM,vH;varying float vUp;"+i,a=wn(new vi({side:Ze}),{key:"house",vp:s,vb:"vU=aU;vM=aM;vH=aS;vUp=position.y-aB;if(uGrow<1.)transformed.y=mix(aB-1.,position.y,gr_(position.x));",fp:"varying vec2 vU;flat varying float vM,vH;varying float vUp;",fc:`int c=int(vM+.5);float s=vH;vec3 k;float r1=h21(vec2(s,1.7)),r2=h21(vec2(s,8.3));vec2 fw=fwidth(vU);float lit=0.;ao0=mix(.62,1.,smoothstep(0.,4.5,vUp));
     vec3 stone=r1<.3?vec3(.90,.82,.69):(r1<.55?vec3(.86,.75,.59):(r1<.8?vec3(.93,.89,.81):vec3(.80,.70,.55)));
     bool mine=s>251.5;if(mine)stone=uVS;
     if(c==0||c==6){k=c==6?vec3(.50,.47,.42):stone;float fl=floor(vU.y/3.35),v=vU.y-fl*3.35,q=fract(vU.x),bay=floor(vU.x);
       float cy=.5+.5*sin(vU.y*20.94);k*=1.-.05*cy*(1.-smoothstep(.1,.35,fw.y));
       float hs=h21(vec2(s*1.3+bay*7.1+floor(dot(vNormal,vec3(3.,5.,7.))*2.),fl*3.7+1.));bool door=fl<.5&&hs>.80;
       if(mine)door=false;float w=door?.30:(hs>.6||mine?.30:.21),y0=door?.05:.95,y1=door?2.45:2.45;
       float wx=1.-smoothstep(w-fw.x,w+fw.x,abs(q-.5)),wy=smoothstep(y0-fw.y,y0+fw.y,v)*(1.-smoothstep(y1-fw.y,y1+fw.y,v));
       float ok=step(.01,vU.x+step(.5,abs(vU.x))*1.)*step(-.01,vU.y)*step(.05,fract(vU.x)+floor(abs(vU.x)));
       float fr=(1.-smoothstep(w+.045-fw.x,w+.045+fw.x,abs(q-.5)))*smoothstep(y0-.16-fw.y,y0-.16+fw.y,v)*(1.-smoothstep(y1+.16-fw.y,y1+.16+fw.y,v));
       float g=wx*wy*(c==6?.8:1.);if(vU.y<0.||vU.x<.02&&fw.x<.0001)g=0.;fr=vU.y<0.?0.:fr;
       k=mix(k,k*1.13,fr);vec3 gls=mix(vec3(.09,.12,.15),uSky*.42,.35+.25*h21(vec2(bay,fl+s)));k=mix(k,c==6?vec3(.10):gls,g);
       k*=vU.y<.35?.86:1.;lit=c==6?0.:g*step(h21(vec2(s*3.1+bay*1.9,fl*5.3+2.)),.46*uWin);
     }else if(c==1){k=mix(vec3(.50,.185,.095),vec3(.62,.27,.15),r2);float t=sin(vU.y*17.),q=sin(vU.x*21.);k*=1.+(.10*t+.05*q)*(1.-smoothstep(.12,.4,max(fw.x,fw.y)));k*=.92+.16*vn(vU*.7+s);ao0=1.;}
     else if(c==2){k=vec3(.68,.64,.56)*(.93+.14*vn(vW.xz*.5));ao0=.92;}
     else if(c==3){k=stone*1.08;ao0=1.;}
     else if(c==4){vec2 q=abs(fract(vU*vec2(1.,1.02))-.5);float l=smoothstep(.46-fw.x,.47+fw.x,max(q.x,q.y));k=mix(vec3(.020,.045,.11),vec3(.30,.34,.40),l*.6);k=mix(k,uSky*.6,.12);ao0=1.;}
     else if(c==5){k=vec3(.90,.90,.88);ao0=1.;}
     else if(c==9){k=vec3(.27,.13,.06);}
     else if(c==8){vec2 q=abs(fract(vec2(vU.x/1.35,vU.y/2.62))-.5);float l=smoothstep(.455-fw.x,.47+fw.x,q.x);k=mix(mix(vec3(.05,.08,.10),uSky*.5,.45),vec3(.10,.10,.10),l);lit=(1.-l)*uWin*.85;ao0=1.;}
     else k=vec3(.6);
     diffuseColor.rgb=k;`,fe:"{totalEmissiveRadiance+=lit*mix(vec3(1.7,.92,.36),vec3(1.6,1.15,.66),h21(vec2(vH,floor(vU.x))))*1.15;float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4)*exp(-vUp*.22);}"}),o=this.houseM=new ve(e("h",1),a);o.castShadow=o.receiveShadow=!0,o.customDepthMaterial=this.depth(null,"attribute float aB;"+i,"if(uGrow<1.)transformed.y=mix(aB-1.,position.y,gr_(position.x));","houseD"),this.scene.add(o);let l=wn(new vi,{key:"fence",vp:i,vb:"if(uGrow<1.)transformed.y-=1.9*(1.-min(1.,gr_(position.x)));",fc:"diffuseColor.rgb=vec3(.80,.73,.60)*(.94+.12*vn(vW.xz*.6));ao0=.5+.5*aoAt(vW.xz);",fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4);}"}),c=this.fenceM=new ve(e("w",0),l);c.castShadow=c.receiveShadow=!0,this.scene.add(c)}trees(){let t=this.b,e=t.tx.length/2,i=this.hi,s=[[],[],[]];for(let f=0;f<e;f++)s[t.tr[4*f+2]].push(f);let r=f=>{let u=[],h=[],d=[],p=[],v=(m,b)=>{let y=u.length/3;for(let S=0;S<=5;S++){let M=S/5*6.2832;for(let x of[0,b])u.push(Math.cos(M)*m*(x?.7:1),x,Math.sin(M)*m*(x?.7:1)),h.push(Math.cos(M),0,Math.sin(M)),d.push(0)}for(let S=0;S<5;S++){let M=y+2*S;p.push(M,M+1,M+2,M+1,M+3,M+2)}},g=(m,b,_,y,S,M,x,w)=>{let I=new ro(1,x),A=I.attributes.position,L=new Map;for(let C=0;C<A.count;C++){let P=A.getX(C),N=A.getY(C),H=A.getZ(C),O=P.toFixed(3)+N.toFixed(3)+H.toFixed(3),B=L.get(O);if(B===void 0){B=u.length/3,L.set(O,B);let X=1+.13*Math.sin(P*5.1+w)*Math.cos(H*4.3+w*2)+.09*Math.sin(N*6+w);u.push(m+P*y*X,b+N*S*X,_+H*M*X);let W=Math.hypot(P/y,N/S,H/M);h.push(P/y/W,N/S/W,H/M/W),d.push(1)}p.push(B)}};if(f===0)v(.16,.42),g(0,.64,0,.96,.36,.96,i?1:0,1);else if(f===1)v(.12,.4),g(.06,.62,0,.84,.37,.84,i?1:0,3),i&&g(-.34,.5,.3,.5,.24,.5,0,5);else{let m=i?8:5,b=[[0,.06],[.62,.1],[.95,.24],[.88,.45],[.6,.7],[.28,.9],[0,1.02]],_=u.length/3;v(.16,.12);let y=u.length/3;for(let S=0;S<b.length;S++)for(let M=0;M<=m;M++){let x=M/m*6.2832,w=b[S][0]*(1+.08*Math.sin(M*2.4+S*1.7));u.push(Math.cos(x)*w,b[S][1],Math.sin(x)*w),h.push(Math.cos(x)*.93,.36*(S<2?-1:1),Math.sin(x)*.93),d.push(1)}for(let S=0;S<b.length-1;S++)for(let M=0;M<m;M++){let x=y+S*(m+1)+M;p.push(x,x+m+1,x+1,x+1,x+m+1,x+m+2)}}return[u,h,d,p]},a="attribute float aK;attribute vec4 iP;attribute vec2 iS;varying float vK,vY;flat varying float vSe;uniform float uTime,uWalk;uniform float uGrow;float tg_(float x){float t=clamp(uGrow*2.1-.35-(x+800.)/1780.,0.,1.);return t*t*(3.-2.*t);}",o="{float a_=iP.w*.3927,c_=cos(a_),s_=sin(a_);vec3 n_=vec3(objectNormal.x/iS.x,objectNormal.y/iS.y,objectNormal.z/iS.x);objectNormal=normalize(vec3(n_.x*c_-n_.z*s_,n_.y,n_.x*s_+n_.z*c_));}",l="{float a_=iP.w*.3927,c_=cos(a_),s_=sin(a_),g_=uGrow<1.?tg_(iP.x):1.;vec3 q_=vec3(position.x*iS.x,position.y*iS.y,position.z*iS.x)*g_;float w_=sin(uTime*1.3+iP.x*.05+iP.w)*.018*position.y*position.y*iS.y;transformed=vec3(q_.x*c_-q_.z*s_+iP.x+w_,q_.y+iP.y-.15,q_.x*s_+q_.z*c_+iP.z+w_*.6);}",c=[[".235,.285,.125",".33,.36,.19"],[".115,.225,.055",".21,.32,.085"],[".055,.135,.050",".10,.19,.065"]];this.treeMs=[],this.treeMats=[];for(let f=0;f<3;f++){let[u,h,d,p]=r(f),v=wn(new vi,{key:"tree"+f,vp:a,vn:o,vb:l+"vK=aK;vY=position.y;vSe=iP.w;",fp:"varying float vK,vY;flat varying float vSe;",fc:`float r=h21(vec2(vSe,3.1));vec3 f=mix(vec3(${c[f][0]}),vec3(${c[f][1]}),r);f*=.80+.42*smoothstep(.25,1.,vY)+.16*(vn(vW.xz*1.7+vW.y)-.5);diffuseColor.rgb=mix(vec3(.16,.10,.06),f,step(.5,vK));ao0=mix(.42,1.,smoothstep(.2,.8,vY))*mix(.75,1.,aoAt(vW.xz));`,fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.2,.85,.45)*(1.1-vY*.6);}"}),g=this.depth(null,a.replace("varying float vK,vY;flat varying float vSe;",""),l,"treeD");this.treeMats[f]=v;let m=new Map;for(let b of s[f]){let _=Math.floor((ui(t.tx[2*b])+ch)/164);(m.get(_)||m.set(_,[]).get(_)).push(b)}for(let b of m.values()){let _=new vn;_.setAttribute("position",new Nt(u,3)),_.setAttribute("normal",new Nt(h,3)),_.setAttribute("aK",new Nt(d,1)),_.setIndex(p);let y=new Float32Array(b.length*4),S=new Float32Array(b.length*2),M=1e9,x=-1e9,w=1e9,I=-1e9;b.forEach((L,C)=>{let P=ui(t.tx[2*L]),N=_i(t.tx[2*L+1]);y.set([P,this.g.at(P,N),N,t.tr[4*L+3]&15|0],4*C),y[4*C+3]=t.tr[4*L+3]/16,S[2*C]=t.tr[4*L]/20,S[2*C+1]=t.tr[4*L+1]/10,M=Math.min(M,P),x=Math.max(x,P),w=Math.min(w,N),I=Math.max(I,N)}),_.setAttribute("iP",new gi(y,4)),_.setAttribute("iS",new gi(S,2)),_.instanceCount=b.length,_.boundingSphere=new nn(new Lo((M+x)/2,22,(w+I)/2),Math.hypot(x-M,I-w)/2+45);let A=new ve(_,v);A.castShadow=A.receiveShadow=!0,A.customDepthMaterial=g,this.scene.add(A),this.treeMs.push(A)}}}lamps(){let t=this.b,e=t.la.length,i=new vn,s=new to(.07,.12,6.4,5,1,!0).translate(0,3.2,0),r=new Bn(1.7,.1,.1).translate(.85,6.35,0),a=new Bn(.75,.12,.3).translate(1.6,6.28,0),o=[],l=[],c=[],f=[];[[s,0],[r,0],[a,1]].forEach(([b,_])=>{let y=o.length/3;o.push(...b.attributes.position.array),l.push(...b.attributes.normal.array);for(let S=0;S<b.attributes.position.count;S++)c.push(_);for(let S of b.index.array)f.push(S+y)}),i.setAttribute("position",new Nt(o,3)),i.setAttribute("normal",new Nt(l,3)),i.setAttribute("aK",new Nt(c,1)),i.setIndex(f);let u=new Float32Array(e*4),h=new Float32Array(e*3);for(let b=0;b<e;b++){let _=ui(t.lx[2*b]),y=_i(t.lx[2*b+1]),S=t.la[b]/255*6.28319;u.set([_,this.g.at(_,y),y,S],4*b),h.set([_+Math.cos(S)*1.6,u[4*b+1]+6.2,y+Math.sin(S)*1.6],3*b)}i.setAttribute("iP",new gi(u,4)),i.instanceCount=e;let d=wn(new vi,{key:"lamp",vp:"attribute float aK;attribute vec4 iP;varying float vK;",vn:"{float c_=cos(iP.w),s_=sin(iP.w);objectNormal=vec3(objectNormal.x*c_-objectNormal.z*s_,objectNormal.y,objectNormal.x*s_+objectNormal.z*c_);}",vb:"{float c_=cos(iP.w),s_=sin(iP.w);transformed=vec3(position.x*c_-position.z*s_+iP.x,position.y+iP.y,position.x*s_+position.z*c_+iP.z);vK=aK;}",fp:"varying float vK;",fc:"diffuseColor.rgb=mix(vec3(.23,.25,.25),vec3(.85,.82,.74),vK);",fe:"totalEmissiveRadiance+=vK*uLamp*vec3(3.,2.1,1.1);"}),p=new ve(i,d);p.frustumCulled=!1,p.castShadow=!1,this.scene.add(p),this.lampM=p;let v=new we;v.setAttribute("position",new Oe(h,3));let g=new qe({transparent:!0,depthWrite:!1,blending:sa,uniforms:{uLamp:Et.uLamp,uPx:ie(1)},vertexShader:"uniform float uPx;varying float a;void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;float s=uPx*15./-v.z;gl_PointSize=clamp(s,2.4,64.);a=min(1.,s/2.4+.25);}",fragmentShader:"uniform float uLamp;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=pow(max(0.,1.-d),2.2);gl_FragColor=vec4(vec3(1.,.74,.40)*g*uLamp*a*1.05,1.);}"}),m=this.glow=new Ka(v,g);m.frustumCulled=!1,m.renderOrder=6,this.scene.add(m)}carGeo(){let t=(l,c,f,u,h,d,p,v=1)=>{let g=new Bn(l,c,f),m=g.attributes.position;for(let b=0;b<m.count;b++)m.getY(b)>0&&(m.setX(b,m.getX(b)*v),m.setZ(b,m.getZ(b)*(v<1?.88:1)));return g.translate(u,h,d),g.computeVertexNormals(),[g,p]},e=[t(4.3,.72,1.8,0,.72,0,0),t(2.5,.62,1.62,-.15,1.36,0,1,.74),t(.08,.18,1.5,2.16,.82,0,2),t(.08,.18,1.5,-2.16,.86,0,3),t(.7,.62,1.86,1.35,.33,0,4),t(.7,.62,1.86,-1.35,.33,0,4)],i=[],s=[],r=[],a=[];for(let[l,c]of e){let f=i.length/3;i.push(...l.attributes.position.array),s.push(...l.attributes.normal.array);for(let u=0;u<l.attributes.position.count;u++)r.push(c);for(let u of l.index.array)a.push(u+f)}let o=new vn;return o.setAttribute("position",new Nt(i,3)),o.setAttribute("normal",new Nt(s,3)),o.setAttribute("aK",new Nt(r,1)),o.setIndex(a),o}cars(){let t=this.b,e=t.ca.length/2,i=this.meta.routes,s=0;this.routes=i.map(b=>{let _=new Float32Array(b*2);for(let y=0;y<b;y++)_[2*y]=ui(t.rx[2*(s+y)]),_[2*y+1]=_i(t.rx[2*(s+y)+1]);return s+=b,_});let r=this.mv=[];this.routes.forEach((b,_)=>{for(let y=0;y<(this.hi?4:3);y++)r.push({r:b,L:b.length/2-1,t:(y+.31*_)/(this.hi?4:3)%1*(b.length/2-1),v:(y%2?1:-1)*(.95+.35*((_*7+y*3)%5)/5),c:(_*3+y*5)%7})});let a=e+r.length,o=this.carGeo(),l=this.carA=new Float32Array(a*4),c=new Float32Array(a*3);for(let b=0;b<e;b++){let _=ui(t.cx[2*b]),y=_i(t.cx[2*b+1]);l.set([_,this.g.at(_,y),y,t.ca[2*b]/255*6.28319],4*b),c.set([t.ca[2*b+1],0,0],3*b)}r.forEach((b,_)=>{c.set([b.c,1,0],3*(e+_))}),this.carN=e,this.carP=new gi(l,4),this.carP.setUsage(To),this.carB=new gi(c,3),o.setAttribute("iP",this.carP),o.setAttribute("iB",this.carB),o.instanceCount=a;let f="attribute float aK;attribute vec4 iP;attribute vec3 iB;varying float vK;flat varying vec3 vB;",u="{float c_=cos(iP.w),s_=sin(iP.w);objectNormal=vec3(objectNormal.x*c_-objectNormal.z*s_,objectNormal.y,objectNormal.x*s_+objectNormal.z*c_);}",h="{float c_=cos(iP.w),s_=sin(iP.w);vec3 q_=position;q_.y+=q_.x*iB.z;transformed=vec3(q_.x*c_-q_.z*s_+iP.x,q_.y+iP.y,q_.x*s_+q_.z*c_+iP.z);}",d=wn(new vi,{key:"car",vp:f,vn:u,vb:h+"vK=aK;vB=iB;",fp:"varying float vK;flat varying vec3 vB;",fc:"float q=vB.x;vec3 k=q<1.5?vec3(.86):(q<2.5?vec3(.55,.56,.58):(q<3.5?vec3(.06):(q<4.5?vec3(.40,.05,.04):(q<5.5?vec3(.06,.13,.28):vec3(.62,.56,.45)))));diffuseColor.rgb=vK<.5?k:(vK<1.5?vec3(.05,.07,.09):(vK<2.5?vec3(.9):(vK<3.5?vec3(.35,.02,.02):vec3(.03))));ao0=.9;",fe:"if(vB.y>.5){if(vK>1.5&&vK<2.5)totalEmissiveRadiance+=vec3(3.,2.7,2.1)*uNight;if(vK>2.5&&vK<3.5)totalEmissiveRadiance+=vec3(2.2,.08,.04)*uNight;}{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4)*.7;}"}),p=this.carM=new ve(o,d);p.frustumCulled=!1,p.castShadow=!0,p.customDepthMaterial=this.depth(null,f.replace("varying float vK;flat varying vec3 vB;",""),h,"carD"),this.scene.add(p);let v=new vn;v.setAttribute("position",new Nt([2,.35,-1.1,17,.35,-4.6,17,.35,4.6,2,.35,1.1],3)),v.setIndex([0,2,1,0,3,2]),v.instanceCount=r.length,this.beam=new gi(new Float32Array(r.length*4),4),this.beam.setUsage(To),this.beamS=new gi(new Float32Array(r.length),1),this.beamS.setUsage(To),v.setAttribute("iP",this.beam),v.setAttribute("iZ",this.beamS);let g=new qe({transparent:!0,depthWrite:!1,blending:sa,side:Ze,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{uNight:Et.uNight},vertexShader:"attribute vec4 iP;attribute float iZ;varying vec2 q;void main(){float c=cos(iP.w),s=sin(iP.w);vec3 p=position;q=vec2((p.x-2.)/15.,p.z/(1.1+3.5*(p.x-2.)/15.));p.y+=p.x*iZ;vec3 w=vec3(p.x*c-p.z*s+iP.x,p.y+iP.y,p.x*s+p.z*c+iP.z);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:"uniform float uNight;varying vec2 q;void main(){float a=pow(1.-q.x,1.6)*(1.-q.y*q.y)*uNight*.42;gl_FragColor=vec4(vec3(1.,.93,.76)*a,1.);}"}),m=this.beamM=new ve(v,g);m.frustumCulled=!1,m.renderOrder=5,this.scene.add(m),this.moveCars(0)}moveCars(t){let e=this.carA,i=this.carN;this.mv.forEach((s,r)=>{s.t+=s.v*t*8.2/6,s.t>s.L-.01&&(s.t=0),s.t<0&&(s.t=s.L-.02);let a=Math.floor(s.t),o=s.t-a,l=s.r,c=l[2*a],f=l[2*a+1],u=l[2*a+2],h=l[2*a+3],d=u-c,p=h-f,v=Math.hypot(d,p)||1;d/=v,p/=v,s.v<0&&(d=-d,p=-p);let g=c+(u-c)*o-p*1.9,m=f+(h-f)*o+d*1.9,b=this.g.at(g,m),_=(this.g.at(g+d*3,m+p*3)-this.g.at(g-d*3,m-p*3))/6,y=Math.atan2(p,d);(s.a===void 0||t===0)&&(s.a=y);let S=(y-s.a+9.42478)%6.28319-3.14159;s.a+=S*Math.min(1,t*5);let M=Math.min(s.t,s.L-s.t),x=M<1.2?-60:0,w=4*(i+r);e[w]=g,e[w+1]=b+x,e[w+2]=m,e[w+3]=s.a,this.carB.array[3*(i+r)+2]=_,this.beam.array.set([g,b+x,m,s.a],4*r),this.beamS.array[r]=_}),this.carP.needsUpdate=!0,this.carB.needsUpdate=!0,this.beam.needsUpdate=!0,this.beamS.needsUpdate=!0}labels(){let t=this.meta.plots,e=this.tid,i=e.length,s=256,r=192,a=2048,o=8,l=Math.ceil(i/o),c=document.createElement("canvas");c.width=a,c.height=l*r;let f=c.getContext("2d");f.textAlign="center",f.fillStyle="#fff",e.forEach((b,_)=>{let y=_%o*s+s/2,S=Math.floor(_/o)*r;f.font='600 108px "Lexend Variable",sans-serif',f.textBaseline="alphabetic",f.fillText(b,y,S+102),f.font='400 52px "Lexend Variable",sans-serif',t[b].a&&f.fillText(t[b].a+" m\xB2",y,S+166)});let u=new Ts(c);u.anisotropy=8,u.flipY=!1,u.colorSpace=ri;let h=new vn;h.setAttribute("position",new Nt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,2,1,0,3,2]);let d=new Float32Array(i*4),p=new Float32Array(i*4);e.forEach((b,_)=>{let y=t[b],[S,M]=y.c,x=6,w=(this.g.at(S+x,M)-this.g.at(S-x,M))/(2*x),I=(this.g.at(S,M+x)-this.g.at(S,M-x))/(2*x);d.set([S,this.g.at(S,M),M,Math.min(11.5,y.R*1.02)],4*_),p.set([w,I,_%o,Math.floor(_/o)],4*_)}),h.setAttribute("iP",new gi(d,4)),h.setAttribute("iS",new gi(p,4)),h.instanceCount=i;let v=this.ex=e.map(b=>{let _=t[b].r,[y,S]=t[b].c,M=0,x=1,w=0;for(let A=0;A<_.length;A+=2){let L=(A+2)%_.length,C=_[L]-_[A],P=_[L+1]-_[A+1],N=Math.hypot(C,P);N>M&&(M=N,x=C/N,w=P/N)}let I=(A,L)=>{let C=1e9;for(let P=0;P<_.length;P+=2){let N=(P+2)%_.length,H=_[P]-y,O=_[P+1]-S,B=_[N]-_[P],X=_[N+1]-_[P+1],W=A*X-L*B;if(Math.abs(W)<1e-9)continue;let J=(H*X-O*B)/W,ot=(H*L-O*A)/W;J>0&&ot>=0&&ot<=1&&(C=Math.min(C,J))}return C>1e8?10:C};return[x,w,Math.min(I(x,w),I(-x,-w)),Math.min(I(-w,x),I(w,-x))]});h.setAttribute("iE",new gi(new Float32Array(v.flat()),4));let g=new qe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-20,uniforms:{uT:ie(u),uAz:Et.uAz,uLab:Et.uLab,uArea:Et.uArea,uTile:this.tU.uTile,uGrid:ie(new Wt(1/o,1/l)),uNight:Et.uNight,uSel:this.selU=ie(new Wt(-1,1)),uK:this.selK=ie(0),uUp:this.upU=ie(.35),uNear:Et.uNear,uTall:Et.uTall,...uh()},vertexShader:`attribute vec4 iP,iS,iE;uniform vec2 uAz,uGrid;uniform sampler2D uTile;uniform float uArea,uK,uUp,uNear,uTall;uniform vec2 uSel;varying vec2 q;varying vec2 l;flat varying vec4 st;
      void main(){st=texelFetch(uTile,ivec2(gl_InstanceID,0),0);l=position.xy;float z=iP.w*(abs(float(gl_InstanceID)-uSel.x)<.5?mix(1.,uSel.y,uK):1.);vec2 o=position.xy*vec2(z,z*.75);o.y+=z*.18*(1.-uArea);{float c_=abs(dot(uAz.yx,iE.xy)),s_=abs(uAz.y*iE.y-uAz.x*iE.x);o.y*=clamp(min(iE.z/max(c_,.001),iE.w/max(s_,.001))*.94/(.75*max(z,.01)),1.,uTall);}vec2 w=vec2(o.x*uAz.x+o.y*uAz.y,-o.x*uAz.y+o.y*uAz.x);q=(vec2(position.x,position.y)*.5+.5+iS.zw)*uGrid;
      vec3 p=vec3(iP.x+w.x,iP.y+w.x*iS.x+w.y*iS.y+st.r+uUp,iP.z+w.y);{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}`,fragmentShader:fa+"uniform sampler2D uT;uniform float uLab,uArea,uNight;varying vec2 q;varying vec2 l;flat varying vec4 st;void main(){float a=texture2D(uT,q).a;a*=l.y>.14?uArea:1.;a*=uLab*smoothstep(.05,.5,st.a)*seen();if(a<.01)discard;gl_FragColor=vec4(vec3(1.),a*mix(.82,1.,st.g));}"}),m=this.labM=new ve(h,g);m.frustumCulled=!1,m.renderOrder=4,m.layers.set(1),m.layers.enable(2),this.scene.add(m)}relabel(t){let e=this.meta.plots,i=this.labM.geometry,s=i.attributes.iP,r=i.attributes.iS;this.tid.forEach((a,o)=>{let[l,c]=e[a].c,f=6,u=Math.min(11.5,e[a].R*1.02),h=t&&t[a];h&&h.length>2&&(l=h[2],c=h[3],u*=h[4]),t&&(!h||h[0]<.1)&&(u=0),s.setXYZW(o,l,this.g.at(l,c),c,u);{let p=this.ex[o],v=i.attributes.iE,g=h&&h.length>2?e[a].R*h[4]:0;v.setXYZW(o,p[0],p[1],g||p[2],g||p[3]),v.needsUpdate=!0}let d=p=>Math.max(-.4,Math.min(.4,p));r.setX(o,d((this.g.at(l+f,c)-this.g.at(l-f,c))/(2*f))),r.setY(o,d((this.g.at(l,c+f)-this.g.at(l,c-f))/(2*f)))}),s.needsUpdate=r.needsUpdate=!0}drawn(t){for(let e of[this.groundM,this.slabM,this.tableMesh,this.tileM,this.houseM,this.fenceM,this.lampM,this.glow,this.carM,this.beamM,this.compG,this.farM,...this.treeMs])e&&(t||e!==this.farM)&&(e.visible=t);t&&this.farM&&(this.farM.visible=!1),this.isDrawn=t,this.dirtyShadow=!0}pickSetup(){let t=this.pickG=new di;t.visible=!1,this.scene.add(t);let e=this.pU={uK:ie(0),uC:ie(an("#ffffff")),uNight:Et.uNight,uH:ie(7),uTime:Et.uTime,uNear:Et.uNear,...uh()};this.lineMat=new qe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-30,uniforms:e,vertexShader:"uniform float uNear;void main(){vec3 p=position;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}",fragmentShader:fa+"uniform float uK;void main(){gl_FragColor=vec4(1.,1.,1.,uK*mix(.34,1.,seen()));}"}),this.curMat=new qe({transparent:!0,depthWrite:!1,side:Ze,uniforms:e,vertexShader:"attribute float aT;varying float t;uniform float uH,uK,uNear;void main(){t=aT;vec3 p=position;p.y+=aT*uH*uK;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}",fragmentShader:fa+"uniform float uK,uNight;varying float t;void main(){float a=pow(1.-t,2.4);vec3 c=mix(vec3(.10,.72,.38),vec3(.55,1.,.78),uNight);gl_FragColor=vec4(mix(vec3(1.),c,smoothstep(.0,.12,t)),a*uK*mix(.62,.72,uNight)*seen());}"});let i=this.dimC=document.createElement("canvas");i.width=1024,i.height=512,this.dimT=new Ts(i),this.dimT.flipY=!1,this.dimT.anisotropy=8,this.dimT.colorSpace=ri,this.dimMat=new qe({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-10,polygonOffsetUnits:-40,uniforms:{...e,uT:ie(this.dimT),uAz:Et.uAz},vertexShader:"attribute vec2 aD,aQ,aUV;attribute float aY;uniform vec2 uAz;uniform float uNear;varying vec2 q;void main(){float s=dot(aD,vec2(uAz.x,-uAz.y))<-.02?-1.:1.;vec2 e=aD*s,n=vec2(e.y,-e.x);vec2 w=e*aQ.x-n*aQ.y;vec3 p=vec3(position.x+w.x,position.y+aY,position.z+w.y);q=aUV;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}",fragmentShader:fa+"uniform sampler2D uT;uniform float uK;varying vec2 q;void main(){vec4 t=texture2D(uT,q);if(t.a<.01)discard;gl_FragColor=vec4(t.rgb,t.a*uK*seen());}"})}pick(t){let e=this.pickG;for(let _ of[...e.children])e.remove(_),_.geometry.dispose();if(e.visible=!!t,this.selU.value.x=-1,!t)return;let i=this.meta.plots[t],s=i.r,r=s.length/2,a=this.g,o=[],l=[],c=[],f=[],u=[],h=0;for(let _=0;_<r;_++){let y=(_+1)%r;h+=s[2*_]*s[2*y+1]-s[2*y]*s[2*_+1]}let d=h>0?1:-1;for(let _=0;_<r;_++){let y=(_+1)%r,S=s[2*_],M=s[2*_+1],x=s[2*y],w=s[2*y+1],I=Math.hypot(x-S,w-M),A=Math.max(1,Math.round(I/3)),L=-(w-M)/I*d,C=(x-S)/I*d;for(let P=0;P<A;P++){let N=P/A,H=(P+1)/A,O=[[S+(x-S)*N,M+(w-M)*N],[S+(x-S)*H,M+(w-M)*H]],B=o.length/3,X=c.length/3;for(let W of O){let J=a.at(W[0],W[1]);o.push(W[0]-L*.15,J+.22,W[1]-C*.15,W[0]+L*.42,J+.22,W[1]+C*.42),c.push(W[0],J,W[1],W[0],J,W[1]),f.push(0,1)}l.push(B,B+1,B+2,B+1,B+3,B+2),u.push(X,X+1,X+2,X+1,X+3,X+2)}}let p=new we;p.setAttribute("position",new Nt(o,3)),p.setIndex(d>0?l:l.reverse()),this.lineMat.side=Ze;let v=new ve(p,this.lineMat);v.renderOrder=5;let g=new we;g.setAttribute("position",new Nt(c,3)),g.setAttribute("aT",new Nt(f,1)),g.setIndex(u);let m=new ve(g,this.curMat);m.renderOrder=7,Et.uNear.value>0?this.tid.includes(t)?(p.dispose(),g.dispose()):(e.add(v),g.dispose()):e.add(v,m);{let _=Math.min(11.5,i.R*1.02);this.selU.value.set(this.tid.indexOf(t),Math.min(1,Math.max(.6,(i.R-4.2)/(_*.84)))),this.selK=this.pU.uK}this.labM.material.uniforms.uK=this.pU.uK;let b=i.s||[];if(b.length){let _=this.dimC.getContext("2d");_.clearRect(0,0,1024,512),_.textAlign="center",_.textBaseline="middle",_.font='600 62px "Lexend Variable",sans-serif';let y=[],S=[],M=[],x=[],w=[],I=[],A=4,L=128,C=256;b.slice(0,16).forEach((H,O)=>{let B=(H[1]?"":"\u2248")+(H[1]?String(H[0]):H[0].toFixed(1)),X=O%A*C,W=Math.floor(O/A)*L;_.lineWidth=16,_.lineJoin="round",_.strokeStyle="rgba(6,40,24,.78)",_.strokeText(B,X+C/2,W+L/2+4),_.fillStyle="#fff",_.fillText(B,X+C/2,W+L/2+4);let J=Math.cos(H[4]),ot=Math.sin(H[4]),dt=-ot,qt=J,tt=H[2]+dt*2,ft=H[3]+qt*2,At=!1;for(let pe=0,Yt=r-1;pe<r;Yt=pe++){let rt=s[2*pe],lt=s[2*pe+1],vt=s[2*Yt],yt=s[2*Yt+1];lt>ft!=yt>ft&&tt<(vt-rt)*(ft-lt)/(yt-lt)+rt&&(At=!At)}At||(dt=-dt,qt=-qt);let Dt=Math.hypot(H[7]-H[5],H[8]-H[6]),mt=Math.min(3.7,Math.max(1.5,Dt*.42)),jt=mt*.5+.75,Le=H[2]+dt*jt,Bt=H[3]+qt*jt,de=y.length/3;for(let[pe,Yt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){y.push(Le,a.at(Le,Bt),Bt);let rt=1.5,lt=(a.at(Le+rt,Bt)-a.at(Le-rt,Bt))/(2*rt),vt=(a.at(Le,Bt+rt)-a.at(Le,Bt-rt))/(2*rt);S.push(J,ot),M.push(pe*mt,Yt*mt*.5),x.push((X+(pe+1)/2*C)/1024,(W+(Yt+1)/2*L)/512),w.push(.45+Math.abs(lt)*mt*.6+Math.abs(vt)*mt*.6)}I.push(de,de+2,de+1,de,de+3,de+2)}),this.dimT.needsUpdate=!0;let P=new we;P.setAttribute("position",new Nt(y,3)),P.setAttribute("aD",new Nt(S,2)),P.setAttribute("aQ",new Nt(M,2)),P.setAttribute("aUV",new Nt(x,2)),P.setAttribute("aY",new Nt(w,1)),P.setIndex(I),this.dimMat.side=Ze;let N=this.dimM=new ve(P,this.dimMat);N.renderOrder=8,N.frustumCulled=!1,e.add(N)}else this.dimM=null;for(let _ of e.children)_.layers.set(1),_.layers.enable(2)}compass(t){let e=this.compG||(this.compG=new di);for(let l of[...e.children])e.remove(l),l.geometry.dispose();this.scene.add(e);let i=905,s=-20.6,r=[];for(let l=0;l<240;l++){let c=l/240*6.28319,f=(l+1)/240*6.28319;r.push(Math.cos(c)*i,s,Math.sin(c)*i,Math.cos(f)*i,s,Math.sin(f)*i)}for(let l=0;l<72;l++){let c=Ds(l*5,0),f=l%18===0?0:l%3===0?26:13;f&&r.push(c[0]*i,s,c[2]*i,c[0]*(i+f),s,c[2]*(i+f))}let a=new we;a.setAttribute("position",new Nt(r,3)),this.compL=this.compL||new ir({transparent:!0,opacity:.3,depthWrite:!1});let o=new ja(a,this.compL);o.renderOrder=-4,e.add(o),t.forEach((l,c)=>{let f=document.createElement("canvas");f.width=f.height=128;let u=f.getContext("2d");u.font="500 "+(l.length>1?46:84)+'px "Readex Pro Variable","Lexend Variable",sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillStyle="#fff",u.fillText(l,64,70);let h=new Ts(f),d=new qe({transparent:!0,depthWrite:!1,uniforms:{uT:ie(h),uAz:Et.uAz,uC:this.compC||(this.compC=ie(an("#123")))},vertexShader:"uniform vec2 uAz;varying vec2 q;void main(){q=position.xy*.5+.5;q.y=1.-q.y;vec2 o=vec2(position.x,-position.y)*34.;vec2 w=vec2(o.x*uAz.x+o.y*uAz.y,-o.x*uAz.y+o.y*uAz.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(w.x,0.,w.y,1.);}",fragmentShader:`uniform sampler2D uT;uniform vec3 uC;varying vec2 q;void main(){float a=texture2D(uT,vec2(q.x,1.-q.y)).a;gl_FragColor=vec4(uC,a*.62);
#include <colorspace_fragment>
}`}),p=new ve(new As(2,2),d),v=Ds(c*90,0);p.position.set(v[0]*(i+44),s,v[2]*(i+44)),p.frustumCulled=!1,p.renderOrder=-4,d.side=Ze,e.add(p)})}path(t,e,i,s){if(!this.pathL){this.pathL=new Yr(new we,new ir({color:"#e8a13a",transparent:!0,opacity:0,depthWrite:!1})),this.pathL.renderOrder=9,this.pathL.frustumCulled=!1,this.scene.add(this.pathL);let o=document.createElement("canvas");o.width=o.height=128;let l=o.getContext("2d"),c=l.createRadialGradient(64,64,6,64,64,64);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.28,"rgba(255,236,190,1)"),c.addColorStop(.34,"rgba(255,205,120,.55)"),c.addColorStop(1,"rgba(255,190,90,0)"),l.fillStyle=c,l.fillRect(0,0,128,128),this.sunS=new Xa(new Jr({map:new Ts(o),transparent:!0,depthWrite:!1,opacity:0})),this.sunS.scale.setScalar(120),this.sunS.renderOrder=10,this.scene.add(this.sunS)}let r=[],a=620;for(let o=4;o<=21;o+=.2){let l=qn(t,e,i,o);if(l.alt<-1)continue;let c=Ds(l.az,l.alt);r.push(c[0]*a,20+c[1]*a,c[2]*a)}this.pathL.geometry.setAttribute("position",new Nt(r,3)),this.pathL.geometry.attributes.position.needsUpdate=!0}sunMark(t){if(!this.pathL)return;let e=Ds(this.saz,this.alt),i=620;this.sunS.position.set(e[0]*i,20+e[1]*i,e[2]*i),this.sunS.material.opacity=this.alt>-1?t:0,this.pathL.material.opacity=t*.75}farLand(){let t=this.b.fg,e=141,i=111,s=[],r=[];for(let h=0;h<i;h++)for(let d=0;d<e;d++){let p=-1400+20*d,v=-1100+20*h;s.push(p,t[h*e+d]/10-.9,v)}let a=(h,d)=>h>-770&&h<770&&d>-250&&d<250;for(let h=0;h<i-1;h++)for(let d=0;d<e-1;d++){let p=h*e+d;r.push(p,p+e,p+1,p+1,p+e,p+e+1)}let o=new we;o.setAttribute("position",new Nt(s,3)),o.setIndex(r),o.computeVertexNormals();let l=this.b.bd,c=l.length/2,f=wn(new vi,{key:"far",fc:"vec2 p=vW.xz;float a=vn(p*.0105),b2=vn(p*.034+7.),r=vn(p*.21);vec2 cell=floor(p/92.+vec2(vn(p*.02)*.35));float h=h21(cell);vec3 k=h<.3?vec3(.52,.27,.15):(h<.55?vec3(.60,.42,.25):(h<.75?vec3(.42,.40,.22):vec3(.66,.54,.36)));k=mix(k,vec3(.24,.27,.13),smoothstep(.52,.8,r)*.75*step(.25,h));k*=.86+.28*b2;diffuseColor.rgb=k;ao0=1.;"}),u=this.farM=new ve(o,f);u.visible=!1,u.receiveShadow=!0,this.scene.add(u)}setSun(t,e,i,s){let r=qn(t,e,i,s),a=r.alt,o=O_(a);this.alt=a,this.saz=r.az,Ds(r.az,Math.max(a,a>-3?1.2:0),this.sdir.toArray?this._d||(this._d=[0,0,0]):0);let l=this._d,c=this.night=Uf(3.5,-6,a),f=o[2],u=o[1];if(a<-3.2&&(Ds(232,48,l),f=.85*Uf(-3.2,-8,a),u=an("#9fb8ff")),this.sdir.set(...l),this.sun.color.copy(u),this.compL){let d=c>.5?"#ffffff":"#163528";this.compL.color.set(d),this.compC.value.set(d)}this.sun.intensity=f,this.hemi.color.copy(o[3]),this.hemi.groundColor.copy(o[4]),this.hemi.intensity=o[5]*1.12;let h=this.skyM.uniforms;h.uH.value.copy(o[6]),h.uT.value.copy(o[7]),h.uG.value.copy(o[8]),Ds(r.az,a,l),h.uS.value.set(...l),h.uSC.value.copy(o[1]),h.uN.value=c,Et.uNight.value=c,Et.uWin.value=c*(s>=17||s<1?1:s<5.5?.18:.5),Et.uLamp.value=Uf(1.5,-4.5,a),Et.uSky.value.copy(o[7]).lerp(o[6],.5),Et.uFogC.value.copy(o[6]),Et.uCloud.value=a>2?1:0;{let d=Math.min(230,62/Math.max(.16,this.sdir.y)),p=Math.hypot(this.sdir.x,this.sdir.z)||1;this.tabS.value.set(-this.sdir.x/p*d,-this.sdir.z/p*d,a>0?.3:.16)}return this.r.toneMappingExposure=o[9],this.dirtyShadow=!0,r}fitShadow(t,e,i){let s=Math.min(860,Math.max(70,i*.62)),r=this.shadow,a=r.s;(!a||s>a*.98||s<a*.52)&&(a=Math.min(860,s*1.35),r.s=0);let o=a>=850;if(r.s&&!this.dirtyShadow&&!o&&Math.max(Math.abs(t-r.x),Math.abs(e-r.z))<a*.3||r.s&&o&&!this.dirtyShadow)return!1;r.s=a,r.x=o?0:t,r.z=o?0:e;let l=this.sun.shadow.camera,c=1500;l.left=-a,l.right=a,l.top=a*(o?.52:1),l.bottom=-a*(o?.52:1),l.near=10,l.far=c*2,l.updateProjectionMatrix();let f=this.g.at(r.x,r.z);if(this.sun.target.position.set(r.x,o?20:f,r.z),this.sun.position.copy(this.sun.target.position).addScaledVector(this.sdir,c),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld(),o){l.up.set(this.sdir.x*0+0,0,1);let u=new Lo(1,0,0);l.up.crossVectors(this.sdir,u).normalize(),l.up.y<0&&Math.abs(l.up.z)<.1&&l.up.negate()}else l.up.set(0,1,.001);return this.sun.shadow.normalBias=o?1.1:a>200?.55:.22,this.sun.shadow.bias=o?-7e-4:-4e-4,this.r.shadowMap.needsUpdate=!0,this.dirtyShadow=!1,!0}resize(t,e,i){Et.uPx.value=i,this.res.value.set(t*i,e*i),this.r.setPixelRatio(i),this.r.setSize(t,e,!1),this.w=t,this.h=e,this.glow.material.uniforms.uPx.value=e*i*1.1}render(){this.r.info.reset(),this.r.render(this.scene,this.cam)}};var{PI:Fs,sin:Ci,cos:Pi,min:hr,max:ci,hypot:Zi,exp:Do,log:dh,abs:Sn}=Math,Fi=(n,t,e)=>n<t?t:n>e?e:n,m0=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2,B_=n=>1-(1-n)**3,kf=n=>(n=(n+Fs)%(2*Fs),n<0?n+Fs:n-Fs),ph=class{constructor(t,e,i){this.W=t,this.el=e,this.on=i,this.s={x:0,z:10,D:1900,a:0,p:.7,f:30},this.in={l:0,r:0,t:0,b:0},this.ins={...this.in},this.v={x:0,z:0,a:0,p:0},this.k=0,this.st=null,this.home=null,this.tw=null,this.pt=new Map,this.ray=new go,this.idle=0,this.spin=!1,this.q0=new pi,this.q1=new pi,this.p1=new V,this.m=new Ae,this.bind()}limits(){let t=this.s;t.D=Fi(t.D,this.minD||46,this.maxD||3400),t.p=Fi(t.p,.16,1.5),t.x=Fi(t.x,-780,780),t.z=Fi(t.z,-270,280)}fit(t,e,i,s,r=14){let a=this.W,o=a.w,l=a.h,c=ci(160,o-this.in.l-this.in.r),f=ci(160,l-this.in.t-this.in.b),u=new fi(i,o/l,1,9e3),h=new V,d=0,p=0,v=1;for(let b of s)d+=b[0]/s.length,p+=b[2]/s.length;for(let b of s)v=ci(v,Zi(b[0]-d,b[2]-p));let g=v/Math.tan(i*Fs/360)*1.5*ci(1,l/o),m=(b,_,y)=>{let S=a.g.at(b,_);u.position.set(b+y*Pi(e)*Ci(t),S+y*Ci(e),_+y*Pi(e)*Pi(t)),u.lookAt(b,S,_),u.updateMatrixWorld(),u.updateProjectionMatrix();let M=9,x=-9,w=9,I=-9;for(let A of s)h.set(A[0],A[1],A[2]).project(u),M=hr(M,h.x),x=ci(x,h.x),w=hr(w,h.y),I=ci(I,h.y);return[M,x,w,I]};for(let b=0;b<r;b++){let _=m(d,p,g),y=(_[1]-_[0])*o/2/c,S=(_[3]-_[2])*l/2/f,M=(_[0]+_[1])/2,x=(_[2]+_[3])/2;g*=Fi(ci(y,S)**.9,.62,1.6);let w=g*Math.tan(i*Fs/360),I=M*w*o/l,A=x*w/ci(.35,Ci(e));d+=I*Pi(t)-A*Ci(t),p+=-I*Ci(t)-A*Pi(t)}return{x:d,z:p,D:g,a:t,p:e,f:i}}whole(t){let e=this.W.b.bd,i=e.length/2,s=[];for(let r=0;r<i;r+=6){let a=e[2*r]/39.9-820,o=e[2*r+1]/39.9-320;s.push([a,this.W.g.at(a,o)+4,o],[a,-20,o])}return this.fit(t,this.home.p,this.home.f,s,14)}setHome(){let t=this.W.b.bd,e=t.length/2,i=[];if(this.pts)for(let[c,f]of this.pts)i.push([c,this.W.g.at(c,f),f]);else for(let c=0;c<e;c+=6){let f=t[2*c]/39.9-820,u=t[2*c+1]/39.9-320;i.push([f,this.W.g.at(f,u)+4,u],[f,-20,u])}let s=this.W.w-this.in.l-this.in.r,r=this.W.h-this.in.t-this.in.b,a=s/r;this.port=a<1.02;let o=this.pts&&a>.8&&a<1.4?{r:[-.34,1.75],p:.84,f:34}:this.port?{r:[1.1,1.75],p:.84,f:36}:{r:[-.34,-.1],p:.74,f:30},l=null;for(let c=o.r[0];c<=o.r[1]+.001;c+=.055){let f=this.fit(c,o.p,o.f,i,7);f.c=f.D*(this.cost?this.cost(f):1),(!l||f.c<l.c)&&(l=f)}return this.home=this.fit(l.a,o.p,o.f,i,16),this.maxD=this.home.D*1.35,this.home}busy(){return!!this.tw}fly(t,{ms:e=1500,flat:i=!1,then:s}={}){if(this.minD&&t.D<this.minD&&(t={...t,D:this.minD}),this.away&&this.away(t,{ms:e,then:s}))return;let r={...this.s},a={...this.s,...t};a.a=r.a+kf(a.a-r.a);let o=Zi(a.x-r.x,a.z-r.z),l=i?0:Fi(dh(1+o/(.9*ci(r.D,a.D)))*.55,0,.5);if(this.v={x:0,z:0,a:0,p:0},this.on.still||e<=0){Object.assign(this.s,a),this.apply(),this.on.move(),s&&s();return}this.tw={f:r,t:a,lift:l,t0:0,ms:e,then:s},this.on.wake()}stand(t,e,i,s,r=2200){this.st={x:t,z:e,e:i,a:s,p:-.03,f:64,te:i},this.kt=1,this.kms=this.on.still?0:r,this.on.wake()}leave(t=1500){this.kt=0,this.kms=this.on.still?0:t,this.on.wake()}step(t){let e=!1,i=this.s,s=this.v;for(let r in this.in){let a=this.in[r]-this.ins[r];Sn(a)>.4?(this.ins[r]+=this.on.still?a:a*(1-Do(-t*9)),e=!0):this.ins[r]=this.in[r]}if(this.tw){let r=this.tw;r.t0+=t*1e3;let a=hr(1,r.t0/r.ms),o=m0(a);for(let l of["x","z","a","p","f"])i[l]=r.f[l]+(r.t[l]-r.f[l])*o;i.D=Do(dh(r.f.D)+(dh(r.t.D)-dh(r.f.D))*o+r.lift*Ci(Fs*o)),e=!0,a>=1&&(this.tw=null,r.then&&r.then())}else if(!this.pt.size)if(Zi(s.x,s.z)>.4||Sn(s.a)>.002||Sn(s.p)>.002){i.x+=s.x*t,i.z+=s.z*t,i.a+=s.a*t,i.p+=s.p*t;let r=Do(-t*4.2);s.x*=r,s.z*=r,s.a*=r,s.p*=r,this.limits(),e=!0}else this.spin&&!this.on.still&&(i.a+=t*.035,e=!0);return this.kt!==void 0&&this.k!==this.kt&&(this.k=this.kms?Fi(this.k+(this.kt>this.k?1:-1)*t*1e3/this.kms,0,1):this.kt,e=!0,this.k===0&&(this.st=null),this.on.stand(this.k)),this.st&&Sn(this.st.te-this.st.e)>.01&&(this.st.e+=(this.st.te-this.st.e)*(1-Do(-t*3.5)),e=!0),e&&this.apply(),e}apply(){let t=this.W,e=t.cam,i=this.s,s=t.g,r=s.at(i.x,i.z);if(e.aspect=t.w/t.h,this.ext){this.ext(e),this.on.move();return}e.position.set(i.x+i.D*Pi(i.p)*Ci(i.a),r+i.D*Ci(i.p),i.z+i.D*Pi(i.p)*Pi(i.a));let a=s.at(Fi(e.position.x,-800,800),Fi(e.position.z,-300,300))+5;e.position.y<a&&(e.position.y=a),e.up.set(0,1,0),e.lookAt(i.x,r,i.z);let o=i.f,l=ci(.6,i.D*.02),c=i.a;if(this.k>0&&this.st){let d=this.st,p=m0(this.k);this.p1.set(d.x,s.at(d.x,d.z)+d.e,d.z),this.q0.copy(e.quaternion),this.m.lookAt(new V(0,0,0),new V(-Ci(d.a)*Pi(d.p),Ci(d.p),-Pi(d.a)*Pi(d.p)),e.up),this.q1.setFromRotationMatrix(this.m),e.position.lerp(this.p1,B_(p)),e.quaternion.copy(this.q0).slerp(this.q1,p),o=i.f+(d.f-i.f)*p,l=l+(.12-l)*p,c=p>.5?d.a:i.a}e.fov=o,e.near=l,e.far=9e3;let f=this.ins,u=(f.r-f.l)/2*(1-this.k),h=(f.b-f.t)/2*(1-this.k*.5);u||h?e.setViewOffset(t.w,t.h,u,h,t.w,t.h):e.clearViewOffset(),e.updateProjectionMatrix(),e.updateMatrixWorld(),Et.uAz.value.set(Pi(c),Ci(c)),Et.uCam.value.copy(e.position),t.skyMesh.position.copy(e.position),this.k>.55&&this.st?t.fitShadow(this.st.x,this.st.z,190):t.fitShadow(i.x,i.z,i.D),this.on.move()}rayAt(t,e){return this.ray.setFromCamera(new Wt(t/this.W.w*2-1,1-e/this.W.h*2),this.W.cam),this.ray.ray}plane(t,e,i){let s=this.rayAt(t,e),r=(i-s.origin.y)/s.direction.y;return!(r>0)||r>7e3?null:[s.origin.x+s.direction.x*r,s.origin.z+s.direction.z*r]}hit(t,e){let i=this.rayAt(t,e),s=i.origin,r=i.direction,a=this.W.g,o=f=>s.y+r.y*f-a.at(s.x+r.x*f,s.z+r.z*f),l=ci(0,r.y<0?(62-s.y)/r.y:0),c=ci(3,this.s.D*.008);o(l)<0&&(l=0);for(let f=0;f<900;f++){let u=l+c;if(o(u)<0){let h=l,d=u;for(let g=0;g<14;g++){let m=(h+d)/2;o(m)<0?d=m:h=m}let p=s.x+r.x*d,v=s.z+r.z*d;return Sn(p)>812||Sn(v)>312?null:[p,v]}if(l=u,s.y+r.y*l<-40)return null}return null}zoomAt(t,e,i){let s=this.s,r=this.W.g.at(s.x,s.z),a=this.plane(t,e,r);if(this.minD&&i<1&&s.D*i<this.minD){if(this.over=(this.over||1)*hr(1,s.D*i/this.minD),this.over<.88&&(this.over=1,this.on.deep&&this.on.deep(t,e)))return}else this.over=1;s.D*=i,this.limits(),this.apply();let o=this.plane(t,e,r);if(a&&o){let l=Fi(1.6-s.p,.4,1);s.x+=(a[0]-o[0])*l,s.z+=(a[1]-o[1])*l,this.limits(),this.apply()}}turning(){return this.s.D>this.home.D*.62}bind(){let t=this.el,e=this.pt,i=u=>{let h=t.getBoundingClientRect();return[u.clientX-h.left,u.clientY-h.top]},s=null,r=0,a=0,o=0,l=null,c=()=>{let u=[...e.values()];if(this.v={x:0,z:0,a:0,p:0},u.length===1){let[h,d]=u[0].c,p=this.s;s={n:1,x:h,y:d,x0:h,y0:d,s:{...p},turn:u[0].b===2||u[0].sh||this.turning(),y0g:this.W.g.at(p.x,p.z),t:performance.now()},s.g=this.plane(h,d,s.y0g)}else if(u.length>1){let[h,d]=[u[0].c,u[1].c];s={n:2,d:Zi(h[0]-d[0],h[1]-d[1]),r:Math.atan2(d[1]-h[1],d[0]-h[0]),mx:(h[0]+d[0])/2,my:(h[1]+d[1])/2,mode:0,my0:(h[1]+d[1])/2,d0:Zi(h[0]-d[0],h[1]-d[1])}}};t.addEventListener("contextmenu",u=>u.preventDefault()),t.addEventListener("pointerdown",u=>{if(this.on.lock&&this.on.lock())return;try{t.setPointerCapture(u.pointerId)}catch{}let h=i(u);e.set(u.pointerId,{c:h,b:u.button,sh:u.shiftKey||u.ctrlKey}),this.spin=!1,this.idle=0,this.tw&&(this.tw=null),e.size===1?l={x:h[0],y:h[1],t:performance.now(),ok:u.button===0}:l=null,c(),this.on.touch(),this.on.wake()}),t.addEventListener("pointermove",u=>{let h=i(u),d=e.get(u.pointerId);if(!d){this.on.hover(h[0],h[1],u.pointerType);return}let p=performance.now();if(d.c=h,l&&Zi(h[0]-l.x,h[1]-l.y)>(u.pointerType==="touch"?9:5)&&(l.ok=!1),!s)return;let v=this.s;if(this.ext){if(s.n===1)this.on.look&&this.on.look(h[0]-s.x,h[1]-s.y,!0,ci(4,p-s.t)/1e3),s.t=p,s.x=h[0],s.y=h[1];else{let g=[...e.values()];if(g.length<2)return;let m=g[0].c,b=g[1].c,_=Zi(m[0]-b[0],m[1]-b[1]),y=(m[0]+b[0])/2,S=(m[1]+b[1])/2;this.on.look&&this.on.look(y-s.mx,S-s.my,!0,.016),this.on.zoom&&this.on.zoom(y,S,_/ci(1,s.d)),s.d=_,s.mx=y,s.my=S}return}if(this.st&&this.k>.5){if(s.n===1){let g=this.st,m=g.f/this.W.h*Fs/180*1.15;g.a+=(h[0]-s.x)*m,g.p=Fi(g.p+(h[1]-s.y)*m,-1.1,1),s.x=h[0],s.y=h[1],this.apply()}else{let g=[...e.values()],m=Zi(g[0].c[0]-g[1].c[0],g[0].c[1]-g[1].c[1]);this.st.f=Fi(this.st.f*s.d/m,28,80),s.d=m,this.apply()}return}if(s.n===1){let g=h[0]-s.x,m=h[1]-s.y,b=ci(8,p-s.t)/1e3;if(s.t=p,s.turn){let _=2.6/ci(360,hr(this.W.w,900)),y=1.7/ci(500,this.W.h);v.a-=g*_,v.p+=m*y,this.limits(),this.v.a=this.v.a*.6-.4*g*_/b,this.v.p=this.v.p*.6+.4*m*y/b}else{let _=this.plane(h[0],h[1],s.y0g);if(_&&s.g){let y=s.g[0]-_[0],S=s.g[1]-_[1],M=Zi(y,S),x=v.D*.35;M>x&&(y*=x/M,S*=x/M),v.x+=y,v.z+=S,this.limits(),this.v.x=this.v.x*.6+.4*y/b,this.v.z=this.v.z*.6+.4*S/b}}s.x=h[0],s.y=h[1],this.apply()}else{let g=[...e.values()];if(g.length<2)return;let m=g[0].c,b=g[1].c,_=Zi(m[0]-b[0],m[1]-b[1]),y=Math.atan2(b[1]-m[1],b[0]-m[0]),S=(m[0]+b[0])/2,M=(m[1]+b[1])/2;if(s.mode||(Sn(M-s.my0)>14&&Sn(_-s.d0)<18&&Sn(Ci(y))<.7?s.mode=2:(Sn(_-s.d0)>8||Sn(kf(y-s.r))>.05)&&(s.mode=1)),s.mode===2)v.p+=(M-s.my)*.005,this.limits(),this.apply();else if(s.mode===1){let x=this.W.g.at(v.x,v.z),w=this.plane(s.mx,s.my,x);if(v.a+=kf(y-s.r),v.D*=s.d/_,this.minD&&v.D<this.minD&&(this.over=(this.over||1)*v.D/this.minD,this.over<.88&&(this.over=1,this.on.deep&&this.on.deep(S,M)))){s.d=_;return}this.limits(),this.apply();let I=this.plane(S,M,x);if(w&&I){let A=Zi(w[0]-I[0],w[1]-I[1]),L=hr(1,v.D*.5/ci(1,A));v.x+=(w[0]-I[0])*L,v.z+=(w[1]-I[1])*L,this.limits(),this.apply()}}s.mode&&(s.d=_,s.r=y),s.mx=S,s.my=M}this.on.wake()});let f=u=>{if(!e.get(u.pointerId))return;e.delete(u.pointerId);let d=performance.now();if(this.ext&&this.on.look&&!e.size&&this.on.look(0,0,!1,0,d-(s&&s.t||d)>70),e.size)c();else if(s&&s.n===1&&d-s.t>70&&(this.v={x:0,z:0,a:0,p:0}),this.st&&(this.v={x:0,z:0,a:0,p:0}),s=null,l&&l.ok&&u.type==="pointerup"&&d-l.t<420){let[p,v]=[l.x,l.y];if(d-r<310&&Zi(p-a,v-o)<34&&this.ext&&this.on.zoom)r=0,this.on.dbl(),this.on.tapZoom&&this.on.tapZoom(p,v);else if(d-r<310&&Zi(p-a,v-o)<34&&!this.st&&!this.ext){r=0,this.on.dbl();let g={...this.s},m=this.hit(p,v);m&&this.minD&&g.D*.5<this.minD*.8&&this.on.deep&&this.on.deep(p,v)||m&&this.fly({x:g.x+(m[0]-g.x)*.6,z:g.z+(m[1]-g.z)*.6,D:Fi(g.D*.5,this.minD||60,9999)},{ms:520,flat:!0})}else r=d,a=p,o=v,this.on.tap(p,v,u.pointerType)}l=null,this.on.wake()};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f),t.addEventListener("wheel",u=>{if(u.preventDefault(),this.on.lock&&this.on.lock())return;let h=i(u),d=Do(Fi(u.deltaY*(u.deltaMode===1?18:1),-240,240)*(u.ctrlKey?.008:.0014));if(this.ext){this.on.zoom&&this.on.zoom(h[0],h[1],1/d),this.on.wake();return}this.spin=!1,this.tw=null,this.st?(this.st.f=Fi(this.st.f*d,28,80),this.apply()):this.zoomAt(h[0],h[1],d),this.on.touch(),this.on.wake()},{passive:!1}),t.addEventListener("keydown",u=>{if(this.ext){this.on.key&&this.on.key(u);return}let h=this.s,d=u.key,p=h.D*.08,v=!0;this.st?d==="ArrowLeft"?this.st.a+=.12:d==="ArrowRight"?this.st.a-=.12:d==="ArrowUp"?this.st.p=hr(1,this.st.p+.08):d==="ArrowDown"?this.st.p=ci(-1.1,this.st.p-.08):v=!1:d==="+"||d==="="?h.D*=.8:d==="-"?h.D*=1.25:d==="ArrowLeft"?u.shiftKey?h.a-=.12:(h.x-=Pi(h.a)*p,h.z+=Ci(h.a)*p):d==="ArrowRight"?u.shiftKey?h.a+=.12:(h.x+=Pi(h.a)*p,h.z-=Ci(h.a)*p):d==="ArrowUp"?u.shiftKey?h.p+=.08:(h.x-=Ci(h.a)*p,h.z-=Pi(h.a)*p):d==="ArrowDown"?u.shiftKey?h.p-=.08:(h.x+=Ci(h.a)*p,h.z+=Pi(h.a)*p):v=!1,v&&(u.preventDefault(),this.spin=!1,this.tw=null,this.limits(),this.apply(),this.on.wake())})}};var{hypot:ur,min:En,max:Hi,abs:je,sin:z_,cos:BE,atan2:zE,PI:H_,round:ma}=Math,da=3.35,pa=n=>({value:n}),Of=[[.95,.93,.88],[.9,.82,.68],[.84,.71,.52],[.86,.72,.63]],Bf={f:2,s:.62,r:0,c:1,p:1,t:1};function G_(n){let t=n.r,e=t.length/2,i=0;for(let h=0;h<e;h++){let d=(h+1)%e;i+=t[2*h]*t[2*d+1]-t[2*d]*t[2*h+1]}let s=i>0?1:-1,r=[];for(let h=0;h<e;h++){let d=(h+1)%e,p=t[2*h],v=t[2*h+1],g=t[2*d],m=t[2*d+1],b=ur(g-p,m-v);if(b<.3)continue;let _=-(m-v)/b*s,y=(g-p)/b*s,S=0;for(let M of n.fr)_*M[6]+y*M[7]<-.93&&je((M[4]-p)*_+(M[5]-v)*y)<2.2&&(S=M[3]||12);r.push({x0:p,z0:v,x1:g,z1:m,l:b,ix:_,iz:y,st:S})}let a=n.fr.filter(h=>h[3]).sort((h,d)=>d[3]*1.2+d[0]*.2-h[3]*1.2-h[0]*.2)[0]||n.fr[0],o=-a[6],l=-a[7],c=r.filter(h=>{let d=je(h.ix*o+h.iz*l);return d>.93||d<.36}).sort((h,d)=>d.l-h.l)[0];if(c){let h=c.ix*o+c.iz*l;if(je(h)>.7)o=c.ix*Math.sign(h),l=c.iz*Math.sign(h);else{let d=-c.iz*o+c.ix*l;o=-c.iz*Math.sign(d),l=c.ix*Math.sign(d)}}let f=l,u=-o;return{E:r,F:a,ux:f,uz:u,vx:o,vz:l,o:[a[4],a[5]],P:[...Array(e).keys()].map(h=>[t[2*h],t[2*h+1]])}}var V_=(n,t,e,i,s,r)=>{let a=0,o=1,l=e-n,c=i-t;for(let[d,p]of[[-l,n+s],[l,s-n],[-c,t+r],[c,r-t]])if(je(d)<1e-9)p<0&&(a=2);else{let v=p/d;d<0?a=Hi(a,v):o=En(o,v)}if(a<=o)return 0;let f=(d,p)=>ur(Hi(je(d)-s,0),Hi(je(p)-r,0)),u=En(f(n,t),f(e,i)),h=l*l+c*c;for(let[d,p]of[[-s,-r],[s,-r],[s,r],[-s,r]]){let v=Hi(0,En(1,((d-n)*l+(p-t)*c)/h));u=En(u,ur(n+l*v-d,t+c*v-p))}return u};function zf(n,t){let e=G_(n),{ux:i,uz:s,vx:r,vz:a,o,E:l}=e,c=(C,P)=>[(C-o[0])*i+(P-o[1])*s,(C-o[0])*r+(P-o[1])*a],f=e.P.map(C=>c(C[0],C[1])),u=f.flat(),h=l.map(C=>{let P=c(C.x0,C.z0),N=c(C.x1,C.z1);return{a:P,b:N,nu:C.ix*i+C.iz*s,nv:C.ix*r+C.iz*a,s:C.st?4:3}}),d=En(...f.map(C=>C[0])),p=Hi(...f.map(C=>C[0])),v=En(...f.map(C=>C[1])),g=Hi(...f.map(C=>C[1])),m=(C,P,N,H)=>{if(!Wn(u,C,P))return!1;for(let O of h)if((C-O.a[0])*O.nu+(P-O.a[1])*O.nv-je(O.nu)*N/2-je(O.nv)*H/2<O.s-.01&&V_(O.a[0]-C,O.a[1]-P,O.b[0]-C,O.b[1]-P,N/2,H/2)<O.s-.01)return!1;return!0},b=(C,P=.8)=>{let N=null;for(let H of[1.45,1.25,1.05,1.7,.88,2,.72,.6,2.4]){let O=Math.sqrt(C*H),B=C/O;if(!(B<7.2||O<7.2)){for(let X=v+B/2;X<=g-B/2+.01;X+=P)for(let W=d+O/2;W<=p-O/2+.01;W+=P)if(m(W,X,O,B)){let J=X*1+je(W-(d+p)/2)*.35+je(H-1.3)*5;(!N||J<N.s)&&(N={s:J,cu:W,cv:X,w:O,d:B})}}}return N},_=n.a||n.wh[0]*n.wh[1]*n.sq,y=60,S=En(_*.52,620);if(n._mx===void 0){for(let C=0;C<8;C++){let P=(y+S)/2;b(P,1.1)?y=P:S=P}n._mx=y}y=n._mx;let M=Math.floor(y/5)*5,x=Hi(80,Math.ceil(M*.42/5)*5),w=ma((x+(M-x)*t.s)/5)*5,I=b(w)||b(y);if(!I)return null;let A=t.f===3?.52:1,L=ma(w*En(t.f,2)+(t.f===3?w*A:0)-(t.f>1?I.w*.36*3:0));return{fr:e,h:I,A:w,amin:x,amax:M,total:L,area:_,garden:Hi(0,ma(_-w-(t.p?28:0))),cover:ma(w/_*100)}}var mh=class{constructor(){this.P=[],this.N=[],this.U=[],this.M=[],this.S=[],this.B=[],this.I=[],this.b=0}quad(t,e,i,s,r,a,o,l){let c=this.P.length/3;for(let d of[t,e,i,s])this.P.push(...d);for(let d=0;d<4;d++)this.N.push(...r),this.U.push(...a[d]),this.M.push(o),this.S.push(l),this.B.push(this.b);let f=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],u=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],h=[f[1]*u[2]-f[2]*u[1],f[2]*u[0]-f[0]*u[2],f[0]*u[1]-f[1]*u[0]];h[0]*r[0]+h[1]*r[1]+h[2]*r[2]>=0?this.I.push(c,c+1,c+2,c,c+2,c+3):this.I.push(c,c+2,c+1,c,c+3,c+2)}tri(t,e,i,s,r,a){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],c=[o[1]*l[2]-o[2]*l[1],o[2]*l[0]-o[0]*l[2],o[0]*l[1]-o[1]*l[0]],f=ur(...c)||1;c=c.map(p=>p/f);let u=[t,e,i],h=s;c[1]<0&&(c=c.map(p=>-p),u=[t,i,e],h=[s[0],s[2],s[1]]);let d=this.P.length/3;for(let p=0;p<3;p++)this.P.push(...u[p]),this.N.push(...c),this.U.push(...h[p]),this.M.push(r),this.S.push(a),this.B.push(this.b);this.I.push(d,d+1,d+2)}geo(){let t=new we,e=(i,s,r)=>t.setAttribute(i,new Nt(s,r));return e("position",this.P,3),e("normal",this.N,3),e("aU",this.U,2),e("aM",this.M,1),e("aS",this.S,1),e("aB",this.B,1),t.setIndex(this.I),t}},gh=class{constructor(t){this.W=t,this.g=new di,this.g.visible=!1,t.scene.add(this.g),this.k=1,this.yU={uH:pa(new Re),uF:pa(new Re),uO:pa(new Wt),uPool:pa(new Re),uDr:pa(new V),uIn:pa(1)},this.yM=wn(new vi({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),{key:"yard",u:this.yU,fp:"uniform vec4 uH,uF,uPool;uniform vec2 uO;uniform vec3 uDr;float bx(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}",fc:`vec2 q=vW.xz-uO;vec2 p=vec2(dot(q,uF.xy),dot(q,uF.zw));float px=length(fwidth(vW.xz))*.7+.01;
      vec3 k=vec3(.27,.40,.13);float st=sin(p.y*2.1);k*=1.+.07*smoothstep(-.2,.2,st)+(vn(vW.xz*.9)-.5)*.22+(vn(vW.xz*4.)-.5)*.10;
      float h=bx(p-uH.xy,uH.zw);float path=1.-smoothstep(-px,px,h-2.0);vec2 dq=vec2(p.x-uDr.x,p.y-uDr.z*.5);path=max(path,1.-smoothstep(-px,px,bx(dq,vec2(uDr.y,uDr.z*.5+.6))));
      float walk=1.-smoothstep(-px,px,bx(vec2(p.x-uH.x,p.y-uH.y*.5),vec2(.85,uH.y*.5+.6)));path=max(path,walk);
      vec2 til=abs(fract(vW.xz*.0+p/1.2)-.5);vec3 pv=vec3(.80,.73,.61)*(.94+.1*h21(floor(p/1.2)));pv*=1.-.13*smoothstep(.46,.49,max(til.x,til.y))*(1.-smoothstep(.15,.6,px));k=mix(k,pv,path);
      float bed=smoothstep(.0,.25,-abs(h-2.35)+.32)*(1.-path);k=mix(k,mix(vec3(.16,.30,.09),vec3(.75,.30,.38),step(.62,vn(vW.xz*3.1))),bed*.9);
      float wq=0.;if(uPool.z>0.){float d=bx(p-uPool.xy,uPool.zw);k=mix(k,vec3(.88,.83,.73),1.-smoothstep(-px,px,d-1.5));float w=1.-smoothstep(-px,px,d);wq=w;float c=vn(p*1.7+uTime*.45)+vn(p*2.9-uTime*.33);vec3 wa=mix(vec3(.05,.42,.52),vec3(.10,.60,.68),smoothstep(-2.2,.0,d));wa=mix(wa,vec3(.8,.97,1.),smoothstep(1.18,1.5,c)*.6);k=mix(k,wa,w);}
      diffuseColor.rgb=k;float sh=1.-.45*exp(-max(h,0.)*.55);ao0=mix(aoAt(vW.xz),1.,.6)*sh;`,fe:"{totalEmissiveRadiance+=wq*vec3(.03,.42,.52)*uNight*1.5;float l=exp(-max(h,0.)*.30)*uWin;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.0,.66,.34)*.8;}"})}clear(){for(let t of[...this.g.children])this.g.remove(t),t.geometry&&!t.userData.keep&&t.geometry.dispose()}show(t,e,i){let s=this.W,r=s.g,a=zf(e,i);if(this.clear(),this.g.visible=!!a,this.pl=a,!a)return null;let{fr:o,h:l}=a,{ux:c,uz:f,vx:u,vz:h,o:d}=o,p=(rt,lt,vt)=>[d[0]+rt*c+lt*u,vt,d[1]+rt*f+lt*h],v=(rt,lt)=>{let vt=p(rt,lt,0);return r.at(vt[0],vt[2])},{cu:g,cv:m,w:b,d:_}=l,y=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([rt,lt])=>v(g+rt*b/2,m+lt*_/2)),S=En(...y)-1,M=(y[0]+y[1])/2,x=Hi(M,(M+Hi(...y))/2)+.35,w=253+i.c*0,I=252,A=new mh;A.b=S,Et.uVS.value.setRGB(...Of[i.c]);let L=(rt,lt)=>[rt*c+lt*u,0,rt*f+lt*h],C=(rt,lt,vt,yt,Gt,kt,Jt,oe,Pe="")=>{[[rt,vt,lt,vt,0,-1],[lt,vt,lt,yt,1,0],[lt,yt,rt,yt,0,1],[rt,yt,rt,vt,-1,0]].forEach(([ue,se,re,ct,Me,Ft],Tt)=>{if(Pe.includes(Tt))return;let D=ur(re-ue,ct-se),E=Jt===0&&D>1.7?Hi(1,ma(D/3.6)):Jt===0?0:D;A.quad(p(ue,se,Gt),p(ue,se,kt),p(re,ct,kt),p(re,ct,Gt),L(Me,Ft),[[0,Gt-x],[0,kt-x],[E,kt-x],[E,Gt-x]],Jt,I)}),oe!=null&&A.quad(p(rt,vt,kt),p(lt,vt,kt),p(lt,yt,kt),p(rt,yt,kt),[0,1,0],[[rt,vt],[lt,vt],[lt,yt],[rt,yt]],oe,I)},P=(rt,lt,vt,yt,Gt,kt)=>{kt.includes("f")&&C(rt,lt,vt,vt+.22,Gt,Gt+.95,3,3),kt.includes("b")&&C(rt,lt,yt-.22,yt,Gt,Gt+.95,3,3),kt.includes("l")&&C(rt,rt+.22,vt,yt,Gt,Gt+.95,3,3),kt.includes("r")&&C(lt-.22,lt,vt,yt,Gt,Gt+.95,3,3)},N=(rt,lt,vt,yt,Gt)=>{rt-=.55,lt+=.55,vt-=.55,yt+=.55;let oe=lt-rt,Pe=yt-vt,U=En(oe,Pe)/2,ue=U*.44,se=Gt-.12;C(rt,lt,vt,yt,se-.16,se,3,null);let re=p(rt,vt,se),ct=p(lt,vt,se),Me=p(lt,yt,se),Ft=p(rt,yt,se);if(oe>=Pe){let Tt=p(rt+U,vt+U,se+ue),D=p(lt-U,vt+U,se+ue),E=(at,...st)=>st,$=(at,st)=>A.tri(at[0],at[1],at[2],st,1,I);$([re,ct,D],[[0,0],[oe,0],[oe-U,U]]),$([re,D,Tt],[[0,0],[oe-U,U],[U,U]]),$([Me,Ft,Tt],[[0,0],[oe,0],[oe-U,U]]),$([Me,Tt,D],[[0,0],[oe-U,U],[U,U]]),$([ct,Me,D],[[0,0],[Pe,0],[U,U]]),$([Ft,re,Tt],[[0,0],[Pe,0],[U,U]])}else{let Tt=p(rt+U,vt+U,se+ue),D=p(rt+U,yt-U,se+ue),E=($,at)=>A.tri($[0],$[1],$[2],at,1,I);E([ct,Me,D],[[0,0],[Pe,0],[Pe-U,U]]),E([ct,D,Tt],[[0,0],[Pe-U,U],[U,U]]),E([Ft,re,Tt],[[0,0],[Pe,0],[Pe-U,U]]),E([Ft,Tt,D],[[0,0],[Pe-U,U],[U,U]]),E([re,ct,Tt],[[0,0],[oe,0],[U,U]]),E([Me,Ft,D],[[0,0],[oe,0],[U,U]])}return se+ue},H=g-b/2,O=g+b/2,B=m-_/2,X=m+_/2,W=i.f,J=x+da,ot=x+2*da,dt=b*.36,qt=3,tt=i.r===0;C(H,O,B,X,S,J,0,2);let ft=g-b*.13;C(ft-1.9,ft+1.9,B-1.7,B+.02,x+2.75,x+3.05,3,3);for(let rt of[-1.65,1.65])C(ft+rt-.17,ft+rt+.17,B-1.6,B-1.26,S,x+2.75,3,null);C(ft-1.95,ft+1.95,B-1.8,B+.02,S,x+.02,3,3);{let rt=v(ft,B-2.6);for(let lt=0;lt<8&&x-.17*(lt+1)>rt+.03;lt++)C(ft-1.3,ft+1.3,B-1.8-.33*(lt+1),B-1.8-.33*lt,S,x-.17*(lt+1),3,3)}C(ft-.62,ft+.62,B-.05,B+.02,x,x+2.35,9,null);let At=(rt,lt,vt,yt,Gt,kt)=>{let Jt=vt;A.quad(p(rt,Jt,yt),p(rt,Jt,Gt),p(lt,Jt,Gt),p(lt,Jt,yt),L(0,kt),[[0,0],[0,Gt-yt],[lt-rt,Gt-yt],[lt-rt,0]],8,I)};At(ft+2.4,En(O-.5,ft+2.4+b*.3),B-.05,x+.12,x+2.7,-1),At(g-b*.28,g+b*.28,X+.05,x+.1,x+2.75,1);let Dt=J;if(W===1)tt?Dt=N(H,O,B,X,J):(P(H,O,B,X,J,"fblr"),Dt=J+.95);else{C(H,O-dt,B,X,J,ot,0,2),C(O-dt,O,B+qt,X,J,ot,0,2,"3"),A.quad(p(O-dt,B,J),p(O-dt,B,ot),p(O-dt,B+qt,ot),p(O-dt,B+qt,J),L(1,0),[[0,da],[0,2*da],[1,2*da],[1,da]],0,I),P(O-dt,O,B,B+qt,J,"fr"),At(O-dt+.5,O-.5,B+qt-.05,J+.1,J+2.6,-1);for(let rt=0;rt<5;rt++)C(O-dt+.1,O-.05,B+.25+rt*.62,B+.37+rt*.62,J+2.75,J+2.9,9,9);if(C(O-.2,O-.05,B+.1,B+.25,J,J+2.75,9,null),C(O-dt,O,B+.08,B+.25,J+2.6,J+2.77,9,9),W===2)if(tt)Dt=N(H,O-dt,B,X,ot),Dt=Hi(Dt,N(O-dt-.3,O,B+qt,X,ot-.02));else{P(H,O-dt,B,X,ot,"fbl"),P(O-dt,O,B+qt,X,ot,"fbr"),P(O-dt-.22,O-dt,B,B+qt,ot,"r"),Dt=ot+.95;let rt=[H+b*.62,B+_*.72];C(rt[0]-2,rt[0]+2,rt[1]-1.7,rt[1]+1.7,ot,ot+2.6,3,2)}else{let rt=ot+2.95,lt=H+b*.08,vt=H+b*.7,yt=B+_*.32,Gt=X-.02;P(H,O-dt,B,X,ot,"fl"),P(O-dt,O,B+qt,X,ot,"fr"),P(H,O,B,X,ot,"b"),C(lt,vt,yt,Gt,ot,rt,0,2),At(lt+.8,vt-.8,yt-.05,ot+.1,ot+2.55,-1);for(let kt=0;kt<6;kt++)C(lt,vt,yt-3.3+kt*.62,yt-3.18+kt*.62,ot+2.6,ot+2.74,9,9);for(let kt of[lt+.1,vt-.25])C(kt,kt+.15,yt-3.3,yt-3.15,ot,ot+2.6,9,null);tt?Dt=N(lt,vt,yt,Gt,rt):(P(lt,vt,yt,Gt,rt,"fblr"),Dt=rt+.95)}}let mt=new ve(A.geo(),s.houseM.material);mt.castShadow=mt.receiveShadow=!0,mt.customDepthMaterial=s.houseM.customDepthMaterial,mt.frustumCulled=!1;let jt=new di;jt.position.y=S,mt.position.y=-S,jt.add(mt),this.g.add(jt),this.hold=jt;let Le=s.tileGeo(t),Bt=new ve(Le,this.yM);Bt.receiveShadow=!0,Bt.renderOrder=1,this.g.add(Bt),this.yU.uH.value.set(g,m,b/2,_/2),this.yU.uF.value.set(c,f,u,h),this.yU.uO.value.set(d[0],d[1]),this.yU.uDr.value.set(O-1.7,1.75,m),this.pool=null;let de=(rt,lt,vt)=>{let yt=p(rt,lt,0);return[[-vt[0],-vt[1]],[vt[0],-vt[1]],[vt[0],vt[1]],[-vt[0],vt[1]]].every(kt=>{let Jt=p(rt+kt[0],lt+kt[1],0);return Wn(e.r,Jt[0],Jt[2])})};if(i.p){let rt=null;for(let lt of[[4.2,2.1],[2.1,4.2],[3.4,1.8],[1.8,3.4]]){for(let vt=-1;vt<48;vt+=.8)for(let yt=g-34;yt<g+34;yt+=.8){if(je(yt-g)<b/2+lt[0]+2.6&&je(vt-m)<_/2+lt[1]+2.6||je(yt-(O-1.7))<lt[0]+2.4&&vt<m||!de(yt,vt,[lt[0]+1.9,lt[1]+1.9]))continue;let Gt=(vt>m?0:14)+je(yt-g)*.4+je(vt-(m+_/2+lt[1]+3.2))*.6;(!rt||Gt<rt.s)&&(rt={s:Gt,u:yt,v:vt,r:lt})}if(rt)break}this.pool=rt}this.yU.uPool.value.set(...this.pool?[this.pool.u,this.pool.v,...this.pool.r]:[0,0,0,0]);let pe=new mh;pe.b=S;let Yt=o.P;for(let rt=0;rt<Yt.length;rt++){let lt=Yt[rt],vt=Yt[(rt+1)%Yt.length],yt=ur(vt[0]-lt[0],vt[1]-lt[1]),Gt=Hi(1,ma(yt/3));for(let kt=0;kt<Gt;kt++){let Jt=[lt[0]+(vt[0]-lt[0])*kt/Gt,lt[1]+(vt[1]-lt[1])*kt/Gt],oe=[lt[0]+(vt[0]-lt[0])*(kt+1)/Gt,lt[1]+(vt[1]-lt[1])*(kt+1)/Gt],Pe=(Jt[0]+oe[0])/2-d[0],U=(Jt[1]+oe[1])/2-d[1],ue=Pe*c+U*f;if(Pe*u+U*h<m-_/2&&(je(ue-(O-1.7))<2.6||je(ue-g)<1.5))continue;let re=(vt[1]-lt[1])/yt,ct=-(vt[0]-lt[0])/yt,Me=r.at(Jt[0],Jt[1]),Ft=r.at(oe[0],oe[1]),Tt=.11,D=1.25;for(let E of[1,-1])pe.quad([Jt[0]+re*Tt*E,Me-.3,Jt[1]+ct*Tt*E],[Jt[0]+re*Tt*E,Me+D,Jt[1]+ct*Tt*E],[oe[0]+re*Tt*E,Ft+D,oe[1]+ct*Tt*E],[oe[0]+re*Tt*E,Ft-.3,oe[1]+ct*Tt*E],[re*E,0,ct*E],[[0,0],[0,1],[1,1],[1,0]],3,I);pe.quad([Jt[0]+re*Tt,Me+D,Jt[1]+ct*Tt],[oe[0]+re*Tt,Ft+D,oe[1]+ct*Tt],[oe[0]-re*Tt,Ft+D,oe[1]-ct*Tt],[Jt[0]-re*Tt,Me+D,Jt[1]-ct*Tt],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],3,I)}}if(pe.P.length){let rt=new ve(pe.geo(),s.houseM.material);rt.castShadow=rt.receiveShadow=!0,rt.customDepthMaterial=s.houseM.customDepthMaterial,rt.frustumCulled=!1,this.g.add(rt)}if(i.t){let rt=[[],[]],lt=+t*7919,vt=()=>(lt=lt*16807%2147483647,lt/2147483647);for(let yt=0;yt<Yt.length;yt++){let Gt=Yt[yt],kt=Yt[(yt+1)%Yt.length],Jt=ur(kt[0]-Gt[0],kt[1]-Gt[1]);for(let oe=2.4;oe<Jt-1.6;oe+=3.3+vt()*1.4){let Pe=Gt[0]+(kt[0]-Gt[0])*oe/Jt,U=Gt[1]+(kt[1]-Gt[1])*oe/Jt,ue=-(kt[1]-Gt[1])/Jt,se=(kt[0]-Gt[0])/Jt;Wn(e.r,Pe+ue*1.5,U+se*1.5)||(ue=-ue,se=-se);let re=Pe+ue*1.7,ct=U+se*1.7;if(!Wn(e.r,re,ct))continue;let Me=(re-d[0])*c+(ct-d[1])*f,Ft=(re-d[0])*u+(ct-d[1])*h;if(Ft<m-_/2&&(je(Me-(O-1.7))<3.6||je(Me-g)<2.6)||je(Me-g)<b/2+1.9&&je(Ft-m)<_/2+1.9||this.pool&&je(Me-this.pool.u)<this.pool.r[0]+2.2&&je(Ft-this.pool.v)<this.pool.r[1]+2.2)continue;let Tt=vt()<.55?1:0;rt[Tt].push([re,ct,Tt?.95:1.75+vt()*.5,Tt?4.6+vt()*1.6:3.9+vt()*1.3,vt()*16])}}[1,2].forEach((yt,Gt)=>{if(!rt[Gt].length)return;let kt=s.treeMs.find(ue=>ue.material===s.treeMats[yt]),Jt=new vn;for(let ue of["position","normal","aK"])Jt.setAttribute(ue,kt.geometry.getAttribute(ue));Jt.setIndex(kt.geometry.index);let oe=new Float32Array(rt[Gt].length*4),Pe=new Float32Array(rt[Gt].length*2);rt[Gt].forEach((ue,se)=>{oe.set([ue[0],r.at(ue[0],ue[1]),ue[1],ue[4]],4*se),Pe.set([ue[2],ue[3]],2*se)}),Jt.setAttribute("iP",new gi(oe,4)),Jt.setAttribute("iS",new gi(Pe,2)),Jt.instanceCount=rt[Gt].length;let U=new ve(Jt,kt.material);U.castShadow=U.receiveShadow=!0,U.customDepthMaterial=kt.customDepthMaterial,U.frustumCulled=!1,this.g.add(U)})}return this.top=Dt,this.base=x,s.dirtyShadow=!0,a}hide(){this.clear(),this.g.visible=!1,this.pl=null,this.W.dirtyShadow=!0}grow(t){if(this.hold){let e=t>=1?1:(1-Math.pow(1-t,3))*(1+.1*z_(t*H_)*(1-t));this.hold.scale.y=Hi(.001,e),this.W.dirtyShadow=!0}}};var W_=n=>Math.round(n).toLocaleString("en-US"),Ni=W_,Qe={ar:{dir:"rtl",other:"English",otherL:"EN",title:"\u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F \xB7 \u0627\u062E\u062A\u0631 \u0623\u0631\u0636\u0643",h1:"\u0627\u062E\u062A\u0631 \u0623\u0631\u0636\u0643 \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F",sub:"\u0645\u062C\u0633\u0651\u0645 \u062D\u064A\u0651 \u0645\u0628\u0646\u064A\u0651 \u0645\u0646 \u0627\u0644\u0645\u062E\u0637\u0637 \u0648\u0645\u0646\u0627\u0633\u064A\u0628 \u0627\u0644\u0634\u0648\u0627\u0631\u0639. \u0627\u0644\u0645\u0633 \u0623\u064A \u0642\u0637\u0639\u0629 \u062E\u0636\u0631\u0627\u0621.",load:"\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0635\u0648\u0631",go:"\u0627\u0628\u062F\u0623",ask:"\u0645\u062B\u0627\u0644: \u0632\u0627\u0648\u064A\u0629 \u062D\u0648\u0627\u0644\u064A 700 \u0645\u062A\u0631",askL:"\u0627\u0643\u062A\u0628 \u0645\u0627 \u062A\u0628\u062D\u062B \u0639\u0646\u0647",mic:"\u062A\u062D\u062F\u0651\u062B \u0628\u062F\u0644 \u0627\u0644\u0643\u062A\u0627\u0628\u0629",hear:"\u0623\u0633\u0645\u0639\u0643\u2026",micErr:"\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0647\u0646\u0627. \u0627\u0643\u062A\u0628 \u0645\u0627 \u062A\u0628\u062D\u062B \u0639\u0646\u0647.",clear:"\u0645\u0633\u062D \u0627\u0644\u0628\u062D\u062B",chips:[["s600","\u0623\u0642\u0644 \u0645\u0646 600 \u0645\xB2"],["corner","\u0632\u0627\u0648\u064A\u0629"],["park","\u0642\u0631\u064A\u0628\u0629 \u0645\u0646 \u0627\u0644\u062D\u062F\u064A\u0642\u0629"],["open","\u0625\u0637\u0644\u0627\u0644\u0629 \u0645\u0641\u062A\u0648\u062D\u0629"],["morning","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D"],["proj","\u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0633\u0643\u0646\u064A\u0629"],["villa","\u0627\u0644\u0641\u064A\u0644\u0627"]],availN:n=>n===1?"\u0642\u0637\u0639\u0629 \u0645\u062A\u0627\u062D\u0629":n===2?"\u0642\u0637\u0639\u062A\u0627\u0646 \u0645\u062A\u0627\u062D\u062A\u0627\u0646":n<=10?`${n} \u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629`:`${n} \u0642\u0637\u0639\u0629 \u0645\u062A\u0627\u062D\u0629`,matchN:n=>n===0?"\u0644\u0627 \u062A\u0648\u062C\u062F \u0642\u0637\u0639\u0629 \u0628\u0647\u0630\u0647 \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0622\u0646":n===1?"\u0642\u0637\u0639\u0629 \u0648\u0627\u062D\u062F\u0629 \u062A\u0646\u0627\u0633\u0628\u0643":n===2?"\u0642\u0637\u0639\u062A\u0627\u0646 \u062A\u0646\u0627\u0633\u0628\u0627\u0646\u0643":n<=10?`${n} \u0642\u0637\u0639 \u062A\u0646\u0627\u0633\u0628\u0643`:`${n} \u0642\u0637\u0639\u0629 \u062A\u0646\u0627\u0633\u0628\u0643`,none:"\u062C\u0631\u0651\u0628 \u0645\u0633\u0627\u062D\u0629 \u0623\u0648\u0633\u0639 \u0623\u0648 \u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0642\u0637\u0639\u0629\u060C \u0623\u0648 \u0631\u0627\u0633\u0644\u0646\u0627 \u0644\u0646\u0628\u0644\u063A\u0643 \u0639\u0646\u062F \u062A\u0648\u0641\u0651\u0631 \u0642\u0637\u0639\u0629 \u0645\u0634\u0627\u0628\u0647\u0629.",noneB:"\u0623\u0628\u0644\u063A\u0648\u0646\u064A \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",noneM:n=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0628\u062D\u062B \u0639\u0646 \u0642\u0637\u0639\u0629 \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F \u0628\u0647\u0630\u0647 \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A: ${n}`,sort:"\u0627\u0644\u062A\u0631\u062A\u064A\u0628",sorts:[["asc","\u0627\u0644\u0645\u0633\u0627\u062D\u0629: \u0627\u0644\u0623\u0635\u063A\u0631 \u0623\u0648\u0644\u0627\u064B"],["desc","\u0627\u0644\u0645\u0633\u0627\u062D\u0629: \u0627\u0644\u0623\u0643\u0628\u0631 \u0623\u0648\u0644\u0627\u064B"],["num","\u0631\u0642\u0645 \u0627\u0644\u0642\u0637\u0639\u0629"]],sortBest:"\u0627\u0644\u0623\u0646\u0633\u0628 \u0623\u0648\u0644\u0627\u064B",plot:"\u0642\u0637\u0639\u0629",A:"\u0645\u062A\u0627\u062D\u0629",R:"\u0645\u062D\u062C\u0648\u0632\u0629",m2:"\u0645\xB2",m:"\u0645",jod:"\u062F\u064A\u0646\u0627\u0631",from:n=>`\u062A\u0628\u062F\u0623 \u0645\u0646 ${n} \u062F\u064A\u0646\u0627\u0631`,fromS:n=>`\u0627\u0628\u062A\u062F\u0627\u0621\u064B \u0645\u0646 ${n} \u062F\u064A\u0646\u0627\u0631/\u0645\xB2\u060C \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0639\u0646\u062F \u0627\u0644\u062A\u0648\u0627\u0635\u0644`,onReq:"\u0627\u0644\u0633\u0639\u0631 \u0639\u0646\u062F \u0627\u0644\u062A\u0648\u0627\u0635\u0644",wa:"\u0648\u0627\u062A\u0633\u0627\u0628",call:"\u0627\u062A\u0635\u0627\u0644",route:"\u0627\u0644\u0627\u062A\u062C\u0627\u0647\u0627\u062A",share:"\u0645\u0634\u0627\u0631\u0643\u0629",save:"\u0623\u0636\u0641 \u0644\u0642\u0627\u0626\u0645\u062A\u064A",saved:"\u0641\u064A \u0642\u0627\u0626\u0645\u062A\u064A",close:"\u0625\u063A\u0644\u0627\u0642",back:"\u0631\u062C\u0648\u0639",waTop:"\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0623\u0631\u0627\u0636\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F",waPlot:(n,t,e)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u062D\u062C\u0632 / \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0627\u0644\u0642\u0637\u0639\u0629 \u0631\u0642\u0645 ${n}${t?` (${t})`:""} \u0641\u064A \u0645\u0634\u0631\u0648\u0639 \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631
${e}`,waRes:(n,t)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0627\u0644\u0642\u0637\u0639\u0629 \u0631\u0642\u0645 ${n} \u0645\u062D\u062C\u0648\u0632\u0629. \u0623\u0628\u0644\u063A\u0648\u0646\u064A \u0625\u0630\u0627 \u0623\u0635\u0628\u062D\u062A \u0645\u062A\u0627\u062D\u0629.
${t}`,resB:"\u0623\u0628\u0644\u063A\u0648\u0646\u064A \u0625\u0630\u0627 \u0623\u0635\u0628\u062D\u062A \u0645\u062A\u0627\u062D\u0629",stand:"\u0642\u0641 \u0639\u0644\u064A\u0647\u0627",standT:"\u0627\u0644\u0645\u0646\u0638\u0631 \u0645\u0646 \u0627\u0644\u0642\u0637\u0639\u0629",build:"\u0627\u0628\u0646\u0650 \u0639\u0644\u064A\u0647\u0627",buildT:"\u062A\u0635\u0648\u0651\u0631 \u0628\u064A\u062A\u0643",film:"\u0641\u064A\u062F\u064A\u0648 \u062C\u0648\u064A",filmT:n=>`\u0635\u064F\u0648\u0651\u0631 \u0641\u064A ${n}`,filmNote:"\u062D\u062F\u0648\u062F \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u0631\u0633\u0648\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u062A\u0642\u0631\u064A\u0628\u064A\u0629\u060C \u0648\u062D\u0627\u0644\u062A\u0647\u0627 \u0643\u0645\u0627 \u0643\u0627\u0646\u062A \u064A\u0648\u0645 \u0625\u0639\u062F\u0627\u062F\u0647.",shape:"\u0634\u0643\u0644 \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u0623\u0636\u0644\u0627\u0639\u0647\u0627",appr:"\u2248 \u0637\u0648\u0644 \u0645\u0642\u0627\u0633 \u0645\u0646 \u0627\u0644\u0645\u062E\u0637\u0637",street:n=>`\u0634\u0627\u0631\u0639 ${n} \u0645`,north:"\u0634\u0645\u0627\u0644",facts:"\u0645\u0627 \u064A\u0642\u0648\u0644\u0647 \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0646\u0647\u0627",D:{N:"\u0634\u0645\u0627\u0644\u064A\u0629",NE:"\u0634\u0645\u0627\u0644\u064A\u0629 \u0634\u0631\u0642\u064A\u0629",E:"\u0634\u0631\u0642\u064A\u0629",SE:"\u062C\u0646\u0648\u0628\u064A\u0629 \u0634\u0631\u0642\u064A\u0629",S:"\u062C\u0646\u0648\u0628\u064A\u0629",SW:"\u062C\u0646\u0648\u0628\u064A\u0629 \u063A\u0631\u0628\u064A\u0629",W:"\u063A\u0631\u0628\u064A\u0629",NW:"\u0634\u0645\u0627\u0644\u064A\u0629 \u063A\u0631\u0628\u064A\u0629"},DN:{N:"\u0627\u0644\u0634\u0645\u0627\u0644",NE:"\u0627\u0644\u0634\u0645\u0627\u0644 \u0627\u0644\u0634\u0631\u0642\u064A",E:"\u0627\u0644\u0634\u0631\u0642",SE:"\u0627\u0644\u062C\u0646\u0648\u0628 \u0627\u0644\u0634\u0631\u0642\u064A",S:"\u0627\u0644\u062C\u0646\u0648\u0628",SW:"\u0627\u0644\u062C\u0646\u0648\u0628 \u0627\u0644\u063A\u0631\u0628\u064A",W:"\u0627\u0644\u063A\u0631\u0628",NW:"\u0627\u0644\u0634\u0645\u0627\u0644 \u0627\u0644\u063A\u0631\u0628\u064A"},fFront:"\u0627\u0644\u0648\u0627\u062C\u0647\u0629 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0631\u0639",fFront2:"\u0648\u0627\u062C\u0647\u062A\u0627\u0646 \u0639\u0644\u0649 \u0634\u0627\u0631\u0639\u064A\u0646",fCorner:"\u0632\u0627\u0648\u064A\u0629",fCornerV:(n,t)=>`\u0632\u0627\u0648\u064A\u0629 \u0639\u0644\u0649 \u0634\u0627\u0631\u0639\u064A\u0646: ${n} \u0645 \u0648${t} \u0645`,fSun:"\u0627\u0644\u0634\u0645\u0633 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629",fSunV:(n,t)=>`\u0646\u062D\u0648 ${n} \u0633\u0627\u0639\u0627\u062A \u0641\u064A \u0627\u0644\u0634\u062A\u0627\u0621 \u0648${t} \u0641\u064A \u0627\u0644\u0635\u064A\u0641`,fWalk:"\u0627\u0644\u0645\u0634\u064A \u0625\u0644\u0649 \u0627\u0644\u062D\u062F\u064A\u0642\u0629",fWalkV:(n,t)=>n<=1?"\u0645\u0642\u0627\u0628\u0644 \u0627\u0644\u062D\u062F\u064A\u0642\u0629":`\u0646\u062D\u0648 ${n} ${n<=10?"\u062F\u0642\u0627\u0626\u0642":"\u062F\u0642\u064A\u0642\u0629"} (${t} \u0645)`,fLevel:"\u0641\u0631\u0642 \u0627\u0644\u0645\u0646\u0633\u0648\u0628 \u062F\u0627\u062E\u0644 \u0627\u0644\u0642\u0637\u0639\u0629",fLevelV:(n,t)=>`\u0646\u062D\u0648 ${n} \u0645\u060C \u062A\u0646\u062D\u062F\u0631 \u0646\u062D\u0648 ${t}`,fLevelF:"\u0634\u0628\u0647 \u0645\u0633\u062A\u0648\u064A\u0629",fView:"\u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0637\u0627\u0628\u0642 \u0627\u0644\u0623\u0648\u0644",fViewV:(n,t)=>`\u0645\u0641\u062A\u0648\u062D\u0629 \u0628\u0646\u0633\u0628\u0629 ${n}% \u062A\u0642\u0631\u064A\u0628\u0627\u064B\u060C \u0648\u0623\u0648\u0633\u0639\u0647\u0627 \u0646\u062D\u0648 ${t}`,fNb:"\u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629 \u062A\u0644\u0627\u0635\u0642\u0647\u0627",fGrp:n=>`\u0636\u0645\u0646 \u0645\u062C\u0645\u0648\u0639\u0629 ${n} \u0627\u0644\u0645\u0641\u0636\u0651\u0644\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0633\u0643\u0646\u064A\u0629`,factNote:"\u0623\u0631\u0642\u0627\u0645 \u062A\u0642\u062F\u064A\u0631\u064A\u0629 \u0645\u062D\u0633\u0648\u0628\u0629 \u0645\u0646 \u0627\u0644\u0645\u062E\u0637\u0637 \u0648\u0645\u0646\u0627\u0633\u064A\u0628 \u0627\u0644\u0634\u0648\u0627\u0631\u0639 \u0648\u0627\u0644\u0628\u064A\u0648\u062A \u0627\u0644\u0642\u0627\u0626\u0645\u0629\u060C \u062F\u0648\u0646 \u0627\u062D\u062A\u0633\u0627\u0628 \u0627\u0644\u0623\u0634\u062C\u0627\u0631.",sunBar:"\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0634\u0645\u0633 \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629",sw:"\u0627\u0644\u0634\u062A\u0627\u0621",ss:"\u0627\u0644\u0635\u064A\u0641",off:"\u0627\u0644\u062A\u0646\u0648\u064A\u0647: \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0648\u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0648\u0623\u0637\u0648\u0627\u0644 \u0627\u0644\u0623\u0636\u0644\u0627\u0639 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0647\u0646\u0627 \u0644\u0644\u062A\u0648\u0636\u064A\u062D \u0641\u0642\u0637 \u0648\u0642\u062F \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0623\u062E\u0637\u0627\u0621. \u0627\u0644\u0645\u0631\u062C\u0639 \u0627\u0644\u0631\u0633\u0645\u064A \u0627\u0644\u0648\u062D\u064A\u062F \u0644\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0648\u062F \u0647\u0648 \u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A \u0648\u0633\u0646\u062F \u0627\u0644\u062A\u0633\u062C\u064A\u0644 (\u0627\u0644\u0642\u0648\u0634\u0627\u0646) \u0648\u0645\u062E\u0637\u0637 \u0627\u0644\u0645\u0648\u0642\u0639.",naT:"\u0647\u0630\u0647 \u0627\u0644\u0642\u0637\u0639\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629",eye:["\u0645\u0646 \u0627\u0644\u0623\u0631\u0636","\u0645\u0646 \u0627\u0644\u0637\u0627\u0628\u0642 \u0627\u0644\u0623\u0648\u0644","\u0645\u0646 \u0627\u0644\u0633\u0637\u062D"],eyeH:["1.7","5","8.4"],look:"\u0627\u0633\u062D\u0628 \u0644\u062A\u0646\u0638\u0631 \u062D\u0648\u0644\u0643",turnOn:"\u062D\u0631\u0651\u0643 \u0627\u0644\u0647\u0627\u062A\u0641 \u0644\u062A\u0646\u0638\u0631",exit:"\u062E\u0631\u0648\u062C",standOn:n=>`\u0623\u0646\u062A \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629 ${n}`,standNote:"\u0627\u0644\u0628\u064A\u0648\u062A \u0627\u0644\u0645\u062D\u064A\u0637\u0629 \u062A\u0642\u0631\u064A\u0628\u064A\u0629 \u0627\u0644\u0634\u0643\u0644 \u0648\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639.",bFl:"\u0627\u0644\u0637\u0648\u0627\u0628\u0642",bSize:"\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0637\u0627\u0628\u0642",bRoof:"\u0627\u0644\u0633\u0642\u0641",bRoofs:["\u0642\u0631\u0645\u064A\u062F","\u0645\u0633\u062A\u0648\u064D"],bStone:"\u0627\u0644\u062D\u062C\u0631",stones:["\u0623\u0628\u064A\u0636","\u0643\u0631\u064A\u0645\u064A","\u0631\u0645\u0644\u064A","\u0648\u0631\u062F\u064A"],bPool:"\u0645\u0633\u0628\u062D",bTrees:"\u0623\u0634\u062C\u0627\u0631",bTotal:"\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0628\u0646\u0627\u0621",bGarden:"\u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0648\u0627\u0644\u0633\u0627\u062D\u0627\u062A",bCover:"\u0646\u0633\u0628\u0629 \u0627\u0644\u0628\u0646\u0627\u0621 \u0645\u0646 \u0627\u0644\u0623\u0631\u0636",bNote:"\u062A\u0635\u0648\u0651\u0631 \u0623\u0648\u0651\u0644\u064A \u0648\u0644\u064A\u0633 \u0645\u062E\u0637\u0637\u0627\u064B \u0647\u0646\u062F\u0633\u064A\u0627\u064B. \u0627\u0644\u0627\u0631\u062A\u062F\u0627\u062F\u0627\u062A \u0648\u0646\u0633\u0628\u0629 \u0627\u0644\u0628\u0646\u0627\u0621 \u0648\u0639\u062F\u062F \u0627\u0644\u0637\u0648\u0627\u0628\u0642 \u062A\u062D\u062F\u0651\u062F\u0647\u0627 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0646\u0638\u0651\u0645\u0629 \u0648\u0627\u0644\u0645\u0647\u0646\u062F\u0633.",bSend:"\u0623\u0631\u0633\u0644 \u0627\u0644\u062A\u0635\u0648\u0651\u0631 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",bShot:"\u0635\u0648\u0631\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u0643\u0629",bMsg:(n,t,e,i)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u062A\u0635\u0648\u0651\u0631\u062A \u0628\u064A\u062A\u0627\u064B \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629 \u0631\u0642\u0645 ${n} \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F: ${t}\u060C \u0628\u0646\u0627\u0621 \u0646\u062D\u0648 ${e} \u0645\xB2.
${i}`,bFlN:n=>n===1?"\u0637\u0627\u0628\u0642 \u0648\u0627\u062D\u062F":n===2?"\u0637\u0627\u0628\u0642\u0627\u0646":"3 \u0637\u0648\u0627\u0628\u0642",card:"\u0635\u0648\u0631\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u0643\u0629",cardT:"\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0642\u0637\u0639\u0629",cardGet:"\u062D\u0641\u0638 \u0627\u0644\u0635\u0648\u0631\u0629",cardShare:"\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0635\u0648\u0631\u0629",cardFoot:"\u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u062A\u0648\u0636\u064A\u062D\u060C \u0648\u0627\u0644\u0645\u0631\u062C\u0639 \u0647\u0648 \u0627\u0644\u0642\u0648\u0634\u0627\u0646 \u0648\u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A",list:"\u0642\u0627\u0626\u0645\u062A\u064A",listN:n=>`\u0642\u0627\u0626\u0645\u062A\u064A (${n})`,listE:"\u0623\u0636\u0641 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u062A\u064A \u062A\u0639\u062C\u0628\u0643 \u0644\u062A\u0642\u0627\u0631\u0646\u0647\u0627 \u0648\u062A\u0631\u0633\u0644\u0647\u0627 \u0628\u0631\u0633\u0627\u0644\u0629 \u0648\u0627\u062D\u062F\u0629.",listSend:"\u0623\u0631\u0633\u0644 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",listM:(n,t)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0647\u0630\u0647 \u0627\u0644\u0642\u0637\u0639 \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631:
${n}
${t}`,cmp:["\u0627\u0644\u0645\u0633\u0627\u062D\u0629","\u0627\u0644\u0633\u0639\u0631 \u064A\u0628\u062F\u0623 \u0645\u0646","\u0627\u0644\u0648\u0627\u062C\u0647\u0627\u062A","\u0627\u0644\u0634\u0627\u0631\u0639","\u0634\u0645\u0633 \u0627\u0644\u0634\u062A\u0627\u0621","\u0627\u0644\u0645\u0634\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629","\u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629"],del:"\u062D\u0630\u0641",hrs:n=>`${n} \u0633\u0627\u0639\u0627\u062A`,min:n=>n<=1?"\u0645\u0642\u0627\u0628\u0644\u0647\u0627":`${n} \u062F`,gT:"\u0623\u0631\u0627\u0636\u064D \u0645\u0641\u0636\u0651\u0644\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0633\u0643\u0646\u064A\u0629",gSub:"\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0645\u0646 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u062A\u062C\u0627\u0648\u0631\u0629 \u062A\u064F\u0634\u062A\u0631\u0649 \u0645\u0639\u0627\u064B\u060C \u0644\u062A\u0635\u0628\u062D \u0623\u0631\u0636\u0627\u064B \u0648\u0627\u062D\u062F\u0629 \u0643\u0628\u064A\u0631\u0629.",gN:["\u0623","\u0628","\u062C","\u062F","\u0647\u0640","\u0648","\u0632"],grp:"\u0645\u062C\u0645\u0648\u0639\u0629",gAv:(n,t)=>n===t?`${t} \u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629`:`${n} \u0645\u0646 ${t} \u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629`,gB:"\u0627\u0637\u0644\u0628 \u0639\u0631\u0636 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",gM:(n,t,e)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0645\u062C\u0645\u0648\u0639\u0629 ${n} \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F (\u0627\u0644\u0642\u0637\u0639 ${t}) \u0644\u0645\u0634\u0631\u0648\u0639 \u0633\u0643\u0646\u064A
${e}`,gUse:"\u062A\u0635\u0644\u062D \u0644\u0641\u0644\u0644 \u0634\u0628\u0647 \u0645\u062A\u0644\u0627\u0635\u0642\u0629\u060C \u0623\u0648 \u0641\u064A\u0644\u0627 \u0643\u0628\u064A\u0631\u0629 \u0645\u0639 \u062D\u062F\u064A\u0642\u0629 \u0648\u0645\u0633\u0628\u062D\u060C \u0623\u0648 \u0645\u062C\u0645\u0639 \u0634\u0642\u0642 \u0633\u0643\u0646\u064A\u0629.",gPrice:"\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0644\u0645\u0632\u064A\u062F \u0645\u0646 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0623\u0648 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0639\u0631\u0636 \u062E\u0627\u0635 \u0644\u0644\u0645\u062C\u0645\u0648\u0639\u0629",gTot:n=>`${n} \u0645\xB2 \u0645\u0639\u0627\u064B`,vT:"\u0641\u064A\u0644\u0627 \u0641\u0627\u062E\u0631\u0629 \u0644\u0644\u0628\u064A\u0639 \u0623\u0648 \u0627\u0644\u0625\u064A\u062C\u0627\u0631",vTag:"\u0641\u064A\u0644\u0627",vSub:"\u0627\u0644\u0642\u0637\u0639\u0629 225\u060C \u0633\u0643\u0646 \u0633\u0627\u0628\u0642 \u0644\u0644\u0633\u0641\u0627\u0631\u0629 \u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629 \u0644\u0645\u062F\u0629 4 \u0633\u0646\u0648\u0627\u062A",vSale:"\u0627\u0644\u0628\u064A\u0639",vYear:"\u0627\u0644\u0625\u064A\u062C\u0627\u0631 \u0627\u0644\u0633\u0646\u0648\u064A",vMonth:"\u0627\u0644\u0625\u064A\u062C\u0627\u0631 \u0627\u0644\u0634\u0647\u0631\u064A",vDep:"+ \u062A\u0623\u0645\u064A\u0646 \u0645\u0633\u062A\u0631\u062F",vLand:"\u0627\u0644\u0623\u0631\u0636",vBuilt:"\u0627\u0644\u0628\u0646\u0627\u0621",vRooms:(n,t)=>`${n} \u063A\u0631\u0641 \u0646\u0648\u0645\u060C ${t} \u062D\u0645\u0627\u0645\u0627\u062A`,vWa:"\u0627\u0633\u062A\u0641\u0633\u0631 \u0639\u0646 \u0627\u0644\u0641\u064A\u0644\u0627",vMsg:"\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0627\u0644\u0641\u064A\u0644\u0627 (\u0627\u0644\u0642\u0637\u0639\u0629 225) \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631",vAll:"\u0643\u0644 \u0627\u0644\u0635\u0648\u0631",vReel:"\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0641\u064A\u0644\u0627",vList:"\u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0639\u0644\u0649 \u0627\u0644\u0633\u0648\u0642 \u0627\u0644\u0645\u0641\u062A\u0648\u062D",vFeat:["\u0645\u0633\u0628\u062D \u062E\u0627\u0635 \u0648\u062D\u062F\u0627\u0626\u0642 \u0623\u0645\u0627\u0645\u064A\u0629 \u0648\u062E\u0644\u0641\u064A\u0629 \u0648\u062A\u0631\u0627\u0633\u0627\u062A \u0648\u0628\u0644\u0643\u0648\u0646\u0627\u062A \u0648\u0631\u0648\u0641","\u0648\u0627\u062C\u0647\u0627\u062A \u062D\u062C\u0631 \u0637\u0628\u064A\u0639\u064A\u060C \u0645\u0637\u0628\u062E \u0645\u062C\u0647\u0632\u060C \u062E\u0632\u0627\u0626\u0646 \u062D\u0627\u0626\u0637\u060C \u0641\u0631\u0646 \u0648\u062B\u0644\u0627\u062C\u0629 \u0648\u063A\u0633\u0627\u0644\u0629","\u062A\u062F\u0641\u0626\u0629 \u0623\u0631\u0636\u064A\u0629 \u0648\u062A\u0643\u064A\u064A\u0641\u060C \u0634\u0628\u0627\u0628\u064A\u0643 \u062F\u0628\u0644 \u062C\u0644\u0627\u0633\u060C \u0623\u0628\u0627\u062C\u0648\u0631\u0627\u062A \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629","\u063A\u0631\u0641\u0629 \u062E\u0627\u062F\u0645\u0629 \u0648\u063A\u0631\u0641\u0629 \u063A\u0633\u064A\u0644 \u0648\u0645\u062E\u0632\u0646 \u0648\u0645\u0646\u0637\u0642\u0629 \u0634\u0648\u0627\u0621 \u0648\u0643\u0631\u0627\u062C"],sun:"\u0627\u0644\u0634\u0645\u0633",days:["\u0627\u0644\u064A\u0648\u0645","\u0627\u0644\u0635\u064A\u0641","\u0627\u0644\u0634\u062A\u0627\u0621"],sunT:"\u0633\u0627\u0639\u0629 \u0627\u0644\u064A\u0648\u0645",rise:"\u0627\u0644\u0634\u0631\u0648\u0642",set:"\u0627\u0644\u063A\u0631\u0648\u0628",part:n=>n,parts:["\u0627\u0644\u0644\u064A\u0644","\u0627\u0644\u0641\u062C\u0631","\u0627\u0644\u0635\u0628\u0627\u062D","\u0627\u0644\u0636\u062D\u0649","\u0627\u0644\u0638\u0647\u0631","\u0627\u0644\u0639\u0635\u0631","\u0627\u0644\u063A\u0631\u0648\u0628","\u0627\u0644\u0645\u0633\u0627\u0621"],sunHint:"\u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0645\u0633",home:"\u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0643\u0627\u0645\u0644\u0627\u064B",north2:"\u0625\u0644\u0649 \u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u0634\u0645\u0627\u0644",menu:"\u0627\u0644\u0642\u0627\u0626\u0645\u0629",more:"\u0639\u0646 \u0627\u0644\u0645\u0634\u0631\u0648\u0639",tour:"\u0634\u0627\u0647\u062F \u0627\u0644\u062C\u0648\u0644\u0629",tourS:"\u0646\u062D\u0648 \u062F\u0642\u064A\u0642\u0629",stop:"\u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u062C\u0648\u0644\u0629",ar:"\u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u0643",arS:"\u0628\u0627\u0644\u0648\u0627\u0642\u0639 \u0627\u0644\u0645\u0639\u0632\u0651\u0632 \u0639\u0644\u0649 \u0627\u0644\u0647\u0627\u062A\u0641",arQ:"\u0627\u0645\u0633\u062D \u0627\u0644\u0631\u0645\u0632 \u0628\u0647\u0627\u062A\u0641\u0643 \u0644\u064A\u0638\u0647\u0631 \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u0643.",arI:"\u064A\u0641\u062A\u062D \u0639\u0644\u0649 iPhone \u0641\u064A Safari\u060C \u0648\u0639\u0644\u0649 Android \u064A\u062D\u062A\u0627\u062C \u062E\u062F\u0645\u0627\u062A Google \u0644\u0644\u0648\u0627\u0642\u0639 \u0627\u0644\u0645\u0639\u0632\u0651\u0632.",arTap:"\u0627\u0644\u0645\u0633 \u0627\u0644\u0635\u0648\u0631\u0629 \u0644\u064A\u0638\u0647\u0631 \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u0643.",arGo:"\u0636\u0639\u0647 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u064A",scan:"\u0627\u0645\u0633\u062D \u0627\u0644\u0631\u0645\u0632 \u0644\u062A\u0641\u062A\u062D\u0647\u0627 \u0639\u0644\u0649 \u0647\u0627\u062A\u0641\u0643",tv:"\u0648\u0636\u0639 \u0634\u0627\u0634\u0629 \u0627\u0644\u0645\u0643\u062A\u0628",tvS:"\u0639\u0631\u0636 \u062A\u0644\u0642\u0627\u0626\u064A \u0645\u0639 \u0631\u0645\u0632 \u0644\u0643\u0644 \u0642\u0637\u0639\u0629",real:"\u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u062D\u0627\u0644\u064A",realS:"\u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0639\u0644\u0649 \u0635\u0648\u0631\u0629 \u0627\u0644\u0642\u0645\u0631 \u0627\u0644\u0635\u0646\u0627\u0639\u064A",svcT:"\u0643\u0648\u0645\u0628\u0627\u0648\u0646\u062F \u0645\u063A\u0644\u0642 \u0628\u0643\u0644 \u0627\u0644\u062E\u062F\u0645\u0627\u062A",svc:[["\u0643\u0648\u0645\u0628\u0627\u0648\u0646\u062F \u0645\u063A\u0644\u0642","\u062D\u0631\u0627\u0633\u0629 24 \u0633\u0627\u0639\u0629"],["\u0625\u0646\u062A\u0631\u0646\u062A \u0641\u0627\u064A\u0628\u0631","\u0643\u0647\u0631\u0628\u0627\u0621\u060C \u0645\u064A\u0627\u0647\u060C \u0635\u0631\u0641 \u0635\u062D\u064A"],["\u062D\u062F\u0627\u0626\u0642 \u0648\u0645\u0633\u0627\u062D\u0627\u062A \u062E\u0636\u0631\u0627\u0621","\u0625\u0633\u0637\u0628\u0644 \u062E\u064A\u0648\u0644\u060C \u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u064A\u0648\u063A\u0627"],["\u0642\u0631\u0628 \u0627\u0644\u0645\u062F\u0627\u0631\u0633","ICS \u0648\u0627\u0644\u0634\u0648\u064A\u0641\u0627\u062A \u0648\u0627\u0644\u062C\u0627\u0645\u0639\u0627\u062A"],["15 \u062F\u0642\u064A\u0642\u0629 \u0625\u0644\u0649 \u0643\u0627\u0631\u064A\u062F\u0648\u0631 \u0639\u0628\u062F\u0648\u0646","25 \u062F\u0642\u064A\u0642\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0637\u0627\u0631"],["\u062E\u062F\u0645\u0627\u062A \u0642\u0631\u064A\u0628\u0629","\u0645\u0633\u062C\u062F\u060C \u0635\u064A\u062F\u0644\u064A\u0629\u060C \u0633\u0648\u0628\u0631\u0645\u0627\u0631\u0643\u062A"]],near:"\u0627\u0644\u0645\u0633\u0627\u0641\u0627\u062A \u0645\u0646 \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F",nearL:[["\u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u062F\u0648\u0644\u064A\u0629 (ICS)","5\u201310 \u062F"],["\u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629 \u0627\u0644\u0623\u0631\u062F\u0646\u064A\u0629","10 \u062F"],["\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u0634\u0648\u064A\u0641\u0627\u062A","10\u201315 \u062F"],["\u0643\u0627\u0631\u064A\u062F\u0648\u0631 \u0639\u0628\u062F\u0648\u0646","15 \u062F"],["\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0628\u062A\u0631\u0627 \u0648\u0627\u0644\u0632\u064A\u062A\u0648\u0646\u0629","15\u201320 \u062F"],["\u0645\u0637\u0627\u0631 \u0627\u0644\u0645\u0644\u0643\u0629 \u0639\u0644\u064A\u0627\u0621","25 \u062F"]],contact:"\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627",loc:"\u0646\u0627\u0639\u0648\u0631\u060C \u0639\u0645\u0651\u0627\u0646",how:"\u0643\u064A\u0641 \u0628\u064F\u0646\u064A \u0627\u0644\u0645\u062C\u0633\u0651\u0645",howT:"\u062D\u062F\u0648\u062F \u0627\u0644\u0642\u0637\u0639 \u0648\u0627\u0644\u0634\u0648\u0627\u0631\u0639 \u0645\u0646 \u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A\u060C \u0648\u0627\u0631\u062A\u0641\u0627\u0639\u0627\u062A \u0627\u0644\u0623\u0631\u0636 \u0645\u0646 \u0645\u0646\u0627\u0633\u064A\u0628 \u0627\u0644\u0634\u0648\u0627\u0631\u0639 \u0627\u0644\u0645\u0643\u062A\u0648\u0628\u0629 \u0639\u0644\u064A\u0647 \u0648\u0645\u0646 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0631\u062A\u0641\u0627\u0639 \u0639\u0627\u0645\u0629\u060C \u0648\u0627\u0644\u0634\u0645\u0633 \u0645\u062D\u0633\u0648\u0628\u0629 \u0644\u0645\u0648\u0642\u0639 \u0646\u0627\u0639\u0648\u0631 \u0641\u064A \u0643\u0644 \u0633\u0627\u0639\u0629. \u0623\u0634\u0643\u0627\u0644 \u0627\u0644\u0628\u064A\u0648\u062A \u0648\u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0623\u0634\u062C\u0627\u0631 \u062A\u0642\u0631\u064A\u0628\u064A\u0629 \u0645\u0646 \u0635\u0648\u0631\u0629 \u062C\u0648\u064A\u0629\u060C \u0648\u0642\u062F \u064A\u0643\u0648\u0646 \u0628\u0639\u0636\u0647\u0627 \u062A\u063A\u064A\u0651\u0631. \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639: Terrain Tiles \u0648SRTM \u0628\u0625\u0630\u0646 \u0645\u0646 \u0647\u064A\u0626\u0629 \u0627\u0644\u0645\u0633\u062D \u0627\u0644\u062C\u064A\u0648\u0644\u0648\u062C\u064A \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A\u0629 (USGS).",copied:"\u0646\u064F\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637",err:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u062C\u0633\u0651\u0645. \u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.",retry:"\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629",nogl:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u0639\u0631\u0636 \u0627\u0644\u0645\u062C\u0633\u0651\u0645. \u0627\u0641\u062A\u062D \u0627\u0644\u0635\u0641\u062D\u0629 \u0641\u064A Chrome \u0623\u0648 Safari\u060C \u0623\u0648 \u0627\u0633\u062A\u0639\u0645\u0644 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u062D\u0627\u0644\u064A.",noFind:n=>`\u0627\u0644\u0642\u0637\u0639\u0629 ${n} \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0636\u0629 \u0644\u0644\u0628\u064A\u0639`,shareT:n=>`\u0627\u0644\u0642\u0637\u0639\u0629 ${n} \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631\u060C \u0639\u0645\u0651\u0627\u0646`,shareAll:"\u0623\u0631\u0627\u0636\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631\u060C \u0639\u0645\u0651\u0627\u0646",tags:{corner:"\u0632\u0627\u0648\u064A\u0629",park:"\u0642\u0631\u064A\u0628\u0629 \u0645\u0646 \u0627\u0644\u062D\u062F\u064A\u0642\u0629",open:"\u0625\u0637\u0644\u0627\u0644\u0629 \u0645\u0641\u062A\u0648\u062D\u0629",morning:"\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D",evening:"\u0634\u0645\u0633 \u0627\u0644\u0639\u0635\u0631",wide:n=>`\u0634\u0627\u0631\u0639 ${n} \u0645`,flat:"\u0634\u0628\u0647 \u0645\u0633\u062A\u0648\u064A\u0629",two:"\u0639\u0644\u0649 \u0634\u0627\u0631\u0639\u064A\u0646",proj:n=>`\u0645\u062C\u0645\u0648\u0639\u0629 ${n}`,film:"\u0641\u064A\u062F\u064A\u0648 \u062C\u0648\u064A",big:"\u0645\u0633\u0627\u062D\u0629 \u0643\u0628\u064A\u0631\u0629",reg:"\u0634\u0643\u0644 \u0645\u0646\u062A\u0638\u0645"},cap:["\u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F\u060C \u0646\u0627\u0639\u0648\u0631","\u0643\u0648\u0645\u0628\u0627\u0648\u0646\u062F \u0645\u063A\u0644\u0642 \u0628\u062D\u0631\u0627\u0633\u0629 24 \u0633\u0627\u0639\u0629","\u062D\u062F\u0627\u0626\u0642 \u0648\u0645\u0633\u0627\u062D\u0627\u062A \u062E\u0636\u0631\u0627\u0621 \u0628\u064A\u0646 \u0627\u0644\u0628\u064A\u0648\u062A","\u0641\u064A\u0644\u0627 \u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0628\u064A\u0639 \u0623\u0648 \u0627\u0644\u0625\u064A\u062C\u0627\u0631","\u0627\u062E\u062A\u0631 \u0642\u0637\u0639\u062A\u0643\u060C \u0643\u0644 \u0642\u0637\u0639\u0629 \u062E\u0636\u0631\u0627\u0621 \u0645\u062A\u0627\u062D\u0629","\u0642\u0641 \u0639\u0644\u064A\u0647\u0627 \u0648\u0627\u0646\u0638\u0631 \u062D\u0648\u0644\u0643","\u0643\u0627\u0631\u064A\u062F\u0648\u0631 \u0639\u0628\u062F\u0648\u0646 \u0639\u0644\u0649 \u0628\u0639\u062F 15 \u062F\u0642\u064A\u0642\u0629"],park:"\u0627\u0644\u062D\u062F\u064A\u0642\u0629",parkS:"\u0646\u062D\u0648 10,700 \u0645\xB2 \u0648\u0645\u0644\u0639\u0628"},en:{dir:"ltr",other:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",otherL:"\u0639",title:"GreenLand \xB7 Pick your plot",h1:"Pick your plot at GreenLand",sub:"A living model built from the land plan and its street levels. Tap any green plot.",load:"Getting the pictures ready",go:"Start",ask:"Example: corner, about 700 m\xB2",askL:"Describe what you want",mic:"Speak instead of typing",hear:"Listening\u2026",micErr:"The microphone is not available here. Type what you want.",clear:"Clear search",chips:[["s600","Under 600 m\xB2"],["corner","Corner"],["park","Near the park"],["open","Open view"],["morning","Morning sun"],["proj","For projects"],["villa","The villa"]],availN:n=>`${n} plot${n===1?"":"s"} available`,matchN:n=>n===0?"No plot matches this right now":`${n} plot${n===1?" matches":"s match"}`,none:"Try a wider size or type a plot number, or message us and we will tell you when a similar plot opens.",noneB:"Tell me on WhatsApp",noneM:n=>`Hello, I'm looking for a GreenLand plot like this: ${n}`,sort:"Sort",sorts:[["asc","Size: smallest first"],["desc","Size: largest first"],["num","Plot number"]],sortBest:"Best match first",plot:"Plot",A:"Available",R:"Reserved",m2:"m\xB2",m:"m",jod:"JOD",from:n=>`From ${n} JOD`,fromS:n=>`From ${n} JOD/m\xB2. Final price on request`,onReq:"Price on request",wa:"WhatsApp",call:"Call",route:"Directions",share:"Share",save:"Add to my list",saved:"In my list",close:"Close",back:"Back",waTop:"Hello, I would like to ask about GreenLand plots",waPlot:(n,t,e)=>`Hello, I'd like to book / ask about plot ${n}${t?` (${t})`:""} at GreenLand, Naour
${e}`,waRes:(n,t)=>`Hello, plot ${n} is reserved. Please tell me if it becomes available.
${t}`,resB:"Tell me if it opens",stand:"Stand on it",standT:"The view from the plot",build:"Build on it",buildT:"Imagine your house",film:"Aerial video",filmT:n=>`Filmed on ${n}`,filmNote:"Plot outlines drawn on the video are approximate, with statuses as of the day it was made.",shape:"Shape and sides",appr:"\u2248 length measured on the plan",street:n=>`${n} m street`,north:"North",facts:"What the model says about it",D:{N:"North",NE:"North-east",E:"East",SE:"South-east",S:"South",SW:"South-west",W:"West",NW:"North-west"},DN:{N:"the north",NE:"the north-east",E:"the east",SE:"the south-east",S:"the south",SW:"the south-west",W:"the west",NW:"the north-west"},fFront:"Street front",fFront2:"Fronts on two streets",fCorner:"Corner",fCornerV:(n,t)=>`Corner of two streets: ${n} m and ${t} m`,fSun:"Direct sun",fSunV:(n,t)=>`About ${n} hours in winter and ${t} in summer`,fWalk:"Walk to the park",fWalkV:(n,t)=>n<=1?"Across from the park":`About ${n} min (${t} m)`,fLevel:"Level change inside the plot",fLevelV:(n,t)=>`About ${n} m, falling towards ${t}`,fLevelF:"Almost level",fView:"View from the first floor",fViewV:(n,t)=>`About ${n}% open, widest towards ${t}`,fNb:"Available plots next to it",fGrp:n=>`Part of group ${n}, preferred for residential projects`,factNote:"Estimates worked out from the plan, the street levels and the houses standing today, trees not counted.",sunBar:"Hours of sun on the plot",sw:"Winter",ss:"Summer",off:"Disclaimer: the map, areas and side lengths shown here are for illustration only and may contain errors. The only official references for areas and boundaries are the land plan, the title deed (Qoushan) and the site plan.",naT:"This plot is not available",eye:["Ground","First floor","Roof"],eyeH:["1.7","5","8.4"],look:"Drag to look around",turnOn:"Move your phone to look",exit:"Leave",standOn:n=>`You are on plot ${n}`,standNote:"Nearby houses are approximate in shape and height.",bFl:"Floors",bSize:"Floor area",bRoof:"Roof",bRoofs:["Tiled","Flat"],bStone:"Stone",stones:["White","Cream","Sand","Rose"],bPool:"Pool",bTrees:"Trees",bTotal:"Total built",bGarden:"Garden and yards",bCover:"Share of the land built",bNote:"A first idea, not an engineering drawing. Setbacks, built share and number of floors are set by the planning authority and your engineer.",bSend:"Send this idea on WhatsApp",bShot:"Picture to share",bMsg:(n,t,e,i)=>`Hello, I imagined a house on plot ${n} at GreenLand: ${t}, about ${e} m\xB2 built.
${i}`,bFlN:n=>n===1?"one floor":`${n} floors`,card:"Picture to share",cardT:"Plot card",cardGet:"Save picture",cardShare:"Send picture",cardFoot:"Areas are for illustration. The title deed and land plan are the reference",list:"My list",listN:n=>`My list (${n})`,listE:"Add the plots you like to compare them and send them in one message.",listSend:"Send the list on WhatsApp",listM:(n,t)=>`Hello, I'd like to ask about these plots at GreenLand, Naour:
${n}
${t}`,cmp:["Area","Price from","Fronts","Street","Winter sun","Walk to park","View"],del:"Remove",hrs:n=>`${n} h`,min:n=>n<=1?"Across":`${n} min`,gT:"Preferred for residential projects",gSub:"Groups of neighbouring plots sold together as one large piece of land.",gN:["A","B","C","D","E","F","G"],grp:"Group",gAv:(n,t)=>n===t?`${t} plots available`:`${n} of ${t} plots available`,gB:"Request a group offer",gM:(n,t,e)=>`Hello, I'd like to ask about group ${n} at GreenLand (plots ${t}) for a residential project
${e}`,gUse:"Suits semi-detached villas, one large villa with a garden and pool, or an apartment complex.",gPrice:"Contact us for more information or a group offer",gTot:n=>`${n} m\xB2 together`,vT:"Luxury villa for sale or rent",vTag:"Villa",vSub:"Plot 225, former French Embassy residence for 4 years",vSale:"Sale",vYear:"Yearly rent",vMonth:"Monthly rent",vDep:"+ refundable deposit",vLand:"Land",vBuilt:"Built",vRooms:(n,t)=>`${n} bedrooms, ${t} bathrooms`,vWa:"Ask about the villa",vMsg:"Hello, I'd like to ask about the villa (plot 225) at GreenLand, Naour",vAll:"All photos",vReel:"Villa video",vList:"Listing on OpenSooq",vFeat:["Private pool, front and rear gardens, terraces, balconies and roof","Natural stone fronts, fitted kitchen, built-in wardrobes, oven, fridge and washer","Underfloor heating and A/C, double glazing, electric shutters","Maid's room, laundry, storage, BBQ area and garage"],sun:"Sun",days:["Today","Summer","Winter"],sunT:"Hour of the day",rise:"Sunrise",set:"Sunset",part:n=>n,parts:["Night","Dawn","Morning","Late morning","Midday","Afternoon","Sunset","Evening"],sunHint:"Drag the sun",home:"Whole project",north2:"Turn to north",menu:"Menu",more:"About",tour:"Watch the tour",tourS:"About a minute",stop:"Stop the tour",ar:"The model on your table",arS:"Augmented reality on your phone",arQ:"Scan with your phone to see the model on your table.",arI:"Opens on iPhone in Safari. On Android it needs Google Play Services for AR.",arTap:"Tap the picture to see the model on your table.",arGo:"Put it on my table",scan:"Scan to open it on your phone",tv:"Office screen mode",tvS:"Runs by itself, with a code for every plot",real:"The current site",realS:"The map on a satellite picture",svcT:"A gated compound with every service",svc:[["Gated compound","24/7 security"],["Fibre internet","Electricity, water, sewage"],["Parks and green spaces","Horse stable, yoga studio"],["Near schools","ICS, Choueifat and universities"],["15 min to Abdoun Corridor","25 min to the airport"],["Services nearby","Mosque, pharmacy, supermarket"]],near:"Distances from GreenLand",nearL:[["ICS International School","5\u201310 min"],["German Jordanian University","10 min"],["Choueifat School","10\u201315 min"],["Abdoun Corridor","15 min"],["Petra and Al-Zaytoonah Univ.","15\u201320 min"],["Queen Alia Airport","25 min"]],contact:"Contact us",loc:"Naour, Amman",how:"How the model was made",howT:"Plot and street outlines come from the land plan, ground heights from the street levels written on it and public elevation data, and the sun is worked out for Naour at every hour. House shapes and tree positions are approximate, from an aerial picture, and some may have changed. Elevation data: Terrain Tiles, SRTM courtesy of the U.S. Geological Survey.",copied:"Link copied",err:"The model did not load. Check your connection and try again.",retry:"Try again",nogl:"This browser cannot show the model. Open the page in Chrome or Safari, or use the current site.",noFind:n=>`Plot ${n} is not for sale`,shareT:n=>`Plot ${n} at GreenLand - Naour, Amman`,shareAll:"GreenLand plots - Naour, Amman",tags:{corner:"Corner",park:"Near the park",open:"Open view",morning:"Morning sun",evening:"Afternoon sun",wide:n=>`${n} m street`,flat:"Almost level",two:"Two streets",proj:n=>`Group ${n}`,film:"Aerial video",big:"Large",reg:"Regular shape"},cap:["GreenLand, Naour","A gated compound with 24/7 security","Parks and green spaces between the houses","A finished villa for sale or rent","Pick your plot: every green one is available","Stand on it and look around","Abdoun Corridor is 15 minutes away"],park:"The park",parkS:"About 10,700 m\xB2 and a pitch"}};var q_=n=>n.toLowerCase().replace(/[\u0660-\u0669]/g,t=>t.charCodeAt(0)-1632).replace(/[\u06f0-\u06f9]/g,t=>t.charCodeAt(0)-1776).replace(/[\u064b-\u0652\u0640]/g,"").replace(/[أإآٱ]/g,"\u0627").replace(/ة/g,"\u0647").replace(/ى/g,"\u064A").replace(/ؤ/g,"\u0648").replace(/ئ/g,"\u064A").replace(/٬/g,",").replace(/(\d)[,٫](?=\d{3}(\D|$))/g,"$1").replace(/\s+/g," ").trim(),g0=(n,...t)=>t.some(e=>n.includes(e)),$_=[[/^(ثلاث|تلات|تلت|ثلث)ما?يه$/,300],[/^ا?ربعما?يه$/,400],[/^خمسما?يه$/,500],[/^ستما?يه$/,600],[/^سبعما?يه$/,700],[/^[ثت]ما?ني?ما?يه$/,800],[/^تسعما?يه$/,900],[/^ما?يت(ين|ان)$/,200],[/^ما?يه$/,100]],X_={\u0639\u0634\u0631\u0647:10,\u0639\u0634\u0631\u064A\u0646:20,\u062B\u0644\u0627\u062B\u064A\u0646:30,\u062A\u0644\u0627\u062A\u064A\u0646:30,\u0627\u0631\u0628\u0639\u064A\u0646:40,\u062E\u0645\u0633\u064A\u0646:50,\u0633\u062A\u064A\u0646:60,\u0633\u0628\u0639\u064A\u0646:70,\u062B\u0645\u0627\u0646\u064A\u0646:80,\u062A\u0645\u0627\u0646\u064A\u0646:80,\u062A\u0633\u0639\u064A\u0646:90},Hf={\u0627\u0644\u0641:1e3,\u0627\u0644\u0641\u064A\u0646:2e3},j_=["one","two","three","four","five","six","seven","eight","nine"],Gf=n=>{let t=$_.find(e=>e[0].test(n));return t?t[1]:0};function K_(n){let t=n.split(" "),e=[],i=(r,a)=>a(r)?["",r]:/^[وبل]./.test(r)&&a(r.slice(1))?[r[0],r.slice(1)]:null,s=r=>{let a=t[r]||"";return a[0]==="\u0648"&&X_[a.slice(1)]||0};for(let r=0;r<t.length;r++){let a=i(t[r],Gf),o="",l=0;if(a){o=a[0],l=Gf(a[1]);let c=s(r+1);c&&(l+=c,r++)}else if((a=i(t[r],c=>Hf[c]))&&!/\d$/.test(e[e.length-1]||"")){let c=t[r+1]||"",f=c[0]==="\u0648"?Gf(c.slice(1)):0;if(f){l=Hf[a[1]]+f,o=a[0],r++;let u=s(r+1);u&&(l+=u,r++)}else(!c||/^(متر|م|م2|م²)$/.test(c))&&(l=Hf[a[1]],o=a[0])}e.push(l?(o?o+" ":"")+l:t[r])}return e.join(" ").replace(/\b(one|two|three|four|five|six|seven|eight|nine) hundred(?: (?:and )?fifty)?/g,(r,a)=>(j_.indexOf(a)+1)*100+(r.endsWith("fifty")?50:0))}function v0(n,t){let e=K_(q_(n)),i={text:e,want:[]};if(!e)return i;if(/^#?\d{3}$/.test(e))return i.id=e.replace("#",""),i;let s=e.match(/(?:قطعه|قطعة|رقم|plot|lot|no\.?|#)\s*(?:رقم)?\s*#?\s*(\d{3})(?!\s*(?:م\b|متر|m\b|m2|m²|sqm))/);s&&(i.idm=s[1]);let r=[];e=e.replace(/(\d+(?:\.\d+)?)\s*(?:الف|الاف|k\b|thousand)(\s*(?:دينار|jod|jd|د\.?ا))?/g,(h,d)=>(r.push(+d*1e3)," $ ")).replace(/(\d{5,7})\s*(?:دينار|jod|jd|د\.?ا)?/g,(h,d)=>(r.push(+d)," $ ")),r.length===2?(i.pmin=Math.min(...r),i.pmax=Math.max(...r)):r.length===1&&(/(اكثر من|فوق|over|above|more than)[^$]{0,14}\$/.test(e)?i.pmin=r[0]:i.pmax=r[0]*(/(حوالي|تقريبا|حدود|نحو|around|about)[^$]{0,14}\$/.test(e)?1.08:1)),e=e.replace(/(شارع|عرض)( عرضه| ب?عرض)? (عشرين|عشره|اثني عشر|اثنعش|اتنعش|اطنعش|اربعه عشر|اربعطعش|اربعتعش|سته عشر|ستطعش|ستتعش)(?= |$)/g,(h,d,p,v)=>d+" "+(v==="\u0639\u0634\u0631\u064A\u0646"?20:v==="\u0639\u0634\u0631\u0647"?10:/^ا[ثتط]/.test(v)?12:/^ار/.test(v)?14:16));let a=e.match(/(?:شارع|street|road)[^\d]{0,10}(\d{2})(?!\d)/);a&&(i.wide=+a[1],e=e.replace(a[0]," ")),/(قطعتين|متجاور|متلاصق|جنب بعض|two plots|next to each other|adjacent|side by side|2 plots)/.test(e)&&i.want.push("pair");let l="(\\d{3,4})",c=h=>e.match(new RegExp(h)),f;(f=c(`(?:\u0628\u064A\u0646|\u0645\u0646|between|from)?\\s*${l}\\s*(?:\u0645|\u0645\u062A\u0631|\u06452|\u0645\xB2|m2|m\xB2|sqm)?\\s*(?:\u0648|\u0627\u0644\u064A|\u0644|\u0644\u0640|-|\u2013|to|and)\\s*(?:\u0627\u0644)?${l}`))?(i.min=Math.min(+f[1],+f[2]),i.max=Math.max(+f[1],+f[2])):(f=c(`(?:\u0627\u0642\u0644 \u0645\u0646|\u062A\u062D\u062A|\u0645\u0627 \u062A\u0632\u064A\u062F \u0639\u0646|\u0644\u0627 \u062A\u0632\u064A\u062F \u0639\u0646|\u0627\u0635\u063A\u0631 \u0645\u0646|under|below|less than|up to|max|smaller than)\\s*${l}`))?i.max=+f[1]:(f=c(`(?:\u0627\u0643\u062B\u0631 \u0645\u0646|\u0627\u0643\u0628\u0631 \u0645\u0646|\u0641\u0648\u0642|\u0639\u0644\u064A \u0627\u0644\u0627\u0642\u0644|\u0644\u0627 \u062A\u0642\u0644 \u0639\u0646|\u0645\u0627 \u062A\u0642\u0644 \u0639\u0646|over|above|more than|at least|min|bigger than|larger than)\\s*${l}`))?i.min=+f[1]:!i.idm&&(f=c(`(?:^|[^\\d])${l}(?:[^\\d]|$)`))&&(i.near=+f[1]);let u=(h,...d)=>{g0(e,...d)&&i.want.push(h)};return u("corner","\u0632\u0627\u0648\u064A","\u0643\u0648\u0631\u0646\u0631","\u0631\u0643\u0646","corner"),u("two","\u0634\u0627\u0631\u0639\u064A\u0646","two streets","\u0648\u0627\u062C\u0647\u062A\u064A\u0646"),u("park","\u062D\u062F\u064A\u0642","\u0628\u0627\u0631\u0643","\u0627\u0644\u0639\u0627\u0628","\u0627\u0648\u0644\u0627\u062F","\u0627\u0637\u0641\u0627\u0644","park","playground","kids","garden near"),u("open","\u0627\u0637\u0644\u0627\u0644","\u0645\u0637\u0644","\u0645\u0646\u0638\u0631","\u0645\u0643\u0634\u0648\u0641","\u0645\u0641\u062A\u0648\u062D","view","open","overlook"),u("morning","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u062D","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D","\u0627\u0644\u0635\u0628\u062D","\u0635\u0628\u0627\u062D","\u0634\u0631\u0642\u064A","morning","sunrise","east"),u("evening","\u0627\u0644\u0639\u0635\u0631","\u063A\u0631\u0648\u0628","\u0627\u0644\u0645\u063A\u0631\u0628","\u063A\u0631\u0628\u064A","sunset","west","afternoon","evening"),u("sunny","\u0645\u0634\u0645\u0633","\u0634\u0645\u0633 \u0643\u062B\u064A\u0631","\u0634\u0645\u0633 \u0627\u0644\u0634\u062A\u0627","\u0634\u0645\u0633 \u0641\u064A \u0627\u0644\u0634\u062A\u0627","sunny","winter sun"),i.want.includes("morning")&&i.want.includes("sunny")&&i.want.splice(i.want.indexOf("sunny"),1),u("flat","\u0645\u0633\u062A\u0648\u064A","\u0645\u0633\u0637\u062D","\u0633\u0647\u0644\u0647 \u0627\u0644\u0628\u0646\u0627\u0621","flat","level"),u("wide","\u0634\u0627\u0631\u0639 \u0639\u0631\u064A\u0636","\u0634\u0627\u0631\u0639 \u0648\u0627\u0633\u0639","wide street","wide road"),u("reg","\u0645\u0646\u062A\u0638\u0645","\u0645\u0631\u0628\u0639","\u0645\u0633\u062A\u0637\u064A\u0644","regular","square","rectang"),u("film","\u0641\u064A\u062F\u064A\u0648","\u062F\u0631\u0648\u0646","video","drone"),u("proj","\u0645\u0634\u0631\u0648\u0639","\u0645\u0634\u0627\u0631\u064A\u0639","\u0627\u0633\u0643\u0627\u0646","\u0634\u0642\u0642","\u0639\u0645\u0627\u0631\u0647","\u0628\u0646\u0627\u064A\u0647","\u0641\u0644\u0644","\u0645\u0633\u062A\u062B\u0645\u0631","\u0627\u0633\u062A\u062B\u0645\u0627\u0631","project","apartment","building","invest","complex","semi-detached"),u("villa","\u0641\u064A\u0644\u0627","\u0644\u0644\u0627\u064A\u062C\u0627\u0631","\u0627\u064A\u062C\u0627\u0631","\u062C\u0627\u0647\u0632","villa","rent","ready house"),u("big","\u0643\u0628\u064A\u0631","\u0648\u0627\u0633\u0639","large","big","spacious"),u("small","\u0635\u063A\u064A\u0631","\u0627\u0631\u062E\u0635","\u0631\u062E\u064A\u0635","\u0627\u0642\u062A\u0635\u0627\u062F","small","cheap","lowest price","budget"),u("best","\u0627\u062D\u0633\u0646","\u0627\u0641\u0636\u0644","best"),i.want.includes("villa")&&i.want.includes("proj")&&!g0(e,"\u0641\u0644\u0644","\u0645\u0634\u0631\u0648\u0639","project")&&i.want.splice(i.want.indexOf("proj"),1),i.pmax&&(i.max=Math.min(i.max||1e9,i.pmax/t)),i.pmin&&(i.min=Math.max(i.min||0,i.pmin/t)),i.empty=!i.want.length&&!i.min&&!i.max&&!i.near&&!i.idm&&!i.wide,i}var $n=n=>Math.max(0,Math.min(1,n));function b0(n,t,e){let i=t.fr.filter(c=>c[3]),s=i.length>1&&Math.abs((i[0][1]-i[1][1]+540)%360-180)<150&&Math.abs((i[0][1]-i[1][1]+540)%360-180)>40,r=i.length>1&&!s,a=e.findIndex(c=>c.includes(n)),o=Math.max(0,...i.map(c=>Math.cos((c[1]-100)*Math.PI/180)*Math.min(1,c[0]/14))),l=Math.max(0,...i.map(c=>Math.cos((c[1]-260)*Math.PI/180)*Math.min(1,c[0]/14)));return{corner:s,two:r,g:a,east:o,west:l,wide:Math.max(0,...i.map(c=>c[3])),walk:t.wk,open:t.op,flat:t.dh<2.6,winter:t.sun[0],reg:t.sq>.96,film:!!t.vid,area:t.a||0}}function vh(n,t,e,i,s){let r=[];for(let a of t){let o=e[a],l=i[a],c=o.a||0,f=0,u=0,h=[];if(!c||n.min&&c<n.min*.995||n.max&&c>n.max*1.005)continue;if(n.near){let v=Math.abs(c-n.near)/n.near;if(v>.16)continue;f+=1-v/.16,u++}let d=(v,g,m)=>v<m?!1:(f+=v,u++,g&&h.push(g),!0),p=!0;for(let v of n.want){let g=!0;if(v==="corner"?g=d(l.corner?1:0,"corner",.5):v==="two"?g=d(l.two||l.corner?1:0,l.two?"two":"corner",.5):v==="park"?g=d($n(1.15-l.walk/900),"park",.28):v==="open"?g=d($n((l.open-20)/42),"open",.42):v==="morning"?g=d(l.east,"morning",.62):v==="evening"?g=d(l.west,"evening",.55):v==="sunny"?g=d($n((l.winter-6)/3.4),null,.7):v==="flat"?g=d($n((5.2-o.dh)/3.4),l.flat?"flat":null,.55):v==="wide"?g=d($n((l.wide-10)/8),["wide",l.wide],.45):v==="reg"?g=d($n((o.sq-.8)/.18),"reg",.6):v==="film"?g=d(l.film?1:0,"film",.5):v==="proj"?g=d(l.g>=0?1:0,["proj",l.g],.5):v==="pair"?g=d(o.nb.some(m=>e[m]&&e[m].st==="A")?1:0,null,.5):v==="big"?d($n((c-560)/340),null,0):v==="small"?d($n((900-c)/390),null,0):v==="best"&&d($n((l.open-20)/42)*.5+$n((l.winter-6)/3.4)*.5,null,0),!g){p=!1;break}}p&&(n.wide&&Math.abs(l.wide-n.wide)>.5&&!o.fr.some(v=>v[3]===n.wide)||(n.wide&&h.push(["wide",n.wide]),r.push({id:a,s:u?f/u:0,tags:h})))}return r.sort((a,o)=>o.s-a.s||e[a.id].a-e[o.id].a)}function x0(n,t,e,i,s){let r=["pair","film","reg","big","small","best","flat","wide","sunny","evening","morning","open","park","two","corner","proj"],a={...n,want:[...n.want]};for(let o=0;o<=r.length+2;o++){let l=vh(a,t,e,i,s);if(l.length)return l.slice(0,6);let c=r.find(u=>a.want.includes(u));if(c){a={...a,want:a.want.filter(u=>u!==c)};continue}if(a.wide){a={...a,wide:0};continue}let f=a.near||(a.max&&a.min?(a.min+a.max)/2:a.max||a.min);return f?t.filter(u=>e[u].a).sort((u,h)=>Math.abs(e[u].a-f)-Math.abs(e[h].a-f)).slice(0,4).map(u=>({id:u,s:0,tags:[]})):[]}return[]}var J_={wa:'<path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" /> <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />',phone:'<path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />',route:'<path d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4" /> <path d="M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5" />',share:'<path d="M8 9h-1a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-8a2 2 0 0 0 -2 -2h-1" /> <path d="M12 14v-11" /> <path d="M9 6l3 -3l3 3" />',heart:'<path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />',x:'<path d="M18 6l-12 12" /> <path d="M6 6l12 12" />',back:'<path d="M5 12l14 0" /> <path d="M13 18l6 -6" /> <path d="M13 6l6 6" />',eye:'<path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />',house:'<path d="M3 21l18 0" /> <path d="M4 21v-11l2.5 -4.5l5.5 -2.5l5.5 2.5l2.5 4.5v11" /> <path d="M10 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M9 21v-5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v5" />',play:'<path d="M7 4v16l13 -8l-13 -8" />',mic:'<path d="M9 5a3 3 0 0 1 3 -3a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3a3 3 0 0 1 -3 -3l0 -5" /> <path d="M5 10a7 7 0 0 0 14 0" /> <path d="M8 21l8 0" /> <path d="M12 17l0 4" />',search:'<path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /> <path d="M21 21l-6 -6" />',sun:'<path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /> <path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7" />',moon:'<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" />',fit:'<path d="M16 4l4 0l0 4" /> <path d="M14 10l6 -6" /> <path d="M8 20l-4 0l0 -4" /> <path d="M4 20l6 -6" /> <path d="M16 20l4 0l0 -4" /> <path d="M14 14l6 6" /> <path d="M8 4l-4 0l0 4" /> <path d="M4 4l6 6" />',ar:'<path d="M4 8v-2a2 2 0 0 1 2 -2h2" /> <path d="M4 16v2a2 2 0 0 0 2 2h2" /> <path d="M16 4h2a2 2 0 0 1 2 2v2" /> <path d="M16 20h2a2 2 0 0 0 2 -2v-2" /> <path d="M12 12.5l4 -2.5" /> <path d="M8 10l4 2.5v4.5l4 -2.5v-4.5l-4 -2.5l-4 2.5" /> <path d="M8 10v4.5l4 2.5" />',tv:'<path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -9" /> <path d="M16 3l-4 4l-4 -4" />',menu:'<path d="M4 6l16 0" /> <path d="M4 12l16 0" /> <path d="M4 18l16 0" />',dl:'<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" /> <path d="M7 11l5 5l5 -5" /> <path d="M12 4l0 12" />',check:'<path d="M5 12l5 5l10 -10" />',trash:'<path d="M4 7l16 0" /> <path d="M10 11l0 6" /> <path d="M14 11l0 6" /> <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" /> <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />',pin:'<path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" /> <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0" />',send:'<path d="M10 14l11 -11" /> <path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5" />',photo:'<path d="M15 8h.01" /> <path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12" /> <path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5" /> <path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3" />',walk:'<path d="M11 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M7 21l3 -4" /> <path d="M16 21l-2 -4l-3 -3l1 -6" /> <path d="M6 12l2 -3l4 -1l3 3l3 1" />',mount:'<path d="M3 20h18l-6.921 -14.612a2.3 2.3 0 0 0 -4.158 0l-6.921 14.612" /> <path d="M7.5 11l2 2.5l2.5 -2.5l2 3l2.5 -2" />',compass:'<path d="M8 16l2 -6l6 -2l-2 6l-6 2" /> <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" /> <path d="M12 3l0 2" /> <path d="M12 19l0 2" /> <path d="M3 12l2 0" /> <path d="M19 12l2 0" />',stairs:'<path d="M22 5h-5v5h-5v5h-5v5h-5" />',users:'<path d="M10 13a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M8 21v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1" /> <path d="M15 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M17 10h2a2 2 0 0 1 2 2v1" /> <path d="M5 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M3 13v-1a2 2 0 0 1 2 -2h2" />',clock:'<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" /> <path d="M12 7v5l3 3" />',stop:'<path d="M5 7a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -10" />',mail:'<path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" /> <path d="M3 7l9 6l9 -6" />',lang:'<path d="M9 6.371c0 4.418 -2.239 6.629 -5 6.629" /> <path d="M4 6.371h7" /> <path d="M5 9c0 2.144 2.252 3.908 6 4" /> <path d="M12 20l4 -9l4 9" /> <path d="M19.1 18h-6.2" /> <path d="M6.694 3l.793 .582" />',map:'<path d="M12 18.5l-3 -1.5l-6 3v-13l6 -3l6 3l6 -3v7.5" /> <path d="M9 4v13" /> <path d="M15 7v5.5" /> <path d="M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879" /> <path d="M19 18v.01" />',plus:'<path d="M12 5l0 14" /> <path d="M5 12l14 0" />',shield:'<path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3" /> <path d="M11 11a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M12 12l0 2.5" />',wifi:'<path d="M12 18l.01 0" /> <path d="M9.172 15.172a4 4 0 0 1 5.656 0" /> <path d="M6.343 12.343a8 8 0 0 1 11.314 0" /> <path d="M3.515 9.515c4.686 -4.687 12.284 -4.687 17 0" />',trees:'<path d="M16 5l3 3l-2 1l4 4l-3 1l4 4h-9" /> <path d="M15 21l0 -3" /> <path d="M8 13l-2 -2" /> <path d="M8 12l2 -2" /> <path d="M8 21v-13" /> <path d="M5.824 16a3 3 0 0 1 -2.743 -3.69a3 3 0 0 1 .304 -4.833a3 3 0 0 1 4.615 -3.707a3 3 0 0 1 4.614 3.707a3 3 0 0 1 .305 4.833a3 3 0 0 1 -2.919 3.695h-4l-.176 -.005" />',school:'<path d="M22 9l-10 -4l-10 4l10 4l10 -4v6" /> <path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4" />',car:'<path d="M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" />',store:'<path d="M3 21l18 0" /> <path d="M3 7v1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4" /> <path d="M5 21l0 -10.15" /> <path d="M19 21l0 -10.15" /> <path d="M9 21v-4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v4" />',corner:'<path d="M4 20v-15a1 1 0 0 1 1 -1h15" />',up:'<path d="M6 15l6 -6l6 6" />',film:'<path d="M15 10l4.553 -2.276a1 1 0 0 1 1.447 .894v6.764a1 1 0 0 1 -1.447 .894l-4.553 -2.276v-4" /> <path d="M3 8a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8" />',device:'<path d="M3 8a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -8" /> <path d="M20 11v2" /> <path d="M7 12h-.01" />',link:'<path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" /> <path d="M11 13l9 -9" /> <path d="M15 4h5v5" />',road:'<path d="M4 19l4 -14" /> <path d="M16 5l4 14" /> <path d="M12 8v-2" /> <path d="M12 13v-2" /> <path d="M12 18v-2" />',list:'<path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />',drone:'<path d="M10 10h4v4h-4l0 -4" /> <path d="M10 10l-3.5 -3.5" /> <path d="M9.96 6a3.5 3.5 0 1 0 -3.96 3.96" /> <path d="M14 10l3.5 -3.5" /> <path d="M18 9.96a3.5 3.5 0 1 0 -3.96 -3.96" /> <path d="M14 14l3.5 3.5" /> <path d="M14.04 18a3.5 3.5 0 1 0 3.96 -3.96" /> <path d="M10 14l-3.5 3.5" /> <path d="M6 14.04a3.5 3.5 0 1 0 3.96 3.96" />',sat:'<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" /> <path d="M3.6 9h16.8" /> <path d="M3.6 15h16.8" /> <path d="M11.5 3a17 17 0 0 0 0 18" /> <path d="M12.5 3a17 17 0 0 1 0 18" />',cube:'<path d="M21 16.008v-8.018a1.98 1.98 0 0 0 -1 -1.717l-7 -4.008a2.016 2.016 0 0 0 -2 0l-7 4.008c-.619 .355 -1 1.01 -1 1.718v8.018c0 .709 .381 1.363 1 1.717l7 4.008a2.016 2.016 0 0 0 2 0l7 -4.008c.619 -.355 1 -1.01 1 -1.718" /> <path d="M12 22v-10" /> <path d="M12 12l8.73 -5.04" /> <path d="M3.27 6.96l8.73 5.04" />',pause:'<path d="M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" /> <path d="M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" />',cam:'<path d="M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2" /> <path d="M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />'},Ut=(n,t="")=>`<svg class="ic ${t}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${J_[n]||""}</svg>`;var fr=(n=>(n[n.Border=-1]="Border",n[n.Data=0]="Data",n[n.Function=1]="Function",n[n.Position=2]="Position",n[n.Timing=3]="Timing",n[n.Alignment=4]="Alignment",n))(fr||{}),Y_=[0,1],_0=[1,0],M0=[2,3],w0=[3,2],Z_={L:Y_,M:_0,Q:M0,H:w0},Q_=/^\d*$/,tM=/^[A-Z0-9 $%*+./:-]*$/,Vf="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",Xf=1,jf=40,y0=3,eM=3,bh=40,iM=10,S0=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],E0=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Wf=class{constructor(t,e,i,s){Ca(this,"size");Ca(this,"mask");Ca(this,"modules",[]);Ca(this,"types",[]);if(this.version=t,this.ecc=e,t<Xf||t>jf)throw new RangeError("Version value out of range");if(s<-1||s>7)throw new RangeError("Mask value out of range");this.size=t*4+17;let r=Array.from({length:this.size}).fill(!1);for(let o=0;o<this.size;o++)this.modules.push(r.slice()),this.types.push(r.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(i);if(this.drawCodewords(a),s===-1){let o=1e9;for(let l=0;l<8;l++){this.applyMask(l),this.drawFormatBits(l);let c=this.getPenaltyScore();c<o&&(s=l,o=c),this.applyMask(l)}}this.mask=s,this.applyMask(s),this.drawFormatBits(s)}getModule(t,e){return t>=0&&t<this.size&&e>=0&&e<this.size&&this.modules[e][t]}drawFunctionPatterns(){for(let i=0;i<this.size;i++)this.setFunctionModule(6,i,i%2===0,fr.Timing),this.setFunctionModule(i,6,i%2===0,fr.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let t=this.getAlignmentPatternPositions(),e=t.length;for(let i=0;i<e;i++)for(let s=0;s<e;s++)i===0&&s===0||i===0&&s===e-1||i===e-1&&s===0||this.drawAlignmentPattern(t[i],t[s]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(t){let e=this.ecc[1]<<3|t,i=e;for(let r=0;r<10;r++)i=i<<1^(i>>>9)*1335;let s=(e<<10|i)^21522;for(let r=0;r<=5;r++)this.setFunctionModule(8,r,ms(s,r));this.setFunctionModule(8,7,ms(s,6)),this.setFunctionModule(8,8,ms(s,7)),this.setFunctionModule(7,8,ms(s,8));for(let r=9;r<15;r++)this.setFunctionModule(14-r,8,ms(s,r));for(let r=0;r<8;r++)this.setFunctionModule(this.size-1-r,8,ms(s,r));for(let r=8;r<15;r++)this.setFunctionModule(8,this.size-15+r,ms(s,r));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let t=this.version;for(let i=0;i<12;i++)t=t<<1^(t>>>11)*7973;let e=this.version<<12|t;for(let i=0;i<18;i++){let s=ms(e,i),r=this.size-11+i%3,a=Math.floor(i/3);this.setFunctionModule(r,a,s),this.setFunctionModule(a,r,s)}}drawFinderPattern(t,e){for(let i=-4;i<=4;i++)for(let s=-4;s<=4;s++){let r=Math.max(Math.abs(s),Math.abs(i)),a=t+s,o=e+i;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,r!==2&&r!==4,fr.Position)}}drawAlignmentPattern(t,e){for(let i=-2;i<=2;i++)for(let s=-2;s<=2;s++)this.setFunctionModule(t+s,e+i,Math.max(Math.abs(s),Math.abs(i))!==1,fr.Alignment)}setFunctionModule(t,e,i,s=fr.Function){this.modules[e][t]=i,this.types[e][t]=s}addEccAndInterleave(t){let e=this.version,i=this.ecc;if(t.length!==xh(e,i))throw new RangeError("Invalid argument");let s=E0[i[0]][e],r=S0[i[0]][e],a=Math.floor(qf(e)/8),o=s-a%s,l=Math.floor(a/s),c=[],f=uM(r);for(let h=0,d=0;h<s;h++){let p=t.slice(d,d+l-r+(h<o?0:1));d+=p.length;let v=fM(p,f);h<o&&p.push(0),c.push(p.concat(v))}let u=[];for(let h=0;h<c[0].length;h++)c.forEach((d,p)=>{(h!==l-r||p>=o)&&u.push(d[h])});return u}drawCodewords(t){if(t.length!==Math.floor(qf(this.version)/8))throw new RangeError("Invalid argument");let e=0;for(let i=this.size-1;i>=1;i-=2){i===6&&(i=5);for(let s=0;s<this.size;s++)for(let r=0;r<2;r++){let a=i-r,l=(i+1&2)===0?this.size-1-s:s;!this.types[l][a]&&e<t.length*8&&(this.modules[l][a]=ms(t[e>>>3],7-(e&7)),e++)}}}applyMask(t){if(t<0||t>7)throw new RangeError("Mask value out of range");for(let e=0;e<this.size;e++)for(let i=0;i<this.size;i++){let s;switch(t){case 0:s=(i+e)%2===0;break;case 1:s=e%2===0;break;case 2:s=i%3===0;break;case 3:s=(i+e)%3===0;break;case 4:s=(Math.floor(i/3)+Math.floor(e/2))%2===0;break;case 5:s=i*e%2+i*e%3===0;break;case 6:s=(i*e%2+i*e%3)%2===0;break;case 7:s=((i+e)%2+i*e%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[e][i]&&s&&(this.modules[e][i]=!this.modules[e][i])}}getPenaltyScore(){let t=0;for(let r=0;r<this.size;r++){let a=!1,o=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[r][c]===a?(o++,o===5?t+=y0:o>5&&t++):(this.finderPenaltyAddHistory(o,l),a||(t+=this.finderPenaltyCountPatterns(l)*bh),a=this.modules[r][c],o=1);t+=this.finderPenaltyTerminateAndCount(a,o,l)*bh}for(let r=0;r<this.size;r++){let a=!1,o=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[c][r]===a?(o++,o===5?t+=y0:o>5&&t++):(this.finderPenaltyAddHistory(o,l),a||(t+=this.finderPenaltyCountPatterns(l)*bh),a=this.modules[c][r],o=1);t+=this.finderPenaltyTerminateAndCount(a,o,l)*bh}for(let r=0;r<this.size-1;r++)for(let a=0;a<this.size-1;a++){let o=this.modules[r][a];o===this.modules[r][a+1]&&o===this.modules[r+1][a]&&o===this.modules[r+1][a+1]&&(t+=eM)}let e=0;for(let r of this.modules)e=r.reduce((a,o)=>a+(o?1:0),e);let i=this.size*this.size,s=Math.ceil(Math.abs(e*20-i*10)/i)-1;return t+=s*iM,t}getAlignmentPatternPositions(){if(this.version===1)return[];{let t=Math.floor(this.version/7)+2,e=this.version===32?26:Math.ceil((this.version*4+4)/(t*2-2))*2,i=[6];for(let s=this.size-7;i.length<t;s-=e)i.splice(1,0,s);return i}}finderPenaltyCountPatterns(t){let e=t[1],i=e>0&&t[2]===e&&t[3]===e*3&&t[4]===e&&t[5]===e;return(i&&t[0]>=e*4&&t[6]>=e?1:0)+(i&&t[6]>=e*4&&t[0]>=e?1:0)}finderPenaltyTerminateAndCount(t,e,i){return t&&(this.finderPenaltyAddHistory(e,i),e=0),e+=this.size,this.finderPenaltyAddHistory(e,i),this.finderPenaltyCountPatterns(i)}finderPenaltyAddHistory(t,e){e[0]===0&&(t+=this.size),e.pop(),e.unshift(t)}};function gs(n,t,e){if(t<0||t>31||n>>>t)throw new RangeError("Value out of range");for(let i=t-1;i>=0;i--)e.push(n>>>i&1)}function ms(n,t){return(n>>>t&1)!==0}var Fo=class{constructor(t,e,i){if(this.mode=t,this.numChars=e,this.bitData=i,e<0)throw new RangeError("Invalid argument");this.bitData=i.slice()}getData(){return this.bitData.slice()}},nM=[1,10,12,14],sM=[2,9,11,13],rM=[4,8,16,16];function T0(n,t){return n[Math.floor((t+7)/17)+1]}function A0(n){let t=[];for(let e of n)gs(e,8,t);return new Fo(rM,n.length,t)}function aM(n){if(!R0(n))throw new RangeError("String contains non-numeric characters");let t=[];for(let e=0;e<n.length;){let i=Math.min(n.length-e,3);gs(Number.parseInt(n.substring(e,e+i),10),i*3+1,t),e+=i}return new Fo(nM,n.length,t)}function oM(n){if(!C0(n))throw new RangeError("String contains unencodable characters in alphanumeric mode");let t=[],e;for(e=0;e+2<=n.length;e+=2){let i=Vf.indexOf(n.charAt(e))*45;i+=Vf.indexOf(n.charAt(e+1)),gs(i,11,t)}return e<n.length&&gs(Vf.indexOf(n.charAt(e)),6,t),new Fo(sM,n.length,t)}function lM(n){return n===""?[]:R0(n)?[aM(n)]:C0(n)?[oM(n)]:[A0(hM(n))]}function R0(n){return Q_.test(n)}function C0(n){return tM.test(n)}function cM(n,t){let e=0;for(let i of n){let s=T0(i.mode,t);if(i.numChars>=1<<s)return Number.POSITIVE_INFINITY;e+=4+s+i.bitData.length}return e}function hM(n){n=encodeURI(n);let t=[];for(let e=0;e<n.length;e++)n.charAt(e)!=="%"?t.push(n.charCodeAt(e)):(t.push(Number.parseInt(n.substring(e+1,e+3),16)),e+=2);return t}function qf(n){if(n<Xf||n>jf)throw new RangeError("Version number out of range");let t=(16*n+128)*n+64;if(n>=2){let e=Math.floor(n/7)+2;t-=(25*e-10)*e-55,n>=7&&(t-=36)}return t}function xh(n,t){return Math.floor(qf(n)/8)-S0[t[0]][n]*E0[t[0]][n]}function uM(n){if(n<1||n>255)throw new RangeError("Degree out of range");let t=[];for(let i=0;i<n-1;i++)t.push(0);t.push(1);let e=1;for(let i=0;i<n;i++){for(let s=0;s<t.length;s++)t[s]=$f(t[s],e),s+1<t.length&&(t[s]^=t[s+1]);e=$f(e,2)}return t}function fM(n,t){let e=t.map(i=>0);for(let i of n){let s=i^e.shift();e.push(0),t.forEach((r,a)=>e[a]^=$f(r,s))}return e}function $f(n,t){if(n>>>8||t>>>8)throw new RangeError("Byte out of range");let e=0;for(let i=7;i>=0;i--)e=e<<1^(e>>>7)*285,e^=(t>>>i&1)*n;return e}function dM(n,t,e=1,i=40,s=-1,r=!0){if(!(Xf<=e&&e<=i&&i<=jf)||s<-1||s>7)throw new RangeError("Invalid value");let a,o;for(a=e;;a++){let u=xh(a,t)*8,h=cM(n,a);if(h<=u){o=h;break}if(a>=i)throw new RangeError("Data too long")}for(let u of[_0,M0,w0])r&&o<=xh(a,u)*8&&(t=u);let l=[];for(let u of n){gs(u.mode[0],4,l),gs(u.numChars,T0(u.mode,a),l);for(let h of u.getData())l.push(h)}let c=xh(a,t)*8;gs(0,Math.min(4,c-l.length),l),gs(0,(8-l.length%8)%8,l);for(let u=236;l.length<c;u^=253)gs(u,8,l);let f=Array.from({length:Math.ceil(l.length/8)},()=>0);return l.forEach((u,h)=>f[h>>>3]|=u<<7-(h&7)),new Wf(a,t,f,s)}function Kf(n,t){let{ecc:e="L",boostEcc:i=!1,minVersion:s=1,maxVersion:r=40,maskPattern:a=-1,border:o=1}=t||{},l=typeof n=="string"?lM(n):Array.isArray(n)?[A0(n)]:void 0;if(!l)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof n}`);let c=dM(l,Z_[e],s,r,a,i),f=pM({version:c.version,maskPattern:c.mask,size:c.size,data:c.modules,types:c.types},o);return t?.invert&&(f.data=f.data.map(u=>u.map(h=>!h))),t?.onEncoded?.(f),f}function pM(n,t=1){if(!t)return n;let{size:e}=n,i=e+t*2;n.size=i,n.data.forEach(r=>{for(let a=0;a<t;a++)r.unshift(!1),r.push(!1)});for(let r=0;r<t;r++)n.data.unshift(Array.from({length:i},a=>!1)),n.data.push(Array.from({length:i},a=>!1));let s=fr.Border;n.types.forEach(r=>{for(let a=0;a<t;a++)r.unshift(s),r.push(s)});for(let r=0;r<t;r++)n.types.unshift(Array.from({length:i},a=>s)),n.types.push(Array.from({length:i},a=>s));return n}var P0=[.825,-.565],I0=[-.565,-.825],Xn=(n,t)=>[n*P0[0]+t*P0[1],-(n*I0[0]+t*I0[1])],ye=n=>n.toFixed(1);function L0(n){let t=[];for(let u=0;u<n.r.length;u+=2)t.push(Xn(n.r[u],n.r[u+1]));let e=t.map(u=>u[0]),i=t.map(u=>u[1]),s=Math.min(...e),r=Math.max(...e),a=Math.min(...i),o=Math.max(...i),l=Math.max(r-s,o-a,34)*1.12,c=(s+r)/2,f=(a+o)/2;return`<svg class="sh" viewBox="${ye(c-l/2)} ${ye(f-l/2)} ${ye(l)} ${ye(l)}" aria-hidden="true"><path d="M${t.map(u=>ye(u[0])+" "+ye(u[1])).join("L")}Z"/></svg>`}function Jf(n,t,e){let i=[];for(let w=0;w<n.r.length;w+=2)i.push(Xn(n.r[w],n.r[w+1]));let s=Xn(...n.c),r=Math.max(...i.map(w=>Math.hypot(w[0]-s[0],w[1]-s[1]))),a=r+10.5,o=(a+5)*2,l=(a+6.5)*2,c=s[0],f=s[1],u=Math.max(2.7,o/25),h=w=>ye(w[0]-c),d=w=>ye(w[1]-f),p="",v=e===1?[2026,6,21]:[2026,12,21],[g,m]=ua(...v),b=qn(...v,g).az,_=qn(...v,m).az,y=w=>[Math.sin(w*Math.PI/180)*a,-Math.cos(w*Math.PI/180)*a],S=y(b),M=y(_);p+=`<circle r="${ye(a)}" fill="none" stroke="var(--ha)" stroke-width=".5"/><path d="M${ye(S[0])} ${ye(S[1])}A${ye(a)} ${ye(a)} 0 ${_-b>180?1:0} 1 ${ye(M[0])} ${ye(M[1])}" fill="none" stroke="var(--go)" stroke-width="1.1"/>`;for(let[w,I]of[[S,t.rise],[M,t.set]]){let A=w[0]<0;p+=`<circle cx="${ye(w[0])}" cy="${ye(w[1])}" r="1.9" fill="var(--go)"/><text x="${ye(w[0]+(A?3:-3))}" y="${ye(w[1]+(w[1]>0?-3:5.4))}" font-size="${ye(u*.8)}" text-anchor="${A?"start":"end"}" style="fill:var(--go)" direction="ltr">${I}</text>`}p+=`<path d="M${i.map(w=>h(w)+" "+d(w)).join("L")}Z" fill="var(--bg)" stroke="var(--ln)" stroke-width=".9"/>`;for(let w of n.fr){if(!w[3])continue;let I=Xn(w[6],w[7]),A,L,C=-I[1],P=I[0],N=null;for(let O of n.s||[]){let B=[O[7]-O[5],O[8]-O[6]],X=Math.hypot(...B)||1,W=Math.abs((B[0]*w[6]+B[1]*w[7])/X),J=Math.abs((O[2]-w[4])*w[6]+(O[3]-w[5])*w[7]);W<.35&&J<3.5&&(!N||X>N.l)&&(N={l:X,a:Xn(O[5],O[6]),b:Xn(O[7],O[8])})}if(N)A=(N.a[0]+N.b[0])/2-c,L=(N.a[1]+N.b[1])/2-f,p+=`<path d="M${h(N.a)} ${d(N.a)}L${h(N.b)} ${d(N.b)}" stroke="var(--ln)" stroke-width="2.4"/>`;else{let O=Xn(w[4],w[5]);A=O[0]-c,L=O[1]-f}let H=Math.atan2(P,C)*180/Math.PI;H>90&&(H-=180),H<-90&&(H+=180),p+=`<text transform="translate(${ye(A+I[0]*6)} ${ye(L+I[1]*6)}) rotate(${ye(H)})" text-anchor="middle" dominant-baseline="central" font-size="${ye(u)}" font-weight="600">${t.street(w[3])}</text>`}let x=!1;for(let w of n.s||[]){let I=Xn(w[2],w[3]),A=Xn(w[5],w[6]),L=Xn(w[7],w[8]),C=-(L[1]-A[1]),P=L[0]-A[0],N=Math.hypot(C,P)||1;C/=N,P/=N;let H=I[0]-c,O=I[1]-f;H*C+O*P>0&&(C=-C,P=-P);let B=Math.atan2(L[1]-A[1],L[0]-A[0])*180/Math.PI;B>90&&(B-=180),B<-90&&(B+=180),w[1]||(x=!0),p+=`<text transform="translate(${ye(H+C*3.3)} ${ye(O+P*3.3)}) rotate(${ye(B)})" text-anchor="middle" dominant-baseline="central" font-size="${ye(N<8?u*.8:u*.94)}" direction="ltr">${w[1]?w[0]:"\u2248"+w[0].toFixed(1)}</text>`}return p+=`<g transform="translate(0 ${ye(-a)})"><path d="M0 -4.6L2 -.2L0 -1.2L-2 -.2Z" fill="var(--fg)"/><text y="${ye(u*.95)}" text-anchor="middle" font-size="${ye(u*.8)}">${t.north}</text></g>`,{svg:`<svg viewBox="${ye(-o/2)} ${ye(-l/2)} ${ye(o)} ${ye(l)}" role="img" aria-label="${t.shape}">${p}</svg>`,ap:x}}function Yf(n){return`<div class="bars">${n.map(t=>`<i class="${t<3?"z":""}" style="height:${Math.max(3,t)}%"></i>`).join("")}</div><div class="bx">${n.map((t,e)=>`<span class="num">${e%3===1?e+5:""}</span>`).join("")}</div>`}function Zf(n,t="qr"){let e=Kf(n,{ecc:"M",border:0}),i=e.size,s="";for(let r=0;r<i;r++)for(let a=0;a<i;a++)e.data[r][a]&&(s+=`M${a} ${r}h1v1h-1z`);return`<svg class="${t}" viewBox="0 0 ${i} ${i}" shape-rendering="crispEdges" role="img" aria-label="QR"><path d="${s}" fill="#10261b"/></svg>`}function D0(n,t,e,i,s){let r=Kf(t,{ecc:"M",border:0}),a=r.size,o=s/a;n.fillStyle="#fff",n.fillRect(e-14,i-14,s+28,s+28),n.fillStyle="#10261b";for(let l=0;l<a;l++)for(let c=0;c<a;c++)r.data[l][c]&&n.fillRect(e+c*o,i+l*o,o+.4,o+.4)}var on=4,Ns=21.5;function F0(n,t,e,i,s=400,r=58){let a=p=>{let v=(p-on)/(Ns-on);return(i?1-v:v)*s},o=p=>r*.72-p/90*r*.72-(p<0?p*0:0),l=[];for(let p=on;p<=Ns+.01;p+=.25){let v=qn(n,t,e,p).alt;l.push([a(p),Math.min(r-3,r*.74-Math.max(v,-26)*(v>0?r*.62/84:r*.24/26))])}let[c,f]=ua(n,t,e),u=r*.74,h=l.map(p=>ye(p[0])+" "+ye(p[1])).join("L"),d="u"+Math.round(c*1e3);return{svg:`<svg viewBox="0 0 ${s} ${r}" preserveAspectRatio="none"><defs><clipPath id="${d}"><rect x="0" y="0" width="${s}" height="${u}"/></clipPath></defs><g clip-path="url(#${d})"><path d="M${h}L${l[l.length-1][0]} ${u}L${l[0][0]} ${u}Z" fill="var(--go)" opacity=".20"/></g><path d="M0 ${ye(u)}H${s}" stroke="var(--ha)" stroke-width="1" vector-effect="non-scaling-stroke"/><path d="M${h}" fill="none" stroke="var(--go)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`,at:p=>{let v=qn(n,t,e,p).alt;return[i?1-(p-on)/(Ns-on):(p-on)/(Ns-on),Math.min(r-3,r*.74-Math.max(v,-26)*(v>0?r*.62/84:r*.24/26))/r]},r:c,s:f}}var yh=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?o(t):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var b=new Uint8Array(m.length),_=0;_<m.length;++_){var y=m.charCodeAt(_);b[_]=y>96?y-97:y>64?y-39:y+4}for(var S=0,_=0;_<m.length;++_)b[S++]=b[_]<60?i[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,S)}function l(m,b,_,y,S,M,x){var w=m.exports.sbrk,I=y+3&-4,A=w(I*S),L=w(M.length),C=new Uint8Array(m.exports.memory.buffer);C.set(M,L);var P=b(A,y,S,L,M.length);if(P==0&&x&&x(A,I,S),_.set(C.subarray(A,A+y*S)),w(A-w(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],h=0;function d(m){var b={object:new Worker(m),pending:0,requests:{}};return b.object.onmessage=function(_){var y=_.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function p(m){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(_),S=u.length;S<m;++S)u[S]=d(y);for(var S=m;S<u.length;++S)u[S].object.postMessage({});u.length=m,URL.revokeObjectURL(y)}function v(m,b,_,y,S){for(var M=u[0],x=1;x<u.length;++x)u[x].pending<M.pending&&(M=u[x]);return new Promise(function(w,I){var A=new Uint8Array(_),L=++h;M.pending+=m,M.requests[L]={resolve:w,reject:I},M.object.postMessage({id:L,count:m,size:b,source:A,mode:y,filter:S},[A.buffer])})}function g(m){var b=m.data;self.ready.then(function(_){if(!b.id)return self.close();try{var y=new Uint8Array(b.count*b.size);l(_,_.exports[b.mode],y,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:y},[y.buffer])}catch(S){self.postMessage({id:b.id,count:b.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,b,_,y,S){l(r,r.exports.meshopt_decodeVertexBuffer,m,b,_,y,r.exports[c[S]])},decodeIndexBuffer:function(m,b,_,y){l(r,r.exports.meshopt_decodeIndexBuffer,m,b,_,y)},decodeIndexSequence:function(m,b,_,y){l(r,r.exports.meshopt_decodeIndexSequence,m,b,_,y)},decodeGltfBuffer:function(m,b,_,y,S,M){l(r,r.exports[f[S]],m,b,_,y,r.exports[c[M]])},decodeGltfBufferAsync:function(m,b,_,y,S){return u.length>0?v(m,b,_,f[y],c[S]):a.then(function(){var M=new Uint8Array(m*b);return l(r,r.exports[f[y]],M,m,b,_,r.exports[c[S]]),M})}}})();var N0=V,Tn=n=>({value:n}),{PI:An,min:_h,max:vs,abs:mM,hypot:dr,tan:nd,log:tT,floor:Us}=Math,jn=(n,t,e)=>n<t?t:n>e?e:n,ti={uPoly:Tn(null),uInf:Tn(null),uTile:Tn(null),uPG:Tn(1),uMax:Tn(.56),uLift:Tn(3.2),uFogR:Tn(1),uGrade:Tn(1),uRef:Tn(1),uRs:Tn(.5)},gM=`
uniform highp sampler2D uPoly,uInf,uTile;uniform float uPG,uPx,uMax;flat varying float vI;
void main(){vec2 p=vW.xz,dx=dFdx(p),dy=dFdy(p);int t=int(vI+.5);vec4 s=texelFetch(uTile,ivec2(t,0),0);if(s.a<.02)discard;
 float mpx=(length(dx)+length(dy))*.5*uPx,near=smoothstep(.05,.62,mpx);vec2 f=texelFetch(uInf,ivec2(t,0),0).xy;float d=1e9;vec2 n=vec2(1.,0.);bool q=false;int a=int(f.x),m=int(f.y);
 for(int j=0;j<24;j++){if(j>=m)break;vec4 e=texelFetch(uPoly,ivec2(a+j,0),0);vec2 b=e.zw-e.xy,r=p-e.xy;float u=clamp(dot(r,b)/dot(b,b),0.,1.);vec2 v=r-b*u;float l=length(v);if(l<d){d=l;n=l>1e-3?v/l:normalize(vec2(-b.y,b.x));}if((e.y>p.y)!=(e.w>p.y)&&p.x<b.x*r.y/b.y+e.x)q=!q;}
 float sd=q?d:-d,pn=length(vec2(dot(n,dx),dot(n,dy)))+1e-5,hi=smoothstep(.15,.4,s.b),hw=max(mix(.14,.22,hi),mix(1.05,1.75,hi)*uPx*pn),aa=.75*pn;
 float L=(1.-smoothstep(hw-aa,hw+aa,d))*min(1.,s.a*1.6),in_=smoothstep(-aa,aa,sd);
 // a soft rim inside the border keeps the picture itself visible in the middle
 float fa=mix(.15,uMax,near)*(s.g>.5?1.:.85)+s.b*.16;fa*=mix(1.,.6+1.25*(1.-smoothstep(0.,mix(3.4,5.,hi),sd)),1.-near);
 vec3 fc=mix(vec3(.17,.24,.36),mix(vec3(.0,.50,.25),vec3(.0,.42,.19),near),s.g)*(1.+.35*s.b),lc=mix(vec3(.80,.87,.96),vec3(1.),max(s.g,hi));float F=in_*s.a*clamp(fa,0.,.86);
 float o=max(F*(1.-L),L*.97)*uPG*seen();if(o<.004)discard;vec3 k=mix(fc,lc,L);k*=mix(1.,.6,uNight);gl_FragColor=vec4(k,o);}
`,vM=`
uniform float uFogR,uGrade,uRef,uRs;
vec3 fogR(vec3 c,vec3 w){float d=distance(w,uCam);d*=d*1.1e-8;return mix(c,uFogC,uFogR*(1.-exp(-d*d)));}
vec3 soft(vec3 c){return mix(c,.72+(1.-exp(-(c-.72)/.28))*.28,step(.72,c));}
`;function U0(){let n=new vi({side:bn,toneMapped:!1});return n.uT=Tn(null),n.onBeforeCompile=t=>{Object.assign(t.uniforms,Et,ti,{uT:n.uT}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aT;varying vec3 vW;varying vec2 vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vT=aT;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec2 vT;uniform sampler2D uT;uniform float uTime,uNight,uCloud,uLamp,uWipe;uniform sampler2D uShade;uniform vec3 uCam,uFogC;
`+yM+vM).replace("#include <color_fragment>","if(vW.x>uWipe)discard;vec3 k=texture2D(uT,vT).rgb;k=mix(vec3(dot(k,vec3(.2126,.7152,.0722))),k,.90);k=pow(k*.95+.05,vec3(2.2));diffuseColor=vec4(1.);").replace("#include <normal_fragment_begin>","vec3 normal=normalize(normalize(vNormal)+(viewMatrix*vec4(0.,1.,0.,0.)).xyz*.4);vec3 nonPerturbedNormal=normal;").replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.directDiffuse*=cloudAt(vW.xz);`).replace("#include <emissivemap_fragment>","").replace("#include <opaque_fragment>",`{vec3 r=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*uRef;outgoingLight=k*mix(vec3(1.),r,uRs)*uGrade+k*lampAt(vW.xz)*uLamp*vec3(1.25,.84,.48);}outgoingLight=soft(fogR(outgoingLight,vW));
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"sat",n}var bM=()=>new qe({colorWrite:!1,side:bn,vertexShader:"void main(){vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;vec4 q=projectionMatrix*vec4(v.xyz*(1.+2.4/max(4.,length(v.xyz))),1.);gl_Position.z=q.z/q.w*gl_Position.w;}",fragmentShader:"void main(){gl_FragColor=vec4(0.);}"});function xM(){return new qe({transparent:!0,depthWrite:!1,side:Ze,uniforms:{uPoly:ti.uPoly,uInf:ti.uInf,uTile:ti.uTile,uPG:ti.uPG,uPx:Et.uPx,uMax:ti.uMax,uNight:Et.uNight,uLift:ti.uLift,...uh()},vertexShader:"attribute float aI;uniform float uLift;varying vec3 vW;flat varying float vI;void main(){vW=position;vI=aI;vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;float l=length(v.xyz);vec4 q=projectionMatrix*vec4(v.xyz*(1.-min(.5,uLift/l)),1.);gl_Position.z=q.z/q.w*gl_Position.w;}",fragmentShader:fa+"varying vec3 vW;uniform float uNight;"+gM})}var yM=`
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec2 suv(vec2 p){return clamp((p+vec2(820.,320.))/vec2(1640.,640.),.002,.998);}
float lampAt(vec2 p){vec2 e=smoothstep(vec2(820.,320.),vec2(780.,290.),abs(p));return texture2D(uShade,suv(p)*vec2(.5,.3333)+vec2(0.,.6667)).r*e.x*e.y;}
float cloudAt(vec2 p){float c=vn(p*.0031+vec2(uTime*.012,uTime*.004))*.65+vn(p*.0093+vec2(uTime*.02,0.))*.35;return 1.-uCloud*.22*smoothstep(.52,.74,c);}
`;async function k0(n,t){try{return await createImageBitmap(n,t)}catch{try{return await createImageBitmap(n)}catch{let s=new Image;return s.src=URL.createObjectURL(n),await s.decode(),s}}}function _M(n,t){let e=[],i=n.map((s,r)=>{let a=[];for(let o=0;o<s.length;o+=2){let l=s[o],c=s[o+1],f=null,u=1.1;for(let h of e){if(h.p.has(r)){dr(h.x-l,h.z-c)<.05&&(f=h);continue}let d=dr(h.x-l,h.z-c);d<u&&(u=d,f=h)}f||e.push(f={x:l,z:c,k:0,p:new Set}),f.p.has(r)||(f.x=(f.x*f.k+l)/(f.k+1),f.z=(f.z*f.k+c)/(f.k+1),f.k++,f.p.add(r)),a[a.length-1]!==f&&a.push(f)}return a[0]===a[a.length-1]&&a.pop(),a});for(let s=0;s<6;s++)for(let r of e){let a=null;i.forEach((o,l)=>{if(!r.p.has(l))for(let c=0;c<o.length;c++){let f=o[c],u=o[(c+1)%o.length],h=u.x-f.x,d=u.z-f.z,p=h*h+d*d;if(p<9)continue;let v=((r.x-f.x)*h+(r.z-f.z)*d)/p;if(v<.01||v>.99)continue;let g=dr(r.x-f.x-h*v,r.z-f.z-d*v);g<.9&&(!a||g<a.d)&&(a={d:g,a:f,b:u,u:v})}}),a&&(r.t=a,r.x=a.a.x+(a.b.x-a.a.x)*a.u,r.z=a.a.z+(a.b.z-a.a.z)*a.u)}for(let s of e)s.y=t(s.x,s.z);for(let s=0;s<12;s++)for(let r of e)r.t&&(r.y=r.t.a.y+(r.t.b.y-r.t.a.y)*r.t.u);return i}var td=class{constructor(t,e,i,s,r,a,o){this.k=t,this.l=e,this.x=i,this.z=s,this.s=r,this.box=new kn(new N0(i,a,s),new N0(i+r,o,s+r)),this.ch=null,this.m=null,this.st=0,this.use=0}},wh=class{constructor(t,{mob:e=!1}={}){this.W=t,this.mob=e,this.on=!1,this.g=new di,this.g.visible=!1,t.scene.add(this.g),this.sg=new di,this.g.add(this.sg),this.pg=new di,this.g.add(this.pg),this.busy=0,this.t=0,this.pending=1,this.film=()=>!1,this.fr=new On,this.pm=new Ae,this.up=[],this.loaded=0,this.changed=()=>{}}async load(t,e=""){this.base=t,this.v=e,await yh.ready;let i=this.J=await fetch(t+"index.json"+e).then(c=>c.json()),s=this.tv="?v="+i.v,r=await fetch(t+i.gr.file+s).then(c=>c.arrayBuffer()),a=i.gr.w*i.gr.h,o=new Int16Array(r,0,a),l=new Int16Array(r,a*2,i.g5.w*i.g5.h);this.far=new Float32Array(a);for(let c=0;c<a;c++)this.far[c]=o[c]/20;this.near=new Float32Array(l.length);for(let c=0;c<l.length;c++)this.near[c]=l[c]/100;this.nodes=new Map;for(let c in i.t){let[f,u,h]=c.split("_").map(Number),d=i.lv[f],p=i.t[c];this.nodes.set(c,new td(c,f,i.x0+u*d,i.z0+h*d,d,p[1],p[2]))}for(let c of this.nodes.values()){let[f,u,h]=c.k.split("_").map(Number);c.ch=[0,1,2,3].map(d=>this.nodes.get(`${f+1}_${2*u+(d&1)}_${2*h+(d>>1)}`)).filter(Boolean)}return this.roots=[...this.nodes.values()].filter(c=>c.l===0),this.plots(),this.sat=sd?new Sh(this):new id(this),this}farAt(t,e){let i=this.J.gr,s=jn((t-i.x0)/i.s,0,i.w-1.001),r=jn((e-i.z0)/i.s,0,i.h-1.001),a=s|0,o=r|0,l=s-a,c=r-o,f=this.far,u=o*i.w+a;return(f[u]*(1-l)+f[u+1]*l)*(1-c)+(f[u+i.w]*(1-l)+f[u+i.w+1]*l)*c}plots(){let t=this.W,e=t.meta.plots,i=t.tid,s=i.length,r=this.J.g5,a=[],o=new Float32Array(s*4),l=Float32Array.from(this.near),c=(b,_)=>{let y=jn((b+820)/r.s,0,r.w-1.001),S=jn((_+320)/r.s,0,r.h-1.001),M=y|0,x=S|0,w=y-M,I=S-x,A=x*r.w+M;return(l[A]*(1-w)+l[A+1]*w)*(1-I)+(l[A+r.w]*(1-w)+l[A+r.w+1]*w)*I},f=_M(i.map(b=>e[b].r),c),u=[],h=[],d=[],p=2.4;f.forEach((b,_)=>{let y=b.length;o[4*_]=a.length/4,o[4*_+1]=y;let S=0;b.forEach((L,C)=>{let P=b[(C+1)%y];a.push(L.x,L.z,P.x,P.z),S+=L.x*P.z-P.x*L.z});let M=S>0?1:-1,x=u.length/3,w=(L,C)=>{let P=dr(C.x-L.x,C.z-L.z);return[(C.z-L.z)/P*M,-(C.x-L.x)/P*M]};for(let L of b)u.push(L.x,L.y,L.z),h.push(_);let I=so.triangulateShape(b.map(L=>new Wt(L.x,L.z)),[]);for(let L of I){d.push(x+L[0],x+L[1],x+L[2]);let[C,P,N]=L.map(O=>b[O]),H=(P.z-N.z)*(C.x-N.x)+(N.x-P.x)*(C.z-N.z);if(!(mM(H)<1e-6))for(let O=vs(0,Us((_h(C.z,P.z,N.z)+320)/r.s));O<=_h(r.h-1,(vs(C.z,P.z,N.z)+320)/r.s+1);O++)for(let B=vs(0,Us((_h(C.x,P.x,N.x)+820)/r.s));B<=_h(r.w-1,(vs(C.x,P.x,N.x)+820)/r.s+1);B++){let X=B*r.s-820,W=O*r.s-320,J=((P.z-N.z)*(X-N.x)+(N.x-P.x)*(W-N.z))/H,ot=((N.z-C.z)*(X-N.x)+(C.x-N.x)*(W-N.z))/H,dt=1-J-ot;J>=-.02&&ot>=-.02&&dt>=-.02&&(this.near[O*r.w+B]=J*C.y+ot*P.y+dt*N.y)}}let A=u.length/3;b.forEach((L,C)=>{let P=w(b[(C+y-1)%y],L),N=w(L,b[(C+1)%y]),H=P[0]+N[0],O=P[1]+N[1],B=dr(H,O)||1;H/=B,O/=B;let X=p/vs(.4,H*N[0]+O*N[1]);u.push(L.x+H*X,L.y,L.z+O*X),h.push(_)});for(let L=0;L<y;L++){let C=(L+1)%y;d.push(x+L,A+L,x+C,x+C,A+L,A+C)}});let v=(b,_,y,S,M)=>{let x=new rn(b,_,y,S,M);return x.needsUpdate=!0,x};ti.uPoly.value=v(new Float32Array(a),a.length/4,1,yi,xi),ti.uInf.value=v(o,s,1,yi,xi),ti.uTile.value=t.tt;let g=new we;g.setAttribute("position",new Nt(u,3)),g.setAttribute("aI",new Nt(h,1)),g.setIndex(d);let m=this.pm_=new ve(g,xM());m.frustumCulled=!1,m.renderOrder=2,m.matrixAutoUpdate=!1,m.layers.enable(2),m.visible=!1,t.scene.add(m)}async get(t){t.st=1,this.busy++;try{let e=await fetch(this.base+t.k+".g"+this.tv).then(b=>{if(!b.ok)throw 0;return b.arrayBuffer()}),i=new DataView(e),s=b=>i.getUint32(4*b,!0),r=s(1),a=s(2),o=s(3),l=s(4),c=i.getFloat32(32,!0),f=i.getFloat32(36,!0),u=40,h=u+o+(-o&3),d=new Uint8Array(r*16),p=new Uint8Array(a*4);yh.decodeVertexBuffer(d,r,16,new Uint8Array(e,u,o)),yh.decodeIndexBuffer(p,a,4,new Uint8Array(e,h,l));let v=new Uint16Array(d.buffer),g=new Float32Array(r*3);for(let b=0;b<r;b++)g[3*b]=t.x-2+v[8*b]*f,g[3*b+1]=c+v[8*b+1]*f,g[3*b+2]=t.z-2+v[8*b+2]*f;let m=new we;m.setAttribute("position",new Oe(g,3)),m.setIndex(new Oe(r<65536?new Uint16Array(new Uint32Array(p.buffer)):new Uint32Array(p.buffer),1)),m.boundingBox=t.box.clone(),m.boundingSphere=t.box.getBoundingSphere(new nn),this.up.push([t,m]),this.changed()}catch{t.st=0,t.bad=(t.bad||0)+1}this.busy--}tex(t){let e=new Ye(t);return e.flipY=!1,e.colorSpace=ri,e.anisotropy=this.mob?4:8,e.needsUpdate=!0,e.wrapS=e.wrapT=Bi,e}attach(){let t=this.mob?1:2,e=!1;for(;t--&&this.up.length;){let[i,s]=this.up.shift(),r=i.v=new ve(s,this.ov||(this.ov=bM()));r.visible=!1,r.matrixAutoUpdate=!1,r.layers.set(4),r.renderOrder=-9,this.pg.add(r),i.st=2,this.loaded++,e=!0}return e}drop(t){this.pg.remove(t.v),t.v.geometry.dispose(),t.v=null,t.st=0,this.loaded--}update(){if(!this.on)return!1;let t=this.W,e=t.cam,i=e.position,s=this.film(),r=this.attach();this.t++,this.pm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm);let a=t.r.getPixelRatio(),o=t.h*a/(2*nd(e.fov*An/360)),l=this.mob?4:2.6,c=[],f=[];if(s){let v=b=>this.fr.intersectsBox(b.box),g=b=>b.s/1016*o/vs(4,b.box.distanceToPoint(i)),m=b=>{let _=g(b);if(_>l&&b.ch.length){let y=b.ch.filter(v),S=!0;for(let M of y)M.use=this.t,M.st!==2&&(S=!1,M.st===0&&(M.bad||0)<3&&c.push([g(M)*(4-M.l),M]));if(b.st!==2&&b.st===0&&c.push([1e6,b]),S||b.st!==2&&y.every(M=>M.st===2)){for(let M of y)m(M);return}}b.st===2?f.push(b):b.st===0&&(b.bad||0)<3&&c.push([1e5+_,b])};for(let b of this.roots)v(b)&&m(b)}let u=this.shown||[],h=u.length!==f.length||f.some((v,g)=>u[g]!==v);for(let v of u)v.v&&(v.v.visible=!1);for(let v of f)v.v.visible=!0,v.use=this.t;this.shown=f,c.sort((v,g)=>g[0]-v[0]);for(let[,v]of c){if(this.busy>=(this.mob?4:8))break;v.st===0&&this.get(v)}let d=this.mob?40:127;if(this.loaded>d){let v=[...this.nodes.values()].filter(g=>g.st===2&&g.l>1&&g.use<this.t-30).sort((g,m)=>g.use-m.use);for(;this.loaded>d&&v.length;)this.drop(v.shift())}let p=!s&&this.sat.update(i,o,this.fr);return this.pending=c.length+this.busy+this.up.length+(this.sat.busy?1:0),r||h||p||this.up.length>0}light(){let t=this.W,e=o=>.2126*o.r+.7152*o.g+.0722*o.b,i=vs(0,t.sdir.y),s=t.night,r=(t.sun.intensity*i*e(t.sun.color)+t.hemi.intensity*e(t.hemi.color))/An,a=1-jn((t.alt-4)/22,0,1);ti.uRef.value=1/vs(.05,r),ti.uRs.value=(1-s)*(.34+.34*a)+s,ti.uGrade.value=(1-s)*(1.02-.16*a)+s*.17}},sd=(document.querySelector("meta[name=mapbox-token]")||{}).content||"",ed=[["z14",0,0,14,1e3,974,1e3],["z16",0,0,16,1280,1254,1280],["z17a",-10240,-10240,17,1280,1254,1280],["z17b",10240,-10240,17,1280,1254,1280],["z17c",-10240,10239,17,1280,1254,1280],["z17d",10240,10239,17,1280,1254,1280]],Qf=512*2**21,Mh=null,MM=async n=>k0(await fetch("../sat/"+n+".webp").then(t=>{if(!t.ok)throw 0;return t.blob()}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),rd=()=>(!sd&&!Mh&&(Mh=[...ed.map(n=>n[0]),"z11"].map(MM),Mh.forEach(n=>n.catch(()=>{}))),Mh),id=class{constructor(t){this.R=t,this.up=[],this.busy=0,this.n=0,this.pend=0,this.shown=[],this.ready=this.load()}xz(t,e){let i=An*2,s=((35.8427+180)/360*Qf+t)/Qf,r=(1-Math.asinh(nd(31.8557*An/180))/An)/2+e/Qf;return Sh.prototype.xz.call({G:this.R.J.geo},Math.atan(Math.sinh(An*(1-2*r)))*180/An,s*360-180)}async load(){this.busy=1;try{let e=await Promise.all(rd()),i=e.pop(),s=2560,r=2534,a=()=>{let h=document.createElement("canvas");h.width=s,h.height=r;let d=h.getContext("2d");return d.imageSmoothingQuality="high",[h,d]},[o,l]=a(),[c,f]=a();for(let[h,d]of[[0,l],[1,f]]){let[,,,p,v,g,m]=ed[h],b=2**(17-p);d.drawImage(e[h],1280-v*b/2,1280-m*b/2,v*b,g*b)}ed.forEach(([h,d,p,v],g)=>{v===17&&f.drawImage(e[g],Math.round((d+20480)/16-640),Math.round((p+20480)/16-640))}),f.globalCompositeOperation="destination-in";for(let[h,d,p,v]of[[0,0,130,0],[s,0,s-130,0],[0,0,0,130],[0,r,0,r-130]]){let g=f.createLinearGradient(h,d,p,v);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(1,"#000"),f.fillStyle=g,f.fillRect(0,0,s,r)}l.drawImage(c,0,0),this.ring(o,20480,20480,20480,r*16-20480,0,96),this.ring(e[0],64e3,64e3,64e3,474*2**7,19400,150);let u=2**(21-11.5);this.ring(i,500*u,500*u,500*u,474*u,64e3*.93,90)}catch(t){console.warn("satellite pictures",t);let e=document.createElement("canvas");e.width=e.height=4;let i=e.getContext("2d");i.fillStyle="#b39a78",i.fillRect(0,0,4,4),this.ring(e,64e3,64e3,64e3,64e3,0,120)}this.busy=0,this.R.changed()}ring(t,e,i,s,r,a,o){let l=[],c=[],f=[],u=o+1;for(let v=0;v<=o;v++)for(let g=0;g<=o;g++){let m=g/o,b=v/o,_=-e+(e+s)*m,y=-i+(i+r)*b,[S,M]=this.xz(_,y);l.push(S,this.R.farAt(S,M)-(a?1.5+a/4e4:0),M),c.push(m,b)}for(let v=0;v<o;v++)for(let g=0;g<o;g++){let m=-e+(e+s)*g/o,b=-e+(e+s)*(g+1)/o,_=-i+(i+r)*v/o,y=-i+(i+r)*(v+1)/o;if(a&&m>-a&&b<a&&_>-a&&y<a)continue;let S=v*u+g;f.push(S,S+u,S+1,S+1,S+u,S+u+1)}let h=new we;h.setAttribute("position",new Nt(l,3)),h.setAttribute("aT",new Nt(c,2)),h.setIndex(f),h.computeVertexNormals();let d=U0();d.uT.value=this.R.tex(t,!1);let p=new ve(h,d);p.renderOrder=-2,p.matrixAutoUpdate=!1,this.R.sg.add(p),this.shown.push({z:t.width})}update(){return this.done||this.busy?!1:(this.done=!0,!0)}},Sh=class{constructor(t){this.R=t;let e=this.G=t.J.geo;this.t=new Map,this.busy=0,this.up=[],this.n=0,this.zs=[13,t.mob?17:18];let i=this.ll(0,0),s=6500,r=2**13,a=s/111e3,o=c=>Us((c+180)/360*r),l=c=>Us((1-Math.asinh(nd(c*An/180))/An)/2*r);this.roots=[];for(let c=o(i[1]-a*1.18);c<=o(i[1]+a*1.18);c++)for(let f=l(i[0]+a);f<=l(i[0]-a);f++)this.roots.push(this.mk(13,c,f))}xz(t,e){let i=this.G,s=(e-i.lo)*i.mlo-i.t[0],r=(t-i.la)*i.mla-i.t[1],a=(s*i.r[0]+r*i.r[2])/i.s,o=(s*i.r[1]+r*i.r[3])/i.s,l=i.w,c=0,f=0;if(l){let u=jn((a-l.x0)/l.s,0,l.d.length-1.001),h=u|0,d=u-h;c=l.d[h][0]*(1-d)+l.d[h+1][0]*d,f=l.d[h][1]*(1-d)+l.d[h+1][1]*d}return[a-c,-o-f]}ll(t,e){let i=this.G,s=t*i.s,r=-e*i.s,a=s*i.r[0]+r*i.r[1]+i.t[0],o=s*i.r[2]+r*i.r[3]+i.t[1];return[i.la+o/i.mla,i.lo+a/i.mlo]}mk(t,e,i){let s=t+"/"+i+"/"+e,r=this.t.get(s);if(r)return r;let a=2**t,o=v=>v/a*360-180,l=v=>Math.atan(Math.sinh(An*(1-2*v/a)))*180/An,c=t>15?16:t>13?24:32,f=[],u=[],h=[],d=c+3;for(let v=-1;v<=c+1;v++)for(let g=-1;g<=c+1;g++){let m=jn(g,0,c)/c,b=jn(v,0,c)/c,[_,y]=this.xz(l(i+b),o(e+m)),S=g<0||v<0||g>c||v>c;f.push(_,this.R.farAt(_,y)-(S?25+400/(t-11):0),y),u.push(m,b)}for(let v=0;v<d-1;v++)for(let g=0;g<d-1;g++){let m=v*d+g;h.push(m,m+d,m+1,m+1,m+d,m+d+1)}let p=new we;p.setAttribute("position",new Nt(f,3)),p.setAttribute("aT",new Nt(u,2)),p.setIndex(h),p.computeVertexNormals();{let v=p.attributes.normal;for(let g=0;g<d;g++)for(let m=0;m<d;m++){let b=jn(m,1,d-2),_=jn(g,1,d-2);if(b!==m||_!==g){let y=_*d+b,S=g*d+m;v.setXYZ(S,v.getX(y),v.getY(y),v.getZ(y))}}for(let g=1;g<d-1;g++)for(let m=1;m<d-1;m++)if(m===1||g===1||m===d-2||g===d-2){let b=f[3*(g*d+m)],_=f[3*(g*d+m)+2],y=12,S=(this.R.farAt(b+y,_)-this.R.farAt(b-y,_))/(2*y),M=(this.R.farAt(b,_+y)-this.R.farAt(b,_-y))/(2*y),x=1/dr(S,1,M);v.setXYZ(g*d+m,-S*x,x,-M*x)}}return p.computeBoundingBox(),p.computeBoundingSphere(),r={k:s,z:t,x:e,y:i,g:p,box:p.boundingBox,st:0,m:null,use:0},r.w=dr(f[3*(d+1)]-f[3*(d+1+c)],f[3*(d+1)+2]-f[3*(d+1+c)+2]),this.t.set(s,r),r}under(t){return!1}kids(t){return t.c||(t.c=[0,1,2,3].map(e=>this.mk(t.z+1,2*t.x+(e&1),2*t.y+(e>>1))))}async get(t){t.st=1,this.busy++;try{let e=await fetch(`https://api.mapbox.com/v4/mapbox.satellite/${t.z}/${t.x}/${t.y}@2x.jpg90?access_token=${sd}`,{mode:"cors"}).then(s=>{if(!s.ok)throw 0;return s.blob()}),i=await k0(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"});this.up.push([t,i]),this.R.changed()}catch{if(t.z===this.zs[0]){let i=document.createElement("canvas");i.width=i.height=4;let s=i.getContext("2d");s.fillStyle="#b39a78",s.fillRect(0,0,4,4),this.up.push([t,i]),this.R.changed()}else t.st=3}this.busy--}update(t,e,i){let s=!1,r=this.R.mob?2:4;for(;r--&&this.up.length;){let[d,p]=this.up.shift(),v=U0();v.uT.value=this.R.tex(p,!1),this.R.W.r.initTexture(v.uT.value),p.close&&p.close();let g=d.m=new ve(d.g,v);g.renderOrder=-1,g.visible=!1,g.matrixAutoUpdate=!1,this.R.sg.add(g),d.st=2,this.n++,s=!0}let a=[],o=[],l=this.R.mob?1.7:1.25,c=d=>d.w/512*e/vs(20,d.box.distanceToPoint(t)),f=d=>{let p=c(d);if(p>l&&d.z<this.zs[1]&&!d.top&&!(d.z>14&&this.under(d))){let v=this.kids(d).filter(m=>i.intersectsBox(m.box)),g=!0;for(let m of v)m.use=this.R.t,m.st!==2&&(m.st===3?(d.top=!0,g=!1):(g=!1,m.st===0&&o.push([c(m)*(22-m.z),m])));if(g){for(let m of v)f(m);return}}d.st===2?a.push(d):d.st===0&&o.push([1e5+p,d])};for(let d of this.roots)i.intersectsBox(d.box)&&f(d);for(let d of this.shown||[])d.m&&(d.m.visible=!1);for(let d of a)d.m.visible=!0,d.use=this.R.t;let u=!this.shown||this.shown.length!==a.length||a.some((d,p)=>this.shown[p]!==d);this.shown=a,o.sort((d,p)=>p[0]-d[0]);for(let[,d]of o){if(this.busy>=(this.R.mob?6:12))break;this.get(d)}this.pend=o.length+this.busy+this.up.length;let h=this.R.mob?40:110;if(this.n>h){let d=[...this.t.values()].filter(p=>p.st===2&&p.z>14&&p.use<this.R.t-30).sort((p,v)=>p.use-v.use);for(;this.n>h&&d.length;){let p=d.shift();this.R.sg.remove(p.m),p.m.material.uT.value.dispose(),p.m.material.dispose(),p.m=null,p.st=0,this.n--}}return s||u||this.up.length>0}};var{PI:iT,min:wM,max:Eh,abs:Th,tan:nT,atan:sT}=Math,ad=(n,t,e)=>n<t?t:n>e?e:n;var No=V,Ah=pi,Rh=class{constructor(t,e,i,s,r){this.W=t,this.R=e,this.cam=i,this.PH=s,this.h=r,this.i=-1,this.p=new No,this.q=new Ah,this.rate=1.5,this.best={}}async load(){let t=this.R.base,e=this.R.v,i=this.J=await fetch(t+"flights.json"+e).then(d=>d.json());this.d=new Float32Array(await fetch(t+"flights.bin"+e).then(d=>d.arrayBuffer())),this.F=i.f;let s=this.W,r=s.meta.plots,a=s.g,o=new Ah,l=new No,c=.5/i.f,f=c/i.asp,u=this.h.mob()?.68:.85;this.best={};let h=13;for(let d in r){if(d==="225")continue;let p=r[d],v=a.at(p.c[0],p.c[1]),g=null,m=null;i.c.forEach((_,y)=>{let S=Math.ceil((_.a||0)*i.hz),M=[],x=[];for(let A=S;A<_.m;A+=6){let L=(_.o+A)*7,C=this.d;l.set(p.c[0]-C[L],v-C[L+1],p.c[1]-C[L+2]);let P=l.length();l.applyQuaternion(o.set(-C[L+3],-C[L+4],-C[L+5],C[L+6]));let N=-l.z,H=l.x/N/c,O=l.y/N/f;M.push(N>5&&Th(H)<u&&Th(O)<.8?(1-.55*Eh(Th(H)*.85/u,Th(O)))*ad(150/P,.15,1.6):0),x.push(P)}let w=0,I=0;for(let A=0;A<M.length;A++)if(M[A]>.12){w++,I+=M[A];let L=(S+6*(A-w+1))/i.hz;if((!m||I>m.s)&&(m={i:y,t:L,s:I,D:x[A]}),w>=h){let C=0;for(let P=A-h+1;P<=A;P++)C+=M[P];(!g||C>g.s)&&(g={i:y,t:(S+6*(A-h+1))/i.hz,s:C,D:x[A-(h>>1)]})}}else w=I=0});let b=g||(m&&m.s>3?m:null);b&&(b.t=Eh(i.c[b.i].a||0,b.t-.4),this.best[d]=b)}return this.build(),this}pose(t,e,i,s){let r=this.J.c[t],a=ad(e*this.J.hz,0,r.m-1.001),o=a|0,l=a-o,c=this.d,f=(r.o+o)*7,u=f+7;i.set(c[f]+(c[u]-c[f])*l,c[f+1]+(c[u+1]-c[f+1])*l,c[f+2]+(c[u+2]-c[f+2])*l),s.set(c[f+3],c[f+4],c[f+5],c[f+6]).slerp(this.tq||(this.tq=new Ah),0),this.tq.set(c[u+3],c[u+4],c[u+5],c[u+6]),s.slerp(this.tq,l)}build(){let t=this.v=document.createElement("video");Object.assign(t,{muted:!0,playsInline:!0,crossOrigin:"anonymous",preload:"auto",loop:!1}),t.setAttribute("playsinline",""),t.setAttribute("muted","");for(let i of["seeked","loadeddata","canplay"])t.addEventListener(i,()=>{this.last=-1,this.on&&this.h.wake()});let e=this.t=new Ja(t);e.colorSpace=ri,e.generateMipmaps=!1,e.minFilter=e.magFilter=We,e.flipY=!1,this.live={live:!0,p:this.p,q:this.q,R:new ee,L:new No(this.J.f,this.J.k,1),tex:e,g:[0,0]}}src(t){let e=this.J.c[t],i=navigator.connection||{},s=i.saveData||/2g|3g/.test(i.effectiveType||""),r=Eh(this.W.w,this.W.h*this.J.asp)*wM(devicePixelRatio||1,2);return this.R.base+`f${e.id}.${r>1900&&!s?"h":"m"}.mp4`}open(t,e=0,i=null){e=Eh(e,this.J.c[t].a||0);let s=this.i!==t,r=this.PH;this.i=t,this.end=!1,s&&(this.v.src=this.src(t)),this.at=e,this.vt=void 0;let a=()=>{this.v.currentTime=e};this.v.readyState>0?a():this.v.addEventListener("loadedmetadata",a,{once:!0}),this.v.playbackRate=this.rate,this.play(),this.on=!0,this.last=-1,this.focus=i,this.put(e);let o=()=>{this.on&&this.i===t&&r.cur!==this.live&&r.show(this.live,i||this.eye(),{ms:1e3})};if(this.v.readyState>1&&!s)o();else{let l=0,c=()=>{l||(l=1,this.v.removeEventListener("canplay",c),o())};this.v.addEventListener("canplay",c),setTimeout(c,2500)}this.h.wake()}eye(){let t=new No(0,0,-1).applyQuaternion(this.q),e=this.W.g,i=5;for(;i<340&&this.p.y+t.y*i>e.at(this.p.x+t.x*i,this.p.z+t.z*i);)i+=2;return new No(this.p.x+t.x*i,e.at(this.p.x+t.x*i,this.p.z+t.z*i),this.p.z+t.z*i)}put(t){this.pose(this.i,t,this.p,this.q),this.live.R.setFromMatrix4((this.m4||(this.m4=new Ae)).makeRotationFromQuaternion((this.qi||(this.qi=new Ah)).copy(this.q).invert()))}play(){this.want=!0;let t=this.v.play();t&&t.catch(()=>{this.want=!1,this.h.ui()})}pause(){this.want=!1,this.v.pause(),this.h.ui()}seek(t){this.v.currentTime=ad(t,this.J.c[this.i].a||0,this.J.c[this.i].dur-.05),this.end=!1,this.h.wake()}time(){return this.v.readyState>1?this.vt??this.v.currentTime:this.at}watch(){if(this.v.requestVideoFrameCallback&&!this.wt){this.wt=!0;let t=(e,i)=>{this.vt=i.mediaTime,this.vn=performance.now(),this.on?this.v.requestVideoFrameCallback(t):this.wt=!1};this.v.requestVideoFrameCallback(t)}}step(t){if(!this.on)return!1;let e=this.v.readyState>1&&!this.v.paused,i=this.time();return this.watch(),this.v.ended&&!this.end&&(this.end=!0,this.h.ended()),e||this.last!==i?(this.last=i,this.put(i),this.cam.ext&&this.cam.apply(),!0):!1}close(){this.on&&(this.put(this.time()),this.on=!1,this.v.pause(),this.want=!1)}};var{PI:gr,min:Gi,max:Ne,abs:Kn,hypot:Jn,sin:O0,cos:od,atan:SM,atan2:Ch,asin:lT,exp:ga,log:pr,sqrt:cT}=Math,Mi=16/9,bs=(n,t,e)=>n<t?t:n>e?e:n,Vi=n=>({value:n}),mr=V,EM=pi,B0=ee,Uo=Ae,Ph=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2,ks=(n,t,e)=>{let i=bs((e-n)/(t-n),0,1);return i*i*(3-2*i)},ld=n=>(n=(n+gr)%(2*gr),n<0?n+gr:n-gr);async function TM(n,t){try{return await createImageBitmap(n,t)}catch{try{return await createImageBitmap(n)}catch{let s=new Image;return s.src=URL.createObjectURL(n),await s.decode(),s}}}var AM=`varying vec2 s;uniform mat4 uPI;uniform mat3 uCR,uRA,uRB;uniform vec3 uCP,uCA,uCB,uPL,uLA,uLB;uniform sampler2D uA,uB;
vec3 ray(out float t){vec4 p=uPI*vec4(s,-1.,1.);vec3 d=uCR*(p.xyz/p.w);float dn=d.y-uPL.x*d.x-uPL.y*d.z,h=uCP.y-uPL.x*uCP.x-uPL.y*uCP.z-uPL.z;t=dn<-1e-5?max(0.,-h/dn):1e7;return d;}
vec2 at(mat3 R,vec3 C,vec3 L,vec3 d,float t,out float v){vec3 q=R*(t<3e4?uCP+d*t-C:d);v=-q.z;vec2 n=q.xy/max(1e-4,-q.z);return n*(1.+L.y*min(dot(n,n),1.5))*L.x;}
`,RM=`uniform sampler2D uAl,uAt,uAh,uAe,uBl,uBt,uBh,uBe;uniform vec4 uAr,uBr,uAk,uBk;uniform vec3 uAn,uBn;
vec3 bu(vec3 a,sampler2D lo,sampler2D mp,sampler2D hi,sampler2D ev,vec4 r,vec4 k,vec3 n,vec2 c){
 if(k.x+k.y<=0.)return a;vec2 m=(c-r.xy)/r.zw;vec3 o=a;
 if(m.x>0.&&m.y>0.&&m.x<1.&&m.y<1.){vec4 t=texture2D(mp,m);if(t.g>.003){
  float id=floor(texelFetch(mp,ivec2(m*vec2(textureSize(mp,0))),0).b*255.+.5),own=step(abs(id-n.x),.5),s0=(1.-n.z)*max(0.,id-1.)/n.y,h=clamp((t.r*1.02-s0)/n.z,0.,1.),q=mix(k.x,k.y,own),d=mix((q*(1.+.2*n.z)-.1*n.z-s0)/n.z,q*1.2-.1,own)-h;
  vec3 b=texture2D(lo,c).rgb;if(k.w>0.)b=mix(b,texture2D(hi,m).rgb,k.w);
  o=mix(a,b,t.g*smoothstep(-.06,.06,d));o+=vec3(.30,.62,.42)*exp(-d*d*520.)*t.g*(1.-smoothstep(.96,1.,q))*smoothstep(0.,.02,q)*mix(.3,1.,step(.04,h));}}
 if(k.z>0.){vec3 e=texture2D(ev,c).rgb;float l=max(clamp((e.r-e.b*1.35-.06)*3.5,0.,1.)*smoothstep(.42,.66,e.r),clamp((e.g-e.r*1.4)*4.,0.,1.)*smoothstep(.38,.58,e.b)),h=fract(sin(dot(floor(c*vec2(96.,54.)),vec2(12.9898,78.233)))*43758.5453)*.28,x=smoothstep(0.,.72,k.z);
  o=mix(mix(o,e,x),mix(o*mix(vec3(1.),vec3(.36,.38,.42),x),e,smoothstep(.48+h,.72+h,k.z)),l);}
 return o;}
`,Ih=class{constructor(t,e,i){this.W=t,this.cam=e,this.h=i,this.on=!1,this.cur=null,this.tr=null,this.vw={S:0,u:.5,v:.5},this.vel=[0,0],this.rec=new Map,this.fr=null,this.foc=null,this.id=null,this.goal=[0,0],this.push=0,this.tick=0,this.dim=1,this.house=!1,this.bm=0,this.bk=0,this.bo=0,this.ev=0,this.own=null,this.B=null,this.grp=null}async load(t,e){this.base=t;let i=this.J=await fetch(t+"photos.json"+e).then(r=>r.json());this.tv="?v="+i.v;let s=new Uo;return this.P=i.p.map((r,a)=>{let o=new EM(r[5],r[6],r[7],r[8]);return{i:a,id:r[0],k:r[1],p:new mr(r[2],r[3],r[4]),q:o,R:new B0().setFromMatrix4(s.makeRotationFromQuaternion(o.clone().invert())),L:new mr(i.f[r[1]][0],i.f[r[1]][1],1),g:[r[9],r[10]],h:r[11],w:i.w[a],b:i.b&&i.b.p[a]||null}}),this.B=i.b||null,this.build(),this}build(){let t=()=>Vi(new B0),e=()=>Vi(new mr),i=new Uint8Array([120,130,120,255]),s=this.t0=new rn(i,1,1);s.needsUpdate=!0;let r=this.u={uPI:Vi(new Uo),uCR:t(),uRA:t(),uRB:t(),uCP:e(),uCA:e(),uCB:e(),uPL:e(),uLA:e(),uLB:e(),uA:Vi(s),uB:Vi(s),uB2:Vi(s),uSh:Vi(0),uK:Vi(1),uOp:Vi(1),uBg:Vi(0),uMk:Et.uMk,uZ:Vi(new Re)};for(let u of"AB"){for(let h of"lthe")r["u"+u+h]=Vi(s);for(let h of"rk")r["u"+u+h]=Vi(new Re);r["u"+u+"n"]=Vi(new mr)}let a=new we;a.setAttribute("position",new Nt([-1,-1,0,3,-1,0,-1,3,0],3));let o="varying vec2 s;void main(){s=position.xy;gl_Position=vec4(position.xy,0.,1.);}",l=(u,h)=>{let d=new ve(a,new qe({uniforms:r,vertexShader:o,fragmentShader:AM+RM+u,depthWrite:!1,...h}));d.frustumCulled=!1;let p=new tr;return p.add(d),p};this.qs=l(`uniform float uK,uOp,uBg,uSh;uniform sampler2D uB2;
     vec3 smp(sampler2D t,vec2 q,float v,out float cov){vec2 b=vec2(.5,${(.5/Mi).toFixed(6)}),o=max(abs(q)-b,0.);float e=length(o);cov=v>0.?1.-smoothstep(0.,.03,e):0.;vec2 c=clamp(vec2(q.x+.5,.5-q.y*${Mi.toFixed(6)}),.002,.998);vec3 a=texture2D(t,c).rgb;return e>0.?mix(a,textureLod(t,c,min(9.,3.5+e*16.)).rgb,smoothstep(0.,.02,e)):a;}
     void main(){float t;vec3 d=ray(t);float va,vb,ca,cb;vec2 qb=at(uRB,uCB,uLB,d,t,vb);vec3 b=smp(uB,qb,vb,cb);if(uSh>0.){float x_;vec3 h=smp(uB2,qb,vb,x_);b=mix(b,h,uSh);}if(vb>0.)b=bu(b,uBl,uBt,uBh,uBe,uBr,uBk,uBn,vec2(qb.x+.5,.5-qb.y*${Mi.toFixed(6)}));
      if(uBg>.5){gl_FragColor=vec4(b,uOp*cb);return;}
      if(uK>=1.){gl_FragColor=vec4(b,uOp);return;}
      vec2 qa=at(uRA,uCA,uLA,d,t,va);vec3 a=smp(uA,qa,va,ca);if(va>0.)a=bu(a,uAl,uAt,uAh,uAe,uAr,uAk,uAn,vec2(qa.x+.5,.5-qa.y*${Mi.toFixed(6)}));float wa=(1.-uK)*(ca+.015),wb=uK*(cb+.015);gl_FragColor=vec4((a*wa+b*wb)/(wa+wb),uOp);}`,{transparent:!0,depthTest:!1}),this.fs=l(`uniform sampler2D uMk,uB2;uniform float uSh;uniform vec4 uZ;void main(){float t,v;vec3 d=ray(t);vec2 q=at(uRB,uCB,uLB,d,t,v);vec2 c=vec2(q.x+.5,.5-q.y*${Mi.toFixed(6)});vec4 m=texture2D(uMk,c);if(m.r<.04||m.g<.002)discard;float z=1./((m.g*255./254.)*uZ.x+uZ.y);gl_FragDepth=((uZ.z*-z+uZ.w)/z)*.5+.5;vec3 b=texture2D(uB,c).rgb;if(uSh>0.)b=mix(b,texture2D(uB2,c).rgb,uSh);gl_FragColor=vec4(b,smoothstep(.3,.7,m.r));}`,{transparent:!0,depthTest:!0});let[c,f]=this.J.z;this.zk=[1/c-1/f,1/f]}tx(t,e){let i=new Ye(t);return i.flipY=!1,i.colorSpace=ri,i.generateMipmaps=e,i.minFilter=e?ds:We,i.magFilter=We,i.anisotropy=e?4:1,i.wrapS=i.wrapT=Bi,i.needsUpdate=!0,i}async img(t,e={},i){let s=await fetch(this.base+t+(i||this.tv));if(!s.ok)throw Error(t);return TM(await s.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none",...e})}want(t){let e=this.rec.get(t),i=this.P[t];return e||(e={i:t,use:0,lo:null,mk:null,hi:null,st:0},this.rec.set(t,e),e.p=Promise.all([this.img("q"+i.id+".webp"),this.img("m"+i.id+".webp")]).then(([s,r])=>(e.lo=this.tx(s,!0),e.mk=this.tx(r,!1),this.W.r.initTexture(e.lo),this.W.r.initTexture(e.mk),s.close&&s.close(),r.close&&r.close(),e)).catch(s=>{throw this.rec.delete(t),s})),e.use=++this.tick,e}im2(t,e){return this.img(t,e,"?v="+this.B.v)}wantB(t){let e=this.P[t],i=this.want(t);return i.use=++this.tick,e.b?(i.bp||(i.bp=Promise.all([this.im2("qb"+e.id+".webp"),this.im2("t"+e.id+".webp"),this.im2("mb"+e.id+".webp")]).then(([s,r,a])=>{let o=i.b={lo:this.tx(s,!0),t:this.tx(r,!1),mk:this.tx(a,!1),ti:r,f:0,st:0};for(let l of["lo","t","mk"])this.W.r.initTexture(o[l]);return s.close&&s.close(),a.close&&a.close(),i}).catch(s=>{throw i.bp=null,s})),i.bp):Promise.reject(Error("no"))}fullB(t){let e=t.b;if(!e||e.st)return;e.st=1;let i=this.P[t.i].id,s=this.h.mob()&&(navigator.deviceMemory||4)<4,r=this.P[t.i].b.r[2]*3840;this.im2("b"+i+".webp",s?{resizeWidth:Math.round(r*.66),resizeQuality:"high"}:{}).then(a=>{e.hi_=a,this.h.wake()}).catch(()=>{e.st=0})}wantE(t){let e=this.want(t);return!this.P[t].b||!this.P[t].b.e?Promise.reject(Error("no")):(e.ep||(e.ep=this.wantB(t).then(()=>this.im2("e"+this.P[t].id+".webp")).then(i=>(e.b.e=this.tx(i,!0),this.W.r.initTexture(e.b.e),i.close&&i.close(),e)).catch(i=>{throw e.ep=null,i})),e.ep)}dropB(t){let e=t.b;if(e)for(let i of["lo","t","mk","hi","e"])e[i]&&e[i].dispose();t.b=t.bp=t.ep=null}full(t){if(t.st)return;t.st=1;let e=this.h.mob()&&(navigator.deviceMemory||4)<4;this.img("p"+this.P[t.i].id+".webp",e?{resizeWidth:2560,resizeHeight:1440,resizeQuality:"high"}:{}).then(i=>{t.im=i,t.st=2,this.h.wake()}).catch(()=>{t.st=0})}trim(){let t=new Set([this.cur,this.tr&&this.tr.a,this.tr&&this.tr.b].filter(a=>a&&!a.live).map(a=>a.i)),e=this.h.mob(),i=[...this.rec.values()].filter(a=>!t.has(a.i)).sort((a,o)=>a.use-o.use),s=i.filter(a=>a.hi).length;for(let a of i)a.hi&&s>(e?0:2)&&(a.hi.dispose(),a.hi=null,a.st=0,s--);for(let a of i)a.b&&(e||!this.bm)&&this.dropB(a);let r=i.filter(a=>a.lo).length;for(let a of i)a.lo&&r>(e?8:24)&&(a.lo.dispose(),a.mk.dispose(),a.hi&&a.hi.dispose(),this.dropB(a),this.rec.delete(a.i),r--)}az(t,e){return Ch(t.p.x-e.x,t.p.z-e.z)}F(t,e){return new mr(t,this.W.g.at(t,e),e)}see(t,e){let i=e.clone().sub(t.p).applyMatrix3(t.R),s=-i.z;if(s<4)return null;let r=i.x/s,a=i.y/s,o=(1+t.L.y*Gi(r*r+a*a,1.5))*t.L.x;return{u:r*o+.5,v:.5-a*o*Mi,d:s}}ringOf(t){return(this.J.pl[t]||[]).map(([e,i])=>({i:e,s:i}))}around(t,e){let i=null,s=1e9;for(let o of this.J.sp){let l=Jn(o[0]-t,o[1]-e);l<s&&(s=l,i=o)}let r=[];if(i&&s<60)for(let o=2;o<i.length;o+=2)r.push({i:i[o],s:i[o+1]/100});let a=this.F(t,e);return r.filter(o=>{let l=this.see(this.P[o.i],a);return l&&l.u>.03&&l.u<.97&&l.v>.05&&l.v<.97})}wideOf(t,e){let i=null,s=1e9;for(let o of this.J.sw){let l=Jn(o[0]-t,o[1]-e);l<s&&(s=l,i=o)}let r=[];if(i&&s<70)for(let o=2;o<i.length;o+=2)r.push({i:i[o],s:i[o+1]/100});let a=this.F(t,e);return r.filter(o=>{let l=this.see(this.P[o.i],a);return l&&l.u>.05&&l.u<.95&&l.v>.06&&l.v<.94})}choose(t,e,i,s){let r=null;for(let a of t){if(a.i===s)continue;let o=a.s*(i===void 0?1:.45+.55*od(ld(this.az(this.P[a.i],e)-i)));(!r||o>r.s)&&(r={i:a.i,s:o})}return r&&r.s>.05?r.i:null}spot(t,e){let i=null;for(let s of this.J.sp){let r=Jn(s[0]-t,s[1]-e);s[3]>=25&&(!i||r<i.d)&&(i={d:r,x:s[0],z:s[1]})}return i}plot(t,e={}){let i=this.W.meta.plots[t],s=this.F(i.c[0],i.c[1]),r=this.ringOf(t),a=e.i??this.choose(r,s,e.az);return e.az===void 0&&r.length&&e.i===void 0&&(a=r[0].i),a==null?!1:(this.id=t,this.open(a,s,{ring:r,box:this.box(this.P[a],i.r,t==="225"?11:2),...e}))}ground(t,e,i={}){let s=i.wide?this.wideOf(t,e):this.around(t,e),r=this.F(t,e),a=this.choose(s,r,i.az,i.not);if(a==null&&i.wide&&(s=this.around(t,e),a=this.choose(s,r,i.az,i.not)),a==null){let o=this.spot(t,e);if(!o||o.d>(i.reach||140)||(s=this.around(o.x,o.z),r=this.F(o.x,o.z),a=this.choose(s,r,i.az,i.not),a==null))return!1}return this.id=null,this.open(a,r,{ring:s,...i})}group(t,e,i={}){let s=(this.J.gp[t]||[]).map(([c,f])=>({i:c,s:f}));if(!s.length)return!1;let r=0,a=0;for(let c=0;c<e.length;c+=2)r+=e[c],a+=e[c+1];let o=this.F(2*r/e.length,2*a/e.length),l=i.az===void 0?s[0].i:this.choose(s,o,i.az)??s[0].i;return this.id=null,this.boxR=e,this.open(l,o,{ring:s,box:this.box(this.P[l],e,2),fill:this.h.mob()?.92:.72,...i,grp:+t})}box(t,e,i=0){let s=9,r=-9,a=9,o=-9;for(let l=0;l<e.length;l+=2)for(let c of[0,i]){let f=this.F(e[l],e[l+1]);f.y+=c;let u=this.see(t,f);u&&(s=Gi(s,u.u),r=Ne(r,u.u),a=Gi(a,u.v),o=Ne(o,u.v))}return r>s?{a:s,b:r,c:a,d:o}:null}aim(t,e,i){let s=this.fr||(this.fr={...this.h.free()}),r=s.W-s.cl-s.cr,a=s.H-s.ct-s.cb,o=this.lo(t),l=this.hi(t),c=o*(i.zoom||1),f=.5,u=.5,h=e&&this.see(t,e);if(h&&(f=h.u,u=h.v),i.S)c=i.S;else if(i.box){let d=i.box,p=i.fill||(this.h.mob()?.74:.46);c=Gi(p*r/Ne(.02,d.b-d.a),p*a*Mi/Ne(.02,d.d-d.c)),f=(d.a+d.b)/2,u=(d.c+d.d)/2}return{S:bs(c,o,Ne(o,Gi(l*.72,o*2.1))),u:f,v:u}}async open(t,e,i={}){let s=this.seq=(this.seq||0)+1,r=setTimeout(()=>this.h.busy(!0),220),a;try{a=await this.want(t).p,i.bm&&(await(i.bm===2&&this.bk>=1?this.wantE(t):this.wantB(t)),i.bm===2&&this.wantE(t).then(()=>this.h.wake()).catch(()=>{}))}catch{return clearTimeout(r),this.h.busy(!1),!1}return clearTimeout(r),this.h.busy(!1),s!==this.seq?!1:(this.show(this.P[t],e,i),this.full(a),i.bm&&this.fullB(a),this.trim(),this.near(),!0)}ringB(t,e){let i=this.B?t?this.B.pl[t]||[]:this.grp!=null?this.B.gp[this.grp]||[]:this.B.all:[],s=i.filter(r=>e<2||this.P[r[0]].b.e).map(([r,a])=>({i:r,s:a}));return t&&s.length>1?s.map(r=>({i:r.i,s:r.s*(.1+.9*this.clear(this.P[r.i],t)**2)})).sort((r,a)=>a.s-r.s):s}front(t,e){let i=t.b&&t.b.p.find(c=>c[0]===e),s=this.box(t,this.W.meta.plots[e].r,10);if(!i||i.length<9||!s)return s;let r=(i[5]+i[7])/2,a=(i[6]+i[8])/2,o=Ne(i[7]-i[5],s.b-s.a)/2,l=Ne(i[8]-i[6],s.d-s.c)/2;return{a:r-o,b:r+o,c:a-l,d:a+l,f:i.slice(5)}}clear(t,e){let i=this.front(t,e);if(!i||!i.f)return 0;let s=this.h.free(),r=this.aim(t,null,{box:i,fill:this.h.mob()?.84:.5}).S,a=r/Mi,[o,l,c,f]=i.f,u=(h,d,p,v)=>Ne(0,Gi(d,v)-Ne(h,p))/Ne(.001,d-h);return u(l,f,Ne(0,s.ct-s.t)/a,1-Ne(0,s.cb-s.b)/a)*u(o,c,(s.tl||0)/r,1-(s.tr||0)/r)}can(t){if(!this.B||!this.on)return!1;let e=this.tr?this.tr.b:this.cur;return!e||e.live?!1:this.id?this.id!=="225"&&!!this.ringB(this.id,t).length:this.grp!=null?!!this.ringB(null,t).length:this.bm?!!this.ringB(null,t).length:!!(e.b&&(t<2||e.b.e))}async mode(t,e={}){if(!this.B)return!1;let i=this.on?this.tr?this.tr.b:this.cur:null,s="id"in e?e.id:this.id;(s||e.all)&&(this.grp=null);let r=this.grp;if(t===2&&!this.ringB(s,2).length&&(t=1),!t)return this.bm=0,i&&!i.live&&this.on&&(this.ring=s?this.ringOf(s):r!=null?(this.J.gp[r]||[]).map(([p,v])=>({i:p,s:v})):this.around(this.foc.x,this.foc.z),s&&!this.ring.some(p=>p.i===i.i)&&this.ring.push({i:i.i,s:.3})),this.goal=[0,0],this.h.shown(i),this.h.wake(),!0;let a=this.ringB(s,t),o=e.i;if(o===void 0&&(o=i&&!i.live&&i.b&&(t<2||i.b.e)&&(!s||a.some(v=>v.i===i.i&&v.s>=a[0].s*(e.stay?.45:.55)))?i.i:a.length?i&&!i.live&&!e.best?this.choose(a,this.foc,this.az(i,this.foc))??a[0].i:a[0].i:null),o==null||!this.P[o].b)return!1;let l=this.P[o],c=s&&this.W.meta.plots[s],f=c?c.r:r!=null?this.boxR:null,u=e.F||(c?this.F(c.c[0],c.c[1]):this.on&&i&&(i.i===o||f)&&this.foc?this.foc:this.F(l.b.c[0],l.b.c[1])),h=this.own===(s||null);this.own!==s&&this.bk>0&&(this.bk=this.bo=1),this.own=s&&l.b.p.some(p=>p[0]===s)?s:null,this.id=s||null;let d=c?this.front(l,s):f?this.box(l,f,10):null;return this.open(o,u,{ring:a.length?a:[{i:o,s:1}],...d?{box:d,fill:this.h.mob()?.84:r!=null?.72:.5}:{zoom:e.zoom||1.02},keep:i&&i.i===o&&!e.zoom&&(!d||this.bm>0&&h&&!e.re),still:e.still,ms:e.ms,grp:r,bm:t})}dusk(){let t=this.cur;!t||!t.b||!t.b.e||!this.bm||(this.bm=2,this.goal=[1,1],this.wantE(t.i).then(()=>this.h.wake()).catch(()=>{}),this.h.wake())}risen(t,e){let i=this.cur.b.p.length,s=i>3?.3:.45;return e===this.own?this.bo>=1:this.bk*(1+.2*s)-.1*s>=(1-s)*t/Ne(1,i-1)+s*.95}grow(t){let[e,i]=this.goal,s=this.h.still(),r=this.bk+this.ev,a=this.cur,o=a&&!a.live&&this.rec.get(a.i),l=a&&a.b?a.b.p.length:1,c=!1,f=(u,h,d)=>{let p=this[u];return p===h?!1:(this[u]=s?h:h>p?Gi(h,p+t/d):Ne(h,p-t/d),c=!0,!0)};if(this.tr)return!1;if(o&&o.b){let u=o.b;u.hi_&&!u.hi&&(u.hi=this.tx(u.hi_,!0),this.W.r.initTexture(u.hi),u.hi_.close&&u.hi_.close(),u.hi_=null,u.f=0,c=!0),u.hi&&u.f<1&&(u.f=Gi(1,u.f+t/.35),c=!0)}return e&&!(o&&o.b)||(e?(this.own?f("bo",1,1.9):this.bo=this.bk,(!this.own||this.bo>.8)&&f("bk",1,bs(.9+l*.13,1.6,5.6)),this.own||(this.bo=this.bk),this.bk>.985&&(!i||o.b.e)&&f("ev",i,i?2.8:.9)):this.ev>0?f("ev",0,.5):(f("bk",0,.8),f("bo",0,.8),c&&this.bk<=0&&this.bo<=0&&(this.mask(a),this.h.grown&&this.h.grown())),e&&r!==this.bk+this.ev&&this.bk>=1&&this.ev===i&&this.h.grown&&this.h.grown()),c}houseAt(t,e){let i=this.cur,s=i&&!i.live&&i.b&&this.bk>.5&&!this.tr?this.rec.get(i.i):null;if(!s||!s.b)return null;let r=s.b;if(!r.px){let m=document.createElement("canvas");m.width=r.ti.width,m.height=r.ti.height;let b=m.getContext("2d",{willReadFrequently:!0});b.drawImage(r.ti,0,0),r.px=b.getImageData(0,0,m.width,m.height)}let[a,o]=this.clamp(),l=this.vw.S,c=i.L,f=(t-a)/(c.x*l),u=(o-e)/(c.x*l),h=(1+c.y*Gi(f*f+u*u,1.5))*c.x,d=(f*h+.5-i.b.r[0])/i.b.r[2],p=(.5-u*h*Mi-i.b.r[1])/i.b.r[3];if(d<0||p<0||d>=1||p>=1)return null;let v=((p*r.px.height|0)*r.px.width+(d*r.px.width|0))*4,g=r.px.data[v+2];return r.px.data[v+1]>90&&g&&i.b.p[g-1]?i.b.p[g-1][0]:null}layer(t,e){let i=this.u,s=this.tr,r=e&&!e.live&&e.b&&(!s||e!==s.b||s.bm||s.out),a=r?this.rec.get(e.i):null,o=a&&a.b&&a.b.lo?a.b:null,l=this.t0,c=i["u"+t+"k"].value;if(!o||this.bk<=0&&this.bo<=0){c.set(0,0,0,0);for(let u of"lthe")i["u"+t+u].value=l;return}i["u"+t+"l"].value=o.lo,i["u"+t+"t"].value=o.t,i["u"+t+"h"].value=o.hi||l,i["u"+t+"e"].value=o.e||l,c.set(this.bk,this.bo,o.e?this.ev:0,o.hi?ks(0,1,o.f):0),i["u"+t+"r"].value.set(...e.b.r);let f=e.b.p.length;i["u"+t+"n"].value.set(this.own&&e.b.p.findIndex(u=>u[0]===this.own)+1||-9,Ne(1,f-1),f>3?.3:.45)}show(t,e,i={}){this.tr&&this.finish(),t.live&&(this.seq=(this.seq||0)+1),this.ring=i.ring||[],this.foc=e;let s=this.W.cam,r=this.on,a=i.keep&&this.on&&this.cur===t?{...this.vw}:this.aim(t,e,i);if(this.vel=[0,0],this.held=0,this.cur===t&&this.on){this.pan=i.still?null:{f:{...this.vw},t:a,k:0},i.still&&(Object.assign(this.vw,a),this.cam.apply(),this.h.grown()),this.bm=i.bm||0,this.grp=i.grp??null,this.goal=[this.bm?1:0,this.bm===2?1:0],this.mask(t),this.h.shown(t),this.h.wake();return}let o={p:s.position.clone(),q:s.quaternion.clone(),m:s.projectionMatrix.clone()},l=o.p.distanceTo(e),c=t.p.distanceTo(e);this.vw=a,this.pan=null,this.push=0,this.tr={a:r?this.cur:null,b:t,from:o,t:0,ms:i.still||this.h.still()?0:i.ms||bs(820+260*Kn(pr(Ne(1,l)/Ne(1,c))),820,1600),F:e.clone(),out:!1,bm:i.bm||0},this.bm=i.bm||0,this.grp=i.grp??null,this.on=!0,this.cam.tw=null,this.cam.spin=!1,this.cam.ext=f=>this.drive(f),r||this.h.enter(),this.h.shown(t),this.plane(e),this.mask(null),this.W.relabel(t.live?null:t.w),this.tr.ms===0&&this.finish(),this.h.wake()}near(){clearTimeout(this.nt),this.nt=setTimeout(()=>{if(!(!this.on||!this.cur||this.cur.live))for(let t of[1,-1]){let e=this.next(t);e!=null&&this.want(e).p.catch(()=>{})}},900)}plane(t){let e=this.W.g,i=45,s=(e.at(t.x+i,t.z)-e.at(t.x-i,t.z))/(2*i),r=(e.at(t.x,t.z+i)-e.at(t.x,t.z-i))/(2*i),a=0,o=0;for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let f=t.x+l*15,u=t.z+c*15;a+=e.at(f,u)-s*f-r*u,o++}this.u.uPL.value.set(s,r,a/o)}next(t){let e=this.foc;if(!e||!this.cur)return null;if(this.bm&&!this.id&&this.grp==null){let r=this.ring.length,a=this.ring.findIndex(o=>o.i===this.cur.i);return r>1?this.ring[(a+t+r)%r].i:null}let i=this.az(this.cur,e),s=null;for(let r of this.ring){if(r.i===this.cur.i)continue;let a=ld(this.az(this.P[r.i],e)-i)*t;a<=0&&(a+=2*gr),a<.12&&(a+=2*gr),(!s||a<s.q)&&(s={q:a,i:r.i})}return s&&s.i}turn(t){let e=this.next(t);if(e==null)return!1;if(this.bm&&!this.id&&this.grp==null){let a=this.P[e].b.c;return this.open(e,this.F(a[0],a[1]),{ring:this.ring,zoom:1.02,bm:this.bm}),!0}let i=this.id&&this.W.meta.plots[this.id],s=this.cur.p.distanceTo(this.foc),r=i?this.box(this.P[e],i.r,this.id==="225"||this.bm?10:2):null;return this.open(e,this.foc,{bm:this.bm,grp:this.grp,...r?{ring:this.ring,box:r,...this.bm?{fill:this.h.mob()?.84:.5}:{}}:{ring:this.ring,S:this.vw.S*this.P[e].p.distanceTo(this.foc)/s}}),!0}lo(t){let e=this.fr||this.h.free(),i=e.W-e.l-e.r,s=e.H-e.t-e.b;return Ne(i,s*Mi)*1.012}hi(t){return t.live?this.lo(t)*2:Ne(this.lo(t)*1.9,1.35*3840/this.W.r.getPixelRatio())}mid(){let t=this.fr;return[(t.cl+t.W-t.cr)/2,(t.ct+t.H-t.cb)/2]}clamp(){let t=this.tr?this.tr.b:this.cur,e=this.fr,i=this.vw;i.S=bs(i.S,this.lo(t),this.hi(t));let s=.994*.5*i.S,r=s/Mi,[a,o]=this.mid(),l=a+(.5-i.u)*i.S,c=o+(.5-i.v)*i.S/Mi,f=bs(l,e.W-e.r-s,e.l+s),u=bs(c,e.H-e.b-r,e.t+r);return this.ov=[l-f,c-u],i.u=.5-(f-a)/i.S,i.v=.5-(u-o)*Mi/i.S,[f,u]}proj(t,e,i,s,r){let a=this.W,o=2,l=9e3,c=2*t.L.x*e;return r.set(c/a.w,0,1-2*i/a.w,0,0,c/a.h,2*s/a.h-1,0,0,0,-(l+o)/(l-o),-2*l*o/(l-o),0,0,-1,0)}drive(t){this.fr||(this.fr={...this.h.free()});let e=this.tr,i=e?e.b:this.cur,[s,r]=this.clamp(),a=this.m1||(this.m1=new Uo);this.proj(i,this.vw.S,s,r,a);let o=i.p,l=i.q;if(e&&e.t<1){let u=Ph(e.t),h=e.F,d=e.to||{p:o,q:l,m:a},p=e.from,v=p.p.clone().sub(h),g=d.p.clone().sub(h),m=Jn(v.x,v.z),b=Jn(g.x,g.z),_=Ch(v.x,v.z),y=ld(Ch(g.x,g.z)-_),S=_+y*u,M=ga(pr(Ne(1,m))*(1-u)+pr(Ne(1,b))*u),x=ga(pr(Ne(1,v.y))*(1-u)+pr(Ne(1,g.y))*u);o=new mr(h.x+M*O0(S),h.y+x,h.z+M*od(S)),l=p.q.clone().slerp(d.q,u);let w=this.m2||(this.m2=new Uo),I=w.elements,A=p.m.elements,L=d.m.elements;for(let O=0;O<16;O++)I[O]=A[O]+(L[O]-A[O])*u;let C=(O,B,X)=>{let W=h.clone().sub(O).applyQuaternion(B.clone().invert());return W.z>-1?null:[(X[0]*W.x+X[8]*W.z)/-W.z,(X[5]*W.y+X[9]*W.z)/-W.z]},P=C(p.p,p.q,A),N=C(d.p,d.q,L),H=C(o,l,I);P&&N&&H&&Ne(Kn(P[0]),Kn(P[1]))<1.6&&(I[8]+=H[0]-(P[0]+(N[0]-P[0])*u),I[9]+=H[1]-(P[1]+(N[1]-P[1])*u)),t.projectionMatrix.copy(w)}else t.projectionMatrix.copy(a);t.position.copy(o),t.quaternion.copy(l),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.fov=2*SM(1/t.projectionMatrix.elements[5])*180/gr,t.near=2,t.far=9e3,t.updateMatrixWorld(),Et.uCam.value.copy(t.position),this.W.skyMesh.position.copy(t.position);let c=new mr(0,0,-1).applyQuaternion(t.quaternion),f=Ch(-c.x,-c.z);Et.uAz.value.set(od(f),O0(f)),this.a=f,Et.uTall.value=bs(.62/Ne(.2,-c.y),1,1.75)}mask(t){let e=t&&!t.live&&this.rec.get(t.i);if(!e||!e.mk){Et.uMl.value.w=0,Et.uMk.value=this.t0;return}Et.uMk.value=this.bm&&e.b&&e.b.mk?e.b.mk:e.mk,Et.uMl.value.set(t.L.x,t.L.y,Mi,1)}finish(){let t=this.tr;if(t){if(this.tr=null,t.out){this.shut(),t.then&&t.then();return}this.cur=t.b,this.fresh=0,t.bm||(this.bk=this.bo=this.ev=0),this.goal=[t.bm?1:0,t.bm===2?1:0],this.mask(this.cur),this.cam.apply(),this.h.landed(this.cur),this.h.wake()}}done(){return new Promise(t=>{let e=()=>this.tr?setTimeout(e,60):t();e()})}drift(t,e){if(!this.cur)return;let i={...this.vw},s=i.S,r=this.foc&&this.see(this.cur,this.foc),a=t>1?1-1/t:0;this.pan={f:i,t:{S:s*t,u:r?i.u+(r.u-i.u)*a:i.u,v:r?i.v+(r.v-i.v)*a:i.v},k:0,ms:e,lin:!0},this.h.wake()}leave(t,e={}){if(!this.on||(this.tr&&this.finish(),!this.on))return!1;this.seq=(this.seq||0)+1;let i=this.cam,s=this.W.cam,r=i.ext,a={p:s.position.clone(),q:s.quaternion.clone(),m:s.projectionMatrix.clone()},o=this.cur,l=this.foc?this.foc.clone():this.F(o.g[0],o.g[1]);Et.uTall.value=1,i.ext=null,Object.assign(i.s,t),i.limits(),i.v={x:0,z:0,a:0,p:0},i.apply();let c={p:s.position.clone(),q:s.quaternion.clone(),m:s.projectionMatrix.clone()};return i.ext=r,this.W.relabel(),this.mask(null),this.tr={a:null,b:o,from:a,to:c,t:0,ms:e.still||this.h.still()?0:e.ms||1250,F:l,out:!0,then:e.then},this.plane(l),this.tr.ms===0?this.finish():i.apply(),this.h.wake(),!0}shut(){this.bm=0,this.bk=this.bo=this.ev=0,this.goal=[0,0],this.own=null,this.on=!1,this.cur=null,this.tr=null,this.id=null,this.foc=null,Et.uTall.value=1,this.mask(null),this.W.relabel(),this.cam.ext=null,this.cam.apply(),this.h.left(),this.trim(),this.h.wake()}step(t){if(!this.on)return!1;let e=!1,i=this.h.free(),s=this.fr||(this.fr={...i});for(let o in i){let l=i[o]-s[o];Kn(l)>.4?(s[o]=o==="W"||o==="H"||this.h.still()?i[o]:s[o]+l*(1-ga(-t*10)),e=!0):s[o]=i[o]}let r=this.tr;if(r&&(r.t=Gi(1,r.t+t*1e3/Ne(1,r.ms)),e=!0,r.t>=1&&(this.finish(),!this.on)))return!0;if(this.pan){let o=this.pan;o.k=Gi(1,o.k+t*1e3/(o.ms||550));let l=o.lin?o.k:Ph(o.k);this.vw.S=ga(pr(o.f.S)*(1-l)+pr(o.t.S)*l),this.vw.u=o.f.u+(o.t.u-o.f.u)*l,this.vw.v=o.f.v+(o.t.v-o.f.v)*l,o.k>=1&&(this.pan=null),e=!0}else if(!this.hold&&Jn(...this.vel)>12){this.shift(this.vel[0]*t,this.vel[1]*t);let o=ga(-t*5);this.vel[0]*=o,this.vel[1]*=o,e=!0}if(this.cur&&this.cur.live&&!this.tr&&!this.pan&&!this.hold&&performance.now()-(this.held||0)>2600){let o=this.foc&&this.see(this.cur,this.foc),l=o&&o.u>0&&o.u<1?o.u:.5,c=o&&o.v>0&&o.v<1?o.v:.5,f=1-ga(-t*2),u=(l-this.vw.u)*f,h=(c-this.vw.v)*f;if(Kn(u)+Kn(h)>2e-4){let d=this.vw.u,p=this.vw.v;this.vw.u+=u,this.vw.v+=h,this.clamp(),Kn(this.vw.u-d)+Kn(this.vw.v-p)>1e-4&&(e=!0)}}let a=this.cur&&!this.tr&&!this.cur.live?this.rec.get(this.cur.i):null;return a&&(a.im&&!a.hi&&(a.hi=this.tx(a.im,!0),this.W.r.initTexture(a.hi),a.im.close&&a.im.close(),a.im=null,this.fresh=0,e=!0),a.hi&&this.fresh<1&&(this.fresh=Gi(1,this.fresh+t/.35),e=!0)),this.grow(t)&&(e=!0),e&&this.cam.apply(),e}shift(t,e){this.vw.u-=t/this.vw.S,this.vw.v-=e*Mi/this.vw.S,this.clamp()}drag(t,e,i,s){if(this.tr||!this.cur)return;if(this.held=performance.now(),this.cur.live){this.hold=i,i&&(this.pan=null,this.shift(t,e),this.cam.apply());return}if(!i){this.hold=!1;let l=this.push,c=this.pv;this.push=0,l>64&&c&&this.beyond(c);return}this.hold||(this.hold=!0,this.vel=[0,0],this.push=0),this.pan=null,this.shift(t,e);let r=this.ov||[0,0],a=Jn(r[0],r[1]);a>.5?(this.push+=a,this.pv=[-r[0],-r[1]]):this.push=Ne(0,this.push-Jn(t,e));let o=Ne(.008,s||.016);this.vel=[this.vel[0]*.6+.4*t/o,this.vel[1]*.6+.4*e/o],this.cam.apply()}beyond(t){if(this.bm)return;let e=this.fr,i=this.W,s=Jn(t[0],t[1])||1,[r,a]=this.mid(),o=(e.W-e.cl-e.cr)/2,l=(e.H-e.ct-e.cb)/2,c=Gi(o/Ne(.01,Kn(t[0]/s)),l/Ne(.01,Kn(t[1]/s)))*1.18,f=this.cam.plane(r+t[0]/s*c,a+t[1]/s*c,this.foc?this.foc.y:0);if(!f)return;let u=this.cur,h=this.F(u.g[0],u.g[1]),d=f[0],p=f[1],v=u.p.distanceTo(h)*1.1,g=Jn(d-h.x,p-h.z);g>v&&(d=h.x+(d-h.x)*v/g,p=h.z+(p-h.z)*v/g),this.ground(d,p,{az:this.az(u,h),not:u.i,reach:70,zoom:this.vw.S/this.lo(u)})&&this.h.moved()}zoom(t,e,i){if(this.tr||!this.cur)return;let s=this.vw,r=this.lo(this.cur),a=this.hi(this.cur),o=s.S,l=o*i;if(this.pan=null,this.vel=[0,0],this.cur.live&&(this.held=performance.now()),i<1&&o<=r*1.004){if(this.cur.live)return;this.back=(this.back||1)*i,this.back<.82&&(this.back=1,this.h.up());return}if(this.back=1,i>1&&o>=a*.998){if(this.cur.live)return;this.deep=(this.deep||1)*i,this.deep>1.25&&(this.deep=1,this.closer(t,e));return}this.deep=1;let[c,f]=this.mid(),u=bs(l,r,a);s.u+=(t-c)*(1/o-1/u),s.v+=(e-f)*Mi*(1/o-1/u),s.S=u,this.clamp(),this.cam.apply()}closer(t,e){if(this.bm)return;let i=this.cam.hit(t,e);if(!i)return;let s=this.F(...i),r=this.P[this.cur.i].p.distanceTo(s),a=this.az(this.cur,s),o=this.around(i[0],i[1]).filter(c=>c.i!==this.cur.i&&this.P[c.i].p.distanceTo(s)<r*.72),l=this.choose(o,s,a);if(l!=null){let c=this.P[l];this.id=null,this.open(l,s,{ring:this.around(i[0],i[1]),S:this.vw.S*c.p.distanceTo(s)/r*1.12}),this.h.moved()}}wider(){let t=this.cur;if(!t||t.live)return!1;if(this.bm){let o=this.B.all[0][0];return t.i===o?!1:(this.mode(this.bm,{i:o,id:null,all:1,F:this.foc.clone(),zoom:1.02}),this.h.moved(),!0)}let e=(this.foc||this.F(t.g[0],t.g[1])).clone(),i=t.p.distanceTo(e),s=this.wideOf(e.x,e.z),r=this.choose(s.filter(o=>o.i!==t.i&&this.P[o.i].p.distanceTo(e)>i*1.4),e,this.az(t,e));if(r==null)return!1;let a=this.P[r];return this.open(r,e,{ring:s,S:this.vw.S*a.p.distanceTo(e)/i*.62}),!0}tapZoom(t,e){if(this.tr||!this.cur)return;let i=this.lo(this.cur),s=this.hi(this.cur),r=this.vw,a=r.S>i*1.7?i:Gi(s,r.S*2),[o,l]=this.mid(),c={S:a,u:r.u+(t-o)*(1/r.S-1/a),v:r.v+(e-l)*Mi*(1/r.S-1/a)};this.pan={f:{...r},t:c,k:0},this.h.wake()}async shot(t,e,i,s,r,a){let o=this.cur,l=this.ringOf(t),c=this.bm&&this.bk>=1&&o&&o.b&&!o.live&&o.b.p.some(m=>m[0]===t),f=c||o&&!o.live&&l.some(m=>m.i===o.i)?o.i:l[0].i,u=this.P[f],h=this.W,d=h.meta.plots[t],p=this.F(d.c[0],d.c[1]),v;try{v=await this.want(f).p,this.full(v);for(let m=0;m<80&&!v.hi&&!v.im;m++)await new Promise(b=>setTimeout(b,100))}catch{return!1}this.tr&&await this.done(),v.im&&!v.hi&&(v.hi=this.tx(v.im,!0),h.r.initTexture(v.hi),v.im.close&&v.im.close(),v.im=null);let g={on:this.on,cur:this.cur,vw:this.vw,fr:this.fr,foc:this.foc,fresh:this.fresh,ext:this.cam.ext,house:this.house,w:h.w,h:h.h,pr:h.r.getPixelRatio()};return h.resize(e,i,1),this.fr={W:e,H:i,l:0,r:0,t:0,b:0,cl:40,cr:40,ct:60,cb:40},this.on=!0,this.cur=u,this.foc=p,this.fresh=1,this.house=s,this.vw=this.aim(u,p,{box:c?this.front(u,t):this.box(u,d.r,s?11:2),fill:s||c?.62:.6}),this.cam.ext=m=>this.drive(m),this.cam.apply(),this.mask(u),h.relabel(u.w),a&&a(),this.render(),r.drawImage(h.r.domElement,0,0,e,i),Object.assign(this,{on:g.on,cur:g.cur,vw:g.vw,fr:g.fr,foc:g.foc,fresh:g.fresh,house:g.house}),this.cam.ext=g.ext,h.resize(g.w,g.h,g.pr),g.on?(this.mask(g.cur),h.relabel(g.cur.live?null:g.cur.w)):(this.mask(null),h.relabel(),Et.uTall.value=1),this.cam.apply(),c?"built":!0}tex(t){if(t.tex)return[t.tex,t.tex,0];let e=this.rec.get(t.i);return e&&e.lo?[e.lo,e.hi||e.lo,e.hi?1:0]:[this.t0,this.t0,0]}quad(t,e,i,s,r,a){let o=this.u,[l,c,f]=this.tex(i),u=new Uo().makeRotationFromQuaternion(t.quaternion);if(o.uPI.value.copy(t.projectionMatrixInverse),o.uCR.value.setFromMatrix4(u),o.uCP.value.copy(t.position),o.uRB.value.copy(i.R),o.uCB.value.copy(i.p),o.uLB.value.copy(i.L),o.uB.value=l,o.uB2.value=c,o.uSh.value=f*(this.cur===i&&!this.tr?ks(0,1,this.fresh):1),e){let[h,d,p]=this.tex(e);o.uA.value=p?d:h,o.uRA.value.copy(e.R),o.uCA.value.copy(e.p),o.uLA.value.copy(e.L)}else o.uA.value=this.t0;this.layer("B",i),this.layer("A",e),o.uK.value=e?s:1,o.uOp.value=r,o.uBg.value=a?1:0,this.W.r.render(this.qs,t)}render(){let t=this.W,e=t.r,i=t.cam,s=this.tr,r=s?s.b:this.cur;if(e.info.reset(),!r)return t.render();let a=e.shadowMap.enabled,o=t.scene.background,l=1;if(s&&(s.out||!s.a)){let c=Ph(s.t),f=s.out?1-ks(.05,.7,c):ks(.3,.92,c);f<.999?(e.autoClear=!0,t.render(),e.autoClear=!1):e.autoClear=!0,i.layers.set(0),this.quad(i,null,r,1,f,!0),e.autoClear=!1,l=s.out?0:ks(.86,1,s.t)}else e.autoClear=!0,i.layers.set(0),this.quad(i,s?s.a:null,r,s?ks(.12,.88,Ph(s.t)):1,1,!1),e.autoClear=!1,s&&(l=ks(.86,1,s.t));if(l>0){s&&this.mask(r);{let p=i.projectionMatrix.elements,v=e.getPixelRatio();Et.uMs.value.set(2/(t.w*v*p[0]),2/(t.h*v*p[5]),(-1+p[8])/p[0],(-1+p[9])/p[5])}let c=ti.uPG.value,f=Et.uLab.value,u=t.pU.uK.value,h=Et.uNight.value;Et.uNight.value=0,ti.uMax.value=.34;let d=s&&!s.bm?1:1-ks(0,.22,Ne(this.bk,this.bo));if(ti.uPG.value=c*l*d,Et.uLab.value=f*l*d,t.pU.uK.value=u*l*d,e.shadowMap.enabled=!1,i.layers.set(2),r.live&&(i.layers.enable(4),this.house&&i.layers.enable(3)),e.clearDepth(),e.render(t.scene,i),ti.uPG.value=c,Et.uLab.value=f,t.pU.uK.value=u,Et.uNight.value=h,ti.uMax.value=.56,e.shadowMap.enabled=a,this.house&&!s&&!r.live){let p=this.u,v=i.projectionMatrix.elements;e.clearDepth(),i.layers.set(3),e.render(t.scene,i),p.uZ.value.set(this.zk[0],this.zk[1],v[10],v[14]),e.shadowMap.enabled=!1,i.layers.set(0),e.render(this.fs,i),e.shadowMap.enabled=a}s&&this.mask(null)}i.layers.set(0),i.layers.enable(1),e.autoClear=!0,t.scene.background=o}};var Ho=new URL(import.meta.url).search,Z=n=>document.getElementById(n),Wi=new URLSearchParams(location.search),CM=new URLSearchParams(location.hash.slice(1)),He=document.documentElement,PM="962797033330",bd="+962797033330",Nh=location.origin+location.pathname.replace(/index\.html$/,"");var IM="https://maps.app.goo.gl/y7iQ64bgqMbDWtWJA",xr={get(n){try{return localStorage.getItem("gl3d_"+n)}catch{return null}},set(n,t){try{localStorage.setItem("gl3d_"+n,t)}catch{}}},R={v:"home",pid:null,gid:-1,crit:null,res:null,near:!1,q:"",chip:"",sort:"asc",list:[],h:12,day:0,live:!0,o:{...Bf},season:0,eye:1,hov:null,tv:Wi.has("tv"),still:matchMedia("(prefers-reduced-motion:reduce)").matches,home:!0,hero:!0,b0:Wi.has("built")?Wi.get("built")==="2"?2:1:0},ne=null,It=null,k=null,Ce=!1;var F=Qe.ar,Je,pt,Q,q,fe,Gs;var Xt=!1,kh,xd=[],Cn="peek",Qn=0,Qi={},_e=!0,xa=0,Oh=0,Y0=0,Ui=null,Yn=null,Bs=null,Os=0,ki=null,hd=[],Ue=null,va=null,z0=0,xs=1,$h=matchMedia("(pointer:coarse)").matches,qi=(n,t,e)=>n<t?t:n>e?e:n,H0=(n,t,e)=>{let i=qi((e-n)/(t-n),0,1);return i*i*(3-2*i)},Z0=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ys=n=>`https://wa.me/${PM}?text=${encodeURIComponent(n)}`;var G0=n=>{let t=Math.round(n*60);return Math.floor(t/60)%24+":"+String(t%60).padStart(2,"0")},Oi=(n,t="",e="")=>{let i=[n&&"plot="+n,e,F===Qe.en&&"lang=en"].filter(Boolean).join("&");return Nh+(i?"?"+i:"")+(t?"#"+t:"")},Q0=n=>`https://www.google.com/maps/dir/?api=1&destination=${n.ll[0]},${n.ll[1]}`,tg=n=>!!n&&Object.entries(Je.vst[n]||{}).every(([t,e])=>pt[t]&&pt[t].st===e),Xh=n=>F===Qe.en?n.replace(/،/g,","):n,Vs=n=>n.a?`${Ni(n.a)} ${F.m2}`:"",Ta=n=>Ni(Math.round(n.a*Je.price/10)*10),LM=()=>{let n=Nf();return[[n.y,n.m,n.d],[n.y,6,21],[n.y,12,21]]},jh=()=>LM()[R.day],ud=!1,fd="",Lh=[],ko=null,V0=[];function yd(){let n=Q.night>.55&&!(k&&k.on&&k.bm)||k&&k.on&&k.ev>.5?"1":"0";He.dataset.n!==n&&(He.dataset.n=n,document.querySelector("meta[name=theme-color]").content=n==="1"?"#152132":"#eef3f0")}function $i(n,t=!0){R.h=n;let e=jh();Q.setSun(e[0],e[1],e[2],n),ne&&ne.light(),yd(),t&&eg(),Q.sunMark(Os),_e=!0,Kh()}function Bh(n,t=1200,e){if(R.still||t<=0){$i(n),e&&e();return}Ui={a:R.h,b:n,t:0,ms:t,then:e},ce()}function _d(){let n=jh();va=F0(n[0],n[1],n[2],F.dir==="rtl"),Z("sD").innerHTML=va.svg+'<i id="sK"></i>',Q&&Q.path(n[0],n[1],n[2]),Z("sS").innerHTML=F.days.map((t,e)=>`<button data-a="day" data-i="${e}" class="${R.day===e?"on":""}">${t}</button>`).join(""),eg()}function eg(){if(!va)return;let n=R.h,[t,e]=[va.r,va.s],i=F.parts,s=n<t-1.3||n>=21.5?0:n<t+.1?1:n<t+2.6?2:n<11.6?3:n<14.2?4:n<e-.7?5:n<e+.45?6:7;Z("sT").textContent=G0(n),Z("sP").textContent=i[s];let[r,a]=va.at(qi(n,on,Ns));a=Math.min(a,.74),r=qi(r,.035,.965);let o=Z("sK");o.style.cssText=`position:absolute;left:${r*100}%;top:${a*100}%;width:26px;height:26px;margin:-13px;border-radius:50%;background:${Q&&Q.alt>-1?"var(--go)":"var(--bg)"};border:2px solid ${Q&&Q.alt>-1?"var(--bg)":"var(--go)"};box-shadow:0 0 0 1.5px var(--go)`,Z("sD").setAttribute("aria-valuenow",Math.round(n*60)),Z("sD").setAttribute("aria-valuetext",G0(n)+" "+i[s]),Z("sD").setAttribute("aria-label",F.sunT)}function DM(){let n=Z("sD"),t=!1,e=s=>{let r=n.getBoundingClientRect(),a=qi((s-r.left)/r.width,0,1);F.dir==="rtl"&&(a=1-a),R.live=!1,Ui=null,$i(on+a*(Ns-on)),ce()};n.addEventListener("pointerdown",s=>{Ue||(t=!0,n.setPointerCapture(s.pointerId),Z("sunbar").classList.add("open"),ba=1,e(s.clientX),ei(!1))}),n.addEventListener("pointermove",s=>t&&e(s.clientX));let i=()=>{t=!1,ba=0,ce()};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i),n.addEventListener("keydown",s=>{let r=(s.key==="ArrowRight"?1:s.key==="ArrowLeft"?-1:0)*(F.dir==="rtl"?-1:1)||(s.key==="ArrowUp"?1:s.key==="ArrowDown"?-1:0);r&&(s.preventDefault(),R.live=!1,$i(qi(R.h+r*.25,on,Ns)),ce())})}var ba=0;function ce(){Y0=performance.now(),!xa&&!document.hidden&&(Oh=performance.now(),xa=requestAnimationFrame(Jh))}var Kh=()=>{!xa&&!document.hidden&&(Oh=performance.now(),xa=requestAnimationFrame(Jh))},FM=n=>!R.still&&(R.tv||Ue||n-Y0<45e3),Dh=0,Fh=[];function Jh(n){xa=-1;let t=(n-Oh)/1e3;Oh=n,t=qi(t,0,.1);let e=!1;if(q.step(t)&&(e=!0,_e=!0),It&&It.step(t)&&(e=_e=!0,Hs()),k&&k.step(t)&&(e=_e=!0),k&&k.ev>.5!==ud&&(ud=k.ev>.5,yd()),k){let a=k.house=k.on&&!!fe.pl;a!==md&&(md=a,a?mg():$i(R.h)),_r&&!k.tr&&k.on&&Zh()}let i=k&&k.on&&!k.tr,s=It&&It.on;if(ln&&ew(t)&&(e=_e=!0),ne&&ne.on&&(!i||s)&&!_r&&(_e||ne.pending||ne.sat.up.length)&&ne.update()&&(_e=!0),Ui){Ui.t+=t*1e3;let a=qi(Ui.t/Ui.ms,0,1),o=a<.5?2*a*a:1-(-2*a+2)**2/2;if($i(Ui.a+(Ui.b-Ui.a)*o),e=!0,a>=1){let l=Ui.then;Ui=null,l&&l()}}Yn&&(Yn.t+=t,Et.uGrow.value=qi(Yn.t/Yn.d,0,1),Q.dirtyShadow=!0,_e=e=!0,Yn.t>=Yn.d&&(Yn=null,Et.uGrow.value=1)),Bs!==null&&(Bs+=t/.9,fe.grow(Bs),_e=e=!0,Bs>=1&&(Bs=null)),Md(t)&&(e=_e=!0),Math.abs(ba-Os)>.01?(Os+=(ba-Os)*(1-Math.exp(-t*6)),Q.sunMark(Os),e=_e=!0):Os!==ba&&(Os=ba,Q.sunMark(Os),_e=!0),Ue&&Ue.tick&&Ue.tick(t);let r=!i&&FM(n);if(r&&(Et.uTime.value+=t,!e&&Xt?Dh^=1:Dh=0,(!Dh||e)&&(Ce||Q.moveCars(e||!Xt?t:t*2),_e=!0)),_e&&!(Dh&&!e)){if(Q.dirtyShadow){let a=q.s;k&&k.on&&k.foc?Q.fitShadow(k.foc.x,k.foc.z,120):q.k>.55&&q.st?Q.fitShadow(q.st.x,q.st.z,190):Q.fitShadow(a.x,a.z,a.D)}if(k&&k.on?k.render():Q.render(),NM(),_e=!1,(e||r)&&(Fh.push(t),Fh.length>=24)){let a=Fh.slice().sort((o,l)=>o-l)[12];Fh=[],a>.036&&xs>(Xt?.9:1)&&++z0>1&&(z0=0,xs=Math.max(Xt?.9:1,xs-.3),Q.resize(Q.w,Q.h,xs),_e=!0)}}xa=e||r||_e||ln||Ue||ne&&ne.on&&(!i||s)&&(ne.pending||ne.sat.up.length)?requestAnimationFrame(Jh):0}function Md(n){let t=H0(300,1500,q.s.D),e=q.k,i=R.pid,s=R.res,r=new Set(s?s.map(p=>p.id):[]),a=R.gid>=0?new Set(Je.groups[R.gid]):null,o=!1,l=R.still?1:1-Math.exp(-n*7);Q.tid.forEach((p,v)=>{let g=pt[p],m=xd[v],b=.6+t*6.5,_=0,y=.95;g.st==="S"||i&&(R.v==="build"||R.v==="plot"&&e>.4)&&p===i?(b=0,y=0):e>.3?(b=.05,y=Math.max(0,.5*(1-e))):i&&R.v!=="home"?p===i?(b=.35,_=.35,y=.66):(b*=.6,y=R.v==="build"?.55:.9):a?a.has(p)&&g.st==="A"?(b+=5+t*9,_=.45):(b=.2,y=.34):s&&(r.has(p)?(b+=3+t*11,_=.4):(b=.2,y=.34)),ki&&ki.t-1.5-(g.c[0]+800)/1600*1.3<0&&(b=0,y=0),R.hov===p&&(b+=1.2+t*5,_=Math.max(_,.6)),Ce&&(b=0,y=g.st==="S"?0:i&&p===i?.62:Math.max(y,.5),e>.3&&(y*=1-e*.7),R.v==="build"&&p===i&&(y=0));let S=[b,g.st==="A"?1:0,_,y];for(let M=0;M<4;M++){let x=S[M]-m[M];Math.abs(x)>.004?(m[M]+=M===1?x:x*l,o=!0):m[M]=S[M],Q.td[4*v+M]=m[M]}}),o&&(Q.tt.needsUpdate=!0,(q.s.D<900||ki)&&(Q.dirtyShadow=!0));let c=k&&k.on?220:q.s.D,f=1-e*.75,u=H0(720,470,c);Et.uLab.value!==f&&(Et.uLab.value=f,o=!0),Math.abs(Et.uArea.value-u)>.004&&(Et.uArea.value=u,o=!0);let h=R.pid&&(R.v==="plot"||R.v==="villa")?R.v==="plot"?1-e*.45:1:R.v==="build"?.35:0,d=Q.pU.uK;return Math.abs(d.value-h)>.004?(d.value+=(h-d.value)*l,o=!0):d.value=h,Q.dimM&&(Q.dimM.visible=R.v==="plot"&&e<.5),ki&&(ki.t+=n),o}function wd(){let n=pt[225],t=(e,i,s,r={})=>{let a=document.createElement("div");a.className="pin",a.innerHTML=s,Z("pins").append(a),hd.push({e:a,x:e,z:i,...r,up:r.y??12})};Z("pins").innerHTML="",hd=[],t(n.c[0],n.c[1],`<button class="v" data-a="villa">${F.vTag}</button>`,{y:15,on:()=>k&&k.on?!k.tr&&!k.cur.live&&k.cur.w[225]&&R.v!=="build"&&!Ue:R.v==="home"&&q.k<.2&&!R.res&&!ki&&!(Xt&&R.hero)}),t(-520,-35,`<button data-a="park">${F.park}</button>`,{y:13,on:()=>k&&k.on?!k.tr&&!k.cur.live&&R.v!=="build"&&!Ue&&Math.hypot(k.cur.p.x+520,k.cur.p.z+35)<260:R.v==="home"&&q.k<.2&&!R.res&&!ki&&!(Xt&&R.hero)});for(let[e,i,s]of[["\u0639\u0628\u062F\u0648\u0646","Abdoun",24],["\u0645\u0637\u0627\u0631 \u0627\u0644\u0645\u0644\u0643\u0629 \u0639\u0644\u064A\u0627\u0621","Queen Alia Airport",136],["\u0627\u0644\u0628\u062D\u0631 \u0627\u0644\u0645\u064A\u062A","Dead Sea",249]]){let r=s*Math.PI/180;t(0,0,`<span>${F===Qe.ar?e:i}</span>`,{az:r,on:()=>q.k>.9&&R.from!=="build"})}}function NM(){let n=Q.w,t=Q.h,e=Q.cam,i=e.projectionMatrix.elements,s=e.matrixWorldInverse.elements;for(let a of hd){let o=a.on(),l=a.x,c=o?Q.g.at(a.x,a.z)+a.up:0,f=a.z;if(o&&a.az!==void 0&&q.st){let u=q.st,h=a.az*180/Math.PI;l=u.x+Math.cos((h-124.4)*Math.PI/180)*2500,f=u.z+Math.cos((h-214.4)*Math.PI/180)*2500,c=e.position.y+95}if(o){let u=s[0]*l+s[4]*c+s[8]*f+s[12],h=s[1]*l+s[5]*c+s[9]*f+s[13],d=s[2]*l+s[6]*c+s[10]*f+s[14];if(d>-1)o=!1;else{let p=((i[0]*u+i[8]*d)/-d*.5+.5)*n,v=(.5-(i[5]*h+i[9]*d)/-d*.5)*t;p<-40||p>n+40||v<30||v>t+30||cg(p,v)?o=!1:a.e.style.transform=`translate(${p.toFixed(1)}px,${(v-(a.az===void 0?26:0)).toFixed(1)}px)`}}a.v!==o&&(a.v=o,a.e.style.display=o?"":"none")}if(q.st&&kh){let a=p0(-Math.sin(q.st.a),-Math.cos(q.st.a));kh.textContent=F.DN[["N","NE","E","SE","S","SW","W","NW"][Math.floor((a+22.5)/45)%8]]}tw();let r=Z("bN").firstElementChild;r&&(r.style.transform=`rotate(${((k&&k.on?k.a:q.s.a)*180/Math.PI-34.4).toFixed(1)}deg)`)}var Uh=(n,t)=>{let e=pt[n],i=t&&t.length?t:kM(n);return`<button class="row ${e.st}" data-a="plot" data-id="${n}">${L0(e)}<span><span class="n num">${n}</span><span class="tg" style="display:block">${i.map(UM).join("\u060C ").replace(/، /g,F===Qe.ar?"\u060C ":", ")}</span></span><span class="r"><span class="a">${Vs(e)}</span><br><span class="p">${e.a?F.from(Ta(e)):F.R}</span></span></button>`},UM=n=>Array.isArray(n)?n[0]==="proj"?F.tags.proj(F.gN[n[1]]):F.tags[n[0]](n[1]):F.tags[n],kM=n=>{let t=Gs[n],e=[];return t.corner?e.push("corner"):t.two&&e.push("two"),t.walk<420&&e.push("park"),t.open>=46&&e.push("open"),t.flat&&e.push("flat"),e.length<2&&t.wide>=16&&e.push(["wide",t.wide]),e.length<2&&t.film&&tg(pt[n].vid)&&e.push("film"),e.slice(0,2)},yr=()=>Object.keys(pt).filter(n=>pt[n].st==="A"),OM=()=>Object.keys(pt).filter(n=>pt[n].st==="R");function ig(){Z("vHome").innerHTML=`<h1>${F.h1}</h1><p class="sub" id="subT">${Ce?Zt.sub:F.sub}</p><div class="ask">${Ut("search")}<input id="q" type="search" enterkeyhint="search" autocomplete="off" aria-label="${F.askL}" placeholder="${F.ask}" value="${Z0(R.q)}"><button id="qx" data-a="qx" aria-label="${F.clear}" hidden>${Ut("x")}</button>${fg?`<button id="mic" data-a="mic" aria-label="${F.mic}">${Ut("mic")}</button>`:""}</div>
  <div class="chips" id="chips">${F.chips.map(n=>`<button data-a="chip" data-c="${n[0]}" class="${R.chip===n[0]?"on":""}">${n[1]}</button>`).join("")}</div><div class="cnt"><span id="cnt" aria-live="polite"></span><select id="sort" aria-label="${F.sort}">${F.sorts.map(n=>`<option value="${n[0]}" ${R.sort===n[0]?"selected":""}>${n[1]}</option>`).join("")}</select></div><div id="rows"></div><div class="ft" id="ft"></div>`,Z("q").addEventListener("input",n=>{R.chip="",Yh(n.target.value)}),Z("q").addEventListener("keydown",n=>{n.key==="Enter"&&(n.target.blur(),R.crit&&R.crit.id?ng(R.crit.id):Xt&&wi("mid"))}),Z("q").addEventListener("focus",()=>{ei(!1),Xt&&Cn==="peek"&&wi("mid")}),Z("sort").addEventListener("change",n=>{R.sort=n.target.value,ts()}),ts()}function ts(){let n=R.chip==="proj"&&!R.q,t;if(Z("chips").querySelectorAll("button").forEach(i=>i.classList.toggle("on",i.dataset.c===R.chip)),Z("qx").hidden=!R.q,Z("sort").hidden=n||R.near,n){Z("cnt").textContent=F.gT,Z("rows").innerHTML=`<p class="no" style="margin:0 0 10px">${F.gSub}</p><div class="rows">${Je.groups.map((i,s)=>{let r=i.filter(o=>pt[o].st==="A"),a=r.reduce((o,l)=>o+(pt[l].a||0),0);return`<button class="row" style="grid-template-columns:1fr auto" data-a="group" data-i="${s}"><span><span class="n">${F.grp} ${F.gN[s]}</span><span class="tg num" style="display:block">${i.join(", ")}</span></span><span class="r"><span class="a">${Ni(a)} ${F.m2}</span><br><span class="p">${F.gAv(r.length,i.length)}</span></span></button>`}).join("")}</div>`,Z("ft").innerHTML="";return}let e={asc:(i,s)=>pt[i].a-pt[s].a,desc:(i,s)=>pt[s].a-pt[i].a,num:(i,s)=>i-s}[R.sort];if(R.res){let s=R.crit&&(R.crit.want.length||R.crit.near)&&R.sort==="asc"?R.res:[...R.res].sort((r,a)=>e(r.id,a.id));Z("cnt").textContent=R.near?F.matchN(0):F.matchN(s.length),Z("rows").innerHTML=(R.near?`<div class="none"><p>${F.none}</p><a class="bt" target="_blank" rel="noopener" href="${ys(F.noneM(R.q))}">${Ut("wa")}${F.noneB}</a></div>`:"")+`<div class="rows">${s.map(r=>Uh(r.id,r.tags)).join("")}</div>`}else{t=yr().sort(e),Z("cnt").innerHTML=F.availN(t.length);let i=OM().sort((s,r)=>s-r);Z("rows").innerHTML=`<div class="rows">${t.map(s=>Uh(s)).join("")}${i.map(s=>Uh(s,[])).join("")}</div>`}Z("ft").innerHTML=`<button class="bt" data-a="about">${F.more}</button>`}function Yh(n,t={}){R.q=n,R.gid=-1;let e=v0(n,Je.price);if(R.crit=e,R.near=!1,!n.trim()||e.empty&&!e.id)R.res=null,n.trim()&&!e.id&&n.trim().length>2&&(R.res=null);else if(e.want.includes("villa")&&!e.want.includes("proj")){if(R.res=null,t.go)return Pn()}else if(e.id||e.idm){let i=e.id||e.idm;R.res=pt[i]&&pt[i].st!=="S"&&pt[i].st!=="U"?[{id:i,s:1,tags:[]}]:[],R.res.length||(R.res=null)}else R.res=vh(e,yr(),pt,Gs,Je.groups),R.res.length||(R.near=!0,R.res=x0(e,yr(),pt,Gs,Je.groups));ts(),R.res&&R.res.length&&!t.noFly&&Go(R.res.map(i=>i.id)),ce()}function ng(n){if(n==="225")return Pn();pt[n]&&(pt[n].st==="A"||pt[n].st==="R")?es(n):cn(F.noFind(n))}function BM(n){if(ei(!1),n==="villa")return Pn();if(R.chip===n){R.chip="",R.q="",Z("q").value="",R.res=null,R.gid=-1,ts(),is();return}if(R.chip=n,R.q="",Z("q").value="",R.gid=-1,n==="proj")R.res=Je.groups.flat().filter(t=>pt[t].st==="A").map(t=>({id:t,s:1,tags:[]})),R.crit=null,ts(),Go(R.res.map(t=>t.id)),Xt&&wi("mid");else{let t={s600:{max:600,want:[]},corner:{want:["corner"]},park:{want:["park"]},open:{want:["open"]},morning:{want:["morning"]}}[n];R.crit={text:"",...t},R.res=vh(R.crit,yr(),pt,Gs,Je.groups),R.near=!1,ts(),Go(R.res.map(e=>e.id))}ce()}function Mr(n,t){R.v=t,Z("vHome").hidden=!0;let e=Z("vSub");e.hidden=!1,e.innerHTML=Xh(n),Z("scroll").scrollTop=0,Z("bList").hidden=!R.list.length,requestAnimationFrame(()=>ns()),_e=!0,ce()}var W0=(n,t,e)=>{let i=Oi(n,t,e),s=n?F.shareT(n):F.shareAll;navigator.share&&$h?navigator.share({title:s,text:s,url:i}).catch(()=>{}):(navigator.clipboard?navigator.clipboard.writeText(i):Promise.reject()).then(()=>cn(F.copied)).catch(()=>window.open(ys(s+`
`+i),"_blank","noopener"))},Sd=(n,t=6)=>{let e=[];for(let i=0;i<n.r.length;i+=2){let s=Q.g.at(n.r[i],n.r[i+1]);e.push([n.r[i],s,n.r[i+1]],[n.r[i],s+t,n.r[i+1]])}return e};function zM(n){let t=n.fr.filter(e=>e[3]).sort((e,i)=>i[3]*1.2+i[0]*.2-e[3]*1.2-e[0]*.2)[0]||n.fr[0];return Math.atan2(t[6],t[7])}function qs(n,t={}){let e=pt[n],i=zM(e)+(t.da??.34),s=q.fit(i,t.p??.86,t.f??30,Sd(e,t.h??3));return s.D*=t.k??(Xt?1.32:1.75),s}function Go(n){if(!n.length)return;let t=n.flatMap(s=>Sd(pt[s],10)),e=q.s,i=q.fit(q.home.a,qi(e.p,.7,.95),q.home.f,t);i.D=Math.max(i.D*1.16,260),i.D>q.home.D*.93&&Object.assign(i,q.home),R.home=i.D>=q.home.D*.93,q.fly(i,{ms:1300})}function is(n=1500){R.home=!0,q.spin=!1,q.fly(q.home,{ms:n})}function es(n,t={}){let e=pt[n];if(!e)return;ei(!1),fe.pl&&fe.hide(),R.pid=n,R.hov=null,Q.pick(n);let i=Gs[n],s=e.st==="A",r=Vs(e),a=e.fr.filter(v=>v[3]),o=tg(e.vid),l=It&&It.best[n]&&(It.best[n].D<330||!o),c=i.g,f=Jf(e,F,R.season),u=e.nb.filter(v=>pt[v]&&pt[v].st==="A"),h=R.list.includes(n),d=Oi(n),p=[[i.corner?F.fCorner:i.two?F.fFront2:F.fFront,i.corner?F.fCornerV(a[0][3],a[1][3]):a.map(v=>`${F.D[v[2]]}\u060C ${F.street(v[3])}`).join("<br>")]];i.corner&&p.push([F.cmp[2],a.map(v=>F.D[v[2]]).join("\u060C ")]),p.push([F.fSun,F.fSunV(Math.round(e.sun[0]),Math.round(e.sun[2]))],[F.fView,F.fViewV(Math.round(e.op/5)*5,F.DN[e.vd])],[F.fWalk,F.fWalkV(e.wk<60?1:Math.max(2,Math.round(e.wk/78)),Ni(Math.round(e.wk/10)*10))],[F.fLevel,i.flat?F.fLevelF:F.fLevelV(Math.round(e.dh),F.DN[e.dn])]),u.length&&p.push([F.fNb,u.map(v=>`<button class="num" data-a="plot" data-id="${v}">${v}</button>`).join("")]),c>=0&&p.push([F.grp+" "+F.gN[c],`<button data-a="group" data-i="${c}">${F.gAv(Je.groups[c].filter(v=>pt[v].st==="A").length,Je.groups[c].length)}</button>`]),Mr(`<div class="peek"><div class="hd"><div><span class="l">${F.plot}</span><div class="big">${n}</div></div><div style="display:flex;gap:8px"><button class="bt sq" data-a="share" data-id="${n}" aria-label="${F.share}">${Ut("share")}</button><button class="bt sq" data-a="home" aria-label="${F.close}">${Ut("x")}</button></div></div>
   <div style="display:flex;align-items:center;gap:12px;margin-top:8px;flex-wrap:wrap"><span class="st ${e.st}">${F[e.st]}</span>${r?`<span class="ar">${r}</span>`:""}</div>
   ${s?`<div class="pc" style="margin-top:4px"><b>${F.from(Ta(e))}</b><small>${F.fromS(Je.price)}</small></div>`:""}
   <div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${ys(s?F.waPlot(n,r,d):F.waRes(n,d))}">${Ut("wa")}${s?F.wa:F.resB}</a><a class="bt sq" href="tel:${bd}" aria-label="${F.call}">${Ut("phone")}</a><a class="bt sq" target="_blank" rel="noopener" href="${Q0(e)}" aria-label="${F.route}">${Ut("route")}</a><button class="bt sq ${h?"on":""}" data-a="save" data-id="${n}" aria-pressed="${h}" aria-label="${h?F.saved:F.save}">${Ut("heart")}</button></div></div>
   <div class="try"><button data-a="stand" data-id="${n}">${Ut("eye")}${F.stand}<small>${ne?Zt.standT:F.standT}</small></button>${s?`<button data-a="build" data-id="${n}">${Ut("house")}${F.build}<small>${F.buildT}</small></button>`:""}${l?`<button data-a="fly" data-id="${n}">${Ut("drone")}${Zt.fromD}<small>${Zt.fromDs}</small></button>`:o?`<button data-a="film">${Ut("play")}${F.film}<small>${Je.vdate[e.vid]?F.filmT(Je.vdate[e.vid]):""}</small></button>`:""}</div>
   <div id="film"></div>
   ${s?`<h2>${F.shape}</h2><div class="fig">${f.svg}</div>${f.ap?`<p class="no">${F.appr}</p>`:""}`:""}
   <h2>${F.facts}</h2><dl class="fx">${p.map(v=>`<div><dt>${v[0]}</dt><dd>${v[1]}</dd></div>`).join("")}</dl>
   <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:18px"><h2 style="margin:0">${F.sunBar}</h2><div class="seg" style="width:150px"><button data-a="season" data-i="0" class="${R.season?"":"on"}">${F.sw}</button><button data-a="season" data-i="1" class="${R.season?"on":""}">${F.ss}</button></div></div><div id="bars">${Yf(e.lit[R.season?2:0])}</div>
   <p class="no">${F.factNote}</p>${s?`<div class="ft"><button class="bt" data-a="card" data-id="${n}">${Ut("photo")}${F.card}</button></div>`:""}<p class="no">${F.off}</p>`,"plot"),q.k>0&&!t.keep&&q.leave(900),R.home=!1,wi("peek"),t.noFly||requestAnimationFrame(()=>{ns(),Ed(n)||q.fly(qs(n),{ms:t.ms??1500})});try{history.replaceState(null,"",Oi(n))}catch{}}var ya=n=>!!(n&&n!=="225"&&k&&k.B&&k.B.pl[n]&&k.B.pl[n].length);function Ed(n,t={}){if(!Ce||!k)return!1;if(R.b0&&!ya(n)&&(R.b0=0),R.v!=="build"&&ya(n)&&(R.b0||k.on&&k.bm&&!(k.tr&&k.tr.out))){let r=R.b0||k.bm,a=!!R.b0;return R.b0=0,k.mode(r,{id:n,stay:!a,best:a,...ne.sat.busy?{still:!0}:{}}),!0}let e=k.on&&k.cur,i=k.J.pl[n];if(!i||!i.length)return!1;let s;if(e&&!e.live){let r=i.find(a=>a[0]===e.i);r&&r[1]>=(t.stay?.2:.5)&&(s=e.i)}return k.plot(n,{...s!==void 0?{i:s}:e?{az:k.a}:{},...ne.sat.busy?{still:!0}:{},...t}),!0}function vr(){fe.pl&&fe.hide(),R.v==="list"&&(R.res=R.q||R.chip?R.keep:null),R.pid=null,R.gid=-1,R.v="home",Q.pick(null),Z("vSub").hidden=!0,Z("vSub").innerHTML="",Z("vHome").hidden=!1,Z("scroll").scrollTop=0,q.k>0&&q.leave(),ts(),wi("peek"),requestAnimationFrame(()=>{ns(),R.res&&R.res.length?Go(R.res.map(n=>n.id)):is()});try{history.replaceState(null,"",Oi())}catch{}ce()}function Td(n){ei(!1),fe.pl&&fe.hide(),R.pid=null,Q.pick(null),R.gid=n;let t=Je.groups[n],e=t.filter(r=>pt[r].st==="A"),i=e.reduce((r,a)=>r+(pt[a].a||0),0),s=F.gN[n];Mr(`<div class="peek"><div class="top2"><button class="bt sq" data-a="home" aria-label="${F.back}">${Ut("back","bk")}</button><h2>${F.grp} ${s}</h2></div><div class="ar">${F.gTot(Ni(i))}</div><p class="no" style="margin:2px 0 0">${F.gAv(e.length,t.length)}. ${F.gPrice}</p><div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${ys(F.gM(s,e.join(F===Qe.ar?"\u060C ":", "),Oi()))}">${Ut("wa")}${F.gB}</a></div></div><p style="margin:16px 0 10px">${F.gUse}</p><div class="rows">${t.filter(r=>pt[r].st!=="S").map(r=>Uh(r)).join("")}</div>`,"group"),wi("peek"),R.home=!1,requestAnimationFrame(()=>{if(ns(),Ce&&k&&k.group(n,t.flatMap(a=>pt[a].r)))return;let r=q.fit(q.home.a,.86,30,e.flatMap(a=>Sd(pt[a],8)));r.D=Math.max(r.D*1.35,190),q.fly(r,{ms:1400})}),ce()}function Pn(){ei(!1),fe.pl&&fe.hide(),R.gid=-1,R.res=null,R.chip="",R.pid="225",Q.pick("225");let n=Je.villa,t=pt[225],e=(i,s,r="")=>`<div><span>${i}${r?` <small>${r}</small>`:""}</span><b>${Ni(s)} ${F.jod}</b></div>`;Mr(`<div class="peek"><div class="top2"><button class="bt sq" data-a="home" aria-label="${F.back}">${Ut("back","bk")}</button><h2>${F.vT}</h2><button class="bt sq" data-a="share" data-id="225" aria-label="${F.share}">${Ut("share")}</button></div><p class="no" style="margin:0 0 4px">${F.vSub}</p><div class="act" style="margin-top:8px"><a class="bt pr" target="_blank" rel="noopener" href="${ys(F.vMsg+`
`+Oi("225"))}">${Ut("wa")}${F.vWa}</a><a class="bt sq" href="tel:${bd}" aria-label="${F.call}">${Ut("phone")}</a><a class="bt sq" target="_blank" rel="noopener" href="${Q0(t)}" aria-label="${F.route}">${Ut("route")}</a></div></div>
   ${It&&It.best[225]?`<div class="try"><button data-a="fly" data-id="225">${Ut("drone")}${Zt.fromD}<small>${Zt.fromDs}</small></button></div>`:""}<div class="prs">${e(F.vSale,n.sale)}${e(F.vYear,n.rent)}${e(F.vMonth,n.rentMonth,F.vDep)}</div><div class="sum"><div><b>${Ni(n.land)}</b><span>${F.vLand}\u060C ${F.m2}</span></div><div><b>${Ni(n.built)}</b><span>${F.vBuilt}\u060C ${F.m2}</span></div><div><b>${n.beds} + ${n.baths}</b><span>${F.vRooms(n.beds,n.baths)}</span></div></div>
   <h2>${F.vAll}</h2><div class="gal">${n.photos.map(i=>`<img src="../${i[0]}" width="${i[1]}" height="${i[2]}" style="aspect-ratio:${i[1]}/${i[2]}" loading="lazy" alt="${F.vT}">`).join("")}</div><h2>${F.vReel}</h2><video class="v" style="aspect-ratio:9/16;max-height:60vh;width:auto;margin:auto" controls playsinline preload="none" poster="../vid/villa.webp" src="../vid/villa.mp4"></video>
   <ul class="li" style="margin-top:18px">${F.vFeat.map(i=>`<li style="grid-template-columns:24px 1fr">${Ut("check")}<span>${i}</span></li>`).join("")}</ul><div class="ft"><a class="bt" target="_blank" rel="noopener" href="${n.listing}">${Ut("link")}${F.vList}</a></div>`,"villa"),q.k>0&&q.leave(900),R.home=!1,wi("peek"),requestAnimationFrame(()=>{ns(),Ed("225")||q.fly(qs("225",{p:.62,h:10,k:Xt?1.5:1.9,da:.45}),{ms:1700})});try{history.replaceState(null,"",Oi("225"))}catch{}ce()}function Ad(){ei(!1);let n=["shield","wifi","trees","school","car","store"];fe.pl&&fe.hide(),R.pid=null,R.gid=-1,Q.pick(null),Mr(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${F.back}">${Ut("back","bk")}</button><h2>${F.more}</h2></div>
  <div class="mk"><button class="bt pr" data-a="tour">${Ut("play")}<span>${F.tour}<small>${F.tourS}</small></span></button><button class="bt" data-a="ar">${Ut("ar")}<span>${F.ar}<small>${F.arS}</small></span></button>${Xt?"":`<a class="bt" href="?tv">${Ut("tv")}<span>${F.tv}<small>${F.tvS}</small></span></a>`}<a class="bt" href="../">${Ut("map")}<span>${F.real}<small>${F.realS}</small></span></a></div>
  <h2>${F.svcT}</h2><ul class="li">${F.svc.map((t,e)=>`<li>${Ut(n[e])}<span>${t[0]}<small>${t[1]}</small></span><span></span></li>`).join("")}</ul>
  <h2>${F.near}</h2><ul class="li pl">${F.nearL.map(t=>`<li><span>${t[0]}</span><b style="font-weight:600;white-space:nowrap">${t[1].replace(/^[\d–]+/,'<span class="num">$&</span>')}</b></li>`).join("")}</ul>
  <h2>${F.contact}</h2><div class="mk"><a class="bt pr" target="_blank" rel="noopener" href="${ys(F.waTop)}">${Ut("wa")}<span class="num">0797 033 330</span></a><a class="bt" href="tel:${bd}">${Ut("phone")}<span>${F.call}</span></a><a class="bt" href="mailto:info@greenland.jo">${Ut("mail")}<span class="num">info@greenland.jo</span></a><a class="bt" target="_blank" rel="noopener" href="${IM}">${Ut("pin")}<span>${F.loc}</span></a></div>
  <h2>${F.how}</h2>${ne?`<p style="margin-bottom:10px">${Zt.how(...ne.J.dates)}</p>`:""}${k&&k.B?`<p style="margin-bottom:10px">${Zt.aiH}</p>`:""}<p>${F.howT}</p><p class="no">${F.off}</p>`,"about"),wi(Xt?"full":"mid"),q.k>0&&q.leave(900),is(1300)}function zh(){ei(!1),fe.pl&&fe.hide(),R.gid=-1;let n=R.list.filter(i=>pt[i]&&pt[i].st!=="S");R.pid=null,Q.pick(null),R.v!=="list"&&(R.keep=R.res),R.res=n.length?n.map(i=>({id:i,s:1,tags:[]})):null;let t=i=>{let s=pt[i],r=s.fr.filter(a=>a[3]);return[Vs(s)||F.R,s.a?`${Ta(s)} ${F.jod}`:F.onReq,r.map(a=>F.D[a[2]]).join("<br>"),r.map(a=>a[3]+" "+F.m).join("<br>"),F.hrs(Math.round(s.sun[0])),F.min(s.wk<60?1:Math.max(2,Math.round(s.wk/78))),s.op+"%"]},e=n.map(t);Mr(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${F.back}">${Ut("back","bk")}</button><h2>${F.listN(n.length)}</h2></div>${n.length?`<div class="cw"><table class="cmp"><thead><tr><th></th>${n.map(i=>`<th scope="col"><button class="num" data-a="plot" data-id="${i}">${i}</button></th>`).join("")}</tr></thead><tbody>${F.cmp.map((i,s)=>`<tr><th scope="row">${i}</th>${e.map(r=>`<td>${r[s]}</td>`).join("")}</tr>`).join("")}<tr><th></th>${n.map(i=>`<td><button data-a="unsave" data-id="${i}" aria-label="${F.del} ${i}">${Ut("trash")}</button></td>`).join("")}</tr></tbody></table></div><div class="ft"><a class="bt pr" target="_blank" rel="noopener" href="${ys(F.listM(n.map(i=>`- ${F.plot} ${i}${pt[i].a?` (${Vs(pt[i])})`:""}: ${Oi(i)}`).join(`
`),""))}">${Ut("wa")}${F.listSend}</a></div><p class="no">${F.factNote}</p>`:`<p>${F.listE}</p>`}`,"list"),wi("mid"),n.length&&Go(n),ce()}var Hh=n=>`b=${n.f}.${Math.round(n.s*100)}.${n.r}.${n.c}.${n.p}.${n.t}`,HM=n=>{let t=(n||"").split(".").map(Number);return t.length===6&&t.every(e=>e>=0)?{f:qi(t[0],1,3),s:qi(t[1]/100,0,1),r:t[2]?1:0,c:qi(t[3],0,3),p:t[4]?1:0,t:t[5]?1:0}:null};function Aa(n,t,e){ei(!1),R.pid=n,t&&(R.o={...t}),Q.pick(n);let i=(s,r,a)=>`<button data-a="opt" data-k="${s}" data-v="${r}" class="${R.o[s]==r?"on":""}">${a}</button>`;Mr(`<div class="peek"><div class="top2"><button class="bt sq" data-a="plot" data-id="${n}" aria-label="${F.back}">${Ut("back","bk")}</button><h2>${F.buildT}\u060C ${F.plot} <span class="num">${n}</span></h2></div>
  <div class="ct"><span class="l">${F.bFl}</span><div class="seg" id="oF">${[1,2,3].map(s=>i("f",s,s)).join("")}</div><label for="oS">${F.bSize}<b id="oV" style="display:block;color:var(--fg);font-weight:600"></b></label><input id="oS" type="range" min="0" max="100" value="${Math.round(R.o.s*100)}"></div><div class="sum" id="sum"></div></div>
  <div class="ct" style="margin-top:16px"><span class="l">${F.bRoof}</span><div class="seg" id="oR">${F.bRoofs.map((s,r)=>i("r",r,s)).join("")}</div><span class="l">${F.bStone}</span><div class="sw" id="oC">${Of.map((s,r)=>`<button data-a="opt" data-k="c" data-v="${r}" class="${R.o.c===r?"on":""}" aria-label="${F.stones[r]}" style="background:rgb(${s.map(a=>Math.round(255*Math.pow(a,1/2.2))).join(",")})"></button>`).join("")}</div><span class="l"></span><div style="display:flex;gap:8px"><button class="bt wd ${R.o.p?"on":""}" data-a="opt" data-k="p" data-v="x">${F.bPool}</button><button class="bt wd ${R.o.t?"on":""}" data-a="opt" data-k="t" data-v="x">${F.bTrees}</button></div></div>
  <div class="ft"><a class="bt pr" id="bW" target="_blank" rel="noopener">${Ut("wa")}${F.bSend}</a><div style="display:flex;gap:8px"><button class="bt wd" data-a="card" data-id="${n}">${Ut("photo")}${F.bShot}</button><button class="bt wd" data-a="stand" data-id="${n}">${Ut("eye")}${F.stand}</button></div>${It&&It.best[n]?`<button class="bt wd" data-a="flyb" data-id="${n}">${Ut("drone")}${Zt.inF}</button>`:""}</div><p class="no">${F.bNote}</p>`,"build"),Z("oS").addEventListener("input",s=>{R.o.s=s.target.value/100,Gh()}),Gh(!0),R.home=!1,wi("peek"),requestAnimationFrame(()=>{ns(),e||Ed(n,{stay:!0,fill:Xt?.8:.52})||q.fly(qs(n,{p:.5,h:9,k:Xt?1.18:1.5,da:.55,f:32}),{ms:1500})})}function Gh(n){let t=R.pid,e=pt[t],i=fe.show(t,e,R.o);if(!i)return;fe.g.traverse(r=>r.layers.enable(3)),Q.dirtyShadow=!0,n&&!R.still?(Bs=0,fe.grow(0)):(Bs=null,fe.grow(1)),Z("sum").innerHTML=Xh(`<div><b class="num">${Ni(i.total)}</b><span>${F.bTotal}\u060C ${F.m2}</span></div><div><b class="num">${Ni(i.garden)}</b><span>${F.bGarden}\u060C ${F.m2}</span></div><div><b class="num">${i.cover}%</b><span>${F.bCover}</span></div>`),Z("oV").textContent=Ni(i.A)+" "+F.m2;let s=Hh(R.o);Z("bW").href=ys(F.bMsg(t,F.bFlN(R.o.f),Ni(i.total),Oi(t,s)));try{history.replaceState(null,"",Oi(t,s))}catch{}_e=!0,ce()}function Rd(n){if(Ce&&k){let l={...qs(n),a:k.on?k.a:q.s.a},c=()=>{R.wasR=!0,Rd(n)};k.on?(Ws(!1),k.leave(l,{ms:900,then:c})):(Ws(!1),c());return}let t=pt[n];R.pid=n;let e=fe.pl&&R.v==="build";R.from=R.v;let i=t.c[0],s=t.c[1],r=Math.atan2(-Math.cos(t.va*Math.PI/180),-Math.sin(t.va*Math.PI/180));if(e){let l=zf(t,R.o).fr,c=Math.min((l.F[3]||12)+1.5,15.5),f=fe.pl.h,u=l.o[0]+f.cu*l.ux,h=l.o[1]+f.cu*l.uz,d=5,p=-1;for(let v of[5,-5,2.5,-2.5,7.5,-7.5]){let g=u-l.vx*c+l.ux*v,m=h-l.vz*c+l.uz*v,b=Math.atan2(u+l.vx*4-g,h+l.vz*4-m),_=9;for(let y=0;y<Q.b.la.length;y++){let S=Q.b.lx[2*y]/39.9-820-g,M=Q.b.lx[2*y+1]/39.9-320-m;if(Math.hypot(S,M)<c+3){let w=Math.abs(Math.atan2(S,M)-b);w>Math.PI&&(w=2*Math.PI-w),_=Math.min(_,w)}}_>p+.12&&(p=_,d=v)}i=u-l.vx*c+l.ux*d,s=h-l.vz*c+l.uz*d,r=Math.atan2(i-(u+l.vx*4),s-(h+l.vz*4))}R.eye=e?0:1;let a=e?1.7:+F.eyeH[1];Q.farM.visible=!Ce,q.stand(i,s,a,r),e&&(q.st.p=.1,q.st.f=70);let o=typeof DeviceOrientationEvent<"u"&&$h;Z("stand").innerHTML=`<div class="tp"><div class="tt"><span>${F.standOn(n)}</span><span id="hd"></span></div><button class="bt" data-a="leave">${F.exit}</button></div><div class="bm"><span class="hn">${F.look}</span><div class="seg" id="eyes">${F.eye.map((l,c)=>`<button data-a="eye" data-i="${c}" class="${R.eye===c?"on":""}">${l}</button>`).join("")}</div>${o?`<button class="bt" data-a="gyro">${Ut("device")}${F.turnOn}</button>`:""}</div>`,kh=Z("hd"),Z("stand").hidden=!1,He.classList.add("standing"),Z("sunbar").classList.remove("off"),ce()}var Bo=null;function GM(){let n=()=>{let e=null;Bo=i=>{if(i.alpha==null||!q.st)return;e||(e={al:i.alpha,a:q.st.a});let s=i.alpha-e.al;s=(s+540)%360-180,q.st.a=e.a+s*Math.PI/180,q.st.p=qi((i.beta-90)*Math.PI/180,-1.1,1),q.apply(),_e=!0,ce()},addEventListener("deviceorientation",Bo)},t=DeviceOrientationEvent;t.requestPermission?t.requestPermission().then(e=>e==="granted"&&n()).catch(()=>{}):n()}function Cd(){Bo&&(removeEventListener("deviceorientation",Bo),Bo=null),He.classList.remove("standing"),Z("stand").hidden=!0,kh=null,q.leave(),_a(),ce()}function VM(){if(!R.wasR)return;R.wasR=!1;let n=R.pid;setTimeout(()=>{!Ce&&k&&q.k===0&&(n&&pt[n]&&R.v!=="home"?Wh(n,{stay:!0}):Qh(!0,!0))},60)}var q0=()=>Zt.ai;async function sg(n){let t=pt[n],e=1080,i=1350,s=880,r=document.createElement("canvas");r.width=e,r.height=i;let a=r.getContext("2d"),o={...q.s},l={...q.in},c={...q.ins},f=Q.w,u=Q.h,h=R.v==="build",d=Et.uLab.value,p=q.k,v=Ce&&k&&k.J.pl[n]&&k.J.pl[n].length?await k.shot(n,e,s,h,a,()=>Md(1)):!1,g=v==="built";v||(q.in={l:0,r:0,t:0,b:0},q.ins={...q.in},q.k=0,Q.resize(e,s,1),Object.assign(q.s,qs(n,h?{p:.46,h:9,k:1.02,da:.55,f:32}:{p:.66,h:4,k:1.55})),q.apply(),Et.uLab.value=h?0:1,Q.render(),a.drawImage(Z("c"),0,0,e,s),Et.uLab.value=d,q.in=l,q.ins=c,q.k=p,Object.assign(q.s,o),Q.resize(f,u,xs),q.apply()),_e=!0,ce();let m=F===Qe.ar,b=m?e-60:60,_=m?"right":"left",y=(L,C)=>`${C} ${L}px "Lexend Variable","Readex Pro Variable",sans-serif`;if(g){a.font=y(28,600),a.direction=m?"rtl":"ltr",a.textAlign="center",a.textBaseline="alphabetic";let L=a.measureText(q0()).width+44,C=m?e-L-28:28;a.fillStyle="rgba(16,38,27,.88)",a.fillRect(C,s-86,L,58),a.fillStyle="#fff",a.fillText(q0(),C+L/2,s-47)}a.fillStyle="#fff",a.fillRect(0,s,e,i-s),a.fillStyle="#00874b",a.fillRect(0,s,e,10),a.direction=m?"rtl":"ltr",a.textAlign=_,a.textBaseline="alphabetic",a.fillStyle="#52675c",a.font=y(34,500),a.fillText(F.plot,b,s+66),a.fillStyle="#10261b",a.font=y(146,300),a.fillText(n,b+(m?6:-6),s+196),a.font=y(50,600),a.fillText(h&&fe.pl?`${F.bFlN(R.o.f)}\u060C ${Ni(fe.pl.total)} ${F.m2}`.replace("\u060C",m?"\u060C":","):Vs(t),b,s+268),a.font=y(38,500),a.fillText(F.from(Ta(t)),b,s+324),a.font=y(34,600),a.fillText(m?"\u0648\u0627\u062A\u0633\u0627\u0628 \u20660797 033 330\u2069":"WhatsApp 0797 033 330",b,s+380),a.fillStyle="#52675c",a.font=y(22,400);{let L=e-120-300,C="",P=s+418;for(let N of(h?F.bNote.split(/[.]/)[0]+". ":"").concat(F.cardFoot).split(" "))C&&a.measureText(C+" "+N).width>L?(a.fillText(C,b,P),C=N,P+=30):C=C?C+" "+N:N;a.fillText(C,b,P)}let S=230,M=m?70:e-70-S;D0(a,Oi(n,h?Hh(R.o):"",g?"built="+k.bm:""),M,s+66,S),await new Promise(L=>{let C=new Image;C.onload=()=>{a.fillStyle="#00874b",a.fillRect(M,s+316,S,108),a.drawImage(C,M+(S-178)/2,s+329,178,82),L()},C.onerror=L,C.src="../logo-white.svg"});let x=r.toDataURL("image/jpeg",.9),w=await(await fetch(x)).blob(),I=new File([w],`greenland-${n}.jpg`,{type:"image/jpeg"}),A=navigator.canShare&&navigator.canShare({files:[I]})&&$h;ag(`<div class="top2"><h2>${F.cardT}</h2><button class="bt sq" data-a="mx" aria-label="${F.close}">${Ut("x")}</button></div><img class="cd" src="${x}" alt="${F.cardT} ${n}"><div class="act">${A?`<button class="bt pr" id="cS">${Ut("send")}${F.cardShare}</button>`:""}<a class="bt ${A?"":"pr"}" download="greenland-${n}.jpg" href="${x}">${Ut("dl")}${F.cardGet}</a></div>`),A&&(Z("cS").onclick=()=>navigator.share({files:[I],text:F.shareT(n)}).catch(()=>{}))}function rg(n){let t=navigator.userAgent,e=/iPhone|iPad|iPod/.test(t)||/Macintosh/.test(t)&&navigator.maxTouchPoints>1,i=/Android/.test(t),s=!!(n&&n.dataset),r="greenland.usdz#allowsContentScaling=1",a=`intent://arvr.google.com/scene-viewer/1.0?file=${encodeURIComponent(Nh+"greenland.glb")}&mode=ar_preferred&title=GreenLand#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(Nh)};end;`;if(s&&e){let l=document.createElement("a");l.rel="ar",l.href=r,l.append(document.createElement("img")),l.click();return}if(s&&i){location.href=a;return}let o=`<img src="ar.jpg" width="960" height="370" alt="${F.ar}" style="display:block;width:100%;height:auto">`;ag(`<div class="top2"><h2>${F.ar}</h2><button class="bt sq" data-a="mx" aria-label="${F.close}">${Ut("x")}</button></div>${e?`<a rel="ar" href="${r}" style="display:block;border:1.5px solid var(--ln)">${o}</a><p style="margin-top:12px">${F.arTap}</p>`:i?`${o}<div class="act"><a class="bt pr" href="${Z0(a)}">${Ut("ar")}${F.arGo}</a></div>`:`${o}<p style="margin-top:12px">${F.arQ}</p>${Zf(Nh+"?ar")}<p class="no" style="margin:0">${F.arI}</p>`}`)}var Zn=(n,t)=>new Promise(e=>{let i=0,s=t.tick;t.tick=r=>{i+=r*1e3,(i>=n||t.off)&&(t.tick=null,e())}}),dd=(n,t)=>new Promise(e=>q.fly(n,{ms:t,then:e}));function zs(n){let t=Z("cap");if(!n){t.hidden=!0;return}t.hidden=!1,t.innerHTML=`<p>${n}</p><br><button class="bt" data-a="stop">${Ut("stop")}${F.stop}</button>`,R.tv&&t.querySelector("button").remove()}async function Pd(n){let t=Ue={off:!1};fe.pl&&fe.hide(),R.pid=null,Q.pick(null),R.res=null,R.gid=-1,R.v="home",Z("vSub").hidden=!0,Z("vHome").hidden=!1,ei(!1),He.classList.add("tour");let e={...q.in};q.in={l:0,r:0,t:0,b:0},R.live=!1,R.day=0;let i=F.cap,s=()=>!t.off,r=R.h,a={...q.home},o=async(c,f,u,h,d,p)=>{s()&&(zs(c),h!=null&&Bh(h,d),await dd(f,u),s()&&(q.spin=!0,await Zn(p,t),q.spin=!1))};ce(),$i(6.9);let l=Oo(-520,-32,.42,.6,230);if(await o(i[0],{...a,D:a.D*.8,a:a.a-.5,p:.4},10,8.6,5200,5e3),Ce&&k){let c=async(f,u,h,d,p)=>{if(s()&&(zs(f),!(!await u()||!s())&&(await k.done(),!!s())))return k.drift(h,p||d+900),await Zn(d,t),s()};if(await c(i[1],()=>k.ground(-330,30,{zoom:1.02}),1.16,4600),await c(i[2],()=>k.ground(-520,-32,{reach:90,zoom:1.02}),1.18,4600),s()&&(R.pid="225",R.v="villa",Q.pick("225")),await c(i[3],()=>k.plot("225",{fill:.36}),1.25,5200),s()&&(R.pid=null,R.v="home",Q.pick(null)),s()&&(R.res=yr().map(f=>({id:f,s:1,tags:[]}))),await o(i[4],Oo(330,30,-.35,.8,820),2400,15,1200,3400),R.res=null,k.B){s()&&(R.pid="406",R.v="plot",Q.pick("406")),await c(Zt.home,()=>k.mode(1,{id:"406",best:!0}),1.12,6600),s()&&(R.pid=null,R.v="home",Q.pick(null));let f=k.B.all[0][0],u=k.P[f].b.c;await c(Zt.capB,()=>k.mode(1,{id:null,all:1,i:f,F:k.F(u[0],u[1]),zoom:1.02}),1.13,8800,15600)&&(zs(Zt.capE),k.dusk(),await Zn(6e3,t))}else s()&&(R.pid="408",R.v="build",Q.pick("408"),fe.show("408",pt[408],{...Bf})&&fe.g.traverse(u=>u.layers.enable(3)),fe.grow(1),Q.dirtyShadow=!0),await c(Zt.home,()=>k.plot("408",{fill:.42}),1.22,5200),s()&&(fe.hide(),R.pid=null,R.v="home",Q.pick(null))}else if(await o(i[1],Oo(-330,30,-.55,.42,420),4200,10,3800,2200),await o(i[2],l,3200,11.5,3e3,3e3),s()&&(R.pid="225",R.v="villa",Q.pick("225")),await o(i[3],qs("225",{p:.5,h:9,k:2.1,da:.5}),3400,13,3e3,3e3),s()&&(R.pid=null,R.v="home",Q.pick(null)),s()&&(R.res=yr().map(c=>({id:c,s:1,tags:[]}))),await o(i[4],Oo(330,30,-.35,.62,820),3600,15,3200,3e3),R.res=null,s()){zs(i[5]);let c=pt[408];Q.farM.visible=!Ce,q.stand(c.c[0],c.c[1],8.4,Math.atan2(-Math.cos(c.va*Math.PI/180),-Math.sin(c.va*Math.PI/180)),2600),Bh(16.9,4200),await Zn(2700,t);let f=q.st&&q.st.a,u=0;for(;s()&&u<3600;)await Zn(33,t),u+=33,q.st&&(q.st.a=f+u/3600*.8,q.apply(),_e=!0);q.leave(2400),await Zn(700,t)}await o(i[6],{...a,D:a.D*.92,p:.7},3600,19.3,6200,4200),He.classList.remove("tour"),zs(null),q.in=e,q.spin=!1,Ue===t&&(Ue=null),R.res=null,n||(R.live=!0,$i(Vo()),is())}var Oo=(n,t,e,i,s)=>({x:n,z:t,a:e,p:i,D:s*(Xt?1.5:1),f:30});function Id(){if(!Ue)return;Ue.off=!0,q.tw=null,Ui=null;let n=Ue.tick;n&&n(0),q.k>0&&q.leave(600),fe.pl&&fe.hide(),Ue=null,R.pid=null,R.v="home",Q.pick(null),R.res=null,He.classList.remove("tour"),zs(null),Ma(),$i(Vo()),is()}async function WM(){He.classList.add("tour","tv");let n=document.createElement("div");n.id="tv";let t=document.createElement("div");t.id="tvL",t.innerHTML='<i class="lg"></i>',document.body.append(n,t);let e=r=>{let a=pt[r],o=a.fr.filter(l=>l[3]);n.innerHTML=Xh(`<div class="k"><div class="big num">${r}</div></div><div class="k gr"><p>${Vs(a)}\u060C ${F.from(Ta(a))}</p><p class="m">${(Gs[r].corner?[F.fCornerV(o[0][3],o[1][3])]:o.map(l=>F.D[l[2]]+"\u060C "+F.street(l[3]))).join("\u060C ")}</p><p class="m">${F.wa} <span class="num">0797 033 330</span></p></div><div class="k q">${Zf(Oi(r),"")}<span>${F.scan}</span></div>`),n.hidden=!1},i=0,s=async()=>{if(!It)return;let r=Ue={off:!1},a=i++%It.J.c.length;He.classList.add("tour"),Sa(a,0),zs((F===Qe.ar?It.J.c[a].ar:It.J.c[a].en)+(F===Qe.ar?"\u060C ":", ")+Zt.shot(It.J.date));let o=0;for(;!It.end&&o<45e3;)await Zn(200,r),o+=200;zs(null),Ea(!0),R.pid=null,R.v="home",q.in={l:0,r:0,t:0,b:0},await dd(q.home,1800),Ue=null};for(;;){n.hidden=!0,await Pd(!0),await s(),He.classList.add("tour"),q.in={l:0,r:0,t:0,b:Q.h*.24};let r=8;for(let a of yr().sort((o,l)=>pt[o].a-pt[l].a)){if(!pt[a]||pt[a].st!=="A")continue;let o=Ue={off:!1};if(R.pid=a,R.v="plot",Q.pick(a),e(a),r=r>19.4?8:r+.55,Ce&&k&&k.J.pl[a]){let l=ya(a)?k.ringB(a,1)[0].i:void 0;await k.plot(a,l===void 0?{az:k.on?k.a:void 0}:{i:l})&&(await k.done(),k.drift(1.14,7600)),await Zn(l===void 0?6800:4200,o),l!==void 0&&!o.off&&await k.mode(1,{id:a,i:l})&&(Wo(),qh(),await k.done(),await Zn(6400,o));continue}Bh(r,2600),await dd(qs(a,{p:.72,k:1.5}),2800),q.spin=!0,await Zn(6200,o),q.spin=!1}R.pid=null,R.v="home",Q.pick(null),Ue=null}}function ag(n){Z("modal").innerHTML=`<div class="bx1" role="dialog" aria-modal="true">${n}</div>`,Z("modal").hidden=!1;let t=Z("modal").querySelector("button");t&&t.focus()}function cn(n){let t=Z("toast");t.textContent=n,t.classList.add("on"),clearTimeout(cn.t),cn.t=setTimeout(()=>t.classList.remove("on"),2600)}function ei(n){R.hero=n,Z("hero").classList.toggle("off",!n),_e=!0,q&&Kh()}function ns(){if(!Xt){Qn=0;return}let n=Z("vSub").hidden?null:Z("vSub").querySelector(".peek"),t=innerHeight,e=Z("scroll").scrollTop,i=0;if(n)i=n.offsetHeight+24+16;else if(Z("vSub").hidden){let s=Z("vHome").querySelector(".cnt");i=s?s.offsetTop+s.offsetHeight+24-Z("vHome").offsetTop+2:200}else i=t*.5;Qi={peek:Math.min(Math.round(i),t*.62),mid:Math.round(t*.6),full:t-64},Qi.mid<Qi.peek+60&&(Qi.mid=Math.min(Qi.full,Qi.peek+140)),Vh()}function Vh(){if(!Xt)return;Qn=Qi[Cn]||200;let n=Z("panel");n.dataset.s=Cn,n.style.setProperty("--vis",Qn+"px"),He.style.setProperty("--pk",Qn+"px"),q.in={l:0,r:0,t:58,b:Cn==="full"?Qi.mid:Qn+(og()?70:0)},_a(),ce()}function wi(n){Cn=n,n==="peek"&&(Z("scroll").scrollTop=0),Xt&&Vh()}var og=()=>!(k&&k.on)&&(!Xt||Cn==="peek"&&["home","plot","build","villa","group"].includes(R.v));function _a(){Z("sunbar").classList.toggle("off",!(og()||He.classList.contains("standing")))}var qM=()=>{let n=[[-600,-60],[-440,-60],[-520,20]];for(let t in pt)if(pt[t].st!=="S"&&pt[t].st!=="U"||t==="225")for(let e=0,i=pt[t].r;e<i.length;e+=2)n.push([i[e],i[e+1]]);return n},lg=[],cg=(n,t)=>lg.some(e=>n+46>e.left&&n-46<e.right&&t-24>e.top&&t-66<e.bottom);function $M(n,t){let e=q.s,i=q.ins,s=q.ext,r=Q.cam,a=0;q.s={...e,...n},q.ins={...t},q.ext=null,q.apply();for(let[o,l,c]of[[...pt[225].c,15],[-520,-35,13]]){let f=r.projectionMatrix.elements,u=r.matrixWorldInverse.elements,h=Q.g.at(o,l)+c,d=u[0]*o+u[4]*h+u[8]*l+u[12],p=u[1]*o+u[5]*h+u[9]*l+u[13],v=-(u[2]*o+u[6]*h+u[10]*l+u[14]),g=((f[0]*d-f[8]*v)/v*.5+.5)*Q.w,m=(.5-(f[5]*p-f[9]*v)/v*.5)*Q.h;(g<50||g>Q.w-50||m<70||cg(g,m))&&a++}return q.s=e,q.ins=i,q.ext=s,q.apply(),1+.3*a}function hg(){lg=["tools","logo","bMenu","bLang"].map(i=>Z(i).getBoundingClientRect()).filter(i=>i.width);let n=q.in,t=F.dir==="rtl",e=q.pts?Xt?[Q.w*.1,Q.w*.05,58]:[150,30,84]:[0,0,0];q.in={l:n.l+e[t?0:1],r:n.r+e[t?1:0],t:n.t+e[2],b:Xt&&Cn!=="peek"?Qi.peek+70:n.b},q.cost=q.pts?i=>$M(i,n):null,q.setHome(),q.in=n}function Ma(n){let t=innerWidth,e=innerHeight;Xt=t<900,Z("panel").style.transform="",(n||!xs)&&(xs=Math.min(devicePixelRatio||1,Xt?1.75:2)),Q.resize(t,e,xs);let s=F.dir==="rtl"?"r":"l";q.in={l:0,r:0,t:Xt?58:20,b:Xt?200:110},R.tv?q.in={l:0,r:0,t:30,b:70}:Xt||(q.in[s]=410),Xt?ns():(He.style.setProperty("--pk","0px"),_a()),n&&(q.ins={...q.in}),Ce&&(q.minD=Dd()),fd="",hg(),R.home&&!n&&!ki&&(Object.assign(q.s,q.home),q.apply()),_e=!0}function XM(){let n=Z("grab"),t=Z("panel"),e=0,i=0,s=!1,r=0,a=0,o=0,l=0,c=h=>{Xt&&(h.currentTarget===t&&(Cn!=="peek"||h.target.closest("input,select,.chips,#grab"))||(s=!0,r=0,e=a=h.clientY,i=Qn,o=0,l=h.timeStamp))},f=h=>{if(!s)return;let d=e-h.clientY;if(r=Math.max(r,Math.abs(d)),r>6){t.classList.add("drag"),o=(a-h.clientY)/Math.max(1,h.timeStamp-l);let p=qi(i+d,120,Qi.full);t.style.setProperty("--vis",p+"px"),Qn=p}a=h.clientY,l=h.timeStamp},u=h=>{if(!s)return;if(s=!1,t.classList.remove("drag"),r<=6){(h.currentTarget===n||h.target.closest("#grab"))&&wi(Cn==="peek"?"mid":Cn==="mid"?"full":"peek");return}ug=performance.now();let d=["peek","mid","full"],p="peek",v=Qn+o*170;for(let g of d)Math.abs(Qi[g]-v)<Math.abs(Qi[p]-v)&&(p=g);wi(p)};n.addEventListener("pointerdown",h=>{n.setPointerCapture(h.pointerId),c(h)}),n.addEventListener("pointermove",f),n.addEventListener("pointerup",u),n.addEventListener("pointercancel",u),t.addEventListener("pointerdown",c),addEventListener("pointermove",h=>s&&f(h)),addEventListener("pointerup",h=>s&&u({currentTarget:t,target:h.target,timeStamp:h.timeStamp}))}var ug=0,fg=window.SpeechRecognition||window.webkitSpeechRecognition,Rn=null;function jM(){if(Rn){Rn.stop();return}try{Rn=new fg}catch{return}Rn.lang=F===Qe.ar?"ar-JO":"en-US",Rn.interimResults=!0;let n=Z("mic"),t=Z("q");n.classList.add("rec"),t.placeholder=F.hear,Rn.onresult=e=>{let i=[...e.results].map(s=>s[0].transcript).join(" ");t.value=i,R.chip="",Yh(i,{noFly:!e.results[e.results.length-1].isFinal})},Rn.onend=()=>{Rn=null,n.classList.remove("rec"),t.placeholder=F.ask},Rn.onerror=e=>{/no-speech|aborted/.test(e.error||"")||cn(F.micErr)};try{Rn.start()}catch{Rn.onend(),cn(F.micErr)}}function Ld(n){F=Qe[n],Zt=pg[n],He.lang=n,He.dir=F.dir,xr.set("lang",n),document.title=F.title,document.querySelectorAll("[data-t]").forEach(t=>t.textContent=F[t.dataset.t]),Z("bLang").textContent=F.otherL,Z("bLang").setAttribute("aria-label",F.other),Z("bMenu").innerHTML=Ut("menu"),Z("bMenu").setAttribute("aria-label",F.menu),Z("bN").innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l5.6 17.2L12 16z" fill="currentColor"/><path d="M12 2.5L6.4 19.7 12 16z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',Z("bN").setAttribute("aria-label",F.north2),Z("bHome").innerHTML=Ut("fit"),Z("bHome").setAttribute("aria-label",F.home),Z("bList").innerHTML=Ut("heart"),Z("bList").setAttribute("aria-label",F.list),Z("c").setAttribute("aria-label",F.h1)}function KM(){let n=F===Qe.ar?"en":"ar";Ld(n),wd(),qo(),Q.compass(F===Qe.ar?["\u0634","\u0642","\u062C","\u063A"]:["N","E","S","W"]),ig(),_d(),Ma(),Wo(),qh();let t=R.v,e=R.pid,i=R.gid;t==="plot"?es(e,{noFly:!0}):t==="build"?Aa(e):t==="villa"?Pn():t==="group"?Td(i):t==="about"?Ad():t==="list"?zh():(ns(),is(600))}var wa={pl:()=>k.turn(-1),pr:()=>k.turn(1),bm:n=>{let t=+n.dataset.m;!k||!k.on||t===k.bm||(t&&fe.pl&&fe.hide(),k.mode(t).then(()=>Wo()),_e=!0,ce())},bp:n=>es(n.dataset.id),future:()=>vd(1),real:()=>Qh(!Ce),fly:n=>nw(n.dataset.id),flyb:n=>{let t=n.dataset.id,e=It.best[t];e&&Sa(e.i,e.t,t,!0)},flights:iw,flight:n=>Sa(+n.dataset.i,0),fx:Ea,fp:()=>{It.end?(It.seek(0),It.play()):It.want?It.pause():It.play(),Hs(!0)},fr:n=>{It.rate=It.rate>=2?1:It.rate+.5,It.v.playbackRate=It.rate,Hs(!0)},fw:rw,fc:()=>{Z("fcard").hidden=!0,R.pid=R.fh||null,R.fh&&(R.v="build"),Q.pick(R.pid),It.play(),Hs(!0)},fd:n=>{let t=n.dataset.id;Ea(!0),t==="225"?Pn():es(t)},lang:KM,about:()=>R.v==="about"?vr():Ad(),home:()=>{if(k&&k.on&&k.bm&&R.v==="plot"&&!k.tr){vd(k.bm,{i:k.cur.b&&k.B.all.some(n=>n[0]===k.cur.i)?k.cur.i:void 0});return}vr()},villa:Pn,plot:n=>es(n.dataset.id),group:n=>Td(+n.dataset.i),chip:n=>BM(n.dataset.c),qx:()=>{R.q="",R.chip="",Z("q").value="",R.res=null,R.near=!1,R.crit=null,ts(),is()},mic:jM,fit:()=>{R.v!=="home"?vr():is()},north:()=>{q.spin=!1;let n=34.4*Math.PI/180;if(k&&k.on){let t=k.ring.map(e=>[Math.cos(k.az(k.P[e.i],k.foc)-n),e.i]).sort((e,i)=>i[0]-e[0])[0];if(t&&k.cur&&t[1]!==k.cur.i){let e=k.id&&pt[k.id];k.open(t[1],k.foc,{ring:k.ring,box:e?k.box(k.P[t[1]],e.r,2):null})}return}if(q.turning()){let t=q.whole(n);q.fly(t,{ms:1100})}else q.fly({a:n},{ms:900,flat:!0})},list:zh,share:n=>W0(n.dataset.id,R.v==="build"?Hh(R.o):"",R.v==="plot"&&k&&k.on&&k.bm?"built="+k.bm:""),fs:()=>W0(R.pid,R.fh&&R.v==="build"?Hh(R.o):"",R.pid?"fly=1":"fly="+It.J.c[It.i].id),save:n=>{let t=n.dataset.id,e=R.list.indexOf(t);e<0?R.list.push(t):R.list.splice(e,1),xr.set("list",R.list.join(","));let i=e<0;n.classList.toggle("on",i),n.setAttribute("aria-pressed",i),n.setAttribute("aria-label",i?F.saved:F.save),Z("bList").hidden=!R.list.length,i&&cn(F.listN(R.list.length))},unsave:n=>{R.list=R.list.filter(t=>t!==n.dataset.id),xr.set("list",R.list.join(",")),zh()},stand:n=>Rd(n.dataset.id),leave:Cd,eye:n=>{R.eye=+n.dataset.i,q.st.te=+F.eyeH[R.eye],Z("eyes").querySelectorAll("button").forEach((t,e)=>t.classList.toggle("on",e===R.eye)),ce()},gyro:n=>{GM(),n.remove()},build:n=>Aa(n.dataset.id),opt:n=>{let t=n.dataset.k,e=n.dataset.v;e==="x"?(R.o[t]=R.o[t]?0:1,n.classList.toggle("on",!!R.o[t])):(R.o[t]=+e,n.parentNode.querySelectorAll("button").forEach(i=>i.classList.toggle("on",i===n))),Gh(t==="f")},film:()=>{let n=pt[R.pid],t=Z("film");if(t.innerHTML){t.innerHTML="";return}t.innerHTML=`<video class="v" style="margin-top:12px" controls autoplay muted loop playsinline poster="../vid/${n.vid}.webp" src="../vid/${n.vid}.mp4"></video><p class="no" style="margin-top:6px">${F.filmNote}</p>`,Xt&&wi("mid"),setTimeout(()=>t.scrollIntoView({block:"nearest",behavior:R.still?"auto":"smooth"}),250)},season:n=>{R.season=+n.dataset.i;let t=pt[R.pid];Z("bars").innerHTML=Yf(t.lit[R.season?2:0]),n.parentNode.querySelectorAll("button").forEach(i=>i.classList.toggle("on",i===n));let e=Z("vSub").querySelector(".fig");e&&(e.innerHTML=Jf(t,F,R.season).svg)},day:n=>{R.day=+n.dataset.i,_d(),$i(R.h),ce()},card:n=>sg(n.dataset.id),mx:()=>{Z("modal").hidden=!0,Z("modal").innerHTML=""},ar:rg,tour:()=>{vr(),Pd()},stop:Id,park:()=>{ei(!1),R.home=!1,Ce&&k&&k.ground(-520,-32,{reach:90})||q.fly(Oo(-520,-32,.3,.66,250),{ms:1500}),cn(F.park+(F===Qe.ar?"\u060C ":", ")+F.parkS)}};document.addEventListener("click",n=>{if(performance.now()-ug<60){n.preventDefault();return}let t=n.target.closest("[data-a]");if(t){let e=wa[t.dataset.a];e&&(t.tagName!=="A"&&n.preventDefault(),e(t))}else n.target===Z("modal")&&wa.mx()});addEventListener("keydown",n=>{if(It&&It.on&&n.key===" "&&(n.preventDefault(),wa.fp()),n.key==="Escape"){if(It&&It.on){Ea();return}Z("modal").hidden?Ue&&!R.tv?Id():He.classList.contains("standing")?Cd():R.v!=="home"&&vr():wa.mx()}});function Vo(){let n=Nf().h,[t,e]=ua(...jh());return n>t+.5&&n<e-.4?n:e-2}var $0=(n,t)=>{let e=k&&k.on&&k.bm?k.houseAt(n,t):null;return e&&pt[e].st!=="S"?e:dg(n,t)},dg=(n,t)=>{let e=q.hit(n,t);if(!e)return null;for(let i of Q.tid){let s=pt[i];if(s.st!=="S"&&Wn(s.r,e[0],e[1]))return i}if(Wn(pt[225].r,e[0],e[1]))return"225";for(let i in pt)if(Wn(pt[i].r,e[0],e[1]))return i;return e};function JM(n){let t=Z("vHome").querySelector(".row.hi");if(t&&t.classList.remove("hi"),n){let e=Z("vHome").querySelector(`.row[data-id="${n}"]`);e&&e.classList.add("hi")}}async function pd(){let n=Wi.get("lang")||xr.get("lang")||"ar";Ld(Qe[n]?n:"ar"),Z("ldT").textContent=F.load,R.list=(xr.get("list")||"").split(",").filter(s=>/^\d{3}$/.test(s));let t=document.querySelector(".br b");t.style.width="18%",Wi.get("view")!=="draw"&&rd();let e=fetch("../plots-status.json?"+Date.now(),{cache:"no-store"}).then(s=>s.ok?s.json():null).catch(()=>null);Je=await fetch("model.json"+Ho).then(s=>s.json()),pt=Je.plots,t.style.width="34%",K0(await e),Gs={};for(let s in pt)Gs[s]=b0(s,pt[s],Je.groups);Xt=innerWidth<900,R.tv&&He.classList.add("tour","tv");let i=Xt||navigator.deviceMemory&&navigator.deviceMemory<4;Q=new fh(Z("c"),{hi:!i}),await Promise.all([Q.load("",Je,Ho),document.fonts.load('600 40px "Lexend Variable"'),document.fonts.load('500 40px "Readex Pro Variable"',"\u0634\u0645\u0627\u0644")]),t.style.width="82%",fe=new gh(Q),xd=Q.tid.map(s=>[0,pt[s].st==="A"?1:0,0,0]),q=new ph(Q,Z("c"),{still:R.still,move:()=>{_e=!0,Kh()},wake:ce,touch:()=>{ki&&br(),ei(!1),R.home=!1,!gd&&Ce&&k&&!k.on&&!ln&&R.v==="home"&&(gd=!0,setTimeout(()=>{!k.on&&R.v==="home"&&cn(Zt.hint)},900)),Z("sunbar").classList.remove("open"),Xt&&Cn!=="peek"&&!He.classList.contains("standing")&&wi("peek")},dbl:()=>{clearTimeout(cd)},lock:()=>!!Ue,look:(s,r,a,o,l)=>{!k||!k.on||(!a&&l&&(k.vel=[0,0]),k.drag(s,r,a,o),_e=!0,ce())},zoom:(s,r,a)=>{k&&k.on&&k.zoom(s,r,a)},tapZoom:(s,r)=>{k&&k.on&&k.tapZoom(s,r)},deep:(s,r)=>{if(!Ce||!k||k.on||ln||It&&It.on)return!1;let a=q.hit(s,r);return!!(a&&k.ground(a[0],a[1],{az:q.s.a,wide:!0}))},key:s=>{if(!k||!k.on)return;let r=s.key;if(!(!k.cur||k.cur.live)){if(r==="ArrowLeft")k.turn(-1);else if(r==="ArrowRight")k.turn(1);else if(r==="+"||r==="=")k.tapZoom(Q.w/2,Q.h/2);else if(r==="-")k.h.up();else return;s.preventDefault(),ce()}},stand:s=>{Q.farM.visible=s>.02&&!Ce,Et.uFogK.value=Ce?0:s,Q.tableMesh.visible=Q.compG.visible=s<.5&&!Ce,s===0&&(_a(),VM())},hover:(s,r,a)=>{if(a==="touch"||Ue||q.k>0||ki||k&&k.on&&(k.tr||k.cur.live))return;let o=performance.now();if(o-(j0||0)<45)return;j0=o;let l=$0(s,r),c=typeof l=="string"&&pt[l].st!=="U"&&R.pid!==l?l:null;Z("c").classList.toggle("hov",!!c||l==="225"),R.hov!==c&&(R.hov=c,JM(c),ce())},tap:(s,r)=>{if(It&&It.on){sw(s,r);return}if(q.k>0||k&&k.tr)return;clearTimeout(cd);let a=$0(s,r);cd=setTimeout(()=>{if(typeof a=="string")a==="225"?Pn():pt[a].st!=="U"&&es(a);else if(a)if(Q.b?aw(a):null)cn(F.naT);else if(Ce&&k&&!k.on&&!ln&&R.v==="home"){let l=q.hit(s,r);l&&k.ground(l[0],l[1],{az:q.s.a,wide:!0})}else Xt&&!(k&&k.on)&&R.v!=="home"&&R.v!=="build"&&vr()},$h?230:0)}}),ig(),wd(),Q.compass(F===Qe.ar?["\u0634","\u0642","\u062C","\u063A"]:["N","E","S","W"]),DM(),XM(),Z("bList").hidden=!R.list.length,Ma(!0),Object.assign(q.s,q.home),R.h=Vo(),_d(),$i(R.h),q.apply(),Md(1),Q.render(),t.style.width="90%",document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{ns(),_e=!0,ce()}),await Promise.race([new Promise(s=>QM(s)),new Promise(s=>setTimeout(s,Xt?8e3:7e3))]),t.style.width="100%",setTimeout(ow,120),addEventListener("resize",()=>{clearTimeout(pd.r),pd.r=setTimeout(()=>{Ma(),ce()},120)}),document.addEventListener("visibilitychange",()=>{document.hidden||ce()}),setInterval(async()=>{if(document.hidden)return;let s=await fetch("../plots-status.json?"+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.json():null).catch(()=>null);K0(s)&&(R.v==="home"&&ts(),ce()),R.live&&!Ui&&!Ue&&!md&&R.day===0&&$i(Vo())},6e4),Z("c").addEventListener("webglcontextlost",s=>{s.preventDefault(),setTimeout(()=>location.reload(),400)}),window.GL={RU:ti,get RL(){return ne},get FL(){return It},get PH(){return k},get tour(){return Ue},setReal:Qh,W:Q,cam:q,S:R,A:wa,U:Et,V:fe,plotV:es,villaV:Pn,groupV:Td,buildV:Aa,standV:Rd,aboutV:Ad,listV:zh,ask:Yh,setSun:$i,runTour:Pd,stopTour:Id,card:sg,setSheet:wi,frame:Jh,get P(){return pt},get J(){return Je}}}var pg={ar:{inF:"\u0634\u0627\u0647\u062F\u0647 \u0641\u064A \u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062F\u0631\u0648\u0646",real:"\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629",draw:"\u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0627\u0644\u0645\u0631\u0633\u0648\u0645",fly:"\u0645\u0646 \u0643\u0627\u0645\u064A\u0631\u0627 \u0627\u0644\u062F\u0631\u0648\u0646",flyS:"\u0645\u0634\u0627\u0647\u062F \u0645\u0635\u0648\u0651\u0631\u0629\u060C \u0648\u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0645\u0631\u0633\u0648\u0645\u0629 \u0639\u0644\u064A\u0647\u0627 \u0628\u062D\u0627\u0644\u062A\u0647\u0627 \u0627\u0644\u0622\u0646",fromD:"\u0634\u0627\u0647\u062F\u0647\u0627 \u0645\u0646 \u0627\u0644\u062F\u0631\u0648\u0646",fromDs:"\u0641\u064A\u062F\u064A\u0648 \u0645\u0639 \u062D\u062F\u0648\u062F \u0627\u0644\u0642\u0637\u0639\u0629",shot:n=>"\u0635\u064F\u0648\u0651\u0631 \u0641\u064A "+n,walk:"\u062A\u062C\u0648\u0651\u0644 \u0645\u0646 \u0647\u0646\u0627",more:"\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644",cont:"\u0623\u0643\u0645\u0644",play:"\u062A\u0634\u063A\u064A\u0644",pause:"\u0625\u064A\u0642\u0627\u0641",speed:"\u0627\u0644\u0633\u0631\u0639\u0629",dr:"\u0627\u0644\u062F\u0631\u0648\u0646",sub:"\u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0645\u0646 \u0627\u0644\u0642\u0645\u0631 \u0627\u0644\u0635\u0646\u0627\u0639\u064A. \u0642\u0631\u0651\u0628 \u0623\u0648 \u0627\u0644\u0645\u0633 \u0623\u064A \u0642\u0637\u0639\u0629 \u0644\u062A\u0631\u0649 \u0623\u0631\u0636\u0647\u0627 \u0641\u064A \u0635\u0648\u0631\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0645\u0646 \u0627\u0644\u062F\u0631\u0648\u0646.",src:(n,t)=>`\u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u062F\u0631\u0648\u0646 ${n} \u0648${t}`,how:(n,t)=>`\u0643\u0644 \u0645\u0646\u0638\u0631 \u0642\u0631\u064A\u0628 \u0635\u0648\u0631\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0645\u0646 \u0627\u0644\u062F\u0631\u0648\u0646: \u0645\u0639\u0638\u0645 \u0627\u0644\u0635\u0648\u0631 \u0645\u0646 ${n}\u060C \u0648\u0645\u0627 \u0644\u0645 \u064A\u0638\u0647\u0631 \u0641\u064A\u0647\u0627 \u0645\u0646 ${t}\u060C \u0641\u0642\u062F \u064A\u062E\u062A\u0644\u0641 \u0628\u0639\u0636\u0647\u0627 \u0639\u0646 \u0627\u0644\u0648\u0627\u0642\u0639 \u0627\u0644\u064A\u0648\u0645. \u0627\u0644\u0645\u0646\u0638\u0631 \u0627\u0644\u0628\u0639\u064A\u062F \u0635\u0648\u0631\u0629 \u0642\u0645\u0631 \u0635\u0646\u0627\u0639\u064A \u0623\u0642\u062F\u0645 \u0645\u0646 \u062A\u0635\u0648\u064A\u0631 ${n}\u060C \u0641\u0644\u0627 \u062A\u0638\u0647\u0631 \u0641\u064A\u0647\u0627 \u0628\u0639\u0636 \u0627\u0644\u0628\u064A\u0648\u062A \u0627\u0644\u062C\u062F\u064A\u062F\u0629. \u0627\u0644\u0642\u0637\u0639 \u0645\u0631\u0633\u0648\u0645\u0629 \u0645\u0646 \u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A \u0648\u0645\u0636\u0628\u0648\u0637\u0629 \u0639\u0644\u0649 \u0623\u0631\u0635\u0641\u0629 \u0627\u0644\u0634\u0648\u0627\u0631\u0639.`,sat:"\u0627\u0644\u0623\u0642\u0645\u0627\u0631 \xA9 Mapbox \xA9 OpenStreetMap \xA9 Maxar",standT:"\u0631\u0633\u0645 \u062A\u0642\u0631\u064A\u0628\u064A \u0644\u0644\u0645\u0646\u0638\u0631 \u0645\u0646\u0647\u0627",look:"\u0627\u0633\u062D\u0628 \u0644\u062A\u0646\u0638\u0631 \u062D\u0648\u0644\u0643\u060C \u0648\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0642\u0637\u0639\u0629",ang:(n,t)=>`\u0632\u0627\u0648\u064A\u0629 ${n} \u0645\u0646 ${t}`,one:"\u0635\u0648\u0631\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0645\u0646 \u0627\u0644\u062F\u0631\u0648\u0646",pd:n=>"\u0635\u064F\u0648\u0651\u0631\u062A \u0641\u064A "+n,pl:"\u0627\u0644\u0632\u0627\u0648\u064A\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",pr:"\u0627\u0644\u0632\u0627\u0648\u064A\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",hint:"\u0642\u0631\u0651\u0628 \u0639\u0644\u0649 \u0623\u064A \u0645\u0643\u0627\u0646 \u0644\u062A\u0631\u0649 \u0635\u0648\u0631\u062A\u0647 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629",home:"\u062A\u062E\u064A\u0651\u0644 \u0628\u064A\u062A\u0643 \u0639\u0644\u064A\u0647\u0627",bT:["\u0627\u0644\u064A\u0648\u0645","\u0628\u0639\u062F \u0627\u0644\u0628\u0646\u0627\u0621","\u0627\u0644\u0645\u0633\u0627\u0621"],ai:"\u0635\u0648\u0631\u0629 \u062A\u062E\u064A\u0644\u064A\u0629 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",aiS:"\u0648\u0644\u064A\u0633\u062A \u062A\u0635\u0645\u064A\u0645\u0627\u064B \u0645\u0639\u062A\u0645\u062F\u0627\u064B",capB:"\u0647\u0643\u0630\u0627 \u0642\u062F \u064A\u0628\u062F\u0648 \u0627\u0644\u062D\u064A \u0628\u0639\u062F \u0627\u0644\u0628\u0646\u0627\u0621",capE:"\u0648\u0647\u0643\u0630\u0627 \u0641\u064A \u0627\u0644\u0645\u0633\u0627\u0621",aiH:"\u0645\u0646\u0638\u0631 \xAB\u0628\u0639\u062F \u0627\u0644\u0628\u0646\u0627\u0621\xBB \u0648\u0645\u0646\u0638\u0631 \xAB\u0627\u0644\u0645\u0633\u0627\u0621\xBB \u0635\u0648\u0631 \u062A\u062E\u064A\u0644\u064A\u0629: \u0635\u064F\u0646\u0639\u062A \u0627\u0644\u0628\u064A\u0648\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0641\u0648\u0642 \u0635\u0648\u0631 \u0627\u0644\u062F\u0631\u0648\u0646 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629\u060C \u062F\u0627\u062E\u0644 \u062D\u062F\u0648\u062F \u0627\u0644\u0642\u0637\u0639. \u0644\u064A\u0633\u062A \u062A\u0635\u0627\u0645\u064A\u0645 \u0645\u0639\u062A\u0645\u062F\u0629 \u0648\u0644\u0627 \u0648\u0639\u062F\u0627\u064B \u0628\u0634\u0643\u0644 \u0627\u0644\u0628\u0646\u0627\u0621\u060C \u0648\u0642\u062F \u064A\u062E\u062A\u0644\u0641 \u0645\u0627 \u064A\u064F\u0628\u0646\u0649 \u0641\u0639\u0644\u0627\u064B."},en:{inF:"See it in the drone film",real:"Real photo view",draw:"Drawn model",fly:"From the drone camera",flyS:"Filmed scenes with the available plots drawn on them at their current status",fromD:"See it from the drone",fromDs:"Video with the plot outlined",shot:n=>"Filmed "+n,walk:"Explore from here",more:"Details",cont:"Continue",play:"Play",pause:"Pause",speed:"Speed",dr:"Drone",sub:"The project from the satellite. Zoom in or tap any plot to see its ground in a real drone picture.",src:(n,t)=>`Drone footage ${n} and ${t}`,how:(n,t)=>`Every close look is a real drone picture: most are from ${n}, and places they missed are from ${t}, so some may differ from today. The view from far away is a satellite picture older than ${n}, so some new houses are missing in it. Plots are drawn from the land plan and fitted to the street kerbs.`,sat:"Satellite \xA9 Mapbox \xA9 OpenStreetMap \xA9 Maxar",standT:"A rough drawing of its view",look:"Drag to look around, tap any plot",ang:(n,t)=>`Angle ${n} of ${t}`,one:"Real drone picture",pd:n=>"Taken "+n,pl:"Previous angle",pr:"Next angle",hint:"Zoom in anywhere to see its real picture",home:"Picture your own house on it",bT:["Today","Once built","Evening"],ai:"Imagined with AI, not a photo",aiS:"and not an approved design",capB:"How the neighbourhood could look once built",capE:"And in the evening",aiH:"The views \u201COnce built\u201D and \u201CEvening\u201D are imagined: the houses and gardens were made with AI on top of the real drone pictures, inside the plot borders. They are not approved designs and not a promise, and what gets built may differ."}},Zt=pg.ar,Dd=()=>Math.max(800,Math.min((q.home&&q.home.D||2400)*.8,Q.h/(2*Math.tan((Xt?36:30)*Math.PI/360)*1.07))),md=!1,_r=!1,mg=()=>{let n=k&&k.cur;if(!n)return;let t=n.k===2;Q.setSun(t?2024:2026,5,t?4:9,n.live?15:Math.min(n.h,16)),ne.light(),_e=!0,ce()};function Ws(n){ln=null,Ce=n,ne.on=n,gg(n),Et.uWipe.value=n?1e9:-1e9,ne.g.visible=n,Q.drawn(!n),_e=!0,ce()}function Zh(){_r&&(_r=!1,Q.drawn(!1),ne.g.visible=!0,_e=!0,ce())}function Wh(n,t,e){Ws(!0),_r=!0,Q.drawn(!0),ne.g.visible=!1;let i=k.J.pl[n],s=R.v!=="build"&&ya(n)?R.b0:0,r=(R.b0=0,s?k.mode(s,{id:n,best:!0}):n&&i&&i.length?k.plot(n,t):e?k.ground(e[0],e[1],t):!1);Promise.resolve(r).then(a=>{a||(Zh(),q.limits(),q.fly({D:Math.max(q.s.D,q.minD)},{ms:600}))})}function X0(n){let t=n?Math.min(devicePixelRatio||1,3):xs;Q.r.getPixelRatio()!==t&&(Q.resize(Q.w,Q.h,t),_e=!0)}var YM=()=>{let n=R.tv||Ue||He.classList.contains("flying"),t=Xt||n?0:410,e=F.dir==="rtl",i=Xt&&!n?Math.min(Qn||0,Qi.mid||0):0,s=Xt?8:26;return{W:Q.w,H:Q.h,l:e?0:t,r:e?t:0,t:0,b:i,cl:(e?0:t)+s,cr:(e?t:0)+s,ct:R.tv?Q.h*.05:Xt?66:22,cb:R.tv?Q.h*.27:i+(n?Xt?120:80:(Xt?72:86)+(k&&k.B?52:0)),tl:Xt&&!n&&e?64:0,tr:Xt&&!n&&!e?64:0}},ZM={wake:ce,still:()=>R.still,mob:()=>Xt,free:YM,busy:n=>He.classList.toggle("busy",n),enter(){He.classList.add("pic"),ki&&br(),ei(!1),Vh(),_a()},left(){He.classList.remove("pic"),ud=!1,yd(),qh(),X0(!1),Vh(),_a(),Wo(),Q.shadow.s=0,Q.dirtyShadow=!0},landed(n){Zh(),n.live||X0(!0),k.house&&mg()},shown(n){n.live||(gd=!0),Wo(),qh()},grown(){_e=!0,ce()},moved(){R.home=!1},up(){let n=k.foc;n&&(R.home=!1,!k.wider()&&q.fly({x:n.x*.8,z:n.z*.8,a:k.a,p:.8,D:q.minD*1.25,f:q.home.f},{ms:1300}))}},gd=!1;function Wo(){let n=Z("picb"),t=k&&k.tr,e=k&&k.on&&!(t&&t.out)?t?t.b:k.cur:null;if(!e||e.live||Ue||R.tv){n.hidden=!0;return}n.hidden=!1;let i=k.foc,s=[...k.ring],r=s.length,a=r?k.az(k.P[s[0].i],i):0,o=u=>{let h=((k.az(k.P[u.i],i)-a)*(F.dir==="rtl"?-1:1)+4*Math.PI)%(2*Math.PI);return u===k.ring[0]?0:h},l=s.sort((u,h)=>o(u)-o(h)).findIndex(u=>u.i===e.i)+1,c=k.bm,f=R.v!=="build"&&k.can(1)?`<div class="seg bsw" role="group">${[0,1,2].filter(u=>u<2||k.can(2)).map(u=>`<button data-a="bm" data-m="${u}" class="${c===u?"on":""}" aria-pressed="${c===u}">${Zt.bT[u]}</button>`).join("")}</div>`:"";n.innerHTML=`${f}<div class="br1"><button class="bt sq" data-a="pl" aria-label="${Zt.pl}" ${r>1?"":"hidden"}>${Ut("back")}</button><div class="lb${c?" ai":""}"><b>${c?Zt.ai:r>1&&l?Zt.ang(l,r):Zt.one}</b><small>${c?Zt.aiS:Zt.pd(k.J.d[e.k])}</small></div><button class="bt sq" data-a="pr" aria-label="${Zt.pr}" ${r>1?"":"hidden"}>${Ut("back")}</button></div>`;{let u=[...n.querySelectorAll(".bsw,.br1")].map(h=>h.getBoundingClientRect());ko={left:Math.min(...u.map(h=>h.left)),right:Math.max(...u.map(h=>h.right)),h:n.offsetHeight}}}async function QM(n){if(Wi.get("view")==="draw"||He.dataset.rv==="off"&&Wi.get("view")!=="real"){n();return}try{ne=new wh(Q,{mob:Xt}),ne.changed=()=>{_e=!0,Kh()},ne.film=()=>It&&It.on;let t=new Ih(Q,q,ZM);await Promise.all([ne.load("real/",Ho),t.load("real/",Ho)]),k=t,ne.light(),qo(),q.away=(u,h)=>k.on&&k.leave(u,h),It=new Rh(Q,ne,q,k,{wake:ce,mob:()=>Xt,ui:()=>Hs(!0),ended:()=>Hs(!0)}),Q.g.use(ne.near,ne.J.g5.w,ne.J.g5.h,ne.J.g5.s),await It.load(),Ce||Q.g.use(),qo();let e=xr.get("mode")==="draw"&&Wi.get("view")!=="real",i=Wi.get("plot"),s=R.b0&&k.B&&(ya(i)||!pt[i])?k.ringB(ya(i)?i:null,1)[0]:k.ringOf(i)[0];for(!e&&!zo&&(await(s?(R.b0&&k.P[s.i].b?k.wantB(s.i):k.want(s.i).p).catch(()=>0):ne.sat.ready),zo||Ws(!0)),n();!zo;)await new Promise(u=>setTimeout(u,60));let r=Wi.get("fly"),a=Wi.get("plot"),o=r&&a?It.best[a]:null,l=It.J.c.findIndex(u=>u.id===r);if(o){br(),Sa(o.i,o.t,a,R.v==="build");return}if(l>=0){br(),Sa(l,0);return}if(R.b0&&!(i&&pt[i])){let u=R.b0;R.b0=0,vd(u);return}if(e||Ce)return;let c=R.v,f=R.pid;if(f&&(c==="plot"||c==="villa"||c==="build")&&k.J.pl[f]){br(),c==="plot"&&It.best[f]&&!Z("scroll").scrollTop&&es(f,{noFly:!0}),Wh(f,c==="build"?{stay:!0,fill:Xt?.8:.52}:{});return}Qh(!0,!0)}catch(t){console.error(t),ne=null,It=null,k=null,n()}}function Qh(n,t){if(!ne||Ce===n||ln||It&&It.on)return;t||xr.set("mode",n?"real":"draw");let e=R.pid;if(!n&&k&&k.on){let i=k.foc.clone(),s=k.a;Ws(!1),q.fly(e&&pt[e]?{...qs(e),a:s}:{x:i.x,z:i.z,a:s,p:.8,D:260,f:30},{ms:1100});return}if(n&&(R.v==="plot"||R.v==="villa"||R.v==="build")&&e&&k.J.pl[e]){Wh(e,{stay:!0});return}if(n&&q.k===0&&!Ue&&q.s.D<Dd()-1){Wh(null,{az:q.s.a},[q.s.x,q.s.z]);return}if(n&&(ne.on=!0,ne.g.visible=!0),R.still||q.k>0||R.v==="build"||Ue){Ws(n);return}Q.drawn(!0),Q.tableMesh.visible=Q.compG.visible=!n,Ce=n,ln={t:0,on:n,ms:2400,mid:!1},qo(),ce()}function vd(n=1,t={}){if(!k||!k.B||ln)return!1;It&&It.on&&Ea(!0),ki&&br(),q.k>0&&Cd(),fe.pl&&fe.hide(),R.v!=="home"&&vg(),ei(!1),R.home=!1,q.spin=!1,q.tw=null;let e=t.i??k.B.all[0][0],i=k.P[e].b.c,s=()=>k.mode(n,{id:null,all:1,i:e,F:k.F(i[0],i[1]),zoom:1.02});return Ce||(Ws(!0),_r=!0,Q.drawn(!0),ne.g.visible=!1),Promise.resolve(s()).then(r=>(r||(Zh(),cn(F.err.split(".")[0])),r))}function tw(){let n=R.tv&&R.v==="plot"&&R.pid,t=k&&k.on&&!k.tr&&k.bm&&(n||!Ue&&!R.tv)&&k.cur&&k.cur.b?k.cur:null,e=t?t.i+F.dir+R.pid+t.b.p.map(d=>pt[d[0]].st).join(""):"";if(e!==fd&&(fd=e,V0=[...Z("tools").children,Z("logo"),Z("bMenu"),Z("bLang"),Z("ail")].map(d=>d.getBoundingClientRect()).filter(d=>d.width),Lh.forEach(d=>d.e.remove()),Lh=t?t.b.p.map((d,p)=>({q:d,a:p})).filter(d=>n?d.q[0]===R.pid:pt[d.q[0]].st!=="S").map(({q:d,a:p})=>{let v=document.createElement("div");return v.className="pin hp"+(d[0]===R.pid?" on":"")+(pt[d[0]].st==="R"?" R":""),v.innerHTML=`<button class="num" data-a="bp" data-id="${d[0]}" aria-label="${F.plot} ${d[0]}">${d[0]}</button>`,v.style.display="none",Z("pins").append(v),{e:v,q:d,a:p,v:!1}}).sort((d,p)=>(p.q[0]===R.pid)-(d.q[0]===R.pid)||p.q[4]-d.q[4]):[]),!Lh.length)return;let i=Q.w,s=Q.h,r=Q.cam,a=r.projectionMatrix.elements,o=r.matrixWorldInverse.elements,l=k.vw.S/3840,c=ko&&!R.tv?s-(Xt?Qn+10:22)-ko.h:1e9,f=[],u=(d,p,v)=>{let g=o[0]*d+o[4]*p+o[8]*v+o[12],m=o[1]*d+o[5]*p+o[9]*v+o[13],b=o[2]*d+o[6]*p+o[10]*v+o[14];return b<-1?[((a[0]*g+a[8]*b)/-b*.5+.5)*i,(.5-(a[5]*m+a[9]*b)/-b*.5)*s]:null},h=(d,p,v)=>d>26&&d<i-26&&p>58&&p<s-20&&!(p+4>c&&d+30>ko.left&&d-30<ko.right)&&!V0.some(g=>d+v>g.left&&d-v<g.right&&p>g.top&&p-42<g.bottom);for(let d of Lh){let[p,v,g,m,b]=d.q,_=p===R.pid,y=(_||Math.sqrt(b*1e3)*l>(Xt?44:52))&&k.risen(d.a,p);if(y){let S=u(v,g+1.2,m);if(y=!!S,S){let[M,x]=S;if(y=h(M,x,_?32:24),_&&!y){let w=u(v,g-8,m),I=w?w[1]+50:x;for(let A=Math.max(x,58);A<=I&&!y;A+=8)h(M,A,32)&&(x=A,y=!0)}y&&f.some(w=>Math.abs(w[0]-M)<54&&Math.abs(w[1]-x)<34)&&(y=!1),y&&(f.push([M,x]),d.e.style.transform=`translate(${M.toFixed(1)}px,${(x-12).toFixed(1)}px)`)}}d.v!==y&&(d.v=y,d.e.style.display=y?"":"none")}}function qh(){Z("ail").hidden=!(k&&k.on&&k.bm&&(Ue||R.tv)),Z("ail").textContent=Zt.ai}var ln=null;function ew(n){let t=ln;if(t.on&&t.t===0&&ne.pending&&(t.w=(t.w||0)+n)<7)return Et.uWipe.value=-1e9,!0;t.t=Math.min(1,t.t+n*1e3/t.ms);let e=t.t<.5?2*t.t*t.t:1-(-2*t.t+2)**2/2,i=t.on?e:1-e;{let s=2*i-1;Et.uWipe.value=900*s+6100*s**7}return Q.slabM.visible=i<.5,!t.mid&&t.t>.5&&(t.mid=!0,gg(t.on)),t.t>=1&&(Et.uWipe.value=t.on?1e9:-1e9,Q.drawn(!t.on),ne.on=ne.g.visible=t.on,ln=null,Q.dirtyShadow=!0,R.home&&!Ue&&R.v==="home"&&is(900)),!0}function gg(n){let t=ne.J.g5;n?Q.g.use(ne.near,t.w,t.h,t.s):Q.g.use(),Q.upU.value=n?.6:.35,Et.uNear.value=n?4.5:0,ne.pm_.visible=n,q.pts=n?qM():null,hg(),zo||Object.assign(q.s,q.home),q.minD=n?Dd():0,Q.relabel(),Q.pick(R.pid),fe.pl&&R.pid&&R.v==="build"&&Gh(),wd(),ne.light(),He.dataset.real=n?"1":"0",Q.shadow.s=0,Q.dirtyShadow=!0,q.apply(),qo(),_e=!0,ce()}function qo(){let n=Z("bReal"),t=Z("bFly");n.hidden=!ne,t.hidden=!It;{let i=Z("bBuilt");i.hidden=!(k&&k.B),i.innerHTML=Ut("house")+`<span>${Zt.bT[1]}</span>`,i.title=Zt.capB,i.setAttribute("aria-label",Zt.capB)}n.innerHTML=Ut(Ce?"cube":"sat"),n.setAttribute("aria-label",Ce?Zt.draw:Zt.real),n.title=Ce?Zt.draw:Zt.real,t.innerHTML=Ut("drone")+`<span>${Zt.dr}</span>`,t.setAttribute("aria-label",Zt.fly),t.title=Zt.fly;let e=Z("src");e.hidden=!Ce;{let i=Z("subT"),s=Z("hero").querySelector("p");i&&(i.textContent=Ce?Zt.sub:F.sub),s&&(s.textContent=Ce?Zt.sub:F.sub)}ne&&Ce&&(e.innerHTML=`<a id="mbx" href="https://www.mapbox.com/about/maps/" target="_blank" rel="noopener" aria-label="Mapbox"></a><span>${Zt.src(...ne.J.dates)}${F===Qe.ar?"\u060C ":". "}${Zt.sat}</span>`),ne&&(e.lang=F===Qe.ar?"ar":"en")}function iw(){ei(!1),fe.pl&&fe.hide(),R.pid=null,R.gid=-1,R.res=null,Q.pick(null);let n=It.J.c,t=F===Qe.ar;Mr(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${F.back}">${Ut("back","bk")}</button><h2>${Zt.fly}</h2></div><p class="no" style="margin:0 0 14px">${Zt.flyS}</p><div class="fls">${n.map((e,i)=>`<button data-a="flight" data-i="${i}"><img src="real/f${e.id}.webp${Ho}" width="640" height="360" loading="lazy" alt=""><span>${t?e.ar:e.en}</span></button>`).join("")}</div><p class="no">${Zt.shot(It.J.date)}</p>`,"flights"),wi(Xt?"mid":"peek"),ce()}var nw=n=>{let t=It.best[n];t&&Sa(t.i,t.t,n)};function Sa(n,t,e,i){R.fh=i?e:null,(!Ce||ln)&&(Ws(!0),k.on||(_r=!0,Q.drawn(!0),ne.g.visible=!1)),i&&(Bs=null,fe.grow(1)),q.k>0&&q.leave(0),fe.pl&&!i&&fe.hide(),R.pid=e||null,i||(Q.pick(e||null),e&&(R.v=e==="225"?"villa":"plot")),R.res=null,R.gid=-1,ei(!1),q.spin=!1,q.tw=null,He.classList.add("flying"),Z("flyb").hidden=!1,Z("fcard").hidden=!0,Z("flyb").innerHTML=`<div class="tp"><div class="tt"><b id="fT"></b><span id="fD"></span></div><div style="display:flex;gap:8px"><button class="bt sq" data-a="fs" aria-label="${F.share}">${Ut("share")}</button><button class="bt sq" data-a="fx" aria-label="${F.close}">${Ut("x")}</button></div></div><div class="bm"><button class="bt sq" id="fP" data-a="fp"></button><input id="fS" type="range" min="0" max="1000" value="0" aria-label="${Zt.play}"><button class="bt sq tx num" id="fR" data-a="fr" aria-label="${Zt.speed}"></button><button class="bt pr" data-a="fw">${Ut("walk")}<span>${Zt.walk}</span></button></div>`;let s=Z("fS");s.addEventListener("input",()=>{It.seek(s.value/1e3*It.J.c[It.i].dur),_e=!0,ce()}),It.open(n,t,e&&pt[e]?k.F(pt[e].c[0],pt[e].c[1]):null),Ma(),Hs(!0),R.tv||cn(Zt.look)}function Hs(n){if(!It||!It.on||Z("flyb").hidden)return;let t=It.J.c[It.i],e=Z("fS");(document.activeElement!==e||!e.matches(":active"))&&(e.value=It.time()/t.dur*1e3),e.style.setProperty("--v",It.time()/t.dur*100+"%"),n&&(Z("fT").textContent=F===Qe.ar?t.ar:t.en,Z("fD").textContent=Zt.shot(It.J.date),Z("fP").innerHTML=Ut(It.end||!It.want?"play":"pause"),Z("fP").setAttribute("aria-label",It.want?Zt.pause:Zt.play),Z("fR").textContent=It.rate+"\xD7")}function sw(n,t){let e=dg(n,t);if(typeof e!="string"||pt[e].st!=="A"&&pt[e].st!=="R"&&e!=="225"){Z("fcard").hidden||wa.fc();return}It.pause(),R.pid=e,R.v=e==="225"?"villa":"plot",Q.pick(e);let i=pt[e],s=e==="225";Z("fcard").hidden=!1,Z("fcard").innerHTML=Xh(`<div class="hd"><div><span class="l">${s?F.vTag:F.plot}</span><div class="big num">${e}</div></div><div class="ar">${s?Ni(Je.villa.land)+" "+F.m2:Vs(i)}</div></div>${s?"":`<p>${i.st==="A"?F.from(Ta(i)):F.R}</p>`}<div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${ys(s?F.vMsg+`
`+Oi("225"):i.st==="A"?F.waPlot(e,Vs(i),Oi(e)):F.waRes(e,Oi(e)))}">${Ut("wa")}${F.wa}</a><button class="bt" data-a="fd" data-id="${e}">${Zt.more}</button><button class="bt sq" data-a="fc" aria-label="${Zt.cont}">${Ut("play")}</button></div>`),Hs(!0),_e=!0,ce()}function rw(){let n=R.pid,t=R.v==="build"&&R.fh;if(Ea(!0),t){Aa(t);return}if(n&&pt[n]){n==="225"?Pn():es(n);return}R.v="home",vg();let e=It.eye(),i=k.ground(e.x,e.z,{az:k.a,reach:220});Promise.resolve(i).then(s=>{s||is()})}function vg(){R.pid=null,Q.pick(null),Z("vSub").hidden=!0,Z("vSub").innerHTML="",Z("vHome").hidden=!1,R.home=!1,ts(),wi("peek"),ns(),ce()}function Ea(n){if(It.close(),He.classList.remove("flying"),Z("flyb").hidden=!0,Z("fcard").hidden=!0,Ma(),_e=!0,n===!0)return;let t=R.pid;if(R.fh&&R.v==="build"){Aa(R.fh);return}t&&pt[t]&&R.v==="plot"?es(t):R.v==="villa"?Pn():vr()}var cd=0,j0=0,aw=n=>{let t=Q.b,e=null;for(let i=0;i<t.gi.length;i+=3){let s=t.gi[i];if(t.gp[s]<0)continue;let r=[0,1,2].map(a=>[t.gx[2*t.gi[i+a]]/39.9-820,t.gx[2*t.gi[i+a]+1]/39.9-320]).flat();if(Wn(r,n[0],n[1])){e=t.gp[s];break}}return e!==null};function K0(n){if(!Array.isArray(n))return!1;let t=!1;for(let e of n){let i=pt[e.plot_id];if(!i||e.plot_id==="225")continue;let s={Available:"A",Reserved:"R",Sold:"S"}[e.status];s&&i.st!==s&&(i.st=s,t=!0)}return t}var zo=!1;function ow(){zo=!0;let n=Wi.get("plot"),t=HM(CM.get("b")),e=Wi.get("q");if(Z("load").classList.add("off"),setTimeout(()=>Z("load").remove(),800),R.tv){ei(!1),Et.uGrow.value=1,WM();return}if(n&&pt[n]){xd.forEach((a,o)=>{a[0]=2,a[3]=.95}),ei(!1),n==="225"?Pn():pt[n].st==="A"&&t?Aa(n,t):ng(n),ce();return}if(Wi.has("ar")&&rg(),e){ei(!1),Z("q").value=e,Yh(e,{go:!0}),ce();return}if(R.still){Xt&&ei(!1),ce();return}let i=R.h,s=q.home,r=ua(...jh())[0]+.12;ki={t:0},Ce||(Et.uGrow.value=0,Yn={t:0,d:2.9}),R.h=r,$i(r),Object.assign(q.s,{...s,a:s.a-.62,p:Math.min(1.2,s.p+.28),D:s.D*1.12}),q.apply(),q.fly(s,{ms:4200,flat:!0,then:()=>{q.spin=!Xt}}),Bh(i,4200,()=>{br(),Xt&&setTimeout(()=>ei(!1),1300)}),ce()}function br(){ki&&(ki=null,Yn&&(Yn=null,Et.uGrow.value=1,Q.dirtyShadow=!0),Ui&&(Ui=null,$i(Vo())),ce())}try{if(!document.createElement("canvas").getContext("webgl2"))throw 0;pd().catch(t=>{console.error(t),J0(F.err)})}catch{Ld("ar"),J0(F.nogl)}function J0(n){let t=Z("load");t&&(t.innerHTML=`<div class="ld"><i class="lg"></i><p>${n}</p><p><a class="bt" href="">${F.retry}</a></p><p><a class="bt" href="../">${F.real}</a></p></div>`)}
