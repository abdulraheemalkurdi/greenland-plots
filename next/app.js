var Tg=Object.defineProperty;var Ag=(i,t,e)=>t in i?Tg(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Sa=(i,t,e)=>Ag(i,typeof t!="symbol"?t+"":t,e);var wp=0,Hu=1,Ep=2;var js=1,Tp=2,Xr=3,Rs=0,bn=1,sn=2,Qs=0,Yr=1,Zr=2,Gu=3,Vu=4,Ap=5;var tr=100,Rp=101,Cp=102,Pp=103,Ip=104,Lp=200,Dp=201,Np=202,Up=203,Wu=204,$u=205,Fp=206,Op=207,Bp=208,zp=209,kp=210,Hp=211,Gp=212,Vp=213,Wp=214,Ul=0,Fl=1,Ol=2,Dr=3,Bl=4,zl=5,kl=6,Hl=7,vc=0,$p=1,qp=2,Bi=0,qu=1,Xu=2,Yu=3,Zu=4,Ku=5,Ju=6,ho=7;var ju=300,cs=301,Cs=302,uo=303,fo=304,Gl=1e3,si=1001,Vl=1002,Ze=1003,xc=1004;var Qu=1005;var $e=1006,Xp=1007;var hs=1008;var Gn=1009,tf=1010,ef=1011,Kr=1012,_c=1013,Mi=1014,Sn=1015,bi=1016,yc=1017,Mc=1018,er=1020,nf=35902,sf=35899,rf=1021,af=1022,wn=1023,Li=1026,zi=1027,of=1028,bc=1029,Ps=1030,Sc=1031;var wc=1033,po=33776,mo=33777,go=33778,vo=33779,Ec=35840,Tc=35841,Ac=35842,Rc=35843,Cc=36196,Pc=37492,Ic=37496,Lc=37488,Dc=37489,xo=37490,Nc=37491,Uc=37808,Fc=37809,Oc=37810,Bc=37811,zc=37812,kc=37813,Hc=37814,Gc=37815,Vc=37816,Wc=37817,$c=37818,qc=37819,Xc=37820,Yc=37821,Zc=36492,Kc=36494,Jc=36495,jc=36283,Qc=36284,_o=36285,th=36286;var Da=2300,Wl=2301,Ll=2302,Cu=2303,Pu=2400,Iu=2401,Lu=2402;var Yp=3200;var eh=0,Zp=1,un="",Fn="srgb",Na="srgb-linear",Ua="linear",Ne="srgb";var Dl=7680;var Kp=519,Jp=512,jp=513,Qp=514,lf=515,tm=516,em=517,cf=518,hf=519,uf=35044,yo=35048;var ff="300 es",ri=2e3,Nr=2001;function Rg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Cg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cg.Float16Array=Float16Array);function Pg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nm(){let i=Ur("canvas");return i.style.display="block",i}var Od={},Fr=null;function Fa(...i){let t="THREE."+i.shift();Fr?Fr("log",t,...i):console.log(t,...i)}function im(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=im(i);let t="THREE."+i.shift();if(Fr)Fr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=im(i);let t="THREE."+i.shift();if(Fr)Fr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ii(...i){let t=i.join(" ");t in Od||(Od[t]=!0,te(...i))}function sm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rm={[Ul]:Ul,[Ol]:kl,[Bl]:Bl,[Dr]:zl,[Fl]:Fl,[kl]:Ol,[Hl]:Hl,[zl]:Dr},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var iu=Math.PI/180,$l=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Ig(i,t){return(i%t+t)%t}function su(i,t,e){return(1-e)*i+e*t}function nh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ih(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function am(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function om(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vf=class vf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vf.prototype.isVector2=!0;var kt=vf,cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||l!==h||c!==d||u!==p){let g=l*h+c*d+u*p+f*x;g<0&&(h=-h,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);m=Math.sin(m*_)/M,o=Math.sin(o*_)/M,l=l*m+h*o,c=c*m+d*o,u=u*m+p*o,f=f*m+x*o}else{l=l*m+h*o,c=c*m+d*o,u=u*m+p*o,f=f*m+x*o;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*f+l*d-c*h,t[e+1]=l*p+u*h+c*f-o*d,t[e+2]=c*p+u*d+o*h-l*f,t[e+3]=u*p-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xf=class xf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ru.copy(this).projectOnVector(t),this.sub(ru)}reflect(t){return this.sub(ru.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xf.prototype.isVector3=!0;var V=xf,ru=new V,Bd=new cn,_f=class _f{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],M=s[4],y=s[7],S=s[2],w=s[5],v=s[8];return r[0]=a*x+o*_+l*S,r[3]=a*g+o*M+l*w,r[6]=a*m+o*y+l*v,r[1]=c*x+u*_+f*S,r[4]=c*g+u*M+f*w,r[7]=c*m+u*y+f*v,r[2]=h*x+d*_+p*S,r[5]=h*g+d*M+p*w,r[8]=h*m+d*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,p=e*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(au.makeScale(t,e)),this}rotate(t){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(au.makeRotation(-t)),this}translate(t,e){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(au.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};_f.prototype.isMatrix3=!0;var Kt=_f,au=new Kt,zd=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lg(){let i={enabled:!0,workingColorSpace:Na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ne&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===un?Ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Na]:{primaries:t,whitePoint:n,transfer:Ua,toXYZ:zd,fromXYZ:kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:zd,fromXYZ:kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var Se=Lg();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pr,ql=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{pr===void 0&&(pr=Ur("canvas")),pr.width=t.width,pr.height=t.height;let s=pr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=pr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=as(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dg=0,Or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ou(s[a].image)):r.push(ou(s[a]))}else r=ou(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ou(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var Ng=0,lu=new V,nn=class i extends Di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=si,s=si,r=$e,a=hs,o=wn,l=Gn,c=i.DEFAULT_ANISOTROPY,u=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=nr(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lu).x}get height(){return this.source.getSize(lu).y}get depth(){return this.source.getSize(lu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gl:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gl:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=ju;nn.DEFAULT_ANISOTROPY=1;var yf=class yf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,S=(m+1)/2,w=(u+h)/4,v=(f+x)/4,b=(p+g)/4;return M>y&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=v/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=b/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-x)/_,this.z=(h-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yf.prototype.isVector4=!0;var Ue=yf,Xl=class extends Di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends Xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oa=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var gc=class gc{constructor(t,e,n,s,r,a,o,l,c,u,f,h,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,d,p,x,g)}set(t,e,n,s,r,a,o,l,c,u,f,h,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/mr.setFromMatrixColumn(t,0).length(),r=1/mr.setFromMatrixColumn(t,1).length(),a=1/mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,p=o*u,x=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,p=c*u,x=c*f;e[0]=h-x*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,p=o*u,x=o*f;e[0]=l*u,e[4]=p*c-d,e[8]=h*c+x,e[1]=l*f,e[5]=x*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=x-h*f,e[8]=p*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+p,e[10]=h-x*f}else if(t.order==="XZY"){let h=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+x,e[5]=a*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*u,e[10]=x*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ug,t,Fg)}lookAt(t,e,n){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),xs.crossVectors(n,Xn),xs.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),xs.crossVectors(n,Xn)),xs.normalize(),jo.crossVectors(Xn,xs),s[0]=xs.x,s[4]=jo.x,s[8]=Xn.x,s[1]=xs.y,s[5]=jo.y,s[9]=Xn.y,s[2]=xs.z,s[6]=jo.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],M=n[7],y=n[11],S=n[15],w=s[0],v=s[4],b=s[8],P=s[12],A=s[1],I=s[5],C=s[9],L=s[13],U=s[2],k=s[6],B=s[10],F=s[14],q=s[3],W=s[7],Z=s[11],st=s[15];return r[0]=a*w+o*A+l*U+c*q,r[4]=a*v+o*I+l*k+c*W,r[8]=a*b+o*C+l*B+c*Z,r[12]=a*P+o*L+l*F+c*st,r[1]=u*w+f*A+h*U+d*q,r[5]=u*v+f*I+h*k+d*W,r[9]=u*b+f*C+h*B+d*Z,r[13]=u*P+f*L+h*F+d*st,r[2]=p*w+x*A+g*U+m*q,r[6]=p*v+x*I+g*k+m*W,r[10]=p*b+x*C+g*B+m*Z,r[14]=p*P+x*L+g*F+m*st,r[3]=_*w+M*A+y*U+S*q,r[7]=_*v+M*I+y*k+S*W,r[11]=_*b+M*C+y*B+S*Z,r[15]=_*P+M*L+y*F+S*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],_=l*d-c*h,M=o*d-c*f,y=o*h-l*f,S=a*d-c*u,w=a*h-l*u,v=a*f-o*u;return e*(x*_-g*M+m*y)-n*(p*_-g*S+m*w)+s*(p*M-x*S+m*v)-r*(p*y-x*w+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=e*o-n*a,M=e*l-s*a,y=e*c-r*a,S=n*l-s*o,w=n*c-r*o,v=s*c-r*l,b=u*x-f*p,P=u*g-h*p,A=u*m-d*p,I=f*g-h*x,C=f*m-d*x,L=h*m-d*g,U=_*L-M*C+y*I+S*A-w*P+v*b;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return t[0]=(o*L-l*C+c*I)*k,t[1]=(s*C-n*L-r*I)*k,t[2]=(x*v-g*w+m*S)*k,t[3]=(h*w-f*v-d*S)*k,t[4]=(l*A-a*L-c*P)*k,t[5]=(e*L-s*A+r*P)*k,t[6]=(g*y-p*v-m*M)*k,t[7]=(u*v-h*y+d*M)*k,t[8]=(a*C-o*A+c*b)*k,t[9]=(n*A-e*C-r*b)*k,t[10]=(p*w-x*y+m*_)*k,t[11]=(f*y-u*w-d*_)*k,t[12]=(o*P-a*I-l*b)*k,t[13]=(e*I-n*P+s*b)*k,t[14]=(x*M-p*S-g*_)*k,t[15]=(u*S-f*M+h*_)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,p=r*f,x=a*u,g=a*f,m=o*f,_=l*c,M=l*u,y=l*f,S=n.x,w=n.y,v=n.z;return s[0]=(1-(x+m))*S,s[1]=(d+y)*S,s[2]=(p-M)*S,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(h+m))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(p+M)*v,s[9]=(g-_)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=mr.set(s[0],s[1],s[2]).length(),o=mr.set(s[4],s[5],s[6]).length(),l=mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let c=1/a,u=1/o,f=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=u,mi.elements[5]*=u,mi.elements[6]*=u,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,e.setFromRotationMatrix(mi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ri,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===ri)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Nr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ri,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===ri)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Nr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};gc.prototype.isMatrix4=!0;var ge=gc,mr=new V,mi=new ge,Ug=new V(0,0,0),Fg=new V(1,1,1),xs=new V,jo=new V,Xn=new V,Hd=new ge,Gd=new cn,os=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Og=0,Vd=new V,gr=new cn,es=new ge,Qo=new V,wa=new V,Bg=new V,zg=new cn,Wd=new V(1,0,0),$d=new V(0,1,0),qd=new V(0,0,1),Xd={type:"added"},kg={type:"removed"},vr={type:"childadded",child:null},cu={type:"childremoved",child:null},hu=!0,uu=!0,yn=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new os,n=new cn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Kt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=hu,this.matrixWorldAutoUpdate=uu,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(Wd,t)}rotateY(t){return this.rotateOnAxis($d,t)}rotateZ(t){return this.rotateOnAxis(qd,t)}translateOnAxis(t,e){return Vd.copy(t).applyQuaternion(this.quaternion),this.position.add(Vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wd,t)}translateY(t){return this.translateOnAxis($d,t)}translateZ(t){return this.translateOnAxis(qd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qo.copy(t):Qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(wa,Qo,this.up):es.lookAt(Qo,wa,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(es),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xd),vr.child=t,this.dispatchEvent(vr),vr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kg),cu.child=t,this.dispatchEvent(cu),cu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xd),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,t,Bg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,zg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uu=t}};yn.DEFAULT_UP=new V(0,1,0);var Zn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hg={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function fu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=Ig(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fu(a,r,t+1/3),this.g=fu(a,r,t),this.b=fu(a,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=lm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return Se.workingToColorSpace(In.copy(this),t),Math.round(we(In.r*255,0,255))*65536+Math.round(we(In.g*255,0,255))*256+Math.round(we(In.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(In.copy(this),e);let n=In.r,s=In.g,r=In.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=Fn){Se.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,s=In.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Vs),gi.s===0&&(gi.h=Vs.h),Vs.s===0&&(Vs.h=gi.h);let n=su(gi.h,Vs.h,e),s=su(gi.s,Vs.s,e),r=su(gi.l,Vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new oe;oe.NAMES=lm;var Ys=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vi=new V,ns=new V,du=new V,is=new V,xr=new V,_r=new V,Yd=new V,pu=new V,mu=new V,gu=new V,vu=new Ue,xu=new Ue,_u=new Ue,kr=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){vi.subVectors(s,e),ns.subVectors(n,e),du.subVectors(t,e);let a=vi.dot(vi),o=vi.dot(ns),l=vi.dot(du),c=ns.dot(ns),u=ns.dot(du),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(a,is.y),l.addScaledVector(o,is.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return vu.setScalar(0),xu.setScalar(0),_u.setScalar(0),vu.fromBufferAttribute(t,e),xu.fromBufferAttribute(t,n),_u.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vu,r.x),a.addScaledVector(xu,r.y),a.addScaledVector(_u,r.z),a}static isFrontFacing(t,e,n,s){return vi.subVectors(n,e),ns.subVectors(t,e),vi.cross(ns).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),vi.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;xr.subVectors(s,n),_r.subVectors(r,n),pu.subVectors(t,n);let l=xr.dot(pu),c=_r.dot(pu);if(l<=0&&c<=0)return e.copy(n);mu.subVectors(t,s);let u=xr.dot(mu),f=_r.dot(mu);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(xr,a);gu.subVectors(t,r);let d=xr.dot(gu),p=_r.dot(gu);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(_r,o);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return Yd.subVectors(r,s),o=(f-u)/(f-u+(d-p)),e.copy(s).addScaledVector(Yd,o);let m=1/(g+x+h);return a=x*m,o=h*m,e.copy(n).addScaledVector(xr,a).addScaledVector(_r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bs=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)),tl.applyMatrix4(t.matrixWorld),this.union(tl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ea),el.subVectors(this.max,Ea),yr.subVectors(t.a,Ea),Mr.subVectors(t.b,Ea),br.subVectors(t.c,Ea),!yu(Gg,yr,Mr,br,el)))return!1;_s.subVectors(Mr,yr),ys.subVectors(br,Mr),Ws.subVectors(yr,br);let e=[0,-_s.z,_s.y,0,-ys.z,ys.y,0,-Ws.z,Ws.y,_s.z,0,-_s.x,ys.z,0,-ys.x,Ws.z,0,-Ws.x,-_s.y,_s.x,0,-ys.y,ys.x,0,-Ws.y,Ws.x,0];return yu(e,yr,Mr,br,el)?(nl.crossVectors(_s,ys),e=[nl.x,nl.y,nl.z],yu(e,yr,Mr,br,el)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ss=[new V,new V,new V,new V,new V,new V,new V,new V],xi=new V,tl=new bs,yr=new V,Mr=new V,br=new V,_s=new V,ys=new V,Ws=new V,Ea=new V,el=new V,nl=new V,$s=new V,Gg=[1,0,0,0,1,0,0,0,1];function yu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$s.fromArray(i,r);let o=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),u=n.dot($s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ln=new V,il=new kt,Vg=0,He=class extends Di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uf,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?ih(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)il.fromBufferAttribute(this,e),il.applyMatrix3(t),this.setXY(e,il.x,il.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):am(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):om(t,this.array)}};var Ba=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var za=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ht=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wg=new bs,Ta=new V,Mu=new V,Ni=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ta.subVectors(t,this.center);let e=Ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ta,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ta.copy(t.center).add(Mu)),this.expandByPoint(Ta.copy(t.center).sub(Mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$g=0,ii=new ge,bu=new yn,Sr=new V,Yn=new bs,Aa=new bs,Ci=new V,sl=new V,rl=new V,Ae=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rg(t)?za:Ba)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return bu.lookAt(t),bu.updateMatrix(),this.applyMatrix4(bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(sl.addVectors(this.boundingBox.min,Yn.min),rl.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(sl),this.boundingBox.expandByPoint(rl)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(sl.addVectors(Yn.min,Aa.min),rl.addVectors(Yn.max,Aa.max),Yn.expandByPoint(sl),Yn.expandByPoint(rl)):(Yn.expandByPoint(Aa.min),Yn.expandByPoint(Aa.max))}Yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ci.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ci));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ci.fromBufferAttribute(o,c),l&&(Sr.fromBufferAttribute(t,c),Ci.add(Sr)),s=Math.max(s,n.distanceToSquared(Ci))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new V,l[P]=new V;let u=new V,f=new V,h=new V,d=new kt,p=new kt,x=new kt,g=new V,m=new V;function _(P,A,I){c[P]=c[A]=c[I]=1,u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,A),h.fromBufferAttribute(n,I),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,I),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let C=1/(p.x*x.y-x.x*p.y);isFinite(C)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(C),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(C),o[P].add(g),o[A].add(g),o[I].add(g),l[P].add(m),l[A].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,A=M.length;P<A;++P){let I=M[P],C=I.start,L=I.count;for(let U=C,k=Math.min(t.count,C+L);U<k;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new V,S=new V,w=new V,v=new V;function b(P){w.fromBufferAttribute(s,P),v.copy(w);let A=o[P];y.copy(A),y.sub(w.multiplyScalar(w.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),S.crossVectors(v,A);let C=S.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,C)}for(let P=0,A=n.count;P<A;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,f=new V;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ci.fromBufferAttribute(t,e),Ci.normalize(),t.setXYZ(e,Ci.x,Ci.y,Ci.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)h[p++]=c[d++]}return new He(h,u,f)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uf,this.updateRanges=[],this.version=0,this.uuid=nr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=nr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new V,ka=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ih(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Fa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new He(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Fa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):am(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):om(t,this.data.array)}},Su=new V,qg=new V,Xg=new Kt,_i=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Su.subVectors(n,e).cross(qg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Su),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xg.getNormalMatrix(t),s=this.coplanarPoint(Su).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yg=0,ai=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=Yr,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wu,this.blendDst=$u,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dl,this.stencilZFail=Dl,this.stencilZPass=Dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _i().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hr=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wr,Ra=new V,Er=new V,Tr=new V,Ar=new kt,Ca=new kt,cm=new ge,al=new V,Pa=new V,ol=new V,Kd=new kt,wu=new kt,Jd=new kt,Ha=class extends yn{constructor(t=new Hr){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zl(e,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new ka(n,3,0,!1)),wr.setAttribute("uv",new ka(n,2,3,!1))}this.geometry=wr,this.material=t,this.center=new kt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),cm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Tr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ll(al.set(-.5,-.5,0),Tr,a,Er,s,r),ll(Pa.set(.5,-.5,0),Tr,a,Er,s,r),ll(ol.set(.5,.5,0),Tr,a,Er,s,r),Kd.set(0,0),wu.set(1,0),Jd.set(1,1);let o=t.ray.intersectTriangle(al,Pa,ol,!1,Ra);if(o===null&&(ll(Pa.set(-.5,.5,0),Tr,a,Er,s,r),wu.set(0,1),o=t.ray.intersectTriangle(al,ol,Pa,!1,Ra),o===null))return;let l=t.ray.origin.distanceTo(Ra);l<t.near||l>t.far||e.push({distance:l,point:Ra.clone(),uv:kr.getInterpolation(Ra,al,Pa,ol,Kd,wu,Jd,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ll(i,t,e,n,s,r){Ar.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ca.x=r*Ar.x-s*Ar.y,Ca.y=s*Ar.x+r*Ar.y):Ca.copy(Ar),i.copy(t),i.x+=Ca.x,i.y+=Ca.y,i.applyMatrix4(cm)}var rs=new V,Eu=new V,cl=new V,hl=new V,Zs=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,e),rs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Eu.copy(t).add(e).multiplyScalar(.5),cl.copy(e).sub(t).normalize(),hl.copy(this.origin).sub(Eu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(cl),o=hl.dot(this.direction),l=-hl.dot(cl),c=hl.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Eu).addScaledVector(cl,h),d}intersectSphere(t,e){if(t.radius<0)return null;rs.subVectors(t.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(l),S=Math.abs(c),w=Math.abs(u),v,b,P,A,I,C,L,U,k,B,F,q;if(y>=S&&y>=w?(P=l,C=f,k=p,q=m,l>=0?(v=c,b=u,A=h,I=d,L=x,U=g,B=_,F=M):(v=u,b=c,A=d,I=h,L=g,U=x,B=M,F=_)):S>=w?(P=c,C=h,k=x,q=_,c>=0?(v=u,b=l,A=d,I=f,L=g,U=p,B=M,F=m):(v=l,b=u,A=f,I=d,L=p,U=g,B=m,F=M)):(P=u,C=d,k=g,q=M,u>=0?(v=l,b=c,A=f,I=h,L=p,U=x,B=m,F=_):(v=c,b=l,A=h,I=f,L=x,U=p,B=_,F=m)),P===0)return null;let W=v/P,Z=b/P,st=1/P,ft=A-W*C,Ot=I-Z*C,J=L-W*k,tt=U-Z*k,xt=B-W*q,Lt=F-Z*q,dt=xt*tt-Lt*J,$t=ft*Lt-Ot*xt,Me=J*Ot-tt*ft;if(s){if(dt<0||$t<0||Me<0)return null}else if((dt<0||$t<0||Me<0)&&(dt>0||$t>0||Me>0))return null;let Dt=dt+$t+Me;if(Dt===0)return null;let he=st*(dt*C+$t*k+Me*q);return(Dt>0?he<0:he>0)?null:this.at(he/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kl=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jd=new ge,qs=new Zs,ul=new Ni,Qd=new V,fl=new V,dl=new V,pl=new V,tp=new V,ep=new V,np=new V,ml=new kt,gl=new kt,vl=new kt,Tu=new Ue,xl=new Ue,ip=new V,_l=new V,_e=class extends yn{constructor(t=new Ae,e=new Kl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){xl.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Tu.fromBufferAttribute(a[c],e),o?xl.addScaledVector(Tu,f):xl.addScaledVector(Tu.sub(n),f))}n.add(xl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(ul.containsPoint(qs.origin)===!1&&(qs.intersectSphere(ul,Qd)===null||qs.origin.distanceToSquared(Qd)>(t.far-t.near)**2))&&(jd.copy(r).invert(),qs.copy(t.ray).applyMatrix4(jd),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,S=M;y<S;y+=3){let w=o.getX(y),v=o.getX(y+1),b=o.getX(y+2);s=yl(this,m,t,n,c,u,f,w,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);s=yl(this,a,t,n,c,u,f,_,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,S=M;y<S;y+=3){let w=y,v=y+1,b=y+2;s=yl(this,m,t,n,c,u,f,w,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,M=g+1,y=g+2;s=yl(this,a,t,n,c,u,f,_,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Zg(i,t,e,n,s,r,a,o){let l;if(t.side===bn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Rs,o),l===null)return null;_l.copy(o),_l.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_l);return c<e.near||c>e.far?null:{distance:c,point:_l.clone(),object:i}}function yl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,fl),i.getVertexAttribute("position",l,dl),i.getVertexAttribute("position",c,pl);let u=Zg(i,t,e,n,fl,dl,pl,ip);if(u){let f=new V;kr.getBarycoord(ip,fl,dl,pl,f),s&&(i.getVertexAttribute("uv",o,ml),i.getVertexAttribute("uv",l,gl),i.getVertexAttribute("uv",c,vl),u.uv=new kt().addScaledVector(ml,f.x).addScaledVector(gl,f.y).addScaledVector(vl,f.z)),r&&(i.getVertexAttribute("uv1",o,ml),i.getVertexAttribute("uv1",l,gl),i.getVertexAttribute("uv1",c,vl),u.uv1=new kt().addScaledVector(ml,f.x).addScaledVector(gl,f.y).addScaledVector(vl,f.z)),a&&(i.getVertexAttribute("normal",o,tp),i.getVertexAttribute("normal",l,ep),i.getVertexAttribute("normal",c,np),u.normal=new V().addScaledVector(tp,f.x).addScaledVector(ep,f.y).addScaledVector(np,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new V,materialIndex:0};kr.getNormal(fl,dl,pl,h.normal),u.face=h,u.barycoord=f}return u}var Ui=class extends nn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ze,u=Ze,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mn=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Xs=new Ni,Kg=new kt(.5,.5),Ml=new V,Fi=class{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,a=new _i){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],M=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-a,d-u,m-p,S-_).normalize(),s[1].setComponents(c+a,d+u,m+p,S+_).normalize(),s[2].setComponents(c+o,d+f,m+x,S+M).normalize(),s[3].setComponents(c-o,d-f,m-x,S-M).normalize(),n)s[4].setComponents(l,h,g,y).normalize(),s[5].setComponents(c-l,d-h,m-g,S-y).normalize();else if(s[4].setComponents(c-l,d-h,m-g,S-y).normalize(),e===ri)s[5].setComponents(c+l,d+h,m+g,S+y).normalize();else if(e===Nr)s[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=Kg.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ml.x=s.normal.x>0?t.max.x:t.min.x,Ml.y=s.normal.y>0?t.max.y:t.min.y,Ml.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ml)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sp=new ge,Jl=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fi),n[s].setFromProjectionMatrix(sp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ks=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},jl=new V,Ql=new V,rp=new ge,Ia=new Zs,bl=new Ni,Au=new V,ap=new V,Gr=class extends yn{constructor(t=new Ae,e=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)jl.fromBufferAttribute(e,s-1),Ql.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=jl.distanceTo(Ql);t.setAttribute("lineDistance",new Ht(n,1))}else te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(s),bl.radius+=r,t.ray.intersectsSphere(bl)===!1)return;rp.copy(s).invert(),Ia.copy(t.ray).applyMatrix4(rp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=u.getX(x),_=u.getX(x+1),M=Sl(this,t,Ia,l,m,_,x);M&&e.push(M)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(d),m=Sl(this,t,Ia,l,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=Sl(this,t,Ia,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Sl(this,t,Ia,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Sl(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(jl.fromBufferAttribute(o,s),Ql.fromBufferAttribute(o,r),e.distanceSqToSegment(jl,Ql,Au,ap)>n)return;Au.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Au);if(!(c<t.near||c>t.far))return{distance:c,point:ap.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var op=new V,lp=new V,Ga=class extends Gr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)op.fromBufferAttribute(e,s),lp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+op.distanceTo(lp);t.setAttribute("lineDistance",new Ht(n,1))}else te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var tc=class extends ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cp=new ge,Du=new Zs,wl=new Ni,El=new V,Va=class extends yn{constructor(t=new Ae,e=new tc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(s),wl.radius+=r,t.ray.intersectsSphere(wl)===!1)return;cp.copy(s).invert(),Du.copy(t.ray).applyMatrix4(cp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,x=d;p<x;p++){let g=c.getX(p);El.fromBufferAttribute(f,g),hp(El,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,x=d;p<x;p++)El.fromBufferAttribute(f,p),hp(El,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hp(i,t,e,n,s,r,a){let o=Du.distanceSqToPoint(i);if(o<e){let l=new V;Du.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Wa=class extends nn{constructor(t,e,n,s,r=$e,a=$e,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function f(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var $a=class extends nn{constructor(t=[],e=cs,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ss=class extends nn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends nn{constructor(t,e,n=Mi,s,r,a,o=Ze,l=Ze,c,u=Li,f=1){if(u!==Li&&u!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qa=class extends ls{constructor(t,e=Mi,n=cs,s,r,a=Ze,o=Ze,l,c=Li){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xa=class extends nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Oi=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(f,2));function p(x,g,m,_,M,y,S,w,v,b,P){let A=y/v,I=S/b,C=y/2,L=S/2,U=w/2,k=v+1,B=b+1,F=0,q=0,W=new V;for(let Z=0;Z<B;Z++){let st=Z*I-L;for(let ft=0;ft<k;ft++){let Ot=ft*A-C;W[x]=Ot*_,W[g]=st*M,W[m]=U,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=w>0?1:-1,u.push(W.x,W.y,W.z),f.push(ft/v),f.push(1-Z/b),F+=1}}for(let Z=0;Z<b;Z++)for(let st=0;st<v;st++){let ft=h+st+k*Z,Ot=h+st+k*(Z+1),J=h+(st+1)+k*(Z+1),tt=h+(st+1)+k*Z;l.push(ft,Ot,tt),l.push(Ot,J,tt),q+=6}o.addGroup(d,q,P),d+=q,h+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ya=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ht(f,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(d,2));function _(){let y=new V,S=new V,w=0,v=(e-t)/n;for(let b=0;b<=r;b++){let P=[],A=b/r,I=A*(e-t)+t;for(let C=0;C<=s;C++){let L=C/s,U=L*l+o,k=Math.sin(U),B=Math.cos(U);S.x=I*k,S.y=-A*n+g,S.z=I*B,f.push(S.x,S.y,S.z),y.set(k,v,B).normalize(),h.push(y.x,y.y,y.z),d.push(L,1-A),P.push(p++)}x.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let A=x[P][b],I=x[P+1][b],C=x[P+1][b+1],L=x[P][b+1];(t>0||P!==0)&&(u.push(A,I,L),w+=3),(e>0||P!==r-1)&&(u.push(I,C,L),w+=3)}c.addGroup(m,w,0),m+=w}function M(y){let S=p,w=new kt,v=new V,b=0,P=y===!0?t:e,A=y===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,g*A,0),h.push(0,A,0),d.push(.5,.5),p++;let I=p;for(let C=0;C<=s;C++){let U=C/s*l+o,k=Math.cos(U),B=Math.sin(U);v.x=P*B,v.y=g*A,v.z=P*k,f.push(v.x,v.y,v.z),h.push(0,A,0),w.x=k*.5+.5,w.y=B*.5*A+.5,d.push(w.x,w.y),p++}for(let C=0;C<s;C++){let L=S+C,U=I+C;y===!0?u.push(U,U+1,L):u.push(U+1,U,L),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ec=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new V,y=new V,S=new V;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],y),d(e[w+2],S),l(M,y,S,_)}function l(_,M,y,S){let w=S+1,v=[];for(let b=0;b<=w;b++){v[b]=[];let P=_.clone().lerp(y,b/w),A=M.clone().lerp(y,b/w),I=w-b;for(let C=0;C<=I;C++)C===0&&b===w?v[b][C]=P:v[b][C]=P.clone().lerp(A,C/I)}for(let b=0;b<w;b++)for(let P=0;P<2*(w-b)-1;P++){let A=Math.floor(P/2);P%2===0?(h(v[b][A+1]),h(v[b+1][A]),h(v[b][A])):(h(v[b][A+1]),h(v[b+1][A+1]),h(v[b+1][A]))}}function c(_){let M=new V;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let _=new V;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=g(_)/2/Math.PI+.5,S=m(_)/Math.PI+.5;a.push(y,1-S)}p(),f()}function f(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],S=a[_+4],w=Math.max(M,y,S),v=Math.min(M,y,S);w>.9&&v<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let _=new V,M=new V,y=new V,S=new V,w=new kt,v=new kt,b=new kt;for(let P=0,A=0;P<r.length;P+=9,A+=6){_.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),w.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),b.set(a[A+4],a[A+5]),S.copy(_).add(M).add(y).divideScalar(3);let I=g(S);x(w,A+0,_,I),x(v,A+2,M,I),x(b,A+4,y,I)}}function x(_,M,y,S){S<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};function Jg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=hm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=nv(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,f=l;for(let h=e;h<s;h+=e){let d=i[h],p=i[h+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Za(r,a,e,o,l,c,0),a}function hm(i,t,e,n,s){let r;if(s===dv(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=up(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=up(a/n|0,i[a],i[a+1],r);return r&&Vr(r,r.next)&&(Ja(r),r=r.next),r}function Js(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Vr(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Ja(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Za(i,t,e,n,s,r,a){if(!i)return;!a&&r&&ov(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Qg(i,n,s,r):jg(i)){t.push(l.i,i.i,c.i),Ja(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=tv(Js(i),t),Za(i,t,e,n,s,r,2)):a===2&&ev(i,t,e,n,s,r):Za(Js(i),t,e,n,s,r,1);break}}}function jg(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&La(s,o,r,l,a,c,p.x,p.y)&&Ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ye(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(u,f,h),x=Math.max(o,l,c),g=Math.max(u,f,h),m=Nu(d,p,t,e,n),_=Nu(x,g,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=m&&y&&y.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&La(o,u,l,f,c,h,M.x,M.y)&&Ye(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&La(o,u,l,f,c,h,y.x,y.y)&&Ye(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=x&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&La(o,u,l,f,c,h,M.x,M.y)&&Ye(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&La(o,u,l,f,c,h,y.x,y.y)&&Ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Vr(n,s)&&fm(n,e,e.next,s)&&Ka(n,s)&&Ka(s,n)&&(t.push(n.i,e.i,s.i),Ja(e),Ja(e.next),e=i=s),e=e.next}while(e!==i);return Js(e)}function ev(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hv(a,o)){let l=dm(a,o);a=Js(a,a.next),l=Js(l,l.next),Za(a,t,e,n,s,r,0),Za(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function nv(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=hm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(cv(c))}s.sort(iv);for(let r=0;r<s.length;r++)e=sv(s[r],e);return e}function iv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function sv(i,t){let e=rv(i,t);if(!e)return t;let n=dm(e,i);return Js(n,n.next),Js(e,e.next)}function rv(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Vr(i,e))return e;do{if(Vr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&um(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Ka(e,i)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&av(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function av(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function ov(i,t,e,n){let s=i;do s.z===0&&(s.z=Nu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lv(s)}function lv(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Nu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function um(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function La(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&um(i,t,e,n,s,r,a,o)}function hv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!uv(i,t)&&(Ka(i,t)&&Ka(t,i)&&fv(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||Vr(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Vr(i,t){return i.x===t.x&&i.y===t.y}function fm(i,t,e,n){let s=Al(Ye(i,t,e)),r=Al(Ye(i,t,n)),a=Al(Ye(e,n,i)),o=Al(Ye(e,n,t));return!!(s!==r&&a!==o||s===0&&Tl(i,e,t)||r===0&&Tl(i,n,t)||a===0&&Tl(e,i,n)||o===0&&Tl(e,t,n))}function Tl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Al(i){return i>0?1:i<0?-1:0}function uv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&fm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ka(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function fv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function dm(i,t){let e=Uu(i.i,i.x,i.y),n=Uu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function up(i,t,e,n){let s=Uu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ja(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Fu=class{static triangulate(t,e,n=2){return Jg(t,e,n)}},ja=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];fp(t),dp(n,t);let a=t.length;e.forEach(fp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,dp(n,e[l]);let o=Fu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function fp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qa=class i extends ec{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ws=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*h-a;for(let M=0;M<c;M++){let y=M*f-r;p.push(y,-_,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let M=_+c*m,y=_+c*(m+1),S=_+1+c*(m+1),w=_+1+c*m;d.push(M,y,w),d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var to=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new V,h=new V,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],M=m/n,y=a+M*o,S=t*Math.cos(y),w=Math.sqrt(t*t-S*S),v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let P=b/e,A=s+P*r;f.x=-w*Math.cos(A),f.y=S,f.z=w*Math.sin(A),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),g.push(P+v,1-M),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let M=u[m][_+1],y=u[m][_],S=u[m+1][_],w=u[m+1][_+1];(m!==0||a>0)&&d.push(M,y,w),(m!==n-1||l<Math.PI)&&d.push(y,S,w)}this.setIndex(d),this.setAttribute("position",new Ht(p,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var eo=class extends ai{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new oe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(pp(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(pp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function pp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function df(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var pm={clone:ir,merge:Ln},mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mv,this.fragmentShader=gv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=pv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},nc=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var On=class extends ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=vc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wr=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ic=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Rl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sc=class extends Es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pu,endingEnd:Pu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Iu:r=t,o=2*e-n;break;case Lu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Iu:a=t,l=2*n-e;break;case Lu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,_=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,M=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let S=0;S!==o;++S)r[S]=m*a[u+S]+_*a[c+S]+M*a[l+S]+y*a[f+S];return r}},rc=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},ac=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oc=class extends Es{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=d*h+p*2,_=f[m],M=f[m+1],y=t*h+p*2,S=u[y],w=u[y+1],v=xv(n,e,_,S,s);r[p]=mm(v,x,M,w,g)}return r}};function mm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function vv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function xv(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=mm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=vv(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rr(e,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rr(t.times,Array),values:Rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Rl(t.settings)&&(n.settings={inTangents:Rr(t.settings.inTangents,Array),outTangents:Rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new oc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case Wl:e=this.InterpolantFactoryMethodLinear;break;case Ll:e=this.InterpolantFactoryMethodSmooth;break;case Cu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return Ll;case this.InterpolantFactoryMethodBezier:return Cu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Rl(this.settings)&&(mp(this.settings.inTangents,t),mp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Rl(this.settings)&&(gp(this.settings.inTangents,t),gp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Pg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ll,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let x=e[f+p];if(x!==e[h+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Rl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function gp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Wl;var Ts=class extends Jn{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Da;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};lc.prototype.ValueTypeName="color";var cc=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};cc.prototype.ValueTypeName="number";var hc=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},no=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Jn{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Da;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};uc.prototype.ValueTypeName="vector";var Nl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(vp(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!vp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function vp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var fc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gm=new fc,$r=class{constructor(t){this.manager=t!==void 0?t:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$r.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=new WeakMap,dc=class extends $r{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Nl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Cr.get(a);f===void 0&&(f=[],Cr.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=Ur("img");function l(){u(),e&&e(this);let f=Cr.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Cr.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),Nl.remove(`image:${t}`);let h=Cr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}Cr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Nl.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var io=class extends $r{constructor(t){super(t)}load(t,e,n,s){let r=new nn,a=new dc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},so=class extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ro=class extends so{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ru=new ge,xp=new V,_p=new V,pc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xp.setFromMatrixPosition(t.matrixWorld),e.position.copy(xp),_p.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_p),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ru.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ru,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Nr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ru)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Cl=new V,Pl=new cn,Pi=new V,ao=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Cl,Pl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Cl,Pl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,Pl,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ms=new V,yp=new kt,Mp=new kt,gn=class extends ao{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(iu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $l*2*Math.atan(Math.tan(iu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,yp,Mp),e.subVectors(Mp,yp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(iu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oo=class extends ao{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ou=class extends pc{constructor(){super(new oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lo=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Ou}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var yi=class extends Ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Pr=-90,Ir=1,qr=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Pr,Ir,t,e);s.layers=this.layers,this.add(s);let r=new gn(Pr,Ir,t,e);r.layers=this.layers,this.add(r);let a=new gn(Pr,Ir,t,e);a.layers=this.layers,this.add(a);let o=new gn(Pr,Ir,t,e);o.layers=this.layers,this.add(o);let l=new gn(Pr,Ir,t,e);l.layers=this.layers,this.add(l);let c=new gn(Pr,Ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mc=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var pf="\\[\\]\\.:\\/",_v=new RegExp("["+pf+"]","g"),mf="[^"+pf+"]",yv="[^"+pf.replace("\\.","")+"]",Mv=/((?:WC+[\/:])*)/.source.replace("WC",mf),bv=/(WCOD+)?/.source.replace("WCOD",yv),Sv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mf),wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mf),Ev=new RegExp("^"+Mv+bv+Sv+wv+"$"),Tv=["material","materials","bones","map"],Il=["__proto__","constructor","prototype"],Bu=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_v,"")}static parseTrackName(t){let e=Ev.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Il.includes(n)||Il.includes(e.objectIndex)||Il.includes(s)||Il.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Bu;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _S=new Float32Array(1);var bp=new ge,co=class{constructor(t,e,n=0,s=1/0){this.ray=new Zs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bp),this}intersectObject(t,e=!0,n=[]){return zu(t,this,n,e),n.sort(Sp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)zu(t[s],this,n,e);return n.sort(Sp),n}};function Sp(i,t){return i.distance-t.distance}function zu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)zu(r[a],t,e,!0)}}var Mf=class Mf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Mf.prototype.isMatrix2=!0;var ku=Mf;function gf(i,t,e,n){let s=Av(n);switch(e){case rf:return i*t;case of:return i*t/s.components*s.byteLength;case bc:return i*t/s.components*s.byteLength;case Ps:return i*t*2/s.components*s.byteLength;case Sc:return i*t*2/s.components*s.byteLength;case af:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case wc:return i*t*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case go:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:case Rc:return Math.max(i,16)*Math.max(t,8)/4;case Ec:case Ac:return Math.max(i,8)*Math.max(t,8)/2;case Cc:case Pc:case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ic:case xo:case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $c:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zc:case Kc:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _o:case th:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Av(i){switch(i){case Gn:case tf:return{byteLength:1,components:1};case Kr:case ef:case bi:return{byteLength:2,components:1};case yc:case Mc:return{byteLength:2,components:4};case Mi:case _c:case Sn:return{byteLength:4,components:1};case nf:case sf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cv(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let x=h[d],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let g=h[p];i.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Pv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iv=`#ifdef USE_ALPHAHASH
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
#endif`,Lv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fv=`#ifdef USE_AOMAP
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
#endif`,Ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bv=`#ifdef USE_BATCHING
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
#endif`,zv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vv=`#ifdef USE_IRIDESCENCE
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
#endif`,Wv=`#ifdef USE_BUMPMAP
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
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qv=`#define PI 3.141592653589793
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
} // validated`,tx=`vec3 transformedNormal = objectNormal;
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
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ox=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gx=`#ifdef USE_GRADIENTMAP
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
}`,vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mx=`#ifdef USE_ANISOTROPY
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
#endif`,bx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tx=`PhysicalMaterial material;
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
#endif`,Ax=`uniform sampler2D dfgLUT;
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
}`,Rx=`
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ix=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zx=`#if defined( USE_POINTS_UV )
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
#endif`,kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jx=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p1=`float getShadowMask() {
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
}`,m1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,v1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,_1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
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
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`uniform float backgroundBlurriness;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`#include <common>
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
}`,F1=`#if DEPTH_PACKING == 3200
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
}`,O1=`#define DISTANCE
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
}`,B1=`#define DISTANCE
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,$1=`#define LAMBERT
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
}`,q1=`#define LAMBERT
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
}`,X1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,K1=`#define NORMAL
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
}`,J1=`#define PHONG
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
}`,j1=`#define PHONG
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
}`,Q1=`#define STANDARD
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
}`,t_=`#define STANDARD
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
}`,e_=`#define TOON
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
}`,n_=`#define TOON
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
}`,i_=`uniform float size;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,a_=`uniform vec3 color;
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
}`,o_=`uniform float rotation;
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
}`,l_=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Pv,alphahash_pars_fragment:Iv,alphamap_fragment:Lv,alphamap_pars_fragment:Dv,alphatest_fragment:Nv,alphatest_pars_fragment:Uv,aomap_fragment:Fv,aomap_pars_fragment:Ov,batching_pars_vertex:Bv,batching_vertex:zv,begin_vertex:kv,beginnormal_vertex:Hv,bsdfs:Gv,iridescence_fragment:Vv,bumpmap_pars_fragment:Wv,clipping_planes_fragment:$v,clipping_planes_pars_fragment:qv,clipping_planes_pars_vertex:Xv,clipping_planes_vertex:Yv,color_fragment:Zv,color_pars_fragment:Kv,color_pars_vertex:Jv,color_vertex:jv,common:Qv,defaultnormal_vertex:tx,displacementmap_pars_vertex:ex,displacementmap_vertex:nx,emissivemap_fragment:ix,emissivemap_pars_fragment:sx,colorspace_fragment:rx,colorspace_pars_fragment:ax,envmap_fragment:ox,envmap_common_pars_fragment:lx,envmap_pars_fragment:cx,envmap_pars_vertex:hx,envmap_physical_pars_fragment:Mx,envmap_vertex:ux,fog_vertex:fx,fog_pars_vertex:dx,fog_fragment:px,fog_pars_fragment:mx,gradientmap_pars_fragment:gx,lightmap_pars_fragment:vx,lights_lambert_fragment:xx,lights_lambert_pars_fragment:_x,lights_pars_begin:yx,lights_toon_fragment:bx,lights_toon_pars_fragment:Sx,lights_phong_fragment:wx,lights_phong_pars_fragment:Ex,lights_physical_fragment:Tx,lights_physical_pars_fragment:Ax,lights_fragment_begin:Rx,lights_fragment_maps:Cx,lights_fragment_end:Px,lightprobes_pars_fragment:Ix,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Ux,map_fragment:Fx,map_pars_fragment:Ox,map_particle_fragment:Bx,map_particle_pars_fragment:zx,metalnessmap_fragment:kx,metalnessmap_pars_fragment:Hx,morphinstance_vertex:Gx,morphcolor_vertex:Vx,morphnormal_vertex:Wx,morphtarget_pars_vertex:$x,morphtarget_vertex:qx,normal_fragment_begin:Xx,normal_fragment_maps:Yx,normal_pars_fragment:Zx,normal_pars_vertex:Kx,normal_vertex:Jx,normalmap_pars_fragment:jx,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:t1,clearcoat_pars_fragment:e1,iridescence_pars_fragment:n1,opaque_fragment:i1,packing:s1,premultiplied_alpha_fragment:r1,project_vertex:a1,dithering_fragment:o1,dithering_pars_fragment:l1,roughnessmap_fragment:c1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:u1,shadowmap_pars_vertex:f1,shadowmap_vertex:d1,shadowmask_pars_fragment:p1,skinbase_vertex:m1,skinning_pars_vertex:g1,skinning_vertex:v1,skinnormal_vertex:x1,specularmap_fragment:_1,specularmap_pars_fragment:y1,tonemapping_fragment:M1,tonemapping_pars_fragment:b1,transmission_fragment:S1,transmission_pars_fragment:w1,uv_pars_fragment:E1,uv_pars_vertex:T1,uv_vertex:A1,worldpos_vertex:R1,background_vert:C1,background_frag:P1,backgroundCube_vert:I1,backgroundCube_frag:L1,cube_vert:D1,cube_frag:N1,depth_vert:U1,depth_frag:F1,distance_vert:O1,distance_frag:B1,equirect_vert:z1,equirect_frag:k1,linedashed_vert:H1,linedashed_frag:G1,meshbasic_vert:V1,meshbasic_frag:W1,meshlambert_vert:$1,meshlambert_frag:q1,meshmatcap_vert:X1,meshmatcap_frag:Y1,meshnormal_vert:Z1,meshnormal_frag:K1,meshphong_vert:J1,meshphong_frag:j1,meshphysical_vert:Q1,meshphysical_frag:t_,meshtoon_vert:e_,meshtoon_frag:n_,points_vert:i_,points_frag:s_,shadow_vert:r_,shadow_frag:a_,sprite_vert:o_,sprite_frag:l_},So=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $a(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oi(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Qs});r.uniforms.tEquirect.value=e;let a=new _e(s,r),o=e.minFilter;return e.minFilter===hs&&(e.minFilter=$e),new qr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ah=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qr(1,10,null),this._boxMesh=new _e(new Oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===cs||t.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=xm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oh(i,t,e){return new So(i,{minFilter:hs,generateMipmaps:t,type:bi,colorSpace:Na,depthBuffer:e})}function jr(i,t,e){return new Ke({name:i,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:bn,blending:Qs,depthTest:!1,depthWrite:!1})}function vm(i){return jr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xm(i){return jr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var c_=256,_m=256,h_=512,wf=class{constructor(t){this._cubeMapGenerator=new ah(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nh(6/r),16),c_),o=Math.min(2*a,_m),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=oh(a,!1,!1),n.texture.minFilter=$e);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=u_());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===cs||t.mapping===Cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(nh(s),_m),h_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function u_(){return jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Hi={basic:{uniforms:Ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Ln([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Ln([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new oe(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Ln([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Ln([Rt.points,Rt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Ln([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Ln([Rt.common,Rt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Ln([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Ln([Rt.sprite,Rt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Ln([Rt.common,Rt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Ln([Rt.lights,Rt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Hi.physical={uniforms:Ln([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var sh={r:0,b:0,g:0},f_=new ge,zm=new Kt;zm.set(-1,0,0,0,1,0,0,0,1);function d_(i,t,e,n,s,r){let a=new oe(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function x(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let v=w.mapping;(v===cs||v===Cs||v===uo||v===fo)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(S):w=t.get(w)}return w}function g(S){let w=S.background,v=d.get(S);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(S,v));let b=S.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==b){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new wf(i)),v.renderTarget=p.fromTexture(w,b,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function m(S){let w=!1,v=x(S);v===null?M(a,o):v&&v.isColor&&(M(v,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,w){let v=x(w);v&&v.isCubeTexture?(c===void 0&&(c=new _e(new Oi(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:ir(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(f_.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zm),c.material.toneMapped=Se.getTransfer(v.colorSpace)!==Ne,(u!==v||f!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new _e(new ws(2,2),new Ke({name:"BackgroundMaterial",uniforms:ir(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Se.getTransfer(v.colorSpace)!==Ne,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,w){S.getRGB(sh,df(i)),e.buffers.color.setClear(sh.r,sh.g,sh.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,M(a,o)},render:m,addToRenderList:_,dispose:y}}function p_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(I,C,L,U,k){let B=!1,F=f(I,U,L,C);r!==F&&(r=F,c(r.object)),B=d(I,U,L,k),B&&p(I,U,L,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,y(I,C,L,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,C,L,U){let k=U.wireframe===!0,B=n[C.id];B===void 0&&(B={},n[C.id]=B);let F=I.isInstancedMesh===!0?I.id:0,q=B[F];q===void 0&&(q={},B[F]=q);let W=q[L.id];W===void 0&&(W={},q[L.id]=W);let Z=W[k];return Z===void 0&&(Z=h(l()),W[k]=Z),Z}function h(I){let C=[],L=[],U=[];for(let k=0;k<e;k++)C[k]=0,L[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:U,object:I,attributes:{},index:null}}function d(I,C,L,U){let k=r.attributes,B=C.attributes,F=0,q=L.getAttributes();for(let W in q)if(q[W].location>=0){let st=k[W],ft=B[W];if(ft===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(ft=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(ft=I.instanceColor)),st===void 0||st.attribute!==ft||ft&&st.data!==ft.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function p(I,C,L,U){let k={},B=C.attributes,F=0,q=L.getAttributes();for(let W in q)if(q[W].location>=0){let st=B[W];st===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(st=I.instanceColor));let ft={};ft.attribute=st,st&&st.data&&(ft.data=st.data),k[W]=ft,F++}r.attributes=k,r.attributesNum=F,r.index=U}function x(){let I=r.newAttributes;for(let C=0,L=I.length;C<L;C++)I[C]=0}function g(I){m(I,0)}function m(I,C){let L=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;L[I]=1,U[I]===0&&(i.enableVertexAttribArray(I),U[I]=1),k[I]!==C&&(i.vertexAttribDivisor(I,C),k[I]=C)}function _(){let I=r.newAttributes,C=r.enabledAttributes;for(let L=0,U=C.length;L<U;L++)C[L]!==I[L]&&(i.disableVertexAttribArray(L),C[L]=0)}function M(I,C,L,U,k,B,F){F===!0?i.vertexAttribIPointer(I,C,L,k,B):i.vertexAttribPointer(I,C,L,U,k,B)}function y(I,C,L,U){x();let k=U.attributes,B=L.getAttributes(),F=C.defaultAttributeValues;for(let q in B){let W=B[q];if(W.location>=0){let Z=k[q];if(Z===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let st=Z.normalized,ft=Z.itemSize,Ot=t.get(Z);if(Ot===void 0)continue;let J=Ot.buffer,tt=Ot.type,xt=Ot.bytesPerElement,Lt=tt===i.INT||tt===i.UNSIGNED_INT||Z.gpuType===_c;if(Z.isInterleavedBufferAttribute){let dt=Z.data,$t=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Me=Z.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Dt=0;Dt<W.locationSize;Dt++)m(W.location+Dt,dt.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Dt=0;Dt<W.locationSize;Dt++)g(W.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Dt=0;Dt<W.locationSize;Dt++)M(W.location+Dt,ft/W.locationSize,tt,st,$t*xt,(Me+ft/W.locationSize*Dt)*xt,Lt)}else{if(Z.isInstancedBufferAttribute){for(let dt=0;dt<W.locationSize;dt++)m(W.location+dt,Z.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let dt=0;dt<W.locationSize;dt++)g(W.location+dt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let dt=0;dt<W.locationSize;dt++)M(W.location+dt,ft/W.locationSize,tt,st,ft*xt,ft/W.locationSize*dt*xt,Lt)}}else if(F!==void 0){let st=F[q];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(W.location,st);break;case 3:i.vertexAttrib3fv(W.location,st);break;case 4:i.vertexAttrib4fv(W.location,st);break;default:i.vertexAttrib1fv(W.location,st)}}}}_()}function S(){P();for(let I in n){let C=n[I];for(let L in C){let U=C[L];for(let k in U){let B=U[k];for(let F in B)u(B[F].object),delete B[F];delete U[k]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;let C=n[I.id];for(let L in C){let U=C[L];for(let k in U){let B=U[k];for(let F in B)u(B[F].object),delete B[F];delete U[k]}}delete n[I.id]}function v(I){for(let C in n){let L=n[C];for(let U in L){let k=L[U];if(k[I.id]===void 0)continue;let B=k[I.id];for(let F in B)u(B[F].object),delete B[F];delete k[I.id]}}}function b(I){for(let C in n){let L=n[C],U=I.isInstancedMesh===!0?I.id:0,k=L[U];if(k!==void 0){for(let B in k){let F=k[B];for(let q in F)u(F[q].object),delete F[q];delete k[B]}delete L[U],Object.keys(L).length===0&&delete n[C]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function m_(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function g_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==wn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let b=v===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Gn&&v!==Sn&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(te("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:w}}function v_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new _i,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,M=_*4,y=m.clippingState||null;l.value=y,y=u(p,h,M,d);for(let S=0;S!==M;++S)y[S]=e[S];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=d;M!==x;++M,y+=4)a.copy(f[M]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var ym=256,x_=3,__=20,km=256,Hm=16,y_=3,M_=new V,b_=new oe,lh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ah(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=M_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(b_));let g=new qr(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ym,nh(t))}_fromTexture(t,e){t.mapping===cs||t.mapping===Cs?this._setSize(t.image.length===0?ym:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=oh(t,!1,!1),n=Math.log2(t)-x_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=S_(),this._integrationMaterial=w_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Hm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-y_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(km*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=E_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function S_(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${km}u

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
	`)}function w_(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hm}},`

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
	`)}function E_(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${__}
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
	`)}function T_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===uo||d===fo)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new So(p.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===uo||d===fo,x=d===cs||d===Cs;if(p||x){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new lh(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let _=h.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new lh(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===uo?h.mapping=cs:d===fo&&(h.mapping=Cs),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function A_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ii("WebGLRenderer: "+n+" extension not supported."),s}}}function R_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function f(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,M=g.count>=65535?za:Ba,y=new M(Math.ceil(_/3)*6,1),S=y.array;if(x!==null){let v=x.array;m=x.version;for(let b=0,P=0;b<_;b+=3){let A=v[b+0],I=v[b+1],C=v[b+2];S[P++]=A,S[P++]=I,S[P++]=I,S[P++]=C,S[P++]=C,S[P++]=A}}else{m=g.version;for(let v=0,b=0;v<_;v+=3){let P=v+0,A=v+1,I=v+2;S[b++]=P,S[b++]=A,S[b++]=A,S[b++]=I,S[b++]=I,S[b++]=P}}y.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,y)}function h(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function C_(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function P_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function I_(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let P=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*S*4*f),v=new Oa(w,y,S,f);v.type=Sn,v.needsUpdate=!0;let b=M*4;for(let A=0;A<f;A++){let I=g[A],C=m[A],L=_[A],U=y*S*4*A;for(let k=0;k<I.count;k++){let B=k*b;d===!0&&(s.fromBufferAttribute(I,k),w[U+B+0]=s.x,w[U+B+1]=s.y,w[U+B+2]=s.z,w[U+B+3]=0),p===!0&&(s.fromBufferAttribute(C,k),w[U+B+4]=s.x,w[U+B+5]=s.y,w[U+B+6]=s.z,w[U+B+7]=0),x===!0&&(s.fromBufferAttribute(L,k),w[U+B+8]=s.x,w[U+B+9]=s.y,w[U+B+10]=s.z,w[U+B+11]=L.itemSize===4?s.w:1)}}h={count:f,texture:v,size:new kt(y,S)},n.set(o,h),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function L_(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var D_={[qu]:"LINEAR_TONE_MAPPING",[Xu]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[Zu]:"ACES_FILMIC_TONE_MAPPING",[Ju]:"AGX_TONE_MAPPING",[ho]:"NEUTRAL_TONE_MAPPING",[Ku]:"CUSTOM_TONE_MAPPING"};function N_(i,t,e,n,s,r){let a=new Kn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ae;u.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let f=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new _e(u,f),d=new oo(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,M=[],y=!1,S=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let b=0;b<M.length;b++){let P=M[b];P.setSize&&P.setSize(w,v)}},this.setEffects=function(w){M=w,y=M.length>0&&M[0].isRenderPass===!0;let v=a.width,b=a.height;M.length>0&&o===null&&(o=new Kn(v,b,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new Kn(v,b,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new ls(v,b),r===!0&&(c.format=zi,c.type=er)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<M.length;A++){let I=M[A];I.setSize&&I.setSize(v,b),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,v){if(g||w.toneMapping===Bi&&M.length===0)return!1;if(_=v,v!==null){let b=v.width,P=v.height;(a.width!==b||a.height!==P)&&this.setSize(b,P)}return y===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Bi,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=m,g=!0;let v=performance.now(),b=(v-S)/1e3;S=v;let P=a,A=o;for(let I=0;I<M.length;I++){let C=M[I];C.enabled!==!1&&(C.render(w,A,P,b),C.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,f.defines={},Se.getTransfer(p)===Ne&&(f.defines.SRGB_TRANSFER="");let I=D_[x];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(_),w.render(h,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Gm=new nn,Vm=new ls(1,1),Wm=new qa(1),$m=new Oa,qm=new Yl,Xm=new $a,Mm=[],bm=[],Sm=new Float32Array(16),wm=new Float32Array(9),Em=new Float32Array(4);function Qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mm[s];if(r===void 0&&(r=new Float32Array(s),Mm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hh(i,t){let e=bm[t];e===void 0&&(e=new Int32Array(t),bm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function U_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function z_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;Em.set(n),i.uniformMatrix2fv(this.addr,!1,Em),dn(e,n)}}function k_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;wm.set(n),i.uniformMatrix3fv(this.addr,!1,wm),dn(e,n)}}function H_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(fn(e,n))return;Sm.set(n),i.uniformMatrix4fv(this.addr,!1,Sm),dn(e,n)}}function G_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function V_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function $_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function q_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function Y_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function Z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function uh(i){return i.version===0&&(i.compareFunction=hf,i.needsUpdate=!0),i}function K_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uh(Vm):r=Gm,e.setTexture2D(t||r,s)}function J_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qm,s)}function j_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uh(Wm):r=Xm,e.setTextureCube(t||r,s)}function Q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$m,s)}function ty(i){switch(i){case 5126:return U_;case 35664:return F_;case 35665:return O_;case 35666:return B_;case 35674:return z_;case 35675:return k_;case 35676:return H_;case 5124:case 35670:return G_;case 35667:case 35671:return V_;case 35668:case 35672:return W_;case 35669:case 35673:return $_;case 5125:return q_;case 36294:return X_;case 36295:return Y_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return Q_}}function ey(i,t){i.uniform1fv(this.addr,t)}function ny(i,t){let e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function iy(i,t){let e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function sy(i,t){let e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function ry(i,t){let e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ay(i,t){let e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function oy(i,t){let e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ly(i,t){i.uniform1iv(this.addr,t)}function cy(i,t){i.uniform2iv(this.addr,t)}function hy(i,t){i.uniform3iv(this.addr,t)}function uy(i,t){i.uniform4iv(this.addr,t)}function fy(i,t){i.uniform1uiv(this.addr,t)}function dy(i,t){i.uniform2uiv(this.addr,t)}function py(i,t){i.uniform3uiv(this.addr,t)}function my(i,t){i.uniform4uiv(this.addr,t)}function gy(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uh(Vm):a=Gm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function vy(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qm,r[a])}function xy(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=uh(Wm):a=Xm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function _y(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$m,r[a])}function yy(i){switch(i){case 5126:return ey;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return ay;case 35676:return oy;case 5124:case 35670:return ly;case 35667:case 35671:return cy;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return fy;case 36294:return dy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return _y}}var Ef=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ty(e.type)}},Tf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yy(e.type)}},Af=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bf=/(\w+)(\])?(\[|\.)?/g;function Tm(i,t){i.seq.push(t),i.map[t.id]=t}function My(i,t,e){let n=i.name,s=n.length;for(bf.lastIndex=0;;){let r=bf.exec(n),a=bf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tm(e,c===void 0?new Ef(o,i,t):new Tf(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Af(o),Tm(e,f)),e=f}}}var Jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);My(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Am(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var by=37297,Sy=0;function wy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Rm=new Kt;function Ey(i){Se._getMatrix(Rm,Se.workingColorSpace,i);let t=`mat3( ${Rm.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case Ua:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wy(i.getShaderSource(t),o)}else return r}function Ty(i,t){let e=Ey(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ay={[qu]:"Linear",[Xu]:"Reinhard",[Yu]:"Cineon",[Zu]:"ACESFilmic",[Ju]:"AgX",[ho]:"Neutral",[Ku]:"Custom"};function Ry(i,t){let e=Ay[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rh=new V;function Cy(){Se.getLuminanceCoefficients(rh);let i=rh.x.toFixed(4),t=rh.y.toFixed(4),e=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function Iy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ly(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function bo(i){return i!==""}function Pm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Im(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rf(i){return i.replace(Dy,Ny)}function Ny(i,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rf(e)}var Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lm(i){return i.replace(Uy,Fy)}function Fy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dm(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Oy={[js]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function By(i){return Oy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zy={[Cs]:"ENVMAP_MODE_REFRACTION"};function ky(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hy={[vc]:"ENVMAP_BLENDING_MULTIPLY",[$p]:"ENVMAP_BLENDING_MIX",[qp]:"ENVMAP_BLENDING_ADD"};function Gy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hy[i.combine]||"ENVMAP_BLENDING_NONE"}function Vy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=By(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ky(e),f=Gy(e),h=Py(e),d=Iy(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(bo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(bo).join(`
`),g.length>0&&(g+=`
`)):(x=[Dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),g=[Dm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?pe.tonemapping_pars_fragment:"",e.toneMapping!==Bi?Ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Ty("linearToOutputTexel",e.outputColorSpace),Cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),a=Rf(a),a=Pm(a,e),a=Im(a,e),o=Rf(o),o=Pm(o,e),o=Im(o,e),a=Lm(a),o=Lm(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===ff?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ff?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+a,M=m+g+o,y=Am(s,s.VERTEX_SHADER,_),S=Am(s,s.FRAGMENT_SHADER,M);s.attachShader(p,y),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(S)||"",U=I.trim(),k=C.trim(),B=L.trim(),F=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,S);else{let W=Cm(s,y,"vertex"),Z=Cm(s,S,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+W+`
`+Z)}else U!==""?te("WebGLProgram: Program Info Log:",U):(k===""||B==="")&&(q=!1);q&&(A.diagnostics={runnable:F,programLog:U,vertexShader:{log:k,prefix:x},fragmentShader:{log:B,prefix:g}})}s.deleteShader(y),s.deleteShader(S),v=new Jr(s,p),b=Ly(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,by)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var Wy=0,Cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pf(t),e.set(t,n)),n}},Pf=class{constructor(t){this.id=Wy++,this.code=t,this.usedTimes=0}};function $y(i){return i===Ps||i===xo||i===_o}function qy(i,t,e,n,s,r){let a=new Br,o=new Cf,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,P,A,I,C){let L=A.fog,U=I.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=t.get(v.envMap||k,B),q=h[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&te("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let Z=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,st=Z!==void 0?Z.length:0,ft=0;U.morphAttributes.position!==void 0&&(ft=1),U.morphAttributes.normal!==void 0&&(ft=2),U.morphAttributes.color!==void 0&&(ft=3);let Ot,J,tt,xt;if(q){let At=Hi[q];Ot=At.vertexShader,J=At.fragmentShader}else{Ot=v.vertexShader,J=v.fragmentShader;let At=o.getVertexShaderStage(v),de=o.getFragmentShaderStage(v);o.update(v,At,de),tt=At.id,xt=de.id}let Lt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),$t=I.isInstancedMesh===!0,Me=I.isBatchedMesh===!0,Dt=!!v.map,he=!!v.matcap,ue=!!F,Zt=ue&&F.isPMREMTexture===!0,rt=!!v.aoMap,lt=!!v.lightMap,mt=!!v.bumpMap&&v.wireframe===!1,yt=!!v.normalMap,Gt=!!v.displacementMap,Ut=!!v.emissiveMap,Yt=!!v.metalnessMap,re=!!v.roughnessMap,Te=v.anisotropy>0,O=v.clearcoat>0,le=v.diffuseRoughness>0,ee=v.dispersion>0,ne=v.retroreflectivity>0,ct=v.iridescence>0,xe=v.sheen>0,Nt=v.transmission>0,Et=Te&&!!v.anisotropyMap,D=O&&!!v.clearcoatMap,E=O&&!!v.clearcoatNormalMap,$=O&&!!v.clearcoatRoughnessMap,ot=le&&!!v.diffuseRoughnessMap,it=ct&&!!v.iridescenceMap,vt=ct&&!!v.iridescenceThicknessMap,Mt=xe&&!!v.sheenColorMap,et=xe&&!!v.sheenRoughnessMap,nt=!!v.specularMap,_t=!!v.specularColorMap,Ft=!!v.specularIntensityMap,z=Nt&&!!v.transmissionMap,j=Nt&&!!v.thicknessMap,ht=!!v.gradientMap,pt=!!v.alphaMap,wt=v.alphaTest>0,Tt=!!v.alphaHash,ie=!!v.extensions,ut=Bi;v.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let fe=Zt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Wt={shaderID:q,shaderType:v.type,shaderName:v.name,vertexShader:Ot,fragmentShader:J,defines:v.defines,customVertexShaderID:tt,customFragmentShaderID:xt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Me,batchingColor:Me&&I._colorsTexture!==null,instancing:$t,instancingColor:$t&&I.instanceColor!==null,instancingMorph:$t&&I.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Dt,matcap:he,envMap:ue,envMapMode:ue&&F.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?fe.length-1:null,envMapSize:Zt?fe[0].width:null,aoMap:rt,lightMap:lt,bumpMap:mt,normalMap:yt,displacementMap:Gt,emissiveMap:Ut,normalMapObjectSpace:yt&&v.normalMapType===Zp,normalMapTangentSpace:yt&&v.normalMapType===eh,packedNormalMap:yt&&v.normalMapType===eh&&$y(v.normalMap.format),metalnessMap:Yt,roughnessMap:re,anisotropy:Te,anisotropyMap:Et,clearcoat:O,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:le,diffuseRoughnessMap:ot,dispersion:ee,retroreflection:ne,iridescence:ct,iridescenceMap:it,iridescenceThicknessMap:vt,sheen:xe,sheenColorMap:Mt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:_t,specularIntensityMap:Ft,transmission:Nt,transmissionMap:z,thicknessMap:j,gradientMap:ht,opaque:v.transparent===!1&&v.blending===Yr&&v.alphaToCoverage===!1,alphaMap:pt,alphaTest:wt,alphaHash:Tt,combine:v.combine,mapUv:Dt&&d(v.map.channel),aoMapUv:rt&&d(v.aoMap.channel),lightMapUv:lt&&d(v.lightMap.channel),bumpMapUv:mt&&d(v.bumpMap.channel),normalMapUv:yt&&d(v.normalMap.channel),displacementMapUv:Gt&&d(v.displacementMap.channel),emissiveMapUv:Ut&&d(v.emissiveMap.channel),metalnessMapUv:Yt&&d(v.metalnessMap.channel),roughnessMapUv:re&&d(v.roughnessMap.channel),anisotropyMapUv:Et&&d(v.anisotropyMap.channel),clearcoatMapUv:D&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&d(v.sheenRoughnessMap.channel),specularMapUv:nt&&d(v.specularMap.channel),specularColorMapUv:_t&&d(v.specularColorMap.channel),specularIntensityMapUv:Ft&&d(v.specularIntensityMap.channel),transmissionMapUv:z&&d(v.transmissionMap.channel),thicknessMapUv:j&&d(v.thicknessMap.channel),alphaMapUv:pt&&d(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(yt||Te),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Dt||pt),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&yt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ft,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Dt&&v.map.isVideoTexture===!0&&Se.getTransfer(v.map.colorSpace)===Ne,decodeVideoTextureEmissive:Ut&&v.emissiveMap.isVideoTexture===!0&&Se.getTransfer(v.emissiveMap.colorSpace)===Ne,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===sn,flipSided:v.side===bn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ie&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&v.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)b.push(P),b.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(g(b,v),m(b,v)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function m(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let b=h[v.type],P;if(b){let A=Hi[b];P=pm.clone(A.uniforms)}else P=v.uniforms;return P}function M(v,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new Vy(i,b,v,s),c.push(P),u.set(b,P)),P}function y(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:w}}function Xy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Nm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Um(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,g,m){let _=i[t];return _===void 0?(_={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},i[t]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=p,_.materialVariant=a(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=g,_.group=m),t++,_}function l(h,d,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let M=o(h,d,p,x,g,m);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(h,d,p,x,g,m){let _=o(h,d,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function u(h,d){e.length>1&&e.sort(h||Yy),n.length>1&&n.sort(d||Nm),s.length>1&&s.sort(d||Nm)}function f(){for(let h=t,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Zy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Um,i.set(n,[a])):s>=r.length?(a=new Um,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ky(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new oe};break;case"SpotLight":e={position:new V,direction:new V,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Jy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jy=0;function Qy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tM(i){let t=new Ky,e=Jy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new ge,a=new ge;function o(c){let u=0,f=0,h=0,d=0,p=0,x=0,g=0,m=0,_=0,M=0,y=0,S=0,w=0,v=0,b=0,P=0;c.sort(Qy);for(let I=0,C=c.length;I<C;I++){let L=c[I],U=L.color,k=L.intensity,B=L.distance,F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ps?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=U.r*k,f+=U.g*k,h+=U.b*k;else if(L.isSunLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Z=e.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=F;let st=W.getViewportCount();for(let ft=0;ft<st;ft++)n.sunShadowMatrix[x+ft]=W.getMatrix(ft),n.sunShadowCascade[x+ft]=W._cascadeData[ft];x+=st,p++}n.sun[d]=q,d++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Z=e.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=L.shadow.matrix,S++}n.directional[g]=q,g++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(U).multiplyScalar(k),q.distance=B,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[_]=q;let W=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,W.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[_]=W.matrix,L.castShadow){let Z=e.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=F,v++}_++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(U).multiplyScalar(k),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=q,M++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let W=L.shadow,Z=e.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=L.shadow.matrix,w++}n.point[m]=q,m++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(k),q.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[y]=q,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==w||A.numSpotShadows!==v||A.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=M,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,A.sunLength=d,A.directionalLength=g,A.pointLength=m,A.spotLength=_,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=w,A.numSpotShadows=v,A.numSpotMaps=b,n.version=jy++)}function l(c,u){let f=0,h=0,d=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Fm(i){let t=new tM(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function eM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Fm(i),t.set(s,[o])):r>=a.length?(o=new Fm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var nM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iM=`uniform sampler2D shadow_pass;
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
}`,sM=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],rM=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Om=new ge,Mo=new V,Sf=new V;function aM(i,t,e){let n=new Fi,s=new kt,r=new kt,a=new Ue,o=new Wr,l=new ic,c={},u=e.maxTextureSize,f={[Rs]:bn,[bn]:Rs,[sn]:sn},h=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:nM,fragmentShader:iM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ae;p.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _e(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let m=this.type;this.render=function(w,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Tp&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Qs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=m!==this.type;L&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=w.length;U<k;U++){let B=w[U],F=B.shadow;if(F===void 0){te("WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let q=F.getFrameExtents();s.multiply(q),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,F.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||L===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Xr){if(B.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Kn(s.x,s.y,{format:Ps,type:bi,minFilter:$e,magFilter:$e,generateMipmaps:!1}),F.map.texture.name=B.name+".shadowMap",F.map.depthTexture=new ls(s.x,s.y,Sn),F.map.depthTexture.name=B.name+".shadowMapDepth",F.map.depthTexture.format=Li,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ze,F.map.depthTexture.magFilter=Ze}else B.isPointLight?(F.map=new So(s.x),F.map.depthTexture=new qa(s.x,Mi)):(F.map=new Kn(s.x,s.y),F.map.depthTexture=new ls(s.x,s.y,Mi)),F.map.depthTexture.name=B.name+".shadowMap",F.map.depthTexture.format=Li,this.type===js?(F.map.depthTexture.compareFunction=W?cf:lf,F.map.depthTexture.minFilter=$e,F.map.depthTexture.magFilter=$e):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ze,F.map.depthTexture.magFilter=Ze);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Z=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();B.isPointLight!==!0&&F.updateMatrices(B,b);let st=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let ft=0;ft<Z;ft++){let Ot=F.getCamera(ft);if(B.isPointLight){let J=F.camera,tt=F.matrix,xt=B.distance||J.far;xt!==J.far&&(J.far=xt,J.updateProjectionMatrix()),Mo.setFromMatrixPosition(B.matrixWorld),J.position.copy(Mo),Sf.copy(J.position),Sf.add(sM[ft]),J.up.copy(rM[ft]),J.lookAt(Sf),J.updateMatrixWorld(),tt.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Om.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Om,J.coordinateSystem,J.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(F.map),i.clear());let J=F.getViewport(ft);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),C.viewport(a)}n=F.getFrustum(ft),y(v,b,Ot,B,st,this.type)}F.isPointLightShadow!==!0&&this.type===Xr&&_(F,b),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,A,I)};function _(w,v){let b=t.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Kn(s.x,s.y,{format:Ps,type:bi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,b,h,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,b,d,x,null)}function M(w,v,b,P){let A=null,I=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=b.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let C=A.uuid,L=v.uuid,U=c[C];U===void 0&&(U={},c[C]=U);let k=U[L];k===void 0&&(k=A.clone(),U[L]=k,v.addEventListener("dispose",S)),A=k}if(A.visible=v.visible,A.wireframe=v.wireframe,P===Xr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:f[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let C=i.properties.get(A);C.light=b}return A}function y(w,v,b,P,A,I){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Xr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let U=t.update(w),k=w.material;if(Array.isArray(k)){let B=U.groups;for(let F=0,q=B.length;F<q;F++){let W=B[F],Z=k[W.materialIndex];if(Z&&Z.visible){let st=M(w,Z,P,I);w.onBeforeShadow(i,w,v,b,U,st,W),i.renderBufferDirect(b,null,U,st,w,W),w.onAfterShadow(i,w,v,b,U,st,W)}}}else if(k.visible){let B=M(w,k,P,I);w.onBeforeShadow(i,w,v,b,U,B,null),i.renderBufferDirect(b,null,U,B,w,null),w.onAfterShadow(i,w,v,b,U,B,null)}}let L=w.children;for(let U=0,k=L.length;U<k;U++)y(L[U],v,b,P,A,I)}function S(w){w.target.removeEventListener("dispose",S);for(let b in c){let P=c[b],A=w.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function oM(i,t){function e(){let z=!1,j=new Ue,ht=null,pt=new Ue(0,0,0,0);return{setMask:function(wt){ht!==wt&&!z&&(i.colorMask(wt,wt,wt,wt),ht=wt)},setLocked:function(wt){z=wt},setClear:function(wt,Tt,ie,ut,fe){fe===!0&&(wt*=ut,Tt*=ut,ie*=ut),j.set(wt,Tt,ie,ut),pt.equals(j)===!1&&(i.clearColor(wt,Tt,ie,ut),pt.copy(j))},reset:function(){z=!1,ht=null,pt.set(-1,0,0,0)}}}function n(){let z=!1,j=!1,ht=null,pt=null,wt=null;return{setReversed:function(Tt){if(j!==Tt){let ie=t.get("EXT_clip_control");Tt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),j=Tt;let ut=wt;wt=null,this.setClear(ut)}},getReversed:function(){return j},setTest:function(Tt){Tt?dt(i.DEPTH_TEST):$t(i.DEPTH_TEST)},setMask:function(Tt){ht!==Tt&&!z&&(i.depthMask(Tt),ht=Tt)},setFunc:function(Tt){if(j&&(Tt=rm[Tt]),pt!==Tt){switch(Tt){case Ul:i.depthFunc(i.NEVER);break;case Fl:i.depthFunc(i.ALWAYS);break;case Ol:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case Bl:i.depthFunc(i.EQUAL);break;case zl:i.depthFunc(i.GEQUAL);break;case kl:i.depthFunc(i.GREATER);break;case Hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=Tt}},setLocked:function(Tt){z=Tt},setClear:function(Tt){wt!==Tt&&(wt=Tt,j&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){z=!1,ht=null,pt=null,wt=null,j=!1}}}function s(){let z=!1,j=null,ht=null,pt=null,wt=null,Tt=null,ie=null,ut=null,fe=null;return{setTest:function(Wt){z||(Wt?dt(i.STENCIL_TEST):$t(i.STENCIL_TEST))},setMask:function(Wt){j!==Wt&&!z&&(i.stencilMask(Wt),j=Wt)},setFunc:function(Wt,At,de){(ht!==Wt||pt!==At||wt!==de)&&(i.stencilFunc(Wt,At,de),ht=Wt,pt=At,wt=de)},setOp:function(Wt,At,de){(Tt!==Wt||ie!==At||ut!==de)&&(i.stencilOp(Wt,At,de),Tt=Wt,ie=At,ut=de)},setLocked:function(Wt){z=Wt},setClear:function(Wt){fe!==Wt&&(i.clearStencil(Wt),fe=Wt)},reset:function(){z=!1,j=null,ht=null,pt=null,wt=null,Tt=null,ie=null,ut=null,fe=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,_=null,M=null,y=null,S=null,w=null,v=null,b=new oe(0,0,0),P=0,A=!1,I=null,C=null,L=null,U=null,k=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,q=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=q>=2);let Z=null,st={},ft=i.getParameter(i.SCISSOR_BOX),Ot=i.getParameter(i.VIEWPORT),J=new Ue().fromArray(ft),tt=new Ue().fromArray(Ot);function xt(z,j,ht,pt){let wt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(z,Tt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<ht;ie++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(j+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Tt}let Lt={};Lt[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(Dr),yt(!1),Gt(Hu),dt(i.CULL_FACE),lt(Qs);function dt(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function $t(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Me(z,j){return z===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===j&&h[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),h[i.DRAW_FRAMEBUFFER]=j,h[i.READ_FRAMEBUFFER]=j,!0):h[z]===j?!1:(i.bindFramebuffer(z,j),h[z]=j,!0)}function Dt(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),h[z]||null}function he(z,j){let ht=p,pt=!1;if(z){ht=d.get(j),ht===void 0&&(ht=[],d.set(j,ht));let wt=z.textures;if(ht.length!==wt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,ie=wt.length;Tt<ie;Tt++)ht[Tt]=i.COLOR_ATTACHMENT0+Tt;ht.length=wt.length,pt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,pt=!0);pt&&i.drawBuffers(ht)}function ue(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let Zt={[tr]:i.FUNC_ADD,[Rp]:i.FUNC_SUBTRACT,[Cp]:i.FUNC_REVERSE_SUBTRACT};Zt[Pp]=i.MIN,Zt[Ip]=i.MAX;let rt={[Lp]:i.ZERO,[Dp]:i.ONE,[Np]:i.SRC_COLOR,[Wu]:i.SRC_ALPHA,[kp]:i.SRC_ALPHA_SATURATE,[Bp]:i.DST_COLOR,[Fp]:i.DST_ALPHA,[Up]:i.ONE_MINUS_SRC_COLOR,[$u]:i.ONE_MINUS_SRC_ALPHA,[zp]:i.ONE_MINUS_DST_COLOR,[Op]:i.ONE_MINUS_DST_ALPHA,[Hp]:i.CONSTANT_COLOR,[Gp]:i.ONE_MINUS_CONSTANT_COLOR,[Vp]:i.CONSTANT_ALPHA,[Wp]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(z,j,ht,pt,wt,Tt,ie,ut,fe,Wt){if(z===Qs){g===!0&&($t(i.BLEND),g=!1);return}if(g===!1&&(dt(i.BLEND),g=!0),z!==Ap){if(z!==m||Wt!==A){if((_!==tr||S!==tr)&&(i.blendEquation(i.FUNC_ADD),_=tr,S=tr),Wt)switch(z){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFunc(i.ONE,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",z);break}else switch(z){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gu:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",z);break}M=null,y=null,w=null,v=null,b.set(0,0,0),P=0,m=z,A=Wt}return}wt=wt||j,Tt=Tt||ht,ie=ie||pt,(j!==_||wt!==S)&&(i.blendEquationSeparate(Zt[j],Zt[wt]),_=j,S=wt),(ht!==M||pt!==y||Tt!==w||ie!==v)&&(i.blendFuncSeparate(rt[ht],rt[pt],rt[Tt],rt[ie]),M=ht,y=pt,w=Tt,v=ie),(ut.equals(b)===!1||fe!==P)&&(i.blendColor(ut.r,ut.g,ut.b,fe),b.copy(ut),P=fe),m=z,A=!1}function mt(z,j){z.side===sn?$t(i.CULL_FACE):dt(i.CULL_FACE);let ht=z.side===bn;j&&(ht=!ht),yt(ht),z.blending===Yr&&z.transparent===!1?lt(Qs):lt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let pt=z.stencilWrite;o.setTest(pt),pt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Yt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):$t(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(z){I!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),I=z)}function Gt(z){z!==wp?(dt(i.CULL_FACE),z!==C&&(z===Hu?i.cullFace(i.BACK):z===Ep?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$t(i.CULL_FACE),C=z}function Ut(z){z!==L&&(F&&i.lineWidth(z),L=z)}function Yt(z,j,ht){z?(dt(i.POLYGON_OFFSET_FILL),(U!==j||k!==ht)&&(U=j,k=ht,a.getReversed()&&(j=-j,ht=-ht),i.polygonOffset(j,ht))):$t(i.POLYGON_OFFSET_FILL)}function re(z){z?dt(i.SCISSOR_TEST):$t(i.SCISSOR_TEST)}function Te(z){z===void 0&&(z=i.TEXTURE0+B-1),Z!==z&&(i.activeTexture(z),Z=z)}function O(z,j,ht){ht===void 0&&(Z===null?ht=i.TEXTURE0+B-1:ht=Z);let pt=st[ht];pt===void 0&&(pt={type:void 0,texture:void 0},st[ht]=pt),(pt.type!==z||pt.texture!==j)&&(Z!==ht&&(i.activeTexture(ht),Z=ht),i.bindTexture(z,j||Lt[z]),pt.type=z,pt.texture=j)}function le(){let z=st[Z];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(z){Qt("WebGLState:",z)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(z){Qt("WebGLState:",z)}}function ct(){try{i.texSubImage2D(...arguments)}catch(z){Qt("WebGLState:",z)}}function xe(){try{i.texSubImage3D(...arguments)}catch(z){Qt("WebGLState:",z)}}function Nt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Qt("WebGLState:",z)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Qt("WebGLState:",z)}}function D(){try{i.texStorage2D(...arguments)}catch(z){Qt("WebGLState:",z)}}function E(){try{i.texStorage3D(...arguments)}catch(z){Qt("WebGLState:",z)}}function $(){try{i.texImage2D(...arguments)}catch(z){Qt("WebGLState:",z)}}function ot(){try{i.texImage3D(...arguments)}catch(z){Qt("WebGLState:",z)}}function it(z){return f[z]!==void 0?f[z]:i.getParameter(z)}function vt(z,j){f[z]!==j&&(i.pixelStorei(z,j),f[z]=j)}function Mt(z){J.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),J.copy(z))}function et(z){tt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),tt.copy(z))}function nt(z,j){let ht=c.get(j);ht===void 0&&(ht=new WeakMap,c.set(j,ht));let pt=ht.get(z);pt===void 0&&(pt=i.getUniformBlockIndex(j,z.name),i.uniformBlockBinding(j,pt,pt),ht.set(z,pt))}function _t(z,j,ht){let wt=c.get(j).get(z);l[wt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,ht),l[wt]=ht)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Z=null,st={},h={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,_=null,M=null,y=null,S=null,w=null,v=null,b=new oe(0,0,0),P=0,A=!1,I=null,C=null,L=null,U=null,k=null,J.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:$t,bindFramebuffer:Me,getBoundFramebuffer:Dt,drawBuffers:he,useProgram:ue,setBlending:lt,setMaterial:mt,setFlipSided:yt,setCullFace:Gt,setLineWidth:Ut,setPolygonOffset:Yt,setScissorTest:re,activeTexture:Te,bindTexture:O,unbindTexture:le,compressedTexImage2D:ee,compressedTexImage3D:ne,texImage2D:$,texImage3D:ot,pixelStorei:vt,getParameter:it,updateUBOMapping:nt,uniformBlockBinding:_t,texStorage2D:D,texStorage3D:E,texSubImage2D:ct,texSubImage3D:xe,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Et,scissor:Mt,viewport:et,reset:Ft}}function lM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return g?new OffscreenCanvas(D,E):Ur("canvas")}function _(D,E,$){let ot=1,it=Et(D);if((it.width>$||it.height>$)&&(ot=$/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let vt=Math.floor(ot*it.width),Mt=Math.floor(ot*it.height);h===void 0&&(h=m(vt,Mt));let et=E?m(vt,Mt):h;return et.width=vt,et.height=Mt,et.getContext("2d").drawImage(D,0,0,vt,Mt),te("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+vt+"x"+Mt+")."),et}else return"data"in D&&te("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),D;return D}function M(D){return D.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function y(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(D,E,$,ot,it,vt=!1){if(D!==null){if(i[D]!==void 0)return i[D];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Mt;ot&&(Mt=t.get("EXT_texture_norm16"),Mt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=E;if(E===i.RED&&($===i.FLOAT&&(et=i.R32F),$===i.HALF_FLOAT&&(et=i.R16F),$===i.UNSIGNED_BYTE&&(et=i.R8),$===i.UNSIGNED_SHORT&&Mt&&(et=Mt.R16_EXT),$===i.SHORT&&Mt&&(et=Mt.R16_SNORM_EXT)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(et=i.R8UI),$===i.UNSIGNED_SHORT&&(et=i.R16UI),$===i.UNSIGNED_INT&&(et=i.R32UI),$===i.BYTE&&(et=i.R8I),$===i.SHORT&&(et=i.R16I),$===i.INT&&(et=i.R32I)),E===i.RG&&($===i.FLOAT&&(et=i.RG32F),$===i.HALF_FLOAT&&(et=i.RG16F),$===i.UNSIGNED_BYTE&&(et=i.RG8),$===i.UNSIGNED_SHORT&&Mt&&(et=Mt.RG16_EXT),$===i.SHORT&&Mt&&(et=Mt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(et=i.RG8UI),$===i.UNSIGNED_SHORT&&(et=i.RG16UI),$===i.UNSIGNED_INT&&(et=i.RG32UI),$===i.BYTE&&(et=i.RG8I),$===i.SHORT&&(et=i.RG16I),$===i.INT&&(et=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(et=i.RGB8UI),$===i.UNSIGNED_SHORT&&(et=i.RGB16UI),$===i.UNSIGNED_INT&&(et=i.RGB32UI),$===i.BYTE&&(et=i.RGB8I),$===i.SHORT&&(et=i.RGB16I),$===i.INT&&(et=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),$===i.UNSIGNED_INT&&(et=i.RGBA32UI),$===i.BYTE&&(et=i.RGBA8I),$===i.SHORT&&(et=i.RGBA16I),$===i.INT&&(et=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_SHORT&&Mt&&(et=Mt.RGB16_EXT),$===i.SHORT&&Mt&&(et=Mt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),E===i.RGBA){let nt=vt?Ua:Se.getTransfer(it);$===i.FLOAT&&(et=i.RGBA32F),$===i.HALF_FLOAT&&(et=i.RGBA16F),$===i.UNSIGNED_BYTE&&(et=nt===Ne?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Mt&&(et=Mt.RGBA16_EXT),$===i.SHORT&&Mt&&(et=Mt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(D,E){let $;return D?E===null||E===Mi||E===er?$=i.DEPTH24_STENCIL8:E===Sn?$=i.DEPTH32F_STENCIL8:E===Kr&&($=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Mi||E===er?$=i.DEPTH_COMPONENT24:E===Sn?$=i.DEPTH_COMPONENT32F:E===Kr&&($=i.DEPTH_COMPONENT16),$}function b(D,E){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ze&&D.minFilter!==$e?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function P(D){let E=new WeakRef(D);n.get(D).__ref=E,p.add(E),x.register(D,E,E)}function A(D){let E=n.get(D).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function I(D){L(D.target)}function C(D){U(D.target)}function L(D){D.removeEventListener("dispose",I),A(D),B(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&f.delete(D)}function U(D){D.removeEventListener("dispose",C),A(D),q(D)}function k(){for(let D of p){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):L(E))}p.clear(),f.clear()}function B(D){let E=n.get(D);if(E.__webglInit===void 0)return;let $=D.source,ot=d.get($);if(ot){let it=ot[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&F(D),Object.keys(ot).length===0&&d.delete($)}n.remove(D)}function F(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let $=D.source,ot=d.get($);delete ot[E.__cacheKey],a.memory.textures--}function q(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let $=D.depthTexture;if($&&$.renderTarget===D&&L($),D.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let vt=0;vt<E.__webglFramebuffer[it].length;vt++)i.deleteFramebuffer(E.__webglFramebuffer[it][vt]);else i.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)i.deleteFramebuffer(E.__webglFramebuffer[it]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ot=D.textures;for(let it=0,vt=ot.length;it<vt;it++){let Mt=n.get(ot[it]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),a.memory.textures--),n.remove(ot[it])}n.remove(D)}let W=0;function Z(){W=0}function st(){return W}function ft(D){W=D}function Ot(){let D=W;return D>=s.maxTextures&&te("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,D}function J(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function tt(D,E){let $=n.get(D);if(D.isVideoTexture&&xe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let ot=D.image;if(ot===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{lt($,D,E);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function xt(D,E){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){lt($,D,E);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function Lt(D,E){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){lt($,D,E);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function dt(D,E){let $=n.get(D);if(D.version>0&&$.__version!==D.version){mt($,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}let $t={[Gl]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[Vl]:i.MIRRORED_REPEAT},Me={[Ze]:i.NEAREST,[xc]:i.NEAREST_MIPMAP_NEAREST,[Qu]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[Xp]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},Dt={[Jp]:i.NEVER,[hf]:i.ALWAYS,[jp]:i.LESS,[lf]:i.LEQUAL,[Qp]:i.EQUAL,[cf]:i.GEQUAL,[tm]:i.GREATER,[em]:i.NOTEQUAL};function he(D,E){let $=E.magFilter,ot=E.minFilter;if(E.type===Sn&&E.format!==Li&&E.format!==zi&&t.has("OES_texture_float_linear")===!1&&(($!==Ze||ot!==Ze&&ot!==xc)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Ze,ot=ot!==Ze&&ot!==$e&&E.mipmaps.length>0?xc:Ze),i.texParameteri(D,i.TEXTURE_WRAP_S,$t[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,$t[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,$t[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Me[$]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Me[ot]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Dt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ze||E.minFilter!==Qu&&E.minFilter!==hs||E.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ue(D,E){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",I),P(E));let ot=E.source,it=d.get(ot);it===void 0&&(it={},d.set(ot,it));let vt=J(E);if(vt!==D.__cacheKey){it[vt]===void 0&&(it[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),it[vt].usedTimes++;let Mt=it[D.__cacheKey];Mt!==void 0&&(it[D.__cacheKey].usedTimes--,Mt.usedTimes===0&&F(E)),D.__cacheKey=vt,D.__webglTexture=it[vt].texture}return $}function Zt(D,E,$){return Math.floor(Math.floor(D/$)/E)}function rt(D,E,$,ot){let vt=D.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,ot,E.data);else{vt.sort((Ft,z)=>Ft.start-z.start);let Mt=0;for(let Ft=1;Ft<vt.length;Ft++){let z=vt[Mt],j=vt[Ft],ht=z.start+z.count,pt=Zt(j.start,E.width,4),wt=Zt(z.start,E.width,4);j.start<=ht+1&&pt===wt&&Zt(j.start+j.count-1,E.width,4)===pt?z.count=Math.max(z.count,j.start+j.count-z.start):(++Mt,vt[Mt]=j)}vt.length=Mt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ft=0,z=vt.length;Ft<z;Ft++){let j=vt[Ft],ht=Math.floor(j.start/4),pt=Math.ceil(j.count/4),wt=ht%E.width,Tt=Math.floor(ht/E.width),ie=pt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Tt,ie,ut,$,ot,E.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function lt(D,E,$){let ot=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ot=i.TEXTURE_3D);let it=ue(D,E),vt=E.source;e.bindTexture(ot,D.__webglTexture,i.TEXTURE0+$);let Mt=n.get(vt);if(vt.version!==Mt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ut=Se.getPrimaries(Se.workingColorSpace),fe=E.colorSpace===un?null:Se.getPrimaries(E.colorSpace),Wt=E.colorSpace===un||ut===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let nt=_(E.image,!1,s.maxTextureSize);nt=Nt(E,nt);let _t=r.convert(E.format,E.colorSpace),Ft=r.convert(E.type),z=w(E.internalFormat,_t,Ft,E.normalized,E.colorSpace,E.isVideoTexture);he(ot,E);let j,ht=E.mipmaps,pt=E.isVideoTexture!==!0,wt=Mt.__version===void 0||it===!0,Tt=vt.dataReady,ie=b(E,nt);if(E.isDepthTexture)z=v(E.format===zi,E.type),wt&&(pt?e.texStorage2D(i.TEXTURE_2D,1,z,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,z,nt.width,nt.height,0,_t,Ft,null));else if(E.isDataTexture)if(ht.length>0){pt&&wt&&e.texStorage2D(i.TEXTURE_2D,ie,z,ht[0].width,ht[0].height);for(let ut=0,fe=ht.length;ut<fe;ut++)j=ht[ut],pt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,j.width,j.height,_t,Ft,j.data):e.texImage2D(i.TEXTURE_2D,ut,z,j.width,j.height,0,_t,Ft,j.data);E.generateMipmaps=!1}else pt?(wt&&e.texStorage2D(i.TEXTURE_2D,ie,z,nt.width,nt.height),Tt&&rt(E,nt,_t,Ft)):e.texImage2D(i.TEXTURE_2D,0,z,nt.width,nt.height,0,_t,Ft,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){pt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,z,ht[0].width,ht[0].height,nt.depth);for(let ut=0,fe=ht.length;ut<fe;ut++)if(j=ht[ut],E.format!==wn)if(_t!==null)if(pt){if(Tt)if(E.layerUpdates.size>0){let Wt=gf(j.width,j.height,E.format,E.type);for(let At of E.layerUpdates){let de=j.data.subarray(At*Wt/j.data.BYTES_PER_ELEMENT,(At+1)*Wt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,At,j.width,j.height,1,_t,de)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,nt.depth,_t,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,z,j.width,j.height,nt.depth,0,j.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,nt.depth,_t,Ft,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,z,j.width,j.height,nt.depth,0,_t,Ft,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{pt&&wt&&e.texStorage2D(i.TEXTURE_2D,ie,z,ht[0].width,ht[0].height);for(let ut=0,fe=ht.length;ut<fe;ut++)j=ht[ut],E.format!==wn?_t!==null?pt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,j.width,j.height,_t,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,z,j.width,j.height,0,j.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,j.width,j.height,_t,Ft,j.data):e.texImage2D(i.TEXTURE_2D,ut,z,j.width,j.height,0,_t,Ft,j.data)}else if(E.isDataArrayTexture)if(pt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,z,nt.width,nt.height,nt.depth),Tt)if(E.layerUpdates.size>0){let ut=gf(nt.width,nt.height,E.format,E.type);for(let fe of E.layerUpdates){let Wt=nt.data.subarray(fe*ut/nt.data.BYTES_PER_ELEMENT,(fe+1)*ut/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,nt.width,nt.height,1,_t,Ft,Wt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,_t,Ft,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,nt.width,nt.height,nt.depth,0,_t,Ft,nt.data);else if(E.isData3DTexture)pt?(wt&&e.texStorage3D(i.TEXTURE_3D,ie,z,nt.width,nt.height,nt.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,_t,Ft,nt.data)):e.texImage3D(i.TEXTURE_3D,0,z,nt.width,nt.height,nt.depth,0,_t,Ft,nt.data);else if(E.isFramebufferTexture){if(wt)if(pt)e.texStorage2D(i.TEXTURE_2D,ie,z,nt.width,nt.height);else{let ut=nt.width,fe=nt.height;for(let Wt=0;Wt<ie;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,z,ut,fe,0,_t,Ft,null),ut>>=1,fe>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ut){ut.appendChild(nt),f.add(E),ut.onpaint=de=>{let on=de.changedElements;for(let di of f)on.includes(di.image)&&(di.needsUpdate=!0)},ut.requestPaint();return}let fe;try{fe=ut.getElementImageDefaultSize(nt)}catch(de){if(de.name!=="InvalidStateError")throw de;ut.requestPaint();return}let Wt=Math.ceil(fe.width),At=Math.ceil(fe.height);if(Wt===0||At===0)return;(wt||D.__width!==Wt||D.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Wt,At,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Wt,D.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Wt,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(pt&&wt){let ut=Et(ht[0]);e.texStorage2D(i.TEXTURE_2D,ie,z,ut.width,ut.height)}for(let ut=0,fe=ht.length;ut<fe;ut++)j=ht[ut],pt?Tt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,_t,Ft,j):e.texImage2D(i.TEXTURE_2D,ut,z,_t,Ft,j);E.generateMipmaps=!1}else if(pt){if(wt){let ut=Et(nt);e.texStorage2D(i.TEXTURE_2D,ie,z,ut.width,ut.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Ft,nt)}else e.texImage2D(i.TEXTURE_2D,0,z,_t,Ft,nt);M(E)&&E.mipmapsAutoUpdate===!0&&y(ot),Mt.__version=vt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function mt(D,E,$){if(E.image.length!==6)return;let ot=ue(D,E),it=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+$);let vt=n.get(it);if(it.version!==vt.__version||ot===!0){e.activeTexture(i.TEXTURE0+$);let Mt=Se.getPrimaries(Se.workingColorSpace),et=E.colorSpace===un?null:Se.getPrimaries(E.colorSpace),nt=E.colorSpace===un||Mt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let _t=E.isCompressedTexture||E.image[0].isCompressedTexture,Ft=E.image[0]&&E.image[0].isDataTexture,z=[];for(let At=0;At<6;At++)!_t&&!Ft?z[At]=_(E.image[At],!0,s.maxCubemapSize):z[At]=Ft?E.image[At].image:E.image[At],z[At]=Nt(E,z[At]);let j=z[0],ht=r.convert(E.format,E.colorSpace),pt=r.convert(E.type),wt=w(E.internalFormat,ht,pt,E.normalized,E.colorSpace),Tt=E.isVideoTexture!==!0,ie=vt.__version===void 0||ot===!0,ut=it.dataReady,fe=b(E,j);he(i.TEXTURE_CUBE_MAP,E);let Wt;if(E.isDepthTexture){if(wt=v(E.format===zi,E.type),ie)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,j.width,j.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,j.width,j.height,0,ht,pt,null)}else if(_t){Tt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,wt,j.width,j.height);for(let At=0;At<6;At++){Wt=z[At].mipmaps;for(let de=0;de<Wt.length;de++){let on=Wt[de];E.format!==wn?ht!==null?Tt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de,0,0,on.width,on.height,ht,on.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de,wt,on.width,on.height,0,on.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de,0,0,on.width,on.height,ht,pt,on.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de,wt,on.width,on.height,0,ht,pt,on.data)}}}else{if(Wt=E.mipmaps,Tt&&ie){Wt.length>0&&fe++;let At=Et(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,wt,At.width,At.height)}for(let At=0;At<6;At++)if(Ft){Tt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,z[At].width,z[At].height,ht,pt,z[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,z[At].width,z[At].height,0,ht,pt,z[At].data);for(let de=0;de<Wt.length;de++){let di=Wt[de].image[At].image;Tt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de+1,0,0,di.width,di.height,ht,pt,di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de+1,wt,di.width,di.height,0,ht,pt,di.data)}}else{Tt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ht,pt,z[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,wt,ht,pt,z[At]);for(let de=0;de<Wt.length;de++){let on=Wt[de];Tt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de+1,0,0,ht,pt,on.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de+1,wt,ht,pt,on.image[At])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),vt.__version=it.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function yt(D,E,$,ot,it,vt){let Mt=r.convert($.format,$.colorSpace),et=r.convert($.type),nt=w($.internalFormat,Mt,et,$.normalized,$.colorSpace),_t=n.get(E),Ft=n.get($);if(Ft.__renderTarget=E,!_t.__hasExternalTextures){let z=Math.max(1,E.width>>vt),j=Math.max(1,E.height>>vt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,vt,nt,z,j,E.depth,0,Mt,et,null):e.texImage2D(it,vt,nt,z,j,0,Mt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,it,Ft.__webglTexture,0,ne(E)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,it,Ft.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(D,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let ot=E.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,vt=v(E.stencilBuffer,it),Mt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(E),vt,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(E),vt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,vt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,D)}else{let ot=E.textures;for(let it=0;it<ot.length;it++){let vt=ot[it],Mt=r.convert(vt.format,vt.colorSpace),et=r.convert(vt.type),nt=w(vt.internalFormat,Mt,et,vt.normalized,vt.colorSpace);ct(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(E),nt,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(E),nt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,nt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(D,E,$){let ot=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(E.depthTexture);it.__renderTarget=E;let vt=ot?E.depthTexture.image[0]:E.depthTexture.image;(!it.__webglTexture||vt.width!==E.width||vt.height!==E.height)&&(vt.width=E.width,vt.height=E.height,E.depthTexture.needsUpdate=!0),ot?dt(E.depthTexture,0):tt(E.depthTexture,0);let Mt=it.__webglTexture,et=ne(E),nt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,_t=E.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Li)ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,nt,Mt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,_t,nt,Mt,0);else if(E.depthTexture.format===zi)ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,nt,Mt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,_t,nt,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(D){let E=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let ot=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ot){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=ot}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let ot=0;ot<6;ot++)Ut(E.__webglFramebuffer[ot],D,ot);else D.texture.mipmaps.length>0?Ut(E.__webglFramebuffer[0],D,0):Ut(E.__webglFramebuffer,D,0);else if($){E.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ot]),E.__webglDepthbuffer[ot]===void 0)E.__webglDepthbuffer[ot]=i.createRenderbuffer(),Gt(E.__webglDepthbuffer[ot],D,!1);else{let it=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,vt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Gt(E.__webglDepthbuffer,D,!1);else{let it=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(D,E,$){let ot=n.get(D);E!==void 0&&yt(ot.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Yt(D)}function Te(D){let E=D.texture,$=n.get(D),ot=n.get(E);D.addEventListener("dispose",C),P(D);let it=D.textures,vt=D.isWebGLCubeRenderTarget===!0,Mt=it.length>1;if(Mt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=E.version,a.memory.textures++),vt){$.__webglFramebuffer=[];for(let et=0;et<6;et++)if(E.mipmaps.length>0){$.__webglFramebuffer[et]=[];for(let nt=0;nt<E.mipmaps.length;nt++)$.__webglFramebuffer[et][nt]=i.createFramebuffer()}else $.__webglFramebuffer[et]=i.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let et=0;et<E.mipmaps.length;et++)$.__webglFramebuffer[et]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let et=0,nt=it.length;et<nt;et++){let _t=n.get(it[et]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&ct(D)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let et=0;et<it.length;et++){let nt=it[et];$.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[et]);let _t=r.convert(nt.format,nt.colorSpace),Ft=r.convert(nt.type),z=w(nt.internalFormat,_t,Ft,nt.normalized,nt.colorSpace,D.isXRRenderTarget===!0),j=ne(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,z,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,$.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),he(i.TEXTURE_CUBE_MAP,E);for(let et=0;et<6;et++)if(E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)yt($.__webglFramebuffer[et][nt],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else yt($.__webglFramebuffer[et],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);M(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let et=0,nt=it.length;et<nt;et++){let _t=it[et],Ft=n.get(_t),z=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,Ft.__webglTexture),he(z,_t),yt($.__webglFramebuffer,D,_t,i.COLOR_ATTACHMENT0+et,z,0),M(_t)&&y(z)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(et=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ot.__webglTexture),he(et,E),E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)yt($.__webglFramebuffer[nt],D,E,i.COLOR_ATTACHMENT0,et,nt);else yt($.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,et,0);M(E)?y(et):E.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Yt(D)}function O(D){let E=D.textures;for(let $=0,ot=E.length;$<ot;$++){let it=E[$];if(M(it)&&it.mipmapsAutoUpdate===!0){let vt=S(D),Mt=n.get(it).__webglTexture;e.bindTexture(vt,Mt),y(vt),e.unbindTexture()}}}let le=[];function ee(D){if(D.samples>0){if(ct(D)===!1){let E=D.textures,$=D.width,ot=D.height,it=i.COLOR_BUFFER_BIT,vt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(D),et=E.length>1;if(et)for(let _t=0;_t<E.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let _t=0;_t<E.length;_t++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let Ft=n.get(E[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,$,ot,0,0,$,ot,it,i.NEAREST),l===!0&&(le.length=0,le.push(i.COLOR_ATTACHMENT0+_t),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&le.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let _t=0;_t<E.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let Ft=n.get(E[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ne(D){return Math.min(s.maxSamples,D.samples)}function ct(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xe(D){let E=a.render.frame;u.get(D)!==E&&(u.set(D,E),D.update())}function Nt(D,E){let $=D.colorSpace,ot=D.format,it=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Na&&$!==un&&(Se.getTransfer($)===Ne?(ot!==wn||it!==Gn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",$)),E}function Et(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=Z,this.getTextureUnits=st,this.setTextureUnits=ft,this.setTexture2D=tt,this.setTexture2DArray=xt,this.setTexture3D=Lt,this.setTextureCube=dt,this.rebindTextures=re,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ct,this.dispose=k}function cM(i,t){function e(n,s=un){let r,a=Se.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tf)return i.BYTE;if(n===ef)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===rf)return i.ALPHA;if(n===af)return i.RGB;if(n===wn)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===of)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===Ps)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===vo)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ec||n===Tc||n===Ac||n===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===xo||n===Nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cc||n===Pc)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lc)return r.COMPRESSED_R11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xo)return r.COMPRESSED_RG11_EAC;if(n===Nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Hc||n===Gc||n===Vc||n===Wc||n===$c||n===qc||n===Xc||n===Yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zc||n===Kc||n===Jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zc)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Qc||n===_o||n===th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var hM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uM=`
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

}`,If=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:hM,fragmentShader:uM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lf=class extends Di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new If,m={},_=e.getContextAttributes(),M=null,y=null,S=[],w=[],v=new kt,b=null,P=null,A=new gn;A.viewport=new Ue;let I=new gn;I.viewport=new Ue;let C=[A,I],L=new mc,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let tt=S[J];return tt===void 0&&(tt=new zr,S[J]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(J){let tt=S[J];return tt===void 0&&(tt=new zr,S[J]=tt),tt.getGripSpace()},this.getHand=function(J){let tt=S[J];return tt===void 0&&(tt=new zr,S[J]=tt),tt.getHandSpace()};function B(J){let tt=w.indexOf(J.inputSource);if(tt===-1)return;let xt=S[tt];xt!==void 0&&(xt.update(J.inputSource,J.frame,c||a),xt.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",q);for(let J=0;J<S.length;J++){let tt=w[J];tt!==null&&(w[J]=null,S[J].disconnect(tt))}U=null,k=null,g.reset();for(let J in m)delete m[J];if(t.setRenderTarget(M),d=null,h=null,f=null,s=null,y=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(v.width,v.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",F),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Lt=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=_.stencil?zi:Li,Lt=_.stencil?er:Mi);let $t={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer($t),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new Kn(h.textureWidth,h.textureHeight,{format:wn,type:Gn,depthTexture:new ls(h.textureWidth,h.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let xt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Kn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(J){for(let tt=0;tt<J.removed.length;tt++){let xt=J.removed[tt],Lt=w.indexOf(xt);Lt>=0&&(w[Lt]=null,S[Lt].disconnect(xt))}for(let tt=0;tt<J.added.length;tt++){let xt=J.added[tt],Lt=w.indexOf(xt);if(Lt===-1){for(let $t=0;$t<S.length;$t++)if($t>=w.length){w.push(xt),Lt=$t;break}else if(w[$t]===null){w[$t]=xt,Lt=$t;break}if(Lt===-1)break}let dt=S[Lt];dt&&dt.connect(xt)}}function W(J,tt){tt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(tt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let tt=J.near,xt=J.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),L.near=I.near=A.near=tt,L.far=I.far=A.far=xt,(U!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,k=L.far),L.layers.mask=J.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Lt=J.parent,dt=L.cameras;W(L,Lt);for(let $t=0;$t<dt.length;$t++)W(dt[$t],Lt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),Z(J,L,Lt)};function Z(J,tt,xt){xt===null?J.matrix.copy(tt.matrixWorld):(J.matrix.copy(xt.matrixWorld),J.matrix.invert(),J.matrix.multiply(tt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=$l*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return m[J]};let st=null;function ft(J,tt){if(u=tt.getViewerPose(c||a),p=tt,u!==null){let xt=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Lt=!1;xt.length!==L.cameras.length&&(L.cameras.length=0,Lt=!0);for(let Dt=0;Dt<xt.length;Dt++){let he=xt[Dt],ue=null;if(d!==null)ue=d.getViewport(he);else{let rt=f.getViewSubImage(h,he);ue=rt.viewport,Dt===0&&(t.setRenderTargetTextures(y,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(y))}let Zt=C[Dt];Zt===void 0&&(Zt=new gn,Zt.layers.enable(Dt),Zt.viewport=new Ue,C[Dt]=Zt),Zt.matrix.fromArray(he.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(he.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ue.x,ue.y,ue.width,ue.height),Dt===0&&(L.matrix.copy(Zt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Lt===!0&&L.cameras.push(Zt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Dt=f.getDepthInformation(xt[0]);Dt&&Dt.isValid&&Dt.texture&&g.init(Dt,s.renderState)}if(dt&&dt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let Dt=0;Dt<xt.length;Dt++){let he=xt[Dt].camera;if(he){let ue=m[he];ue||(ue=new Xa,m[he]=ue);let Zt=f.getCameraImage(he);ue.sourceTexture=Zt}}}}for(let xt=0;xt<S.length;xt++){let Lt=w[xt],dt=S[xt];Lt!==null&&dt!==void 0&&dt.update(Lt,tt,c||a)}st&&st(J,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),p=null}let Ot=new Bm;Ot.setAnimationLoop(ft),this.setAnimationLoop=function(J){st=J},this.dispose=function(){}}},fM=new ge,Ym=new Kt;Ym.set(-1,0,0,0,1,0,0,0,1);function dM(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,df(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===bn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===bn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),M=_.envMap,y=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(fM.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ym),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pM(i,t,e,n){let s={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,M){let y=s[_.id];y===void 0&&(p(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",g));let S=M.program;n.updateUBOMapping(_,S);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let M=i.createBuffer(),y=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,v=y.length;w<v;w++){let b=y[w];if(Array.isArray(b))for(let P=0,A=b.length;P<A;P++)u(b[P],w,P,S);else u(b,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,y,S){if(h(_,M,y,S)===!0){let w=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let P=0;P<v.length;P++){let A=v[P],I=x(A,!0);f(A,_.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function f(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function h(_,M,y,S){let w=_.value,v=M+"_"+y;if(Array.isArray(w)){S[v]===void 0&&(S[v]=[]);let b=S[v],P=!1;for(let A=0;A<w.length;A++)d(w[A],b,A)===!0&&(P=!0);return P}return d(w,S,v)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let S=M[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let M=_.uniforms,y=0,S=16;for(let v=0,b=M.length;v<b;v++){let P=Array.isArray(M[v])?M[v]:[M[v]];for(let A=0,I=P.length;A<I;A++){let C=P[A],L=Array.isArray(C.value)?C.value:[C.value],U=Array.isArray(M[v])||Array.isArray(C.value),k=y;for(let F=0,q=L.length;F<q;F++){let W=L[F],Z=x(W,U),st=y%S,ft=st%Z.boundary,Ot=st+ft;y+=ft,Ot!==0&&S-Ot<Z.storage&&(y+=S-Ot),F===0&&(k=y),y+=Z.storage}let B=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new B((y-k)/Float32Array.BYTES_PER_ELEMENT),C.__offset=k}}let w=y%S;return w>0&&(y+=S-w),_.__size=y,_.__cache={},this}function x(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):te("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let M=_.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var mM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function gM(){return ki===null&&(ki=new Ui(mM,16,16,Ps,bi),ki.name="DFG_LUT",ki.minFilter=$e,ki.magFilter=$e,ki.wrapS=si,ki.wrapT=si,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var ch=class{constructor(t={}){let{canvas:e=nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Gn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([wc,Sc,bc]),m=new Set([Gn,Mi,Kr,er,yc,Mc]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,w=null,v=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,C=null,L=null,U=null,k=null;this._outputColorSpace=Fn;let B=0,F=0,q=null,W=-1,Z=null,st=new Ue,ft=new Ue,Ot=null,J=new oe(0),tt=0,xt=e.width,Lt=e.height,dt=1,$t=null,Me=null,Dt=new Ue(0,0,xt,Lt),he=new Ue(0,0,xt,Lt),ue=!1,Zt=new Fi,rt=new Jl,lt=!1,mt=!1,yt=new ge,Gt=new V,Ut=new Ue,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Te(){return q===null?dt:1}let O=n;function le(T,H){return e.getContext(T,H)}let ee,ne,ct,xe,Nt,Et,D,E,$,ot,it,vt,Mt,et,nt,_t,Ft,z,j,ht,pt,wt,Tt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",At,!1),O===null){let H="webgl2";if(O=le(H,T),O===null)throw le(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(T){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Qt("WebGLRenderer: "+T.message),T}function ie(){ee=new A_(O),ee.init(),pt=new cM(O,ee),ne=new g_(O,ee,t,pt),ct=new oM(O,ee),ne.reversedDepthBuffer&&h&&ct.buffers.depth.setReversed(!0),L=O.createFramebuffer(),U=O.createFramebuffer(),k=O.createFramebuffer(),xe=new P_(O),Nt=new Xy,Et=new lM(O,ee,ct,Nt,ne,pt,xe),D=new T_(A),E=new Cv(O),wt=new p_(O,E),$=new R_(O,E,xe,wt),ot=new L_(O,$,E,wt,xe),z=new I_(O,ne,Et),nt=new v_(Nt),it=new qy(A,D,ee,ne,wt,nt),vt=new dM(A,Nt),Mt=new Zy,et=new eM(ee),Ft=new d_(A,D,ct,ot,p,l),_t=new aM(A,ot,ne),Tt=new pM(O,xe,ne,ct),j=new m_(O,ee,xe),ht=new C_(O,ee,xe),xe.programs=it.programs,A.capabilities=ne,A.extensions=ee,A.properties=Nt,A.renderLists=Mt,A.shadowMap=_t,A.state=ct,A.info=xe}x!==Gn&&(P=new N_(x,e.width,e.height,o,s,r));let ut=new Lf(A,O);this.xr=ut,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=ee.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ee.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(T){T===void 0||T===dt||(dt=T,this.setSize(xt,Lt,!1))},this.getSize=function(T){return T.set(xt,Lt)},this.setSize=function(T,H,K=!0){if(ut.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=T,Lt=H,e.width=Math.floor(T*dt),e.height=Math.floor(H*dt),K===!0&&(e.style.width=T+"px",e.style.height=H+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(xt*dt,Lt*dt).floor()},this.setDrawingBufferSize=function(T,H,K){xt=T,Lt=H,dt=K,e.width=Math.floor(T*K),e.height=Math.floor(H*K),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(x===Gn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(st)},this.getViewport=function(T){return T.copy(Dt)},this.setViewport=function(T,H,K,X){T.isVector4?Dt.set(T.x,T.y,T.z,T.w):Dt.set(T,H,K,X),ct.viewport(st.copy(Dt).multiplyScalar(Te()).round())},this.getScissor=function(T){return T.copy(he)},this.setScissor=function(T,H,K,X){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,H,K,X),ct.scissor(ft.copy(he).multiplyScalar(Te()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(T){ct.setScissorTest(ue=T)},this.setOpaqueSort=function(T){$t=T},this.setTransparentSort=function(T){Me=T},this.getClearColor=function(T){return T.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,K=!0){let X=0;if(T){let Y=!1;if(q!==null){let bt=q.texture.format;Y=g.has(bt)}if(Y){let bt=q.texture.type,Bt=m.has(bt),St=Ft.getClearColor(),Pt=Ft.getClearAlpha(),Xt=St.r,ae=St.g,be=St.b;Bt?(_[0]=Xt,_[1]=ae,_[2]=be,_[3]=Pt,O.clearBufferuiv(O.COLOR,0,_)):(M[0]=Xt,M[1]=ae,M[2]=be,M[3]=Pt,O.clearBufferiv(O.COLOR,0,M))}else X|=O.COLOR_BUFFER_BIT}H&&(X|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),P!==null&&P.dispose(),Ft.dispose(),Mt.dispose(),et.dispose(),Et.dispose(),Nt.dispose(),D.dispose(),ot.dispose(),$.dispose(),wt.dispose(),Tt.dispose(),it.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ad),ut.removeEventListener("sessionend",Rd),ks.stop()};function fe(T){T.preventDefault(),Fa("WebGLRenderer: Context Lost."),I=!0}function Wt(){Fa("WebGLRenderer: Context Restored."),I=!1;let T=xe.autoReset,H=_t.enabled,K=_t.autoUpdate,X=_t.needsUpdate,Y=_t.type;ie(),xe.autoReset=T,_t.enabled=H,_t.autoUpdate=K,_t.needsUpdate=X,_t.type=Y}function At(T){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function de(T){let H=T.target;H.removeEventListener("dispose",de),on(H)}function on(T){di(T),Nt.remove(T)}function di(T){let H=Nt.get(T).programs;H!==void 0&&(H.forEach(function(K){it.releaseProgram(K)}),(T.isShaderMaterial||T.isNodeMaterial)&&it.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,K,X,Y,bt){H===null&&(H=Yt);let Bt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,St=Sg(T,H,K,X,Y);ct.setMaterial(X,Bt);let Pt=K.index,Xt=1;if(X.wireframe===!0){if(Pt=$.getWireframeAttribute(K),Pt===void 0)return;Xt=2}let ae=K.drawRange,be=K.attributes.position,Vt=ae.start*Xt,me=(ae.start+ae.count)*Xt;bt!==null&&(Vt=Math.max(Vt,bt.start*Xt),me=Math.min(me,(bt.start+bt.count)*Xt)),Pt!==null?(Vt=Math.max(Vt,0),me=Math.min(me,Pt.count)):be!=null&&(Vt=Math.max(Vt,0),me=Math.min(me,be.count));let tn=me-Vt;if(tn<0||tn===1/0)return;wt.setup(Y,X,St,K,Pt);let ke,ze=j;if(Pt!==null&&(ke=E.get(Pt),ze=ht,ze.setIndex(ke)),Y.isMesh)X.wireframe===!0?(ct.setLineWidth(X.wireframeLinewidth*Te()),ze.setMode(O.LINES)):ze.setMode(O.TRIANGLES);else if(Y.isLine){let Rn=X.linewidth;Rn===void 0&&(Rn=1),ct.setLineWidth(Rn*Te()),Y.isLineSegments?ze.setMode(O.LINES):Y.isLineLoop?ze.setMode(O.LINE_LOOP):ze.setMode(O.LINE_STRIP)}else Y.isPoints?ze.setMode(O.POINTS):Y.isSprite&&ze.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))ze.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Rn=Y._multiDrawStarts,zt=Y._multiDrawCounts,Nn=Y._multiDrawCount,Le=Pt?E.get(Pt).bytesPerElement:1,Hs=Nt.get(X).currentProgram.getUniforms();for(let Cn=0;Cn<Nn;Cn++)Hs.setValue(O,"_gl_DrawID",Cn),ze.render(Rn[Cn]/Le,zt[Cn])}else if(Y.isInstancedMesh)ze.renderInstances(Vt,tn,Y.count);else if(K.isInstancedBufferGeometry){let Rn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,zt=Math.min(K.instanceCount,Rn);ze.renderInstances(Vt,tn,zt)}else ze.render(Vt,tn)};function Td(T,H,K,X){C!==null&&T.isNodeMaterial&&C.setObject(X,T),lt===!0&&nt.setState(T,K,!1),T.transparent===!0&&T.side===sn&&T.forceSinglePass===!1?(T.side=bn,T.needsUpdate=!0,ba(T,H,X),T.side=Rs,T.needsUpdate=!0,ba(T,H,X),T.side=sn):ba(T,H,X)}this.compile=function(T,H,K=null){K===null&&(K=T),C!==null&&C.renderStart(T,H,K),w=et.get(K),w.init(H),b.push(w),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),T!==K&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),mt=this.localClippingEnabled,lt=nt.init(this.clippingPlanes,mt),lt===!0&&nt.setGlobalState(this.clippingPlanes,H),C!==null&&_t.render(w.state.shadowsArray,K,H);let X=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let bt=Y.material;if(bt)if(Array.isArray(bt))for(let Bt=0;Bt<bt.length;Bt++){let St=bt[Bt];Td(St,K,H,Y),X.add(St)}else Td(bt,K,H,Y),X.add(bt)}),w=b.pop(),C!==null&&C.renderEnd(),X},this.compileAsync=function(T,H,K=null){let X=this.compile(T,H,K);return new Promise(Y=>{function bt(){if(X.forEach(function(Bt){let Pt=Nt.get(Bt).currentProgram;(Pt===void 0||Pt.isReady())&&X.delete(Bt)}),X.size===0){Y(T);return}setTimeout(bt,10)}ee.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let eu=null;function Mg(T){eu&&eu(T)}function Ad(){ks.stop()}function Rd(){ks.start()}let ks=new Bm;ks.setAnimationLoop(Mg),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(T){eu=T,ut.setAnimationLoop(T),T===null?ks.stop():ks.start()},ut.addEventListener("sessionstart",Ad),ut.addEventListener("sessionend",Rd),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;C!==null&&C.renderStart(T,H);let K=ut.enabled===!0&&ut.isPresenting===!0,X=P!==null&&(q===null||K)&&P.begin(A,q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(H),H=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,H,q),w=et.get(T,b.length),w.init(H),w.state.textureUnits=Et.getTextureUnits(),b.push(w),yt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?rt.setFromArrayCamera(H):Zt.setFromProjectionMatrix(yt,ri,H.reversedDepth),mt=this.localClippingEnabled,lt=nt.init(this.clippingPlanes,mt),S=Mt.get(T,v.length),S.init(),v.push(S),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Bt=A.xr.getDepthSensingMesh();Bt!==null&&nu(Bt,H,-1/0,A.sortObjects)}nu(T,H,0,A.sortObjects),S.finish(),C!==null&&C.updateLights(w.state.lightsArray),A.sortObjects===!0&&S.sort($t,Me),re=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,re&&Ft.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),lt===!0&&nt.beginShadows();let Y=w.state.shadowsArray;if(_t.render(Y,T,H),lt===!0&&nt.endShadows(),(X&&P.hasRenderPass())===!1){let Bt=S.opaque,St=S.transmissive;if(w.setupLights(),H.isArrayCamera){let Pt=H.cameras;if(St.length>0)for(let Xt=0,ae=Pt.length;Xt<ae;Xt++){let be=Pt[Xt];Pd(Bt,St,T,be)}re&&Ft.render(T);for(let Xt=0,ae=Pt.length;Xt<ae;Xt++){let be=Pt[Xt];Cd(S,T,be,be.viewport)}}else St.length>0&&Pd(Bt,St,T,H),re&&Ft.render(T),Cd(S,T,H)}q!==null&&F===0&&(Et.updateMultisampleRenderTarget(q),Et.updateRenderTargetMipmap(q)),X&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,H),wt.resetDefaultState(),W=-1,Z=null,b.pop(),b.length>0?(w=b[b.length-1],Et.setTextureUnits(w.state.textureUnits),lt===!0&&nt.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,C!==null&&C.renderEnd()};function nu(T,H,K,X){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Bt=H.isArrayCamera?rt:Zt;if(!T.frustumCulled||T.intersectsFrustum(Bt)){X&&Ut.setFromMatrixPosition(T.matrixWorld).applyMatrix4(yt);let St=ot.update(T),Pt=T.material;Pt.visible&&S.push(T,St,Pt,K,Ut.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){let Bt=H.isArrayCamera?rt:Zt;if(!T.frustumCulled||T.intersectsFrustum(Bt)){let St=ot.update(T),Pt=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ut.copy(T.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Ut.copy(St.boundingSphere.center)),Ut.applyMatrix4(T.matrixWorld).applyMatrix4(yt)),Array.isArray(Pt)){let Xt=St.groups;for(let ae=0,be=Xt.length;ae<be;ae++){let Vt=Xt[ae],me=Pt[Vt.materialIndex];me&&me.visible&&S.push(T,St,me,K,Ut.z,Vt,H)}}else Pt.visible&&S.push(T,St,Pt,K,Ut.z,null,H)}}}let bt=T.children;for(let Bt=0,St=bt.length;Bt<St;Bt++)nu(bt[Bt],H,K,X)}function Cd(T,H,K,X){let{opaque:Y,transmissive:bt,transparent:Bt}=T;w.setupLightsView(K),lt===!0&&nt.setGlobalState(A.clippingPlanes,K),X&&ct.viewport(st.copy(X)),Y.length>0&&Ko(Y,H,K),bt.length>0&&Ko(bt,H,K),Bt.length>0&&Ko(Bt,H,K),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Pd(T,H,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let Vt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new Kn(1,1,{generateMipmaps:!0,type:Vt?bi:Gn,minFilter:hs,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let bt=w.state.transmissionRenderTarget[X.id],Bt=X.viewport||st;bt.setSize(Bt.z*A.transmissionResolutionScale,Bt.w*A.transmissionResolutionScale);let St=A.getRenderTarget(),Pt=A.getActiveCubeFace(),Xt=A.getActiveMipmapLevel();A.setRenderTarget(bt),A.getClearColor(J),tt=A.getClearAlpha(),tt<1&&A.setClearColor(16777215,.5),A.clear(),re&&Ft.render(K);let ae=A.toneMapping;A.toneMapping=Bi;let be=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),lt===!0&&nt.setGlobalState(A.clippingPlanes,X),Ko(T,K,X),Et.updateMultisampleRenderTarget(bt),Et.updateRenderTargetMipmap(bt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let me=0,tn=H.length;me<tn;me++){let ke=H[me],{object:ze,geometry:Rn,material:zt,group:Nn}=ke;if(zt.side===sn&&ze.layers.test(X.layers)){let Le=zt.side;zt.side=bn,zt.needsUpdate=!0,Id(ze,K,X,Rn,zt,Nn),zt.side=Le,zt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Et.updateMultisampleRenderTarget(bt),Et.updateRenderTargetMipmap(bt))}A.setRenderTarget(St,Pt,Xt),A.setClearColor(J,tt),be!==void 0&&(X.viewport=be),A.toneMapping=ae}function Ko(T,H,K){let X=H.isScene===!0?H.overrideMaterial:null;for(let Y=0,bt=T.length;Y<bt;Y++){let Bt=T[Y],{object:St,geometry:Pt,group:Xt}=Bt,ae=Bt.material;ae.allowOverride===!0&&X!==null&&(ae=X),St.layers.test(K.layers)&&Id(St,H,K,Pt,ae,Xt)}}function Id(T,H,K,X,Y,bt){C!==null&&Y.isNodeMaterial&&C.setObject(T,Y),T.onBeforeRender(A,H,K,X,Y,bt),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(A,H,K,X,T,bt),Y.transparent===!0&&Y.side===sn&&Y.forceSinglePass===!1?(Y.side=bn,Y.needsUpdate=!0,A.renderBufferDirect(K,H,X,Y,T,bt),Y.side=Rs,Y.needsUpdate=!0,A.renderBufferDirect(K,H,X,Y,T,bt),Y.side=sn):A.renderBufferDirect(K,H,X,Y,T,bt),T.onAfterRender(A,H,K,X,Y,bt)}function Ld(T){let H=0;for(let K of T)K.texture!==null&&H++;return H}function ba(T,H,K){H.isScene!==!0&&(H=Yt);let X=Nt.get(T),Y=w.state.lights,bt=w.state.shadowsArray,Bt=Y.state.version,St=it.getParameters(T,Y.state,bt,H,K,w.state.lightProbeGridArray),Pt=it.getProgramCacheKey(St),Xt=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,X.fog=H.fog;let ae=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=D.get(T.envMap||X.environment,ae),X.envMapRotation=X.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Xt===void 0&&(T.addEventListener("dispose",de),Xt=new Map,X.programs=Xt,X.programVariants=new Map);let be=Xt.get(Pt);if(be!==void 0){if(X.currentProgram===be&&X.lightsStateVersion===Bt)return Nd(T,St),be}else St.uniforms=it.getUniforms(T),C!==null&&T.isNodeMaterial&&C.build(T,K,St),T.onBeforeCompile(St,A),be=it.acquireProgram(St,Pt),Xt.set(Pt,be),X.uniforms=St.uniforms;let Vt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Vt.clippingPlanes=nt.uniform),Nd(T,St),X.needsLights=Eg(T),X.lightsStateVersion=Bt,X.needsLights&&(Vt.ambientLightColor.value=Y.state.ambient,Vt.sunLights.value=Y.state.sun,Vt.sunLightShadows.value=Y.state.sunShadow,Vt.directionalLights.value=Y.state.directional,Vt.directionalLightShadows.value=Y.state.directionalShadow,Vt.spotLights.value=Y.state.spot,Vt.spotLightShadows.value=Y.state.spotShadow,Vt.rectAreaLights.value=Y.state.rectArea,Vt.ltc_1.value=Y.state.rectAreaLTC1,Vt.ltc_2.value=Y.state.rectAreaLTC2,Vt.pointLights.value=Y.state.point,Vt.pointLightShadows.value=Y.state.pointShadow,Vt.hemisphereLights.value=Y.state.hemi,Vt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Vt.sunShadowCascade.value=Y.state.sunShadowCascade,Vt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Vt.spotLightMatrix.value=Y.state.spotLightMatrix,Vt.spotLightMap.value=Y.state.spotLightMap,Vt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Ld(w.state.lightProbeGridArray),X.currentProgram=be,X.uniformsList=null,be}function bg(T,H,K,X,Y){let bt=Nt.get(T),Bt=bt.currentProgram.id+","+X+","+Y,St=bt.programVariants.get(Bt);return St===void 0?(St=ba(T,H,K),bt.programVariants.set(Bt,St)):(bt.currentProgram=St,bt.uniformsList=null,bt.outputColorSpace=X,bt.toneMapping=Y),St}function Dd(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=Jr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Nd(T,H){let K=Nt.get(T);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function Sg(T,H,K,X,Y){H.isScene!==!0&&(H=Yt),Et.resetTextureUnits();let bt=H.fog,Bt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?H.environment:null,St=q===null?A.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Se.workingColorSpace,Pt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Xt=D.get(X.envMap||Bt,Pt),ae=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,be=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Vt=!!K.morphAttributes.position,me=!!K.morphAttributes.normal,tn=!!K.morphAttributes.color,ke=Bi;X.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ke=A.toneMapping);let ze=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Rn=ze!==void 0?ze.length:0,zt=Nt.get(X),Nn=w.state.lights;if(lt===!0&&(mt===!0||T!==Z)){let Ve=T===Z&&X.id===W;nt.setState(X,T,Ve)}let Le=!1,Hs=!1;X.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Nn.state.version||Y.isBatchedMesh&&zt.batching===!1||!Y.isBatchedMesh&&zt.batching===!0||Y.isBatchedMesh&&zt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&zt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&zt.instancing===!1||!Y.isInstancedMesh&&zt.instancing===!0||Y.isSkinnedMesh&&zt.skinning===!1||!Y.isSkinnedMesh&&zt.skinning===!0||Y.isInstancedMesh&&zt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&zt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&zt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&zt.instancingMorph===!1&&Y.morphTexture!==null||zt.envMap!==Xt||X.fog===!0&&zt.fog!==bt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==nt.numPlanes||zt.numIntersection!==nt.numIntersection)||zt.vertexAlphas!==ae||zt.vertexTangents!==be||zt.morphTargets!==Vt||zt.morphNormals!==me||zt.morphColors!==tn||zt.morphTargetsCount!==Rn||zt.numLightProbeGrids!==Ld(w.state.lightProbeGridArray)?Le=!0:(zt.outputColorSpace!==St||zt.toneMapping!==ke)&&(Hs=!0):(Le=!0,zt.__version=X.version);let Cn=zt.currentProgram;(Le===!0||Hs===!0)&&(Cn=Hs===!0?bg(X,H,Y,St,ke):ba(X,H,Y),C&&X.isNodeMaterial&&C.onUpdateProgram(X,Cn,zt));let Jo=!1,vs=!1,Gs=!1,Ie=Cn.getUniforms(),mn=zt.uniforms;if(ct.useProgram(Cn.program)&&(Jo=!0,vs=!0,Gs=!0),X.id!==W&&(W=X.id,vs=!0),Jo||Z!==T){ct.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ie.setValue(O,"projectionMatrix",T.projectionMatrix),Ie.setValue(O,"viewMatrix",T.matrixWorldInverse);let hn=Ie.map.cameraPosition;hn!==void 0&&hn.setValue(O,Gt.setFromMatrixPosition(T.matrixWorld)),ne.logarithmicDepthBuffer&&Ie.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ie.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,vs=!0,Gs=!0)}if(zt.needsLights&&(Nn.state.sunShadowMap.length>0&&Ie.setValue(O,"sunShadowMap",Nn.state.sunShadowMap,Et),Nn.state.directionalShadowMap.length>0&&Ie.setValue(O,"directionalShadowMap",Nn.state.directionalShadowMap,Et),Nn.state.spotShadowMap.length>0&&Ie.setValue(O,"spotShadowMap",Nn.state.spotShadowMap,Et),Nn.state.pointShadowMap.length>0&&Ie.setValue(O,"pointShadowMap",Nn.state.pointShadowMap,Et)),Y.isSkinnedMesh){Ie.setOptional(O,Y,"bindMatrix"),Ie.setOptional(O,Y,"bindMatrixInverse");let Ve=Y.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Ie.setValue(O,"boneTexture",Ve.boneTexture,Et))}Y.isBatchedMesh&&(Ie.setOptional(O,Y,"batchingTexture"),Ie.setValue(O,"batchingTexture",Y._matricesTexture,Et),Ie.setOptional(O,Y,"batchingIdTexture"),Ie.setValue(O,"batchingIdTexture",Y._indirectTexture,Et),Ie.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ie.setValue(O,"batchingColorTexture",Y._colorsTexture,Et));let pi=K.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&z.update(Y,K,Cn),(vs||zt.receiveShadow!==Y.receiveShadow)&&(zt.receiveShadow=Y.receiveShadow,Ie.setValue(O,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&H.environment!==null&&(mn.envMapIntensity.value=H.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=gM()),vs){if(Ie.setValue(O,"toneMappingExposure",A.toneMappingExposure),zt.needsLights&&wg(mn,Gs),bt&&X.fog===!0&&vt.refreshFogUniforms(mn,bt),vt.refreshMaterialUniforms(mn,X,dt,Lt,w.state.transmissionRenderTarget[T.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Ve=y,hn=0;for(let Ri of w.state.lightProbeGridArray)Ri.texture!==null&&(Ve.textures[hn]=Ri.texture,Ve.min[hn]=Ri.boundingBox.min,Ve.max[hn]=Ri.boundingBox.max,Ve.resolution[hn]=Ri.resolution,Ve.intensity[hn]=Ri.intensity,hn++);for(let Ri in Ve)Ve[Ri].length=hn;mn.probesSH.value=Ve.textures,mn.probesMin.value=Ve.min,mn.probesMax.value=Ve.max,mn.probesResolution.value=Ve.resolution,mn.probesIntensity.value=Ve.intensity}Jr.upload(O,Dd(zt),mn,Et)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Jr.upload(O,Dd(zt),mn,Et),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ie.setValue(O,"center",Y.center),Ie.setValue(O,"modelViewMatrix",Y.modelViewMatrix),Ie.setValue(O,"normalMatrix",Y.normalMatrix),Ie.setValue(O,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Ve=X.uniformsGroups;for(let hn=0,Ri=Ve.length;hn<Ri;hn++){let Fd=Ve[hn];Tt.update(Fd,Cn),Tt.bind(Fd,Cn)}}return Cn}function wg(T,H){T.ambientLightColor.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Eg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(T,H,K){let X=Nt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Nt.get(T.texture).__webglTexture=H,Nt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let K=Nt.get(T);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,K=0){q=T,B=H,F=K;let X=null,Y=!1,bt=!1;if(T){let St=Nt.get(T);if(St.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(O.FRAMEBUFFER,St.__webglFramebuffer),st.copy(T.viewport),ft.copy(T.scissor),Ot=T.scissorTest,ct.viewport(st),ct.scissor(ft),ct.setScissorTest(Ot),W=-1;return}else if(St.__webglFramebuffer===void 0)Et.setupRenderTarget(T);else if(St.__hasExternalTextures)Et.rebindTextures(T,Nt.get(T.texture).__webglTexture,Nt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ae=T.depthTexture;if(St.__boundDepthTexture!==ae){if(ae!==null&&Nt.has(ae)&&(T.width!==ae.image.width||T.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(T)}}let Pt=T.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(bt=!0);let Xt=Nt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[H])?X=Xt[H][K]:X=Xt[H],Y=!0):T.samples>0&&Et.useMultisampledRTT(T)===!1?X=Nt.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?X=Xt[K]:X=Xt,st.copy(T.viewport),ft.copy(T.scissor),Ot=T.scissorTest}else st.copy(Dt).multiplyScalar(dt).round(),ft.copy(he).multiplyScalar(dt).round(),Ot=ue;if(K!==0&&(X=L),ct.bindFramebuffer(O.FRAMEBUFFER,X)&&ct.drawBuffers(T,X),ct.viewport(st),ct.scissor(ft),ct.setScissorTest(Ot),Y){let St=Nt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,St.__webglTexture,K)}else if(bt){let St=H;for(let Pt=0;Pt<T.textures.length;Pt++){let Xt=Nt.get(T.textures[Pt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Pt,Xt.__webglTexture,K,St)}}else if(T!==null&&K!==0){let St=Nt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,St.__webglTexture,K)}W=-1};function Ud(T){let H=Nt.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=ne.textureFormatReadable(T.format),H.__typeReadable=ne.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,K,X,Y,bt,Bt,St=0){if(!(T&&T.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Bt!==void 0&&(Pt=Pt[Bt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Xt=ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);ct.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);try{let ae=T.textures[St],be=ae.format,Vt=ae.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+St);let me=Ud(ae);if(me.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-X&&K>=0&&K<=T.height-Y&&O.readPixels(H,K,X,Y,pt.convert(be),pt.convert(Vt),bt)}finally{ct.bindFramebuffer(O.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(T,H,K,X,Y,bt,Bt,St=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Bt!==void 0&&(Pt=Pt[Bt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(H>=0&&H<=T.width-X&&K>=0&&K<=T.height-Y){let Xt=ct.getBoundFramebuffer(O.READ_FRAMEBUFFER);ct.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);let ae=T.textures[St],be=ae.format,Vt=ae.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+St);let me=Ud(ae);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,tn),O.bufferData(O.PIXEL_PACK_BUFFER,bt.byteLength,O.STREAM_READ),O.readPixels(H,K,X,Y,pt.convert(be),pt.convert(Vt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(O.READ_FRAMEBUFFER,Xt);let ke=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await sm(O,ke,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,tn),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,bt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(tn),O.deleteSync(ke),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,K=0){let X=Math.pow(2,-K),Y=Math.floor(T.image.width*X),bt=Math.floor(T.image.height*X),Bt=H!==null?H.x:0,St=H!==null?H.y:0;Et.setTexture2D(T,0),ct.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Bt,St,Y,bt),ct.unbindTexture()},this.copyTextureToTexture=function(T,H,K=null,X=null,Y=0,bt=0){let Bt,St,Pt,Xt,ae,be,Vt,me,tn,ke=T.isCompressedTexture?T.mipmaps[bt]:T.image;if(K!==null)Bt=K.max.x-K.min.x,St=K.max.y-K.min.y,Pt=K.isBox3?K.max.z-K.min.z:1,Xt=K.min.x,ae=K.min.y,be=K.isBox3?K.min.z:0;else{let Ie=Math.pow(2,-Y);Bt=Math.floor(T.width*Ie),St=Math.floor(T.height*Ie),T.isDataArrayTexture?Pt=ke.depth:T.isData3DTexture?Pt=Math.floor(ke.depth*Ie):Pt=1,Xt=0,ae=0,be=0}X!==null?(Vt=X.x,me=X.y,tn=X.z):(Vt=0,me=0,tn=0);let ze=pt.convert(H.format),Rn=pt.convert(H.type),zt;H.isData3DTexture?(Et.setTexture3D(H,0),zt=O.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Et.setTexture2DArray(H,0),zt=O.TEXTURE_2D_ARRAY):(Et.setTexture2D(H,0),zt=O.TEXTURE_2D),ct.activeTexture(O.TEXTURE0),ct.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),ct.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ct.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);let Nn=ct.getParameter(O.UNPACK_ROW_LENGTH),Le=ct.getParameter(O.UNPACK_IMAGE_HEIGHT),Hs=ct.getParameter(O.UNPACK_SKIP_PIXELS),Cn=ct.getParameter(O.UNPACK_SKIP_ROWS),Jo=ct.getParameter(O.UNPACK_SKIP_IMAGES);ct.pixelStorei(O.UNPACK_ROW_LENGTH,ke.width),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ke.height),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Xt),ct.pixelStorei(O.UNPACK_SKIP_ROWS,ae),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,be);let vs=T.isDataArrayTexture||T.isData3DTexture,Gs=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let Ie=Nt.get(T),mn=Nt.get(H),pi=Nt.get(Ie.__renderTarget),Ve=Nt.get(mn.__renderTarget);ct.bindFramebuffer(O.READ_FRAMEBUFFER,pi.__webglFramebuffer),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let hn=0;hn<Pt;hn++)vs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.get(T).__webglTexture,Y,be+hn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Nt.get(H).__webglTexture,bt,tn+hn)),O.blitFramebuffer(Xt,ae,Xt+Bt,ae+St,Vt,me,Vt+Bt,me+St,O.DEPTH_BUFFER_BIT,O.NEAREST);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Nt.has(T)){let Ie=Nt.get(T),mn=Nt.get(H);ct.bindFramebuffer(O.READ_FRAMEBUFFER,U),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let pi=0;pi<Pt;pi++)vs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ie.__webglTexture,Y,be+pi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ie.__webglTexture,Y),Gs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,mn.__webglTexture,bt,tn+pi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,mn.__webglTexture,bt),Y!==0?O.blitFramebuffer(Xt,ae,Xt+Bt,ae+St,Vt,me,Vt+Bt,me+St,O.COLOR_BUFFER_BIT,O.NEAREST):Gs?O.copyTexSubImage3D(zt,bt,Vt,me,tn+pi,Xt,ae,Bt,St):O.copyTexSubImage2D(zt,bt,Vt,me,Xt,ae,Bt,St);ct.bindFramebuffer(O.READ_FRAMEBUFFER,null),ct.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Gs?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(zt,bt,Vt,me,tn,Bt,St,Pt,ze,Rn,ke.data):H.isCompressedArrayTexture?O.compressedTexSubImage3D(zt,bt,Vt,me,tn,ke.width,ke.height,Pt,ze,ke.data):O.texSubImage3D(zt,bt,Vt,me,tn,Bt,St,Pt,ze,Rn,ke):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,bt,Vt,me,Bt,St,ze,Rn,ke.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,bt,Vt,me,ke.width,ke.height,ze,ke.data):O.texSubImage2D(O.TEXTURE_2D,bt,Vt,me,Bt,St,ze,Rn,ke);ct.pixelStorei(O.UNPACK_ROW_LENGTH,Nn),ct.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Le),ct.pixelStorei(O.UNPACK_SKIP_PIXELS,Hs),ct.pixelStorei(O.UNPACK_SKIP_ROWS,Cn),ct.pixelStorei(O.UNPACK_SKIP_IMAGES,Jo),bt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&O.generateMipmap(zt),ct.unbindTexture()},this.initRenderTarget=function(T){Nt.get(T).__webglFramebuffer===void 0&&Et.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Et.setTextureCube(T,0):T.isData3DTexture?Et.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Et.setTexture2DArray(T,0):Et.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){B=0,F=0,q=null,ct.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var jn=Uint8Array,ta=Uint16Array,vM=Int32Array,Zm=new jn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Km=new jn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),xM=new jn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Jm=function(i,t){for(var e=new ta(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new vM(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},jm=Jm(Zm,2),Qm=jm.b,_M=jm.r;Qm[28]=258,_M[258]=28;var t0=Jm(Km,0),yM=t0.b,NE=t0.r,Uf=new ta(32768);for(De=0;De<32768;++De)us=(De&43690)>>1|(De&21845)<<1,us=(us&52428)>>2|(us&13107)<<2,us=(us&61680)>>4|(us&3855)<<4,Uf[De]=((us&65280)>>8|(us&255)<<8)>>1;var us,De,wo=(function(i,t,e){for(var n=i.length,s=0,r=new ta(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new ta(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new ta(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=t-i[s],f=a[i[s]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[Uf[f]>>l]=c}else for(o=new ta(n),s=0;s<n;++s)i[s]&&(o[s]=Uf[a[i[s]-1]++]>>15-i[s]);return o}),Eo=new jn(288);for(De=0;De<144;++De)Eo[De]=8;var De;for(De=144;De<256;++De)Eo[De]=9;var De;for(De=256;De<280;++De)Eo[De]=7;var De;for(De=280;De<288;++De)Eo[De]=8;var De,e0=new jn(32);for(De=0;De<32;++De)e0[De]=5;var De;var MM=wo(Eo,9,1);var bM=wo(e0,5,1),Df=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Si=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Nf=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},SM=function(i){return(i+7)/8|0},wM=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new jn(i.subarray(t,e))};var EM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],wi=function(i,t,e){var n=new Error(t||EM[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,wi),!e)throw n;return n},n0=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,u=t.f||0,f=t.p||0,h=t.b||0,d=t.l,p=t.d,x=t.m,g=t.n;if(!s||u&&!d)return o?new jn(0):e.subarray(0,t.b||0);o&&(e=new jn(s*3));var m=function(Dt){var he=e.length;if(Dt>he){var ue=new jn(Math.max(he*2,Dt));ue.set(e),e=ue}};do{if(!d){u=Si(i,f,1);var _=Si(i,f+1,3);if(f+=3,_)if(_==1)d=MM,p=bM,x=9,g=5;else if(_==2){var w=Si(i,f,31)+257,v=Si(i,f+10,15)+4,b=w+Si(i,f+5,31)+1;f+=14;for(var P=new jn(b),A=new jn(19),I=0;I<v;++I)A[xM[I]]=Si(i,f+I*3,7);f+=v*3;for(var C=Df(A),L=(1<<C)-1,U=wo(A,C,1),I=0;I<b;){var k=U[Si(i,f,L)];f+=k&15;var M=k>>4;if(M<16)P[I++]=M;else{var B=0,F=0;for(M==16?(F=3+Si(i,f,3),f+=2,B=P[I-1]):M==17?(F=3+Si(i,f,7),f+=3):M==18&&(F=11+Si(i,f,127),f+=7);F--;)P[I++]=B}}var q=P.subarray(0,w),W=P.subarray(w);x=Df(q),g=Df(W),d=wo(q,x,1),p=wo(W,g,1)}else wi(1);else{var M=SM(f)+4,y=i[M-4]|i[M-3]<<8,S=M+y;if(S>s){l&&wi(0);break}c&&m(h+y),e.set(i.subarray(M,Math.min(S,M+e.length-h)),h),t.b=h+=y,t.p=f=S*8,t.f=u;continue}if(f>a){l&&wi(0);break}}c&&m(h+131072);for(var Z=(1<<x)-1,st=(1<<g)-1,ft=f;;ft=f){var B=d[Nf(i,f)&Z],Ot=B>>4;if(f+=B&15,f>a){l&&wi(0);break}if(B||wi(2),Ot<256)e[h++]=Ot;else if(Ot==256){ft=f,d=null;break}else{var J=Ot-254;if(Ot>264){var I=Ot-257,tt=Zm[I];J=Si(i,f,(1<<tt)-1)+Qm[I],f+=tt}var xt=p[Nf(i,f)&st],Lt=xt>>4;xt||wi(3),f+=xt&15;var W=yM[Lt];if(Lt>3){var tt=Km[Lt];W+=Nf(i,f)&(1<<tt)-1,f+=tt}if(f>a){l&&wi(0);break}c&&m(h+131072);var dt=h+J;if(h<W){var $t=r-W,Me=Math.min(W,dt);for($t+h<0&&wi(3);h<Me;++h)e[h]=n[$t+h]}for(;h<dt;++h)e[h]=e[h-W]}}t.l=d,t.p=ft,t.b=h,t.f=u,d&&(u=1,t.m=x,t.d=p,t.n=g)}while(!u&&(c||h<e.length));return h!=e.length&&o?wM(e,0,h):e.subarray(0,h)};var TM=new jn(0);var AM=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&wi(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},RM=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function i0(i,t){return n0(i,{i:2},t&&t.out,t&&t.dictionary)}function s0(i,t){var e=AM(i),n=i.length-e-8,s=RM(i);return(n<0||s>n*1032)&&wi(6,"invalid gzip data"),n0(i.subarray(e,-8),{i:2},t&&t.out||new jn(s),t&&t.dictionary)}var CM=typeof TextDecoder<"u"&&new TextDecoder,PM=0;try{CM.decode(TM,{stream:!0}),PM=1}catch{}var IM={uint8:Uint8Array,int8:Int8Array,uint16:Uint16Array,int16:Int16Array},r0=39.9,dh=820,a0=320;function o0(i){let t=s0(new Uint8Array(i)),e=new DataView(t.buffer,t.byteOffset),n=e.getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n))),r=4+n,a={};for(let o in s){let[l,c,u,f]=s[o],h=c[0],d=c[1]||1,p=IM[l],x=p.BYTES_PER_ELEMENT,g=t.subarray(r,r+f),m=new p(h*d),_=new p(h*d);if(r+=f,x===1)new Uint8Array(m.buffer).set(g);else{let M=h*d,y=new Uint16Array(m.buffer);for(let S=0;S<M;S++)y[S]=g[S]|g[M+S]<<8}for(let M=0;M<d;M++){let y=0;for(let S=0;S<h;S++){let w=m[M*h+S];u?(y=y+w|0,_[S*d+M]=y):_[S*d+M]=w}}a[o]=_}return a}var LM=329,DM=129,fh=class{constructor(t){let e=this.h0=new Float32Array(t.length);for(let n=0;n<e.length;n++)e[n]=t[n]/100;this.use()}use(t,e,n,s){this.h=t||this.h0,this.w=e||LM,this.m=n||DM,this.s=s||5}at(t,e){let n=this.w,s=this.m,r=(t+dh)/this.s,a=(e+a0)/this.s;r=r<0?0:r>n-1.001?n-1.001:r,a=a<0?0:a>s-1.001?s-1.001:a;let o=r|0,l=a|0,c=r-o,u=a-l,f=this.h,h=l*n+o;return(f[h]*(1-c)+f[h+1]*c)*(1-u)+(f[h+n]*(1-c)+f[h+n+1]*c)*u}n(t,e,n){let r=(this.at(t+4,e)-this.at(t-4,e))/8,a=(this.at(t,e+4)-this.at(t,e-4))/8,o=1/Math.hypot(r,1,a);return n[0]=-r*o,n[1]=o,n[2]=-a*o,n}},vn=i=>i/r0-dh,En=i=>i/r0-a0;function Gi(i,t,e){let n=!1;for(let s=0,r=i.length/2,a=r-1;s<r;a=s++){let o=i[2*s],l=i[2*s+1],c=i[2*a],u=i[2*a+1];l>e!=u>e&&t<(c-o)*(e-l)/(u-l)+o&&(n=!n)}return n}var pn=Math.PI/180,NM=31.8557,UM=35.8427;function Vi(i,t,e,n){let s=Date.UTC(i,t-1,e)/864e5+24405875e-1+(n-3)/24,r=(s-2451545)/36525,a=(280.46646+r*(36000.76983+3032e-7*r))%360,o=(357.52911+r*(35999.05029-1537e-7*r))*pn,l=.016708634-r*(42037e-9+1267e-10*r),c=Math.sin(o)*(1.914602-r*(.004817+14e-6*r))+Math.sin(2*o)*(.019993-101e-6*r)+Math.sin(3*o)*289e-6,u=(125.04-1934.136*r)*pn,f=(a+c-.00569-.00478*Math.sin(u))*pn,h=(23+(26+(21.448-r*(46.815+r*(59e-5-r*.001813)))/60)/60+.00256*Math.cos(u))*pn,d=Math.asin(Math.sin(h)*Math.sin(f)),p=Math.tan(h/2)**2,x=a*pn,g=4/pn*(p*Math.sin(2*x)-2*l*Math.sin(o)+4*l*p*Math.sin(o)*Math.cos(2*x)-.5*p*p*Math.sin(4*x)-1.25*l*l*Math.sin(2*o)),m=(((n*60+g+4*UM-180)%1440+1440)%1440/4-180)*pn,_=NM*pn,M=Math.asin(Math.sin(_)*Math.sin(d)+Math.cos(_)*Math.cos(d)*Math.cos(m));return{az:(Math.atan2(-Math.sin(m)*Math.cos(d),(Math.sin(d)-Math.sin(M)*Math.sin(_))/Math.cos(_))/pn+360)%360,alt:M/pn}}function ea(i,t,e,n=-.833){let s=(r,a)=>{let o=Vi(i,t,e,a).alt>n;for(let l=0;l<30;l++){let c=(r+a)/2;Vi(i,t,e,c).alt>n===o?a=c:r=c}return(r+a)/2};return[s(2,12.5),s(12.5,23)]}function Ls(i,t,e=[0,0,0]){let n=Math.cos(t*pn);return e[0]=n*Math.cos((i-124.4)*pn),e[1]=Math.sin(t*pn),e[2]=n*Math.cos((i-214.4)*pn),e}var l0=(i,t)=>{let e=i*Math.sin(124.4*pn)+t*Math.sin(214.4*pn),n=i*Math.cos(124.4*pn)+t*Math.cos(214.4*pn);return(Math.atan2(e,n)/pn+360)%360},Ff=()=>{let i=new Date(Date.now()+108e5);return{y:i.getUTCFullYear(),m:i.getUTCMonth()+1,d:i.getUTCDate(),h:i.getUTCHours()+i.getUTCMinutes()/60}};var To=V,oi=i=>new oe(i),se=i=>({value:i}),It={uTime:se(0),uNight:se(0),uShade:se(null),uPlot:se(null),uCol:se([]),uTint:se(.8),uWin:se(0),uLamp:se(0),uGrow:se(1),uCloud:se(1),uAz:se(new kt(1,0)),uSky:se(oi("#cfe3ee")),uLab:se(1),uArea:se(0),uFar:se(0),uWalk:se(0),uBlink:se(0),uCam:se(new To),uFogC:se(oi("#dfe8ea")),uFogK:se(0),uCut:se(0),uNear:se(0),uWipe:se(-1e9),uHm:se(null),uHk:se(new kt(0,0)),uTall:se(1),uPx:se(1),uVS:se(new oe(.9,.82,.68))},na=`
uniform sampler2D uHm;uniform vec2 uHk;varying vec3 vO;
float seen(){if(uHk.x<.5)return 1.;vec3 d=normalize(cameraPosition-vO);float L=14./max(.12,d.y),m=-9.;for(int i=0;i<10;i++){vec3 p=vO+d*(L*(float(i)+.6)*.1);vec4 h=textureLod(uHm,(p.xz+vec2(1100.,550.))/vec2(2200.,1100.),0.);m=max(m,mix(h.r,h.g,uHk.y)*100.-25.-p.y);}return 1.-smoothstep(1.1,2.3,m);}
`,mh=()=>({uHm:It.uHm,uHk:It.uHk}),FM=`
uniform float uTime,uNight,uTint,uWin,uLamp,uCloud,uFar,uWalk,uBlink,uFogK,uCut,uWipe;uniform sampler2D uShade,uPlot;uniform vec3 uSky,uCam,uFogC,uVS;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec2 suv(vec2 p){return clamp((p+vec2(820.,320.))/vec2(1640.,640.),.002,.998);}
float aoAt(vec2 p){return texture2D(uShade,suv(p)*vec2(1.,.6667)).r;}
float lampAt(vec2 p){return texture2D(uShade,suv(p)*vec2(.5,.3333)+vec2(0.,.6667)).r;}
float cloudAt(vec2 p){float c=vn(p*.0031+vec2(uTime*.012,uTime*.004))*.65+vn(p*.0093+vec2(uTime*.02,0.))*.35;return 1.-uCloud*.34*smoothstep(.52,.74,c);}
vec3 fogIt(vec3 c,vec3 w){if(uFogK<=0.)return c;float d=distance(w,uCam);return mix(c,uFogC,uFogK*(1.-exp(-d*d*5.2e-7)));}
`,OM=`#include <aomap_fragment>
 {float ao_=ao0;reflectedLight.indirectDiffuse*=ao_;reflectedLight.directDiffuse*=mix(1.,ao_,.22)*cloudAt(vW.xz);}`;function Ei(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,It),t.u&&Object.assign(e.uniforms,t.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+(t.vp||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(t.vn||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vb||"")+`
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+FM+(t.fp||"")).replace("#include <color_fragment>",`float ao0=1.;if(vW.x<uWipe&&uWipe<1e8)discard;
`+(t.fc||"")).replace("#include <emissivemap_fragment>",t.fe||"").replace("#include <aomap_fragment>",OM).replace("#include <opaque_fragment>",`outgoingLight=fogIt(outgoingLight,vW);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>t.key,i}var BM=["asph","side","track","plot","line","garden","patio","pool","isl","svc","tan","terr","grove","plough","red","pave","scrub","cream","orch","scrubtan","crop","grovered","yard","redsoil","pitch","sand","basin","lawn","path"],zM={asph:"#979a97",side:"#e8e3d7",track:"#e6d5b4",plot:"#dfcfac",line:"#f7f0df",garden:"#97b06f",patio:"#ece4d5",pool:"#46b7ca",isl:"#86ab64",svc:"#bdbb8e",tan:"#d6b98b",terr:"#ccb28c",grove:"#c69c76",plough:"#d1ab7d",red:"#c48a65",pave:"#ece5d8",scrub:"#a3ab84",cream:"#ecdcbe",orch:"#d2ab80",scrubtan:"#c3b78b",crop:"#88b066",grovered:"#b98162",yard:"#d6d1c5",redsoil:"#ba7a5c",pitch:"#469c60",sand:"#efdab0",basin:"#66bba6",lawn:"#8bb36d",path:"#ece5d8"},ph=[[-18,"#9db4ff",0,"#2a3d63","#1a2430",1.5,"#22365a","#0b1526","#152132",1],[-7,"#9db4ff",0,"#44598a","#2a3344",1.8,"#4c6194","#1b2d50","#22334f",1],[-3.6,"#ff9a5e",0,"#7f8ec4","#565468",1.95,"#c08c97","#405f92","#4d6493",1],[-1.2,"#ff9a5e",0,"#959fca","#756763",2,"#f0a988","#5a7bab","#8a93b5",1],[1.2,"#ff9450",3,"#a3b2d6","#8f7c6c",1.8,"#fac79f","#7ba0c8","#d8b9a6",1],[8,"#ffbd80",3.9,"#b3c8e4","#a08c74",1.75,"#fadcb8","#8fb9d6","#e6d6c1",1],[22,"#ffdfb2",4.1,"#c3d8ea","#ab9a80",1.8,"#eef0e8","#9cc7e2","#e9e8dd",1],[45,"#fff0d6",4.1,"#cbdeed","#b3a284",1.6,"#eaf1f1","#9fcae5","#e8ece4",1],[90,"#fff5e4",4,"#d0e1ee","#b6a689",1.5,"#eaf1f1","#9fcae5","#e9ede5",1]].map(i=>i.map((t,e)=>typeof t=="string"?oi(t):t)),VE=oi("#000");function kM(i){let t=0;for(;t<ph.length-2&&i>ph[t+1][0];)t++;let e=ph[t],n=ph[t+1],s=Math.min(1,Math.max(0,(i-e[0])/(n[0]-e[0])));return e.map((r,a)=>typeof r=="number"?r+(n[a]-r)*s:r.clone().lerp(n[a],s))}var Of=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},gh=class{constructor(t,{hi:e=!0,ar:n=1,aa:s=!0}={}){this.hi=e;let r=this.r=new ch({canvas:t,antialias:s,powerPreference:"high-performance",preserveDrawingBuffer:!1});r.outputColorSpace=Fn,r.toneMapping=ho,r.shadowMap.enabled=!0,r.shadowMap.type=js,r.shadowMap.autoUpdate=!1,r.info.autoReset=!1,this.scene=new Ys,this.cam=new gn(30,n,1,9e3),this.cam.layers.enable(1);let a=this.sun=new lo("#fff",3);a.castShadow=!0,a.shadow.mapSize.setScalar(e?4096:2048),a.shadow.radius=1.6,a.layers.enable(2),a.layers.enable(3),this.scene.add(a,a.target),this.hemi=new ro("#fff","#888",1.4),this.hemi.layers.enable(2),this.hemi.layers.enable(3),this.scene.add(this.hemi),this.sdir=new To(0,1,0),this.shadow={x:0,z:0,s:0},this.dirtyShadow=!0}async load(t,e,n=""){let[s,r]=await Promise.all([fetch(t+"model.bin"+n).then(a=>a.arrayBuffer()),new io().loadAsync(t+"shade.webp"+n)]);return r.flipY=!1,r.colorSpace=un,r.minFilter=$e,r.generateMipmaps=!1,It.uShade.value=r,this.meta=e,this.b=o0(s),this.g=new fh(this.b.hg),this.build(),this}build(){let t=this.b;It.uCol.value=BM.map(s=>oi(zM[s]));let e=this.meta.n;this.pd=new Uint8Array(e*4);let n=new Ui(this.pd,e,1,wn);n.needsUpdate=!0,It.uPlot.value=n,this.pt=n,this.sky(),this.table(),this.ground(),this.slab(),this.tiles(),this.houses(),this.trees(),this.lamps(),this.cars(),this.labels(),this.farLand(),this.pickSetup()}sky(){let t=this.skyM=new Ke({side:bn,depthWrite:!1,uniforms:{uT:se(oi("#9cc6e0")),uH:se(oi("#e2ebec")),uG:se(oi("#e2e5df")),uS:se(new To(0,1,0)),uSC:se(oi("#fff")),uN:se(0),uTime:It.uTime,uR:this.res=se(new kt(1,1))},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform vec3 uT,uH,uG,uS,uSC;uniform float uN,uTime;uniform vec2 uR;
      float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      void main(){vec3 v=normalize(d);float y=v.y;vec3 c=y>0.?mix(uH,uT,pow(min(y*1.7,1.),.62)):mix(uH,uG*mix(1.10,.86,smoothstep(.05,.85,length((gl_FragCoord.xy-.5*uR)/max(uR.x,uR.y))*1.25)),smoothstep(0.,.10,-y));   // a soft pool of light under the model
       float s=max(dot(v,uS),0.);float low=1.-smoothstep(.05,.5,uS.y);c+=uSC*(pow(s,6.)*.22*low+pow(s,48.)*.35+smoothstep(.99955,.9998,s)*3.)*(1.-uN)*step(-.02,y);
       if(uN>.02&&y>0.){vec3 q=floor(v*170.);float r=h(q);float st=smoothstep(.9965,1.,r)*smoothstep(.02,.3,y);vec3 f=fract(v*170.)-.5;c+=vec3(.9,.95,1.)*st*uN*smoothstep(.25,.0,dot(f,f))*(.7+.3*sin(uTime*2.+r*900.));}
       gl_FragColor=vec4(c,1.);
       #include <colorspace_fragment>
       gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/160.;   // fine grain, so wide screens show no rings
      }`}),e=new _e(new to(4e3,48,24),t);e.frustumCulled=!1,e.renderOrder=-10,this.scene.add(e),this.skyMesh=e}ground(){let t=this.b,e=t.gc.length,n=new Float32Array(e*3),s=new Float32Array(e*3),r=[0,0,0];for(let c=0;c<e;c++){let u=vn(t.gx[2*c]),f=En(t.gx[2*c+1]);n[3*c]=u,n[3*c+1]=this.g.at(u,f),n[3*c+2]=f,this.g.n(u,f,r),s.set(r,3*c)}let a=new Ae;a.setAttribute("position",new He(n,3)),a.setAttribute("normal",new He(s,3)),a.setAttribute("aC",new He(t.gc,1)),a.setAttribute("aP",new He(t.gp,1)),a.setIndex(new He(t.gi,1)),this.gpos=n;let o=Ei(new On,{key:"ground",vp:"attribute float aC,aP;flat varying float vC,vP;",vb:"vC=aC;vP=aP;",fp:"flat varying float vC,vP;uniform vec3 uCol[29];",fc:`int c=int(vC+.5);vec3 k=uCol[c];vec2 p=vW.xz;float a=vn(p*.031),b2=vn(p*.17),d2=vn(p*.9),px=length(fwidth(p));float fine=1.-smoothstep(.25,1.6,px);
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
     diffuseColor.rgb=k;ao0=aoAt(p);`,fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.55,1.0,.55);if(c==7)totalEmissiveRadiance+=vec3(.05,.42,.5)*uNight*1.3;if(st.r>.2){vec3 gl=st.r>.7?vec3(.05,.95,.48):vec3(.35,.45,.62);totalEmissiveRadiance+=gl*st.g*(c==4?.9:.12)*(.25+uNight);}}"}),l=this.groundM=new _e(a,o);l.receiveShadow=!0,l.castShadow=!0,this.scene.add(l)}slab(){let t=this.b.bd,e=t.length/2,n=this.BOT=-20,s=[],r=[],a=[],o=[];for(let h=0;h<=e;h++){let d=h%e,p=(d+1)%e,x=(d+e-1)%e,g=vn(t[2*d]),m=En(t[2*d+1]),_=vn(t[2*p])-vn(t[2*x]),M=En(t[2*p+1])-En(t[2*x+1]),y=Math.hypot(_,M),S=this.g.at(g,m);for(let w of[S,n])s.push(g,w,m),r.push(M/y,0,-_/y),a.push(S);if(h<e){let w=2*h;o.push(w,w+2,w+1,w+1,w+2,w+3)}}let l=0;for(let h=0;h<e;h++){let d=(h+1)%e;l+=vn(t[2*h])*En(t[2*d+1])-vn(t[2*d])*En(t[2*h+1])}if(l<0)for(let h=0;h<r.length;h++)r[h]=-r[h];let c=new Ae;c.setAttribute("position",new Ht(s,3)),c.setAttribute("normal",new Ht(r,3)),c.setAttribute("aT",new Ht(a,1)),c.setIndex(o);let u=Ei(new On({side:sn}),{key:"slab",vp:"attribute float aT;varying float vT;",vb:"vT=aT;",fp:"varying float vT;",fc:`float d=vT-vW.y;float s=vW.x+vW.z*1.7;float w=(vn(vec2(s*.012,3.))-.5)*7.+(vn(vec2(s*.05,9.))-.5)*2.;float y=vW.y+w;
     vec3 k=mix(vec3(.60,.33,.20),vec3(.70,.45,.29),smoothstep(.0,3.,d));float band=vn(vec2(s*.006,y*.23)),b3=vn(vec2(s*.02,y*.9));
     vec3 lime=mix(vec3(.80,.66,.47),vec3(.93,.84,.66),smoothstep(.35,.65,band));lime=mix(lime,vec3(.66,.54,.40),smoothstep(.68,.82,band)*.7);lime*=.93+.14*b3;
     k=mix(k,lime,smoothstep(3.2+w*.25,5.5+w*.25,d));k*=mix(1.08,.92,smoothstep(8.,60.,d));k=mix(k,vec3(.42,.47,.22),1.-smoothstep(.25,.6,d));diffuseColor.rgb=k;ao0=mix(1.,.55,smoothstep(-6.,-20.,vW.y));`}),f=new _e(c,u);f.castShadow=!0,f.receiveShadow=!1,this.scene.add(f),this.slabM=f}table(){let t=this.tabM=new eo({color:"#2b3440",opacity:.26});t.depthWrite=!1;let e=new _e(new ws(6e3,6e3).rotateX(-Math.PI/2),t);e.position.y=-21.5,e.receiveShadow=!1,e.renderOrder=-5,this.scene.add(e),this.tableMesh=e;let n=document.createElement("canvas");n.width=512,n.height=256;let s=n.getContext("2d"),r=this.b.bd,a=r.length/2,o=512/2800;s.fillStyle="#000",s.fillRect(0,0,512,256),s.fillStyle="#fff",s.beginPath();for(let p=0;p<a;p++)s.lineTo((vn(r[2*p])+1400)*o,(En(r[2*p+1])+700)*o);s.fill();let l=s.getImageData(0,0,512,256),c=l.data,u=new Float32Array(512*256),f=new Float32Array(512*256);for(let p=0;p<u.length;p++)u[p]=c[4*p]/255;for(let p=0;p<3;p++){for(let g=0;g<256;g++)for(let m=0;m<512;m++){let _=0;for(let M=-9;M<=9;M++)_+=u[g*512+Math.min(511,Math.max(0,m+M))];f[g*512+m]=_/19}for(let g=0;g<256;g++)for(let m=0;m<512;m++){let _=0;for(let M=-9;M<=9;M++)_+=f[Math.min(255,Math.max(0,g+M))*512+m];u[g*512+m]=_/19}}let h=new Uint8Array(512*256*4);for(let p=0;p<u.length;p++)h[4*p]=h[4*p+1]=h[4*p+2]=u[p]*255,h[4*p+3]=255;let d=new Ui(h,512,256);d.magFilter=d.minFilter=$e,d.needsUpdate=!0,this.tabS=se(new V(0,0,.3)),t.onBeforeCompile=p=>{p.uniforms.uBoard={value:d},p.uniforms.uOff=this.tabS,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=transformed.xz;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;uniform sampler2D uBoard;uniform vec3 uOff;float bd_(vec2 p){return texture2D(uBoard,clamp((p+vec2(1400.,700.))/vec2(2800.,1400.),0.,1.)).r;}`).replace(/gl_FragColor = vec4\( color[^;]*;/,"float a_=bd_(vQ);float c_=(bd_(vQ-uOff.xy*.35)+bd_(vQ-uOff.xy*.7)+bd_(vQ-uOff.xy))/3.;gl_FragColor=vec4(color,(.30*a_*a_+uOff.z*c_)*(1.-smoothstep(900.,1700.,length(vQ*vec2(.62,1.)))));")}}tiles(){let t=this.b,e=this.meta.plots,n=this.tid=Object.keys(e).filter(S=>e[S].st==="A"||e[S].st==="R"),s=new Map(n.map((S,w)=>[e[S].i,w]));this.tix=Object.fromEntries(n.map((S,w)=>[S,w]));let r=[],a=[],o=[],l=[],c=[],u=new Map,f=new Map,h=(S,w)=>{let v=S+"_"+w,b=u.get(v);if(b===void 0){b=r.length/3,u.set(v,b),r.push(vn(t.gx[2*S]),this.gpos[3*S+1],En(t.gx[2*S+1]));let P=[0,0,0];this.g.n(r[3*b],r[3*b+2],P),a.push(...P),o.push(w),l.push(t.gc[S]===4?1:0)}return b},d=S=>t.gx[2*S]*65536+t.gx[2*S+1];for(let S=0;S<t.gi.length;S+=3){let w=t.gi[S],v=s.get(t.gp[w]);if(v===void 0||t.gc[w]!==3&&t.gc[w]!==4)continue;let b=[0,1,2].map(P=>t.gi[S+P]);c.push(...b.map(P=>h(P,v)));for(let P=0;P<3;P++){let A=d(b[P]),I=d(b[(P+1)%3]),C=v+"|"+I+"|"+A;f.has(C)?f.delete(C):f.set(v+"|"+A+"|"+I,[b[P],b[(P+1)%3],v])}}for(let[S,w,v]of f.values()){let b=vn(t.gx[2*S]),P=En(t.gx[2*S+1]),A=vn(t.gx[2*w]),I=En(t.gx[2*w+1]),C=Math.hypot(A-b,I-P)||1,L=r.length/3;for(let[U,k,B]of[[b,P,1],[A,I,1],[A,I,-1],[b,P,-1]])r.push(U,this.g.at(U,k)-(B<0?.6:0),k),a.push(-(I-P)/C,0,(A-b)/C),o.push(v+(B<0?.5:0)),l.push(2);c.push(L,L+2,L+1,L,L+3,L+2)}let p=new Ae;p.setAttribute("position",new Ht(r,3)),p.setAttribute("normal",new Ht(a,3)),p.setAttribute("aI",new Ht(o,1)),p.setAttribute("aE",new Ht(l,1)),p.setIndex(c);let x=n.length;this.td=new Float32Array(x*4);let g=this.tt=new Ui(this.td,x,1,wn,Sn);g.needsUpdate=!0,this.tU={uTile:se(g)};let m="attribute float aI,aE;uniform sampler2D uTile;flat varying vec4 vS;varying float vE;varying float vSd;",_="{int i_=int(aI+.01);vec4 s_=texelFetch(uTile,ivec2(i_,0),0);vS=s_;vE=aE;float lo_=step(.25,fract(aI));vSd=1.-lo_;transformed.y+=mix(s_.r,0.,lo_);}",M=Ei(new On({transparent:!0}),{key:"tile",u:this.tU,vp:m,vb:_,fp:"flat varying vec4 vS;varying float vE,vSd;",fc:"if(vS.a<.02)discard;vec2 p=vW.xz;vec3 A=vec3(.0,.245,.088),R=vec3(.058,.082,.125);vec3 k=mix(R,A,vS.g);float edge=step(.5,vE)*step(vE,1.5),side=step(1.5,vE);k*=1.+(vn(p*.05)-.5)*.25;k=mix(k,k*2.1+vec3(.03),vS.b*.75);k=mix(k,mix(vec3(.42,.50,.62),vec3(.52,.92,.70),vS.g),edge*.85);k=mix(k,k*mix(.55,1.35,vSd),side);diffuseColor.rgb=k;diffuseColor.a=vS.a;ao0=mix(aoAt(p),1.,.55);",fe:"{vec3 gl=mix(vec3(.16,.22,.36),vec3(.02,.80,.36),vS.g);float e_=step(.5,vE);totalEmissiveRadiance+=gl*(uNight*(.30+.55*e_)+vS.b*(.10+.25*uNight+.2*e_));}"}),y=this.tileM=new _e(p,M);y.receiveShadow=!0,y.castShadow=!0,y.renderOrder=2,y.frustumCulled=!1,y.customDepthMaterial=this.depth(this.tU,m.replace("flat varying vec4 vS;varying float vE;varying float vSd;",""),_.replace("vS=s_;vE=aE;","").replace("vSd=1.-lo_;",""),"tileD"),this.scene.add(y)}tileGeo(t){let e=this.b,n=this.meta.plots[t].i,s=[],r=[],a=[],o=new Map,l=[0,0,0];for(let u=0;u<e.gi.length;u+=3){let f=e.gi[u];if(e.gp[f]===n)for(let h=0;h<3;h++){let d=e.gi[u+h],p=e.gx[2*d]*65536+e.gx[2*d+1],x=o.get(p);if(x===void 0){x=s.length/3,o.set(p,x);let g=vn(e.gx[2*d]),m=En(e.gx[2*d+1]);s.push(g,this.g.at(g,m)+.05,m),this.g.n(g,m,l),r.push(...l)}a.push(x)}}let c=new Ae;return c.setAttribute("position",new Ht(s,3)),c.setAttribute("normal",new Ht(r,3)),c.setIndex(a),c}depth(t,e,n,s){let r=new Wr({side:sn});return r.onBeforeCompile=a=>{Object.assign(a.uniforms,It,t||{}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
`+e).replace("#include <begin_vertex>",`#include <begin_vertex>
`+n)},r.customProgramCacheKey=()=>s,r}houses(){let t=this.b,e=(u,f)=>{let h=t[u+"y"].length,d=new Float32Array(h*3);for(let x=0;x<h;x++)d[3*x]=vn(t[u+"x"][2*x]),d[3*x+1]=t[u+"y"][x]/100-20,d[3*x+2]=En(t[u+"x"][2*x+1]);let p=new Ae;if(p.setAttribute("position",new He(d,3)),p.setAttribute("normal",new He(t[u+"n"],3,!0)),p.setIndex(new He(t[u+"i"],1)),f){let x=new Float32Array(h*2);for(let m=0;m<2*h;m++)x[m]=t.hu[m]/50;p.setAttribute("aU",new He(x,2)),p.setAttribute("aM",new He(t.hm,1)),p.setAttribute("aS",new He(t.hs,1));let g=new Float32Array(h);for(let m=0;m<h;m++)g[m]=t.hb[m]/100-20;p.setAttribute("aB",new He(g,1))}return p},n="uniform float uGrow;float gr_(float x){float t=clamp(uGrow*1.9-(x+800.)/1780.,0.,1.);float q=1.-pow(1.-t,3.);return q*(1.+.12*sin(t*3.1416)*(1.-t));}",s="attribute vec2 aU;attribute float aM,aS,aB;varying vec2 vU;flat varying float vM,vH;varying float vUp;"+n,a=Ei(new On({side:sn}),{key:"house",vp:s,vb:"vU=aU;vM=aM;vH=aS;vUp=position.y-aB;if(uGrow<1.)transformed.y=mix(aB-1.,position.y,gr_(position.x));",fp:"varying vec2 vU;flat varying float vM,vH;varying float vUp;",fc:`int c=int(vM+.5);float s=vH;vec3 k;float r1=h21(vec2(s,1.7)),r2=h21(vec2(s,8.3));vec2 fw=fwidth(vU);float lit=0.;ao0=mix(.62,1.,smoothstep(0.,4.5,vUp));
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
     diffuseColor.rgb=k;`,fe:"{totalEmissiveRadiance+=lit*mix(vec3(1.7,.92,.36),vec3(1.6,1.15,.66),h21(vec2(vH,floor(vU.x))))*1.15;float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4)*exp(-vUp*.22);}"}),o=this.houseM=new _e(e("h",1),a);o.castShadow=o.receiveShadow=!0,o.customDepthMaterial=this.depth(null,"attribute float aB;"+n,"if(uGrow<1.)transformed.y=mix(aB-1.,position.y,gr_(position.x));","houseD"),this.scene.add(o);let l=Ei(new On,{key:"fence",vp:n,vb:"if(uGrow<1.)transformed.y-=1.9*(1.-min(1.,gr_(position.x)));",fc:"diffuseColor.rgb=vec3(.80,.73,.60)*(.94+.12*vn(vW.xz*.6));ao0=.5+.5*aoAt(vW.xz);",fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4);}"}),c=this.fenceM=new _e(e("w",0),l);c.castShadow=c.receiveShadow=!0,this.scene.add(c)}trees(){let t=this.b,e=t.tx.length/2,n=this.hi,s=[[],[],[]];for(let u=0;u<e;u++)s[t.tr[4*u+2]].push(u);let r=u=>{let f=[],h=[],d=[],p=[],x=(m,_)=>{let y=f.length/3;for(let S=0;S<=5;S++){let w=S/5*6.2832;for(let v of[0,_])f.push(Math.cos(w)*m*(v?.7:1),v,Math.sin(w)*m*(v?.7:1)),h.push(Math.cos(w),0,Math.sin(w)),d.push(0)}for(let S=0;S<5;S++){let w=y+2*S;p.push(w,w+1,w+2,w+1,w+3,w+2)}},g=(m,_,M,y,S,w,v,b)=>{let P=new Qa(1,v),A=P.attributes.position,I=new Map;for(let C=0;C<A.count;C++){let L=A.getX(C),U=A.getY(C),k=A.getZ(C),B=L.toFixed(3)+U.toFixed(3)+k.toFixed(3),F=I.get(B);if(F===void 0){F=f.length/3,I.set(B,F);let q=1+.13*Math.sin(L*5.1+b)*Math.cos(k*4.3+b*2)+.09*Math.sin(U*6+b);f.push(m+L*y*q,_+U*S*q,M+k*w*q);let W=Math.hypot(L/y,U/S,k/w);h.push(L/y/W,U/S/W,k/w/W),d.push(1)}p.push(F)}};if(u===0)x(.16,.42),g(0,.64,0,.96,.36,.96,n?1:0,1);else if(u===1)x(.12,.4),g(.06,.62,0,.84,.37,.84,n?1:0,3),n&&g(-.34,.5,.3,.5,.24,.5,0,5);else{let m=n?8:5,_=[[0,.06],[.62,.1],[.95,.24],[.88,.45],[.6,.7],[.28,.9],[0,1.02]],M=f.length/3;x(.16,.12);let y=f.length/3;for(let S=0;S<_.length;S++)for(let w=0;w<=m;w++){let v=w/m*6.2832,b=_[S][0]*(1+.08*Math.sin(w*2.4+S*1.7));f.push(Math.cos(v)*b,_[S][1],Math.sin(v)*b),h.push(Math.cos(v)*.93,.36*(S<2?-1:1),Math.sin(v)*.93),d.push(1)}for(let S=0;S<_.length-1;S++)for(let w=0;w<m;w++){let v=y+S*(m+1)+w;p.push(v,v+m+1,v+1,v+1,v+m+1,v+m+2)}}return[f,h,d,p]},a="attribute float aK;attribute vec4 iP;attribute vec2 iS;varying float vK,vY;flat varying float vSe;uniform float uTime,uWalk;uniform float uGrow;float tg_(float x){float t=clamp(uGrow*2.1-.35-(x+800.)/1780.,0.,1.);return t*t*(3.-2.*t);}",o="{float a_=iP.w*.3927,c_=cos(a_),s_=sin(a_);vec3 n_=vec3(objectNormal.x/iS.x,objectNormal.y/iS.y,objectNormal.z/iS.x);objectNormal=normalize(vec3(n_.x*c_-n_.z*s_,n_.y,n_.x*s_+n_.z*c_));}",l="{float a_=iP.w*.3927,c_=cos(a_),s_=sin(a_),g_=uGrow<1.?tg_(iP.x):1.;vec3 q_=vec3(position.x*iS.x,position.y*iS.y,position.z*iS.x)*g_;float w_=sin(uTime*1.3+iP.x*.05+iP.w)*.018*position.y*position.y*iS.y;transformed=vec3(q_.x*c_-q_.z*s_+iP.x+w_,q_.y+iP.y-.15,q_.x*s_+q_.z*c_+iP.z+w_*.6);}",c=[[".235,.285,.125",".33,.36,.19"],[".115,.225,.055",".21,.32,.085"],[".055,.135,.050",".10,.19,.065"]];this.treeMs=[],this.treeMats=[];for(let u=0;u<3;u++){let[f,h,d,p]=r(u),x=Ei(new On,{key:"tree"+u,vp:a,vn:o,vb:l+"vK=aK;vY=position.y;vSe=iP.w;",fp:"varying float vK,vY;flat varying float vSe;",fc:`float r=h21(vec2(vSe,3.1));vec3 f=mix(vec3(${c[u][0]}),vec3(${c[u][1]}),r);f*=.80+.42*smoothstep(.25,1.,vY)+.16*(vn(vW.xz*1.7+vW.y)-.5);diffuseColor.rgb=mix(vec3(.16,.10,.06),f,step(.5,vK));ao0=mix(.42,1.,smoothstep(.2,.8,vY))*mix(.75,1.,aoAt(vW.xz));`,fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.2,.85,.45)*(1.1-vY*.6);}"}),g=this.depth(null,a.replace("varying float vK,vY;flat varying float vSe;",""),l,"treeD");this.treeMats[u]=x;let m=new Map;for(let _ of s[u]){let M=Math.floor((vn(t.tx[2*_])+dh)/164);(m.get(M)||m.set(M,[]).get(M)).push(_)}for(let _ of m.values()){let M=new yi;M.setAttribute("position",new Ht(f,3)),M.setAttribute("normal",new Ht(h,3)),M.setAttribute("aK",new Ht(d,1)),M.setIndex(p);let y=new Float32Array(_.length*4),S=new Float32Array(_.length*2),w=1e9,v=-1e9,b=1e9,P=-1e9;_.forEach((I,C)=>{let L=vn(t.tx[2*I]),U=En(t.tx[2*I+1]);y.set([L,this.g.at(L,U),U,t.tr[4*I+3]&15|0],4*C),y[4*C+3]=t.tr[4*I+3]/16,S[2*C]=t.tr[4*I]/20,S[2*C+1]=t.tr[4*I+1]/10,w=Math.min(w,L),v=Math.max(v,L),b=Math.min(b,U),P=Math.max(P,U)}),M.setAttribute("iP",new Mn(y,4)),M.setAttribute("iS",new Mn(S,2)),M.instanceCount=_.length,M.boundingSphere=new Ni(new To((w+v)/2,22,(b+P)/2),Math.hypot(v-w,P-b)/2+45);let A=new _e(M,x);A.castShadow=A.receiveShadow=!0,A.customDepthMaterial=g,this.scene.add(A),this.treeMs.push(A)}}}lamps(){let t=this.b,e=t.la.length,n=new yi,s=new Ya(.07,.12,6.4,5,1,!0).translate(0,3.2,0),r=new Oi(1.7,.1,.1).translate(.85,6.35,0),a=new Oi(.75,.12,.3).translate(1.6,6.28,0),o=[],l=[],c=[],u=[];[[s,0],[r,0],[a,1]].forEach(([_,M])=>{let y=o.length/3;o.push(..._.attributes.position.array),l.push(..._.attributes.normal.array);for(let S=0;S<_.attributes.position.count;S++)c.push(M);for(let S of _.index.array)u.push(S+y)}),n.setAttribute("position",new Ht(o,3)),n.setAttribute("normal",new Ht(l,3)),n.setAttribute("aK",new Ht(c,1)),n.setIndex(u);let f=new Float32Array(e*4),h=new Float32Array(e*3);for(let _=0;_<e;_++){let M=vn(t.lx[2*_]),y=En(t.lx[2*_+1]),S=t.la[_]/255*6.28319;f.set([M,this.g.at(M,y),y,S],4*_),h.set([M+Math.cos(S)*1.6,f[4*_+1]+6.2,y+Math.sin(S)*1.6],3*_)}n.setAttribute("iP",new Mn(f,4)),n.instanceCount=e;let d=Ei(new On,{key:"lamp",vp:"attribute float aK;attribute vec4 iP;varying float vK;",vn:"{float c_=cos(iP.w),s_=sin(iP.w);objectNormal=vec3(objectNormal.x*c_-objectNormal.z*s_,objectNormal.y,objectNormal.x*s_+objectNormal.z*c_);}",vb:"{float c_=cos(iP.w),s_=sin(iP.w);transformed=vec3(position.x*c_-position.z*s_+iP.x,position.y+iP.y,position.x*s_+position.z*c_+iP.z);vK=aK;}",fp:"varying float vK;",fc:"diffuseColor.rgb=mix(vec3(.23,.25,.25),vec3(.85,.82,.74),vK);",fe:"totalEmissiveRadiance+=vK*uLamp*vec3(3.,2.1,1.1);"}),p=new _e(n,d);p.frustumCulled=!1,p.castShadow=!1,this.scene.add(p),this.lampM=p;let x=new Ae;x.setAttribute("position",new He(h,3));let g=new Ke({transparent:!0,depthWrite:!1,blending:Zr,uniforms:{uLamp:It.uLamp,uPx:se(1)},vertexShader:"uniform float uPx;varying float a;void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;float s=uPx*15./-v.z;gl_PointSize=clamp(s,2.4,64.);a=min(1.,s/2.4+.25);}",fragmentShader:"uniform float uLamp;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=pow(max(0.,1.-d),2.2);gl_FragColor=vec4(vec3(1.,.74,.40)*g*uLamp*a*1.05,1.);}"}),m=this.glow=new Va(x,g);m.frustumCulled=!1,m.renderOrder=6,this.scene.add(m)}carGeo(){let t=(l,c,u,f,h,d,p,x=1)=>{let g=new Oi(l,c,u),m=g.attributes.position;for(let _=0;_<m.count;_++)m.getY(_)>0&&(m.setX(_,m.getX(_)*x),m.setZ(_,m.getZ(_)*(x<1?.88:1)));return g.translate(f,h,d),g.computeVertexNormals(),[g,p]},e=[t(4.3,.72,1.8,0,.72,0,0),t(2.5,.62,1.62,-.15,1.36,0,1,.74),t(.08,.18,1.5,2.16,.82,0,2),t(.08,.18,1.5,-2.16,.86,0,3),t(.7,.62,1.86,1.35,.33,0,4),t(.7,.62,1.86,-1.35,.33,0,4)],n=[],s=[],r=[],a=[];for(let[l,c]of e){let u=n.length/3;n.push(...l.attributes.position.array),s.push(...l.attributes.normal.array);for(let f=0;f<l.attributes.position.count;f++)r.push(c);for(let f of l.index.array)a.push(f+u)}let o=new yi;return o.setAttribute("position",new Ht(n,3)),o.setAttribute("normal",new Ht(s,3)),o.setAttribute("aK",new Ht(r,1)),o.setIndex(a),o}cars(){let t=this.b,e=t.ca.length/2,n=this.meta.routes,s=0;this.routes=n.map(_=>{let M=new Float32Array(_*2);for(let y=0;y<_;y++)M[2*y]=vn(t.rx[2*(s+y)]),M[2*y+1]=En(t.rx[2*(s+y)+1]);return s+=_,M});let r=this.mv=[];this.routes.forEach((_,M)=>{for(let y=0;y<(this.hi?4:3);y++)r.push({r:_,L:_.length/2-1,t:(y+.31*M)/(this.hi?4:3)%1*(_.length/2-1),v:(y%2?1:-1)*(.95+.35*((M*7+y*3)%5)/5),c:(M*3+y*5)%7})});let a=e+r.length,o=this.carGeo(),l=this.carA=new Float32Array(a*4),c=new Float32Array(a*3);for(let _=0;_<e;_++){let M=vn(t.cx[2*_]),y=En(t.cx[2*_+1]);l.set([M,this.g.at(M,y),y,t.ca[2*_]/255*6.28319],4*_),c.set([t.ca[2*_+1],0,0],3*_)}r.forEach((_,M)=>{c.set([_.c,1,0],3*(e+M))}),this.carN=e,this.carP=new Mn(l,4),this.carP.setUsage(yo),this.carB=new Mn(c,3),o.setAttribute("iP",this.carP),o.setAttribute("iB",this.carB),o.instanceCount=a;let u="attribute float aK;attribute vec4 iP;attribute vec3 iB;varying float vK;flat varying vec3 vB;",f="{float c_=cos(iP.w),s_=sin(iP.w);objectNormal=vec3(objectNormal.x*c_-objectNormal.z*s_,objectNormal.y,objectNormal.x*s_+objectNormal.z*c_);}",h="{float c_=cos(iP.w),s_=sin(iP.w);vec3 q_=position;q_.y+=q_.x*iB.z;transformed=vec3(q_.x*c_-q_.z*s_+iP.x,q_.y+iP.y,q_.x*s_+q_.z*c_+iP.z);}",d=Ei(new On,{key:"car",vp:u,vn:f,vb:h+"vK=aK;vB=iB;",fp:"varying float vK;flat varying vec3 vB;",fc:"float q=vB.x;vec3 k=q<1.5?vec3(.86):(q<2.5?vec3(.55,.56,.58):(q<3.5?vec3(.06):(q<4.5?vec3(.40,.05,.04):(q<5.5?vec3(.06,.13,.28):vec3(.62,.56,.45)))));diffuseColor.rgb=vK<.5?k:(vK<1.5?vec3(.05,.07,.09):(vK<2.5?vec3(.9):(vK<3.5?vec3(.35,.02,.02):vec3(.03))));ao0=.9;",fe:"if(vB.y>.5){if(vK>1.5&&vK<2.5)totalEmissiveRadiance+=vec3(3.,2.7,2.1)*uNight;if(vK>2.5&&vK<3.5)totalEmissiveRadiance+=vec3(2.2,.08,.04)*uNight;}{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4)*.7;}"}),p=this.carM=new _e(o,d);p.frustumCulled=!1,p.castShadow=!0,p.customDepthMaterial=this.depth(null,u.replace("varying float vK;flat varying vec3 vB;",""),h,"carD"),this.scene.add(p);let x=new yi;x.setAttribute("position",new Ht([2,.35,-1.1,17,.35,-4.6,17,.35,4.6,2,.35,1.1],3)),x.setIndex([0,2,1,0,3,2]),x.instanceCount=r.length,this.beam=new Mn(new Float32Array(r.length*4),4),this.beam.setUsage(yo),this.beamS=new Mn(new Float32Array(r.length),1),this.beamS.setUsage(yo),x.setAttribute("iP",this.beam),x.setAttribute("iZ",this.beamS);let g=new Ke({transparent:!0,depthWrite:!1,blending:Zr,side:sn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{uNight:It.uNight},vertexShader:"attribute vec4 iP;attribute float iZ;varying vec2 q;void main(){float c=cos(iP.w),s=sin(iP.w);vec3 p=position;q=vec2((p.x-2.)/15.,p.z/(1.1+3.5*(p.x-2.)/15.));p.y+=p.x*iZ;vec3 w=vec3(p.x*c-p.z*s+iP.x,p.y+iP.y,p.x*s+p.z*c+iP.z);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:"uniform float uNight;varying vec2 q;void main(){float a=pow(1.-q.x,1.6)*(1.-q.y*q.y)*uNight*.42;gl_FragColor=vec4(vec3(1.,.93,.76)*a,1.);}"}),m=this.beamM=new _e(x,g);m.frustumCulled=!1,m.renderOrder=5,this.scene.add(m),this.moveCars(0)}moveCars(t){let e=this.carA,n=this.carN;this.mv.forEach((s,r)=>{s.t+=s.v*t*8.2/6,s.t>s.L-.01&&(s.t=0),s.t<0&&(s.t=s.L-.02);let a=Math.floor(s.t),o=s.t-a,l=s.r,c=l[2*a],u=l[2*a+1],f=l[2*a+2],h=l[2*a+3],d=f-c,p=h-u,x=Math.hypot(d,p)||1;d/=x,p/=x,s.v<0&&(d=-d,p=-p);let g=c+(f-c)*o-p*1.9,m=u+(h-u)*o+d*1.9,_=this.g.at(g,m),M=(this.g.at(g+d*3,m+p*3)-this.g.at(g-d*3,m-p*3))/6,y=Math.atan2(p,d);(s.a===void 0||t===0)&&(s.a=y);let S=(y-s.a+9.42478)%6.28319-3.14159;s.a+=S*Math.min(1,t*5);let w=Math.min(s.t,s.L-s.t),v=w<1.2?-60:0,b=4*(n+r);e[b]=g,e[b+1]=_+v,e[b+2]=m,e[b+3]=s.a,this.carB.array[3*(n+r)+2]=M,this.beam.array.set([g,_+v,m,s.a],4*r),this.beamS.array[r]=M}),this.carP.needsUpdate=!0,this.carB.needsUpdate=!0,this.beam.needsUpdate=!0,this.beamS.needsUpdate=!0}labels(){let t=this.meta.plots,e=this.tid,n=e.length,s=256,r=192,a=2048,o=8,l=Math.ceil(n/o),c=document.createElement("canvas");c.width=a,c.height=l*r;let u=c.getContext("2d");u.textAlign="center",u.fillStyle="#fff",e.forEach((_,M)=>{let y=M%o*s+s/2,S=Math.floor(M/o)*r;u.font='600 108px "Lexend Variable",sans-serif',u.textBaseline="alphabetic",u.fillText(_,y,S+102),u.font='400 52px "Lexend Variable",sans-serif',t[_].a&&u.fillText(t[_].a+" m\xB2",y,S+166)});let f=new Ss(c);f.anisotropy=8,f.flipY=!1,f.colorSpace=un;let h=new yi;h.setAttribute("position",new Ht([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,2,1,0,3,2]);let d=new Float32Array(n*4),p=new Float32Array(n*4);e.forEach((_,M)=>{let y=t[_],[S,w]=y.c,v=6,b=(this.g.at(S+v,w)-this.g.at(S-v,w))/(2*v),P=(this.g.at(S,w+v)-this.g.at(S,w-v))/(2*v);d.set([S,this.g.at(S,w),w,Math.min(11.5,y.R*1.02)],4*M),p.set([b,P,M%o,Math.floor(M/o)],4*M)}),h.setAttribute("iP",new Mn(d,4)),h.setAttribute("iS",new Mn(p,4)),h.instanceCount=n;let x=this.ex=e.map(_=>{let M=t[_].r,[y,S]=t[_].c,w=0,v=1,b=0;for(let A=0;A<M.length;A+=2){let I=(A+2)%M.length,C=M[I]-M[A],L=M[I+1]-M[A+1],U=Math.hypot(C,L);U>w&&(w=U,v=C/U,b=L/U)}let P=(A,I)=>{let C=1e9;for(let L=0;L<M.length;L+=2){let U=(L+2)%M.length,k=M[L]-y,B=M[L+1]-S,F=M[U]-M[L],q=M[U+1]-M[L+1],W=A*q-I*F;if(Math.abs(W)<1e-9)continue;let Z=(k*q-B*F)/W,st=(k*I-B*A)/W;Z>0&&st>=0&&st<=1&&(C=Math.min(C,Z))}return C>1e8?10:C};return[v,b,Math.min(P(v,b),P(-v,-b)),Math.min(P(-b,v),P(b,-v))]});h.setAttribute("iE",new Mn(new Float32Array(x.flat()),4));let g=new Ke({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-20,uniforms:{uT:se(f),uAz:It.uAz,uLab:It.uLab,uArea:It.uArea,uTile:this.tU.uTile,uGrid:se(new kt(1/o,1/l)),uNight:It.uNight,uSel:this.selU=se(new kt(-1,1)),uK:this.selK=se(0),uUp:this.upU=se(.35),uNear:It.uNear,uTall:It.uTall,...mh()},vertexShader:`attribute vec4 iP,iS,iE;uniform vec2 uAz,uGrid;uniform sampler2D uTile;uniform float uArea,uK,uUp,uNear,uTall;uniform vec2 uSel;varying vec2 q;varying vec2 l;flat varying vec4 st;varying vec3 vO;
      void main(){st=texelFetch(uTile,ivec2(gl_InstanceID,0),0);l=position.xy;float z=iP.w*(abs(float(gl_InstanceID)-uSel.x)<.5?mix(1.,uSel.y,uK):1.)*mix(1.,.87,uArea);vec2 o=position.xy*vec2(z,z*.75);o.y+=z*.18*(1.-uArea);{float c_=abs(dot(uAz.yx,iE.xy)),s_=abs(uAz.y*iE.y-uAz.x*iE.x);o.y*=clamp(min(iE.z/max(c_,.001),iE.w/max(s_,.001))*mix(.94,.80,uArea)/(.75*max(z,.01)),1.,uTall);}vec2 w=vec2(o.x*uAz.x+o.y*uAz.y,-o.x*uAz.y+o.y*uAz.x);q=(vec2(position.x,position.y)*.5+.5+iS.zw)*uGrid;
      vec3 p=vec3(iP.x+w.x,iP.y+w.x*iS.x+w.y*iS.y+st.r+uUp,iP.z+w.y);vO=p;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}`,fragmentShader:na+"uniform sampler2D uT;uniform float uLab,uArea,uNight;varying vec2 q;varying vec2 l;flat varying vec4 st;void main(){float a=texture2D(uT,q).a;a*=l.y>.14?uArea:1.;a*=uLab*smoothstep(.05,.5,st.a)*mix(.4,1.,seen());if(a<.01)discard;gl_FragColor=vec4(vec3(1.),a*mix(.82,1.,st.g));}"}),m=this.labM=new _e(h,g);m.frustumCulled=!1,m.renderOrder=4,m.layers.set(1),m.layers.enable(2),this.scene.add(m)}relabel(t){let e=this.meta.plots,n=this.labM.geometry,s=n.attributes.iP,r=n.attributes.iS;this.tid.forEach((a,o)=>{let[l,c]=e[a].c,u=6,f=Math.min(11.5,e[a].R*1.02),h=t&&t[a];h&&h.length>2&&(l=h[2],c=h[3],f*=h[4]),t&&(!h||h[0]<.1)&&(f=0),s.setXYZW(o,l,this.g.at(l,c),c,f);{let p=this.ex[o],x=n.attributes.iE,g=h&&h.length>2?e[a].R*h[4]:0;x.setXYZW(o,p[0],p[1],g||p[2],g||p[3]),x.needsUpdate=!0}let d=p=>Math.max(-.4,Math.min(.4,p));r.setX(o,d((this.g.at(l+u,c)-this.g.at(l-u,c))/(2*u))),r.setY(o,d((this.g.at(l,c+u)-this.g.at(l,c-u))/(2*u)))}),s.needsUpdate=r.needsUpdate=!0}drawn(t){for(let e of[this.groundM,this.slabM,this.tableMesh,this.tileM,this.houseM,this.fenceM,this.lampM,this.glow,this.carM,this.beamM,this.compG,this.farM,...this.treeMs])e&&(t||e!==this.farM)&&(e.visible=t);t&&this.farM&&(this.farM.visible=!1),this.isDrawn=t,this.dirtyShadow=!0}pickSetup(){let t=this.pickG=new Zn;t.visible=!1,this.scene.add(t);let e=this.pU={uK:se(0),uC:se(oi("#ffffff")),uNight:It.uNight,uH:se(7),uTime:It.uTime,uNear:It.uNear,...mh()};this.lineMat=new Ke({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-30,uniforms:e,vertexShader:"uniform float uNear;varying vec3 vO;void main(){vec3 p=position;vO=p;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}",fragmentShader:na+"uniform float uK;void main(){gl_FragColor=vec4(1.,1.,1.,uK*mix(.34,1.,seen()));}"}),this.curMat=new Ke({transparent:!0,depthWrite:!1,side:sn,uniforms:e,vertexShader:"attribute float aT;varying float t;varying vec3 vO;uniform float uH,uK,uNear;void main(){t=aT;vec3 p=position;p.y+=aT*uH*uK;vO=p;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}",fragmentShader:na+"uniform float uK,uNight;varying float t;void main(){float a=pow(1.-t,2.4);vec3 c=mix(vec3(.10,.72,.38),vec3(.55,1.,.78),uNight);gl_FragColor=vec4(mix(vec3(1.),c,smoothstep(.0,.12,t)),a*uK*mix(.62,.72,uNight)*seen());}"});let n=this.dimC=document.createElement("canvas");n.width=1024,n.height=512,this.dimT=new Ss(n),this.dimT.flipY=!1,this.dimT.anisotropy=8,this.dimT.colorSpace=un,this.dimMat=new Ke({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-10,polygonOffsetUnits:-40,uniforms:{...e,uT:se(this.dimT),uAz:It.uAz},vertexShader:"attribute vec2 aD,aQ,aUV;attribute float aY;uniform vec2 uAz;uniform float uNear;varying vec2 q;varying vec3 vO;void main(){float s=dot(aD,vec2(uAz.x,-uAz.y))<-.02?-1.:1.;vec2 e=aD*s,n=vec2(e.y,-e.x);vec2 w=e*aQ.x-n*aQ.y;vec3 p=vec3(position.x+w.x,position.y+aY,position.z+w.y);q=aUV;vO=p;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}",fragmentShader:na+"uniform sampler2D uT;uniform float uK;varying vec2 q;void main(){vec4 t=texture2D(uT,q);if(t.a<.01)discard;gl_FragColor=vec4(t.rgb,t.a*uK*seen());}"})}pick(t){let e=this.pickG;for(let M of[...e.children])e.remove(M),M.geometry.dispose();if(e.visible=!!t,this.selU.value.x=-1,!t)return;let n=this.meta.plots[t],s=n.r,r=s.length/2,a=this.g,o=[],l=[],c=[],u=[],f=[],h=0;for(let M=0;M<r;M++){let y=(M+1)%r;h+=s[2*M]*s[2*y+1]-s[2*y]*s[2*M+1]}let d=h>0?1:-1;for(let M=0;M<r;M++){let y=(M+1)%r,S=s[2*M],w=s[2*M+1],v=s[2*y],b=s[2*y+1],P=Math.hypot(v-S,b-w),A=Math.max(1,Math.round(P/3)),I=-(b-w)/P*d,C=(v-S)/P*d;for(let L=0;L<A;L++){let U=L/A,k=(L+1)/A,B=[[S+(v-S)*U,w+(b-w)*U],[S+(v-S)*k,w+(b-w)*k]],F=o.length/3,q=c.length/3;for(let W of B){let Z=a.at(W[0],W[1]);o.push(W[0]-I*.15,Z+.22,W[1]-C*.15,W[0]+I*.42,Z+.22,W[1]+C*.42),c.push(W[0],Z,W[1],W[0],Z,W[1]),u.push(0,1)}l.push(F,F+1,F+2,F+1,F+3,F+2),f.push(q,q+1,q+2,q+1,q+3,q+2)}}let p=new Ae;p.setAttribute("position",new Ht(o,3)),p.setIndex(d>0?l:l.reverse()),this.lineMat.side=sn;let x=new _e(p,this.lineMat);x.renderOrder=5;let g=new Ae;g.setAttribute("position",new Ht(c,3)),g.setAttribute("aT",new Ht(u,1)),g.setIndex(f);let m=new _e(g,this.curMat);m.renderOrder=7,It.uNear.value>0?this.tid.includes(t)?(p.dispose(),g.dispose()):(e.add(x),g.dispose()):e.add(x,m);{let M=Math.min(11.5,n.R*1.02);this.selU.value.set(this.tid.indexOf(t),Math.min(1,Math.max(.6,(n.R-4.2)/(M*.84)))),this.selK=this.pU.uK}this.labM.material.uniforms.uK=this.pU.uK;let _=n.s||[];if(_.length){let M=this.dimC.getContext("2d");M.clearRect(0,0,1024,512),M.textAlign="center",M.textBaseline="middle",M.font='600 62px "Lexend Variable",sans-serif';let y=[],S=[],w=[],v=[],b=[],P=[],A=4,I=128,C=256;_.slice(0,16).forEach((k,B)=>{let F=(k[1]?"":"\u2248")+(k[1]?String(k[0]):k[0].toFixed(1)),q=B%A*C,W=Math.floor(B/A)*I;M.lineWidth=16,M.lineJoin="round",M.strokeStyle="rgba(6,40,24,.78)",M.strokeText(F,q+C/2,W+I/2+4),M.fillStyle="#fff",M.fillText(F,q+C/2,W+I/2+4);let Z=Math.cos(k[4]),st=Math.sin(k[4]),ft=-st,Ot=Z,J=k[2]+ft*2,tt=k[3]+Ot*2,xt=!1;for(let ue=0,Zt=r-1;ue<r;Zt=ue++){let rt=s[2*ue],lt=s[2*ue+1],mt=s[2*Zt],yt=s[2*Zt+1];lt>tt!=yt>tt&&J<(mt-rt)*(tt-lt)/(yt-lt)+rt&&(xt=!xt)}xt||(ft=-ft,Ot=-Ot);let Lt=Math.hypot(k[7]-k[5],k[8]-k[6]),dt=Math.min(3.7,Math.max(1.5,Lt*.42)),$t=dt*.5+.75,Me=k[2]+ft*$t,Dt=k[3]+Ot*$t,he=y.length/3;for(let[ue,Zt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){y.push(Me,a.at(Me,Dt),Dt);let rt=1.5,lt=(a.at(Me+rt,Dt)-a.at(Me-rt,Dt))/(2*rt),mt=(a.at(Me,Dt+rt)-a.at(Me,Dt-rt))/(2*rt);S.push(Z,st),w.push(ue*dt,Zt*dt*.5),v.push((q+(ue+1)/2*C)/1024,(W+(Zt+1)/2*I)/512),b.push(.45+Math.abs(lt)*dt*.6+Math.abs(mt)*dt*.6)}P.push(he,he+2,he+1,he,he+3,he+2)}),this.dimT.needsUpdate=!0;let L=new Ae;L.setAttribute("position",new Ht(y,3)),L.setAttribute("aD",new Ht(S,2)),L.setAttribute("aQ",new Ht(w,2)),L.setAttribute("aUV",new Ht(v,2)),L.setAttribute("aY",new Ht(b,1)),L.setIndex(P),this.dimMat.side=sn;let U=this.dimM=new _e(L,this.dimMat);U.renderOrder=8,U.frustumCulled=!1,e.add(U)}else this.dimM=null;for(let M of e.children)M.layers.set(1),M.layers.enable(2)}compass(t){let e=this.compG||(this.compG=new Zn);for(let l of[...e.children])e.remove(l),l.geometry.dispose();this.scene.add(e);let n=905,s=-20.6,r=[];for(let l=0;l<240;l++){let c=l/240*6.28319,u=(l+1)/240*6.28319;r.push(Math.cos(c)*n,s,Math.sin(c)*n,Math.cos(u)*n,s,Math.sin(u)*n)}for(let l=0;l<72;l++){let c=Ls(l*5,0),u=l%18===0?0:l%3===0?26:13;u&&r.push(c[0]*n,s,c[2]*n,c[0]*(n+u),s,c[2]*(n+u))}let a=new Ae;a.setAttribute("position",new Ht(r,3)),this.compL=this.compL||new Ks({transparent:!0,opacity:.3,depthWrite:!1});let o=new Ga(a,this.compL);o.renderOrder=-4,e.add(o),t.forEach((l,c)=>{let u=document.createElement("canvas");u.width=u.height=128;let f=u.getContext("2d");f.font="500 "+(l.length>1?46:84)+'px "Readex Pro Variable","Lexend Variable",sans-serif',f.textAlign="center",f.textBaseline="middle",f.fillStyle="#fff",f.fillText(l,64,70);let h=new Ss(u),d=new Ke({transparent:!0,depthWrite:!1,uniforms:{uT:se(h),uAz:It.uAz,uC:this.compC||(this.compC=se(oi("#123")))},vertexShader:"uniform vec2 uAz;varying vec2 q;void main(){q=position.xy*.5+.5;q.y=1.-q.y;vec2 o=vec2(position.x,-position.y)*34.;vec2 w=vec2(o.x*uAz.x+o.y*uAz.y,-o.x*uAz.y+o.y*uAz.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(w.x,0.,w.y,1.);}",fragmentShader:`uniform sampler2D uT;uniform vec3 uC;varying vec2 q;void main(){float a=texture2D(uT,vec2(q.x,1.-q.y)).a;gl_FragColor=vec4(uC,a*.62);
#include <colorspace_fragment>
}`}),p=new _e(new ws(2,2),d),x=Ls(c*90,0);p.position.set(x[0]*(n+44),s,x[2]*(n+44)),p.frustumCulled=!1,p.renderOrder=-4,d.side=sn,e.add(p)})}path(t,e,n,s){if(!this.pathL){this.pathL=new Gr(new Ae,new Ks({color:"#e8a13a",transparent:!0,opacity:0,depthWrite:!1})),this.pathL.renderOrder=9,this.pathL.frustumCulled=!1,this.scene.add(this.pathL);let o=document.createElement("canvas");o.width=o.height=128;let l=o.getContext("2d"),c=l.createRadialGradient(64,64,6,64,64,64);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.28,"rgba(255,236,190,1)"),c.addColorStop(.34,"rgba(255,205,120,.55)"),c.addColorStop(1,"rgba(255,190,90,0)"),l.fillStyle=c,l.fillRect(0,0,128,128),this.sunS=new Ha(new Hr({map:new Ss(o),transparent:!0,depthWrite:!1,opacity:0})),this.sunS.scale.setScalar(120),this.sunS.renderOrder=10,this.scene.add(this.sunS)}let r=[],a=620;for(let o=4;o<=21;o+=.2){let l=Vi(t,e,n,o);if(l.alt<-1)continue;let c=Ls(l.az,l.alt);r.push(c[0]*a,20+c[1]*a,c[2]*a)}this.pathL.geometry.setAttribute("position",new Ht(r,3)),this.pathL.geometry.attributes.position.needsUpdate=!0}sunMark(t){if(!this.pathL)return;let e=Ls(this.saz,this.alt),n=620;this.sunS.position.set(e[0]*n,20+e[1]*n,e[2]*n),this.sunS.material.opacity=this.alt>-1?t:0,this.pathL.material.opacity=t*.75}farLand(){let t=this.b.fg,e=141,n=111,s=[],r=[];for(let h=0;h<n;h++)for(let d=0;d<e;d++){let p=-1400+20*d,x=-1100+20*h;s.push(p,t[h*e+d]/10-.9,x)}let a=(h,d)=>h>-770&&h<770&&d>-250&&d<250;for(let h=0;h<n-1;h++)for(let d=0;d<e-1;d++){let p=h*e+d;r.push(p,p+e,p+1,p+1,p+e,p+e+1)}let o=new Ae;o.setAttribute("position",new Ht(s,3)),o.setIndex(r),o.computeVertexNormals();let l=this.b.bd,c=l.length/2,u=Ei(new On,{key:"far",fc:"vec2 p=vW.xz;float a=vn(p*.0105),b2=vn(p*.034+7.),r=vn(p*.21);vec2 cell=floor(p/92.+vec2(vn(p*.02)*.35));float h=h21(cell);vec3 k=h<.3?vec3(.52,.27,.15):(h<.55?vec3(.60,.42,.25):(h<.75?vec3(.42,.40,.22):vec3(.66,.54,.36)));k=mix(k,vec3(.24,.27,.13),smoothstep(.52,.8,r)*.75*step(.25,h));k*=.86+.28*b2;diffuseColor.rgb=k;ao0=1.;"}),f=this.farM=new _e(o,u);f.visible=!1,f.receiveShadow=!0,this.scene.add(f)}setSun(t,e,n,s){let r=Vi(t,e,n,s),a=r.alt,o=kM(a);this.alt=a,this.saz=r.az,Ls(r.az,Math.max(a,a>-3?1.2:0),this.sdir.toArray?this._d||(this._d=[0,0,0]):0);let l=this._d,c=this.night=Of(3.5,-6,a),u=o[2],f=o[1];if(a<-3.2&&(Ls(232,48,l),u=.85*Of(-3.2,-8,a),f=oi("#9fb8ff")),this.sdir.set(...l),this.sun.color.copy(f),this.compL){let d=c>.5?"#ffffff":"#163528";this.compL.color.set(d),this.compC.value.set(d)}this.sun.intensity=u,this.hemi.color.copy(o[3]),this.hemi.groundColor.copy(o[4]),this.hemi.intensity=o[5]*1.12;let h=this.skyM.uniforms;h.uH.value.copy(o[6]),h.uT.value.copy(o[7]),h.uG.value.copy(o[8]),Ls(r.az,a,l),h.uS.value.set(...l),h.uSC.value.copy(o[1]),h.uN.value=c,It.uNight.value=c,It.uWin.value=c*(s>=17||s<1?1:s<5.5?.18:.5),It.uLamp.value=Of(1.5,-4.5,a),It.uSky.value.copy(o[7]).lerp(o[6],.5),It.uFogC.value.copy(o[6]),It.uCloud.value=a>2?1:0;{let d=Math.min(230,62/Math.max(.16,this.sdir.y)),p=Math.hypot(this.sdir.x,this.sdir.z)||1;this.tabS.value.set(-this.sdir.x/p*d,-this.sdir.z/p*d,a>0?.3:.16)}return this.r.toneMappingExposure=o[9],this.dirtyShadow=!0,r}fitShadow(t,e,n){let s=Math.min(860,Math.max(70,n*.62)),r=this.shadow,a=r.s;(!a||s>a*.98||s<a*.52)&&(a=Math.min(860,s*1.35),r.s=0);let o=a>=850;if(r.s&&!this.dirtyShadow&&!o&&Math.max(Math.abs(t-r.x),Math.abs(e-r.z))<a*.3||r.s&&o&&!this.dirtyShadow)return!1;r.s=a,r.x=o?0:t,r.z=o?0:e;let l=this.sun.shadow.camera,c=1500;l.left=-a,l.right=a,l.top=a*(o?.52:1),l.bottom=-a*(o?.52:1),l.near=10,l.far=c*2,l.updateProjectionMatrix();let u=this.g.at(r.x,r.z);if(this.sun.target.position.set(r.x,o?20:u,r.z),this.sun.position.copy(this.sun.target.position).addScaledVector(this.sdir,c),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld(),o){l.up.set(this.sdir.x*0+0,0,1);let f=new To(1,0,0);l.up.crossVectors(this.sdir,f).normalize(),l.up.y<0&&Math.abs(l.up.z)<.1&&l.up.negate()}else l.up.set(0,1,.001);return this.sun.shadow.normalBias=o?1.1:a>200?.55:.22,this.sun.shadow.bias=o?-7e-4:-4e-4,this.r.shadowMap.needsUpdate=!0,this.dirtyShadow=!1,!0}resize(t,e,n){It.uPx.value=n,this.res.value.set(t*n,e*n),this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.w=t,this.h=e,this.glow.material.uniforms.uPx.value=e*n*1.1}render(){let t=this.r,e=this.cam,n=this.view;if(t.info.reset(),!n||!n.ready)return t.render(this.scene,e);let s=It.uNight.value,r=e.layers.mask,a=this.film?this.film():null,o=this.now||performance.now(),l=!a||a.k<1;n.before(e,o,l),t.setRenderTarget(null),t.autoClear=!1,t.clear(!0,!0,!0),l&&n.compose(e,o),a&&this.paint(a),this.house3&&n.shape(e,this.house3[0],this.house3[1]),It.uHk.value.set(1,n.A.bk),It.uNight.value=0,e.layers.set(2),this.house3&&e.layers.enable(3),t.render(this.scene,e),e.layers.mask=r,t.autoClear=!0,It.uNight.value=s}};var{PI:li,sin:qe,cos:Je,min:Dn,max:Re,hypot:xn,exp:Wi,log:Qn,abs:Ce}=Math,Pe=(i,t,e)=>i<t?t:i>e?e:i,c0=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,h0=i=>1-(1-i)**3,Ao=i=>(i=(i+li)%(2*li),i<0?i+li:i-li),vh=class{constructor(t,e,n){this.W=t,this.el=e,this.on=n,this.s={x:0,z:10,D:1900,a:0,p:.7,f:30},this.in={l:0,r:0,t:0,b:0},this.ins={...this.in},this.v={x:0,z:0,a:0,p:0},this.k=0,this.st=null,this.home=null,this.tw=null,this.pt=new Map,this.ray=new co,this.idle=0,this.spin=!1,this.q0=new cn,this.q1=new cn,this.p1=new V,this.m=new ge,this.air=!1,this.o={...this.s,h:0},this.vc=new gn(30,1,1,9e3),this.bind()}low(t){let e=[[60,.36],[110,.42],[220,.5],[480,.6],[1e3,.68],[2400,.74]],n=Qn(Pe(t,60,2400));for(let s=1;s<e.length;s++)if(t<=e[s][0]||s===e.length-1){let r=Qn(e[s-1][0]),a=Qn(e[s][0]);return e[s-1][1]+(e[s][1]-e[s-1][1])*Pe((n-r)/(a-r),0,1)}}setReach(t){if(!t)return;let e=atob(t.d),n=new Uint8Array(e.length);for(let s=0;s<n.length;s++)n[s]=e.charCodeAt(s);this.rq={...t,d:n,k:Qn(t.hi/t.lo)/255}}reach(t,e,n){let s=this.rq,r=this.minD||0;if(!s)return r;let a=Pe((t-s.x0)/s.s,0,s.w-1.001),o=Pe((e-s.z0)/s.s,0,s.h-1.001),l=(n/(2*li)*s.n%s.n+s.n)%s.n,c=a|0,u=o|0,f=l|0,h=a-c,d=o-u,p=l-f,x=0;for(let g=0;g<8;g++)x+=(g&1?h:1-h)*(g&2?d:1-d)*(g&4?p:1-p)*s.d[((u+(g>>1&1))*s.w+c+(g&1))*s.n+(f+(g>>2))%s.n];return Re(r,s.lo*Wi(x*s.k)*Pe(this.W.h/2/Math.tan((this.home?this.home.f:42)*li/360)/990,.85,1.35))}hold(){let t=this.s,e=Pe(Re(t.w||t.D,this.reach(t.x,t.z,t.a)),this.minD||60,this.maxD||2600);Ce(e-t.D)>.01&&(t.p+=(this.low(e)-this.low(t.D))*.9,t.D=e)}side(t,e,n,s=1){let r=n,a=1e9;for(let o=-s;o<=s+.001;o+=s/12){let l=Qn(this.reach(t,e,n+o))+.22*Ce(o);l<a&&(a=l,r=n+o)}return r}place(t,e,n){let s=this.W,r=s.g,a=r.at(e.x,e.z)+(e.h||0);t.aspect=s.w/s.h,t.position.set(e.x+e.D*Je(e.p)*qe(e.a),a+e.D*qe(e.p),e.z+e.D*Je(e.p)*Je(e.a));let o=r.at(Pe(t.position.x,-800,800),Pe(t.position.z,-300,300))+22;t.position.y<o&&(t.position.y=o),t.up.set(0,1,0),t.lookAt(e.x,a,e.z),t.fov=e.f,t.near=2,t.far=9e3,n=n||this.ins;let l=(n.r-n.l)/2,c=(n.b-n.t)/2;return l||c?t.setViewOffset(s.w,s.h,l,c,s.w,s.h):t.clearViewOffset(),t.updateProjectionMatrix(),t.updateMatrixWorld(),t}snap(){this.s.w=this.s.D,this.ha=NaN,Object.assign(this.o,{h:0},this.s),this.apply()}now(){let t=this.W.cam,e=t.projectionMatrix.elements;return this.from(t.position,t.quaternion,e[5]*this.W.h/2,(1-e[8])*this.W.w/2,(1+e[9])*this.W.h/2)}from(t,e,n,s,r){let a=this.W,o=this.ins,l=a.w/2-(o.r-o.l)/2,c=a.h/2-(o.b-o.t)/2,u=new V((l-s)/n,(r-c)/n,-1).normalize().applyQuaternion(e),f=a.g,h=20;for(;h<420&&t.y+u.y*h>f.at(t.x+u.x*h,t.z+u.z*h);)h+=1.5;let d=t.x+u.x*h,p=t.z+u.z*h;return{x:d,z:p,h:t.y+u.y*h-f.at(d,p),D:h,a:Math.atan2(-u.x,-u.z),p:Math.asin(Pe(-u.y,-1,1)),f:2*Math.atan(a.h/2/n)*180/li}}limits(){let t=this.s;if(this.air){(t.x!==this.hx||t.z!==this.hz||t.a!==this.ha||t.w!==this.hw)&&(this.hold(),this.hx=t.x,this.hz=t.z,this.ha=t.a,this.hw=t.w),t.p=Pe(t.p,Dn(.2,this.p0??.2),1.32),t.x=Pe(t.x,-700,700),t.z=Pe(t.z,-262,272);return}t.D=Pe(t.D,this.minD||46,this.maxD||3400),t.p=Pe(t.p,.16,1.5),t.x=Pe(t.x,-780,780),t.z=Pe(t.z,-270,280)}fit(t,e,n,s,r=14){let a=this.W,o=a.w,l=a.h,c=Re(160,o-this.in.l-this.in.r),u=Re(160,l-this.in.t-this.in.b),f=new gn(n,o/l,1,9e3),h=new V,d=0,p=0,x=1;for(let _ of s)d+=_[0]/s.length,p+=_[2]/s.length;for(let _ of s)x=Re(x,xn(_[0]-d,_[2]-p));let g=x/Math.tan(n*li/360)*1.5*Re(1,l/o),m=(_,M,y)=>{let S=a.g.at(_,M);f.position.set(_+y*Je(e)*qe(t),S+y*qe(e),M+y*Je(e)*Je(t)),f.lookAt(_,S,M),f.updateMatrixWorld(),f.updateProjectionMatrix();let w=9,v=-9,b=9,P=-9;for(let A of s)h.set(A[0],A[1],A[2]).project(f),w=Dn(w,h.x),v=Re(v,h.x),b=Dn(b,h.y),P=Re(P,h.y);return[w,v,b,P]};for(let _=0;_<r;_++){let M=m(d,p,g),y=(M[1]-M[0])*o/2/c,S=(M[3]-M[2])*l/2/u,w=(M[0]+M[1])/2,v=(M[2]+M[3])/2;g*=Pe(Re(y,S)**.9,.62,1.6);let b=g*Math.tan(n*li/360),P=w*b*o/l,A=v*b/Re(.35,qe(e));d+=P*Je(t)-A*qe(t),p+=-P*qe(t)-A*Je(t)}return{x:d,z:p,D:g,a:t,p:e,f:n}}whole(t){let e=this.W.b.bd,n=e.length/2,s=[];for(let r=0;r<n;r+=6){let a=e[2*r]/39.9-820,o=e[2*r+1]/39.9-320;s.push([a,this.W.g.at(a,o)+4,o],[a,-20,o])}return this.fit(t,this.home.p,this.home.f,s,14)}setHome(){let t=this.W.b.bd,e=t.length/2,n=[];if(this.pts)for(let[c,u]of this.pts)n.push([c,this.W.g.at(c,u),u]);else for(let c=0;c<e;c+=6){let u=t[2*c]/39.9-820,f=t[2*c+1]/39.9-320;n.push([u,this.W.g.at(u,f)+4,f],[u,-20,f])}let s=this.W.w-this.in.l-this.in.r,r=this.W.h-this.in.t-this.in.b,a=s/r;this.port=a<1.02;let o=this.air?{r:[1.15,1.95],p:this.port?.6:.46,f:this.port?48:42}:this.pts&&a>.8&&a<1.4?{r:[-.34,1.75],p:.84,f:34}:this.port?{r:[1.1,1.75],p:.84,f:36}:{r:[-.34,-.1],p:.74,f:30},l=null;for(let c=o.r[0];c<=o.r[1]+.001;c+=.055){let u=this.fit(c,o.p,o.f,n,7);u.c=u.D*(this.cost?this.cost(u):1),(!l||u.c<l.c)&&(l=u)}return this.home=this.fit(l.a,o.p,o.f,n,16),this.maxD=this.home.D*(this.air?1.12:1.35),this.home}busy(){return!!this.tw}fly(t,{ms:e=1500,flat:n=!1,then:s,run:r=!1,free:a=!1}={}){if(this.long=0,this.minD&&!this.air&&t.D<this.minD&&(t={...t,D:this.minD}),this.away&&this.away(t,{ms:e,then:s}))return;let o=this.air?{...this.o}:{...this.s},l={...this.s,h:0,...t};l.a=o.a+Ao(l.a-o.a),this.air&&(Object.assign(this.s,o),!r&&!a&&(l.D=Pe(Re(l.D,this.reach(l.x,l.z,l.a)),this.minD||60,this.maxD||2600)),this.s.w=l.w=l.D),o.h=o.h||0;let c=xn(l.x-o.x,l.z-o.z),u=n?0:Pe(Qn(1+c/(.9*Re(o.D,l.D)))*.55,0,.5);if(this.v={x:0,z:0,a:0,p:0},this.on.still||e<=0){Object.assign(this.s,l),this.ha=NaN,this.air?this.snap():this.apply(),this.on.move(),s&&s();return}this.tw={f:o,t:l,lift:u,t0:0,ms:e,then:s,run:r},this.on.goal&&this.on.goal(l),this.on.wake()}stand(t,e,n,s,r=2200){this.st={x:t,z:e,e:n,a:s,p:-.03,f:64,te:n},this.kt=1,this.kms=this.on.still?0:r,this.on.wake()}leave(t=1500){this.kt=0,this.kms=this.on.still?0:t,this.on.wake()}step(t){let e=!1,n=this.s,s=this.v;for(let r in this.in){let a=this.in[r]-this.ins[r];Ce(a)>.4?(this.ins[r]+=this.on.still?a:a*(1-Wi(-t*9)),e=!0):this.ins[r]=this.in[r]}if(this.tw){let r=this.tw;r.t0+=t*1e3;let a=Dn(1,r.t0/r.ms),o=r.run?h0(a):c0(a);for(let l of["x","z","a","p","f","h"])n[l]=r.f[l]+(r.t[l]-r.f[l])*o;n.D=Wi(Qn(r.f.D)+(Qn(r.t.D)-Qn(r.f.D))*o+r.lift*qe(li*o)),e=!0,a>=1&&(this.tw=null,n.w=r.t.D,r.then&&r.then())}else if(!this.pt.size)if(this.air)if(xn(s.x,s.z)>.4||Ce(s.a)>.003||Ce(s.p)>.003){n.x+=s.x*t,n.z+=s.z*t,n.a+=s.a*t,n.p+=s.p*t;let r=Wi(-t*2.9);s.x*=r,s.z*=r,s.a*=r,s.p*=r,this.limits(),e=!0}else this.spin&&!this.on.still&&(this.long=this.ever?0:(this.long||0)+t)<45?(this.sv=Dn(1,(this.sv||0)+t/1.6,(45-this.long)/2),n.a+=t*.055*this.sv*(this.spin===!0?1:this.spin),this.limits(),e=!0):(this.sv=0,this.spin||(this.long=0));else if(xn(s.x,s.z)>.4||Ce(s.a)>.002||Ce(s.p)>.002){n.x+=s.x*t,n.z+=s.z*t,n.a+=s.a*t,n.p+=s.p*t;let r=Wi(-t*4.2);s.x*=r,s.z*=r,s.a*=r,s.p*=r,this.limits(),e=!0}else this.spin&&!this.on.still&&(n.a+=t*.035,e=!0);if(this.kt!==void 0&&this.k!==this.kt&&(this.k=this.kms?Pe(this.k+(this.kt>this.k?1:-1)*t*1e3/this.kms,0,1):this.kt,e=!0,this.k===0&&(this.st=null),this.on.stand(this.k)),this.st&&Ce(this.st.te-this.st.e)>.01&&(this.st.e+=(this.st.te-this.st.e)*(1-Wi(-t*3.5)),e=!0),this.air&&!this.ext){let r=this.o;if(this.tw||this.on.still)Object.assign(r,{h:0},n);else{let a=1-Wi(-t*(this.pt.size?24:this.spin?30:10)),o=u=>{let f=(n[u]||0)-(r[u]||0);return r[u]=(r[u]||0)+f*a,Ce(f)},l=Ce(Qn(n.D/r.D));r.D=Wi(Qn(r.D)+(Qn(n.D)-Qn(r.D))*a),Re(o("x")/r.D,o("z")/r.D,o("h")/r.D,o("a"),o("p"),o("f")*.02,l)>2e-5?e=!0:Object.assign(r,{h:0},n)}}return e&&this.apply(),e}apply(){let t=this.W,e=t.cam,n=this.s,s=t.g,r=s.at(n.x,n.z);if(e.aspect=t.w/t.h,this.ext){this.ext(e),this.on.move();return}if(this.air){let d=this.o;this.place(e,d),It.uAz.value.set(Je(d.a),qe(d.a)),It.uCam.value.copy(e.position);let p=Pe(e.position.x,-820,820),x=Pe(e.position.z,-320,320);It.uTall.value=Pe(.62/Re(.2,qe(d.p)),1,1.75),this.on.move();return}e.position.set(n.x+n.D*Je(n.p)*qe(n.a),r+n.D*qe(n.p),n.z+n.D*Je(n.p)*Je(n.a));let a=s.at(Pe(e.position.x,-800,800),Pe(e.position.z,-300,300))+5;e.position.y<a&&(e.position.y=a),e.up.set(0,1,0),e.lookAt(n.x,r,n.z);let o=n.f,l=Re(.6,n.D*.02),c=n.a;if(this.k>0&&this.st){let d=this.st,p=c0(this.k);this.p1.set(d.x,s.at(d.x,d.z)+d.e,d.z),this.q0.copy(e.quaternion),this.m.lookAt(new V(0,0,0),new V(-qe(d.a)*Je(d.p),qe(d.p),-Je(d.a)*Je(d.p)),e.up),this.q1.setFromRotationMatrix(this.m),e.position.lerp(this.p1,h0(p)),e.quaternion.copy(this.q0).slerp(this.q1,p),o=n.f+(d.f-n.f)*p,l=l+(.12-l)*p,c=p>.5?d.a:n.a}e.fov=o,e.near=l,e.far=9e3;let u=this.ins,f=(u.r-u.l)/2*(1-this.k),h=(u.b-u.t)/2*(1-this.k*.5);f||h?e.setViewOffset(t.w,t.h,f,h,t.w,t.h):e.clearViewOffset(),e.updateProjectionMatrix(),e.updateMatrixWorld(),It.uAz.value.set(Je(c),qe(c)),It.uCam.value.copy(e.position),t.skyMesh.position.copy(e.position),this.k>.55&&this.st?t.fitShadow(this.st.x,this.st.z,190):t.fitShadow(n.x,n.z,n.D),this.on.move()}rayAt(t,e){return this.ray.setFromCamera(new kt(t/this.W.w*2-1,1-e/this.W.h*2),this.W.cam),this.ray.ray}plane(t,e,n){let s=this.rayAt(t,e),r=(n-s.origin.y)/s.direction.y;return!(r>0)||r>7e3?null:[s.origin.x+s.direction.x*r,s.origin.z+s.direction.z*r]}hit(t,e){let n=this.rayAt(t,e),s=n.origin,r=n.direction,a=this.W.g,o=u=>s.y+r.y*u-a.at(s.x+r.x*u,s.z+r.z*u),l=Re(0,r.y<0?(62-s.y)/r.y:0),c=Re(3,this.s.D*.008);o(l)<0&&(l=0);for(let u=0;u<900;u++){let f=l+c;if(o(f)<0){let h=l,d=f;for(let g=0;g<14;g++){let m=(h+d)/2;o(m)<0?d=m:h=m}let p=s.x+r.x*d,x=s.z+r.z*d;return Ce(p)>812||Ce(x)>312?null:[p,x]}if(l=f,s.y+r.y*l<-40)return null}return null}zoomAir(t,e,n){let s=this.s,r=this.vc,a=s.D,o=this.W.g.at(s.x,s.z);this.place(r,s);let l=this.on_(r,t,e,o);s.w=s.D=Pe(n<1?Re(a*n,Dn(a,this.reach(s.x,s.z,s.a))):a*n,this.minD||60,this.maxD||2600),s.p+=(this.low(s.D)-this.low(a))*.9,s.h=(s.h||0)*Dn(1,n),s.f!==this.home.f&&n>1&&(s.f+=(this.home.f-s.f)*.12),this.limits(),this.place(r,s);let c=this.on_(r,t,e,o);if(l&&c){let u=l[0]-c[0],f=l[1]-c[1],h=xn(u,f),d=Ce(a-s.D)*1.6+1;h>d&&(u*=d/h,f*=d/h),s.x+=u,s.z+=f,this.limits()}}on_(t,e,n,s){this.ray.setFromCamera(new kt(e/this.W.w*2-1,1-n/this.W.h*2),t);let r=this.ray.ray;if(r.direction.y>-.05)return null;let a=(s-r.origin.y)/r.direction.y;return a>0&&a<5e3?[r.origin.x+r.direction.x*a,r.origin.z+r.direction.z*a]:null}gain(t){let e=this.s,n=this.ins,s=this.W.h,r=s/2/Math.tan(e.f*li/360),a=Math.atan((t-s/2+(n.b-n.t)/2)/r),o=Re(.13,e.p+a);return Dn(e.D*qe(e.p)/qe(o)**2*Je(a)**2/r,2.6*e.D/s)}zoomAt(t,e,n){if(this.air)return this.zoomAir(t,e,n);let s=this.s,r=this.W.g.at(s.x,s.z),a=this.plane(t,e,r);if(this.minD&&n<1&&s.D*n<this.minD){if(this.over=(this.over||1)*Dn(1,s.D*n/this.minD),this.over<.88&&(this.over=1,this.on.deep&&this.on.deep(t,e)))return}else this.over=1;s.D*=n,this.limits(),this.apply();let o=this.plane(t,e,r);if(a&&o){let l=Pe(1.6-s.p,.4,1);s.x+=(a[0]-o[0])*l,s.z+=(a[1]-o[1])*l,this.limits(),this.apply()}}turning(){return this.s.D>this.home.D*.62}bind(){let t=this.el,e=this.pt,n=h=>{let d=t.getBoundingClientRect();return[h.clientX-d.left,h.clientY-d.top]},s=null,r=0,a=0,o=0,l=null,c=()=>{let h=[...e.values()];if(this.v={x:0,z:0,a:0,p:0},h.length===1){let[d,p]=h[0].c,x=this.s;s={n:1,x:d,y:p,x0:d,y0:p,s:{...x},turn:h[0].b===2||h[0].b===1||h[0].sh||!this.air&&this.turning(),y0g:this.W.g.at(x.x,x.z),t:performance.now()},s.g=this.plane(d,p,s.y0g)}else if(h.length>1){let[d,p]=[h[0].c,h[1].c];s={n:2,d:xn(d[0]-p[0],d[1]-p[1]),r:Math.atan2(p[1]-d[1],p[0]-d[0]),mx:(d[0]+p[0])/2,my:(d[1]+p[1])/2,mode:0,mx0:(d[0]+p[0])/2,my0:(d[1]+p[1])/2,d0:xn(d[0]-p[0],d[1]-p[1]),r0:Math.atan2(p[1]-d[1],p[0]-d[0])}}},u=(h,d,p)=>{let x=this.s,g=this.v;if(s.n===1){if(l&&l.ok)return;if(this.ext){if(!this.on.grab||!this.on.grab())return;s.x=h[0],s.y=h[1],s.t=d;return}let m=h[0]-s.x,_=h[1]-s.y,M=Re(8,d-s.t)/1e3;s.t=d,s.x=h[0],s.y=h[1];let y=(p.pointerType==="touch"?2.1:1.9)/Re(380,Dn(this.W.w,1e3));if(s.turn){let b=1.5/Re(500,this.W.h);x.a-=m*y,x.p+=_*b,g.a=g.a*.5-.5*m*y/M,g.p=g.p*.5+.5*_*b/M,g.x=g.z=0,this.limits(),this.on.wake();return}if(s.sx=(s.sx||0)+m,s.sy=(s.sy||0)+_,s.ax)s.ax==="x"?(Ce(s.sy)>70?s.ax="b":_=0,Ce(m)>Ce(s.sy)*.02&&(s.sy*=.97)):s.ax==="y"&&(Ce(s.sx)>60?s.ax="b":m=0,s.sx*=.97);else{let b=Ce(s.sx),P=Ce(s.sy);if(Re(b,P)<5)return;s.ax=b>1.4*P?"x":P>1.4*b?"y":"b",this.on.moved&&this.on.moved(),m=s.sx,_=s.sy,s.sx=s.sy=0}let S=_*(this.gain(h[1])+this.gain(h[1]-_))/2,w=-qe(x.a),v=-Je(x.a);x.a-=m*y,x.x+=w*S,x.z+=v*S,x.h=(x.h||0)*Wi(-Ce(_)*.01),g.a=g.a*.5-.5*m*y/M,g.x=g.x*.5+.5*w*S/M,g.z=g.z*.5+.5*v*S/M,g.p=0,this.limits()}else{if(this.ext&&(!this.on.grab||!this.on.grab()))return;let m=[...e.values()];if(m.length<2)return;let _=m[0].c,M=m[1].c,y=xn(_[0]-M[0],_[1]-M[1]),S=Math.atan2(M[1]-_[1],M[0]-_[0]),w=(_[0]+M[0])/2,v=(_[1]+M[1])/2;if(!s.mode)if(Ce(y-s.d0)>10||Ce(Ao(S-s.r0))*y>12)s.mode=1;else if(Ce(v-s.my0)>12&&Ce(v-s.my0)>1.4*Ce(w-s.mx0))s.mode=2;else if(Ce(w-s.mx0)>10)s.mode=1;else return;if(s.mode===2)x.p+=(v-s.my)*.0045,x.a-=(w-s.mx)*1.4/Re(380,Dn(this.W.w,1e3)),this.limits(),Ce(y-s.d0)>46&&(s.mode=1);else{let b=this.W.g.at(x.x,x.z),P=x.D,A=this.vc;this.place(A,x);let I=this.on_(A,s.mx,s.my,b);x.a+=Ao(S-s.r);{let L=s.d/Re(1,y);x.w=x.D=Pe(L<1?Re(P*L,Dn(P,this.reach(x.x,x.z,x.a))):P*L,this.minD||60,this.maxD||2600)}x.p+=(this.low(x.D)-this.low(P))*.9,x.h=(x.h||0)*.95,this.limits(),this.place(A,x);let C=this.on_(A,w,v,b);if(I&&C){let L=xn(I[0]-C[0],I[1]-C[1]),U=Dn(1,x.D*.4/Re(1,L));x.x+=(I[0]-C[0])*U,x.z+=(I[1]-C[1])*U,this.limits()}}s.d=y,s.r=S,s.mx=w,s.my=v}this.on.wake()};t.addEventListener("contextmenu",h=>h.preventDefault()),t.addEventListener("pointerdown",h=>{if(this.on.lock&&this.on.lock())return;try{t.setPointerCapture(h.pointerId)}catch{}let d=n(h);e.set(h.pointerId,{c:d,b:h.button,sh:h.shiftKey||h.ctrlKey}),this.spin=!1,this.idle=0;let p=!!this.tw&&!this.ext;if(p&&(this.tw=null),this.air&&!this.ext){let x=p?this.o.D:this.s.w||this.o.D;Object.assign(this.s,this.o),this.s.w=x}e.size===1?l={x:d[0],y:d[1],t:performance.now(),ok:h.button===0}:l=null,c(),this.on.touch(),this.on.wake()}),t.addEventListener("pointermove",h=>{let d=n(h),p=e.get(h.pointerId);if(!p){this.on.hover(d[0],d[1],h.pointerType);return}let x=performance.now();if(p.c=d,l&&xn(d[0]-l.x,d[1]-l.y)>(h.pointerType==="touch"?9:5)&&(l.ok=!1),!s)return;let g=this.s;if(this.air){u(d,x,h);return}if(this.ext){if(s.n===1)this.on.look&&this.on.look(d[0]-s.x,d[1]-s.y,!0,Re(4,x-s.t)/1e3),s.t=x,s.x=d[0],s.y=d[1];else{let m=[...e.values()];if(m.length<2)return;let _=m[0].c,M=m[1].c,y=xn(_[0]-M[0],_[1]-M[1]),S=(_[0]+M[0])/2,w=(_[1]+M[1])/2;this.on.look&&this.on.look(S-s.mx,w-s.my,!0,.016),this.on.zoom&&this.on.zoom(S,w,y/Re(1,s.d)),s.d=y,s.mx=S,s.my=w}return}if(this.st&&this.k>.5){if(s.n===1){let m=this.st,_=m.f/this.W.h*li/180*1.15;m.a+=(d[0]-s.x)*_,m.p=Pe(m.p+(d[1]-s.y)*_,-1.1,1),s.x=d[0],s.y=d[1],this.apply()}else{let m=[...e.values()],_=xn(m[0].c[0]-m[1].c[0],m[0].c[1]-m[1].c[1]);this.st.f=Pe(this.st.f*s.d/_,28,80),s.d=_,this.apply()}return}if(s.n===1){let m=d[0]-s.x,_=d[1]-s.y,M=Re(8,x-s.t)/1e3;if(s.t=x,s.turn){let y=2.6/Re(360,Dn(this.W.w,900)),S=1.7/Re(500,this.W.h);g.a-=m*y,g.p+=_*S,this.limits(),this.v.a=this.v.a*.6-.4*m*y/M,this.v.p=this.v.p*.6+.4*_*S/M}else{let y=this.plane(d[0],d[1],s.y0g);if(y&&s.g){let S=s.g[0]-y[0],w=s.g[1]-y[1],v=xn(S,w),b=g.D*.35;v>b&&(S*=b/v,w*=b/v),g.x+=S,g.z+=w,this.limits(),this.v.x=this.v.x*.6+.4*S/M,this.v.z=this.v.z*.6+.4*w/M}}s.x=d[0],s.y=d[1],this.apply()}else{let m=[...e.values()];if(m.length<2)return;let _=m[0].c,M=m[1].c,y=xn(_[0]-M[0],_[1]-M[1]),S=Math.atan2(M[1]-_[1],M[0]-_[0]),w=(_[0]+M[0])/2,v=(_[1]+M[1])/2;if(s.mode||(Ce(v-s.my0)>14&&Ce(y-s.d0)<18&&Ce(qe(S))<.7?s.mode=2:(Ce(y-s.d0)>8||Ce(Ao(S-s.r))>.05)&&(s.mode=1)),s.mode===2)g.p+=(v-s.my)*.005,this.limits(),this.apply();else if(s.mode===1){let b=this.W.g.at(g.x,g.z),P=this.plane(s.mx,s.my,b);if(g.a+=Ao(S-s.r),g.D*=s.d/y,this.minD&&g.D<this.minD&&(this.over=(this.over||1)*g.D/this.minD,this.over<.88&&(this.over=1,this.on.deep&&this.on.deep(w,v)))){s.d=y;return}this.limits(),this.apply();let A=this.plane(w,v,b);if(P&&A){let I=xn(P[0]-A[0],P[1]-A[1]),C=Dn(1,g.D*.5/Re(1,I));g.x+=(P[0]-A[0])*C,g.z+=(P[1]-A[1])*C,this.limits(),this.apply()}}s.mode&&(s.d=y,s.r=S),s.mx=w,s.my=v}this.on.wake()});let f=h=>{if(!e.get(h.pointerId))return;e.delete(h.pointerId);let p=performance.now();if(!this.air&&this.ext&&this.on.look&&!e.size&&this.on.look(0,0,!1,0,p-(s&&s.t||p)>70),e.size)c();else if(s&&s.n===1&&p-s.t>70&&(this.v={x:0,z:0,a:0,p:0}),this.st&&(this.v={x:0,z:0,a:0,p:0}),s=null,l&&l.ok&&h.type==="pointerup"&&p-l.t<420){let[x,g]=[l.x,l.y];if(this.air&&p-r<310&&xn(x-a,g-o)<34&&!this.ext){r=0,this.on.dbl();let m={...this.s},_=this.hit(x,g);if(_){let M=Pe(m.D*.45,this.minD||60,9999);this.fly({x:m.x+(_[0]-m.x)*.75,z:m.z+(_[1]-m.z)*.75,D:M,p:m.p+(this.low(M)-this.low(m.D))*.9},{ms:750,flat:!0})}}else if(p-r<310&&xn(x-a,g-o)<34&&this.ext&&this.on.zoom)r=0,this.on.dbl(),this.on.tapZoom&&this.on.tapZoom(x,g);else if(p-r<310&&xn(x-a,g-o)<34&&!this.st&&!this.ext){r=0,this.on.dbl();let m={...this.s},_=this.hit(x,g);_&&this.minD&&m.D*.5<this.minD*.8&&this.on.deep&&this.on.deep(x,g)||_&&this.fly({x:m.x+(_[0]-m.x)*.6,z:m.z+(_[1]-m.z)*.6,D:Pe(m.D*.5,this.minD||60,9999)},{ms:520,flat:!0})}else r=p,a=x,o=g,this.on.tap(x,g,h.pointerType)}l=null,this.on.wake()};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f),t.addEventListener("wheel",h=>{if(h.preventDefault(),this.on.lock&&this.on.lock())return;let d=n(h),p=Wi(Pe(h.deltaY*(h.deltaMode===1?18:1),-240,240)*(h.ctrlKey?.008:.0014));if(this.air){if(this.ext&&(!this.on.grab||!this.on.grab()))return;this.spin=!1,this.tw&&(this.tw=null,Object.assign(this.s,this.o),this.s.w=this.o.D);let x=h.shiftKey?0:h.deltaX*(h.deltaMode===1?18:1);Ce(x)>Ce(h.deltaY)*1.3&&!h.ctrlKey?this.s.a+=x*.0022:this.zoomAir(d[0],d[1],p),this.on.touch(),this.on.wake();return}if(this.ext){this.on.zoom&&this.on.zoom(d[0],d[1],1/p),this.on.wake();return}this.spin=!1,this.tw=null,this.st?(this.st.f=Pe(this.st.f*p,28,80),this.apply()):this.zoomAt(d[0],d[1],p),this.on.touch(),this.on.wake()},{passive:!1}),t.addEventListener("keydown",h=>{if(this.air){let m=this.s,_=h.key,M=m.D*.12,y=-qe(m.a),S=-Je(m.a);if(!/^(Arrow(Left|Right|Up|Down)|\+|=|-)$/.test(_)||h.metaKey||h.altKey||(h.preventDefault(),this.ext&&(!this.on.grab||!this.on.grab())))return;this.spin=!1,this.tw&&(this.tw=null,Object.assign(this.s,this.o),this.s.w=this.o.D),_==="ArrowLeft"?m.a-=.16:_==="ArrowRight"?m.a+=.16:_==="ArrowUp"?h.shiftKey?m.p+=.08:(m.x+=y*M,m.z+=S*M):_==="ArrowDown"?h.shiftKey?m.p-=.08:(m.x-=y*M,m.z-=S*M):this.zoomAir(this.W.w/2-(this.ins.r-this.ins.l)/2,this.W.h/2-(this.ins.b-this.ins.t)/2,_==="-"?1.3:.77),this.limits(),this.on.touch(),this.on.wake();return}if(this.ext){this.on.key&&this.on.key(h);return}let d=this.s,p=h.key,x=d.D*.08,g=!0;this.st?p==="ArrowLeft"?this.st.a+=.12:p==="ArrowRight"?this.st.a-=.12:p==="ArrowUp"?this.st.p=Dn(1,this.st.p+.08):p==="ArrowDown"?this.st.p=Re(-1.1,this.st.p-.08):g=!1:p==="+"||p==="="?d.D*=.8:p==="-"?d.D*=1.25:p==="ArrowLeft"?h.shiftKey?d.a-=.12:(d.x-=Je(d.a)*x,d.z+=qe(d.a)*x):p==="ArrowRight"?h.shiftKey?d.a+=.12:(d.x+=Je(d.a)*x,d.z-=qe(d.a)*x):p==="ArrowUp"?h.shiftKey?d.p+=.08:(d.x-=qe(d.a)*x,d.z-=Je(d.a)*x):p==="ArrowDown"?h.shiftKey?d.p-=.08:(d.x+=qe(d.a)*x,d.z+=Je(d.a)*x):g=!1,g&&(h.preventDefault(),this.spin=!1,this.tw=null,this.limits(),this.apply(),this.on.wake())})}};var{hypot:sr,min:Ti,max:Vn,abs:je,sin:HM,cos:ZE,atan2:KE,PI:GM,round:ra}=Math,ia=3.35,sa=i=>({value:i}),Bf=[[.95,.93,.88],[.9,.82,.68],[.84,.71,.52],[.86,.72,.63]],u0={f:2,s:.62,r:0,c:1,p:1,t:1};function VM(i){let t=i.r,e=t.length/2,n=0;for(let h=0;h<e;h++){let d=(h+1)%e;n+=t[2*h]*t[2*d+1]-t[2*d]*t[2*h+1]}let s=n>0?1:-1,r=[];for(let h=0;h<e;h++){let d=(h+1)%e,p=t[2*h],x=t[2*h+1],g=t[2*d],m=t[2*d+1],_=sr(g-p,m-x);if(_<.3)continue;let M=-(m-x)/_*s,y=(g-p)/_*s,S=0;for(let w of i.fr)M*w[6]+y*w[7]<-.93&&je((w[4]-p)*M+(w[5]-x)*y)<2.2&&(S=w[3]||12);r.push({x0:p,z0:x,x1:g,z1:m,l:_,ix:M,iz:y,st:S})}let a=i.fr.filter(h=>h[3]).sort((h,d)=>d[3]*1.2+d[0]*.2-h[3]*1.2-h[0]*.2)[0]||i.fr[0],o=-a[6],l=-a[7],c=r.filter(h=>{let d=je(h.ix*o+h.iz*l);return d>.93||d<.36}).sort((h,d)=>d.l-h.l)[0];if(c){let h=c.ix*o+c.iz*l;if(je(h)>.7)o=c.ix*Math.sign(h),l=c.iz*Math.sign(h);else{let d=-c.iz*o+c.ix*l;o=-c.iz*Math.sign(d),l=c.ix*Math.sign(d)}}let u=l,f=-o;return{E:r,F:a,ux:u,uz:f,vx:o,vz:l,o:[a[4],a[5]],P:[...Array(e).keys()].map(h=>[t[2*h],t[2*h+1]])}}var WM=(i,t,e,n,s,r)=>{let a=0,o=1,l=e-i,c=n-t;for(let[d,p]of[[-l,i+s],[l,s-i],[-c,t+r],[c,r-t]])if(je(d)<1e-9)p<0&&(a=2);else{let x=p/d;d<0?a=Vn(a,x):o=Ti(o,x)}if(a<=o)return 0;let u=(d,p)=>sr(Vn(je(d)-s,0),Vn(je(p)-r,0)),f=Ti(u(i,t),u(e,n)),h=l*l+c*c;for(let[d,p]of[[-s,-r],[s,-r],[s,r],[-s,r]]){let x=Vn(0,Ti(1,((d-i)*l+(p-t)*c)/h));f=Ti(f,sr(i+l*x-d,t+c*x-p))}return f};function zf(i,t){let e=VM(i),{ux:n,uz:s,vx:r,vz:a,o,E:l}=e,c=(C,L)=>[(C-o[0])*n+(L-o[1])*s,(C-o[0])*r+(L-o[1])*a],u=e.P.map(C=>c(C[0],C[1])),f=u.flat(),h=l.map(C=>{let L=c(C.x0,C.z0),U=c(C.x1,C.z1);return{a:L,b:U,nu:C.ix*n+C.iz*s,nv:C.ix*r+C.iz*a,s:C.st?4:3}}),d=Ti(...u.map(C=>C[0])),p=Vn(...u.map(C=>C[0])),x=Ti(...u.map(C=>C[1])),g=Vn(...u.map(C=>C[1])),m=(C,L,U,k)=>{if(!Gi(f,C,L))return!1;for(let B of h)if((C-B.a[0])*B.nu+(L-B.a[1])*B.nv-je(B.nu)*U/2-je(B.nv)*k/2<B.s-.01&&WM(B.a[0]-C,B.a[1]-L,B.b[0]-C,B.b[1]-L,U/2,k/2)<B.s-.01)return!1;return!0},_=(C,L=.8)=>{let U=null;for(let k of[1.45,1.25,1.05,1.7,.88,2,.72,.6,2.4]){let B=Math.sqrt(C*k),F=C/B;if(!(F<7.2||B<7.2)){for(let q=x+F/2;q<=g-F/2+.01;q+=L)for(let W=d+B/2;W<=p-B/2+.01;W+=L)if(m(W,q,B,F)){let Z=q*1+je(W-(d+p)/2)*.35+je(k-1.3)*5;(!U||Z<U.s)&&(U={s:Z,cu:W,cv:q,w:B,d:F})}}}return U},M=i.a||i.wh[0]*i.wh[1]*i.sq,y=60,S=Ti(M*.52,620);if(i._mx===void 0){for(let C=0;C<8;C++){let L=(y+S)/2;_(L,1.1)?y=L:S=L}i._mx=y}y=i._mx;let w=Math.floor(y/5)*5,v=Vn(80,Math.ceil(w*.42/5)*5),b=ra((v+(w-v)*t.s)/5)*5,P=_(b)||_(y);if(!P)return null;let A=t.f===3?.52:1,I=ra(b*Ti(t.f,2)+(t.f===3?b*A:0)-(t.f>1?P.w*.36*3:0));return{fr:e,h:P,A:b,amin:v,amax:w,total:I,area:M,garden:Vn(0,ra(M-b-(t.p?28:0))),cover:ra(b/M*100)}}var xh=class{constructor(){this.P=[],this.N=[],this.U=[],this.M=[],this.S=[],this.B=[],this.I=[],this.b=0}quad(t,e,n,s,r,a,o,l){let c=this.P.length/3;for(let d of[t,e,n,s])this.P.push(...d);for(let d=0;d<4;d++)this.N.push(...r),this.U.push(...a[d]),this.M.push(o),this.S.push(l),this.B.push(this.b);let u=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],f=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],h=[u[1]*f[2]-u[2]*f[1],u[2]*f[0]-u[0]*f[2],u[0]*f[1]-u[1]*f[0]];h[0]*r[0]+h[1]*r[1]+h[2]*r[2]>=0?this.I.push(c,c+1,c+2,c,c+2,c+3):this.I.push(c,c+2,c+1,c,c+3,c+2)}tri(t,e,n,s,r,a){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],c=[o[1]*l[2]-o[2]*l[1],o[2]*l[0]-o[0]*l[2],o[0]*l[1]-o[1]*l[0]],u=sr(...c)||1;c=c.map(p=>p/u);let f=[t,e,n],h=s;c[1]<0&&(c=c.map(p=>-p),f=[t,n,e],h=[s[0],s[2],s[1]]);let d=this.P.length/3;for(let p=0;p<3;p++)this.P.push(...f[p]),this.N.push(...c),this.U.push(...h[p]),this.M.push(r),this.S.push(a),this.B.push(this.b);this.I.push(d,d+1,d+2)}geo(){let t=new Ae,e=(n,s,r)=>t.setAttribute(n,new Ht(s,r));return e("position",this.P,3),e("normal",this.N,3),e("aU",this.U,2),e("aM",this.M,1),e("aS",this.S,1),e("aB",this.B,1),t.setIndex(this.I),t}},_h=class{constructor(t){this.W=t,this.g=new Zn,this.g.visible=!1,t.scene.add(this.g),this.k=1,this.yU={uH:sa(new Ue),uF:sa(new Ue),uO:sa(new kt),uPool:sa(new Ue),uDr:sa(new V),uIn:sa(1)},this.yM=Ei(new On({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),{key:"yard",u:this.yU,fp:"uniform vec4 uH,uF,uPool;uniform vec2 uO;uniform vec3 uDr;float bx(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}",fc:`vec2 q=vW.xz-uO;vec2 p=vec2(dot(q,uF.xy),dot(q,uF.zw));float px=length(fwidth(vW.xz))*.7+.01;
      vec3 k=vec3(.27,.40,.13);float st=sin(p.y*2.1);k*=1.+.07*smoothstep(-.2,.2,st)+(vn(vW.xz*.9)-.5)*.22+(vn(vW.xz*4.)-.5)*.10;
      float h=bx(p-uH.xy,uH.zw);float path=1.-smoothstep(-px,px,h-2.0);vec2 dq=vec2(p.x-uDr.x,p.y-uDr.z*.5);path=max(path,1.-smoothstep(-px,px,bx(dq,vec2(uDr.y,uDr.z*.5+.6))));
      float walk=1.-smoothstep(-px,px,bx(vec2(p.x-uH.x,p.y-uH.y*.5),vec2(.85,uH.y*.5+.6)));path=max(path,walk);
      vec2 til=abs(fract(vW.xz*.0+p/1.2)-.5);vec3 pv=vec3(.80,.73,.61)*(.94+.1*h21(floor(p/1.2)));pv*=1.-.13*smoothstep(.46,.49,max(til.x,til.y))*(1.-smoothstep(.15,.6,px));k=mix(k,pv,path);
      float bed=smoothstep(.0,.25,-abs(h-2.35)+.32)*(1.-path);k=mix(k,mix(vec3(.16,.30,.09),vec3(.75,.30,.38),step(.62,vn(vW.xz*3.1))),bed*.9);
      float wq=0.;if(uPool.z>0.){float d=bx(p-uPool.xy,uPool.zw);k=mix(k,vec3(.88,.83,.73),1.-smoothstep(-px,px,d-1.5));float w=1.-smoothstep(-px,px,d);wq=w;float c=vn(p*1.7+uTime*.45)+vn(p*2.9-uTime*.33);vec3 wa=mix(vec3(.05,.42,.52),vec3(.10,.60,.68),smoothstep(-2.2,.0,d));wa=mix(wa,vec3(.8,.97,1.),smoothstep(1.18,1.5,c)*.6);k=mix(k,wa,w);}
      diffuseColor.rgb=k;float sh=1.-.45*exp(-max(h,0.)*.55);ao0=mix(aoAt(vW.xz),1.,.6)*sh;`,fe:"{totalEmissiveRadiance+=wq*vec3(.03,.42,.52)*uNight*1.5;float l=exp(-max(h,0.)*.30)*uWin;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.0,.66,.34)*.8;}"})}clear(){for(let t of[...this.g.children])this.g.remove(t),t.geometry&&!t.userData.keep&&t.geometry.dispose()}show(t,e,n){let s=this.W,r=s.g,a=zf(e,n);if(this.clear(),this.g.visible=!!a,this.pl=a,!a)return null;let{fr:o,h:l}=a,{ux:c,uz:u,vx:f,vz:h,o:d}=o,p=(rt,lt,mt)=>[d[0]+rt*c+lt*f,mt,d[1]+rt*u+lt*h],x=(rt,lt)=>{let mt=p(rt,lt,0);return r.at(mt[0],mt[2])},{cu:g,cv:m,w:_,d:M}=l,y=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([rt,lt])=>x(g+rt*_/2,m+lt*M/2)),S=Ti(...y)-1,w=(y[0]+y[1])/2,v=Vn(w,(w+Vn(...y))/2)+.35,b=253+n.c*0,P=252,A=new xh;A.b=S,It.uVS.value.setRGB(...Bf[n.c]);let I=(rt,lt)=>[rt*c+lt*f,0,rt*u+lt*h],C=(rt,lt,mt,yt,Gt,Ut,Yt,re,Te="")=>{[[rt,mt,lt,mt,0,-1],[lt,mt,lt,yt,1,0],[lt,yt,rt,yt,0,1],[rt,yt,rt,mt,-1,0]].forEach(([le,ee,ne,ct,xe,Nt],Et)=>{if(Te.includes(Et))return;let D=sr(ne-le,ct-ee),E=Yt===0&&D>1.7?Vn(1,ra(D/3.6)):Yt===0?0:D;A.quad(p(le,ee,Gt),p(le,ee,Ut),p(ne,ct,Ut),p(ne,ct,Gt),I(xe,Nt),[[0,Gt-v],[0,Ut-v],[E,Ut-v],[E,Gt-v]],Yt,P)}),re!=null&&A.quad(p(rt,mt,Ut),p(lt,mt,Ut),p(lt,yt,Ut),p(rt,yt,Ut),[0,1,0],[[rt,mt],[lt,mt],[lt,yt],[rt,yt]],re,P)},L=(rt,lt,mt,yt,Gt,Ut)=>{Ut.includes("f")&&C(rt,lt,mt,mt+.22,Gt,Gt+.95,3,3),Ut.includes("b")&&C(rt,lt,yt-.22,yt,Gt,Gt+.95,3,3),Ut.includes("l")&&C(rt,rt+.22,mt,yt,Gt,Gt+.95,3,3),Ut.includes("r")&&C(lt-.22,lt,mt,yt,Gt,Gt+.95,3,3)},U=(rt,lt,mt,yt,Gt)=>{rt-=.55,lt+=.55,mt-=.55,yt+=.55;let re=lt-rt,Te=yt-mt,O=Ti(re,Te)/2,le=O*.44,ee=Gt-.12;C(rt,lt,mt,yt,ee-.16,ee,3,null);let ne=p(rt,mt,ee),ct=p(lt,mt,ee),xe=p(lt,yt,ee),Nt=p(rt,yt,ee);if(re>=Te){let Et=p(rt+O,mt+O,ee+le),D=p(lt-O,mt+O,ee+le),E=(ot,...it)=>it,$=(ot,it)=>A.tri(ot[0],ot[1],ot[2],it,1,P);$([ne,ct,D],[[0,0],[re,0],[re-O,O]]),$([ne,D,Et],[[0,0],[re-O,O],[O,O]]),$([xe,Nt,Et],[[0,0],[re,0],[re-O,O]]),$([xe,Et,D],[[0,0],[re-O,O],[O,O]]),$([ct,xe,D],[[0,0],[Te,0],[O,O]]),$([Nt,ne,Et],[[0,0],[Te,0],[O,O]])}else{let Et=p(rt+O,mt+O,ee+le),D=p(rt+O,yt-O,ee+le),E=($,ot)=>A.tri($[0],$[1],$[2],ot,1,P);E([ct,xe,D],[[0,0],[Te,0],[Te-O,O]]),E([ct,D,Et],[[0,0],[Te-O,O],[O,O]]),E([Nt,ne,Et],[[0,0],[Te,0],[Te-O,O]]),E([Nt,Et,D],[[0,0],[Te-O,O],[O,O]]),E([ne,ct,Et],[[0,0],[re,0],[O,O]]),E([xe,Nt,D],[[0,0],[re,0],[O,O]])}return ee+le},k=g-_/2,B=g+_/2,F=m-M/2,q=m+M/2,W=n.f,Z=v+ia,st=v+2*ia,ft=_*.36,Ot=3,J=n.r===0;C(k,B,F,q,S,Z,0,2);let tt=g-_*.13;C(tt-1.9,tt+1.9,F-1.7,F+.02,v+2.75,v+3.05,3,3);for(let rt of[-1.65,1.65])C(tt+rt-.17,tt+rt+.17,F-1.6,F-1.26,S,v+2.75,3,null);C(tt-1.95,tt+1.95,F-1.8,F+.02,S,v+.02,3,3);{let rt=x(tt,F-2.6);for(let lt=0;lt<8&&v-.17*(lt+1)>rt+.03;lt++)C(tt-1.3,tt+1.3,F-1.8-.33*(lt+1),F-1.8-.33*lt,S,v-.17*(lt+1),3,3)}C(tt-.62,tt+.62,F-.05,F+.02,v,v+2.35,9,null);let xt=(rt,lt,mt,yt,Gt,Ut)=>{let Yt=mt;A.quad(p(rt,Yt,yt),p(rt,Yt,Gt),p(lt,Yt,Gt),p(lt,Yt,yt),I(0,Ut),[[0,0],[0,Gt-yt],[lt-rt,Gt-yt],[lt-rt,0]],8,P)};xt(tt+2.4,Ti(B-.5,tt+2.4+_*.3),F-.05,v+.12,v+2.7,-1),xt(g-_*.28,g+_*.28,q+.05,v+.1,v+2.75,1);let Lt=Z;if(W===1)J?Lt=U(k,B,F,q,Z):(L(k,B,F,q,Z,"fblr"),Lt=Z+.95);else{C(k,B-ft,F,q,Z,st,0,2),C(B-ft,B,F+Ot,q,Z,st,0,2,"3"),A.quad(p(B-ft,F,Z),p(B-ft,F,st),p(B-ft,F+Ot,st),p(B-ft,F+Ot,Z),I(1,0),[[0,ia],[0,2*ia],[1,2*ia],[1,ia]],0,P),L(B-ft,B,F,F+Ot,Z,"fr"),xt(B-ft+.5,B-.5,F+Ot-.05,Z+.1,Z+2.6,-1);for(let rt=0;rt<5;rt++)C(B-ft+.1,B-.05,F+.25+rt*.62,F+.37+rt*.62,Z+2.75,Z+2.9,9,9);if(C(B-.2,B-.05,F+.1,F+.25,Z,Z+2.75,9,null),C(B-ft,B,F+.08,F+.25,Z+2.6,Z+2.77,9,9),W===2)if(J)Lt=U(k,B-ft,F,q,st),Lt=Vn(Lt,U(B-ft-.3,B,F+Ot,q,st-.02));else{L(k,B-ft,F,q,st,"fbl"),L(B-ft,B,F+Ot,q,st,"fbr"),L(B-ft-.22,B-ft,F,F+Ot,st,"r"),Lt=st+.95;let rt=[k+_*.62,F+M*.72];C(rt[0]-2,rt[0]+2,rt[1]-1.7,rt[1]+1.7,st,st+2.6,3,2)}else{let rt=st+2.95,lt=k+_*.08,mt=k+_*.7,yt=F+M*.32,Gt=q-.02;L(k,B-ft,F,q,st,"fl"),L(B-ft,B,F+Ot,q,st,"fr"),L(k,B,F,q,st,"b"),C(lt,mt,yt,Gt,st,rt,0,2),xt(lt+.8,mt-.8,yt-.05,st+.1,st+2.55,-1);for(let Ut=0;Ut<6;Ut++)C(lt,mt,yt-3.3+Ut*.62,yt-3.18+Ut*.62,st+2.6,st+2.74,9,9);for(let Ut of[lt+.1,mt-.25])C(Ut,Ut+.15,yt-3.3,yt-3.15,st,st+2.6,9,null);J?Lt=U(lt,mt,yt,Gt,rt):(L(lt,mt,yt,Gt,rt,"fblr"),Lt=rt+.95)}}let dt=new _e(A.geo(),s.houseM.material);dt.castShadow=dt.receiveShadow=!0,dt.customDepthMaterial=s.houseM.customDepthMaterial,dt.frustumCulled=!1;let $t=new Zn;$t.position.y=S,dt.position.y=-S,$t.add(dt),this.g.add($t),this.hold=$t;let Me=s.tileGeo(t),Dt=new _e(Me,this.yM);Dt.receiveShadow=!0,Dt.renderOrder=1,this.g.add(Dt),this.yU.uH.value.set(g,m,_/2,M/2),this.yU.uF.value.set(c,u,f,h),this.yU.uO.value.set(d[0],d[1]),this.yU.uDr.value.set(B-1.7,1.75,m),this.pool=null;let he=(rt,lt,mt)=>{let yt=p(rt,lt,0);return[[-mt[0],-mt[1]],[mt[0],-mt[1]],[mt[0],mt[1]],[-mt[0],mt[1]]].every(Ut=>{let Yt=p(rt+Ut[0],lt+Ut[1],0);return Gi(e.r,Yt[0],Yt[2])})};if(n.p){let rt=null;for(let lt of[[4.2,2.1],[2.1,4.2],[3.4,1.8],[1.8,3.4]]){for(let mt=-1;mt<48;mt+=.8)for(let yt=g-34;yt<g+34;yt+=.8){if(je(yt-g)<_/2+lt[0]+2.6&&je(mt-m)<M/2+lt[1]+2.6||je(yt-(B-1.7))<lt[0]+2.4&&mt<m||!he(yt,mt,[lt[0]+1.9,lt[1]+1.9]))continue;let Gt=(mt>m?0:14)+je(yt-g)*.4+je(mt-(m+M/2+lt[1]+3.2))*.6;(!rt||Gt<rt.s)&&(rt={s:Gt,u:yt,v:mt,r:lt})}if(rt)break}this.pool=rt}this.yU.uPool.value.set(...this.pool?[this.pool.u,this.pool.v,...this.pool.r]:[0,0,0,0]);let ue=new xh;ue.b=S;let Zt=o.P;for(let rt=0;rt<Zt.length;rt++){let lt=Zt[rt],mt=Zt[(rt+1)%Zt.length],yt=sr(mt[0]-lt[0],mt[1]-lt[1]),Gt=Vn(1,ra(yt/3));for(let Ut=0;Ut<Gt;Ut++){let Yt=[lt[0]+(mt[0]-lt[0])*Ut/Gt,lt[1]+(mt[1]-lt[1])*Ut/Gt],re=[lt[0]+(mt[0]-lt[0])*(Ut+1)/Gt,lt[1]+(mt[1]-lt[1])*(Ut+1)/Gt],Te=(Yt[0]+re[0])/2-d[0],O=(Yt[1]+re[1])/2-d[1],le=Te*c+O*u;if(Te*f+O*h<m-M/2&&(je(le-(B-1.7))<2.6||je(le-g)<1.5))continue;let ne=(mt[1]-lt[1])/yt,ct=-(mt[0]-lt[0])/yt,xe=r.at(Yt[0],Yt[1]),Nt=r.at(re[0],re[1]),Et=.11,D=1.25;for(let E of[1,-1])ue.quad([Yt[0]+ne*Et*E,xe-.3,Yt[1]+ct*Et*E],[Yt[0]+ne*Et*E,xe+D,Yt[1]+ct*Et*E],[re[0]+ne*Et*E,Nt+D,re[1]+ct*Et*E],[re[0]+ne*Et*E,Nt-.3,re[1]+ct*Et*E],[ne*E,0,ct*E],[[0,0],[0,1],[1,1],[1,0]],3,P);ue.quad([Yt[0]+ne*Et,xe+D,Yt[1]+ct*Et],[re[0]+ne*Et,Nt+D,re[1]+ct*Et],[re[0]-ne*Et,Nt+D,re[1]-ct*Et],[Yt[0]-ne*Et,xe+D,Yt[1]-ct*Et],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],3,P)}}if(ue.P.length){let rt=new _e(ue.geo(),s.houseM.material);rt.castShadow=rt.receiveShadow=!0,rt.customDepthMaterial=s.houseM.customDepthMaterial,rt.frustumCulled=!1,this.g.add(rt)}if(n.t){let rt=[[],[]],lt=+t*7919,mt=()=>(lt=lt*16807%2147483647,lt/2147483647);for(let yt=0;yt<Zt.length;yt++){let Gt=Zt[yt],Ut=Zt[(yt+1)%Zt.length],Yt=sr(Ut[0]-Gt[0],Ut[1]-Gt[1]);for(let re=2.4;re<Yt-1.6;re+=3.3+mt()*1.4){let Te=Gt[0]+(Ut[0]-Gt[0])*re/Yt,O=Gt[1]+(Ut[1]-Gt[1])*re/Yt,le=-(Ut[1]-Gt[1])/Yt,ee=(Ut[0]-Gt[0])/Yt;Gi(e.r,Te+le*1.5,O+ee*1.5)||(le=-le,ee=-ee);let ne=Te+le*1.7,ct=O+ee*1.7;if(!Gi(e.r,ne,ct))continue;let xe=(ne-d[0])*c+(ct-d[1])*u,Nt=(ne-d[0])*f+(ct-d[1])*h;if(Nt<m-M/2&&(je(xe-(B-1.7))<3.6||je(xe-g)<2.6)||je(xe-g)<_/2+1.9&&je(Nt-m)<M/2+1.9||this.pool&&je(xe-this.pool.u)<this.pool.r[0]+2.2&&je(Nt-this.pool.v)<this.pool.r[1]+2.2)continue;let Et=mt()<.55?1:0;rt[Et].push([ne,ct,Et?.95:1.75+mt()*.5,Et?4.6+mt()*1.6:3.9+mt()*1.3,mt()*16])}}[1,2].forEach((yt,Gt)=>{if(!rt[Gt].length)return;let Ut=s.treeMs.find(le=>le.material===s.treeMats[yt]),Yt=new yi;for(let le of["position","normal","aK"])Yt.setAttribute(le,Ut.geometry.getAttribute(le));Yt.setIndex(Ut.geometry.index);let re=new Float32Array(rt[Gt].length*4),Te=new Float32Array(rt[Gt].length*2);rt[Gt].forEach((le,ee)=>{re.set([le[0],r.at(le[0],le[1]),le[1],le[4]],4*ee),Te.set([le[2],le[3]],2*ee)}),Yt.setAttribute("iP",new Mn(re,4)),Yt.setAttribute("iS",new Mn(Te,2)),Yt.instanceCount=rt[Gt].length;let O=new _e(Yt,Ut.material);O.castShadow=O.receiveShadow=!0,O.customDepthMaterial=Ut.customDepthMaterial,O.frustumCulled=!1,this.g.add(O)})}return this.top=Lt,this.base=v,s.dirtyShadow=!0,a}hide(){this.clear(),this.g.visible=!1,this.pl=null,this.W.dirtyShadow=!0}grow(t){if(this.hold){let e=t>=1?1:(1-Math.pow(1-t,3))*(1+.1*HM(t*GM)*(1-t));this.hold.scale.y=Vn(.001,e),this.W.dirtyShadow=!0}}};var $M=i=>Math.round(i).toLocaleString("en-US"),Wn=$M,Tn={ar:{dir:"rtl",other:"English",otherL:"EN",title:"\u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F \xB7 \u0627\u062E\u062A\u0631 \u0623\u0631\u0636\u0643",h1:"\u0627\u062E\u062A\u0631 \u0623\u0631\u0636\u0643 \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F",sub:"\u0645\u062C\u0633\u0651\u0645 \u062D\u064A\u0651 \u0645\u0628\u0646\u064A\u0651 \u0645\u0646 \u0627\u0644\u0645\u062E\u0637\u0637 \u0648\u0645\u0646\u0627\u0633\u064A\u0628 \u0627\u0644\u0634\u0648\u0627\u0631\u0639. \u0627\u0644\u0645\u0633 \u0623\u064A \u0642\u0637\u0639\u0629 \u062E\u0636\u0631\u0627\u0621.",load:"\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0635\u0648\u0631",go:"\u0627\u0628\u062F\u0623",ask:"\u0645\u062B\u0627\u0644: \u0632\u0627\u0648\u064A\u0629 \u062D\u0648\u0627\u0644\u064A 700 \u0645\u062A\u0631",askL:"\u0627\u0643\u062A\u0628 \u0645\u0627 \u062A\u0628\u062D\u062B \u0639\u0646\u0647",mic:"\u062A\u062D\u062F\u0651\u062B \u0628\u062F\u0644 \u0627\u0644\u0643\u062A\u0627\u0628\u0629",hear:"\u0623\u0633\u0645\u0639\u0643\u2026",micErr:"\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0647\u0646\u0627. \u0627\u0643\u062A\u0628 \u0645\u0627 \u062A\u0628\u062D\u062B \u0639\u0646\u0647.",clear:"\u0645\u0633\u062D \u0627\u0644\u0628\u062D\u062B",chips:[["s600","\u0623\u0642\u0644 \u0645\u0646 600 \u0645\xB2"],["corner","\u0632\u0627\u0648\u064A\u0629"],["park","\u0642\u0631\u064A\u0628\u0629 \u0645\u0646 \u0627\u0644\u062D\u062F\u064A\u0642\u0629"],["open","\u0625\u0637\u0644\u0627\u0644\u0629 \u0645\u0641\u062A\u0648\u062D\u0629"],["morning","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D"],["proj","\u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0633\u0643\u0646\u064A\u0629"],["villa","\u0627\u0644\u0641\u064A\u0644\u0627"]],availN:i=>i===1?"\u0642\u0637\u0639\u0629 \u0645\u062A\u0627\u062D\u0629":i===2?"\u0642\u0637\u0639\u062A\u0627\u0646 \u0645\u062A\u0627\u062D\u062A\u0627\u0646":i<=10?`${i} \u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629`:`${i} \u0642\u0637\u0639\u0629 \u0645\u062A\u0627\u062D\u0629`,matchN:i=>i===0?"\u0644\u0627 \u062A\u0648\u062C\u062F \u0642\u0637\u0639\u0629 \u0628\u0647\u0630\u0647 \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0622\u0646":i===1?"\u0642\u0637\u0639\u0629 \u0648\u0627\u062D\u062F\u0629 \u062A\u0646\u0627\u0633\u0628\u0643":i===2?"\u0642\u0637\u0639\u062A\u0627\u0646 \u062A\u0646\u0627\u0633\u0628\u0627\u0646\u0643":i<=10?`${i} \u0642\u0637\u0639 \u062A\u0646\u0627\u0633\u0628\u0643`:`${i} \u0642\u0637\u0639\u0629 \u062A\u0646\u0627\u0633\u0628\u0643`,none:"\u062C\u0631\u0651\u0628 \u0645\u0633\u0627\u062D\u0629 \u0623\u0648\u0633\u0639 \u0623\u0648 \u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0642\u0637\u0639\u0629\u060C \u0623\u0648 \u0631\u0627\u0633\u0644\u0646\u0627 \u0644\u0646\u0628\u0644\u063A\u0643 \u0639\u0646\u062F \u062A\u0648\u0641\u0651\u0631 \u0642\u0637\u0639\u0629 \u0645\u0634\u0627\u0628\u0647\u0629.",noneB:"\u0623\u0628\u0644\u063A\u0648\u0646\u064A \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",noneM:i=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0628\u062D\u062B \u0639\u0646 \u0642\u0637\u0639\u0629 \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F \u0628\u0647\u0630\u0647 \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A: ${i}`,sort:"\u0627\u0644\u062A\u0631\u062A\u064A\u0628",sorts:[["asc","\u0627\u0644\u0645\u0633\u0627\u062D\u0629: \u0627\u0644\u0623\u0635\u063A\u0631 \u0623\u0648\u0644\u0627\u064B"],["desc","\u0627\u0644\u0645\u0633\u0627\u062D\u0629: \u0627\u0644\u0623\u0643\u0628\u0631 \u0623\u0648\u0644\u0627\u064B"],["num","\u0631\u0642\u0645 \u0627\u0644\u0642\u0637\u0639\u0629"]],sortBest:"\u0627\u0644\u0623\u0646\u0633\u0628 \u0623\u0648\u0644\u0627\u064B",plot:"\u0642\u0637\u0639\u0629",A:"\u0645\u062A\u0627\u062D\u0629",R:"\u0645\u062D\u062C\u0648\u0632\u0629",m2:"\u0645\xB2",m:"\u0645",jod:"\u062F\u064A\u0646\u0627\u0631",from:i=>`\u062A\u0628\u062F\u0623 \u0645\u0646 ${i} \u062F\u064A\u0646\u0627\u0631`,fromS:i=>`\u0627\u0628\u062A\u062F\u0627\u0621\u064B \u0645\u0646 ${i} \u062F\u064A\u0646\u0627\u0631/\u0645\xB2\u060C \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0639\u0646\u062F \u0627\u0644\u062A\u0648\u0627\u0635\u0644`,onReq:"\u0627\u0644\u0633\u0639\u0631 \u0639\u0646\u062F \u0627\u0644\u062A\u0648\u0627\u0635\u0644",wa:"\u0648\u0627\u062A\u0633\u0627\u0628",call:"\u0627\u062A\u0635\u0627\u0644",route:"\u0627\u0644\u0627\u062A\u062C\u0627\u0647\u0627\u062A",share:"\u0645\u0634\u0627\u0631\u0643\u0629",save:"\u0623\u0636\u0641 \u0644\u0642\u0627\u0626\u0645\u062A\u064A",saved:"\u0641\u064A \u0642\u0627\u0626\u0645\u062A\u064A",close:"\u0625\u063A\u0644\u0627\u0642",back:"\u0631\u062C\u0648\u0639",waTop:"\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0623\u0631\u0627\u0636\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F",waPlot:(i,t,e)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u062D\u062C\u0632 / \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0627\u0644\u0642\u0637\u0639\u0629 \u0631\u0642\u0645 ${i}${t?` (${t})`:""} \u0641\u064A \u0645\u0634\u0631\u0648\u0639 \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631
${e}`,waRes:(i,t)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0627\u0644\u0642\u0637\u0639\u0629 \u0631\u0642\u0645 ${i} \u0645\u062D\u062C\u0648\u0632\u0629. \u0623\u0628\u0644\u063A\u0648\u0646\u064A \u0625\u0630\u0627 \u0623\u0635\u0628\u062D\u062A \u0645\u062A\u0627\u062D\u0629.
${t}`,resB:"\u0623\u0628\u0644\u063A\u0648\u0646\u064A \u0625\u0630\u0627 \u0623\u0635\u0628\u062D\u062A \u0645\u062A\u0627\u062D\u0629",stand:"\u0642\u0641 \u0639\u0644\u064A\u0647\u0627",standT:"\u0627\u0644\u0645\u0646\u0638\u0631 \u0645\u0646 \u0627\u0644\u0642\u0637\u0639\u0629",build:"\u0627\u0628\u0646\u0650 \u0639\u0644\u064A\u0647\u0627",buildT:"\u062A\u0635\u0648\u0651\u0631 \u0628\u064A\u062A\u0643",film:"\u0641\u064A\u062F\u064A\u0648 \u062C\u0648\u064A",filmT:i=>`\u0635\u064F\u0648\u0651\u0631 \u0641\u064A ${i}`,filmNote:"\u062D\u062F\u0648\u062F \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u0631\u0633\u0648\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u062A\u0642\u0631\u064A\u0628\u064A\u0629\u060C \u0648\u062D\u0627\u0644\u062A\u0647\u0627 \u0643\u0645\u0627 \u0643\u0627\u0646\u062A \u064A\u0648\u0645 \u0625\u0639\u062F\u0627\u062F\u0647.",shape:"\u0634\u0643\u0644 \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u0623\u0636\u0644\u0627\u0639\u0647\u0627",appr:"\u2248 \u0637\u0648\u0644 \u0645\u0642\u0627\u0633 \u0645\u0646 \u0627\u0644\u0645\u062E\u0637\u0637",street:i=>`\u0634\u0627\u0631\u0639 ${i} \u0645`,north:"\u0634\u0645\u0627\u0644",facts:"\u0645\u0627 \u064A\u0642\u0648\u0644\u0647 \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0646\u0647\u0627",D:{N:"\u0634\u0645\u0627\u0644\u064A\u0629",NE:"\u0634\u0645\u0627\u0644\u064A\u0629 \u0634\u0631\u0642\u064A\u0629",E:"\u0634\u0631\u0642\u064A\u0629",SE:"\u062C\u0646\u0648\u0628\u064A\u0629 \u0634\u0631\u0642\u064A\u0629",S:"\u062C\u0646\u0648\u0628\u064A\u0629",SW:"\u062C\u0646\u0648\u0628\u064A\u0629 \u063A\u0631\u0628\u064A\u0629",W:"\u063A\u0631\u0628\u064A\u0629",NW:"\u0634\u0645\u0627\u0644\u064A\u0629 \u063A\u0631\u0628\u064A\u0629"},DN:{N:"\u0627\u0644\u0634\u0645\u0627\u0644",NE:"\u0627\u0644\u0634\u0645\u0627\u0644 \u0627\u0644\u0634\u0631\u0642\u064A",E:"\u0627\u0644\u0634\u0631\u0642",SE:"\u0627\u0644\u062C\u0646\u0648\u0628 \u0627\u0644\u0634\u0631\u0642\u064A",S:"\u0627\u0644\u062C\u0646\u0648\u0628",SW:"\u0627\u0644\u062C\u0646\u0648\u0628 \u0627\u0644\u063A\u0631\u0628\u064A",W:"\u0627\u0644\u063A\u0631\u0628",NW:"\u0627\u0644\u0634\u0645\u0627\u0644 \u0627\u0644\u063A\u0631\u0628\u064A"},fFront:"\u0627\u0644\u0648\u0627\u062C\u0647\u0629 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0631\u0639",fFront2:"\u0648\u0627\u062C\u0647\u062A\u0627\u0646 \u0639\u0644\u0649 \u0634\u0627\u0631\u0639\u064A\u0646",fCorner:"\u0632\u0627\u0648\u064A\u0629",fCornerV:(i,t)=>`\u0632\u0627\u0648\u064A\u0629 \u0639\u0644\u0649 \u0634\u0627\u0631\u0639\u064A\u0646: ${i} \u0645 \u0648${t} \u0645`,fSun:"\u0627\u0644\u0634\u0645\u0633 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629",fSunV:(i,t)=>`\u0646\u062D\u0648 ${i} \u0633\u0627\u0639\u0627\u062A \u0641\u064A \u0627\u0644\u0634\u062A\u0627\u0621 \u0648${t} \u0641\u064A \u0627\u0644\u0635\u064A\u0641`,fWalk:"\u0627\u0644\u0645\u0634\u064A \u0625\u0644\u0649 \u0627\u0644\u062D\u062F\u064A\u0642\u0629",fWalkV:(i,t)=>i<=1?"\u0645\u0642\u0627\u0628\u0644 \u0627\u0644\u062D\u062F\u064A\u0642\u0629":`\u0646\u062D\u0648 ${i} ${i<=10?"\u062F\u0642\u0627\u0626\u0642":"\u062F\u0642\u064A\u0642\u0629"} (${t} \u0645)`,fLevel:"\u0641\u0631\u0642 \u0627\u0644\u0645\u0646\u0633\u0648\u0628 \u062F\u0627\u062E\u0644 \u0627\u0644\u0642\u0637\u0639\u0629",fLevelV:(i,t)=>`\u0646\u062D\u0648 ${i} \u0645\u060C \u062A\u0646\u062D\u062F\u0631 \u0646\u062D\u0648 ${t}`,fLevelF:"\u0634\u0628\u0647 \u0645\u0633\u062A\u0648\u064A\u0629",fView:"\u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0637\u0627\u0628\u0642 \u0627\u0644\u0623\u0648\u0644",fViewV:(i,t)=>`\u0645\u0641\u062A\u0648\u062D\u0629 \u0628\u0646\u0633\u0628\u0629 ${i}% \u062A\u0642\u0631\u064A\u0628\u0627\u064B\u060C \u0648\u0623\u0648\u0633\u0639\u0647\u0627 \u0646\u062D\u0648 ${t}`,fNb:"\u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629 \u062A\u0644\u0627\u0635\u0642\u0647\u0627",fGrp:i=>`\u0636\u0645\u0646 \u0645\u062C\u0645\u0648\u0639\u0629 ${i} \u0627\u0644\u0645\u0641\u0636\u0651\u0644\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0633\u0643\u0646\u064A\u0629`,factNote:"\u0623\u0631\u0642\u0627\u0645 \u062A\u0642\u062F\u064A\u0631\u064A\u0629 \u0645\u062D\u0633\u0648\u0628\u0629 \u0645\u0646 \u0627\u0644\u0645\u062E\u0637\u0637 \u0648\u0645\u0646\u0627\u0633\u064A\u0628 \u0627\u0644\u0634\u0648\u0627\u0631\u0639 \u0648\u0627\u0644\u0628\u064A\u0648\u062A \u0627\u0644\u0642\u0627\u0626\u0645\u0629\u060C \u062F\u0648\u0646 \u0627\u062D\u062A\u0633\u0627\u0628 \u0627\u0644\u0623\u0634\u062C\u0627\u0631.",sunBar:"\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0634\u0645\u0633 \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629",sw:"\u0627\u0644\u0634\u062A\u0627\u0621",ss:"\u0627\u0644\u0635\u064A\u0641",off:"\u0627\u0644\u062A\u0646\u0648\u064A\u0647: \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0648\u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0648\u0623\u0637\u0648\u0627\u0644 \u0627\u0644\u0623\u0636\u0644\u0627\u0639 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0647\u0646\u0627 \u0644\u0644\u062A\u0648\u0636\u064A\u062D \u0641\u0642\u0637 \u0648\u0642\u062F \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0623\u062E\u0637\u0627\u0621. \u0627\u0644\u0645\u0631\u062C\u0639 \u0627\u0644\u0631\u0633\u0645\u064A \u0627\u0644\u0648\u062D\u064A\u062F \u0644\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0648\u062F \u0647\u0648 \u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A \u0648\u0633\u0646\u062F \u0627\u0644\u062A\u0633\u062C\u064A\u0644 (\u0627\u0644\u0642\u0648\u0634\u0627\u0646) \u0648\u0645\u062E\u0637\u0637 \u0627\u0644\u0645\u0648\u0642\u0639.",naT:"\u0647\u0630\u0647 \u0627\u0644\u0642\u0637\u0639\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629",eye:["\u0645\u0646 \u0627\u0644\u0623\u0631\u0636","\u0645\u0646 \u0627\u0644\u0637\u0627\u0628\u0642 \u0627\u0644\u0623\u0648\u0644","\u0645\u0646 \u0627\u0644\u0633\u0637\u062D"],eyeH:["1.7","5","8.4"],look:"\u0627\u0633\u062D\u0628 \u0644\u062A\u0646\u0638\u0631 \u062D\u0648\u0644\u0643",turnOn:"\u062D\u0631\u0651\u0643 \u0627\u0644\u0647\u0627\u062A\u0641 \u0644\u062A\u0646\u0638\u0631",exit:"\u062E\u0631\u0648\u062C",standOn:i=>`\u0623\u0646\u062A \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629 ${i}`,standNote:"\u0627\u0644\u0628\u064A\u0648\u062A \u0627\u0644\u0645\u062D\u064A\u0637\u0629 \u062A\u0642\u0631\u064A\u0628\u064A\u0629 \u0627\u0644\u0634\u0643\u0644 \u0648\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639.",bFl:"\u0627\u0644\u0637\u0648\u0627\u0628\u0642",bSize:"\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0637\u0627\u0628\u0642",bRoof:"\u0627\u0644\u0633\u0642\u0641",bRoofs:["\u0642\u0631\u0645\u064A\u062F","\u0645\u0633\u062A\u0648\u064D"],bStone:"\u0627\u0644\u062D\u062C\u0631",stones:["\u0623\u0628\u064A\u0636","\u0643\u0631\u064A\u0645\u064A","\u0631\u0645\u0644\u064A","\u0648\u0631\u062F\u064A"],bPool:"\u0645\u0633\u0628\u062D",bTrees:"\u0623\u0634\u062C\u0627\u0631",bTotal:"\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0628\u0646\u0627\u0621",bGarden:"\u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0648\u0627\u0644\u0633\u0627\u062D\u0627\u062A",bCover:"\u0646\u0633\u0628\u0629 \u0627\u0644\u0628\u0646\u0627\u0621 \u0645\u0646 \u0627\u0644\u0623\u0631\u0636",bNote:"\u062A\u0635\u0648\u0651\u0631 \u0623\u0648\u0651\u0644\u064A \u0648\u0644\u064A\u0633 \u0645\u062E\u0637\u0637\u0627\u064B \u0647\u0646\u062F\u0633\u064A\u0627\u064B. \u0627\u0644\u0627\u0631\u062A\u062F\u0627\u062F\u0627\u062A \u0648\u0646\u0633\u0628\u0629 \u0627\u0644\u0628\u0646\u0627\u0621 \u0648\u0639\u062F\u062F \u0627\u0644\u0637\u0648\u0627\u0628\u0642 \u062A\u062D\u062F\u0651\u062F\u0647\u0627 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0646\u0638\u0651\u0645\u0629 \u0648\u0627\u0644\u0645\u0647\u0646\u062F\u0633.",bSend:"\u0623\u0631\u0633\u0644 \u0627\u0644\u062A\u0635\u0648\u0651\u0631 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",bShot:"\u0635\u0648\u0631\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u0643\u0629",bMsg:(i,t,e,n)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u062A\u0635\u0648\u0651\u0631\u062A \u0628\u064A\u062A\u0627\u064B \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629 \u0631\u0642\u0645 ${i} \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F: ${t}\u060C \u0628\u0646\u0627\u0621 \u0646\u062D\u0648 ${e} \u0645\xB2.
${n}`,bFlN:i=>i===1?"\u0637\u0627\u0628\u0642 \u0648\u0627\u062D\u062F":i===2?"\u0637\u0627\u0628\u0642\u0627\u0646":"3 \u0637\u0648\u0627\u0628\u0642",card:"\u0635\u0648\u0631\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u0643\u0629",cardT:"\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0642\u0637\u0639\u0629",cardGet:"\u062D\u0641\u0638 \u0627\u0644\u0635\u0648\u0631\u0629",cardShare:"\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0635\u0648\u0631\u0629",cardFoot:"\u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u062A\u0648\u0636\u064A\u062D\u060C \u0648\u0627\u0644\u0645\u0631\u062C\u0639 \u0647\u0648 \u0627\u0644\u0642\u0648\u0634\u0627\u0646 \u0648\u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A",list:"\u0642\u0627\u0626\u0645\u062A\u064A",listN:i=>`\u0642\u0627\u0626\u0645\u062A\u064A (${i})`,listE:"\u0623\u0636\u0641 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u062A\u064A \u062A\u0639\u062C\u0628\u0643 \u0644\u062A\u0642\u0627\u0631\u0646\u0647\u0627 \u0648\u062A\u0631\u0633\u0644\u0647\u0627 \u0628\u0631\u0633\u0627\u0644\u0629 \u0648\u0627\u062D\u062F\u0629.",listSend:"\u0623\u0631\u0633\u0644 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",listM:(i,t)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0647\u0630\u0647 \u0627\u0644\u0642\u0637\u0639 \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631:
${i}
${t}`,cmp:["\u0627\u0644\u0645\u0633\u0627\u062D\u0629","\u0627\u0644\u0633\u0639\u0631 \u064A\u0628\u062F\u0623 \u0645\u0646","\u0627\u0644\u0648\u0627\u062C\u0647\u0627\u062A","\u0627\u0644\u0634\u0627\u0631\u0639","\u0634\u0645\u0633 \u0627\u0644\u0634\u062A\u0627\u0621","\u0627\u0644\u0645\u0634\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629","\u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629"],del:"\u062D\u0630\u0641",hrs:i=>`${i} \u0633\u0627\u0639\u0627\u062A`,min:i=>i<=1?"\u0645\u0642\u0627\u0628\u0644\u0647\u0627":`${i} \u062F`,gT:"\u0623\u0631\u0627\u0636\u064D \u0645\u0641\u0636\u0651\u0644\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0633\u0643\u0646\u064A\u0629",gSub:"\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0645\u0646 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u062A\u062C\u0627\u0648\u0631\u0629 \u062A\u064F\u0634\u062A\u0631\u0649 \u0645\u0639\u0627\u064B\u060C \u0644\u062A\u0635\u0628\u062D \u0623\u0631\u0636\u0627\u064B \u0648\u0627\u062D\u062F\u0629 \u0643\u0628\u064A\u0631\u0629.",gN:["\u0623","\u0628","\u062C","\u062F","\u0647\u0640","\u0648","\u0632"],grp:"\u0645\u062C\u0645\u0648\u0639\u0629",gAv:(i,t)=>i===t?`${t} \u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629`:`${i} \u0645\u0646 ${t} \u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629`,gB:"\u0627\u0637\u0644\u0628 \u0639\u0631\u0636 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",gM:(i,t,e)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0645\u062C\u0645\u0648\u0639\u0629 ${i} \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F (\u0627\u0644\u0642\u0637\u0639 ${t}) \u0644\u0645\u0634\u0631\u0648\u0639 \u0633\u0643\u0646\u064A
${e}`,gUse:"\u062A\u0635\u0644\u062D \u0644\u0641\u0644\u0644 \u0634\u0628\u0647 \u0645\u062A\u0644\u0627\u0635\u0642\u0629\u060C \u0623\u0648 \u0641\u064A\u0644\u0627 \u0643\u0628\u064A\u0631\u0629 \u0645\u0639 \u062D\u062F\u064A\u0642\u0629 \u0648\u0645\u0633\u0628\u062D\u060C \u0623\u0648 \u0645\u062C\u0645\u0639 \u0634\u0642\u0642 \u0633\u0643\u0646\u064A\u0629.",gPrice:"\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0644\u0645\u0632\u064A\u062F \u0645\u0646 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0623\u0648 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0639\u0631\u0636 \u062E\u0627\u0635 \u0644\u0644\u0645\u062C\u0645\u0648\u0639\u0629",gTot:i=>`${i} \u0645\xB2 \u0645\u0639\u0627\u064B`,vT:"\u0641\u064A\u0644\u0627 \u0641\u0627\u062E\u0631\u0629 \u0644\u0644\u0628\u064A\u0639 \u0623\u0648 \u0627\u0644\u0625\u064A\u062C\u0627\u0631",vTag:"\u0641\u064A\u0644\u0627",vSub:"\u0627\u0644\u0642\u0637\u0639\u0629 225\u060C \u0633\u0643\u0646 \u0633\u0627\u0628\u0642 \u0644\u0644\u0633\u0641\u0627\u0631\u0629 \u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629 \u0644\u0645\u062F\u0629 4 \u0633\u0646\u0648\u0627\u062A",vSale:"\u0627\u0644\u0628\u064A\u0639",vYear:"\u0627\u0644\u0625\u064A\u062C\u0627\u0631 \u0627\u0644\u0633\u0646\u0648\u064A",vMonth:"\u0627\u0644\u0625\u064A\u062C\u0627\u0631 \u0627\u0644\u0634\u0647\u0631\u064A",vDep:"+ \u062A\u0623\u0645\u064A\u0646 \u0645\u0633\u062A\u0631\u062F",vLand:"\u0627\u0644\u0623\u0631\u0636",vBuilt:"\u0627\u0644\u0628\u0646\u0627\u0621",vRooms:(i,t)=>`${i} \u063A\u0631\u0641 \u0646\u0648\u0645\u060C ${t} \u062D\u0645\u0627\u0645\u0627\u062A`,vWa:"\u0627\u0633\u062A\u0641\u0633\u0631 \u0639\u0646 \u0627\u0644\u0641\u064A\u0644\u0627",vMsg:"\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0627\u0644\u0641\u064A\u0644\u0627 (\u0627\u0644\u0642\u0637\u0639\u0629 225) \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631",vAll:"\u0643\u0644 \u0627\u0644\u0635\u0648\u0631",vReel:"\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0641\u064A\u0644\u0627",vList:"\u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0639\u0644\u0649 \u0627\u0644\u0633\u0648\u0642 \u0627\u0644\u0645\u0641\u062A\u0648\u062D",vFeat:["\u0645\u0633\u0628\u062D \u062E\u0627\u0635 \u0648\u062D\u062F\u0627\u0626\u0642 \u0623\u0645\u0627\u0645\u064A\u0629 \u0648\u062E\u0644\u0641\u064A\u0629 \u0648\u062A\u0631\u0627\u0633\u0627\u062A \u0648\u0628\u0644\u0643\u0648\u0646\u0627\u062A \u0648\u0631\u0648\u0641","\u0648\u0627\u062C\u0647\u0627\u062A \u062D\u062C\u0631 \u0637\u0628\u064A\u0639\u064A\u060C \u0645\u0637\u0628\u062E \u0645\u062C\u0647\u0632\u060C \u062E\u0632\u0627\u0626\u0646 \u062D\u0627\u0626\u0637\u060C \u0641\u0631\u0646 \u0648\u062B\u0644\u0627\u062C\u0629 \u0648\u063A\u0633\u0627\u0644\u0629","\u062A\u062F\u0641\u0626\u0629 \u0623\u0631\u0636\u064A\u0629 \u0648\u062A\u0643\u064A\u064A\u0641\u060C \u0634\u0628\u0627\u0628\u064A\u0643 \u062F\u0628\u0644 \u062C\u0644\u0627\u0633\u060C \u0623\u0628\u0627\u062C\u0648\u0631\u0627\u062A \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629","\u063A\u0631\u0641\u0629 \u062E\u0627\u062F\u0645\u0629 \u0648\u063A\u0631\u0641\u0629 \u063A\u0633\u064A\u0644 \u0648\u0645\u062E\u0632\u0646 \u0648\u0645\u0646\u0637\u0642\u0629 \u0634\u0648\u0627\u0621 \u0648\u0643\u0631\u0627\u062C"],sun:"\u0627\u0644\u0634\u0645\u0633",days:["\u0627\u0644\u064A\u0648\u0645","\u0627\u0644\u0635\u064A\u0641","\u0627\u0644\u0634\u062A\u0627\u0621"],sunT:"\u0633\u0627\u0639\u0629 \u0627\u0644\u064A\u0648\u0645",rise:"\u0627\u0644\u0634\u0631\u0648\u0642",set:"\u0627\u0644\u063A\u0631\u0648\u0628",part:i=>i,parts:["\u0627\u0644\u0644\u064A\u0644","\u0627\u0644\u0641\u062C\u0631","\u0627\u0644\u0635\u0628\u0627\u062D","\u0627\u0644\u0636\u062D\u0649","\u0627\u0644\u0638\u0647\u0631","\u0627\u0644\u0639\u0635\u0631","\u0627\u0644\u063A\u0631\u0648\u0628","\u0627\u0644\u0645\u0633\u0627\u0621"],sunHint:"\u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0645\u0633",home:"\u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0643\u0627\u0645\u0644\u0627\u064B",north2:"\u0625\u0644\u0649 \u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u0634\u0645\u0627\u0644",menu:"\u0627\u0644\u0642\u0627\u0626\u0645\u0629",more:"\u0639\u0646 \u0627\u0644\u0645\u0634\u0631\u0648\u0639",tour:"\u0634\u0627\u0647\u062F \u0627\u0644\u062C\u0648\u0644\u0629",tourS:"\u0646\u062D\u0648 \u062F\u0642\u064A\u0642\u0629",stop:"\u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u062C\u0648\u0644\u0629",ar:"\u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u0643",arS:"\u0628\u0627\u0644\u0648\u0627\u0642\u0639 \u0627\u0644\u0645\u0639\u0632\u0651\u0632 \u0639\u0644\u0649 \u0627\u0644\u0647\u0627\u062A\u0641",arQ:"\u0627\u0645\u0633\u062D \u0627\u0644\u0631\u0645\u0632 \u0628\u0647\u0627\u062A\u0641\u0643 \u0644\u064A\u0638\u0647\u0631 \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u0643.",arI:"\u064A\u0641\u062A\u062D \u0639\u0644\u0649 iPhone \u0641\u064A Safari\u060C \u0648\u0639\u0644\u0649 Android \u064A\u062D\u062A\u0627\u062C \u062E\u062F\u0645\u0627\u062A Google \u0644\u0644\u0648\u0627\u0642\u0639 \u0627\u0644\u0645\u0639\u0632\u0651\u0632.",arTap:"\u0627\u0644\u0645\u0633 \u0627\u0644\u0635\u0648\u0631\u0629 \u0644\u064A\u0638\u0647\u0631 \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u0643.",arGo:"\u0636\u0639\u0647 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u064A",scan:"\u0627\u0645\u0633\u062D \u0627\u0644\u0631\u0645\u0632 \u0644\u062A\u0641\u062A\u062D\u0647\u0627 \u0639\u0644\u0649 \u0647\u0627\u062A\u0641\u0643",tv:"\u0648\u0636\u0639 \u0634\u0627\u0634\u0629 \u0627\u0644\u0645\u0643\u062A\u0628",tvS:"\u0639\u0631\u0636 \u062A\u0644\u0642\u0627\u0626\u064A \u0645\u0639 \u0631\u0645\u0632 \u0644\u0643\u0644 \u0642\u0637\u0639\u0629",real:"\u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u062D\u0627\u0644\u064A",realS:"\u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0639\u0644\u0649 \u0635\u0648\u0631\u0629 \u0627\u0644\u0642\u0645\u0631 \u0627\u0644\u0635\u0646\u0627\u0639\u064A",svcT:"\u0643\u0648\u0645\u0628\u0627\u0648\u0646\u062F \u0645\u063A\u0644\u0642 \u0628\u0643\u0644 \u0627\u0644\u062E\u062F\u0645\u0627\u062A",svc:[["\u0643\u0648\u0645\u0628\u0627\u0648\u0646\u062F \u0645\u063A\u0644\u0642","\u062D\u0631\u0627\u0633\u0629 24 \u0633\u0627\u0639\u0629"],["\u0625\u0646\u062A\u0631\u0646\u062A \u0641\u0627\u064A\u0628\u0631","\u0643\u0647\u0631\u0628\u0627\u0621\u060C \u0645\u064A\u0627\u0647\u060C \u0635\u0631\u0641 \u0635\u062D\u064A"],["\u062D\u062F\u0627\u0626\u0642 \u0648\u0645\u0633\u0627\u062D\u0627\u062A \u062E\u0636\u0631\u0627\u0621","\u0625\u0633\u0637\u0628\u0644 \u062E\u064A\u0648\u0644\u060C \u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u064A\u0648\u063A\u0627"],["\u0642\u0631\u0628 \u0627\u0644\u0645\u062F\u0627\u0631\u0633","ICS \u0648\u0627\u0644\u0634\u0648\u064A\u0641\u0627\u062A \u0648\u0627\u0644\u062C\u0627\u0645\u0639\u0627\u062A"],["15 \u062F\u0642\u064A\u0642\u0629 \u0625\u0644\u0649 \u0643\u0627\u0631\u064A\u062F\u0648\u0631 \u0639\u0628\u062F\u0648\u0646","25 \u062F\u0642\u064A\u0642\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0637\u0627\u0631"],["\u062E\u062F\u0645\u0627\u062A \u0642\u0631\u064A\u0628\u0629","\u0645\u0633\u062C\u062F\u060C \u0635\u064A\u062F\u0644\u064A\u0629\u060C \u0633\u0648\u0628\u0631\u0645\u0627\u0631\u0643\u062A"]],near:"\u0627\u0644\u0645\u0633\u0627\u0641\u0627\u062A \u0645\u0646 \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F",nearL:[["\u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u062F\u0648\u0644\u064A\u0629 (ICS)","5\u201310 \u062F"],["\u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629 \u0627\u0644\u0623\u0631\u062F\u0646\u064A\u0629","10 \u062F"],["\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u0634\u0648\u064A\u0641\u0627\u062A","10\u201315 \u062F"],["\u0643\u0627\u0631\u064A\u062F\u0648\u0631 \u0639\u0628\u062F\u0648\u0646","15 \u062F"],["\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0628\u062A\u0631\u0627 \u0648\u0627\u0644\u0632\u064A\u062A\u0648\u0646\u0629","15\u201320 \u062F"],["\u0645\u0637\u0627\u0631 \u0627\u0644\u0645\u0644\u0643\u0629 \u0639\u0644\u064A\u0627\u0621","25 \u062F"]],contact:"\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627",loc:"\u0646\u0627\u0639\u0648\u0631\u060C \u0639\u0645\u0651\u0627\u0646",how:"\u0643\u064A\u0641 \u0628\u064F\u0646\u064A \u0627\u0644\u0645\u062C\u0633\u0651\u0645",howT:"\u062D\u062F\u0648\u062F \u0627\u0644\u0642\u0637\u0639 \u0648\u0627\u0644\u0634\u0648\u0627\u0631\u0639 \u0645\u0646 \u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A\u060C \u0648\u0627\u0631\u062A\u0641\u0627\u0639\u0627\u062A \u0627\u0644\u0623\u0631\u0636 \u0645\u0646 \u0645\u0646\u0627\u0633\u064A\u0628 \u0627\u0644\u0634\u0648\u0627\u0631\u0639 \u0627\u0644\u0645\u0643\u062A\u0648\u0628\u0629 \u0639\u0644\u064A\u0647 \u0648\u0645\u0646 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0631\u062A\u0641\u0627\u0639 \u0639\u0627\u0645\u0629\u060C \u0648\u0627\u0644\u0634\u0645\u0633 \u0645\u062D\u0633\u0648\u0628\u0629 \u0644\u0645\u0648\u0642\u0639 \u0646\u0627\u0639\u0648\u0631 \u0641\u064A \u0643\u0644 \u0633\u0627\u0639\u0629. \u0623\u0634\u0643\u0627\u0644 \u0627\u0644\u0628\u064A\u0648\u062A \u0648\u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0623\u0634\u062C\u0627\u0631 \u062A\u0642\u0631\u064A\u0628\u064A\u0629 \u0645\u0646 \u0635\u0648\u0631\u0629 \u062C\u0648\u064A\u0629\u060C \u0648\u0642\u062F \u064A\u0643\u0648\u0646 \u0628\u0639\u0636\u0647\u0627 \u062A\u063A\u064A\u0651\u0631. \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639: Terrain Tiles \u0648SRTM \u0628\u0625\u0630\u0646 \u0645\u0646 \u0647\u064A\u0626\u0629 \u0627\u0644\u0645\u0633\u062D \u0627\u0644\u062C\u064A\u0648\u0644\u0648\u062C\u064A \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A\u0629 (USGS).",copied:"\u0646\u064F\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637",err:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u062C\u0633\u0651\u0645. \u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.",retry:"\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629",nogl:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u0639\u0631\u0636 \u0627\u0644\u0645\u062C\u0633\u0651\u0645. \u0627\u0641\u062A\u062D \u0627\u0644\u0635\u0641\u062D\u0629 \u0641\u064A Chrome \u0623\u0648 Safari\u060C \u0623\u0648 \u0627\u0633\u062A\u0639\u0645\u0644 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u062D\u0627\u0644\u064A.",noFind:i=>`\u0627\u0644\u0642\u0637\u0639\u0629 ${i} \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0636\u0629 \u0644\u0644\u0628\u064A\u0639`,shareT:i=>`\u0627\u0644\u0642\u0637\u0639\u0629 ${i} \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631\u060C \u0639\u0645\u0651\u0627\u0646`,shareAll:"\u0623\u0631\u0627\u0636\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631\u060C \u0639\u0645\u0651\u0627\u0646",tags:{corner:"\u0632\u0627\u0648\u064A\u0629",park:"\u0642\u0631\u064A\u0628\u0629 \u0645\u0646 \u0627\u0644\u062D\u062F\u064A\u0642\u0629",open:"\u0625\u0637\u0644\u0627\u0644\u0629 \u0645\u0641\u062A\u0648\u062D\u0629",morning:"\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D",evening:"\u0634\u0645\u0633 \u0627\u0644\u0639\u0635\u0631",wide:i=>`\u0634\u0627\u0631\u0639 ${i} \u0645`,flat:"\u0634\u0628\u0647 \u0645\u0633\u062A\u0648\u064A\u0629",two:"\u0639\u0644\u0649 \u0634\u0627\u0631\u0639\u064A\u0646",proj:i=>`\u0645\u062C\u0645\u0648\u0639\u0629 ${i}`,film:"\u0641\u064A\u062F\u064A\u0648 \u062C\u0648\u064A",big:"\u0645\u0633\u0627\u062D\u0629 \u0643\u0628\u064A\u0631\u0629",reg:"\u0634\u0643\u0644 \u0645\u0646\u062A\u0638\u0645"},cap:["\u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F\u060C \u0646\u0627\u0639\u0648\u0631","\u0643\u0648\u0645\u0628\u0627\u0648\u0646\u062F \u0645\u063A\u0644\u0642 \u0628\u062D\u0631\u0627\u0633\u0629 24 \u0633\u0627\u0639\u0629","\u062D\u062F\u0627\u0626\u0642 \u0648\u0645\u0633\u0627\u062D\u0627\u062A \u062E\u0636\u0631\u0627\u0621 \u0628\u064A\u0646 \u0627\u0644\u0628\u064A\u0648\u062A","\u0641\u064A\u0644\u0627 \u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0628\u064A\u0639 \u0623\u0648 \u0627\u0644\u0625\u064A\u062C\u0627\u0631","\u0627\u062E\u062A\u0631 \u0642\u0637\u0639\u062A\u0643\u060C \u0643\u0644 \u0642\u0637\u0639\u0629 \u062E\u0636\u0631\u0627\u0621 \u0645\u062A\u0627\u062D\u0629","\u0642\u0641 \u0639\u0644\u064A\u0647\u0627 \u0648\u0627\u0646\u0638\u0631 \u062D\u0648\u0644\u0643","\u0643\u0627\u0631\u064A\u062F\u0648\u0631 \u0639\u0628\u062F\u0648\u0646 \u0639\u0644\u0649 \u0628\u0639\u062F 15 \u062F\u0642\u064A\u0642\u0629"],park:"\u0627\u0644\u062D\u062F\u064A\u0642\u0629",parkS:"\u0646\u062D\u0648 10,700 \u0645\xB2 \u0648\u0645\u0644\u0639\u0628"},en:{dir:"ltr",other:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",otherL:"\u0639",title:"GreenLand \xB7 Pick your plot",h1:"Pick your plot at GreenLand",sub:"A living model built from the land plan and its street levels. Tap any green plot.",load:"Getting the pictures ready",go:"Start",ask:"Example: corner, about 700 m\xB2",askL:"Describe what you want",mic:"Speak instead of typing",hear:"Listening\u2026",micErr:"The microphone is not available here. Type what you want.",clear:"Clear search",chips:[["s600","Under 600 m\xB2"],["corner","Corner"],["park","Near the park"],["open","Open view"],["morning","Morning sun"],["proj","For projects"],["villa","The villa"]],availN:i=>`${i} plot${i===1?"":"s"} available`,matchN:i=>i===0?"No plot matches this right now":`${i} plot${i===1?" matches":"s match"}`,none:"Try a wider size or type a plot number, or message us and we will tell you when a similar plot opens.",noneB:"Tell me on WhatsApp",noneM:i=>`Hello, I'm looking for a GreenLand plot like this: ${i}`,sort:"Sort",sorts:[["asc","Size: smallest first"],["desc","Size: largest first"],["num","Plot number"]],sortBest:"Best match first",plot:"Plot",A:"Available",R:"Reserved",m2:"m\xB2",m:"m",jod:"JOD",from:i=>`From ${i} JOD`,fromS:i=>`From ${i} JOD/m\xB2. Final price on request`,onReq:"Price on request",wa:"WhatsApp",call:"Call",route:"Directions",share:"Share",save:"Add to my list",saved:"In my list",close:"Close",back:"Back",waTop:"Hello, I would like to ask about GreenLand plots",waPlot:(i,t,e)=>`Hello, I'd like to book / ask about plot ${i}${t?` (${t})`:""} at GreenLand, Naour
${e}`,waRes:(i,t)=>`Hello, plot ${i} is reserved. Please tell me if it becomes available.
${t}`,resB:"Tell me if it opens",stand:"Stand on it",standT:"The view from the plot",build:"Build on it",buildT:"Imagine your house",film:"Aerial video",filmT:i=>`Filmed on ${i}`,filmNote:"Plot outlines drawn on the video are approximate, with statuses as of the day it was made.",shape:"Shape and sides",appr:"\u2248 length measured on the plan",street:i=>`${i} m street`,north:"North",facts:"What the model says about it",D:{N:"North",NE:"North-east",E:"East",SE:"South-east",S:"South",SW:"South-west",W:"West",NW:"North-west"},DN:{N:"the north",NE:"the north-east",E:"the east",SE:"the south-east",S:"the south",SW:"the south-west",W:"the west",NW:"the north-west"},fFront:"Street front",fFront2:"Fronts on two streets",fCorner:"Corner",fCornerV:(i,t)=>`Corner of two streets: ${i} m and ${t} m`,fSun:"Direct sun",fSunV:(i,t)=>`About ${i} hours in winter and ${t} in summer`,fWalk:"Walk to the park",fWalkV:(i,t)=>i<=1?"Across from the park":`About ${i} min (${t} m)`,fLevel:"Level change inside the plot",fLevelV:(i,t)=>`About ${i} m, falling towards ${t}`,fLevelF:"Almost level",fView:"View from the first floor",fViewV:(i,t)=>`About ${i}% open, widest towards ${t}`,fNb:"Available plots next to it",fGrp:i=>`Part of group ${i}, preferred for residential projects`,factNote:"Estimates worked out from the plan, the street levels and the houses standing today, trees not counted.",sunBar:"Hours of sun on the plot",sw:"Winter",ss:"Summer",off:"Disclaimer: the map, areas and side lengths shown here are for illustration only and may contain errors. The only official references for areas and boundaries are the land plan, the title deed (Qoushan) and the site plan.",naT:"This plot is not available",eye:["Ground","First floor","Roof"],eyeH:["1.7","5","8.4"],look:"Drag to look around",turnOn:"Move your phone to look",exit:"Leave",standOn:i=>`You are on plot ${i}`,standNote:"Nearby houses are approximate in shape and height.",bFl:"Floors",bSize:"Floor area",bRoof:"Roof",bRoofs:["Tiled","Flat"],bStone:"Stone",stones:["White","Cream","Sand","Rose"],bPool:"Pool",bTrees:"Trees",bTotal:"Total built",bGarden:"Garden and yards",bCover:"Share of the land built",bNote:"A first idea, not an engineering drawing. Setbacks, built share and number of floors are set by the planning authority and your engineer.",bSend:"Send this idea on WhatsApp",bShot:"Picture to share",bMsg:(i,t,e,n)=>`Hello, I imagined a house on plot ${i} at GreenLand: ${t}, about ${e} m\xB2 built.
${n}`,bFlN:i=>i===1?"one floor":`${i} floors`,card:"Picture to share",cardT:"Plot card",cardGet:"Save picture",cardShare:"Send picture",cardFoot:"Areas are for illustration. The title deed and land plan are the reference",list:"My list",listN:i=>`My list (${i})`,listE:"Add the plots you like to compare them and send them in one message.",listSend:"Send the list on WhatsApp",listM:(i,t)=>`Hello, I'd like to ask about these plots at GreenLand, Naour:
${i}
${t}`,cmp:["Area","Price from","Fronts","Street","Winter sun","Walk to park","View"],del:"Remove",hrs:i=>`${i} h`,min:i=>i<=1?"Across":`${i} min`,gT:"Preferred for residential projects",gSub:"Groups of neighbouring plots sold together as one large piece of land.",gN:["A","B","C","D","E","F","G"],grp:"Group",gAv:(i,t)=>i===t?`${t} plots available`:`${i} of ${t} plots available`,gB:"Request a group offer",gM:(i,t,e)=>`Hello, I'd like to ask about group ${i} at GreenLand (plots ${t}) for a residential project
${e}`,gUse:"Suits semi-detached villas, one large villa with a garden and pool, or an apartment complex.",gPrice:"Contact us for more information or a group offer",gTot:i=>`${i} m\xB2 together`,vT:"Luxury villa for sale or rent",vTag:"Villa",vSub:"Plot 225, former French Embassy residence for 4 years",vSale:"Sale",vYear:"Yearly rent",vMonth:"Monthly rent",vDep:"+ refundable deposit",vLand:"Land",vBuilt:"Built",vRooms:(i,t)=>`${i} bedrooms, ${t} bathrooms`,vWa:"Ask about the villa",vMsg:"Hello, I'd like to ask about the villa (plot 225) at GreenLand, Naour",vAll:"All photos",vReel:"Villa video",vList:"Listing on OpenSooq",vFeat:["Private pool, front and rear gardens, terraces, balconies and roof","Natural stone fronts, fitted kitchen, built-in wardrobes, oven, fridge and washer","Underfloor heating and A/C, double glazing, electric shutters","Maid's room, laundry, storage, BBQ area and garage"],sun:"Sun",days:["Today","Summer","Winter"],sunT:"Hour of the day",rise:"Sunrise",set:"Sunset",part:i=>i,parts:["Night","Dawn","Morning","Late morning","Midday","Afternoon","Sunset","Evening"],sunHint:"Drag the sun",home:"Whole project",north2:"Turn to north",menu:"Menu",more:"About",tour:"Watch the tour",tourS:"About a minute",stop:"Stop the tour",ar:"The model on your table",arS:"Augmented reality on your phone",arQ:"Scan with your phone to see the model on your table.",arI:"Opens on iPhone in Safari. On Android it needs Google Play Services for AR.",arTap:"Tap the picture to see the model on your table.",arGo:"Put it on my table",scan:"Scan to open it on your phone",tv:"Office screen mode",tvS:"Runs by itself, with a code for every plot",real:"The current site",realS:"The map on a satellite picture",svcT:"A gated compound with every service",svc:[["Gated compound","24/7 security"],["Fibre internet","Electricity, water, sewage"],["Parks and green spaces","Horse stable, yoga studio"],["Near schools","ICS, Choueifat and universities"],["15 min to Abdoun Corridor","25 min to the airport"],["Services nearby","Mosque, pharmacy, supermarket"]],near:"Distances from GreenLand",nearL:[["ICS International School","5\u201310 min"],["German Jordanian University","10 min"],["Choueifat School","10\u201315 min"],["Abdoun Corridor","15 min"],["Petra and Al-Zaytoonah Univ.","15\u201320 min"],["Queen Alia Airport","25 min"]],contact:"Contact us",loc:"Naour, Amman",how:"How the model was made",howT:"Plot and street outlines come from the land plan, ground heights from the street levels written on it and public elevation data, and the sun is worked out for Naour at every hour. House shapes and tree positions are approximate, from an aerial picture, and some may have changed. Elevation data: Terrain Tiles, SRTM courtesy of the U.S. Geological Survey.",copied:"Link copied",err:"The model did not load. Check your connection and try again.",retry:"Try again",nogl:"This browser cannot show the model. Open the page in Chrome or Safari, or use the current site.",noFind:i=>`Plot ${i} is not for sale`,shareT:i=>`Plot ${i} at GreenLand - Naour, Amman`,shareAll:"GreenLand plots - Naour, Amman",tags:{corner:"Corner",park:"Near the park",open:"Open view",morning:"Morning sun",evening:"Afternoon sun",wide:i=>`${i} m street`,flat:"Almost level",two:"Two streets",proj:i=>`Group ${i}`,film:"Aerial video",big:"Large",reg:"Regular shape"},cap:["GreenLand, Naour","A gated compound with 24/7 security","Parks and green spaces between the houses","A finished villa for sale or rent","Pick your plot: every green one is available","Stand on it and look around","Abdoun Corridor is 15 minutes away"],park:"The park",parkS:"About 10,700 m\xB2 and a pitch"}};var qM=i=>i.toLowerCase().replace(/[\u0660-\u0669]/g,t=>t.charCodeAt(0)-1632).replace(/[\u06f0-\u06f9]/g,t=>t.charCodeAt(0)-1776).replace(/[\u064b-\u0652\u0640]/g,"").replace(/[أإآٱ]/g,"\u0627").replace(/ة/g,"\u0647").replace(/ى/g,"\u064A").replace(/ؤ/g,"\u0648").replace(/ئ/g,"\u064A").replace(/٬/g,",").replace(/(\d)[,٫](?=\d{3}(\D|$))/g,"$1").replace(/\s+/g," ").trim(),f0=(i,...t)=>t.some(e=>i.includes(e)),XM=[[/^(ثلاث|تلات|تلت|ثلث)ما?يه$/,300],[/^ا?ربعما?يه$/,400],[/^خمسما?يه$/,500],[/^ستما?يه$/,600],[/^سبعما?يه$/,700],[/^[ثت]ما?ني?ما?يه$/,800],[/^تسعما?يه$/,900],[/^ما?يت(ين|ان)$/,200],[/^ما?يه$/,100]],YM={\u0639\u0634\u0631\u0647:10,\u0639\u0634\u0631\u064A\u0646:20,\u062B\u0644\u0627\u062B\u064A\u0646:30,\u062A\u0644\u0627\u062A\u064A\u0646:30,\u0627\u0631\u0628\u0639\u064A\u0646:40,\u062E\u0645\u0633\u064A\u0646:50,\u0633\u062A\u064A\u0646:60,\u0633\u0628\u0639\u064A\u0646:70,\u062B\u0645\u0627\u0646\u064A\u0646:80,\u062A\u0645\u0627\u0646\u064A\u0646:80,\u062A\u0633\u0639\u064A\u0646:90},kf={\u0627\u0644\u0641:1e3,\u0627\u0644\u0641\u064A\u0646:2e3},ZM=["one","two","three","four","five","six","seven","eight","nine"],Hf=i=>{let t=XM.find(e=>e[0].test(i));return t?t[1]:0};function KM(i){let t=i.split(" "),e=[],n=(r,a)=>a(r)?["",r]:/^[وبل]./.test(r)&&a(r.slice(1))?[r[0],r.slice(1)]:null,s=r=>{let a=t[r]||"";return a[0]==="\u0648"&&YM[a.slice(1)]||0};for(let r=0;r<t.length;r++){let a=n(t[r],Hf),o="",l=0;if(a){o=a[0],l=Hf(a[1]);let c=s(r+1);c&&(l+=c,r++)}else if((a=n(t[r],c=>kf[c]))&&!/\d$/.test(e[e.length-1]||"")){let c=t[r+1]||"",u=c[0]==="\u0648"?Hf(c.slice(1)):0;if(u){l=kf[a[1]]+u,o=a[0],r++;let f=s(r+1);f&&(l+=f,r++)}else(!c||/^(متر|م|م2|م²)$/.test(c))&&(l=kf[a[1]],o=a[0])}e.push(l?(o?o+" ":"")+l:t[r])}return e.join(" ").replace(/\b(one|two|three|four|five|six|seven|eight|nine) hundred(?: (?:and )?fifty)?/g,(r,a)=>(ZM.indexOf(a)+1)*100+(r.endsWith("fifty")?50:0))}function d0(i,t){let e=KM(qM(i)),n={text:e,want:[]};if(!e)return n;if(/^#?\d{3}$/.test(e))return n.id=e.replace("#",""),n;let s=e.match(/(?:قطعه|قطعة|رقم|plot|lot|no\.?|#)\s*(?:رقم)?\s*#?\s*(\d{3})(?!\s*(?:م\b|متر|m\b|m2|m²|sqm))/);s&&(n.idm=s[1]);let r=[];e=e.replace(/(\d+(?:\.\d+)?)\s*(?:الف|الاف|k\b|thousand)(\s*(?:دينار|jod|jd|د\.?ا))?/g,(h,d)=>(r.push(+d*1e3)," $ ")).replace(/(\d{5,7})\s*(?:دينار|jod|jd|د\.?ا)?/g,(h,d)=>(r.push(+d)," $ ")),r.length===2?(n.pmin=Math.min(...r),n.pmax=Math.max(...r)):r.length===1&&(/(اكثر من|فوق|over|above|more than)[^$]{0,14}\$/.test(e)?n.pmin=r[0]:n.pmax=r[0]*(/(حوالي|تقريبا|حدود|نحو|around|about)[^$]{0,14}\$/.test(e)?1.08:1)),e=e.replace(/(شارع|عرض)( عرضه| ب?عرض)? (عشرين|عشره|اثني عشر|اثنعش|اتنعش|اطنعش|اربعه عشر|اربعطعش|اربعتعش|سته عشر|ستطعش|ستتعش)(?= |$)/g,(h,d,p,x)=>d+" "+(x==="\u0639\u0634\u0631\u064A\u0646"?20:x==="\u0639\u0634\u0631\u0647"?10:/^ا[ثتط]/.test(x)?12:/^ار/.test(x)?14:16));let a=e.match(/(?:شارع|street|road)[^\d]{0,10}(\d{2})(?!\d)/);a&&(n.wide=+a[1],e=e.replace(a[0]," ")),/(قطعتين|متجاور|متلاصق|جنب بعض|two plots|next to each other|adjacent|side by side|2 plots)/.test(e)&&n.want.push("pair");let l="(\\d{3,4})",c=h=>e.match(new RegExp(h)),u;(u=c(`(?:\u0628\u064A\u0646|\u0645\u0646|between|from)?\\s*${l}\\s*(?:\u0645|\u0645\u062A\u0631|\u06452|\u0645\xB2|m2|m\xB2|sqm)?\\s*(?:\u0648|\u0627\u0644\u064A|\u0644|\u0644\u0640|-|\u2013|to|and)\\s*(?:\u0627\u0644)?${l}`))?(n.min=Math.min(+u[1],+u[2]),n.max=Math.max(+u[1],+u[2])):(u=c(`(?:\u0627\u0642\u0644 \u0645\u0646|\u062A\u062D\u062A|\u0645\u0627 \u062A\u0632\u064A\u062F \u0639\u0646|\u0644\u0627 \u062A\u0632\u064A\u062F \u0639\u0646|\u0627\u0635\u063A\u0631 \u0645\u0646|under|below|less than|up to|max|smaller than)\\s*${l}`))?n.max=+u[1]:(u=c(`(?:\u0627\u0643\u062B\u0631 \u0645\u0646|\u0627\u0643\u0628\u0631 \u0645\u0646|\u0641\u0648\u0642|\u0639\u0644\u064A \u0627\u0644\u0627\u0642\u0644|\u0644\u0627 \u062A\u0642\u0644 \u0639\u0646|\u0645\u0627 \u062A\u0642\u0644 \u0639\u0646|over|above|more than|at least|min|bigger than|larger than)\\s*${l}`))?n.min=+u[1]:!n.idm&&(u=c(`(?:^|[^\\d])${l}(?:[^\\d]|$)`))&&(n.near=+u[1]);let f=(h,...d)=>{f0(e,...d)&&n.want.push(h)};return f("corner","\u0632\u0627\u0648\u064A","\u0643\u0648\u0631\u0646\u0631","\u0631\u0643\u0646","corner"),f("two","\u0634\u0627\u0631\u0639\u064A\u0646","two streets","\u0648\u0627\u062C\u0647\u062A\u064A\u0646"),f("park","\u062D\u062F\u064A\u0642","\u0628\u0627\u0631\u0643","\u0627\u0644\u0639\u0627\u0628","\u0627\u0648\u0644\u0627\u062F","\u0627\u0637\u0641\u0627\u0644","park","playground","kids","garden near"),f("open","\u0627\u0637\u0644\u0627\u0644","\u0645\u0637\u0644","\u0645\u0646\u0638\u0631","\u0645\u0643\u0634\u0648\u0641","\u0645\u0641\u062A\u0648\u062D","view","open","overlook"),f("morning","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u062D","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D","\u0627\u0644\u0635\u0628\u062D","\u0635\u0628\u0627\u062D","\u0634\u0631\u0642\u064A","morning","sunrise","east"),f("evening","\u0627\u0644\u0639\u0635\u0631","\u063A\u0631\u0648\u0628","\u0627\u0644\u0645\u063A\u0631\u0628","\u063A\u0631\u0628\u064A","sunset","west","afternoon","evening"),f("sunny","\u0645\u0634\u0645\u0633","\u0634\u0645\u0633 \u0643\u062B\u064A\u0631","\u0634\u0645\u0633 \u0627\u0644\u0634\u062A\u0627","\u0634\u0645\u0633 \u0641\u064A \u0627\u0644\u0634\u062A\u0627","sunny","winter sun"),n.want.includes("morning")&&n.want.includes("sunny")&&n.want.splice(n.want.indexOf("sunny"),1),f("flat","\u0645\u0633\u062A\u0648\u064A","\u0645\u0633\u0637\u062D","\u0633\u0647\u0644\u0647 \u0627\u0644\u0628\u0646\u0627\u0621","flat","level"),f("wide","\u0634\u0627\u0631\u0639 \u0639\u0631\u064A\u0636","\u0634\u0627\u0631\u0639 \u0648\u0627\u0633\u0639","wide street","wide road"),f("reg","\u0645\u0646\u062A\u0638\u0645","\u0645\u0631\u0628\u0639","\u0645\u0633\u062A\u0637\u064A\u0644","regular","square","rectang"),f("film","\u0641\u064A\u062F\u064A\u0648","\u062F\u0631\u0648\u0646","video","drone"),f("proj","\u0645\u0634\u0631\u0648\u0639","\u0645\u0634\u0627\u0631\u064A\u0639","\u0627\u0633\u0643\u0627\u0646","\u0634\u0642\u0642","\u0639\u0645\u0627\u0631\u0647","\u0628\u0646\u0627\u064A\u0647","\u0641\u0644\u0644","\u0645\u0633\u062A\u062B\u0645\u0631","\u0627\u0633\u062A\u062B\u0645\u0627\u0631","project","apartment","building","invest","complex","semi-detached"),f("villa","\u0641\u064A\u0644\u0627","\u0644\u0644\u0627\u064A\u062C\u0627\u0631","\u0627\u064A\u062C\u0627\u0631","\u062C\u0627\u0647\u0632","villa","rent","ready house"),f("big","\u0643\u0628\u064A\u0631","\u0648\u0627\u0633\u0639","large","big","spacious"),f("small","\u0635\u063A\u064A\u0631","\u0627\u0631\u062E\u0635","\u0631\u062E\u064A\u0635","\u0627\u0642\u062A\u0635\u0627\u062F","small","cheap","lowest price","budget"),f("best","\u0627\u062D\u0633\u0646","\u0627\u0641\u0636\u0644","best"),n.want.includes("villa")&&n.want.includes("proj")&&!f0(e,"\u0641\u0644\u0644","\u0645\u0634\u0631\u0648\u0639","project")&&n.want.splice(n.want.indexOf("proj"),1),n.pmax&&(n.max=Math.min(n.max||1e9,n.pmax/t)),n.pmin&&(n.min=Math.max(n.min||0,n.pmin/t)),n.empty=!n.want.length&&!n.min&&!n.max&&!n.near&&!n.idm&&!n.wide,n}var $i=i=>Math.max(0,Math.min(1,i));function p0(i,t,e){let n=t.fr.filter(c=>c[3]),s=n.length>1&&Math.abs((n[0][1]-n[1][1]+540)%360-180)<150&&Math.abs((n[0][1]-n[1][1]+540)%360-180)>40,r=n.length>1&&!s,a=e.findIndex(c=>c.includes(i)),o=Math.max(0,...n.map(c=>Math.cos((c[1]-100)*Math.PI/180)*Math.min(1,c[0]/14))),l=Math.max(0,...n.map(c=>Math.cos((c[1]-260)*Math.PI/180)*Math.min(1,c[0]/14)));return{corner:s,two:r,g:a,east:o,west:l,wide:Math.max(0,...n.map(c=>c[3])),walk:t.wk,open:t.op,flat:t.dh<2.6,winter:t.sun[0],reg:t.sq>.96,film:!!t.vid,area:t.a||0}}function yh(i,t,e,n,s){let r=[];for(let a of t){let o=e[a],l=n[a],c=o.a||0,u=0,f=0,h=[];if(!c||i.min&&c<i.min*.995||i.max&&c>i.max*1.005)continue;if(i.near){let x=Math.abs(c-i.near)/i.near;if(x>.16)continue;u+=1-x/.16,f++}let d=(x,g,m)=>x<m?!1:(u+=x,f++,g&&h.push(g),!0),p=!0;for(let x of i.want){let g=!0;if(x==="corner"?g=d(l.corner?1:0,"corner",.5):x==="two"?g=d(l.two||l.corner?1:0,l.two?"two":"corner",.5):x==="park"?g=d($i(1.15-l.walk/900),"park",.28):x==="open"?g=d($i((l.open-20)/42),"open",.42):x==="morning"?g=d(l.east,"morning",.62):x==="evening"?g=d(l.west,"evening",.55):x==="sunny"?g=d($i((l.winter-6)/3.4),null,.7):x==="flat"?g=d($i((5.2-o.dh)/3.4),l.flat?"flat":null,.55):x==="wide"?g=d($i((l.wide-10)/8),["wide",l.wide],.45):x==="reg"?g=d($i((o.sq-.8)/.18),"reg",.6):x==="film"?g=d(l.film?1:0,"film",.5):x==="proj"?g=d(l.g>=0?1:0,["proj",l.g],.5):x==="pair"?g=d(o.nb.some(m=>e[m]&&e[m].st==="A")?1:0,null,.5):x==="big"?d($i((c-560)/340),null,0):x==="small"?d($i((900-c)/390),null,0):x==="best"&&d($i((l.open-20)/42)*.5+$i((l.winter-6)/3.4)*.5,null,0),!g){p=!1;break}}p&&(i.wide&&Math.abs(l.wide-i.wide)>.5&&!o.fr.some(x=>x[3]===i.wide)||(i.wide&&h.push(["wide",i.wide]),r.push({id:a,s:f?u/f:0,tags:h})))}return r.sort((a,o)=>o.s-a.s||e[a.id].a-e[o.id].a)}function m0(i,t,e,n,s){let r=["pair","film","reg","big","small","best","flat","wide","sunny","evening","morning","open","park","two","corner","proj"],a={...i,want:[...i.want]};for(let o=0;o<=r.length+2;o++){let l=yh(a,t,e,n,s);if(l.length)return l.slice(0,6);let c=r.find(f=>a.want.includes(f));if(c){a={...a,want:a.want.filter(f=>f!==c)};continue}if(a.wide){a={...a,wide:0};continue}let u=a.near||(a.max&&a.min?(a.min+a.max)/2:a.max||a.min);return u?t.filter(f=>e[f].a).sort((f,h)=>Math.abs(e[f].a-u)-Math.abs(e[h].a-u)).slice(0,4).map(f=>({id:f,s:0,tags:[]})):[]}return[]}var JM={wa:'<path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" /> <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />',phone:'<path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />',route:'<path d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4" /> <path d="M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5" />',share:'<path d="M8 9h-1a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-8a2 2 0 0 0 -2 -2h-1" /> <path d="M12 14v-11" /> <path d="M9 6l3 -3l3 3" />',heart:'<path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />',x:'<path d="M18 6l-12 12" /> <path d="M6 6l12 12" />',back:'<path d="M5 12l14 0" /> <path d="M13 18l6 -6" /> <path d="M13 6l6 6" />',eye:'<path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />',house:'<path d="M3 21l18 0" /> <path d="M4 21v-11l2.5 -4.5l5.5 -2.5l5.5 2.5l2.5 4.5v11" /> <path d="M10 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M9 21v-5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v5" />',play:'<path d="M7 4v16l13 -8l-13 -8" />',mic:'<path d="M9 5a3 3 0 0 1 3 -3a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3a3 3 0 0 1 -3 -3l0 -5" /> <path d="M5 10a7 7 0 0 0 14 0" /> <path d="M8 21l8 0" /> <path d="M12 17l0 4" />',search:'<path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /> <path d="M21 21l-6 -6" />',sun:'<path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /> <path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7" />',moon:'<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" />',fit:'<path d="M16 4l4 0l0 4" /> <path d="M14 10l6 -6" /> <path d="M8 20l-4 0l0 -4" /> <path d="M4 20l6 -6" /> <path d="M16 20l4 0l0 -4" /> <path d="M14 14l6 6" /> <path d="M8 4l-4 0l0 4" /> <path d="M4 4l6 6" />',ar:'<path d="M4 8v-2a2 2 0 0 1 2 -2h2" /> <path d="M4 16v2a2 2 0 0 0 2 2h2" /> <path d="M16 4h2a2 2 0 0 1 2 2v2" /> <path d="M16 20h2a2 2 0 0 0 2 -2v-2" /> <path d="M12 12.5l4 -2.5" /> <path d="M8 10l4 2.5v4.5l4 -2.5v-4.5l-4 -2.5l-4 2.5" /> <path d="M8 10v4.5l4 2.5" />',tv:'<path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -9" /> <path d="M16 3l-4 4l-4 -4" />',menu:'<path d="M4 6l16 0" /> <path d="M4 12l16 0" /> <path d="M4 18l16 0" />',dl:'<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" /> <path d="M7 11l5 5l5 -5" /> <path d="M12 4l0 12" />',check:'<path d="M5 12l5 5l10 -10" />',trash:'<path d="M4 7l16 0" /> <path d="M10 11l0 6" /> <path d="M14 11l0 6" /> <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" /> <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />',pin:'<path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" /> <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0" />',send:'<path d="M10 14l11 -11" /> <path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5" />',photo:'<path d="M15 8h.01" /> <path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12" /> <path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5" /> <path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3" />',walk:'<path d="M11 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M7 21l3 -4" /> <path d="M16 21l-2 -4l-3 -3l1 -6" /> <path d="M6 12l2 -3l4 -1l3 3l3 1" />',mount:'<path d="M3 20h18l-6.921 -14.612a2.3 2.3 0 0 0 -4.158 0l-6.921 14.612" /> <path d="M7.5 11l2 2.5l2.5 -2.5l2 3l2.5 -2" />',compass:'<path d="M8 16l2 -6l6 -2l-2 6l-6 2" /> <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" /> <path d="M12 3l0 2" /> <path d="M12 19l0 2" /> <path d="M3 12l2 0" /> <path d="M19 12l2 0" />',stairs:'<path d="M22 5h-5v5h-5v5h-5v5h-5" />',users:'<path d="M10 13a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M8 21v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1" /> <path d="M15 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M17 10h2a2 2 0 0 1 2 2v1" /> <path d="M5 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M3 13v-1a2 2 0 0 1 2 -2h2" />',clock:'<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" /> <path d="M12 7v5l3 3" />',stop:'<path d="M5 7a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -10" />',mail:'<path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" /> <path d="M3 7l9 6l9 -6" />',lang:'<path d="M9 6.371c0 4.418 -2.239 6.629 -5 6.629" /> <path d="M4 6.371h7" /> <path d="M5 9c0 2.144 2.252 3.908 6 4" /> <path d="M12 20l4 -9l4 9" /> <path d="M19.1 18h-6.2" /> <path d="M6.694 3l.793 .582" />',map:'<path d="M12 18.5l-3 -1.5l-6 3v-13l6 -3l6 3l6 -3v7.5" /> <path d="M9 4v13" /> <path d="M15 7v5.5" /> <path d="M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879" /> <path d="M19 18v.01" />',plus:'<path d="M12 5l0 14" /> <path d="M5 12l14 0" />',shield:'<path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3" /> <path d="M11 11a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M12 12l0 2.5" />',wifi:'<path d="M12 18l.01 0" /> <path d="M9.172 15.172a4 4 0 0 1 5.656 0" /> <path d="M6.343 12.343a8 8 0 0 1 11.314 0" /> <path d="M3.515 9.515c4.686 -4.687 12.284 -4.687 17 0" />',trees:'<path d="M16 5l3 3l-2 1l4 4l-3 1l4 4h-9" /> <path d="M15 21l0 -3" /> <path d="M8 13l-2 -2" /> <path d="M8 12l2 -2" /> <path d="M8 21v-13" /> <path d="M5.824 16a3 3 0 0 1 -2.743 -3.69a3 3 0 0 1 .304 -4.833a3 3 0 0 1 4.615 -3.707a3 3 0 0 1 4.614 3.707a3 3 0 0 1 .305 4.833a3 3 0 0 1 -2.919 3.695h-4l-.176 -.005" />',school:'<path d="M22 9l-10 -4l-10 4l10 4l10 -4v6" /> <path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4" />',car:'<path d="M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" />',store:'<path d="M3 21l18 0" /> <path d="M3 7v1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4" /> <path d="M5 21l0 -10.15" /> <path d="M19 21l0 -10.15" /> <path d="M9 21v-4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v4" />',corner:'<path d="M4 20v-15a1 1 0 0 1 1 -1h15" />',up:'<path d="M6 15l6 -6l6 6" />',film:'<path d="M15 10l4.553 -2.276a1 1 0 0 1 1.447 .894v6.764a1 1 0 0 1 -1.447 .894l-4.553 -2.276v-4" /> <path d="M3 8a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8" />',device:'<path d="M3 8a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -8" /> <path d="M20 11v2" /> <path d="M7 12h-.01" />',link:'<path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" /> <path d="M11 13l9 -9" /> <path d="M15 4h5v5" />',road:'<path d="M4 19l4 -14" /> <path d="M16 5l4 14" /> <path d="M12 8v-2" /> <path d="M12 13v-2" /> <path d="M12 18v-2" />',list:'<path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />',drone:'<path d="M10 10h4v4h-4l0 -4" /> <path d="M10 10l-3.5 -3.5" /> <path d="M9.96 6a3.5 3.5 0 1 0 -3.96 3.96" /> <path d="M14 10l3.5 -3.5" /> <path d="M18 9.96a3.5 3.5 0 1 0 -3.96 -3.96" /> <path d="M14 14l3.5 3.5" /> <path d="M14.04 18a3.5 3.5 0 1 0 3.96 -3.96" /> <path d="M10 14l-3.5 3.5" /> <path d="M6 14.04a3.5 3.5 0 1 0 3.96 3.96" />',sat:'<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" /> <path d="M3.6 9h16.8" /> <path d="M3.6 15h16.8" /> <path d="M11.5 3a17 17 0 0 0 0 18" /> <path d="M12.5 3a17 17 0 0 1 0 18" />',cube:'<path d="M21 16.008v-8.018a1.98 1.98 0 0 0 -1 -1.717l-7 -4.008a2.016 2.016 0 0 0 -2 0l-7 4.008c-.619 .355 -1 1.01 -1 1.718v8.018c0 .709 .381 1.363 1 1.717l7 4.008a2.016 2.016 0 0 0 2 0l7 -4.008c.619 -.355 1 -1.01 1 -1.718" /> <path d="M12 22v-10" /> <path d="M12 12l8.73 -5.04" /> <path d="M3.27 6.96l8.73 5.04" />',pause:'<path d="M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" /> <path d="M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" />',cam:'<path d="M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2" /> <path d="M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />'},qt=(i,t="")=>`<svg class="ic ${t}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${JM[i]||""}</svg>`;var rr=(i=>(i[i.Border=-1]="Border",i[i.Data=0]="Data",i[i.Function=1]="Function",i[i.Position=2]="Position",i[i.Timing=3]="Timing",i[i.Alignment=4]="Alignment",i))(rr||{}),jM=[0,1],v0=[1,0],x0=[2,3],_0=[3,2],QM={L:jM,M:v0,Q:x0,H:_0},tb=/^\d*$/,eb=/^[A-Z0-9 $%*+./:-]*$/,Gf="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",qf=1,Xf=40,g0=3,nb=3,Mh=40,ib=10,y0=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],M0=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Vf=class{constructor(t,e,n,s){Sa(this,"size");Sa(this,"mask");Sa(this,"modules",[]);Sa(this,"types",[]);if(this.version=t,this.ecc=e,t<qf||t>Xf)throw new RangeError("Version value out of range");if(s<-1||s>7)throw new RangeError("Mask value out of range");this.size=t*4+17;let r=Array.from({length:this.size}).fill(!1);for(let o=0;o<this.size;o++)this.modules.push(r.slice()),this.types.push(r.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),s===-1){let o=1e9;for(let l=0;l<8;l++){this.applyMask(l),this.drawFormatBits(l);let c=this.getPenaltyScore();c<o&&(s=l,o=c),this.applyMask(l)}}this.mask=s,this.applyMask(s),this.drawFormatBits(s)}getModule(t,e){return t>=0&&t<this.size&&e>=0&&e<this.size&&this.modules[e][t]}drawFunctionPatterns(){for(let n=0;n<this.size;n++)this.setFunctionModule(6,n,n%2===0,rr.Timing),this.setFunctionModule(n,6,n%2===0,rr.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let t=this.getAlignmentPatternPositions(),e=t.length;for(let n=0;n<e;n++)for(let s=0;s<e;s++)n===0&&s===0||n===0&&s===e-1||n===e-1&&s===0||this.drawAlignmentPattern(t[n],t[s]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(t){let e=this.ecc[1]<<3|t,n=e;for(let r=0;r<10;r++)n=n<<1^(n>>>9)*1335;let s=(e<<10|n)^21522;for(let r=0;r<=5;r++)this.setFunctionModule(8,r,fs(s,r));this.setFunctionModule(8,7,fs(s,6)),this.setFunctionModule(8,8,fs(s,7)),this.setFunctionModule(7,8,fs(s,8));for(let r=9;r<15;r++)this.setFunctionModule(14-r,8,fs(s,r));for(let r=0;r<8;r++)this.setFunctionModule(this.size-1-r,8,fs(s,r));for(let r=8;r<15;r++)this.setFunctionModule(8,this.size-15+r,fs(s,r));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let t=this.version;for(let n=0;n<12;n++)t=t<<1^(t>>>11)*7973;let e=this.version<<12|t;for(let n=0;n<18;n++){let s=fs(e,n),r=this.size-11+n%3,a=Math.floor(n/3);this.setFunctionModule(r,a,s),this.setFunctionModule(a,r,s)}}drawFinderPattern(t,e){for(let n=-4;n<=4;n++)for(let s=-4;s<=4;s++){let r=Math.max(Math.abs(s),Math.abs(n)),a=t+s,o=e+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,r!==2&&r!==4,rr.Position)}}drawAlignmentPattern(t,e){for(let n=-2;n<=2;n++)for(let s=-2;s<=2;s++)this.setFunctionModule(t+s,e+n,Math.max(Math.abs(s),Math.abs(n))!==1,rr.Alignment)}setFunctionModule(t,e,n,s=rr.Function){this.modules[e][t]=n,this.types[e][t]=s}addEccAndInterleave(t){let e=this.version,n=this.ecc;if(t.length!==bh(e,n))throw new RangeError("Invalid argument");let s=M0[n[0]][e],r=y0[n[0]][e],a=Math.floor(Wf(e)/8),o=s-a%s,l=Math.floor(a/s),c=[],u=fb(r);for(let h=0,d=0;h<s;h++){let p=t.slice(d,d+l-r+(h<o?0:1));d+=p.length;let x=db(p,u);h<o&&p.push(0),c.push(p.concat(x))}let f=[];for(let h=0;h<c[0].length;h++)c.forEach((d,p)=>{(h!==l-r||p>=o)&&f.push(d[h])});return f}drawCodewords(t){if(t.length!==Math.floor(Wf(this.version)/8))throw new RangeError("Invalid argument");let e=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let s=0;s<this.size;s++)for(let r=0;r<2;r++){let a=n-r,l=(n+1&2)===0?this.size-1-s:s;!this.types[l][a]&&e<t.length*8&&(this.modules[l][a]=fs(t[e>>>3],7-(e&7)),e++)}}}applyMask(t){if(t<0||t>7)throw new RangeError("Mask value out of range");for(let e=0;e<this.size;e++)for(let n=0;n<this.size;n++){let s;switch(t){case 0:s=(n+e)%2===0;break;case 1:s=e%2===0;break;case 2:s=n%3===0;break;case 3:s=(n+e)%3===0;break;case 4:s=(Math.floor(n/3)+Math.floor(e/2))%2===0;break;case 5:s=n*e%2+n*e%3===0;break;case 6:s=(n*e%2+n*e%3)%2===0;break;case 7:s=((n+e)%2+n*e%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[e][n]&&s&&(this.modules[e][n]=!this.modules[e][n])}}getPenaltyScore(){let t=0;for(let r=0;r<this.size;r++){let a=!1,o=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[r][c]===a?(o++,o===5?t+=g0:o>5&&t++):(this.finderPenaltyAddHistory(o,l),a||(t+=this.finderPenaltyCountPatterns(l)*Mh),a=this.modules[r][c],o=1);t+=this.finderPenaltyTerminateAndCount(a,o,l)*Mh}for(let r=0;r<this.size;r++){let a=!1,o=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[c][r]===a?(o++,o===5?t+=g0:o>5&&t++):(this.finderPenaltyAddHistory(o,l),a||(t+=this.finderPenaltyCountPatterns(l)*Mh),a=this.modules[c][r],o=1);t+=this.finderPenaltyTerminateAndCount(a,o,l)*Mh}for(let r=0;r<this.size-1;r++)for(let a=0;a<this.size-1;a++){let o=this.modules[r][a];o===this.modules[r][a+1]&&o===this.modules[r+1][a]&&o===this.modules[r+1][a+1]&&(t+=nb)}let e=0;for(let r of this.modules)e=r.reduce((a,o)=>a+(o?1:0),e);let n=this.size*this.size,s=Math.ceil(Math.abs(e*20-n*10)/n)-1;return t+=s*ib,t}getAlignmentPatternPositions(){if(this.version===1)return[];{let t=Math.floor(this.version/7)+2,e=this.version===32?26:Math.ceil((this.version*4+4)/(t*2-2))*2,n=[6];for(let s=this.size-7;n.length<t;s-=e)n.splice(1,0,s);return n}}finderPenaltyCountPatterns(t){let e=t[1],n=e>0&&t[2]===e&&t[3]===e*3&&t[4]===e&&t[5]===e;return(n&&t[0]>=e*4&&t[6]>=e?1:0)+(n&&t[6]>=e*4&&t[0]>=e?1:0)}finderPenaltyTerminateAndCount(t,e,n){return t&&(this.finderPenaltyAddHistory(e,n),e=0),e+=this.size,this.finderPenaltyAddHistory(e,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(t,e){e[0]===0&&(t+=this.size),e.pop(),e.unshift(t)}};function ds(i,t,e){if(t<0||t>31||i>>>t)throw new RangeError("Value out of range");for(let n=t-1;n>=0;n--)e.push(i>>>n&1)}function fs(i,t){return(i>>>t&1)!==0}var Ro=class{constructor(t,e,n){if(this.mode=t,this.numChars=e,this.bitData=n,e<0)throw new RangeError("Invalid argument");this.bitData=n.slice()}getData(){return this.bitData.slice()}},sb=[1,10,12,14],rb=[2,9,11,13],ab=[4,8,16,16];function b0(i,t){return i[Math.floor((t+7)/17)+1]}function S0(i){let t=[];for(let e of i)ds(e,8,t);return new Ro(ab,i.length,t)}function ob(i){if(!w0(i))throw new RangeError("String contains non-numeric characters");let t=[];for(let e=0;e<i.length;){let n=Math.min(i.length-e,3);ds(Number.parseInt(i.substring(e,e+n),10),n*3+1,t),e+=n}return new Ro(sb,i.length,t)}function lb(i){if(!E0(i))throw new RangeError("String contains unencodable characters in alphanumeric mode");let t=[],e;for(e=0;e+2<=i.length;e+=2){let n=Gf.indexOf(i.charAt(e))*45;n+=Gf.indexOf(i.charAt(e+1)),ds(n,11,t)}return e<i.length&&ds(Gf.indexOf(i.charAt(e)),6,t),new Ro(rb,i.length,t)}function cb(i){return i===""?[]:w0(i)?[ob(i)]:E0(i)?[lb(i)]:[S0(ub(i))]}function w0(i){return tb.test(i)}function E0(i){return eb.test(i)}function hb(i,t){let e=0;for(let n of i){let s=b0(n.mode,t);if(n.numChars>=1<<s)return Number.POSITIVE_INFINITY;e+=4+s+n.bitData.length}return e}function ub(i){i=encodeURI(i);let t=[];for(let e=0;e<i.length;e++)i.charAt(e)!=="%"?t.push(i.charCodeAt(e)):(t.push(Number.parseInt(i.substring(e+1,e+3),16)),e+=2);return t}function Wf(i){if(i<qf||i>Xf)throw new RangeError("Version number out of range");let t=(16*i+128)*i+64;if(i>=2){let e=Math.floor(i/7)+2;t-=(25*e-10)*e-55,i>=7&&(t-=36)}return t}function bh(i,t){return Math.floor(Wf(i)/8)-y0[t[0]][i]*M0[t[0]][i]}function fb(i){if(i<1||i>255)throw new RangeError("Degree out of range");let t=[];for(let n=0;n<i-1;n++)t.push(0);t.push(1);let e=1;for(let n=0;n<i;n++){for(let s=0;s<t.length;s++)t[s]=$f(t[s],e),s+1<t.length&&(t[s]^=t[s+1]);e=$f(e,2)}return t}function db(i,t){let e=t.map(n=>0);for(let n of i){let s=n^e.shift();e.push(0),t.forEach((r,a)=>e[a]^=$f(r,s))}return e}function $f(i,t){if(i>>>8||t>>>8)throw new RangeError("Byte out of range");let e=0;for(let n=7;n>=0;n--)e=e<<1^(e>>>7)*285,e^=(t>>>n&1)*i;return e}function pb(i,t,e=1,n=40,s=-1,r=!0){if(!(qf<=e&&e<=n&&n<=Xf)||s<-1||s>7)throw new RangeError("Invalid value");let a,o;for(a=e;;a++){let f=bh(a,t)*8,h=hb(i,a);if(h<=f){o=h;break}if(a>=n)throw new RangeError("Data too long")}for(let f of[v0,x0,_0])r&&o<=bh(a,f)*8&&(t=f);let l=[];for(let f of i){ds(f.mode[0],4,l),ds(f.numChars,b0(f.mode,a),l);for(let h of f.getData())l.push(h)}let c=bh(a,t)*8;ds(0,Math.min(4,c-l.length),l),ds(0,(8-l.length%8)%8,l);for(let f=236;l.length<c;f^=253)ds(f,8,l);let u=Array.from({length:Math.ceil(l.length/8)},()=>0);return l.forEach((f,h)=>u[h>>>3]|=f<<7-(h&7)),new Vf(a,t,u,s)}function Yf(i,t){let{ecc:e="L",boostEcc:n=!1,minVersion:s=1,maxVersion:r=40,maskPattern:a=-1,border:o=1}=t||{},l=typeof i=="string"?cb(i):Array.isArray(i)?[S0(i)]:void 0;if(!l)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof i}`);let c=pb(l,QM[e],s,r,a,n),u=mb({version:c.version,maskPattern:c.mask,size:c.size,data:c.modules,types:c.types},o);return t?.invert&&(u.data=u.data.map(f=>f.map(h=>!h))),t?.onEncoded?.(u),u}function mb(i,t=1){if(!t)return i;let{size:e}=i,n=e+t*2;i.size=n,i.data.forEach(r=>{for(let a=0;a<t;a++)r.unshift(!1),r.push(!1)});for(let r=0;r<t;r++)i.data.unshift(Array.from({length:n},a=>!1)),i.data.push(Array.from({length:n},a=>!1));let s=rr.Border;i.types.forEach(r=>{for(let a=0;a<t;a++)r.unshift(s),r.push(s)});for(let r=0;r<t;r++)i.types.unshift(Array.from({length:n},a=>s)),i.types.push(Array.from({length:n},a=>s));return i}var T0=[.825,-.565],A0=[-.565,-.825],qi=(i,t)=>[i*T0[0]+t*T0[1],-(i*A0[0]+t*A0[1])],ve=i=>i.toFixed(1);function R0(i){let t=[];for(let f=0;f<i.r.length;f+=2)t.push(qi(i.r[f],i.r[f+1]));let e=t.map(f=>f[0]),n=t.map(f=>f[1]),s=Math.min(...e),r=Math.max(...e),a=Math.min(...n),o=Math.max(...n),l=Math.max(r-s,o-a,34)*1.12,c=(s+r)/2,u=(a+o)/2;return`<svg class="sh" viewBox="${ve(c-l/2)} ${ve(u-l/2)} ${ve(l)} ${ve(l)}" aria-hidden="true"><path d="M${t.map(f=>ve(f[0])+" "+ve(f[1])).join("L")}Z"/></svg>`}function Zf(i,t,e){let n=[];for(let b=0;b<i.r.length;b+=2)n.push(qi(i.r[b],i.r[b+1]));let s=qi(...i.c),r=Math.max(...n.map(b=>Math.hypot(b[0]-s[0],b[1]-s[1]))),a=r+10.5,o=(a+5)*2,l=(a+6.5)*2,c=s[0],u=s[1],f=Math.max(2.7,o/25),h=b=>ve(b[0]-c),d=b=>ve(b[1]-u),p="",x=e===1?[2026,6,21]:[2026,12,21],[g,m]=ea(...x),_=Vi(...x,g).az,M=Vi(...x,m).az,y=b=>[Math.sin(b*Math.PI/180)*a,-Math.cos(b*Math.PI/180)*a],S=y(_),w=y(M);p+=`<circle r="${ve(a)}" fill="none" stroke="var(--ha)" stroke-width=".5"/><path d="M${ve(S[0])} ${ve(S[1])}A${ve(a)} ${ve(a)} 0 ${M-_>180?1:0} 1 ${ve(w[0])} ${ve(w[1])}" fill="none" stroke="var(--go)" stroke-width="1.1"/>`;for(let[b,P]of[[S,t.rise],[w,t.set]]){let A=b[0]<0;p+=`<circle cx="${ve(b[0])}" cy="${ve(b[1])}" r="1.9" fill="var(--go)"/><text x="${ve(b[0]+(A?3:-3))}" y="${ve(b[1]+(b[1]>0?-3:5.4))}" font-size="${ve(f*.8)}" text-anchor="${A?"start":"end"}" style="fill:var(--go)" direction="ltr">${P}</text>`}p+=`<path d="M${n.map(b=>h(b)+" "+d(b)).join("L")}Z" fill="var(--bg)" stroke="var(--ln)" stroke-width=".9"/>`;for(let b of i.fr){if(!b[3])continue;let P=qi(b[6],b[7]),A,I,C=-P[1],L=P[0],U=null;for(let B of i.s||[]){let F=[B[7]-B[5],B[8]-B[6]],q=Math.hypot(...F)||1,W=Math.abs((F[0]*b[6]+F[1]*b[7])/q),Z=Math.abs((B[2]-b[4])*b[6]+(B[3]-b[5])*b[7]);W<.35&&Z<3.5&&(!U||q>U.l)&&(U={l:q,a:qi(B[5],B[6]),b:qi(B[7],B[8])})}if(U)A=(U.a[0]+U.b[0])/2-c,I=(U.a[1]+U.b[1])/2-u,p+=`<path d="M${h(U.a)} ${d(U.a)}L${h(U.b)} ${d(U.b)}" stroke="var(--ln)" stroke-width="2.4"/>`;else{let B=qi(b[4],b[5]);A=B[0]-c,I=B[1]-u}let k=Math.atan2(L,C)*180/Math.PI;k>90&&(k-=180),k<-90&&(k+=180),p+=`<text transform="translate(${ve(A+P[0]*6)} ${ve(I+P[1]*6)}) rotate(${ve(k)})" text-anchor="middle" dominant-baseline="central" font-size="${ve(f)}" font-weight="600">${t.street(b[3])}</text>`}let v=!1;for(let b of i.s||[]){let P=qi(b[2],b[3]),A=qi(b[5],b[6]),I=qi(b[7],b[8]),C=-(I[1]-A[1]),L=I[0]-A[0],U=Math.hypot(C,L)||1;C/=U,L/=U;let k=P[0]-c,B=P[1]-u;k*C+B*L>0&&(C=-C,L=-L);let F=Math.atan2(I[1]-A[1],I[0]-A[0])*180/Math.PI;F>90&&(F-=180),F<-90&&(F+=180),b[1]||(v=!0),p+=`<text transform="translate(${ve(k+C*3.3)} ${ve(B+L*3.3)}) rotate(${ve(F)})" text-anchor="middle" dominant-baseline="central" font-size="${ve(U<8?f*.8:f*.94)}" direction="ltr">${b[1]?b[0]:"\u2248"+b[0].toFixed(1)}</text>`}return p+=`<g transform="translate(0 ${ve(-a)})"><path d="M0 -4.6L2 -.2L0 -1.2L-2 -.2Z" fill="var(--fg)"/><text y="${ve(f*.95)}" text-anchor="middle" font-size="${ve(f*.8)}">${t.north}</text></g>`,{svg:`<svg viewBox="${ve(-o/2)} ${ve(-l/2)} ${ve(o)} ${ve(l)}" role="img" aria-label="${t.shape}">${p}</svg>`,ap:v}}function Kf(i){return`<div class="bars">${i.map(t=>`<i class="${t<3?"z":""}" style="height:${Math.max(3,t)}%"></i>`).join("")}</div><div class="bx">${i.map((t,e)=>`<span class="num">${e%3===1?e+5:""}</span>`).join("")}</div>`}function Jf(i,t="qr"){let e=Yf(i,{ecc:"M",border:0}),n=e.size,s="";for(let r=0;r<n;r++)for(let a=0;a<n;a++)e.data[r][a]&&(s+=`M${a} ${r}h1v1h-1z`);return`<svg class="${t}" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR"><path d="${s}" fill="#10261b"/></svg>`}function C0(i,t,e,n,s){let r=Yf(t,{ecc:"M",border:0}),a=r.size,o=s/a;i.fillStyle="#fff",i.fillRect(e-14,n-14,s+28,s+28),i.fillStyle="#10261b";for(let l=0;l<a;l++)for(let c=0;c<a;c++)r.data[l][c]&&i.fillRect(e+c*o,n+l*o,o+.4,o+.4)}var ci=4,Ds=21.5;function P0(i,t,e,n,s=400,r=58){let a=p=>{let x=(p-ci)/(Ds-ci);return(n?1-x:x)*s},o=p=>r*.72-p/90*r*.72-(p<0?p*0:0),l=[];for(let p=ci;p<=Ds+.01;p+=.25){let x=Vi(i,t,e,p).alt;l.push([a(p),Math.min(r-3,r*.74-Math.max(x,-26)*(x>0?r*.62/84:r*.24/26))])}let[c,u]=ea(i,t,e),f=r*.74,h=l.map(p=>ve(p[0])+" "+ve(p[1])).join("L"),d="u"+Math.round(c*1e3);return{svg:`<svg viewBox="0 0 ${s} ${r}" preserveAspectRatio="none"><defs><clipPath id="${d}"><rect x="0" y="0" width="${s}" height="${f}"/></clipPath></defs><g clip-path="url(#${d})"><path d="M${h}L${l[l.length-1][0]} ${f}L${l[0][0]} ${f}Z" fill="var(--go)" opacity=".20"/></g><path d="M0 ${ve(f)}H${s}" stroke="var(--ha)" stroke-width="1" vector-effect="non-scaling-stroke"/><path d="M${h}" fill="none" stroke="var(--go)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`,at:p=>{let x=Vi(i,t,e,p).alt;return[n?1-(p-ci)/(Ds-ci):(p-ci)/(Ds-ci),Math.min(r-3,r*.74-Math.max(x,-26)*(x>0?r*.62/84:r*.24/26))/r]},r:c,s:u}}var{min:gb,max:jf,abs:Co,ceil:vb,hypot:xb}=Math,Po=2048,_b=()=>{let i=null,t=null,e=null,n=null,s=new Uint32Array(65536),r=new Map,a=async l=>{if(typeof DecompressionStream>"u")return null;let c=new Response(new Blob([l]).stream().pipeThrough(new DecompressionStream("deflate-raw")));return new Uint8Array(await c.arrayBuffer())},o=(l,c,u,f,h)=>{let d=new Uint32Array(h*2048*4),p=new Float32Array(c*3),x=tt=>l.subarray(tt*c,(tt+1)*c),[g,m,_,M,y,S,w,v,b,P,A,I,C,L,U,k,B]=Array.from({length:17},(tt,xt)=>x(xt)),F=f/65535,q=0,W=0,Z=0,st=0,ft=0,Ot=0,J=tt=>tt&1?-(tt+1>>1):tt>>1;for(let tt=0;tt<c;tt++){q=q+J(g[tt]|m[tt]<<8)&65535,W=W+J(_[tt]|M[tt]<<8)&65535,Z=Z+J(y[tt]|S[tt]<<8)&65535,st=st+J(L[tt])&255,ft=ft+J(U[tt])&255,Ot=Ot+J(k[tt])&255;let xt=C[tt],Lt=P[tt]|(xt>>2&1)<<8,dt=A[tt]|(xt>>3&1)<<8,$t=I[tt]|(xt>>4&1)<<8,Me=4*tt,Dt=3*tt;d[Me]=q|W<<16,d[Me+1]=(Z|w[tt]<<16|v[tt]<<23|(xt&3)<<30)>>>0,d[Me+2]=(ft+st&255|st<<8|(Ot+st&255)<<16|B[tt]<<24|(Lt&3)<<30)>>>0,d[Me+3]=(Lt>>2|dt<<7|$t<<16|b[tt]<<25)>>>0,p[Dt]=u[0]+q*F,p[Dt+1]=u[1]+W*F,p[Dt+2]=u[2]+Z*F}return{d,p}};onmessage=async l=>{let c=l.data;if(c.t==="init")n=l.ports[0],c.cap&&(i=new Float32Array(c.cap*3),t=new Float32Array(c.cap),e=new Uint32Array(t.buffer),n.onmessage=u=>{let f=u.data;i.set(f.p,f.b*3),postMessage({t:"pos",k:f.k})});else if(c.t==="get")try{let u=c.b;if(!u){let h=await fetch(c.u);if(!h.ok)throw 0;u=await h.arrayBuffer()}let f=c.raw?new Uint8Array(u):await a(u);if(!f){postMessage({t:"help",k:c.k,b:u},[u]);return}r.set(c.k,f),postMessage({t:"here",k:c.k})}catch{postMessage({t:"bad",k:c.k})}else if(c.t==="put"){let u=r.get(c.k);if(r.delete(c.k),!u||!c.n)return;let f=o(u,c.n,c.o,c.e,c.rows);n.postMessage({k:c.k,b:c.base,p:f.p},[f.p.buffer]),postMessage({t:"data",k:c.k,d:f.d},[f.d.buffer])}else if(c.t==="sort"){let{r:u,d:f,id:h,c:d}=c,[p,x,g]=f,m=0;for(let S=0;S<u.length;S+=2)m+=u[S+1];let _=c.buf&&c.buf.byteLength>=m*4?new Uint32Array(c.buf):new Uint32Array(m+(m>>3)+1024);s.fill(0);let M=0;for(let S=0;S<u.length;S+=2){let w=3*(u[S]+u[S+1]);for(let v=3*u[S];v<w;v+=3)t[M++]=i[v]*p+i[v+1]*x+i[v+2]*g-d}for(let S=0;S<m;S++){let w=(e[S]>>>11)-520192;w=t[S]<=1||w<0?0:w>65535?65535:w,e[S]=65535-w,s[65535-w]++}let y=0;for(let S=0;S<65536;S++){let w=s[S];s[S]=y,y+=w}M=0;for(let S=0;S<u.length;S+=2){let w=u[S]+u[S+1];for(let v=u[S];v<w;v++)_[s[e[M++]]++]=v}postMessage({t:"order",id:h,n:m,o:_.buffer},[_.buffer])}}},yb=`#version 300 es
precision highp float;precision highp int;precision highp usampler2D;precision highp sampler2D;
uniform usampler2D uD;uniform sampler2D uB;uniform mat4 uV,uP;uniform vec2 uF,uS;layout(location=0) in uint aI;out vec2 vq;flat out mediump vec4 vc;
void main(){vec2 k=vec2(float(gl_VertexID&1)*2.-1.,float(gl_VertexID>>1)*2.-1.);ivec2 t=ivec2(int(aI&2047u),int(aI>>11));uvec4 d=texelFetch(uD,t,0);vec4 b=texelFetch(uB,ivec2(0,t.y),0);gl_Position=vec4(0.,0.,2.,1.);
 float al=float((d.z>>24)&63u)/63.*texelFetch(uB,ivec2(1,t.y),0).x;if(al<.012)return;
 vec3 p=b.xyz+vec3(float(d.x&65535u),float(d.x>>16),float(d.y&65535u))*b.w;vec4 c=uV*vec4(p,1.);if(c.z>-.8)return;vec4 q=uP*c;if(abs(q.x)>q.w*1.2||abs(q.y)>q.w*1.2)return;
 vec3 s=exp(${(-4.6).toFixed(3)}+vec3(float((d.y>>16)&127u),float((d.y>>23)&127u),float(d.w>>25))*${(9.1/127).toFixed(6)});
 int j=int(d.y>>30);vec3 e=(vec3(float((d.z>>30)|((d.w&127u)<<2)),float((d.w>>7)&511u),float((d.w>>16)&511u))/511.*2.-1.)*.70710678;float m=sqrt(max(0.,1.-dot(e,e)));vec4 r=j==0?vec4(m,e):j==1?vec4(e.x,m,e.yz):j==2?vec4(e.xy,m,e.z):vec4(e,m);
 float x=r.x,y=r.y,z=r.z,w=r.w;mat3 R=mat3(1.-2.*(y*y+z*z),2.*(x*y+w*z),2.*(x*z-w*y),2.*(x*y-w*z),1.-2.*(x*x+z*z),2.*(y*z+w*x),2.*(x*z+w*y),2.*(y*z-w*x),1.-2.*(x*x+y*y)),M=mat3(uV)*R;M[0]*=s.x;M[1]*=s.y;M[2]*=s.z;
 float iz=-1./c.z;vec3 r2=vec3(M[0].z,M[1].z,M[2].z),B0=uF.x*iz*(vec3(M[0].x,M[1].x,M[2].x)+c.x*iz*r2),B1=uF.y*iz*(vec3(M[0].y,M[1].y,M[2].y)+c.y*iz*r2);
 float a=dot(B0,B0)+.22,f=dot(B0,B1),h=dot(B1,B1)+.22,o=.5*(a+h),u=sqrt(max(1e-9,.25*(a-h)*(a-h)+f*f)),l1=o+u,l2=max(.05,o-u);vec2 v=abs(f)<1e-5?(a>=h?vec2(1.,0.):vec2(0.,1.)):normalize(vec2(f,l1-a));
 float g=sqrt(min(8.,2.*log(al*170.)));vq=k*g;vec2 px=k.x*min(sqrt(l1)*g,900.)*v+k.y*min(sqrt(l2)*g,900.)*vec2(-v.y,v.x);
 vc=vec4(vec3(float(d.z&255u),float((d.z>>8)&255u),float((d.z>>16)&255u))/255.,al);gl_Position=vec4(q.xy/q.w+px/uS*2.,0.,1.);}`,Mb=`#version 300 es
precision mediump float;in vec2 vq;flat in vec4 vc;out vec4 o;void main(){float a=vc.a*exp(-.5*dot(vq,vq));o=vec4(vc.rgb*a,a);}`,bb=`#version 300 es
precision highp float;uniform mat4 uI;out vec3 d;void main(){vec2 p=vec2(float(gl_VertexID==1)*4.-1.,float(gl_VertexID==2)*4.-1.);vec4 a=uI*vec4(p,1.,1.);d=a.xyz;gl_Position=vec4(p,1.,1.);}`,Sb=`#version 300 es
precision highp float;in vec3 d;out vec4 o;void main(){float e=normalize(d).y;vec3 c=mix(vec3(.880,.905,.925),vec3(.690,.775,.870),smoothstep(-.01,.50,e));o=vec4(c+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/255.,1.);}`,aa=(i,t,e)=>{let n=(l,c)=>{let u=i.createShader(l);return i.shaderSource(u,c),i.compileShader(u),u},s=i.createProgram(),r=n(i.VERTEX_SHADER,t),a=n(i.FRAGMENT_SHADER,e);if(i.attachShader(s,r),i.attachShader(s,a),i.linkProgram(s),!i.getProgramParameter(s,i.LINK_STATUS))throw Error((i.getShaderInfoLog(r)||"")+(i.getShaderInfoLog(a)||"")+i.getProgramInfoLog(s));let o={};for(let l=i.getProgramParameter(s,i.ACTIVE_UNIFORMS);l--;){let c=i.getActiveUniform(s,l).name;o[c]=i.getUniformLocation(s,c)}return{p:s,u:o}},Sh=class{constructor(t,{mob:e=!1,changed:n}){this.W=t,this.mob=e,this.changed=n,this.gl=t.r.getContext(),this.ready=!1,this.busy=0,this.up=[],this.tick=0,this.ver=0,this.max=e?62e4:3e6,this.r1=e?2.5:1.15,this.r2=e?3.4:2.8,this.full=0,this.buf=[],this.cb=new Map,this.id=0,this.bk=0,this.goal=0,this.ids=[],this.hid=null;let s=URL.createObjectURL(new Blob(["("+_b.toString()+")()"],{type:"text/javascript"}));this.wu=new Worker(s),this.ws=new Worker(s),this.wu.onmessage=this.ws.onmessage=r=>this.msg(r.data)}async load(t,e,n=()=>{}){this.base=t;let s;this.known=new Promise(f=>{s=f});let r=this.J=await fetch(t+"gs.json"+e).then(f=>{if(!f.ok)throw Error("no scene");return f.json()});this.v="?v="+r.v;let a=this.gl,o=this.rows=gb(a.getParameter(a.MAX_TEXTURE_SIZE),this.mob?800:2432),l=new MessageChannel;this.wu.postMessage({t:"init"},[l.port1]),this.ws.postMessage({t:"init",cap:o*Po},[l.port2]),this.fr=[[0,o]];let c=(f,h)=>({k:h,f:f.f,n:f.n,o:f.o,e:f.e,st:0,use:1e9,t:f.t.map(d=>({k:d[0],s:d[1],n:d[2],g:d[5],...this.box(d[0],d[3],d[4],f.s?f:r)}))});this.Z=r.z.map((f,h)=>c(f,"z"+h)),this.C=!this.mob&&r.a&&r.a[1]?c(r.a[1],"c0"):null,this.M=new Map,this.T=new Map,this.H=new Map,this.N=new Map;for(let[f,h,d]of[[r.d,"s",this.T],[r.m,"m",this.M]])for(let[p,x,g,m,_]of f)/_9\d\d$/.test(p)||d.set(p,{k:h+p,q:p,f:h+p,n:x,g:_,...this.box(p,g,m,r),o:[r.x0+p.split("_")[0]*r.s,g,r.z0+p.split("_")[1]*r.s],e:r.s,st:0,use:0});if(r.b){this.hb={k:"b",f:r.b.f,n:r.b.n,o:r.b.o,e:r.b.e,st:0,use:1e9,h:1};for(let[f,h,d,p,x,g,m,_]of r.b.t){let M={q:f,id:f,o:d,e:p,cs:x,cn:g,x:d[0]+p/2,z:d[2]+p/2,y:(d[1]+m)/2,hx:p/2,hy:(m-d[1])/2,m:3,st:0,use:0,h:1};this.H.set(f,{...M,k:"h"+f,f:"h"+f,n:h}),_&&this.N.set(f,{...M,k:"n"+f,f:"n"+f,n:_})}}this.build(),s();let u=0;return await Promise.all(this.Z.map(f=>this.get(f).then(()=>n(++u/this.Z.length)))),this.ready=!0,this.ver++,this.C&&setTimeout(()=>this.get(this.C).catch(()=>{}),2500),this}box(t,e,n,s){let[r,a]=t.split("_").map(Number);return a>900&&(r++,a-=1e3),{x:s.x0+(r+.5)*s.s,y:(e+n)/2,z:s.z0+(a+.5)*s.s,hx:s.s/2,hy:(n-e)/2,m:s.s>99?40:5}}build(){let t=this.gl;this.P=aa(t,yb,Mb),this.S=aa(t,bb,Sb);let e=(n,s,r)=>{let a=t.createTexture();t.bindTexture(t.TEXTURE_2D,a),t.texStorage2D(t.TEXTURE_2D,1,r,n,s);for(let o of[t.TEXTURE_MIN_FILTER,t.TEXTURE_MAG_FILTER])t.texParameteri(t.TEXTURE_2D,o,t.NEAREST);for(let o of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,o,t.CLAMP_TO_EDGE);return a};this.tD=e(Po,this.rows,t.RGBA32UI),this.tB=e(2,this.rows,t.RGBA32F),this.vs=Array.from({length:4},()=>{let n=t.createVertexArray(),s=t.createBuffer();return t.bindVertexArray(n),t.bindBuffer(t.ARRAY_BUFFER,s),t.enableVertexAttribArray(0),t.vertexAttribIPointer(0,1,t.UNSIGNED_INT,0,0),t.vertexAttribDivisor(0,1),t.bindVertexArray(null),{a:n,b:s,n:0}}),this.vi=0,this.ve=t.createVertexArray(),this.W.r.resetState()}room(t){for(let e=0;e<this.fr.length;e++){let n=this.fr[e];if(n[1]>=t){let s=n[0];return n[0]+=t,n[1]-=t,n[1]||this.fr.splice(e,1),s}}return-1}free(t,e){this.fr.push([t,e]),this.fr.sort((n,s)=>n[0]-s[0]);for(let n=0;n<this.fr.length-1;)this.fr[n][0]+this.fr[n][1]===this.fr[n+1][0]?(this.fr[n][1]+=this.fr[n+1][1],this.fr.splice(n+1,1)):n++}drop(t){this.free(t.r,t.h_),t.st=0,this.full-=t.n}find(t){let e=t[0];return e==="b"?this.hb:e==="c"?this.C:e==="z"?this.Z[+t.slice(1)]:{h:this.H,n:this.N,m:this.M,s:this.T}[e].get(t.slice(1))}*all(){yield*this.T.values(),yield*this.M.values(),yield*this.H.values(),yield*this.N.values()}get(t){return t.p||(t.st=1,this.busy++,t.p=new Promise((e,n)=>{t.ok=e,t.no=n}),this.wu.postMessage({t:"get",k:t.k,u:new URL(this.base+t.f+".s"+this.v,location.href).href})),t.p}msg(t){if(t.t==="order"){let n=this.cb.get(t.id);this.cb.delete(t.id),n&&n(t);return}if(t.t==="help"){let n;try{n=i0(new Uint8Array(t.b))}catch{return this.msg({t:"bad",k:t.k})}let s=n.slice();this.wu.postMessage({t:"get",k:t.k,b:s.buffer,raw:!0},[s.buffer]);return}let e=this.find(t.k);if(t.t==="bad"){this.busy--,e.st=0,e.p=null,e.bad=(e.bad||0)+1,e.no(Error("scene part"));return}if(t.t==="here"){let n=vb(e.n/Po),s=this.room(n);for(;s<0;){let r=[...this.all()].filter(a=>a.st===2&&a.use<this.tick-6).sort((a,o)=>a.use-o.use)[0];if(!r)break;this.drop(r),s=this.room(n)}if(s<0){this.busy--,this.wu.postMessage({t:"put",k:t.k,n:0}),e.st=0,e.p=null,e.rest=this.tick+90,e.ok();return}e.r=s,e.h_=n,e.b=s*Po,e.w=2,this.wu.postMessage({t:"put",k:t.k,n:e.n,base:e.b,o:e.o,e:e.e,rows:n});return}if(t.t==="data"){this.up.push([e,t.d]),this.changed();return}t.t==="pos"&&this.done(e)}done(t){--t.w||(this.busy--,t.st=2,t.p=null,t.use<1e9&&(t.use=this.tick),this.full+=t.n,this.ver++,t.ok(),this.changed())}attach(t=1){let e=this.gl,n=!1;for(;t-- >0&&this.up.length;){let[s,r]=this.up.shift();e.activeTexture(e.TEXTURE0),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.bindTexture(e.TEXTURE_2D,this.tD),e.texSubImage2D(e.TEXTURE_2D,0,0,s.r,Po,s.h_,e.RGBA_INTEGER,e.UNSIGNED_INT,r);let a=new Float32Array(s.h_*8);for(let o=0;o<s.h_;o++)a.set([s.o[0],s.o[1],s.o[2],s.e/65535,1,0,0,0],8*o);e.bindTexture(e.TEXTURE_2D,this.tB),e.texSubImage2D(e.TEXTURE_2D,0,0,s.r,2,s.h_,e.RGBA,e.FLOAT,a),this.done(s),n=!0}return n}sees(t){let e=t.planes.map(n=>[n.normal.x,n.normal.y,n.normal.z,n.constant,Co(n.normal.x)+Co(n.normal.z),Co(n.normal.y)]);return n=>{for(let s of e)if(s[0]*n.x+s[1]*n.y+s[2]*n.z+s[3]<-(s[4]*(n.hx+n.m)+s[5]*(n.hy+n.m)))return!1;return!0}}plan(t,e,n,s,r=!1){let a=this.sees(n),o=y=>xb(jf(0,Co(t.x-y.x)-y.hx),jf(0,Co(t.z-y.z)-y.hx),t.y-y.y),l=[],c=[],u=this.hid,f=new Map,h=this.bk>0,d=this.C&&this.C.st===2?this.C:this.Z[1],p=0,x=!1,g=0;this.tick++;let m=(y,S)=>{let w=c.length;S&&(p+=S,w&&c[w-2]+c[w-1]===y?c[w-1]+=S:c.push(y,S))},_=(y,S,w)=>{if(!w||!u){m(y,S);return}let v=S;for(let b of w)v-=b[2];m(y,v);for(let b of w)u.has(b[0])||m(y+b[1],b[2])};for(let y of this.Z[0].t)a(y)&&(y.d=o(y),g+=y.n,l.push(y));for(let y of d.t)a(y)&&(_(d.b+y.s,y.n,y.g),g+=y.n);if(h)for(let y of this.ids){let S=this.H.get(y);S&&a(S)&&(S.d=o(S)*.8,g+=S.cn,l.push(S))}g=s-g,l.sort((y,S)=>y.d-S.d);let M=y=>{y&&(y.st!==2?(x=!0,r&&y.st===0&&(y.bad||0)<3&&!(y.rest>this.tick)&&this.busy<(this.mob?3:6)&&this.get(y).catch(()=>{})):y.use=this.tick)};for(let y of l){let S=y.h,w=S?y.q:y.k,v=(S?this.N:this.M).get(w),b=S?y:this.T.get(w),P=e/jf(1,y.d),A=S?y.cn:y.n;if(y.w_=null,y.r_=P,y.m_=v,y.f_=b,P<=this.r1)continue;let I=v||b;I&&g+A>=I.n&&(y.w_=I,g-=I.n-A)}for(let y of l){let S=y.f_,w=y.w_;S&&w&&w!==S&&y.r_>this.r2&&g+w.n>=S.n&&(y.w_=S,g-=S.n-w.n)}for(let y of l){let S=y.h,w=y.m_,v=y.f_,b=y.w_;b&&(M(b),b=b.st===2?b:w&&w.st===2?w:v&&v.st===2&&g>v.n-b.n?v:null,b&&(b.use=this.tick)),S?b?m(b.b,b.n):this.hb.st===2&&m(this.hb.b+y.cs,y.cn):b?_(b.b,b.n,b.g):_(this.Z[0].b+y.s,y.n,y.g)}return this.goal&&this.hb&&this.hb.st===0&&(this.hb.bad||0)<3&&this.get(this.hb).catch(()=>{}),{r:c,n:p,more:x}}sort(t,e,n,s){let r=++this.id,a=this.buf.pop();this.cb.set(r,s),this.ws.postMessage({t:"sort",id:r,r:t,d:e,c:e[0]*n.x+e[1]*n.y+e[2]*n.z,buf:a},a?[a]:[])}give(t){this.buf.length<3&&this.buf.push(t)}show(t,e){!this.H||!this.H.size||(t.length&&(this.ids=t),this.goal=t.length?1:0,this.changed())}step(){if(this.bk===this.goal)return!1;let t=this.hb;return this.goal&&t.st!==2?(t.st===0&&((t.bad||0)>2?this.goal=0:this.get(t).catch(()=>{})),!1):(this.bk=this.goal,this.hid=this.goal?new Set(this.ids):null,this.ver++,this.turn=!0,!0)}sky(t){let e=this.gl;e.disable(e.BLEND),e.useProgram(this.S.p),e.uniformMatrix4fv(this.S.u.uI,!1,t),e.bindVertexArray(this.ve),e.drawArrays(e.TRIANGLES,0,3)}bind(t,e,n,s){let r=this.gl,a=this.P.u;r.enable(r.BLEND),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.useProgram(this.P.p),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,this.tB),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,this.tD),r.uniform1i(a.uD,0),r.uniform1i(a.uB,1),r.uniformMatrix4fv(a.uV,!1,t),r.uniformMatrix4fv(a.uP,!1,e),r.uniform2f(a.uF,e[0]*n/2,e[5]*s/2),r.uniform2f(a.uS,n,s)}run(t,e,n){let s=this.gl,r=this.vs[1+(this.vi=(this.vi+1)%3)];s.bindVertexArray(r.a),s.bindBuffer(s.ARRAY_BUFFER,r.b),s.bufferData(s.ARRAY_BUFFER,t.subarray(e,e+n),s.STREAM_DRAW),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,n)}whole(t){let e=this.gl,n=this.vs[0];e.bindVertexArray(n.a),n.q!==t&&(n.q=t,e.bindBuffer(e.ARRAY_BUFFER,n.b),t.n>n.n&&(n.n=t.n+(t.n>>3),e.bufferData(e.ARRAY_BUFFER,n.n*4,e.DYNAMIC_DRAW)),e.bufferSubData(e.ARRAY_BUFFER,0,t.o.subarray(0,t.n))),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,t.n)}};var{min:An,max:Bn,abs:$n,ceil:hT,floor:Qf,round:wh,hypot:uT,log:wb,sqrt:I0,exp:Eb,acos:L0}=Math,ar=(i,t,e)=>i<t?t:i>e?e:i,Eh=V,D0=cn,N0=ge,U0=`
uniform sampler2D uH,uG;uniform float uB;
float hN(vec2 p,float l){vec4 t=textureLod(uH,(p+vec2(1100.,550.))/vec2(2200.,1100.),l);return mix(t.r,t.g,uB)*100.-25.;}
float hW(vec2 p){return textureLod(uG,(p+5120.)/10240.,0.).r*200.-40.;}
float hAt(vec2 p,float l){vec2 e=vec2(1100.,550.)-abs(p);float k=clamp(min(e.x,e.y)/60.,0.,1.);return k>=1.?hN(p,l):k<=0.?hW(p):mix(hW(p),hN(p,l),k);}
// the bare ground
float gAt(vec2 p){vec2 e=vec2(1100.,550.)-abs(p);float k=clamp(min(e.x,e.y)/60.,0.,1.);return mix(hW(p),textureLod(uH,(p+vec2(1100.,550.))/vec2(2200.,1100.),0.).b*100.-25.,k);}
`,F0="int c=uN.x+1;vec2 g=vec2(float(gl_VertexID%c)/float(uN.x),float(gl_VertexID/c)/float(uN.y));",Tb=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform mat4 uI,uVP;uniform vec3 uO,uZ;uniform ivec2 uN;out vec3 v;
${U0}
float meet(vec3 o,vec3 d){
 if(d.y>-.012)return 9e4;float s=1./-d.y,t=max(0.,(o.y-34.)*s);
 for(int i=0;i<6;i++){vec3 p=o+d*t;t=max(0.,t+(p.y-hAt(p.xz,5.)-15.)*s*.9);}
 float e=17.5*s/13.;bool q=false;for(int i=0;i<13;i++){t+=e;vec3 p=o+d*t;if(p.y<hAt(p.xz,0.)){q=true;break;}}
 if(q){float a=t-e;for(int i=0;i<4;i++){float m=.5*(a+t);vec3 p=o+d*m;if(p.y<hAt(p.xz,0.))t=m;else a=m;}}return clamp(t,.5,9e4);}
void main(){${F0}vec4 a=uI*vec4(g*2.-1.,1.,1.);vec3 d=normalize(a.xyz);float t=meet(uO,d),w=t*dot(d,uZ);v=vec3(g*w,w);gl_Position=uVP*vec4(uO+d*t,1.);gl_Position.z=min(gl_Position.z,gl_Position.w*.99999);}`,Ab=`#version 300 es
precision highp float;in vec3 v;uniform sampler2D uT;uniform vec2 uR,uE;uniform float uK;out vec4 o;
void main(){vec2 g=v.xy/v.z,e=min(g,1.-g)/uE;o=vec4(texture(uT,g*uR).rgb,uK*smoothstep(0.,1.,min(e.x,e.y)));}`,Rb=`#version 300 es
void main(){gl_Position=vec4(float(gl_VertexID==1)*4.-1.,float(gl_VertexID==2)*4.-1.,0.,1.);}`,Cb=`#version 300 es
precision highp float;uniform sampler2D uT;uniform vec2 uA,uQ;out vec4 o;void main(){o=vec4(texture(uT,(gl_FragCoord.xy*uA+uQ)/vec2(textureSize(uT,0))).rgb,1.);}`,Pb=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform mat4 uVP;uniform vec4 uQ;uniform ivec2 uN;uniform float uL;out vec2 w;
${U0}
void main(){${F0}w=uQ.xy+g*uQ.zw;gl_Position=uVP*vec4(w.x,uL<0.?gAt(w):hAt(w,uL),w.y,1.);}`,Ib=`#version 300 es
precision highp float;in vec2 w;uniform sampler2D uC0,uC1,uC2;uniform float uF;out vec4 o;
void main(){vec2 e=vec2(1100.,550.)-abs(w);float k=clamp(min(e.x,e.y)/90.,0.,1.);vec3 a=texture(uC1,(w+5120.)/10240.).rgb,b=texture(uC0,(w+vec2(1100.,550.))/vec2(2200.,1100.)).rgb,c=texture(uC2,(w+vec2(850.,340.))/vec2(1700.,680.)).rgb;e=vec2(845.,335.)-abs(w);o=vec4(mix(mix(a,b,k),c,uF*clamp(min(e.x,e.y)/25.,0.,1.)),1.);}`,or=1.2,Th=class{constructor(t,e,{mob:n=!1}={}){this.W=t,this.A=e,this.mob=n,this.gl=e.gl,this.ready=!1,this.f=this.o=null,this.job=this.nx=null,this.pool=[],this.l=null,this.rest=0,this.speed=0,this.vel=new Eh,this.om=new Eh,this.t=0,this.f0=-1e9,this.fd=1,this.lo=n?45e3:12e4;let s=0;try{s=+localStorage.getItem("gl3_u")||0}catch{}this.U=ar(s||(n?24e4:7e5),this.lo,6e7),this.r0=1/60,this.hs=[],this.hc=[],this.good=this.hold=this.dull=this.even=this.late=0,this.met=!1,this.nf=1e9,this.one_=!1,this.cr=An(devicePixelRatio||1,2),this.mq=An(this.cr,1.25),this.fr=new Fi,this.m0=new N0,this.m1=new N0,this.st={img:0,parts:0,ms:0}}async load(t,e){let n=this.W.r,s=l=>{let c=new Image;return c.decoding="async",c.src=l,c.decode().then(()=>c)},r=l=>typeof createImageBitmap>"u"?s(l):fetch(l).then(c=>{if(!c.ok)throw Error("no picture");return c.blob()}).then(c=>createImageBitmap(c,{premultiplyAlpha:"none",colorSpaceConversion:"none"})).catch(()=>s(l)),a=this.pic=(l,c)=>r(t+l+e).then(u=>{let f=new nn(u);return f.flipY=!1,f.colorSpace=un,f.generateMipmaps=c,f.minFilter=c?hs:$e,f.magFilter=$e,c&&(f.anisotropy=4),f.wrapS=f.wrapT=si,f.needsUpdate=!0,n.initTexture(f),u.close&&u.close(),f});[this.tH,this.tG,this.c0,this.c1]=await Promise.all([a("bh.webp",!0),a("bg.webp",!1),a("bo.webp",!0),a("bw.webp",!0)]);let o=this.gl;return this.pw=aa(o,Tb,Ab),this.pc=aa(o,Rb,Cb),this.pb=aa(o,Pb,Ib),this.va=new Map,this.v0=o.createVertexArray(),n.resetState(),this.ready=!0,this}async finer(){if(!this.c2)try{this.c2=await this.pic("bp.webp",!0),this.W.r.resetState(),this.A.ver++,this.A.changed()}catch{}}raw(t){return this.W.r.properties.get(t).__webglTexture}net(t,e){let n=t+"x"+e,s=this.va.get(n);if(!s){let r=this.gl,a=t+1,o=new Uint32Array(t*e*6),l=0;for(let f=0;f<e;f++)for(let h=0;h<t;h++){let d=f*a+h;o[l++]=d,o[l++]=d+1,o[l++]=d+a,o[l++]=d+1,o[l++]=d+a+1,o[l++]=d+a}let c=r.createVertexArray(),u=r.createBuffer();r.bindVertexArray(c),r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,u),r.bufferData(r.ELEMENT_ARRAY_BUFFER,o,r.STATIC_DRAW),r.bindVertexArray(null),s={v:c,n:l},this.va.set(n,s)}return s}snap(t){return{p:t.position.clone(),q:t.quaternion.clone(),P:t.projectionMatrix.elements.slice()}}same(t,e){let n=t.p,s=t.q,r=e.projectionMatrix.elements;return $n(n.x-e.position.x)+$n(n.y-e.position.y)+$n(n.z-e.position.z)<1e-5&&$n(s.x*e.quaternion.x+s.y*e.quaternion.y+s.z*e.quaternion.z+s.w*e.quaternion.w)>1-1e-12&&$n(t.P[0]-r[0])+$n(t.P[5]-r[5])+$n(t.P[8]-r[8])+$n(t.P[9]-r[9])<1e-7}dist(t){return Bn(45,(t.y-10)*1.8)}off(t,e){return 2*L0(An(1,$n(t.q.dot(e.quaternion))))+t.p.distanceTo(e.position)/this.dist(e.position)+$n(wb(t.P[5]/e.projectionMatrix.elements[5]))}covers(t,e){let n=this.turned(e.quaternion,e.projectionMatrix.elements).slice(),s=this.m0.fromArray(t.P).multiply(this.m1.fromArray(t.V)).elements,r=e.position;for(let[a,o]of[[-1,-1],[0,-1],[1,-1],[-1,-.5],[1,-.5],[-1,0],[1,0],[-1,.5],[1,.5],[-1,1],[0,1],[1,1]]){let l=n[0]*a+n[4]*o+n[8]+n[12],c=n[1]*a+n[5]*o+n[9]+n[13],u=n[2]*a+n[6]*o+n[10]+n[14],f=c<-1e-6?An(1e5,(r.y-14)/-c):1e5,h=r.x+l*f,d=r.y+c*f,p=r.z+u*f,x=s[3]*h+s[7]*d+s[11]*p+s[15];if(x<=0)return!1;let g=(s[0]*h+s[4]*d+s[8]*p+s[12])/x,m=(s[1]*h+s[5]*d+s[9]*p+s[13])/x;if($n(g)>.93||$n(m)>.93)return!1}return!0}usable(t,e){return!!t&&this.off(t.c,e)<.75}track(t,e){let n=this.l,s=t.position,r=t.quaternion;if(!n||e>.3){this.l=this.snap(t),this.vel.set(0,0,0),this.om.set(0,0,0),this.speed=0,this.rest=0;return}if(this.same(n,t)){this.rest++,this.vel.set(0,0,0),this.om.set(0,0,0),this.speed=0;return}this.rest=0;let a=s.clone().sub(n.p),o=(this.q0||(this.q0=new D0)).copy(n.q).invert().premultiply(r);o.w<0&&o.set(-o.x,-o.y,-o.z,-o.w);let l=I0(Bn(0,1-o.w*o.w)),c=2*L0(An(1,o.w)),u=new Eh(o.x,o.y,o.z).multiplyScalar(l>1e-7?c/l:2),f=this.dist(s);if(this.l=this.snap(t),a.length()/f+c>.35){this.vel.set(0,0,0),this.om.set(0,0,0),this.speed=1;return}let h=1-Eb(-e/.045);e=Bn(e,.004),this.vel.lerp(a.divideScalar(e),h),this.om.lerp(u.divideScalar(e),h),this.speed=this.vel.length()/f+this.om.length()}ahead(t,e){let n=this.snap(t);if(this.speed<1e-4)return n;n.p.addScaledVector(this.vel,e);let s=this.om,r=s.length()*e;if(r>1e-6){let a=r/2,o=Math.sin(a)/r*e;n.q.premultiply(new D0(s.x*o,s.y*o,s.z*o,Math.cos(a))).normalize()}return n}wide(t){let e=this.W,n=Qf(e.w*t),s=Qf(e.h*t),r=wh(An(26,e.w*.06)*t),a=wh(An(30,e.h*.05)*t);return{w0:n,h0:s,gx:r,gy:a,w:n+2*r,h:s+2*a}}lens(t,e){let n=t.slice(),s=e.w0/e.w,r=e.h0/e.h;for(let a of[0,4,8,12])n[a]*=s;for(let a of[1,5,9,13])n[a]*=r;return n}eye(t){return this.m0.compose(t.p,t.q,this.one1||(this.one1=new Eh(1,1,1))).invert().elements.slice()}dir(t){return[-t[2],-t[6],-t[10]]}sees(t,e){return this.m1.fromArray(t).multiply(this.m0.fromArray(e)),this.fr.setFromProjectionMatrix(this.m1),this.fr}make(t,e,n=0){let s=this.A,r=this.f,a=this.rest<2,o,l,c,u=!1,f=0,h=1;if(a){let m=Bn(this.r0,.016129032258064516);h=this.usable(r,t)?ar(.06/(Bn(.02,this.speed)*m),3,22):3,f=this.U*h,o=this.mq,l=An(s.max,f/(1+or*o*o)),c=this.ahead(t,An(.24,n+1.4*(this.lm||m*(1+h))))}else{if(r&&r.best&&r.ver===s.ver&&this.same(r.c,t)||r&&r.best&&this.same(r.c,t)&&s.busy&&e-r.t<420)return null;u=!0,o=this.cr,l=s.max,c=this.snap(t)}let d=this.eye(c),p=this.wide(o),x=s.plan(c.p,c.P[5]*p.h0/2,this.sees(this.lens(c.P,p),d),l,u);if(u&&(this.nf=x.n),a&&x.n){let m=ar(I0(Bn(0,(f/x.n-1)/or)),this.mq,this.cr);m>o*1.08&&(o=m,p=this.wide(o))}let g={c,V:d,P:this.lens(c.P,p),z:p,q:o,u:a&&this.speed<.25&&this.usable(r,t)?Bn(this.lo*.5,x.n*(1+or*o*o)/h):1e12,best:u,ver:s.ver,n:x.n,i:0,o:null,t:e,k:0,turn:s.turn&&s.bk===s.goal};return s.sort(x.r,this.dir(d),c.p,m=>{if(g.off){s.give(m.o);return}g.n=m.n,g.o=new Uint32Array(m.o),g.b=m.o,s.changed()}),g}target(t){let e=this.gl,n=this.b||this.pool.pop()||{},s=t.z.w,r=t.z.h;if(n.tex&&n.w>=s&&n.h>=r)return n;n.tex&&(e.deleteTexture(n.tex),e.deleteFramebuffer(n.fb),e.deleteRenderbuffer(n.z));let a=this.wide(this.cr);n.w=Bn(s,a.w),n.h=Bn(r,a.h),n.tex=e.createTexture(),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n.tex),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,n.w,n.h);for(let[o,l]of[[e.TEXTURE_MIN_FILTER,e.LINEAR],[e.TEXTURE_MAG_FILTER,e.LINEAR],[e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE],[e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE]])e.texParameteri(e.TEXTURE_2D,o,l);return n.fb=e.createFramebuffer(),e.bindFramebuffer(e.FRAMEBUFFER,n.fb),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n.tex,0),n.z=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,n.z),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT16,n.w,n.h),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,n.z),n}under(t,e,n,s){let r=this.gl;this.A.sky(this.turned(t,e)),r.enable(r.DEPTH_TEST),r.depthMask(!0),r.depthFunc(r.LEQUAL),r.clear(r.DEPTH_BUFFER_BIT),this.land(this.m0.fromArray(e).multiply(this.m1.fromArray(n)).elements.slice()),r.disable(r.DEPTH_TEST),r.depthMask(!1),s&&r.invalidateFramebuffer(r.FRAMEBUFFER,[r.DEPTH_ATTACHMENT])}kill(t){t&&(t.off=!0,t.b&&this.A.give(t.b))}work(t,e){let n=this.A,s=this.gl,r=this.job,a=this.rest<2;if(this.full=!1,this.f&&this.f.turn&&e-this.f0<this.fd||(r&&(r.best?a&&this.off(r.c,t)>.05:!a&&this.usable(this.f,t))&&(this.kill(r),this.kill(this.nx),r=this.nx=null),r||(r=this.nx,this.nx=null,r||(r=this.make(t,e))),this.job=r,!r||!r.o))return;let o=Bn(1500,Qf(An(this.U,r.u)/(1+or*r.q*r.q))),l=An(o,r.n-r.i);r.i||(this.b=this.target(r));let c=this.b;this.plain(),s.bindFramebuffer(s.FRAMEBUFFER,c.fb),s.viewport(0,0,r.z.w,r.z.h),r.i||this.under(r.c.q,r.P,r.V,!0),l>0&&(n.bind(r.V,r.P,r.z.w,r.z.h),n.run(r.o,r.i,l),r.i+=l),r.k++,this.full=l>=o*.85&&r.u>=this.U,this.st.parts++,r.i>=r.n?(this.o&&this.pool.push(this.o.b),this.o=this.f,this.f=r,r.b_=r.b,r.b=c,n.give(r.b_),r.o=null,this.b=null,this.st.img++,this.st.ms=e-r.t,r.best||(this.lm=(this.lm||.1)*.6+.4*ar((e-r.t)/1e3,.01,.35)),r.t=e,this.f0=e,r.turn&&(n.turn=!1),this.gone&&(this.gone=!1,n.give(this.ord.o.buffer),this.ord=null),this.fd=r.turn?620:r.best?170:An(110,r.k*this.r0*800),this.job=null):a&&!this.nx&&!r.best&&r.n-r.i<=o*1.6&&(this.nx=this.make(t,e,this.r0*1.5))}turned(t,e){return this.m0.makeRotationFromQuaternion(t).multiply(this.m1.fromArray(e).invert()).elements}plain(){let t=this.gl;t.disable(t.DEPTH_TEST),t.depthMask(!1),t.disable(t.CULL_FACE),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.colorMask(!0,!0,!0,!0),t.disable(t.BLEND)}before(t,e,n=!0){let s=An(1,(e-this.t)/1e3);this.t=e;let r=this.A;if(r.up.length&&r.attach(this.mob?1:2)&&this.W.r.resetState(),!r.ready||(this.track(t,s),e-(this.tw||0)>220&&(this.rest<2||this.wv!==r.ver)&&(!this.mob||n&&this.speed<.4)&&(this.tw=e,this.wv=r.ver,this.want(t)),!n))return;let a=this.nf*(1+or*this.cr*this.cr),o=this.one_;if(this.one_=this.sync||(o?a<this.U*1.1:a<this.U*.8)&&!!this.f&&e>(this.sl||0)&&!r.turn,o&&!this.one_&&this.ord&&(this.gone=!0,this.key=""),this.one_&&this.gone&&(this.gone=!1),this.one_){this.direct(t);return}this.work(t,e),this.W.r.resetState()}keepOld(t){let e=this.gl,n=this.A;if(!this.one_||!this.ord||this.sync||this.gone)return;let s=this.wide(this.cr),r=this.snap(t),a={c:r,V:this.eye(r),P:this.lens(r.P,s),z:s,q:this.cr,best:!1,ver:-1,n:this.ord.n,k:1,t:this.t};this.b=this.target(a),this.plain(),e.bindFramebuffer(e.FRAMEBUFFER,this.b.fb),e.viewport(0,0,s.w,s.h),this.under(r.q,a.P,a.V,!0),n.bind(a.V,a.P,s.w,s.h),n.whole(this.ord),this.o&&this.pool.push(this.o.b),this.o=this.f,this.f=a,a.b=this.b,this.b=null,this.f0=-1e9,this.fd=1,this.sl=this.t+1500,this.one_=!1,n.give(this.ord.o.buffer),this.ord=null,this.key="",e.bindVertexArray(null),this.W.r.resetState()}want(t){let e=t.projectionMatrix.elements;this.A.plan(t.position,e[5]*this.W.h*this.cr/2,this.sees(e,t.matrixWorldInverse.elements),this.A.max,!0)}direct(t){let e=this.A,n=t.position,s=t.matrixWorldInverse.elements,r=t.projectionMatrix.elements,a=this.W.r.getPixelRatio();this.kill(this.job),this.kill(this.nx),this.job=this.nx=null;let o=e.ver+[...s,r[0],r[5],r[8],r[9]].map(c=>c.toFixed(5)).join();if(this.sent||o===this.key)return;this.key=o;let l=e.plan(n,r[5]*this.W.h*a/2,this.sees(r,s),e.max,!0);this.more=l.more,this.nf=l.n,this.sent=!0,e.sort(l.r,this.dir(s),n,c=>{this.sent=!1,this.ord&&e.give(this.ord.o.buffer),this.ord={o:new Uint32Array(c.o),n:c.n},this.fresh=!0,e.changed()})}compose(t,e){let n=this.gl,s=n.canvas,r=n.drawingBufferWidth,a=n.drawingBufferHeight;n.bindFramebuffer(n.FRAMEBUFFER,null),n.viewport(0,0,r,a),this.plain();let o=this.A;if((this.one_||this.gone)&&this.ord){this.under(t.quaternion,t.projectionMatrix.elements,t.matrixWorldInverse.elements),o.bind(t.matrixWorldInverse.elements,t.projectionMatrix.elements,r,a),o.whole(this.ord),n.depthMask(!0),n.clear(n.DEPTH_BUFFER_BIT),this.fresh=!1,this.fading=!1,n.bindVertexArray(null),this.W.r.resetState();return}let l=this.f,c=this.o,u=this.usable(l,t),f=ar((e-this.f0)/this.fd,0,1);if(this.fading=f<1,u&&f>=1&&this.same(l.c,t)){let h=this.pc.u;n.useProgram(this.pc.p),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,l.b.tex),n.uniform1i(h.uT,0),n.uniform2f(h.uA,l.z.w0/r,l.z.h0/a),n.uniform2f(h.uQ,l.z.gx,l.z.gy),n.bindVertexArray(this.v0),n.drawArrays(n.TRIANGLES,0,3)}else{let h=this.m0.fromArray(t.projectionMatrix.elements).multiply(this.m1.fromArray(t.matrixWorldInverse.elements)).elements.slice(),d=u&&f<1&&this.usable(c,t),p=d?this.covers(c,t):u&&f>=1&&this.covers(l,t);p||o.sky(this.turned(t.quaternion,t.projectionMatrix.elements)),n.enable(n.DEPTH_TEST),n.depthMask(!0),n.depthFunc(n.LEQUAL),p||this.land(h),d&&(n.clear(n.DEPTH_BUFFER_BIT),this.bend(c,h,1)),u&&(n.clear(n.DEPTH_BUFFER_BIT),this.bend(l,h,d||!c||f>=1?f:Bn(f,0))),n.clear(n.DEPTH_BUFFER_BIT)}n.bindVertexArray(null),this.W.r.resetState()}heights(t,e){let n=this.gl;for(let[s,r,a]of[["uH",this.tH,e],["uG",this.tG,e+1]])n.activeTexture(n.TEXTURE0+a),n.bindTexture(n.TEXTURE_2D,this.raw(r)),n.uniform1i(t[s],a);n.uniform1f(t.uB,this.A.bk)}bend(t,e,n){let s=this.gl,r=this.pw.u,a=t.z,o=Bn(24,wh(this.W.w/(this.mob?7:9))),l=Bn(24,wh(this.W.h/(this.mob?7:9))),c=this.net(o,l);s.useProgram(this.pw.p),this.heights(r,1),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,t.b.tex),s.uniform1i(r.uT,0);let u=t.c.p,f=this.dir(t.V);s.uniformMatrix4fv(r.uI,!1,this.turned(t.c.q,t.P)),s.uniformMatrix4fv(r.uVP,!1,e),s.uniform3f(r.uO,u.x,u.y,u.z),s.uniform3f(r.uZ,f[0],f[1],f[2]),s.uniform2i(r.uN,o,l),s.uniform2f(r.uR,a.w/t.b.w,a.h/t.b.h),s.uniform2f(r.uE,.45*a.gx/a.w,.45*a.gy/a.h),s.uniform1f(r.uK,n),s.enable(s.BLEND),s.blendEquation(s.FUNC_ADD),s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA),s.bindVertexArray(c.v),s.drawElements(s.TRIANGLES,c.n,s.UNSIGNED_INT,0),s.disable(s.BLEND)}land(t){let e=this.gl,n=this.pb.u;e.useProgram(this.pb.p),this.heights(n,2),e.uniform1f(n.uF,this.c2?1:0);for(let[s,r,a]of[["uC0",this.c0,0],["uC1",this.c1,1],["uC2",this.c2||this.c0,4]])e.activeTexture(e.TEXTURE0+a),e.bindTexture(e.TEXTURE_2D,this.raw(r)),e.uniform1i(n[s],a);e.uniformMatrix4fv(n.uVP,!1,t);for(let[s,r,a,o,l,c,u]of[[-5120,-5120,10240,10240,96,96,-1],[-1100,-550,2200,1100,200,100,-1]]){let f=this.net(l,c);e.uniform4f(n.uQ,s,r,a,o),e.uniform2i(n.uN,l,c),e.uniform1f(n.uL,u),e.bindVertexArray(f.v),e.drawElements(e.TRIANGLES,f.n,e.UNSIGNED_INT,0)}}shape(t,e,n,s=90){let r=this.gl,a=this.pb.u,o=this.m0.fromArray(t.projectionMatrix.elements).multiply(this.m1.fromArray(t.matrixWorldInverse.elements)).elements,l=this.net(100,100);this.plain(),r.useProgram(this.pb.p),this.heights(a,2),r.uniformMatrix4fv(a.uVP,!1,o),r.colorMask(!1,!1,!1,!1),r.enable(r.DEPTH_TEST),r.depthMask(!0),r.depthFunc(r.LEQUAL),r.uniform4f(a.uQ,e-s,n-s,2*s,2*s),r.uniform2i(a.uN,100,100),r.uniform1f(a.uL,0),r.bindVertexArray(l.v),r.drawElements(r.TRIANGLES,l.n,r.UNSIGNED_INT,0),r.colorMask(!0,!0,!0,!0),r.bindVertexArray(null),this.W.r.resetState()}get busy(){let t=this.A;return!this.ready||!t.ready?!1:t.up.length?!0:this.one_?!!this.sent||!!this.fresh||this.rest<2:this.rest<2||!!this.job||this.fading||!this.f||!this.f.best||this.f.ver!==t.ver||!this.l||!this.same(this.f.c,this.W.cam)}get settled(){return!this.sent&&!this.fresh&&!this.more&&!this.A.busy&&!this.A.up.length&&!!this.ord}pace(t){let e=this.hs,n=this.hc,s=this.full||this.one_,r=Bn(this.r0,1/62);if(t<=0||t>2.5||t>.3&&!document.hasFocus()){e.length=n.length=this.late=0;return}if(s&&t>r*2.2){if(++this.late>2){this.U<=this.lo*1.05?++this.dull>2&&this.fewer():this.less(ar(r/t*1.2,.2,.8),t),e.length=n.length=this.late=0;return}}else this.late=0;if(e.push(t),n.push(s),e.length<6)return;let a=e.slice().sort((l,c)=>l-c)[3],o=n.filter(Boolean).length;if(e.length=n.length=0,this.r0=ar(An(this.r0*1.004,a),1/125,1/28),a>r*1.28){this.good=this.even=0;let l=this.was;if(l&&$n(a-l.m)<l.m*.07&&a<1/27&&this.U<l.U*.56){this.r0=a,this.U=l.U,this.was=null,this.hold=2;return}let c=this.U<=this.lo*1.05;o>=4&&!c&&this.less(a>r*1.9?.6:.74,a),(o===0||c)&&++this.dull>(c?2:7)&&this.fewer()}else this.dull=0,this.was=null,a<r*1.12&&(this.hold>0?this.hold--:o>=4?++this.good>1&&(this.good=0,this.U=An(6e7,this.U*(this.met?1.08:1.35)),this.keep()):!this.one_&&this.nf*(1+or*this.cr*this.cr)<this.U*3&&++this.even>7&&(this.even=0,this.U*=1.18))}fewer(){this.dull=0,!(this.cr<=1)&&(this.cr=this.cr>1.5?1.5:this.cr>1.25?1.25:1,this.mq=An(this.mq,this.cr),this.W.sharp&&this.W.sharp(this.cr))}less(t,e){(!this.was||$n(e-this.was.m)>this.was.m*.07)&&(this.was={U:this.U,m:e}),this.one_&&(this.U=An(this.U,this.nf*(1+or*this.cr*this.cr))),this.U=Bn(this.lo,this.U*t),this.hold=this.mob?28:10,this.met=!0,this.good=this.even=0,this.keep()}keep(){let t=performance.now();if(!(t-(this.kt||0)<4e3)){this.kt=t;try{localStorage.setItem("gl3_u",Math.round(this.U))}catch{}}}};var oa=i=>({value:i}),{PI:gT,min:Ah,max:Io,abs:Lb,hypot:Lo,tan:vT,log:xT,floor:O0}=Math,B0=(i,t,e)=>i<t?t:i>e?e:i,hi={uPoly:oa(null),uInf:oa(null),uTile:oa(null),uPG:oa(1),uMax:oa(.5),uLift:oa(3.2)},Db=`
uniform highp sampler2D uPoly,uInf,uTile;uniform float uPG,uPx,uMax;flat varying float vI;
void main(){vec2 p=vO.xz,dx=dFdx(p),dy=dFdy(p);int t=int(vI+.5);vec4 s=texelFetch(uTile,ivec2(t,0),0);if(s.a<.02)discard;
 float mpx=(length(dx)+length(dy))*.5*uPx,near=smoothstep(.05,.62,mpx);vec2 f=texelFetch(uInf,ivec2(t,0),0).xy;float d=1e9;vec2 n=vec2(1.,0.);bool q=false;int a=int(f.x),m=int(f.y);
 for(int j=0;j<24;j++){if(j>=m)break;vec4 e=texelFetch(uPoly,ivec2(a+j,0),0);vec2 b=e.zw-e.xy,r=p-e.xy;float u=clamp(dot(r,b)/dot(b,b),0.,1.);vec2 v=r-b*u;float l=length(v);if(l<d){d=l;n=l>1e-3?v/l:normalize(vec2(-b.y,b.x));}if((e.y>p.y)!=(e.w>p.y)&&p.x<b.x*r.y/b.y+e.x)q=!q;}
 float sd=q?d:-d,pn=length(vec2(dot(n,dx),dot(n,dy)))+1e-5,hi=smoothstep(.15,.4,s.b),hw=max(mix(.14,.22,hi),mix(1.05,1.75,hi)*uPx*pn),aa=.75*pn;
 float L=(1.-smoothstep(hw-aa,hw+aa,d))*min(1.,s.a*1.6),in_=smoothstep(-aa,aa,sd);
 // a soft rim inside the border keeps the picture itself visible in the middle
 float fa=mix(.15,uMax,near)*(s.g>.5?1.:.85)+s.b*.16;fa*=mix(1.,.6+1.25*(1.-smoothstep(0.,mix(3.4,5.,hi),sd)),1.-near);
 vec3 fc=mix(vec3(.17,.24,.36),mix(vec3(.0,.50,.25),vec3(.0,.42,.19),near),s.g)*(1.+.35*s.b),lc=mix(vec3(.80,.87,.96),vec3(1.),max(s.g,hi));float F=in_*s.a*clamp(fa,0.,.86);
 float o=max(F*(1.-L),L*.97)*uPG*seen();if(o<.004)discard;vec3 k=mix(fc,lc,L);k*=mix(1.,.6,uNight);gl_FragColor=vec4(k,o);}
`;function Nb(){return new Ke({transparent:!0,depthWrite:!1,side:sn,uniforms:{uPoly:hi.uPoly,uInf:hi.uInf,uTile:hi.uTile,uPG:hi.uPG,uPx:It.uPx,uMax:hi.uMax,uNight:It.uNight,uLift:hi.uLift,...mh()},vertexShader:"attribute float aI;uniform float uLift;varying vec3 vO;flat varying float vI;void main(){vO=position;vI=aI;vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;float l=length(v.xyz);vec4 q=projectionMatrix*vec4(v.xyz*(1.-min(.5,uLift/l)),1.);gl_Position.z=q.z/q.w*gl_Position.w;}",fragmentShader:na+"uniform float uNight;"+Db})}function Ub(i,t){let e=[],n=i.map((s,r)=>{let a=[];for(let o=0;o<s.length;o+=2){let l=s[o],c=s[o+1],u=null,f=1.1;for(let h of e){if(h.p.has(r)){Lo(h.x-l,h.z-c)<.05&&(u=h);continue}let d=Lo(h.x-l,h.z-c);d<f&&(f=d,u=h)}u||e.push(u={x:l,z:c,k:0,p:new Set}),u.p.has(r)||(u.x=(u.x*u.k+l)/(u.k+1),u.z=(u.z*u.k+c)/(u.k+1),u.k++,u.p.add(r)),a[a.length-1]!==u&&a.push(u)}return a[0]===a[a.length-1]&&a.pop(),a});for(let s=0;s<6;s++)for(let r of e){let a=null;n.forEach((o,l)=>{if(!r.p.has(l))for(let c=0;c<o.length;c++){let u=o[c],f=o[(c+1)%o.length],h=f.x-u.x,d=f.z-u.z,p=h*h+d*d;if(p<9)continue;let x=((r.x-u.x)*h+(r.z-u.z)*d)/p;if(x<.01||x>.99)continue;let g=Lo(r.x-u.x-h*x,r.z-u.z-d*x);g<.9&&(!a||g<a.d)&&(a={d:g,a:u,b:f,u:x})}}),a&&(r.t=a,r.x=a.a.x+(a.b.x-a.a.x)*a.u,r.z=a.a.z+(a.b.z-a.a.z)*a.u)}for(let s of e)s.y=t(s.x,s.z);for(let s=0;s<12;s++)for(let r of e)r.t&&(r.y=r.t.a.y+(r.t.b.y-r.t.a.y)*r.t.u);return n}var Rh=class{constructor(t,{mob:e=!1}={}){this.W=t,this.mob=e,this.on=!1,this.changed=()=>{},this.air=new Sh(t,{mob:e,changed:()=>this.changed()}),this.view=new Th(t,this.air,{mob:e})}start(t,e="",n=()=>{}){this.base=t,this.v=e;let s=0,r=()=>n(++s/6);this.p0=fetch(t+"index.json"+e).then(a=>a.json()).then(async a=>{let o=await fetch(t+a.gr.file+"?v="+a.v).then(l=>l.arrayBuffer());return r(),[a,o]}),this.pv=this.view.load(t,e).then(r).then(r),this.pa=this.air.load(t,e,()=>r());for(let a of[this.p0,this.pv,this.pa])a.catch(()=>{});return this}async load(){let[t,e]=await this.p0,n=t.gr.w*t.gr.h,s=new Int16Array(e,n*2,t.g5.w*t.g5.h);this.near=new Float32Array(s.length);for(let a=0;a<s.length;a++)this.near[a]=s[a]/100;this.J=t,await this.pv,this.plots(),It.uHm.value=this.view.tH;let r=0;return await Promise.race([this.pa.then(()=>{r=1}),new Promise(a=>setTimeout(a,4500))]),r||await this.air.known,this}plots(){let t=this.W,e=t.meta.plots,n=t.tid,s=n.length,r=this.J.g5,a=[],o=new Float32Array(s*4),l=Float32Array.from(this.near),c=(_,M)=>{let y=B0((_+820)/r.s,0,r.w-1.001),S=B0((M+320)/r.s,0,r.h-1.001),w=y|0,v=S|0,b=y-w,P=S-v,A=v*r.w+w;return(l[A]*(1-b)+l[A+1]*b)*(1-P)+(l[A+r.w]*(1-b)+l[A+r.w+1]*b)*P},u=Ub(n.map(_=>e[_].r),c),f=[],h=[],d=[],p=2.4;u.forEach((_,M)=>{let y=_.length;o[4*M]=a.length/4,o[4*M+1]=y;let S=0;_.forEach((I,C)=>{let L=_[(C+1)%y];a.push(I.x,I.z,L.x,L.z),S+=I.x*L.z-L.x*I.z});let w=S>0?1:-1,v=f.length/3,b=(I,C)=>{let L=Lo(C.x-I.x,C.z-I.z);return[(C.z-I.z)/L*w,-(C.x-I.x)/L*w]};for(let I of _)f.push(I.x,I.y,I.z),h.push(M);let P=ja.triangulateShape(_.map(I=>new kt(I.x,I.z)),[]);for(let I of P){d.push(v+I[0],v+I[1],v+I[2]);let[C,L,U]=I.map(B=>_[B]),k=(L.z-U.z)*(C.x-U.x)+(U.x-L.x)*(C.z-U.z);if(!(Lb(k)<1e-6))for(let B=Io(0,O0((Ah(C.z,L.z,U.z)+320)/r.s));B<=Ah(r.h-1,(Io(C.z,L.z,U.z)+320)/r.s+1);B++)for(let F=Io(0,O0((Ah(C.x,L.x,U.x)+820)/r.s));F<=Ah(r.w-1,(Io(C.x,L.x,U.x)+820)/r.s+1);F++){let q=F*r.s-820,W=B*r.s-320,Z=((L.z-U.z)*(q-U.x)+(U.x-L.x)*(W-U.z))/k,st=((U.z-C.z)*(q-U.x)+(C.x-U.x)*(W-U.z))/k,ft=1-Z-st;Z>=-.02&&st>=-.02&&ft>=-.02&&(this.near[B*r.w+F]=Z*C.y+st*L.y+ft*U.y)}}let A=f.length/3;_.forEach((I,C)=>{let L=b(_[(C+y-1)%y],I),U=b(I,_[(C+1)%y]),k=L[0]+U[0],B=L[1]+U[1],F=Lo(k,B)||1;k/=F,B/=F;let q=p/Io(.4,k*U[0]+B*U[1]);f.push(I.x+k*q,I.y,I.z+B*q),h.push(M)});for(let I=0;I<y;I++){let C=(I+1)%y;d.push(v+I,A+I,v+C,v+C,A+I,A+C)}});let x=(_,M,y,S,w)=>{let v=new Ui(_,M,y,S,w);return v.needsUpdate=!0,v};hi.uPoly.value=x(new Float32Array(a),a.length/4,1,wn,Sn),hi.uInf.value=x(o,s,1,wn,Sn),hi.uTile.value=t.tt;let g=new Ae;g.setAttribute("position",new Ht(f,3)),g.setAttribute("aI",new Ht(h,1)),g.setIndex(d);let m=this.pm_=new _e(g,Nb());m.frustumCulled=!1,m.renderOrder=2,m.matrixAutoUpdate=!1,m.layers.enable(2),m.visible=!1,t.scene.add(m)}};var{PI:yT,min:td,max:Do,abs:la,tan:MT,atan:bT}=Math,ed=(i,t,e)=>i<t?t:i>e?e:i;var No=V,Ch=cn,Ph=class{constructor(t,e,n,s,r){this.W=t,this.R=e,this.cam=n,this.PH=s,this.h=r,this.i=-1,this.p=new No,this.q=new Ch,this.rate=1.35,this.best={}}async load(){let t=this.R.base,e=this.R.v,n=this.J=await fetch(t+"flights.json"+e).then(d=>d.json());this.d=new Float32Array(await fetch(t+"flights.bin"+e).then(d=>d.arrayBuffer())),this.F=n.f;let s=this.W,r=s.meta.plots,a=s.g,o=new Ch,l=new No,c=.5/n.f,u=c/n.asp,f=this.h.mob()?.68:.85;this.best={};let h=13;for(let d in r){if(d==="225")continue;let p=r[d],x=a.at(p.c[0],p.c[1]),g=null,m=null;n.c.forEach((M,y)=>{let S=Math.ceil((M.a||0)*n.hz),w=[],v=[];for(let A=S;A<M.m;A+=6){let I=(M.o+A)*7,C=this.d;l.set(p.c[0]-C[I],x-C[I+1],p.c[1]-C[I+2]);let L=l.length();l.applyQuaternion(o.set(-C[I+3],-C[I+4],-C[I+5],C[I+6]));let U=-l.z,k=l.x/U/c,B=l.y/U/u;w.push(U>5&&la(k)<f&&la(B)<.8?(1-.55*Do(la(k)*.85/f,la(B)))*ed(150/L,.15,1.6):0),v.push(L)}let b=0,P=0;for(let A=0;A<w.length;A++)if(w[A]>.12){b++,P+=w[A];let I=(S+6*(A-b+1))/n.hz;if((!m||P>m.s)&&(m={i:y,t:I,s:P,D:v[A]}),b>=h){let C=0;for(let L=A-h+1;L<=A;L++)C+=w[L];(!g||C>g.s)&&(g={i:y,t:(S+6*(A-h+1))/n.hz,s:C,D:v[A-(h>>1)]})}}else b=P=0});let _=g||(m&&m.s>3?m:null);if(_){let M=n.c[_.i],y=this.d,S=Math.ceil(_.t*n.hz),w=0,v=td(M.m,S+n.hz*30);for(;S<v&&w<6;S++){let b=(M.o+S)*7;l.set(p.c[0]-y[b],x-y[b+1],p.c[1]-y[b+2]).applyQuaternion(o.set(-y[b+3],-y[b+4],-y[b+5],y[b+6]));let P=-l.z;w=P>5&&la(l.x/P/c)<f*1.04&&la(l.y/P/u)<.88?0:w+1}_.e=Do(_.t+4,(S-w)/n.hz-.3),_.t=Do(M.a||0,_.t-1.6),this.best[d]=_}}return this.build(),this}pose(t,e,n,s){let r=this.J.c[t],a=ed(e*this.J.hz,0,r.m-1.001),o=a|0,l=a-o,c=this.d,u=(r.o+o)*7,f=u+7;n.set(c[u]+(c[f]-c[u])*l,c[u+1]+(c[f+1]-c[u+1])*l,c[u+2]+(c[f+2]-c[u+2])*l),s.set(c[u+3],c[u+4],c[u+5],c[u+6]).slerp(this.tq||(this.tq=new Ch),0),this.tq.set(c[f+3],c[f+4],c[f+5],c[f+6]),s.slerp(this.tq,l)}build(){let t=this.v=document.createElement("video");Object.assign(t,{muted:!0,playsInline:!0,crossOrigin:"anonymous",preload:"auto",loop:!1}),t.setAttribute("playsinline",""),t.setAttribute("muted","");for(let n of["seeked","loadeddata","canplay"])t.addEventListener(n,()=>{this.last=-1,this.on&&this.h.wake()});let e=this.t=new Wa(t);e.colorSpace=un,e.generateMipmaps=!1,e.minFilter=e.magFilter=$e,e.flipY=!1,this.live={p:this.p,q:this.q,R:new Kt,L:new No(this.J.f,this.J.k,1),tex:e}}src(t){let e=this.J.c[t],n=navigator.connection||{},s=this.h.mob()||n.saveData||/2g|3g/.test(n.effectiveType||""),r=Do(this.W.w,this.W.h*this.J.asp)*td(devicePixelRatio||1,2);return this.R.base+`f${e.id}.${r>1900&&!s?"h":"m"}.mp4`}open(t,e=0,n=null,s=null){e=Do(e,this.J.c[t].a||0);let r=this.i!==t;this.i=t,r&&(this.v.src=this.src(t)),this.at=e,this.vt=void 0;let a=()=>{this.v.currentTime=e};this.v.readyState>0?a():this.v.addEventListener("loadedmetadata",a,{once:!0}),this.v.playbackRate=this.rate,this.on=!0,this.shown=!1,this.done=!1,this.t0=performance.now(),this.t1=e,this.stop=s,this.last=-1,this.focus=n,this.play(),this.put(e),this.h.wake()}view(t,e,n){this.i0=this.i,this.i=t,this.put(td(e,this.J.c[t].dur-.1));let[s,r,a]=this.PH.frame(this.live,n),o=this.cam.from(this.p,this.q,this.live.L.x*s,r,a);return this.i=this.i0,o}eye(){let t=new No(0,0,-1).applyQuaternion(this.q),e=this.W.g,n=5;for(;n<340&&this.p.y+t.y*n>e.at(this.p.x+t.x*n,this.p.z+t.z*n);)n+=2;return new No(this.p.x+t.x*n,e.at(this.p.x+t.x*n,this.p.z+t.z*n),this.p.z+t.z*n)}put(t){this.pose(this.i,t,this.p,this.q),this.live.R.setFromMatrix4((this.m4||(this.m4=new ge)).makeRotationFromQuaternion((this.qi||(this.qi=new Ch)).copy(this.q).invert()))}play(){let t=this.v.play();t&&t.catch(e=>{this.on&&e&&e.name!=="AbortError"&&this.h.no()})}time(){return this.v.readyState>1?this.vt??this.v.currentTime:this.at}watch(){if(this.v.requestVideoFrameCallback&&!this.wt){this.wt=!0;let t=(e,n)=>{this.vt=n.mediaTime,this.vn=performance.now(),this.on?this.v.requestVideoFrameCallback(t):this.wt=!1};this.v.requestVideoFrameCallback(t)}}step(t){if(!this.on)return!1;let e=this.v,n=e.readyState>1&&!e.paused,s=this.time(),r=performance.now()-this.t0;return this.watch(),this.shown?!this.done&&(e.ended||this.stop!=null&&s>=this.stop)?(this.done=!0,this.h.over(),!0):this.last!==s?(this.last=s,this.put(s),this.cam.ext&&this.cam.apply(),!0):n?2:!1:e.readyState>2&&!e.seeking&&!e.paused&&r>420&&e.currentTime>=this.t1-.3?(this.shown=!0,this.put(s),this.PH.show(this.live,this.focus||this.eye(),{ms:ed(1500-r*.35,850,1400),run:this.cam.busy()}),this.h.began(),!0):(r>9e3&&this.h.no(),!1)}close(){this.on&&(this.shown&&this.put(this.time()),this.on=!1,this.shown=!1,this.v.pause())}};var{PI:Fo,min:z0,max:Ns,abs:Uo,hypot:k0,sin:H0,cos:G0,atan:Fb,atan2:nd,exp:Ih,log:Lh}=Math,cr=16/9,Nh=(i,t,e)=>i<t?t:i>e?e:i,Xi=i=>({value:i}),lr=V;var V0=Kt,Dh=ge,W0=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,$0=(i,t,e)=>{let n=Nh((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ob=i=>(i=(i+Fo)%(2*Fo),i<0?i+Fo:i-Fo),Bb="varying vec2 s;void main(){s=position.xy;gl_Position=vec4(position.xy,0.,1.);}",zb=`varying vec2 s;uniform mat4 uPI;uniform mat3 uCR,uR;uniform vec3 uCP,uC,uPL,uL;uniform sampler2D uT;uniform float uK,uSoft;
void main(){vec4 p=uPI*vec4(s,-1.,1.);vec3 d=uCR*(p.xyz/p.w);float dn=d.y-uPL.x*d.x-uPL.y*d.z,h=uCP.y-uPL.x*uCP.x-uPL.y*uCP.z-uPL.z,t=dn<-1e-5?max(0.,-h/dn):1e7;
 vec3 q=uR*(t<3e4?uCP+d*t-uC:d);float v=-q.z;vec2 n=q.xy/max(1e-4,-q.z);n*=(1.+uL.y*min(dot(n,n),1.5))*uL.x;vec2 o=max(abs(n)-vec2(.5,${(.5/cr).toFixed(6)}),0.);float c=v>0.?1.-smoothstep(0.,.03,length(o)):0.;
 gl_FragColor=vec4(texture2D(uT,clamp(vec2(n.x+.5,.5-n.y*${cr.toFixed(6)}),.002,.998)).rgb,uK*mix(1.,c,uSoft));if(gl_FragColor.a<.004)discard;}`,Uh=class{constructor(t,e,n){this.W=t,this.cam=e,this.h=n,this.on=!1,this.cur=null,this.tr=null,this.gh=null,this.fr=null,this.foc=null,this.vw={S:0,u:.5,v:.5};let s=this.u={uPI:Xi(new Dh),uCR:Xi(new V0),uR:Xi(new V0),uCP:Xi(new lr),uC:Xi(new lr),uPL:Xi(new lr),uL:Xi(new lr),uT:Xi(null),uK:Xi(1),uSoft:Xi(0)},r=new Ae;r.setAttribute("position",new Ht([-1,-1,0,3,-1,0,-1,3,0],3));let a=new _e(r,new Ke({uniforms:s,vertexShader:Bb,fragmentShader:zb,transparent:!0,depthTest:!1,depthWrite:!1}));a.frustumCulled=!1,this.sc=new Ys,this.sc.add(a)}F(t,e){return new lr(t,this.W.g.at(t,e),e)}film(){let t=this.gh;if(t)return{P:t.P,k:t.k*(1-$0(0,1,t.t))};if(!this.on)return null;let e=this.tr,n=e?e.P:this.cur;return n?{P:n,k:e?$0(.28,.94,W0(e.t)):1}:null}paint(t){let e=this.u,n=this.W.cam,s=t.P,r=n.layers.mask;n.layers.set(0),e.uPI.value.copy(n.projectionMatrixInverse),e.uCR.value.setFromMatrix4((this.m0||(this.m0=new Dh)).makeRotationFromQuaternion(n.quaternion)),e.uCP.value.copy(n.position),e.uR.value.copy(s.R),e.uC.value.copy(s.p),e.uL.value.copy(s.L),e.uT.value=s.tex,e.uK.value=t.k,e.uSoft.value=t.k<1?1:0,this.W.r.render(this.sc,n),n.layers.mask=r}see(t,e){let n=e.clone().sub(t.p).applyMatrix3(t.R),s=-n.z;if(s<4)return null;let r=n.x/s,a=n.y/s,o=(1+t.L.y*z0(r*r+a*a,1.5))*t.L.x;return{u:r*o+.5,v:.5-a*o*cr}}lo(){let t=this.fr,e=t.W-t.l-t.r,n=t.H-t.t-t.b;return Ns(e,n*cr)*1.012}mid(){let t=this.fr;return[(t.cl+t.W-t.cr)/2,(t.ct+t.H-t.cb)/2]}aim(t,e){let n=e&&this.see(t,e);return{S:this.lo(),u:n?n.u:.5,v:n?n.v:.5}}put(t){let e=this.fr,n=.994*.5*t.S,s=n/cr,[r,a]=this.mid();return[Nh(r+(.5-t.u)*t.S,e.W-e.r-n,e.l+n),Nh(a+(.5-t.v)*t.S/cr,e.H-e.b-s,e.t+s)]}frame(t,e){this.fr={...this.h.free()};let n=this.aim(t,e);return[n.S,...this.put(n)]}clamp(){let t=this.vw,[e,n]=this.mid();t.S=this.lo();let[s,r]=this.put(t);return t.u=.5-(s-e)/t.S,t.v=.5-(r-n)*cr/t.S,[s,r]}proj(t,e,n,s,r){let a=this.W,o=2,l=9e3,c=2*t.L.x*e;return r.set(c/a.w,0,1-2*n/a.w,0,0,c/a.h,2*s/a.h-1,0,0,0,-(l+o)/(l-o),-2*l*o/(l-o),0,0,-1,0)}show(t,e,n={}){let s=this.W.cam;this.gh=null,this.foc=e,this.fr={...this.h.free()},this.vw=this.aim(t,e),this.tr={P:t,from:{p:s.position.clone(),q:s.quaternion.clone(),m:s.projectionMatrix.clone()},t:0,ms:this.h.still()?0:n.ms||1100,F:e.clone(),run:n.run},this.on=!0,this.cam.tw=null,this.cam.spin=!1,this.cam.ext=r=>this.drive(r),this.plane(e),this.h.enter(),this.tr.ms||this.land(),this.h.wake()}land(){this.cur=this.tr.P,this.tr=null,this.cam.apply()}drop(t=460){if(!this.on)return;let e=this.film(),n=e&&e.P;this.tr=null,this.on=!1,this.cur=null,this.foc=null,this.cam.ext=null,It.uTall.value=1,this.gh=n&&e.k>.02?{P:{p:n.p.clone(),q:n.q.clone(),R:n.R.clone(),L:n.L,tex:n.tex},k:e.k,t:0,ms:this.h.still()?1:t}:null,this.h.left(),this.h.wake()}plane(t){let e=this.W.g,n=45,s=(e.at(t.x+n,t.z)-e.at(t.x-n,t.z))/(2*n),r=(e.at(t.x,t.z+n)-e.at(t.x,t.z-n))/(2*n),a=0,o=0;for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let u=t.x+l*15,f=t.z+c*15;a+=e.at(u,f)-s*u-r*f,o++}this.u.uPL.value.set(s,r,a/o)}drive(t){let e=this.tr,n=e?e.P:this.cur,[s,r]=this.clamp(),a=this.proj(n,this.vw.S,s,r,this.m1||(this.m1=new Dh)),o=n.p,l=n.q;if(e&&e.t<1){let f=e.run?1-(1-e.t)**3:W0(e.t),h=e.F,d=e.from,p=d.p.clone().sub(h),x=n.p.clone().sub(h),g=k0(p.x,p.z),m=k0(x.x,x.z),_=nd(p.x,p.z),M=_+Ob(nd(x.x,x.z)-_)*f,y=Ih(Lh(Ns(1,g))*(1-f)+Lh(Ns(1,m))*f),S=Ih(Lh(Ns(1,p.y))*(1-f)+Lh(Ns(1,x.y))*f);o=new lr(h.x+y*H0(M),h.y+S,h.z+y*G0(M)),l=d.q.clone().slerp(n.q,f);let w=this.m2||(this.m2=new Dh),v=w.elements,b=d.m.elements,P=a.elements;for(let U=0;U<16;U++)v[U]=b[U]+(P[U]-b[U])*f;let A=(U,k,B)=>{let F=h.clone().sub(U).applyQuaternion(k.clone().invert());return F.z>-1?null:[(B[0]*F.x+B[8]*F.z)/-F.z,(B[5]*F.y+B[9]*F.z)/-F.z]},I=A(d.p,d.q,b),C=A(n.p,n.q,P),L=A(o,l,v);I&&C&&L&&Ns(Uo(I[0]),Uo(I[1]))<1.6&&(v[8]+=L[0]-(I[0]+(C[0]-I[0])*f),v[9]+=L[1]-(I[1]+(C[1]-I[1])*f)),t.projectionMatrix.copy(w)}else t.projectionMatrix.copy(a);t.position.copy(o),t.quaternion.copy(l),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.fov=2*Fb(1/t.projectionMatrix.elements[5])*180/Fo,t.near=2,t.far=9e3,t.updateMatrixWorld(),It.uCam.value.copy(t.position);let c=new lr(0,0,-1).applyQuaternion(t.quaternion),u=nd(-c.x,-c.z);It.uAz.value.set(G0(u),H0(u)),It.uTall.value=Nh(.62/Ns(.2,-c.y),1,1.75)}step(t){if(this.gh){let a=this.gh;if((this.on||!this.W.wait||!this.W.wait()||(a.w=(a.w||0)+t)>1.1)&&(a.t+=t*1e3/a.ms),this.gh.t>=1&&(this.gh=null),!this.on)return!0}if(!this.on)return!1;let e=!1,n=this.h.free(),s=this.fr;for(let a in n){let o=n[a]-s[a];Uo(o)>.4?(s[a]=a==="W"||a==="H"||this.h.still()?n[a]:s[a]+o*(1-Ih(-t*10)),e=!0):s[a]=n[a]}let r=this.tr;if(r)r.t=z0(1,r.t+t*1e3/Ns(1,r.ms)),e=!0,r.t>=1&&this.land();else if(this.cur){let a=this.foc&&this.see(this.cur,this.foc),o=a&&a.u>0&&a.u<1?a.u:.5,l=a&&a.v>0&&a.v<1?a.v:.5,c=1-Ih(-t*2),u=this.vw.u,f=this.vw.v;this.vw.u+=(o-u)*c,this.vw.v+=(l-f)*c,this.clamp(),Uo(this.vw.u-u)+Uo(this.vw.v-f)>1e-4&&(e=!0)}return e&&this.cam.apply(),e}};var Oh=new URL(import.meta.url).search,at=i=>document.getElementById(i),Zi=new URLSearchParams(location.search),kb=new URLSearchParams(location.hash.slice(1)),Ge=document.documentElement,Hb="962797033330",ud="+962797033330",ko=location.origin+location.pathname.replace(/index\.html$/,"");var Gb="https://maps.app.goo.gl/y7iQ64bgqMbDWtWJA",Go={get(i){try{return localStorage.getItem("gl3d_"+i)}catch{return null}},set(i,t){try{localStorage.setItem("gl3d_"+i,t)}catch{}}},R={v:"home",pid:null,gid:-1,crit:null,res:null,near:!1,q:"",chip:"",sort:"asc",list:[],h:12,day:0,live:!0,o:{...u0},season:0,eye:1,hov:null,tv:Zi.has("tv"),still:matchMedia("(prefers-reduced-motion:reduce)").matches,home:!0,hero:!0,bm:Zi.has("built")?1:0,fid:null,open:Zi.has("q")},ca=Zi.get("view")==="draw",Fe=null,Jt=null,ce=null,Ct=!1,Xe=null,N=Tn.ar,rn,gt,Q,G,Be,Os;var jt=!1,kh,fd=[],ui="peek",Ki=0,ti={},Oe=!0,fr=0,Hh=0,Q0=0,zn=null,Yi=null,ur=null,Us=0,kn=null,ad=[],Ee=null,ha=null,id=0,Ji=1,Xh=matchMedia("(pointer:coarse)").matches,qn=(i,t,e)=>i<t?t:i>e?e:i,sd=(i,t,e)=>{let n=qn((e-i)/(t-i),0,1);return n*n*(3-2*n)},tg=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),zs=i=>`https://wa.me/${Hb}?text=${encodeURIComponent(i)}`;var q0=i=>{let t=Math.round(i*60);return Math.floor(t/60)%24+":"+String(t%60).padStart(2,"0")},fi=(i,t="",e="")=>{let n=[i&&"plot="+i,e,N===Tn.en&&"lang=en"].filter(Boolean).join("&");return ko+(n?"?"+n:"")+(t?"#"+t:"")},eg=i=>`https://www.google.com/maps/dir/?api=1&destination=${i.ll[0]},${i.ll[1]}`,ng=i=>!!i&&Object.entries(rn.vst[i]||{}).every(([t,e])=>gt[t]&&gt[t].st===e),Yh=i=>N===Tn.en?i.replace(/،/g,","):i,pa=i=>i.a?`${Wn(i.a)} ${N.m2}`:"",Zo=i=>Wn(Math.round(i.a*rn.price/10)*10),Vb=()=>{let i=Ff();return[[i.y,i.m,i.d],[i.y,6,21],[i.y,12,21]]},Zh=()=>Vb()[R.day],Gh="",Oo=[];function ig(){let i=Q.night>.55&&!Ct?"1":"0";Ge.dataset.n!==i&&(Ge.dataset.n=i,document.querySelector("meta[name=theme-color]").content=i==="1"?"#152132":"#eef3f0")}function ei(i,t=!0){R.h=i;let e=Zh();Q.setSun(e[0],e[1],e[2],i),ig(),t&&sg(),Q.sunMark(Us),Oe=!0,Kh()}function Vh(i,t=1200,e){if(Ct){e&&e();return}if(R.still||t<=0){ei(i),e&&e();return}zn={a:R.h,b:i,t:0,ms:t,then:e},ye()}function dd(){let i=Zh();ha=P0(i[0],i[1],i[2],N.dir==="rtl"),at("sD").innerHTML=ha.svg+'<i id="sK"></i>',Q&&Q.path(i[0],i[1],i[2]),at("sS").innerHTML=N.days.map((t,e)=>`<button data-a="day" data-i="${e}" class="${R.day===e?"on":""}">${t}</button>`).join(""),sg()}function sg(){if(!ha)return;let i=R.h,[t,e]=[ha.r,ha.s],n=N.parts,s=i<t-1.3||i>=21.5?0:i<t+.1?1:i<t+2.6?2:i<11.6?3:i<14.2?4:i<e-.7?5:i<e+.45?6:7;at("sT").textContent=q0(i),at("sP").textContent=n[s];let[r,a]=ha.at(qn(i,ci,Ds));a=Math.min(a,.74),r=qn(r,.035,.965);let o=at("sK");o.style.cssText=`position:absolute;left:${r*100}%;top:${a*100}%;width:26px;height:26px;margin:-13px;border-radius:50%;background:${Q&&Q.alt>-1?"var(--go)":"var(--bg)"};border:2px solid ${Q&&Q.alt>-1?"var(--bg)":"var(--go)"};box-shadow:0 0 0 1.5px var(--go)`,at("sD").setAttribute("aria-valuenow",Math.round(i*60)),at("sD").setAttribute("aria-valuetext",q0(i)+" "+n[s]),at("sD").setAttribute("aria-label",N.sunT)}function Wb(){let i=at("sD"),t=!1,e=s=>{let r=i.getBoundingClientRect(),a=qn((s-r.left)/r.width,0,1);N.dir==="rtl"&&(a=1-a),R.live=!1,zn=null,ei(ci+a*(Ds-ci)),ye()};i.addEventListener("pointerdown",s=>{Ee||(t=!0,i.setPointerCapture(s.pointerId),at("sunbar").classList.add("open"),ua=1,e(s.clientX),an(!1))}),i.addEventListener("pointermove",s=>t&&e(s.clientX));let n=()=>{t=!1,ua=0,ye()};i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("keydown",s=>{let r=(s.key==="ArrowRight"?1:s.key==="ArrowLeft"?-1:0)*(N.dir==="rtl"?-1:1)||(s.key==="ArrowUp"?1:s.key==="ArrowDown"?-1:0);r&&(s.preventDefault(),R.live=!1,ei(qn(R.h+r*.25,ci,Ds)),ye())})}var ua=0;function ye(){Q0=performance.now(),!fr&&!document.hidden&&(Hh=performance.now(),fr=requestAnimationFrame(Jh))}var Kh=()=>{!fr&&!document.hidden&&(Hh=performance.now(),fr=requestAnimationFrame(Jh))},$b=i=>!R.still&&(R.tv||Ee||i-Q0<45e3),Bo=0,Fh=[],X0=!1,_n=null,od=null;function Jh(i){if(R.shoot){fr=0;return}fr=-1;let t=(i-Hh)/1e3;Hh=i;let e=t;t=qn(t,0,.1);let n=!1;if(G.step(t)&&(n=!0,Oe=!0),Jt){let a=Jt.step(t);a&&(n=!0,a!==2&&(Oe=!0))}if(ce&&ce.step(t)&&(n=Oe=!0),Ct){Fe.air.goal!==Fe.air.bk&&!(Fe.air.goal&&Fe.air.hb.st!==2)&&_n.keepOld(G.W.cam),Fe.air.step()&&(Oe=!0);let a=Fe.air.goal&&Fe.air.bk===0||Jt.on&&!Jt.shown&&i-Jt.t0>1500;a!==X0&&(X0=a,Ge.classList.toggle("busy",!!a))}let s=ce&&ce.on&&!ce.tr;if(Ct&&!s&&_n.busy&&(Oe=!0),zn){zn.t+=t*1e3;let a=qn(zn.t/zn.ms,0,1),o=a<.5?2*a*a:1-(-2*a+2)**2/2;if(ei(zn.a+(zn.b-zn.a)*o),n=!0,a>=1){let l=zn.then;zn=null,l&&l()}}Yi&&(Yi.t+=t,It.uGrow.value=qn(Yi.t/Yi.d,0,1),Q.dirtyShadow=!0,Oe=n=!0,Yi.t>=Yi.d&&(Yi=null,It.uGrow.value=1)),ur!==null&&(ur+=t/.9,Be.grow(ur),Oe=n=!0,ur>=1&&(ur=null)),pd(t)&&(n=Oe=!0),Math.abs(ua-Us)>.01?(Us+=(ua-Us)*(1-Math.exp(-t*6)),Q.sunMark(Us),n=Oe=!0):Us!==ua&&(Us=ua,Q.sunMark(Us),Oe=!0),Ee&&Ee.tick&&Ee.tick(t);let r=!Ct&&$b(i);if(r?(It.uTime.value+=t,!n&&jt?Bo^=1:Bo=0,(!Bo||n)&&(Q.moveCars(n||!jt?t:t*2),Oe=!0)):Bo=0,Ct&&(Q.house3=Be.pl&&R.pid&&gt[R.pid]?gt[R.pid].c:null,Q.now=i),Oe&&!(Bo&&!n)){if(Q.dirtyShadow&&(!Ct||Q.house3)){let a=G.s;G.k>.55&&G.st?Q.fitShadow(G.st.x,G.st.z,190):Ct?Q.fitShadow(gt[R.pid].c[0],gt[R.pid].c[1],120):Q.fitShadow(a.x,a.z,a.D)}if(Q.render(),Xb(),Oe=!1,Ct)s||_n.pace(e),od&&od(e,i);else if((n||r)&&(Fh.push(e),Fh.length>=20)){let a=Fh.slice().sort((o,l)=>o-l)[10];if(Fh=[],a>.034&&a<.5){let o=jt?.9:.85;++id>1&&Ji>o&&(id=0,Ji=Math.max(o,Ji-.25),Oe=!0,Q.resize(Q.w,Q.h,Ji))}else id=0}}fr=n||r||Oe||Ee||Jt&&Jt.on&&!Jt.shown||Ct&&!s&&_n.busy?requestAnimationFrame(Jh):0}function qb(){if(!Zi.has("fps"))return;let i=document.createElement("pre"),t=Q.r.getContext(),e=t.getExtension("WEBGL_debug_renderer_info"),n=e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):"";i.style.cssText="position:fixed;left:8px;bottom:38%;z-index:99;margin:0;padding:8px 10px;background:#fff;color:#10261b;border:1px solid #00874b;font:12px/1.5 ui-monospace,monospace;direction:ltr;text-align:left;pointer-events:none;white-space:pre-wrap;max-width:74vw",document.body.append(i);let s=[],r=0,a=99,o=0,l=0;od=(c,u)=>{if(c<=0||c>.5||(s.push(c),l++,c>.034&&o++,u-r<500||s.length<8))return;r=u;let f=s.reduce((p,x)=>p+x)/s.length,h=Math.max(...s),d=_n;s=[],a=Math.min(a,1/f),i.textContent=`${Math.round(1/f)} fps, slowest step ${Math.round(h*1e3)} ms
lowest ${Math.round(a)} fps, slow steps ${Math.round(100*o/l)}%
power ${Math.round(d.U/1e3)}k ${d.one_?"all at once":"in parts"}, ${d.cr}x
picture ${d.f?Math.round(d.f.n/1e3)+"k points, "+Math.round(d.st.ms)+" ms":"-"}
screen ${Q.w}x${Q.h}x${devicePixelRatio}
${n}`}}function pd(i){let t=sd(300,1500,G.s.D),e=G.k,n=R.pid,s=R.res,r=new Set(s?s.map(x=>x.id):[]),a=R.gid>=0?new Set(rn.groups[R.gid]):null,o=!1,l=R.still?1:1-Math.exp(-i*7);Q.tid.forEach((x,g)=>{let m=gt[x],_=fd[g],M=.6+t*6.5,y=0,S=.95;m.st==="S"||n&&(R.v==="build"||R.v==="plot"&&e>.4)&&x===n?(M=0,S=0):e>.3?(M=.05,S=Math.max(0,.5*(1-e))):n&&R.v!=="home"?x===n?(M=.35,y=.35,S=.66):(M*=.6,S=R.v==="build"?.55:.9):a?a.has(x)&&m.st==="A"?(M+=5+t*9,y=.45):(M=.2,S=.34):s&&(r.has(x)?(M+=3+t*11,y=.4):(M=.2,S=.34)),kn&&kn.t-1.5-(m.c[0]+800)/1600*1.3<0&&(M=0,S=0),R.hov===x&&(M+=1.2+t*5,y=Math.max(y,.6)),Ct&&(M=0,S=m.st==="S"?0:n&&x===n?.62:Math.max(S,.5),e>.3&&(S*=1-e*.7),(R.v==="build"&&x===n||R.bm&&Xe&&Xe[x])&&(S=0));let w=[M,m.st==="A"?1:0,y,S];for(let v=0;v<4;v++){let b=w[v]-_[v];Math.abs(b)>.004?(_[v]+=v===1?b:b*l,o=!0):_[v]=w[v],Q.td[4*g+v]=_[v]}}),o&&(Q.tt.needsUpdate=!0,(G.s.D<900||kn)&&(Q.dirtyShadow=!0));let c=ce&&ce.on?200:Ct?G.o.D*1.35:G.s.D,u=Ct?3.2+30*sd(330,950,c):3.2,f=1-e*.75,h=sd(720,470,c);It.uLab.value!==f&&(It.uLab.value=f,o=!0),Math.abs(It.uArea.value-h)>.004&&(It.uArea.value=h,o=!0);{let x=hi.uLift,g=u-x.value;Math.abs(g)>.05?(x.value+=g*l,o=!0):x.value=u,Ct&&(It.uNear.value=x.value+1.3)}let d=R.pid&&(R.v==="plot"||R.v==="villa")?R.v==="plot"?1-e*.45:1:R.v==="build"?.35:0,p=Q.pU.uK;return Math.abs(p.value-d)>.004?(p.value+=(d-p.value)*l,o=!0):p.value=d,Q.dimM&&(Q.dimM.visible=R.v==="plot"&&e<.5&&!(R.bm&&Xe&&Xe[R.pid])),kn&&(kn.t+=i),o}function md(){let i=gt[225],t=(e,n,s,r={})=>{let a=document.createElement("div");a.className="pin",a.innerHTML=s,at("pins").append(a),ad.push({e:a,x:e,z:n,...r,up:r.y??12})};at("pins").innerHTML="",ad=[],t(i.c[0],i.c[1],`<button class="v" data-a="villa">${N.vTag}</button>`,{y:15,on:()=>(R.v==="home"&&!R.res&&!Ee||Ct&&R.v==="villa")&&!(ce&&ce.on)&&G.k<.2&&!kn}),t(-520,-35,`<button data-a="park">${N.park}</button>`,{y:13,on:()=>R.v==="home"&&!(ce&&ce.on)&&G.k<.2&&!R.res&&!kn&&!Ee});for(let[e,n,s]of[["\u0639\u0628\u062F\u0648\u0646","Abdoun",24],["\u0645\u0637\u0627\u0631 \u0627\u0644\u0645\u0644\u0643\u0629 \u0639\u0644\u064A\u0627\u0621","Queen Alia Airport",136],["\u0627\u0644\u0628\u062D\u0631 \u0627\u0644\u0645\u064A\u062A","Dead Sea",249]]){let r=s*Math.PI/180;t(0,0,`<span>${N===Tn.ar?e:n}</span>`,{az:r,on:()=>G.k>.9&&R.from!=="build"})}}function Xb(){let i=Q.w,t=Q.h,e=Q.cam,n=e.projectionMatrix.elements,s=e.matrixWorldInverse.elements;for(let r of ad){let a=r.on(),o=r.x,l=a?Q.g.at(r.x,r.z)+r.up:0,c=r.z;if(a&&r.az!==void 0&&G.st){let u=G.st,f=r.az*180/Math.PI;o=u.x+Math.cos((f-124.4)*Math.PI/180)*2500,c=u.z+Math.cos((f-214.4)*Math.PI/180)*2500,l=e.position.y+95}if(a){let u=s[0]*o+s[4]*l+s[8]*c+s[12],f=s[1]*o+s[5]*l+s[9]*c+s[13],h=s[2]*o+s[6]*l+s[10]*c+s[14];if(h>-1)a=!1;else{let d=((n[0]*u+n[8]*h)/-h*.5+.5)*i,p=(.5-(n[5]*f+n[9]*h)/-h*.5)*t;d<-40||d>i+40||p<30||p>t+30||gg(d,p)?a=!1:r.e.style.transform=`translate(${d.toFixed(1)}px,${(p-(r.az===void 0?26:0)).toFixed(1)}px)`}}r.v!==a&&(r.v=a,r.e.style.display=a?"":"none")}if(G.st&&kh){let r=l0(-Math.sin(G.st.a),-Math.cos(G.st.a));kh.textContent=N.DN[["N","NE","E","SE","S","SW","W","NW"][Math.floor((r+22.5)/45)%8]]}dS()}var Vo=()=>Ct&&R.v==="home"&&!R.open,gd=()=>jt||R.tv||Ee||Vo()?0:410;function Wo(){let i=Vo()?"1":"0";if(Ge.dataset.min!==i&&(Ge.dataset.min=i,!(jt||Ee||R.tv||!G))){if(G.in[N.dir==="rtl"?"r":"l"]=gd(),R.v==="home"){let t=R.home&&!kn&&!(Jt&&Jt.on);vg(),t&&ts(900)}Qe()}}var Bh=(i,t)=>{let e=gt[i],n=t&&t.length?t:Zb(i);return`<button class="row ${e.st}" data-a="plot" data-id="${i}">${R0(e)}<span><span class="n num">${i}</span><span class="tg" style="display:block">${n.map(Yb).join("\u060C ").replace(/، /g,N===Tn.ar?"\u060C ":", ")}</span></span><span class="r"><span class="a">${pa(e)}</span><br><span class="p">${e.a?N.from(Zo(e)):e.st==="A"?N.onReq:N.R}</span></span></button>`},Yb=i=>Array.isArray(i)?i[0]==="proj"?N.tags.proj(N.gN[i[1]]):N.tags[i[0]](i[1]):N.tags[i],Zb=i=>{let t=Os[i],e=[];return t.corner?e.push("corner"):t.two&&e.push("two"),t.walk<420&&e.push("park"),t.open>=46&&e.push("open"),t.flat&&e.push("flat"),e.length<2&&t.wide>=16&&e.push(["wide",t.wide]),!Ct&&e.length<2&&t.film&&ng(gt[i].vid)&&e.push("film"),e.slice(0,2)},Qi=()=>Object.keys(gt).filter(i=>gt[i].st==="A"),rg=()=>Object.keys(gt).filter(i=>gt[i].st==="R");function vd(){at("vHome").innerHTML=`${Ct?`<button class="bt sq hx" data-a="shut" aria-label="${N.close}">${qt("x")}</button>`:""}<h1>${N.h1}</h1><p class="sub" id="subT">${Ct?en.sub:N.sub}</p><div class="ask">${qt("search")}<input id="q" type="search" enterkeyhint="search" autocomplete="off" aria-label="${N.askL}" placeholder="${N.ask}" value="${tg(R.q)}"><button id="qx" data-a="qx" aria-label="${N.clear}" hidden>${qt("x")}</button>${_g?`<button id="mic" data-a="mic" aria-label="${N.mic}">${qt("mic")}</button>`:""}</div>
  <div class="chips" id="chips">${N.chips.map(i=>`<button data-a="chip" data-c="${i[0]}" class="${R.chip===i[0]?"on":""}">${i[1]}</button>`).join("")}</div><div class="cnt"><span id="cnt" aria-live="polite"></span><select id="sort" aria-label="${N.sort}">${N.sorts.map(i=>`<option value="${i[0]}" ${R.sort===i[0]?"selected":""}>${i[1]}</option>`).join("")}</select></div><div id="rows"></div><div class="ft" id="ft"></div>`,at("q").addEventListener("input",i=>{R.chip="",jh(i.target.value)}),at("q").addEventListener("keydown",i=>{i.key==="Enter"&&(i.target.blur(),R.crit&&R.crit.id?ag(R.crit.id):jt&&Hn("mid"))}),at("q").addEventListener("focus",()=>{an(!1),jt&&ui==="peek"&&Hn("mid")}),at("sort").addEventListener("change",i=>{R.sort=i.target.value,ps()}),ps()}function ps(){let i=R.chip==="proj"&&!R.q,t;if(at("chips").querySelectorAll("button").forEach(n=>n.classList.toggle("on",n.dataset.c===R.chip)),at("qx").hidden=!R.q,at("sort").hidden=i||R.near,i){at("cnt").textContent=N.gT,at("rows").innerHTML=`<p class="no" style="margin:0 0 10px">${N.gSub}</p><div class="rows">${rn.groups.map((n,s)=>{let r=n.filter(o=>gt[o].st==="A"),a=r.reduce((o,l)=>o+(gt[l].a||0),0);return`<button class="row" style="grid-template-columns:1fr auto" data-a="group" data-i="${s}"><span><span class="n">${N.grp} ${N.gN[s]}</span><span class="tg num" style="display:block">${n.join(", ")}</span></span><span class="r"><span class="a">${Wn(a)} ${N.m2}</span><br><span class="p">${N.gAv(r.length,n.length)}</span></span></button>`}).join("")}</div>`,at("ft").innerHTML="";return}let e={asc:(n,s)=>gt[n].a-gt[s].a,desc:(n,s)=>gt[s].a-gt[n].a,num:(n,s)=>n-s}[R.sort];if(R.res){let s=R.crit&&(R.crit.want.length||R.crit.near)&&R.sort==="asc"?R.res:[...R.res].sort((r,a)=>e(r.id,a.id));at("cnt").textContent=R.near?N.matchN(0):N.matchN(s.length),at("rows").innerHTML=(R.near?`<div class="none"><p>${N.none}</p><a class="bt" target="_blank" rel="noopener" href="${zs(N.noneM(R.q))}">${qt("wa")}${N.noneB}</a></div>`:"")+`<div class="rows">${s.map(r=>Bh(r.id,r.tags)).join("")}</div>`}else{t=Qi().sort(e),at("cnt").innerHTML=N.availN(t.length);let n=rg().sort((s,r)=>s-r);at("rows").innerHTML=`<div class="rows">${t.map(s=>Bh(s)).join("")}${n.map(s=>Bh(s,[])).join("")}</div>`}at("ft").innerHTML=`<button class="bt" data-a="about">${N.more}</button>`}function jh(i,t={}){R.q=i,R.gid=-1;let e=d0(i,rn.price);if(R.crit=e,R.near=!1,!i.trim()||e.empty&&!e.id)R.res=null,i.trim()&&!e.id&&i.trim().length>2&&(R.res=null);else if(e.want.includes("villa")&&!e.want.includes("proj")){if(R.res=null,t.go)return Bs()}else if(e.id||e.idm){let n=e.id||e.idm;R.res=gt[n]&&gt[n].st!=="S"&&gt[n].st!=="U"?[{id:n,s:1,tags:[]}]:[],R.res.length||(R.res=null)}else R.res=yh(e,Qi(),gt,Os,rn.groups),R.res.length||(R.near=!0,R.res=m0(e,Qi(),gt,Os,rn.groups));ps(),R.res&&R.res.length&&!t.noFly&&qo(R.res.map(n=>n.id)),ye()}function ag(i){if(i==="225")return Bs();gt[i]&&(gt[i].st==="A"||gt[i].st==="R")?ga(i):ms(N.noFind(i))}function Kb(i){if(an(!1),i==="villa")return Bs();if(R.chip===i){R.chip="",R.q="",at("q").value="",R.res=null,R.gid=-1,ps(),ts();return}if(R.chip=i,R.q="",at("q").value="",R.gid=-1,i==="proj")R.res=rn.groups.flat().filter(t=>gt[t].st==="A").map(t=>({id:t,s:1,tags:[]})),R.crit=null,ps(),qo(R.res.map(t=>t.id)),jt&&Hn("mid");else{let t={s600:{max:600,want:[]},corner:{want:["corner"]},park:{want:["park"]},open:{want:["open"]},morning:{want:["morning"]}}[i];R.crit={text:"",...t},R.res=yh(R.crit,Qi(),gt,Os,rn.groups),R.near=!1,ps(),qo(R.res.map(e=>e.id))}ye()}function ya(i,t){R.v=t,Wo(),at("vHome").hidden=!0;let e=at("vSub");e.hidden=!1,e.innerHTML=Yh(i),at("scroll").scrollTop=0,at("bList").hidden=!R.list.length,requestAnimationFrame(()=>gs()),Oe=!0,ye()}var Jb=(i,t,e)=>{let n=fi(i,t,e),s=i?N.shareT(i):N.shareAll;navigator.share&&Xh?navigator.share({title:s,text:s,url:n}).catch(()=>{}):(navigator.clipboard?navigator.clipboard.writeText(n):Promise.reject()).then(()=>ms(N.copied)).catch(()=>window.open(zs(s+`
`+n),"_blank","noopener"))},$o=(i,t=6)=>{let e=[];for(let n=0;n<i.r.length;n+=2){let s=Q.g.at(i.r[n],i.r[n+1]);e.push([i.r[n],s,i.r[n+1]],[i.r[n],s+t,i.r[n+1]])}return e},jb=(i,t)=>{let e=(t-i)%(2*Math.PI);return e>Math.PI&&(e-=2*Math.PI),e<-Math.PI&&(e+=2*Math.PI),i+e};function og(i){let t=i.fr.filter(e=>e[3]).sort((e,n)=>n[3]*1.2+n[0]*.2-e[3]*1.2-e[0]*.2)[0]||i.fr[0];return Math.atan2(t[6],t[7])}function Ma(i,t={}){let e=gt[i],n=og(e)+(t.da??.34),s=G.fit(n,t.p??.86,t.f??30,$o(e,t.h??3));return s.D*=t.k??(jt?1.32:1.75),s}function qo(i){if(!i.length)return;let t=i.flatMap(s=>$o(gt[s],10)),e=G.s,n=G.fit(Ct?e.a:G.home.a,Ct?.62:qn(e.p,.7,.95),G.home.f,t);n.D=Math.max(n.D*1.16,Ct?170:260),n.D>G.home.D*.93&&Object.assign(n,G.home),R.home=n.D>=G.home.D*.93,ni(),G.fly(n,{ms:Ct?1700:1300})}function ts(i=Ct?2200:1500){R.home=!0,G.spin=!1,ni(),G.fly(G.home,{ms:i,then:()=>{Ct&&R.v==="home"&&(G.spin=.5)}})}function ma(i,t={}){let e=gt[i],n=G.fit(G.side(e.c[0],e.c[1],t.a??G.s.a,i==="225"?Math.PI:.9),.5,G.home.f,$o(e,i==="225"?11:3));return n.D=Math.max(n.D*(t.k??(jt?1.45:2.1)),t.min??92),n.p=t.p??G.low(n.D)+.04,n}function ga(i,t={}){let e=gt[i];if(!e)return;an(!1),Be.pl&&Be.hide(),R.pid=i,R.hov=null,Q.pick(i);let n=Os[i],s=e.st==="A",r=pa(e),a=e.fr.filter(p=>p[3]),o=!Ct&&ng(e.vid),l=n.g,c=Zf(e,N,R.season),u=e.nb.filter(p=>gt[p]&&gt[p].st==="A"),f=R.list.includes(i),h=fi(i),d=[[n.corner?N.fCorner:n.two?N.fFront2:N.fFront,n.corner?N.fCornerV(a[0][3],a[1][3]):a.map(p=>`${N.D[p[2]]}\u060C ${N.street(p[3])}`).join("<br>")]];n.corner&&d.push([N.cmp[2],a.map(p=>N.D[p[2]]).join("\u060C ")]),d.push([N.fSun,N.fSunV(Math.round(e.sun[0]),Math.round(e.sun[2]))],[N.fView,N.fViewV(Math.round(e.op/5)*5,N.DN[e.vd])],[N.fWalk,N.fWalkV(e.wk<60?1:Math.max(2,Math.round(e.wk/78)),Wn(Math.round(e.wk/10)*10))],[N.fLevel,n.flat?N.fLevelF:N.fLevelV(Math.round(e.dh),N.DN[e.dn])]),u.length&&d.push([N.fNb,u.map(p=>`<button class="num" data-a="plot" data-id="${p}">${p}</button>`).join("")]),l>=0&&d.push([N.grp+" "+N.gN[l],`<button data-a="group" data-i="${l}">${N.gAv(rn.groups[l].filter(p=>gt[p].st==="A").length,rn.groups[l].length)}</button>`]),ya(`<div class="peek"><div class="hd"><div><span class="l">${N.plot}</span><div class="big">${i}</div></div><div style="display:flex;gap:8px"><button class="bt sq" data-a="share" data-id="${i}" aria-label="${N.share}">${qt("share")}</button><button class="bt sq" data-a="home" aria-label="${N.close}">${qt("x")}</button></div></div>
   <div style="display:flex;align-items:center;gap:12px;margin-top:8px;flex-wrap:wrap"><span class="st ${e.st}">${N[e.st]}</span>${r?`<span class="ar">${r}</span>`:""}</div>
   ${s?`<div class="pc" style="margin-top:4px"><b>${e.a?N.from(Zo(e)):N.onReq}</b><small>${N.fromS(rn.price)}</small></div>`:""}
   <div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${zs(s?N.waPlot(i,r,h):N.waRes(i,h))}">${qt("wa")}${s?N.wa:N.resB}</a><a class="bt sq" href="tel:${ud}" aria-label="${N.call}">${qt("phone")}</a><a class="bt sq" target="_blank" rel="noopener" href="${eg(e)}" aria-label="${N.route}">${qt("route")}</a><button class="bt sq ${f?"on":""}" data-a="save" data-id="${i}" aria-pressed="${f}" aria-label="${f?N.saved:N.save}">${qt("heart")}</button></div></div>
   <div class="try">${Ct?"":`<button data-a="stand" data-id="${i}">${qt("eye")}${N.stand}<small>${N.standT}</small></button>`}${s?`<button data-a="build" data-id="${i}">${qt("house")}${N.build}<small>${N.buildT}</small></button>`:""}${o?`<button data-a="film">${qt("play")}${N.film}<small>${rn.vdate[e.vid]?N.filmT(rn.vdate[e.vid]):""}</small></button>`:""}</div>
   <div id="film"></div>
   ${s?`<h2>${N.shape}</h2><div class="fig">${c.svg}</div>${c.ap?`<p class="no">${N.appr}</p>`:""}`:""}
   <h2>${N.facts}</h2><dl class="fx">${d.map(p=>`<div><dt>${p[0]}</dt><dd>${p[1]}</dd></div>`).join("")}</dl>
   <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:18px"><h2 style="margin:0">${N.sunBar}</h2><div class="seg" style="width:150px"><button data-a="season" data-i="0" class="${R.season?"":"on"}">${N.sw}</button><button data-a="season" data-i="1" class="${R.season?"on":""}">${N.ss}</button></div></div><div id="bars">${Kf(e.lit[R.season?2:0])}</div>
   <p class="no">${N.factNote}</p>${s?`<div class="ft"><button class="bt" data-a="card" data-id="${i}">${qt("photo")}${N.card}</button></div>`:""}<p class="no">${N.off}</p>`,"plot"),G.k>0&&!t.keep&&G.leave(900),R.home=!1,Hn("peek"),t.noFly||requestAnimationFrame(()=>{gs(),Ct?_d(i):G.fly(Ma(i),{ms:t.ms??1500})});try{history.replaceState(null,"",fi(i))}catch{}Qe()}var va=i=>!!(Jt&&i&&Jt.best[i]),hr=null,xd=i=>!!(Ct&&i&&Fe.air.J.u&&Fe.air.J.u[i]);function lg(i){let t=Fe.air.J.u[i],e=hd;if(dr(i),!hr){let n=new Image;n.decoding="async",n.src="real/"+t[0]+Oh,hr={im:n,ok:n.decode().then(()=>{let s=new nn(n);s.flipY=!1,s.colorSpace=un,s.anisotropy=4,s.needsUpdate=!0;let r=new cn(...t[2]);hr.P={p:new V(...t[1]),q:r,R:new Kt().setFromMatrix4(new ge().makeRotationFromQuaternion(r.clone().invert())),L:new V(t[3][0],t[3][1],1),tex:s}})},hr.ok.catch(()=>{hr=null})}hr.ok.then(()=>{if(R.pid!==i||R.v!=="villa"||Ee||ce.on||Jt.on||e!==hd)return;let n=gt[i];ce.show(hr.P,ce.F(n.c[0],n.c[1]),{ms:1900,run:G.busy()}),Qe()}).catch(()=>{})}function _d(i){if(xd(i))return lg(i);if(R.v==="build"&&R.pid===i)return dr(i,{p:.44,k:jt?1.2:1.5,spin:!1});R.bm||!va(i)?dr(i,{a:jb(G.s.a,og(gt[i])+.34)}):xa(i)}function xa(i,t,e){ni();let n=i&&Jt.best[i],s=t??n.i,r=e??n.t,a=i&&gt[i],o=a?ce.F(a.c[0],a.c[1]):null;R.fid=i||null,an(!1),R.home=!1,G.spin=!1;let l=o;if(!o){let u=Jt.i;Jt.i=s,Jt.put(r),l=Jt.eye(),Jt.i=u}let c=Jt.view(s,r+1.6*Jt.rate,l);Jt.open(s,r,o,n&&t===void 0?n.e:null),G.fly(c,{ms:2300,free:!0}),Qe()}function ni(){if(!Jt||!Jt.on&&!ce.on)return!1;if(ce.on&&(Jt.shown||!Jt.on)){let t=G.now();Jt.close(),ce.drop(),Object.assign(G.s,t),G.snap()}else Jt.close();return Qe(),!0}function dr(i,t={}){let e=R.pid;G.spin=!1,G.fly(ma(i,t),{ms:t.ms||2400,flat:!!t.flat,then:()=>{t.spin!==!1&&R.pid===e&&(R.v==="plot"||R.v==="villa")&&(G.spin=!0)}})}var Qb={wake:ye,mob:()=>jt,began:()=>{Qe(),ye()},over(){let i=R.fid;ni(),!Ee&&(i&&R.pid===i&&(R.v==="plot"||R.v==="villa")?dr(i,{flat:!0,ms:3e3}):R.v==="home"&&ts(2600))},no(){let i=R.fid;ni(),!Ee&&i&&R.pid===i&&dr(i)}};function fa(){Be.pl&&Be.hide(),R.v==="list"&&(R.res=R.q||R.chip?R.keep:null),R.pid=null,R.gid=-1,R.v="home",Q.pick(null),Wo(),at("vSub").hidden=!0,at("vSub").innerHTML="",at("vHome").hidden=!1,at("scroll").scrollTop=0,G.k>0&&G.leave(),ps(),Hn("peek"),requestAnimationFrame(()=>{gs(),R.res&&R.res.length?qo(R.res.map(i=>i.id)):ts()});try{history.replaceState(null,"",fi())}catch{}Qe(),ye()}function yd(i){an(!1),Be.pl&&Be.hide(),R.pid=null,Q.pick(null),R.gid=i;let t=rn.groups[i],e=t.filter(r=>gt[r].st==="A"),n=e.reduce((r,a)=>r+(gt[a].a||0),0),s=N.gN[i];ya(`<div class="peek"><div class="top2"><button class="bt sq" data-a="home" aria-label="${N.back}">${qt("back","bk")}</button><h2>${N.grp} ${s}</h2></div><div class="ar">${N.gTot(Wn(n))}</div><p class="no" style="margin:2px 0 0">${N.gAv(e.length,t.length)}. ${N.gPrice}</p><div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${zs(N.gM(s,e.join(N===Tn.ar?"\u060C ":", "),fi()))}">${qt("wa")}${N.gB}</a></div></div><p style="margin:16px 0 10px">${N.gUse}</p><div class="rows">${t.filter(r=>gt[r].st!=="S").map(r=>Bh(r)).join("")}</div>`,"group"),Hn("peek"),R.home=!1,requestAnimationFrame(()=>{gs(),ni();let r=Ct?G.fit(G.s.a,.55,G.home.f,e.flatMap(a=>$o(gt[a],8))):G.fit(G.home.a,.86,30,e.flatMap(a=>$o(gt[a],8)));r.D=Math.max(r.D*1.35,Ct?130:190),G.fly(r,{ms:Ct?2e3:1400,then:()=>{Ct&&R.gid===i&&(G.spin=.7)}})}),Qe(),ye()}function Bs(i={}){an(!1),Be.pl&&Be.hide(),R.gid=-1,R.res=null,R.chip="",R.pid="225",Q.pick("225");let t=rn.villa,e=gt[225],n=(s,r,a="")=>`<div><span>${s}${a?` <small>${a}</small>`:""}</span><b>${Wn(r)} ${N.jod}</b></div>`;ya(`<div class="peek"><div class="top2"><button class="bt sq" data-a="home" aria-label="${N.back}">${qt("back","bk")}</button><h2>${N.vT}</h2><button class="bt sq" data-a="share" data-id="225" aria-label="${N.share}">${qt("share")}</button></div><p class="no" style="margin:0 0 4px">${N.vSub}</p><div class="act" style="margin-top:8px"><a class="bt pr" target="_blank" rel="noopener" href="${zs(N.vMsg+`
`+fi("225"))}">${qt("wa")}${N.vWa}</a><a class="bt sq" href="tel:${ud}" aria-label="${N.call}">${qt("phone")}</a><a class="bt sq" target="_blank" rel="noopener" href="${eg(e)}" aria-label="${N.route}">${qt("route")}</a></div></div>
   <div class="prs">${n(N.vSale,t.sale)}${n(N.vYear,t.rent)}${n(N.vMonth,t.rentMonth,N.vDep)}</div><div class="sum"><div><b>${Wn(t.land)}</b><span>${N.vLand}\u060C ${N.m2}</span></div><div><b>${Wn(t.built)}</b><span>${N.vBuilt}\u060C ${N.m2}</span></div><div><b>${t.beds} + ${t.baths}</b><span>${N.vRooms(t.beds,t.baths)}</span></div></div>
   <h2>${N.vAll}</h2><div class="gal">${t.photos.map(s=>`<img src="../${s[0]}" width="${s[1]}" height="${s[2]}" style="aspect-ratio:${s[1]}/${s[2]}" loading="lazy" alt="${N.vT}">`).join("")}</div><h2>${N.vReel}</h2><video class="v" style="aspect-ratio:9/16;max-height:60vh;width:auto;margin:auto" controls playsinline preload="none" poster="../vid/villa.webp" src="../vid/villa.mp4"></video>
   <ul class="li" style="margin-top:18px">${N.vFeat.map(s=>`<li style="grid-template-columns:24px 1fr">${qt("check")}<span>${s}</span></li>`).join("")}</ul><div class="ft"><a class="bt" target="_blank" rel="noopener" href="${t.listing}">${qt("link")}${N.vList}</a></div>`,"villa"),G.k>0&&G.leave(900),R.home=!1,Hn("peek"),requestAnimationFrame(()=>{gs(),!i.noFly&&(Ct?_d("225"):G.fly(Ma("225",{p:.62,h:10,k:jt?1.5:1.9,da:.45}),{ms:1700}))}),Qe();try{history.replaceState(null,"",fi("225"))}catch{}ye()}function Md(){an(!1);let i=["shield","wifi","trees","school","car","store"];Be.pl&&Be.hide(),R.pid=null,R.gid=-1,Q.pick(null),ya(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${N.back}">${qt("back","bk")}</button><h2>${N.more}</h2></div>
  <div class="mk"><button class="bt pr" data-a="tour">${qt("play")}<span>${N.tour}<small>${N.tourS}</small></span></button><button class="bt" data-a="ar">${qt("ar")}<span>${N.ar}<small>${N.arS}</small></span></button>${jt?"":`<a class="bt" href="?tv">${qt("tv")}<span>${N.tv}<small>${N.tvS}</small></span></a>`}<a class="bt" href="../">${qt("map")}<span>${N.real}<small>${N.realS}</small></span></a><a class="bt" href="${Ct?"?view=draw":ko}">${qt(Ct?"cube":"drone")}<span>${Ct?en.draw:en.real}<small>${Ct?en.drawS:en.realS}</small></span></a></div>
  <h2>${N.svcT}</h2><ul class="li">${N.svc.map((t,e)=>`<li>${qt(i[e])}<span>${t[0]}<small>${t[1]}</small></span><span></span></li>`).join("")}</ul>
  <h2>${N.near}</h2><ul class="li pl">${N.nearL.map(t=>`<li><span>${t[0]}</span><b style="font-weight:600;white-space:nowrap">${t[1].replace(/^[\d–]+/,'<span class="num">$&</span>')}</b></li>`).join("")}</ul>
  <h2>${N.contact}</h2><div class="mk"><a class="bt pr" target="_blank" rel="noopener" href="${zs(N.waTop)}">${qt("wa")}<span class="num">0797 033 330</span></a><a class="bt" href="tel:${ud}">${qt("phone")}<span>${N.call}</span></a><a class="bt" href="mailto:info@greenland.jo">${qt("mail")}<span class="num">info@greenland.jo</span></a><a class="bt" target="_blank" rel="noopener" href="${Gb}">${qt("pin")}<span>${N.loc}</span></a></div>
  <h2>${Ct?en.howH:N.how}</h2>${Ct?`<p style="margin-bottom:10px">${en.how(...Fe.J.dates)}</p>${Xe?`<p style="margin-bottom:10px">${en.aiH}</p>`:""}`:`<p>${N.howT}</p>`}<p class="no">${N.off}</p>`,"about"),Hn(jt?"full":"mid"),G.k>0&&G.leave(900),ts(),Qe()}function Wh(){an(!1),Be.pl&&Be.hide(),R.gid=-1;let i=R.list.filter(n=>gt[n]&&gt[n].st!=="S");R.pid=null,Q.pick(null),R.v!=="list"&&(R.keep=R.res),R.res=i.length?i.map(n=>({id:n,s:1,tags:[]})):null;let t=n=>{let s=gt[n],r=s.fr.filter(a=>a[3]);return[pa(s)||N.R,s.a?`${Zo(s)} ${N.jod}`:N.onReq,r.map(a=>N.D[a[2]]).join("<br>"),r.map(a=>a[3]+" "+N.m).join("<br>"),N.hrs(Math.round(s.sun[0])),N.min(s.wk<60?1:Math.max(2,Math.round(s.wk/78))),s.op+"%"]},e=i.map(t);ya(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${N.back}">${qt("back","bk")}</button><h2>${N.listN(i.length)}</h2></div>${i.length?`<div class="cw"><table class="cmp"><thead><tr><th></th>${i.map(n=>`<th scope="col"><button class="num" data-a="plot" data-id="${n}">${n}</button></th>`).join("")}</tr></thead><tbody>${N.cmp.map((n,s)=>`<tr><th scope="row">${n}</th>${e.map(r=>`<td>${r[s]}</td>`).join("")}</tr>`).join("")}<tr><th></th>${i.map(n=>`<td><button data-a="unsave" data-id="${n}" aria-label="${N.del} ${n}">${qt("trash")}</button></td>`).join("")}</tr></tbody></table></div><div class="ft"><a class="bt pr" target="_blank" rel="noopener" href="${zs(N.listM(i.map(n=>`- ${N.plot} ${n}${gt[n].a?` (${pa(gt[n])})`:""}: ${fi(n)}`).join(`
`),""))}">${qt("wa")}${N.listSend}</a></div><p class="no">${N.factNote}</p>`:`<p>${N.listE}</p>`}`,"list"),Hn("mid"),i.length&&qo(i),Qe(),ye()}var bd=i=>`b=${i.f}.${Math.round(i.s*100)}.${i.r}.${i.c}.${i.p}.${i.t}`,tS=i=>{let t=(i||"").split(".").map(Number);return t.length===6&&t.every(e=>e>=0)?{f:qn(t[0],1,3),s:qn(t[1]/100,0,1),r:t[2]?1:0,c:qn(t[3],0,3),p:t[4]?1:0,t:t[5]?1:0}:null};function Qh(i,t,e){an(!1),R.pid=i,t&&(R.o={...t}),Q.pick(i);let n=(s,r,a)=>`<button data-a="opt" data-k="${s}" data-v="${r}" class="${R.o[s]==r?"on":""}">${a}</button>`;ya(`<div class="peek"><div class="top2"><button class="bt sq" data-a="plot" data-id="${i}" aria-label="${N.back}">${qt("back","bk")}</button><h2>${N.buildT}\u060C ${N.plot} <span class="num">${i}</span></h2></div>
  <div class="ct"><span class="l">${N.bFl}</span><div class="seg" id="oF">${[1,2,3].map(s=>n("f",s,s)).join("")}</div><label for="oS">${N.bSize}<b id="oV" style="display:block;color:var(--fg);font-weight:600"></b></label><input id="oS" type="range" min="0" max="100" value="${Math.round(R.o.s*100)}"></div><div class="sum" id="sum"></div></div>
  <div class="ct" style="margin-top:16px"><span class="l">${N.bRoof}</span><div class="seg" id="oR">${N.bRoofs.map((s,r)=>n("r",r,s)).join("")}</div><span class="l">${N.bStone}</span><div class="sw" id="oC">${Bf.map((s,r)=>`<button data-a="opt" data-k="c" data-v="${r}" class="${R.o.c===r?"on":""}" aria-label="${N.stones[r]}" style="background:rgb(${s.map(a=>Math.round(255*Math.pow(a,1/2.2))).join(",")})"></button>`).join("")}</div><span class="l"></span><div style="display:flex;gap:8px"><button class="bt wd ${R.o.p?"on":""}" data-a="opt" data-k="p" data-v="x">${N.bPool}</button><button class="bt wd ${R.o.t?"on":""}" data-a="opt" data-k="t" data-v="x">${N.bTrees}</button></div></div>
  <div class="ft"><a class="bt pr" id="bW" target="_blank" rel="noopener">${qt("wa")}${N.bSend}</a><div style="display:flex;gap:8px"><button class="bt wd" data-a="card" data-id="${i}">${qt("photo")}${N.bShot}</button>${Ct?"":`<button class="bt wd" data-a="stand" data-id="${i}">${qt("eye")}${N.stand}</button>`}</div></div><p class="no">${N.bNote}</p>`,"build"),at("oS").addEventListener("input",s=>{R.o.s=s.target.value/100,ld()}),ld(!0),R.home=!1,Hn("peek"),requestAnimationFrame(()=>{gs(),!e&&(Ct?(ni(),_d(i)):G.fly(Ma(i,{p:.5,h:9,k:jt?1.18:1.5,da:.55,f:32}),{ms:1500}))}),Qe()}function ld(i){let t=R.pid,e=gt[t],n=Be.show(t,e,R.o);if(!n)return;Be.g.traverse(r=>r.layers.enable(3)),Q.house3=Ct,Q.dirtyShadow=!0,i&&!R.still?(ur=0,Be.grow(0)):(ur=null,Be.grow(1)),at("sum").innerHTML=Yh(`<div><b class="num">${Wn(n.total)}</b><span>${N.bTotal}\u060C ${N.m2}</span></div><div><b class="num">${Wn(n.garden)}</b><span>${N.bGarden}\u060C ${N.m2}</span></div><div><b class="num">${n.cover}%</b><span>${N.bCover}</span></div>`),at("oV").textContent=Wn(n.A)+" "+N.m2;let s=bd(R.o);at("bW").href=zs(N.bMsg(t,N.bFlN(R.o.f),Wn(n.total),fi(t,s)));try{history.replaceState(null,"",fi(t,s))}catch{}Oe=!0,ye()}function cg(i){let t=gt[i];R.pid=i;let e=Be.pl&&R.v==="build";R.from=R.v;let n=t.c[0],s=t.c[1],r=Math.atan2(-Math.cos(t.va*Math.PI/180),-Math.sin(t.va*Math.PI/180));if(e){let l=zf(t,R.o).fr,c=Math.min((l.F[3]||12)+1.5,15.5),u=Be.pl.h,f=l.o[0]+u.cu*l.ux,h=l.o[1]+u.cu*l.uz,d=5,p=-1;for(let x of[5,-5,2.5,-2.5,7.5,-7.5]){let g=f-l.vx*c+l.ux*x,m=h-l.vz*c+l.uz*x,_=Math.atan2(f+l.vx*4-g,h+l.vz*4-m),M=9;for(let y=0;y<Q.b.la.length;y++){let S=Q.b.lx[2*y]/39.9-820-g,w=Q.b.lx[2*y+1]/39.9-320-m;if(Math.hypot(S,w)<c+3){let b=Math.abs(Math.atan2(S,w)-_);b>Math.PI&&(b=2*Math.PI-b),M=Math.min(M,b)}}M>p+.12&&(p=M,d=x)}n=f-l.vx*c+l.ux*d,s=h-l.vz*c+l.uz*d,r=Math.atan2(n-(f+l.vx*4),s-(h+l.vz*4))}R.eye=e?0:1;let a=e?1.7:+N.eyeH[1];Q.farM.visible=!Ct,G.stand(n,s,a,r),e&&(G.st.p=.1,G.st.f=70);let o=typeof DeviceOrientationEvent<"u"&&Xh;at("stand").innerHTML=`<div class="tp"><div class="tt"><span>${N.standOn(i)}</span><span id="hd"></span></div><button class="bt" data-a="leave">${N.exit}</button></div><div class="bm"><span class="hn">${N.look}</span><div class="seg" id="eyes">${N.eye.map((l,c)=>`<button data-a="eye" data-i="${c}" class="${R.eye===c?"on":""}">${l}</button>`).join("")}</div>${o?`<button class="bt" data-a="gyro">${qt("device")}${N.turnOn}</button>`:""}</div>`,kh=at("hd"),at("stand").hidden=!1,Ge.classList.add("standing"),at("sunbar").classList.remove("off"),ye()}var Ho=null;function eS(){let i=()=>{let e=null;Ho=n=>{if(n.alpha==null||!G.st)return;e||(e={al:n.alpha,a:G.st.a});let s=n.alpha-e.al;s=(s+540)%360-180,G.st.a=e.a+s*Math.PI/180,G.st.p=qn((n.beta-90)*Math.PI/180,-1.1,1),G.apply(),Oe=!0,ye()},addEventListener("deviceorientation",Ho)},t=DeviceOrientationEvent;t.requestPermission?t.requestPermission().then(e=>e==="granted"&&i()).catch(()=>{}):i()}function hg(){Ho&&(removeEventListener("deviceorientation",Ho),Ho=null),Ge.classList.remove("standing"),at("stand").hidden=!0,kh=null,G.leave(),tu(),ye()}var Y0=()=>en.ai;async function ug(i){let t=gt[i],e=1080,n=1350,s=880,r=document.createElement("canvas");r.width=e,r.height=n;let a=r.getContext("2d"),o={...G.s},l={...G.in},c={...G.ins},u=Q.w,f=Q.h,h=R.v==="build",d=It.uLab.value,p=G.k,x=Ct?await fS(e,s,()=>ma(i,{k:h?1.35:1.6,min:58,p:.5}),a):!1,g=Ct&&!!R.bm&&!h&&Xe&&!!Xe[i];x||(G.in={l:0,r:0,t:0,b:0},G.ins={...G.in},G.k=0,Q.resize(e,s,1),Object.assign(G.s,Ma(i,h?{p:.46,h:9,k:1.02,da:.55,f:32}:{p:.66,h:4,k:1.55})),G.apply(),It.uLab.value=h?0:1,Q.render(),a.drawImage(at("c"),0,0,e,s),It.uLab.value=d,G.in=l,G.ins=c,G.k=p,Object.assign(G.s,o),Q.resize(u,f,Ji),G.apply()),Oe=!0,ye();let m=N===Tn.ar,_=m?e-60:60,M=m?"right":"left",y=(I,C)=>`${C} ${I}px "Lexend Variable","Readex Pro Variable",sans-serif`;if(g){a.font=y(28,600),a.direction=m?"rtl":"ltr",a.textAlign="center",a.textBaseline="alphabetic";let I=a.measureText(Y0()).width+44,C=m?e-I-28:28;a.fillStyle="rgba(16,38,27,.88)",a.fillRect(C,s-86,I,58),a.fillStyle="#fff",a.fillText(Y0(),C+I/2,s-47)}a.fillStyle="#fff",a.fillRect(0,s,e,n-s),a.fillStyle="#00874b",a.fillRect(0,s,e,10),a.direction=m?"rtl":"ltr",a.textAlign=M,a.textBaseline="alphabetic",a.fillStyle="#52675c",a.font=y(34,500),a.fillText(N.plot,_,s+66),a.fillStyle="#10261b",a.font=y(146,300),a.fillText(i,_+(m?6:-6),s+196),a.font=y(50,600),a.fillText(h&&Be.pl?`${N.bFlN(R.o.f)}\u060C ${Wn(Be.pl.total)} ${N.m2}`.replace("\u060C",m?"\u060C":","):pa(t),_,s+268),a.font=y(38,500),a.fillText(t.a?N.from(Zo(t)):N.onReq,_,s+324),a.font=y(34,600),a.fillText(m?"\u0648\u0627\u062A\u0633\u0627\u0628 \u20660797 033 330\u2069":"WhatsApp 0797 033 330",_,s+380),a.fillStyle="#52675c",a.font=y(22,400);{let I=e-120-300,C="",L=s+418;for(let U of(h?N.bNote.split(/[.]/)[0]+". ":"").concat(N.cardFoot).split(" "))C&&a.measureText(C+" "+U).width>I?(a.fillText(C,_,L),C=U,L+=30):C=C?C+" "+U:U;a.fillText(C,_,L)}let S=230,w=m?70:e-70-S;C0(a,fi(i,h?bd(R.o):"",g?"built":""),w,s+66,S),await new Promise(I=>{let C=new Image;C.onload=()=>{a.fillStyle="#00874b",a.fillRect(w,s+316,S,108),a.drawImage(C,w+(S-178)/2,s+329,178,82),I()},C.onerror=I,C.src="../logo-white.svg"});let v=r.toDataURL("image/jpeg",.9),b=await(await fetch(v)).blob(),P=new File([b],`greenland-${i}.jpg`,{type:"image/jpeg"}),A=navigator.canShare&&navigator.canShare({files:[P]})&&Xh;dg(`<div class="top2"><h2>${N.cardT}</h2><button class="bt sq" data-a="mx" aria-label="${N.close}">${qt("x")}</button></div><img class="cd" src="${v}" alt="${N.cardT} ${i}"><div class="act">${A?`<button class="bt pr" id="cS">${qt("send")}${N.cardShare}</button>`:""}<a class="bt ${A?"":"pr"}" download="greenland-${i}.jpg" href="${v}">${qt("dl")}${N.cardGet}</a></div>`),A&&(at("cS").onclick=()=>navigator.share({files:[P],text:N.shareT(i)}).catch(()=>{}))}function fg(i){let t=navigator.userAgent,e=/iPhone|iPad|iPod/.test(t)||/Macintosh/.test(t)&&navigator.maxTouchPoints>1,n=/Android/.test(t),s=!!(i&&i.dataset),r="greenland.usdz#allowsContentScaling=1",a=`intent://arvr.google.com/scene-viewer/1.0?file=${encodeURIComponent(ko+"greenland.glb")}&mode=ar_preferred&title=GreenLand#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(ko)};end;`;if(s&&e){let l=document.createElement("a");l.rel="ar",l.href=r,l.append(document.createElement("img")),l.click();return}if(s&&n){location.href=a;return}let o=`<img src="ar.jpg" width="960" height="370" alt="${N.ar}" style="display:block;width:100%;height:auto">`;dg(`<div class="top2"><h2>${N.ar}</h2><button class="bt sq" data-a="mx" aria-label="${N.close}">${qt("x")}</button></div>${e?`<a rel="ar" href="${r}" style="display:block;border:1.5px solid var(--ln)">${o}</a><p style="margin-top:12px">${N.arTap}</p>`:n?`${o}<div class="act"><a class="bt pr" href="${tg(a)}">${qt("ar")}${N.arGo}</a></div>`:`${o}<p style="margin-top:12px">${N.arQ}</p>${Jf(ko+"?ar")}<p class="no" style="margin:0">${N.arI}</p>`}`)}var Fs=(i,t)=>new Promise(e=>{let n=0,s=t.tick;t.tick=r=>{n+=r*1e3,(n>=i||t.off)&&(t.tick=null,e())}}),zo=(i,t)=>new Promise(e=>G.fly(i,{ms:t,then:e}));function da(i){let t=at("cap");if(!i){t.hidden=!0;return}t.hidden=!1,t.innerHTML=`<p>${i}</p><br><button class="bt" data-a="stop">${qt("stop")}${N.stop}</button>`,R.tv&&t.querySelector("button").remove()}async function Sd(i){let t=Ee={off:!1};Be.pl&&Be.hide(),R.pid=null,Q.pick(null),R.res=null,R.gid=-1,R.v="home",at("vSub").hidden=!0,at("vHome").hidden=!1,an(!1),Ge.classList.add("tour");let e={...G.in};G.in={l:0,r:0,t:0,b:0},R.live=!1,R.day=0;let n=N.cap,s=()=>!t.off,r=R.h,a={...G.home},o=async(c,u,f,h,d,p)=>{s()&&(da(c),h!=null&&Vh(h,d),await zo(u,f),s()&&(G.spin=!0,await Fs(p,t),G.spin=!1))};ye(),Ct?(ni(),R.bm&&ji(!1)):ei(6.9),Qe();let l=zh(-520,-32,.42,.6,230);if(await o(n[0],{...a,D:a.D*(Ct?.72:.8),a:a.a-.5,p:.4},Ct?2600:10,8.6,5200,Ct?3600:5e3),Ct){let c=(u,f,h,d,p)=>({x:u,z:f,a:h,p:d,D:p*(jt?1.35:1),f:a.f});await o(n[1],c(-330,30,a.a-.3,.44,330),4200,null,0,2600),await o(n[2],c(-520,-32,a.a+.5,.46,170),3400,null,0,3200),s()&&(R.pid="225",R.v="villa",Q.pick("225")),await o(n[3],ma("225",{a:a.a+.4}),3600,null,0,3600),s()&&(R.pid=null,R.v="home",Q.pick(null)),s()&&(R.res=Qi().map(u=>({id:u,s:1,tags:[]}))),await o(n[4],c(330,30,a.a+.1,.58,620),4200,null,0,2600),R.res=null,Xe&&(s()&&ji(!0),await o(en.capB,c(330,30,a.a+.75,.46,430),5200,null,0,4200),s()&&ji(!1))}else if(await o(n[1],zh(-330,30,-.55,.42,420),4200,10,3800,2200),await o(n[2],l,3200,11.5,3e3,3e3),s()&&(R.pid="225",R.v="villa",Q.pick("225")),await o(n[3],Ma("225",{p:.5,h:9,k:2.1,da:.5}),3400,13,3e3,3e3),s()&&(R.pid=null,R.v="home",Q.pick(null)),s()&&(R.res=Qi().map(c=>({id:c,s:1,tags:[]}))),await o(n[4],zh(330,30,-.35,.62,820),3600,15,3200,3e3),R.res=null,s()){da(n[5]);let c=gt[408];Q.farM.visible=!Ct,G.stand(c.c[0],c.c[1],8.4,Math.atan2(-Math.cos(c.va*Math.PI/180),-Math.sin(c.va*Math.PI/180)),2600),Vh(16.9,4200),await Fs(2700,t);let u=G.st&&G.st.a,f=0;for(;s()&&f<3600;)await Fs(33,t),f+=33,G.st&&(G.st.a=u+f/3600*.8,G.apply(),Oe=!0);G.leave(2400),await Fs(700,t)}await o(n[6],Ct?{...a}:{...a,D:a.D*.92,p:.7},3600,19.3,6200,4200),Ge.classList.remove("tour"),da(null),G.in=e,G.spin=!1,Ee===t&&(Ee=null),R.res=null,Qe(),i||(R.live=!0,ei(Yo()),ts())}var zh=(i,t,e,n,s)=>({x:i,z:t,a:e,p:n,D:s*(jt?1.5:1),f:30});function wd(){if(!Ee)return;Ee.off=!0,G.tw=null,zn=null;let i=Ee.tick;i&&i(0),G.k>0&&G.leave(600),Be.pl&&Be.hide(),Ee=null,R.pid=null,R.v="home",Q.pick(null),R.res=null,Ge.classList.remove("tour"),da(null),R.bm&&ji(!1),_a(),ei(Yo()),ts()}async function nS(){Ge.classList.add("tour","tv");let i=document.createElement("div");i.id="tv";let t=document.createElement("div");t.id="tvL",t.innerHTML='<i class="lg"></i>',document.body.append(i,t);let e=a=>{let o=gt[a],l=o.fr.filter(c=>c[3]);i.innerHTML=Yh(`<div class="k"><div class="big num">${a}</div></div><div class="k gr"><p>${o.a?`${pa(o)}\u060C ${N.from(Zo(o))}`:N.onReq}</p><p class="m">${(Os[a].corner?[N.fCornerV(l[0][3],l[1][3])]:l.map(c=>N.D[c[2]]+"\u060C "+N.street(c[3]))).join("\u060C ")}</p><p class="m">${N.wa} <span class="num">0797 033 330</span></p></div><div class="k q">${Jf(fi(a),"")}<span>${N.scan}</span></div>`),i.hidden=!1},n=0,s=async(a,o,l)=>{let c=Ee;xa(a,o,o===void 0?void 0:Jt.J.c[o].a||0);let u=0;for(;!c.off&&u<l&&Jt.on&&!Jt.done;)await Fs(150,c),u+=150;ni()},r=async()=>{if(!Jt)return;let a=Ee={off:!1},o=n++%Jt.J.c.length;Ge.classList.add("tour"),da((N===Tn.ar?Jt.J.c[o].ar:Jt.J.c[o].en)+(N===Tn.ar?"\u060C ":", ")+en.shot(Jt.J.date)),R.v="home",R.pid=null,await s(null,o,32e3),da(null),G.in={l:0,r:0,t:0,b:0},await zo(G.home,2600),Ee===a&&(Ee=null)};for(;;){i.hidden=!0,await Sd(!0),Ct&&await r(),Ge.classList.add("tour"),G.in={l:0,r:0,t:0,b:Q.h*.24};let a=8;for(let o of Qi().sort((l,c)=>gt[l].a-gt[c].a)){if(!gt[o]||gt[o].st!=="A")continue;let l=Ee={off:!1};if(R.pid=o,R.v="plot",Q.pick(o),e(o),Ct){if(G.ins={...G.in},va(o)?await s(o,void 0,16e3):await zo(ma(o),3e3),G.spin=!0,await Fs(va(o)?1500:6e3,l),Xe&&Xe[o]){let c=ma(o,{k:1.6});ji(!0),await zo(c,2200),G.spin=!0,await Fs(5200,l),ji(!1)}G.spin=!1;continue}a=a>19.4?8:a+.55,Vh(a,2600),await zo(Ma(o,{p:.72,k:1.5}),2800),G.spin=!0,await Fs(6200,l),G.spin=!1}R.pid=null,R.v="home",Q.pick(null),Ee=null}}function dg(i){at("modal").innerHTML=`<div class="bx1" role="dialog" aria-modal="true">${i}</div>`,at("modal").hidden=!1;let t=at("modal").querySelector("button");t&&t.focus()}function ms(i){let t=at("toast");t.textContent=i,t.classList.add("on"),clearTimeout(ms.t),ms.t=setTimeout(()=>t.classList.remove("on"),2600)}function an(i){R.hero=i,at("hero").classList.toggle("off",!i),Oe=!0,G&&Kh()}function gs(){if(!jt){Ki=0;return}let i=at("vSub").hidden?null:at("vSub").querySelector(".peek"),t=innerHeight,e=at("scroll").scrollTop,n=0;if(i)n=i.offsetHeight+24+16;else if(at("vSub").hidden){let s=at("vHome").querySelector(".cnt"),r=Ct?at("chips").offsetHeight:0;n=s?s.offsetTop+s.offsetHeight+24-at("vHome").offsetTop+2-(r?r+10:0):200}else n=t*.5;ti={peek:Math.min(Math.round(n),t*.62),mid:Math.round(t*.6),full:t-64},ti.mid<ti.peek+60&&(ti.mid=Math.min(ti.full,ti.peek+140)),$h()}function $h(){if(!jt)return;Ki=ti[ui]||200;let i=at("panel");i.dataset.s=ui,i.style.setProperty("--vis",Ki+"px"),Ge.style.setProperty("--pk",Ki+"px"),G.in={l:0,r:0,t:58,b:ui==="full"?ti.mid:Ki+(Ct||pg()?66:0)},tu(),ye()}function Hn(i){ui=i,i==="peek"&&(at("scroll").scrollTop=0),jt&&($h(),Qe())}var pg=()=>!Ct&&(!jt||ui==="peek"&&["home","plot","build","villa","group"].includes(R.v));function tu(){at("sunbar").classList.toggle("off",!(pg()||Ge.classList.contains("standing")))}var iS=()=>{let i=[[-600,-60],[-440,-60],[-520,20]];for(let t in gt)if(gt[t].st!=="S"&&gt[t].st!=="U"||t==="225")for(let e=0,n=gt[t].r;e<n.length;e+=2)i.push([n[e],n[e+1]]);return i},mg=[],gg=(i,t)=>mg.some(e=>i+46>e.left&&i-46<e.right&&t-24>e.top&&t-66<e.bottom);function vg(){mg=["tools","logo","bMenu","bLang"].map(n=>at(n).getBoundingClientRect()).filter(n=>n.width);let i=G.in,t=N.dir==="rtl",e=G.pts?jt?[Q.w*.03,Q.w*.03,R.hero?70:30]:[40,40,60]:[0,0,0];G.in={l:i.l+e[t?0:1],r:i.r+e[t?1:0],t:i.t+e[2],b:jt&&ui!=="peek"?ti.peek+70:i.b},G.setHome(),G.in=i}function _a(i){let t=innerWidth,e=innerHeight;jt=t<900,at("panel").style.transform="",(i||!Ji)&&(Ji=Math.min(devicePixelRatio||1,ca&&jt?1.75:2)),Fe&&(Ji=Fe.view.cr),Q.resize(t,e,Ji);let n=N.dir==="rtl"?"r":"l";G.in={l:0,r:0,t:jt?58:20,b:jt?200:Ct?80:110},R.tv?G.in={l:0,r:0,t:30,b:70}:jt?Ge.dataset.min=Vo()?"1":"0":(Ge.dataset.min=Vo()?"1":"0",G.in[n]=gd()),jt?gs():(Ge.style.setProperty("--pk","0px"),tu()),i&&(G.ins={...G.in}),Gh="",vg(),R.home&&!i&&!kn&&!(ce&&ce.on)&&(Object.assign(G.s,G.home),Ct?G.snap():G.apply()),Oe=!0}function sS(){let i=at("grab"),t=at("panel"),e=0,n=0,s=!1,r=0,a=0,o=0,l=0,c=h=>{jt&&(h.currentTarget===t&&(ui!=="peek"||h.target.closest("input,select,.chips,#grab"))||(s=!0,r=0,e=a=h.clientY,n=Ki,o=0,l=h.timeStamp))},u=h=>{if(!s)return;let d=e-h.clientY;if(r=Math.max(r,Math.abs(d)),r>6){t.classList.add("drag"),o=(a-h.clientY)/Math.max(1,h.timeStamp-l);let p=qn(n+d,120,ti.full);t.style.setProperty("--vis",p+"px"),Ki=p}a=h.clientY,l=h.timeStamp},f=h=>{if(!s)return;if(s=!1,t.classList.remove("drag"),r<=6){(h.currentTarget===i||h.target.closest("#grab"))&&Hn(ui==="peek"?"mid":ui==="mid"?"full":"peek");return}xg=performance.now();let d=["peek","mid","full"],p="peek",x=Ki+o*170;for(let g of d)Math.abs(ti[g]-x)<Math.abs(ti[p]-x)&&(p=g);Hn(p)};i.addEventListener("pointerdown",h=>{i.setPointerCapture(h.pointerId),c(h)}),i.addEventListener("pointermove",u),i.addEventListener("pointerup",f),i.addEventListener("pointercancel",f),t.addEventListener("pointerdown",c),addEventListener("pointermove",h=>s&&u(h)),addEventListener("pointerup",h=>s&&f({currentTarget:t,target:h.target,timeStamp:h.timeStamp}))}var xg=0,_g=window.SpeechRecognition||window.webkitSpeechRecognition,Ai=null;function rS(){if(Ai){Ai.stop();return}try{Ai=new _g}catch{return}Ai.lang=N===Tn.ar?"ar-JO":"en-US",Ai.interimResults=!0;let i=at("mic"),t=at("q");i.classList.add("rec"),t.placeholder=N.hear,Ai.onresult=e=>{let n=[...e.results].map(s=>s[0].transcript).join(" ");t.value=n,R.chip="",jh(n,{noFly:!e.results[e.results.length-1].isFinal})},Ai.onend=()=>{Ai=null,i.classList.remove("rec"),t.placeholder=N.ask},Ai.onerror=e=>{/no-speech|aborted/.test(e.error||"")||ms(N.micErr)};try{Ai.start()}catch{Ai.onend(),ms(N.micErr)}}function Ed(i){N=Tn[i],en=yg[i],Ge.lang=i,Ge.dir=N.dir,Go.set("lang",i),document.title=N.title,document.querySelectorAll("[data-t]").forEach(t=>t.textContent=N[t.dataset.t]),at("bLang").textContent=N.otherL,at("bLang").setAttribute("aria-label",N.other),at("bMenu").innerHTML=qt("menu"),at("bMenu").setAttribute("aria-label",N.menu),at("bHome").innerHTML=qt("fit"),at("bHome").setAttribute("aria-label",N.home),at("bList").innerHTML=qt("heart"),at("bList").setAttribute("aria-label",N.list),at("c").setAttribute("aria-label",N.h1)}function aS(){let i=N===Tn.ar?"en":"ar";Ed(i),md(),Q.compass(N===Tn.ar?["\u0634","\u0642","\u062C","\u063A"]:["N","E","S","W"]),vd(),dd(),_a(),Qe();let t=R.v,e=R.pid,n=R.gid;t==="plot"?ga(e,{noFly:!0}):t==="build"?Qh(e):t==="villa"?Bs({noFly:!0}):t==="group"?yd(n):t==="about"?Md():t==="list"?Wh():(gs(),ts(600))}var Xo={bm:i=>ji(+i.dataset.m==1),open:()=>{R.open=!0,an(!1),Wo()},shut:()=>{R.open=!1,(R.q||R.chip||R.res)&&Xo.qx(),Wo()},bp:i=>ga(i.dataset.id),film3:()=>{let i=R.pid;xd(i)?lg(i):va(i)&&xa(i)},lang:aS,about:()=>R.v==="about"?fa():Md(),home:()=>fa(),villa:()=>Bs(),plot:i=>ga(i.dataset.id),group:i=>yd(+i.dataset.i),chip:i=>Kb(i.dataset.c),qx:()=>{R.q="",R.chip="",at("q").value="",R.res=null,R.near=!1,R.crit=null,ps(),ts()},mic:rS,fit:()=>{R.v!=="home"?fa():ts()},list:Wh,share:i=>Jb(i.dataset.id,R.v==="build"?bd(R.o):"",R.v==="plot"&&R.bm?"built":""),save:i=>{let t=i.dataset.id,e=R.list.indexOf(t);e<0?R.list.push(t):R.list.splice(e,1),Go.set("list",R.list.join(","));let n=e<0;i.classList.toggle("on",n),i.setAttribute("aria-pressed",n),i.setAttribute("aria-label",n?N.saved:N.save),at("bList").hidden=!R.list.length,n&&ms(N.listN(R.list.length))},unsave:i=>{R.list=R.list.filter(t=>t!==i.dataset.id),Go.set("list",R.list.join(",")),Wh()},stand:i=>cg(i.dataset.id),leave:hg,eye:i=>{R.eye=+i.dataset.i,G.st.te=+N.eyeH[R.eye],at("eyes").querySelectorAll("button").forEach((t,e)=>t.classList.toggle("on",e===R.eye)),ye()},gyro:i=>{eS(),i.remove()},build:i=>Qh(i.dataset.id),opt:i=>{let t=i.dataset.k,e=i.dataset.v;e==="x"?(R.o[t]=R.o[t]?0:1,i.classList.toggle("on",!!R.o[t])):(R.o[t]=+e,i.parentNode.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n===i))),ld(t==="f")},film:()=>{let i=gt[R.pid],t=at("film");if(t.innerHTML){t.innerHTML="";return}t.innerHTML=`<video class="v" style="margin-top:12px" controls autoplay muted loop playsinline poster="../vid/${i.vid}.webp" src="../vid/${i.vid}.mp4"></video><p class="no" style="margin-top:6px">${N.filmNote}</p>`,jt&&Hn("mid"),setTimeout(()=>t.scrollIntoView({block:"nearest",behavior:R.still?"auto":"smooth"}),250)},season:i=>{R.season=+i.dataset.i;let t=gt[R.pid];at("bars").innerHTML=Kf(t.lit[R.season?2:0]),i.parentNode.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n===i));let e=at("vSub").querySelector(".fig");e&&(e.innerHTML=Zf(t,N,R.season).svg)},day:i=>{R.day=+i.dataset.i,dd(),ei(R.h),ye()},card:i=>ug(i.dataset.id),mx:()=>{at("modal").hidden=!0,at("modal").innerHTML=""},ar:fg,tour:()=>{R.v!=="home"&&fa(),requestAnimationFrame(()=>requestAnimationFrame(()=>Sd()))},stop:wd,park:()=>{an(!1),R.home=!1,G.spin=!1,G.fly(Ct?{x:-520,z:-32,a:G.side(-520,-32,G.s.a,1.9),p:.46,D:jt?210:165,f:G.home.f}:zh(-520,-32,.3,.66,250),{ms:Ct?2200:1500,then:()=>{Ct&&(G.spin=!0)}}),ms(N.park+(N===Tn.ar?"\u060C ":", ")+N.parkS)}};document.addEventListener("click",i=>{if(performance.now()-xg<60){i.preventDefault();return}let t=i.target.closest("[data-a]");if(t){let e=Xo[t.dataset.a];e&&(t.tagName!=="A"&&i.preventDefault(),e(t))}else i.target===at("modal")&&Xo.mx()});addEventListener("keydown",i=>{i.key==="Escape"&&(at("modal").hidden?Ee&&!R.tv?wd():Ge.classList.contains("standing")?hg():R.v!=="home"&&fa():Xo.mx())});function Yo(){let i=Ff().h,[t,e]=ea(...Zh());return i>t+.5&&i<e-.4?i:e-2}var Z0=(i,t)=>(R.bm&&Xe&&!(ce&&ce.on)?pS(i,t):null)||oS(i,t),oS=(i,t)=>{let e=G.hit(i,t);if(!e)return null;for(let n of Q.tid){let s=gt[n];if(s.st!=="S"&&Gi(s.r,e[0],e[1]))return n}if(Gi(gt[225].r,e[0],e[1]))return"225";for(let n in gt)if(Gi(gt[n].r,e[0],e[1]))return n;return e};function lS(i){let t=at("vHome").querySelector(".row.hi");if(t&&t.classList.remove("hi"),i){let e=at("vHome").querySelector(`.row[data-id="${i}"]`);e&&e.classList.add("hi")}}async function cd(){let i=Zi.get("lang")||Go.get("lang")||"ar";Ed(Tn[i]?i:"ar"),at("ldT").textContent=ca?N.load:en.load,R.list=(Go.get("list")||"").split(",").filter(r=>/^\d{3}$/.test(r));let t=document.querySelector(".br b");t.style.width="14%";let e=fetch("../plots-status.json?"+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.json():null).catch(()=>null);rn=await fetch("model.json"+Oh).then(r=>r.json()),gt=rn.plots,t.style.width="26%",J0(await e),Os={};for(let r in gt)Os[r]=p0(r,gt[r],rn.groups);jt=innerWidth<900,R.tv&&Ge.classList.add("tour","tv");let n=jt||navigator.deviceMemory&&navigator.deviceMemory<4;Q=new gh(at("c"),{hi:!n,aa:ca});let s=ca?null:new Rh(Q,{mob:jt}).start("real/",Oh,r=>{t.style.width=Math.max(parseFloat(t.style.width)||0,26+70*r)+"%"});await Promise.all([Q.load("",rn,Oh),document.fonts.load('600 40px "Lexend Variable"'),document.fonts.load('500 40px "Readex Pro Variable"',"\u0634\u0645\u0627\u0644")]),ca&&(t.style.width="70%"),Be=new _h(Q),fd=Q.tid.map(r=>[0,gt[r].st==="A"?1:0,0,0]),G=new vh(Q,at("c"),{still:R.still,move:()=>{Oe=!0,Kh()},wake:ye,touch:()=>{hd++,kn&&qh(),an(!1),R.home=!1,at("sunbar").classList.remove("open"),jt&&ui!=="peek"&&!Ge.classList.contains("standing")&&Hn("peek")},dbl:()=>{clearTimeout(rd)},lock:()=>!!Ee,grab:()=>(ce&&ce.on&&ni(),!G.ext),moved:()=>{Jt&&Jt.on&&!Jt.shown&&(Jt.close(),Qe())},goal:r=>{Ct&&!(Jt&&Jt.on)&&_n.ready&&Fe.air.ready&&(G.place(G.vc,r,G.in),_n.want(G.vc))},stand:r=>{Q.farM.visible=r>.02,It.uFogK.value=r,Q.tableMesh.visible=Q.compG.visible=r<.5,r===0&&tu()},hover:(r,a,o)=>{if(o==="touch"||Ee||G.k>0||kn||ce&&ce.tr)return;let l=performance.now();if(l-(K0||0)<45)return;K0=l;let c=Z0(r,a),u=typeof c=="string"&&gt[c].st!=="U"&&R.pid!==c?c:null;at("c").classList.toggle("hov",!!u||c==="225"),R.hov!==u&&(R.hov=u,lS(u),ye())},tap:(r,a)=>{if(G.k>0||ce&&ce.tr)return;clearTimeout(rd);let o=Z0(r,a);rd=setTimeout(()=>{if(typeof o=="string")if(o===R.pid&&(R.v==="plot"||R.v==="villa")){if(ce&&ce.on)return;!G.busy()&&va(o)&&!R.bm&&xa(o)}else{if(R.v==="build"&&o===R.pid)return;o==="225"?Bs():gt[o].st!=="U"&&ga(o)}else o&&((Q.b?mS(o):null)?ms(N.naT):jt&&!(ce&&ce.on)&&R.v!=="home"&&R.v!=="build"&&!Ct&&fa())},Xh?230:0)}}),vd(),md(),Q.compass(N===Tn.ar?["\u0634","\u0642","\u062C","\u063A"]:["N","E","S","W"]),Wb(),sS(),at("bList").hidden=!R.list.length,_a(!0),Object.assign(G.s,G.home),R.h=Yo(),dd(),ei(R.h),G.apply(),pd(1),Q.render(),ca&&(t.style.width="90%"),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{gs(),Oe=!0,ye()}),s&&await uS(s),t.style.width="100%",setTimeout(vS,120),addEventListener("resize",()=>{clearTimeout(cd.r),cd.r=setTimeout(()=>{_a(),ye()},120)}),document.addEventListener("visibilitychange",()=>{document.hidden||ye()}),setInterval(async()=>{if(document.hidden)return;let r=await fetch("../plots-status.json?"+Date.now(),{cache:"no-store"}).then(a=>a.ok?a.json():null).catch(()=>null);J0(r)&&(R.v==="home"&&ps(),ye()),!Ct&&R.live&&!zn&&!Ee&&R.day===0&&ei(Yo())},6e4),at("c").addEventListener("webglcontextlost",r=>{r.preventDefault(),setTimeout(()=>location.reload(),400)}),window.GL={RU:hi,get RL(){return Fe},get FL(){return Jt},get PH(){return ce},get tour(){return Ee},get HB(){return Xe},film:xa,endFilm:ni,orbit:dr,built:ji,viewAir:ma,W:Q,cam:G,S:R,A:Xo,U:It,V:Be,plotV:ga,villaV:Bs,groupV:yd,buildV:Qh,standV:cg,aboutV:Md,listV:Wh,ask:jh,setSun:ei,runTour:Sd,stopTour:wd,card:ug,setSheet:Hn,frame:Jh,get P(){return gt},get J(){return rn}}}var yg={ar:{load:"\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0645\u0634\u0647\u062F",film:"\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062F\u0631\u0648\u0646",photo:"\u0635\u0648\u0631\u0629 \u0627\u0644\u062F\u0631\u0648\u0646",draw:"\u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0627\u0644\u0645\u0631\u0633\u0648\u0645",drawS:"\u0631\u0633\u0645 \u0644\u0644\u0645\u0634\u0631\u0648\u0639 \u0645\u0639 \u062D\u0631\u0643\u0629 \u0627\u0644\u0634\u0645\u0633",real:"\u0627\u0644\u0645\u0634\u0647\u062F \u0627\u0644\u062D\u0642\u064A\u0642\u064A",realS:"\u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0645\u0646 \u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u062F\u0631\u0648\u0646",shot:i=>"\u0635\u064F\u0648\u0651\u0631 \u0641\u064A "+i,sub:"\u0627\u0633\u062D\u0628 \u0644\u062A\u062F\u0648\u0631 \u0648\u062A\u0637\u064A\u0631 \u0641\u0648\u0642 \u0627\u0644\u0645\u0634\u0631\u0648\u0639. \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0623\u0631\u0636 \u0644\u064A\u0639\u0645\u0644 \u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062F\u0631\u0648\u0646 \u0644\u0647\u0627.",howH:"\u0643\u064A\u0641 \u0628\u064F\u0646\u064A \u0627\u0644\u0645\u0634\u0647\u062F",how:(i,t)=>`\u0627\u0644\u0645\u0634\u0647\u062F \u062B\u0644\u0627\u062B\u064A \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0645\u062D\u0633\u0648\u0628 \u0645\u0646 \u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u062F\u0631\u0648\u0646 \u0646\u0641\u0633\u0647: \u0645\u0639\u0638\u0645\u0647 \u0645\u0646 ${i}\u060C \u0648\u0645\u0627 \u0644\u0645 \u064A\u0638\u0647\u0631 \u0641\u064A\u0647 \u0645\u0646 ${t}\u060C \u0641\u0642\u062F \u062A\u062E\u062A\u0644\u0641 \u0628\u0639\u0636 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0639\u0646 \u0627\u0644\u0648\u0627\u0642\u0639 \u0627\u0644\u064A\u0648\u0645. \u0639\u0646\u062F \u0627\u0644\u0627\u0642\u062A\u0631\u0627\u0628 \u0627\u0644\u0634\u062F\u064A\u062F \u062A\u0635\u0628\u062D \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0623\u0646\u0639\u0645 \u0645\u0646 \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u0629. \u0627\u0644\u0642\u0637\u0639 \u0645\u0631\u0633\u0648\u0645\u0629 \u0645\u0646 \u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A \u0648\u0645\u0636\u0628\u0648\u0637\u0629 \u0639\u0644\u0649 \u0623\u0631\u0635\u0641\u0629 \u0627\u0644\u0634\u0648\u0627\u0631\u0639.`,home:"\u062A\u062E\u064A\u0651\u0644 \u0628\u064A\u062A\u0643 \u0639\u0644\u064A\u0647\u0627",bT:["\u0627\u0644\u064A\u0648\u0645","\u0628\u0639\u062F \u0627\u0644\u0628\u0646\u0627\u0621"],bL:"\u0634\u0643\u0644 \u0627\u0644\u0623\u0631\u0636",ai:"\u0635\u0648\u0631\u0629 \u062A\u062E\u064A\u0644\u064A\u0629 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",aiS:"\u0648\u0644\u064A\u0633\u062A \u062A\u0635\u0645\u064A\u0645\u0627\u064B \u0645\u0639\u062A\u0645\u062F\u0627\u064B",capB:"\u0647\u0643\u0630\u0627 \u0642\u062F \u064A\u0628\u062F\u0648 \u0627\u0644\u062D\u064A \u0628\u0639\u062F \u0627\u0644\u0628\u0646\u0627\u0621",aiH:"\u0645\u0646\u0638\u0631 \xAB\u0628\u0639\u062F \u0627\u0644\u0628\u0646\u0627\u0621\xBB \u062A\u062E\u064A\u0651\u0644\u064A: \u0635\u064F\u0646\u0639\u062A \u0623\u0634\u0643\u0627\u0644 \u0627\u0644\u0628\u064A\u0648\u062A \u0648\u0627\u0644\u062D\u062F\u0627\u0626\u0642 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u062F\u0627\u062E\u0644 \u062D\u062F\u0648\u062F \u0627\u0644\u0642\u0637\u0639. \u0644\u064A\u0633\u062A \u062A\u0635\u0627\u0645\u064A\u0645 \u0645\u0639\u062A\u0645\u062F\u0629 \u0648\u0644\u0627 \u0648\u0639\u062F\u0627\u064B \u0628\u0634\u0643\u0644 \u0627\u0644\u0628\u0646\u0627\u0621\u060C \u0648\u0642\u062F \u064A\u062E\u062A\u0644\u0641 \u0645\u0627 \u064A\u064F\u0628\u0646\u0649 \u0641\u0639\u0644\u0627\u064B."},en:{load:"Getting the scene ready",film:"Drone video",photo:"Drone photo",draw:"Drawn model",drawS:"A drawing of the project with the moving sun",real:"The real scene",realS:"In 3D, from the drone footage",shot:i=>"Filmed "+i,sub:"Swipe to turn and fly over the project. Tap any plot to play its drone video.",howH:"How the scene was made",how:(i,t)=>`The 3D scene is worked out from the drone footage itself: most of it is from ${i}, and places it missed are from ${t}, so some details may differ from today. Very close up, details become softer than in the original pictures. Plots are drawn from the land plan and fitted to the street kerbs.`,home:"Picture your own house on it",bT:["Today","Once built"],bL:"The land",ai:"Imagined with AI, not a photo",aiS:"and not an approved design",capB:"How the neighbourhood could look once built",aiH:"The view \u201COnce built\u201D is imagined: the houses and gardens were made with AI inside the plot borders. They are not approved designs and not a promise, and what gets built may differ."}},en=yg.ar,cS=()=>{let i=R.tv||Ee,t=gd(),e=N.dir==="rtl",n=jt&&!i?Math.min(Ki||0,ti.mid||0):0,s=jt?8:26;return{W:Q.w,H:Q.h,l:e?0:t,r:e?t:0,t:0,b:n,cl:(e?0:t)+s,cr:(e?t:0)+s,ct:R.tv?Q.h*.05:jt?66:22,cb:R.tv?Q.h*.27:n+(jt?66:80),tl:jt&&!i&&e?64:0,tr:jt&&!i&&!e?64:0}},hS={wake:ye,still:()=>R.still,free:cS,enter(){kn&&qh(),an(!1),$h()},left(){$h(),Qe()}};function Qe(){{let l=at("ail");l.hidden=!(R.bm&&(Ee||R.tv)),l.textContent=en.ai}let i=at("picb");if(!i||!G)return;let t=R.pid,e=Jt&&Jt.on,n=Ct&&Xe&&R.v!=="build"&&t!=="225",s=!jt&&Vo(),r=R.v==="villa"&&xd(t),a=Ct&&(r&&!ce.on||R.v==="plot"&&va(t)&&!e&&!R.bm);if(!Ct||Ee||R.tv||!(n||a||s||r)||jt&&ui!=="peek"){i.hidden=!0;return}i.hidden=!1;let o=`<div class="br1">${n?`<div class="seg bsw" role="group" aria-label="${en.bL}">${en.bT.map((l,c)=>`<button data-a="bm" data-m="${c}" class="${(R.bm?1:0)===c?"on":""}" aria-pressed="${(R.bm?1:0)===c}">${l}</button>`).join("")}</div>`:""}${a?`<button class="bt" data-a="film3">${qt(r?"photo":"play")}${r?en.photo:en.film}</button>`:""}${s?`<button class="bt" data-a="open">${qt("search")}${Yh(N.availN(Qi().length))}</button>`:""}</div>${R.bm&&n?`<small>${en.ai} ${en.aiS}</small>`:r&&ce.on?`<small>${en.shot(Fe.air.J.u[t][4])}</small>`:""}`;Qe.h!==o&&(Qe.h=o,i.innerHTML=o)}async function uS(i){try{Fe=i,_n=Fe.view,Fe.changed=()=>{Oe=!0,Kh()},Q.sharp=n=>{Ji=n,Q.resize(Q.w,Q.h,n),Oe=!0},Q.wait=()=>!_n.usable(_n.f,Q.cam)&&!_n.one_,ce=new Uh(Q,G,hS),Jt=new Ph(Q,Fe,G,ce,Qb),await Fe.load();let t=Fe.J.g5;Q.g.use(Fe.near,t.w,t.h,t.s),await Jt.load(),Ct=!0,Ge.dataset.real="1",Fe.on=!0,Q.view=_n,Q.film=()=>ce.film(),Q.paint=n=>ce.paint(n),Q.drawn(!1),Q.skyMesh.visible=!1,Fe.pm_.visible=!0,Q.upU.value=.6,It.uNear.value=4.5,It.uGrow.value=1,Q.setSun(2026,5,9,15),ig(),G.air=!0,G.setReach(Fe.air.J.q),G.minD=58,G.maxD=2600,G.pts=iS(),Xe=Fe.air.J.h||null,Q.relabel(),Q.pick(R.pid),md(),vd(),_a(!0),Object.assign(G.s,{h:0},G.home),G.snap();let e=at("hero").querySelector("p");e&&(e.textContent=en.sub),R.bm&&!Xe&&(R.bm=0),R.bm&&ji(!0,!0),qb(),await new Promise(n=>{let s=0,r=()=>{Q.now=performance.now(),Q.render(),_n.f||!Fe.air.ready||++s>80?n():setTimeout(r,16)};r()}),setTimeout(()=>_n.finer(),900)}catch(t){console.error(t),Fe=Jt=ce=Xe=null,Ct=!1,G.air=!1,Q.view=null,Q.film=null,R.bm=0,Q.drawn(!0),Q.g.use(),_a(!0)}}async function fS(i,t,e,n){let s={s:{...G.s},o:{...G.o},ins:{...G.ins},in:{...G.in},w:Q.w,h:Q.h,pr:Q.r.getPixelRatio(),lab:It.uLab.value,tw:G.tw,sp:G.spin,min:G.minD};ni(),Ge.classList.add("busy"),G.tw=null,G.spin=!1,G.ins={l:0,r:0,t:0,b:0},G.in={...G.ins},Q.resize(i,t,1),G.minD=40,Object.assign(G.s,{h:0},typeof e=="function"?e():e),G.snap(),R.shoot=!0,_n.sync=!0;for(let r=0;r<160&&(_n.before(Q.cam,performance.now()),!(r>4&&_n.settled));r++)await new Promise(a=>setTimeout(a,60));return pd(1),Q.house3&&Q.fitShadow(G.s.x,G.s.z,120),Q.now=performance.now(),Q.render(),n.drawImage(at("c"),0,0,i,t),R.shoot=!1,_n.sync=!1,Ge.classList.remove("busy"),G.minD=s.min,G.ins=s.ins,G.in=s.in,Q.resize(s.w,s.h,s.pr),Object.assign(G.s,s.s),Object.assign(G.o,s.o),G.apply(),G.spin=s.sp,It.uLab.value=s.lab,Oe=!0,ye(),!0}function ji(i,t){if(!Xe)return;let e=R.bm;R.bm=i?1:0,Fe.air.show(i?Qi().concat(rg()).filter(n=>Xe[n]):[],t||R.still),Gh=null,Qe(),i&&!e&&R.v==="home"&&!Ee&&an(!1),i&&!e&&Jt&&Jt.on&&(ni(),R.pid&&R.v==="plot"&&dr(R.pid,{flat:!0})),Oe=!0,ye()}function dS(){let i=R.bm&&Xe&&!(ce&&ce.on)&&!Ee&&!R.tv,t=i?N.dir+R.pid+Qi().length:"";if(t!==Gh&&(Gh=t,Oo.forEach(c=>c.e.remove()),Oo=i?Object.keys(Xe).filter(c=>gt[c]&&gt[c].st!=="S").map(c=>{let u=document.createElement("div");return u.className="pin hp"+(c===R.pid?" on":"")+(gt[c].st==="R"?" R":""),u.innerHTML=`<button class="num" data-a="bp" data-id="${c}" aria-label="${N.plot} ${c}">${c}</button>`,u.style.display="none",at("pins").append(u),{e:u,id:c,q:Xe[c],v:!1}}):[]),!Oo.length)return;let e=Q.w,n=Q.h,s=Q.cam.projectionMatrix.elements,r=Q.cam.matrixWorldInverse.elements,a=[],o=[];for(let c of Oo){let[u,f,h,d]=c.q,p=r[0]*u+r[4]*(f+1.4)+r[8]*h+r[12],x=r[1]*u+r[5]*(f+1.4)+r[9]*h+r[13],g=r[2]*u+r[6]*(f+1.4)+r[10]*h+r[14];if(g<-1){let m=((s[0]*p+s[8]*g)/-g*.5+.5)*e,_=(.5-(s[5]*x+s[9]*g)/-g*.5)*n,M=d*s[0]*e/2/-g,y=c.id===R.pid;(y||M>(jt?34:40))&&m>24&&m<e-24&&_>60&&_<n-(jt?Ki+70:20)&&!gg(m,_)&&o.push([y?-1:-g,c,m,_])}}o.sort((c,u)=>c[0]-u[0]);let l=new Set;for(let[,c,u,f]of o)a.some(h=>Math.abs(h[0]-u)<50&&Math.abs(h[1]-f)<32)||(a.push([u,f]),l.add(c),c.e.style.transform=`translate(${u.toFixed(1)}px,${(f-12).toFixed(1)}px)`);for(let c of Oo){let u=l.has(c);c.v!==u&&(c.v=u,c.e.style.display=u?"":"none")}}function pS(i,t){let e=G.rayAt(i,t),n=e.origin,s=e.direction,r=null,a=1e9;for(let o in Xe){if(!gt[o]||gt[o].st==="S")continue;let[l,c,u,f,h]=Xe[o],d=f*.5,p=0,x=1e9;for(let[g,m,_,M]of[[n.x,s.x,l-d,l+d],[n.y,s.y,h,c],[n.z,s.z,u-d,u+d]]){let y=1/(m||1e-9),S=(_-g)*y,w=(M-g)*y;S>w&&([S,w]=[w,S]),p=Math.max(p,S),x=Math.min(x,w)}p<x&&p<a&&(a=p,r=o)}return r}var rd=0,K0=0,hd=0,mS=i=>{let t=Q.b,e=null;for(let n=0;n<t.gi.length;n+=3){let s=t.gi[n];if(t.gp[s]<0)continue;let r=[0,1,2].map(a=>[t.gx[2*t.gi[n+a]]/39.9-820,t.gx[2*t.gi[n+a]+1]/39.9-320]).flat();if(Gi(r,i[0],i[1])){e=t.gp[s];break}}return e!==null};function J0(i){if(!Array.isArray(i))return!1;let t=!1;for(let e of i){let n=gt[e.plot_id];if(!n||e.plot_id==="225")continue;let s={Available:"A",Reserved:"R",Sold:"S"}[e.status];s&&n.st!==s&&(n.st=s,t=!0)}return t}var gS=!1;function vS(){gS=!0;let i=Zi.get("plot"),t=tS(kb.get("b")),e=Zi.get("q");if(at("load").classList.add("off"),setTimeout(()=>at("load").remove(),800),R.tv){G.ever=!0,an(!1),It.uGrow.value=1,nS();return}let n=Zi.get("fly"),s=Ct&&n?Jt.J.c.findIndex(l=>l.id===n):-1;if(s>=0&&!(i&&gt[i])){xa(null,s,Jt.J.c[s].a||0);return}if(i&&gt[i]){fd.forEach((l,c)=>{l[0]=2,l[3]=.95}),an(!1),i==="225"?Bs():gt[i].st==="A"&&t?Qh(i,t):ag(i),ye();return}if(Zi.has("ar")&&fg(),e){R.open=!0,Wo(),an(!1),at("q").value=e,jh(e,{go:!0}),ye();return}if(R.still){jt&&!Ct&&an(!1),R.bm&&Xe&&ji(!0),Qe(),ye();return}let r=R.h,a=G.home,o=ea(...Zh())[0]+.12;if(kn={t:0},Ct){Object.assign(G.s,{...a,h:0,a:a.a-.5,p:.41,D:a.D*.8}),G.snap(),G.fly({...a,h:0},{ms:4200,flat:!0,then:()=>{qh(),R.v==="home"&&(G.spin=.5)}}),Qe(),ye();return}It.uGrow.value=0,Yi={t:0,d:2.9},R.h=o,ei(o),Object.assign(G.s,{...a,a:a.a-.62,p:Math.min(1.2,a.p+.28),D:a.D*1.12}),G.apply(),G.fly(a,{ms:4200,flat:!0,then:()=>{G.spin=!jt}}),Vh(r,4200,()=>{qh(),jt&&setTimeout(()=>an(!1),1300)}),ye()}function qh(){kn&&(kn=null,Yi&&(Yi=null,It.uGrow.value=1,Q.dirtyShadow=!0),zn&&(zn=null,ei(Yo())),ye())}try{if(!document.createElement("canvas").getContext("webgl2"))throw 0;cd().catch(t=>{console.error(t),j0(N.err)})}catch{Ed("ar"),j0(N.nogl)}function j0(i){let t=at("load");t&&(t.innerHTML=`<div class="ld"><i class="lg"></i><p>${i}</p><p><a class="bt" href="">${N.retry}</a></p><p><a class="bt" href="../">${N.real}</a></p></div>`)}
