var ug=Object.defineProperty;var fg=(i,t,e)=>t in i?ug(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Aa=(i,t,e)=>fg(i,typeof t!="symbol"?t+"":t,e);var Sp=0,Fu=1,wp=2;var er=1,Ep=2,Zr=3,pi=0,xn=1,Ye=2,nr=0,Qr=1,ta=2,Nu=3,Uu=4,Tp=5;var ir=100,Ap=101,Rp=102,Cp=103,Pp=104,Ip=200,Lp=201,Dp=202,Fp=203,ku=204,Ou=205,Np=206,Up=207,kp=208,Op=209,Bp=210,zp=211,Hp=212,Gp=213,Vp=214,Rl=0,Cl=1,Pl=2,Or=3,Il=4,Ll=5,Dl=6,Fl=7,hc=0,Wp=1,qp=2,Bi=0,Bu=1,zu=2,Hu=3,Gu=4,Vu=5,Wu=6,mo=7;var qu=300,cs=301,Cs=302,go=303,vo=304,Nl=1e3,On=1001,Ul=1002,$e=1003,uc=1004;var $u=1005;var Ve=1006,$p=1007;var hs=1008;var Bn=1009,Xu=1010,ju=1011,ea=1012,fc=1013,mi=1014,_n=1015,gi=1016,dc=1017,pc=1018,sr=1020,Ku=35902,Ju=35899,Yu=1021,Zu=1022,yn=1023,Fi=1026,zi=1027,Qu=1028,mc=1029,Ps=1030,gc=1031;var vc=1033,bo=33776,xo=33777,_o=33778,yo=33779,bc=35840,xc=35841,_c=35842,yc=35843,Mc=36196,Sc=37492,wc=37496,Ec=37488,Tc=37489,Mo=37490,Ac=37491,Rc=37808,Cc=37809,Pc=37810,Ic=37811,Lc=37812,Dc=37813,Fc=37814,Nc=37815,Uc=37816,kc=37817,Oc=37818,Bc=37819,zc=37820,Hc=37821,Gc=36492,Vc=36494,Wc=36495,qc=36283,$c=36284,So=36285,Xc=36286;var ka=2300,kl=2301,El=2302,Mu=2303,Su=2400,wu=2401,Eu=2402;var Xp=3200;var jc=0,jp=1,an="",Dn="srgb",Oa="srgb-linear",Ba="linear",Ne="srgb";var Tl=7680;var Kp=519,Jp=512,Yp=513,Zp=514,tf=515,Qp=516,tm=517,ef=518,nf=519,sf=35044,wo=35048;var rf="300 es",Qn=2e3,Br=2001;function dg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var pg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(pg.Float16Array=Float16Array);function mg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function em(){let i=zr("canvas");return i.style.display="block",i}var Ud={},Hr=null;function za(...i){let t="THREE."+i.shift();Hr?Hr("log",t,...i):console.log(t,...i)}function nm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=nm(i);let t="THREE."+i.shift();if(Hr)Hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Yt(...i){i=nm(i);let t="THREE."+i.shift();if(Hr)Hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Di(...i){let t=i.join(" ");t in Ud||(Ud[t]=!0,Qt(...i))}function im(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var sm={[Rl]:Rl,[Pl]:Dl,[Il]:Il,[Or]:Ll,[Cl]:Cl,[Dl]:Pl,[Fl]:Fl,[Ll]:Or},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jh=Math.PI/180,Ol=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function gg(i,t){return(i%t+t)%t}function Yh(i,t,e){return(1-e)*i+e*t}function Kc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function am(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var hf=class hf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hf.prototype.isVector2=!0;var Wt=hf,mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==h||c!==d||f!==p){let g=l*h+c*d+f*p+u*v;g<0&&(h=-h,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),_=Math.sin(x);m=Math.sin(m*x)/_,o=Math.sin(o*x)/_,l=l*m+h*o,c=c*m+d*o,f=f*m+p*o,u=u*m+v*o}else{l=l*m+h*o,c=c*m+d*o,f=f*m+p*o,u=u*m+v*o;let x=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=x,c*=x,f*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],u=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*u+l*d-c*h,t[e+1]=l*p+f*h+c*u-o*d,t[e+2]=c*p+f*d+o*h-l*u,t[e+3]=f*p-o*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),u=o(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"YZX":this._x=h*f*u+c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u-h*d*p;break;case"XZY":this._x=h*f*u-c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u+h*d*p;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=n+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},uf=class uf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*f,this.y=n+l*f+o*c-r*u,this.z=s+l*u+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zh.copy(this).projectOnVector(t),this.sub(Zh)}reflect(t){return this.sub(Zh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uf.prototype.isVector3=!0;var G=uf,Zh=new G,kd=new mn,ff=class ff{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],p=n[8],v=s[0],g=s[3],m=s[6],x=s[1],_=s[4],y=s[7],w=s[2],M=s[5],b=s[8];return r[0]=a*v+o*x+l*w,r[3]=a*g+o*_+l*M,r[6]=a*m+o*y+l*b,r[1]=c*v+f*x+u*w,r[4]=c*g+f*_+u*M,r[7]=c*m+f*y+u*b,r[2]=h*v+d*x+p*w,r[5]=h*g+d*_+p*M,r[8]=h*m+d*y+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=f*a-o*c,h=o*l-f*r,d=c*r-a*l,p=e*u+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-f*n)*v,t[2]=(o*n-s*a)*v,t[3]=h*v,t[4]=(f*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qh.makeScale(t,e)),this}rotate(t){return Di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qh.makeRotation(-t)),this}translate(t,e){return Di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ff.prototype.isMatrix3=!0;var te=ff,Qh=new te,Od=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bd=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vg(){let i={enabled:!0,workingColorSpace:Oa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ne&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===an?Ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Oa]:{primaries:t,whitePoint:n,transfer:Ba,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}var we=vg();function as(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,Bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xr===void 0&&(xr=zr("canvas")),xr.width=t.width,xr.height=t.height;let s=xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=as(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(as(e[n]/255)*255):e[n]=as(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bg=0,Gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tu(s[a].image)):r.push(tu(s[a]))}else r=tu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function tu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var xg=0,eu=new G,Je=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=On,s=On,r=Ve,a=hs,o=yn,l=Bn,c=i.DEFAULT_ANISOTROPY,f=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=rr(),this.name="",this.source=new Gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(eu).x}get height(){return this.source.getSize(eu).y}get depth(){return this.source.getSize(eu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nl:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case Ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nl:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case Ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=qu;Je.DEFAULT_ANISOTROPY=1;var df=class df{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,w=(m+1)/2,M=(f+h)/4,b=(u+v)/4,S=(p+g)/4;return _>y&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=b/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=b/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(h-f)*(h-f));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-v)/x,this.z=(h-f)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};df.prototype.isVector4=!0;var Re=df,zl=class extends Ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends zl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ha=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hl=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var cc=class cc{constructor(t,e,n,s,r,a,o,l,c,f,u,h,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,u,h,d,p,v,g)}set(t,e,n,s,r,a,o,l,c,f,u,h,d,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=h,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),a=1/_r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*f,d=a*u,p=o*f,v=o*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,d=l*u,p=c*f,v=c*u;e[0]=h+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,d=l*u,p=c*f,v=c*u;e[0]=h-v*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,d=a*u,p=o*f,v=o*u;e[0]=l*f,e[4]=p*c-d,e[8]=h*c+v,e[1]=l*u,e[5]=v*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*f,e[4]=v-h*u,e[8]=p*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*u+p,e[10]=h-v*u}else if(t.order==="XZY"){let h=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+v,e[5]=a*f,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*f,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_g,t,yg)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),_s.crossVectors(n,Wn),_s.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),_s.crossVectors(n,Wn)),_s.normalize(),qo.crossVectors(Wn,_s),s[0]=_s.x,s[4]=qo.x,s[8]=Wn.x,s[1]=_s.y,s[5]=qo.y,s[9]=Wn.y,s[2]=_s.z,s[6]=qo.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],x=n[3],_=n[7],y=n[11],w=n[15],M=s[0],b=s[4],S=s[8],I=s[12],A=s[1],L=s[5],P=s[9],C=s[13],N=s[2],z=s[6],k=s[10],O=s[14],$=s[3],V=s[7],J=s[11],ot=s[15];return r[0]=a*M+o*A+l*N+c*$,r[4]=a*b+o*L+l*z+c*V,r[8]=a*S+o*P+l*k+c*J,r[12]=a*I+o*C+l*O+c*ot,r[1]=f*M+u*A+h*N+d*$,r[5]=f*b+u*L+h*z+d*V,r[9]=f*S+u*P+h*k+d*J,r[13]=f*I+u*C+h*O+d*ot,r[2]=p*M+v*A+g*N+m*$,r[6]=p*b+v*L+g*z+m*V,r[10]=p*S+v*P+g*k+m*J,r[14]=p*I+v*C+g*O+m*ot,r[3]=x*M+_*A+y*N+w*$,r[7]=x*b+_*L+y*z+w*V,r[11]=x*S+_*P+y*k+w*J,r[15]=x*I+_*C+y*O+w*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],x=l*d-c*h,_=o*d-c*u,y=o*h-l*u,w=a*d-c*f,M=a*h-l*f,b=a*u-o*f;return e*(v*x-g*_+m*y)-n*(p*x-g*w+m*M)+s*(p*_-v*w+m*b)-r*(p*y-v*M+g*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],x=e*o-n*a,_=e*l-s*a,y=e*c-r*a,w=n*l-s*o,M=n*c-r*o,b=s*c-r*l,S=f*v-u*p,I=f*g-h*p,A=f*m-d*p,L=u*g-h*v,P=u*m-d*v,C=h*m-d*g,N=x*C-_*P+y*L+w*A-M*I+b*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/N;return t[0]=(o*C-l*P+c*L)*z,t[1]=(s*P-n*C-r*L)*z,t[2]=(v*b-g*M+m*w)*z,t[3]=(h*M-u*b-d*w)*z,t[4]=(l*A-a*C-c*I)*z,t[5]=(e*C-s*A+r*I)*z,t[6]=(g*y-p*b-m*_)*z,t[7]=(f*b-h*y+d*_)*z,t[8]=(a*P-o*A+c*S)*z,t[9]=(n*A-e*P-r*S)*z,t[10]=(p*M-v*y+m*x)*z,t[11]=(u*y-f*M-d*x)*z,t[12]=(o*I-a*L-l*S)*z,t[13]=(e*L-n*I+s*S)*z,t[14]=(v*_-p*w-g*x)*z,t[15]=(f*w-u*_+h*x)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,u=o+o,h=r*c,d=r*f,p=r*u,v=a*f,g=a*u,m=o*u,x=l*c,_=l*f,y=l*u,w=n.x,M=n.y,b=n.z;return s[0]=(1-(v+m))*w,s[1]=(d+y)*w,s[2]=(p-_)*w,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(h+m))*M,s[6]=(g+x)*M,s[7]=0,s[8]=(p+_)*b,s[9]=(g-x)*b,s[10]=(1-(h+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),l=_r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,f=1/o,u=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=f,li.elements[5]*=f,li.elements[6]*=f,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Qn,l=!1){let c=this.elements,f=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Qn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Br)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Qn,l=!1){let c=this.elements,f=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Qn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Br)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};cc.prototype.isMatrix4=!0;var Te=cc,_r=new G,li=new Te,_g=new G(0,0,0),yg=new G(1,1,1),_s=new G,qo=new G,Wn=new G,zd=new Te,Hd=new mn,os=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};os.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Mg=0,Gd=new G,yr=new mn,es=new Te,$o=new G,Ra=new G,Sg=new G,wg=new mn,Vd=new G(1,0,0),Wd=new G(0,1,0),qd=new G(0,0,1),$d={type:"added"},Eg={type:"removed"},Mr={type:"childadded",child:null},nu={type:"childremoved",child:null},iu=!0,su=!0,gn=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new os,n=new mn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new te}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=iu,this.matrixWorldAutoUpdate=su,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(Vd,t)}rotateY(t){return this.rotateOnAxis(Wd,t)}rotateZ(t){return this.rotateOnAxis(qd,t)}translateOnAxis(t,e){return Gd.copy(t).applyQuaternion(this.quaternion),this.position.add(Gd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vd,t)}translateY(t){return this.translateOnAxis(Wd,t)}translateZ(t){return this.translateOnAxis(qd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$o.copy(t):$o.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(Ra,$o,this.up):es.lookAt($o,Ra,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(es),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($d),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Eg),nu.child=t,this.dispatchEvent(nu),nu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($d),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,t,Sg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,wg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),iu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),iu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),su}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),su=t}};gn.DEFAULT_UP=new G(0,1,0);var pn=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tg={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},$s={h:0,s:0,l:0};function ru(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var le=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=gg(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ru(a,r,t+1/3),this.g=ru(a,r,t),this.b=ru(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=Dn){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){let n=om[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=kr(t.r),this.g=kr(t.g),this.b=kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return we.workingToColorSpace(An.copy(this),t),Math.round(Ee(An.r*255,0,255))*65536+Math.round(Ee(An.g*255,0,255))*256+Math.round(Ee(An.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Dn){we.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL($s),ci.s===0&&(ci.h=$s.h),$s.s===0&&($s.h=ci.h);let n=Yh(ci.h,$s.h,e),s=Yh(ci.s,$s.s,e),r=Yh(ci.l,$s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new le;le.NAMES=om;var Ys=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new G,ns=new G,au=new G,is=new G,Sr=new G,wr=new G,Xd=new G,ou=new G,lu=new G,cu=new G,hu=new Re,uu=new Re,fu=new Re,qr=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),ns.subVectors(n,e),au.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(ns),l=hi.dot(au),c=ns.dot(ns),f=ns.dot(au),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(c*l-o*f)*h,p=(a*f-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(a,is.y),l.addScaledVector(o,is.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return hu.setScalar(0),uu.setScalar(0),fu.setScalar(0),hu.fromBufferAttribute(t,e),uu.fromBufferAttribute(t,n),fu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hu,r.x),a.addScaledVector(uu,r.y),a.addScaledVector(fu,r.z),a}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),ns.subVectors(t,e),hi.cross(ns).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),hi.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Sr.subVectors(s,n),wr.subVectors(r,n),ou.subVectors(t,n);let l=Sr.dot(ou),c=wr.dot(ou);if(l<=0&&c<=0)return e.copy(n);lu.subVectors(t,s);let f=Sr.dot(lu),u=wr.dot(lu);if(f>=0&&u<=f)return e.copy(s);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(Sr,a);cu.subVectors(t,r);let d=Sr.dot(cu),p=wr.dot(cu);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(wr,o);let g=f*p-d*u;if(g<=0&&u-f>=0&&d-p>=0)return Xd.subVectors(r,s),o=(u-f)/(u-f+(d-p)),e.copy(s).addScaledVector(Xd,o);let m=1/(g+v+h);return a=v*m,o=h*m,e.copy(n).addScaledVector(Sr,a).addScaledVector(wr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ui=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(t.matrixWorld),this.union(Xo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ca),jo.subVectors(this.max,Ca),Er.subVectors(t.a,Ca),Tr.subVectors(t.b,Ca),Ar.subVectors(t.c,Ca),!du(Ag,Er,Tr,Ar,jo)))return!1;ys.subVectors(Tr,Er),Ms.subVectors(Ar,Tr),Xs.subVectors(Er,Ar);let e=[0,-ys.z,ys.y,0,-Ms.z,Ms.y,0,-Xs.z,Xs.y,ys.z,0,-ys.x,Ms.z,0,-Ms.x,Xs.z,0,-Xs.x,-ys.y,ys.x,0,-Ms.y,Ms.x,0,-Xs.y,Xs.x,0];return du(e,Er,Tr,Ar,jo)?(Ko.crossVectors(ys,Ms),e=[Ko.x,Ko.y,Ko.z],du(e,Er,Tr,Ar,jo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ss=[new G,new G,new G,new G,new G,new G,new G,new G],ui=new G,Xo=new Ui,Er=new G,Tr=new G,Ar=new G,ys=new G,Ms=new G,Xs=new G,Ca=new G,jo=new G,Ko=new G,js=new G,Ag=[1,0,0,0,1,0,0,0,1];function du(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){js.fromArray(i,r);let o=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),f=n.dot(js);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var en=new G,Jo=new Wt,Rg=0,Ue=class extends Ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sf,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?Jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jo.fromBufferAttribute(this,e),Jo.applyMatrix3(t),this.setXY(e,Jo.x,Jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.array)}};var Ga=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Va=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Nt=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cg=new Ui,Pa=new G,pu=new G,ti=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pa.subVectors(t,this.center);let e=Pa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pa.copy(t.center).add(pu)),this.expandByPoint(Pa.copy(t.center).sub(pu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pg=0,Zn=new Te,mu=new gn,Rr=new G,qn=new Ui,Ia=new Ui,Ii=new G,Yo=new G,Zo=new G,Me=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dg(t)?Va:Ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return mu.lookAt(t),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yo.addVectors(this.boundingBox.min,qn.min),Zo.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(Yo),this.boundingBox.expandByPoint(Zo)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ia.setFromBufferAttribute(o),this.morphTargetsRelative?(Yo.addVectors(qn.min,Ia.min),Zo.addVectors(qn.max,Ia.max),qn.expandByPoint(Yo),qn.expandByPoint(Zo)):(qn.expandByPoint(Ia.min),qn.expandByPoint(Ia.max))}qn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Ii.fromBufferAttribute(o,c),l&&(Rr.fromBufferAttribute(t,c),Ii.add(Rr)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new G,l[I]=new G;let f=new G,u=new G,h=new G,d=new Wt,p=new Wt,v=new Wt,g=new G,m=new G;function x(I,A,L){c[I]=c[A]=c[L]=1,f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,L),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,L),u.sub(f),h.sub(f),p.sub(d),v.sub(d);let P=1/(p.x*v.y-v.x*p.y);isFinite(P)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(P),o[I].add(g),o[A].add(g),o[L].add(g),l[I].add(m),l[A].add(m),l[L].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,A=_.length;I<A;++I){let L=_[I],P=L.start,C=L.count;for(let N=P,z=Math.min(t.count,P+C);N<z;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new G,w=new G,M=new G,b=new G;function S(I){M.fromBufferAttribute(s,I),b.copy(M);let A=o[I];y.copy(A),y.sub(M.multiplyScalar(M.dot(A))).normalize(),y.lengthSq()===0&&(Math.abs(b.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(b,y).normalize()),w.crossVectors(b,A);let P=w.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,P)}for(let I=0,A=n.count;I<A;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,f=new G,u=new G;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),v=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ii.fromBufferAttribute(t,e),Ii.normalize(),t.setXYZ(e,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*f;for(let m=0;m<f;m++)h[p++]=c[d++]}return new Ue(h,f,u)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],u=r[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sf,this.updateRanges=[],this.version=0,this.uuid=rr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=jd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=rr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new G,Wa=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Jc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.data.array)}},gu=new G,Ig=new G,Lg=new te,fi=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gu.subVectors(n,e).cross(Ig.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lg.getNormalMatrix(t),s=this.coplanarPoint(gu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dg=0,ei=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Qr,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ku,this.blendDst=Ou,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tl,this.stencilZFail=Tl,this.stencilZPass=Tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$r=class extends ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cr,La=new G,Pr=new G,Ir=new G,Lr=new Wt,Da=new Wt,lm=new Te,Qo=new G,Fa=new G,tl=new G,Kd=new Wt,vu=new Wt,Jd=new Wt,qa=class extends gn{constructor(t=new $r){if(super(),this.isSprite=!0,this.type="Sprite",Cr===void 0){Cr=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gl(e,5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute("position",new Wa(n,3,0,!1)),Cr.setAttribute("uv",new Wa(n,2,3,!1))}this.geometry=Cr,this.material=t,this.center=new Wt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pr.setFromMatrixScale(this.matrixWorld),lm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pr.multiplyScalar(-Ir.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;el(Qo.set(-.5,-.5,0),Ir,a,Pr,s,r),el(Fa.set(.5,-.5,0),Ir,a,Pr,s,r),el(tl.set(.5,.5,0),Ir,a,Pr,s,r),Kd.set(0,0),vu.set(1,0),Jd.set(1,1);let o=t.ray.intersectTriangle(Qo,Fa,tl,!1,La);if(o===null&&(el(Fa.set(-.5,.5,0),Ir,a,Pr,s,r),vu.set(0,1),o=t.ray.intersectTriangle(Qo,tl,Fa,!1,La),o===null))return;let l=t.ray.origin.distanceTo(La);l<t.near||l>t.far||e.push({distance:l,point:La.clone(),uv:qr.getInterpolation(La,Qo,Fa,tl,Kd,vu,Jd,new Wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function el(i,t,e,n,s,r){Lr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Da.x=r*Lr.x-s*Lr.y,Da.y=s*Lr.x+r*Lr.y):Da.copy(Lr),i.copy(t),i.x+=Da.x,i.y+=Da.y,i.applyMatrix4(lm)}var rs=new G,bu=new G,nl=new G,il=new G,Zs=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,e),rs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){bu.copy(t).add(e).multiplyScalar(.5),nl.copy(e).sub(t).normalize(),il.copy(this.origin).sub(bu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(nl),o=il.dot(this.direction),l=-il.dot(nl),c=il.lengthSq(),f=Math.abs(1-a*a),u,h,d,p;if(f>0)if(u=a*l-o,h=a*o-l,p=r*f,u>=0)if(h>=-p)if(h<=p){let v=1/f;u*=v,h*=v,d=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c):h<=p?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bu).addScaledVector(nl,h),d}intersectSphere(t,e){if(t.radius<0)return null;rs.subVectors(t.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,x=n.y-a.y,_=n.z-a.z,y=Math.abs(l),w=Math.abs(c),M=Math.abs(f),b,S,I,A,L,P,C,N,z,k,O,$;if(y>=w&&y>=M?(I=l,P=u,z=p,$=m,l>=0?(b=c,S=f,A=h,L=d,C=v,N=g,k=x,O=_):(b=f,S=c,A=d,L=h,C=g,N=v,k=_,O=x)):w>=M?(I=c,P=h,z=v,$=x,c>=0?(b=f,S=l,A=d,L=u,C=g,N=p,k=_,O=m):(b=l,S=f,A=u,L=d,C=p,N=g,k=m,O=_)):(I=f,P=d,z=g,$=_,f>=0?(b=l,S=c,A=u,L=h,C=p,N=v,k=m,O=x):(b=c,S=l,A=h,L=u,C=v,N=p,k=x,O=m)),I===0)return null;let V=b/I,J=S/I,ot=1/I,dt=A-V*P,qt=L-J*P,Q=C-V*z,ft=N-J*z,At=k-V*$,Dt=O-J*$,pt=At*ft-Dt*Q,Xt=dt*Dt-qt*At,Le=Q*qt-ft*dt;if(s){if(pt<0||Xt<0||Le<0)return null}else if((pt<0||Xt<0||Le<0)&&(pt>0||Xt>0||Le>0))return null;let Bt=pt+Xt+Le;if(Bt===0)return null;let ue=ot*(pt*P+Xt*z+Le*$);return(Bt>0?ue<0:ue>0)?null:this.at(ue/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vl=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yd=new Te,Ks=new Zs,sl=new ti,Zd=new G,rl=new G,al=new G,ol=new G,Qd=new G,tp=new G,ep=new G,ll=new Wt,cl=new Wt,hl=new Wt,xu=new Re,ul=new Re,np=new G,fl=new G,me=class extends gn{constructor(t=new Me,e=new Vl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ul.setScalar(0);for(let c=0,f=a.length;c<f;c++){let u=l[c];u!==0&&(xu.fromBufferAttribute(a[c],e),o?ul.addScaledVector(xu,u):ul.addScaledVector(xu.sub(n),u))}n.add(ul)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(sl.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(sl,Zd)===null||Ks.origin.distanceToSquared(Zd)>(t.far-t.near)**2))&&(Yd.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(Yd),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=a[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,w=_;y<w;y+=3){let M=o.getX(y),b=o.getX(y+1),S=o.getX(y+2);s=dl(this,m,t,n,c,f,u,M,b,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let x=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);s=dl(this,a,t,n,c,f,u,x,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let g=h[p],m=a[g.materialIndex],x=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=x,w=_;y<w;y+=3){let M=y,b=y+1,S=y+2;s=dl(this,m,t,n,c,f,u,M,b,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){let x=g,_=g+1,y=g+2;s=dl(this,a,t,n,c,f,u,x,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Fg(i,t,e,n,s,r,a,o){let l;if(t.side===xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===pi,o),l===null)return null;fl.copy(o),fl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fl);return c<e.near||c>e.far?null:{distance:c,point:fl.clone(),object:i}}function dl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,rl),i.getVertexAttribute("position",l,al),i.getVertexAttribute("position",c,ol);let f=Fg(i,t,e,n,rl,al,ol,np);if(f){let u=new G;qr.getBarycoord(np,rl,al,ol,u),s&&(i.getVertexAttribute("uv",o,ll),i.getVertexAttribute("uv",l,cl),i.getVertexAttribute("uv",c,hl),f.uv=new Wt().addScaledVector(ll,u.x).addScaledVector(cl,u.y).addScaledVector(hl,u.z)),r&&(i.getVertexAttribute("uv1",o,ll),i.getVertexAttribute("uv1",l,cl),i.getVertexAttribute("uv1",c,hl),f.uv1=new Wt().addScaledVector(ll,u.x).addScaledVector(cl,u.y).addScaledVector(hl,u.z)),a&&(i.getVertexAttribute("normal",o,Qd),i.getVertexAttribute("normal",l,tp),i.getVertexAttribute("normal",c,ep),f.normal=new G().addScaledVector(Qd,u.x).addScaledVector(tp,u.y).addScaledVector(ep,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new G,materialIndex:0};qr.getNormal(rl,al,ol,h.normal),f.face=h,f.barycoord=u}return f}var ni=class extends Je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=$e,f=$e,u,h){super(null,a,o,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Js=new ti,Ng=new Wt(.5,.5),pl=new G,ki=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],u=r[5],h=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],x=r[12],_=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-a,d-f,m-p,w-x).normalize(),s[1].setComponents(c+a,d+f,m+p,w+x).normalize(),s[2].setComponents(c+o,d+u,m+v,w+_).normalize(),s[3].setComponents(c-o,d-u,m-v,w-_).normalize(),n)s[4].setComponents(l,h,g,y).normalize(),s[5].setComponents(c-l,d-h,m-g,w-y).normalize();else if(s[4].setComponents(c-l,d-h,m-g,w-y).normalize(),e===Qn)s[5].setComponents(c+l,d+h,m+g,w+y).normalize();else if(e===Br)s[5].setComponents(l,h,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=Ng.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pl.x=s.normal.x>0?t.max.x:t.min.x,pl.y=s.normal.y>0?t.max.y:t.min.y,pl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ip=new Te,Wl=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ip.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ki),n[s].setFromProjectionMatrix(ip,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Qs=class extends ei{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ql=new G,$l=new G,sp=new Te,Na=new Zs,ml=new ti,_u=new G,rp=new G,Xr=class extends gn{constructor(t=new Me,e=new Qs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ql.fromBufferAttribute(e,s-1),$l.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ql.distanceTo($l);t.setAttribute("lineDistance",new Nt(n,1))}else Qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,t.ray.intersectsSphere(ml)===!1)return;sp.copy(s).invert(),Na.copy(t.ray).applyMatrix4(sp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){let m=f.getX(v),x=f.getX(v+1),_=gl(this,t,Na,l,m,x,v);_&&e.push(_)}if(this.isLineLoop){let v=f.getX(p-1),g=f.getX(d),m=gl(this,t,Na,l,v,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,g=p-1;v<g;v+=c){let m=gl(this,t,Na,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=gl(this,t,Na,l,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gl(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(ql.fromBufferAttribute(o,s),$l.fromBufferAttribute(o,r),e.distanceSqToSegment(ql,$l,_u,rp)>n)return;_u.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(_u);if(!(c<t.near||c>t.far))return{distance:c,point:rp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ap=new G,op=new G,$a=class extends Xr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ap.fromBufferAttribute(e,s),op.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ap.distanceTo(op);t.setAttribute("lineDistance",new Nt(n,1))}else Qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xl=class extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lp=new Te,Tu=new Zs,vl=new ti,bl=new G,Xa=class extends gn{constructor(t=new Me,e=new Xl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(s),vl.radius+=r,t.ray.intersectsSphere(vl)===!1)return;lp.copy(s).invert(),Tu.copy(t.ray).applyMatrix4(lp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,v=d;p<v;p++){let g=c.getX(p);bl.fromBufferAttribute(u,g),cp(bl,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=h,v=d;p<v;p++)bl.fromBufferAttribute(u,p),cp(bl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cp(i,t,e,n,s,r,a){let o=Tu.distanceSqToPoint(i);if(o<e){let l=new G;Tu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ja=class extends Je{constructor(t,e,n,s,r=Ve,a=Ve,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let f=this;function u(){f.needsUpdate=!0,f._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Ka=class extends Je{constructor(t=[],e=cs,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ws=class extends Je{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends Je{constructor(t,e,n=mi,s,r,a,o=$e,l=$e,c,f=Fi,u=1){if(f!==Fi&&f!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ja=class extends ls{constructor(t,e=mi,n=cs,s,r,a=$e,o=$e,l,c=Fi){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ya=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Oi=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(u,2));function p(v,g,m,x,_,y,w,M,b,S,I){let A=y/b,L=w/S,P=y/2,C=w/2,N=M/2,z=b+1,k=S+1,O=0,$=0,V=new G;for(let J=0;J<k;J++){let ot=J*L-C;for(let dt=0;dt<z;dt++){let qt=dt*A-P;V[v]=qt*x,V[g]=ot*_,V[m]=N,c.push(V.x,V.y,V.z),V[v]=0,V[g]=0,V[m]=M>0?1:-1,f.push(V.x,V.y,V.z),u.push(dt/b),u.push(1-J/S),O+=1}}for(let J=0;J<S;J++)for(let ot=0;ot<b;ot++){let dt=h+ot+z*J,qt=h+ot+z*(J+1),Q=h+(ot+1)+z*(J+1),ft=h+(ot+1)+z*J;l.push(dt,qt,ft),l.push(qt,Q,ft),$+=6}o.addGroup(d,$,I),d+=$,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Za=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],d=[],p=0,v=[],g=n/2,m=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(d,2));function x(){let y=new G,w=new G,M=0,b=(e-t)/n;for(let S=0;S<=r;S++){let I=[],A=S/r,L=A*(e-t)+t;for(let P=0;P<=s;P++){let C=P/s,N=C*l+o,z=Math.sin(N),k=Math.cos(N);w.x=L*z,w.y=-A*n+g,w.z=L*k,u.push(w.x,w.y,w.z),y.set(z,b,k).normalize(),h.push(y.x,y.y,y.z),d.push(C,1-A),I.push(p++)}v.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let A=v[I][S],L=v[I+1][S],P=v[I+1][S+1],C=v[I][S+1];(t>0||I!==0)&&(f.push(A,L,C),M+=3),(e>0||I!==r-1)&&(f.push(L,P,C),M+=3)}c.addGroup(m,M,0),m+=M}function _(y){let w=p,M=new Wt,b=new G,S=0,I=y===!0?t:e,A=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*A,0),h.push(0,A,0),d.push(.5,.5),p++;let L=p;for(let P=0;P<=s;P++){let N=P/s*l+o,z=Math.cos(N),k=Math.sin(N);b.x=I*k,b.y=g*A,b.z=I*z,u.push(b.x,b.y,b.z),h.push(0,A,0),M.x=z*.5+.5,M.y=k*.5*A+.5,d.push(M.x,M.y),p++}for(let P=0;P<s;P++){let C=w+P,N=L+P;y===!0?f.push(N,N+1,C):f.push(N+1,N,C),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var jl=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new Nt(r,3)),this.setAttribute("normal",new Nt(r.slice(),3)),this.setAttribute("uv",new Nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new G,y=new G,w=new G;for(let M=0;M<e.length;M+=3)d(e[M+0],_),d(e[M+1],y),d(e[M+2],w),l(_,y,w,x)}function l(x,_,y,w){let M=w+1,b=[];for(let S=0;S<=M;S++){b[S]=[];let I=x.clone().lerp(y,S/M),A=_.clone().lerp(y,S/M),L=M-S;for(let P=0;P<=L;P++)P===0&&S===M?b[S][P]=I:b[S][P]=I.clone().lerp(A,P/L)}for(let S=0;S<M;S++)for(let I=0;I<2*(M-S)-1;I++){let A=Math.floor(I/2);I%2===0?(h(b[S][A+1]),h(b[S+1][A]),h(b[S][A])):(h(b[S][A+1]),h(b[S+1][A+1]),h(b[S+1][A]))}}function c(x){let _=new G;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function f(){let x=new G;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=g(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;a.push(y,1-w)}p(),u()}function u(){for(let x=0;x<a.length;x+=6){let _=a[x+0],y=a[x+2],w=a[x+4],M=Math.max(_,y,w),b=Math.min(_,y,w);M>.9&&b<.1&&(_<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function d(x,_){let y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){let x=new G,_=new G,y=new G,w=new G,M=new Wt,b=new Wt,S=new Wt;for(let I=0,A=0;I<r.length;I+=9,A+=6){x.set(r[I+0],r[I+1],r[I+2]),_.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),M.set(a[A+0],a[A+1]),b.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),w.copy(x).add(_).add(y).divideScalar(3);let L=g(w);v(M,A+0,x,L),v(b,A+2,_,L),v(S,A+4,y,L)}}function v(x,_,y,w){w<0&&x.x===1&&(a[_]=x.x-1),y.x===0&&y.z===0&&(a[_]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};function Ug(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=cm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Hg(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let f=o,u=l;for(let h=e;h<s;h+=e){let d=i[h],p=i[h+1];d<o&&(o=d),p<l&&(l=p),d>f&&(f=d),p>u&&(u=p)}c=Math.max(f-o,u-l),c=c!==0?32767/c:0}return Qa(r,a,e,o,l,c,0),a}function cm(i,t,e,n,s){let r;if(s===Zg(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hp(a/n|0,i[a],i[a+1],r);return r&&jr(r,r.next)&&(eo(r),r=r.next),r}function tr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(jr(e,e.next)||qe(e.prev,e,e.next)===0)){if(eo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&$g(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Og(i,n,s,r):kg(i)){t.push(l.i,i.i,c.i),eo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Bg(tr(i),t),Qa(i,t,e,n,s,r,2)):a===2&&zg(i,t,e,n,s,r):Qa(tr(i),t,e,n,s,r,1);break}}}function kg(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(s,r,a),u=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=f&&p.x<=h&&p.y>=u&&p.y<=d&&Ua(s,o,r,l,a,c,p.x,p.y)&&qe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Og(i,t,e,n){let s=i.prev,r=i,a=i.next;if(qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,u=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(f,u,h),v=Math.max(o,l,c),g=Math.max(f,u,h),m=Au(d,p,t,e,n),x=Au(v,g,t,e,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=m&&y&&y.z<=x;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Ua(o,f,l,u,c,h,_.x,_.y)&&qe(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Ua(o,f,l,u,c,h,y.x,y.y)&&qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&Ua(o,f,l,u,c,h,_.x,_.y)&&qe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Ua(o,f,l,u,c,h,y.x,y.y)&&qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Bg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!jr(n,s)&&um(n,e,e.next,s)&&to(n,s)&&to(s,n)&&(t.push(n.i,e.i,s.i),eo(e),eo(e.next),e=i=s),e=e.next}while(e!==i);return tr(e)}function zg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Kg(a,o)){let l=fm(a,o);a=tr(a,a.next),l=tr(l,l.next),Qa(a,t,e,n,s,r,0),Qa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Hg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=cm(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(jg(c))}s.sort(Gg);for(let r=0;r<s.length;r++)e=Vg(s[r],e);return e}function Gg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vg(i,t){let e=Wg(i,t);if(!e)return t;let n=fm(e,i);return tr(n,n.next),tr(e,e.next)}function Wg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(jr(i,e))return e;do{if(jr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&hm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);to(e,i)&&(u<f||u===f&&(e.x>a.x||e.x===a.x&&qg(a,e)))&&(a=e,f=u)}e=e.next}while(e!==o);return a}function qg(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function $g(i,t,e,n){let s=i;do s.z===0&&(s.z=Au(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xg(s)}function Xg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Au(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function hm(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ua(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&hm(i,t,e,n,s,r,a,o)}function Kg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jg(i,t)&&(to(i,t)&&to(t,i)&&Yg(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||jr(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function jr(i,t){return i.x===t.x&&i.y===t.y}function um(i,t,e,n){let s=_l(qe(i,t,e)),r=_l(qe(i,t,n)),a=_l(qe(e,n,i)),o=_l(qe(e,n,t));return!!(s!==r&&a!==o||s===0&&xl(i,e,t)||r===0&&xl(i,n,t)||a===0&&xl(e,i,n)||o===0&&xl(e,t,n))}function xl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _l(i){return i>0?1:i<0?-1:0}function Jg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&um(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function to(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function Yg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function fm(i,t){let e=Ru(i.i,i.x,i.y),n=Ru(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hp(i,t,e,n){let s=Ru(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ru(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zg(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cu=class{static triangulate(t,e,n=2){return Ug(t,e,n)}},no=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];up(t),fp(n,t);let a=t.length;e.forEach(up);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,fp(n,e[l]);let o=Cu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function up(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var io=class i extends jl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Es=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,u=t/o,h=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<f;m++){let x=m*h-a;for(let _=0;_<c;_++){let y=_*u-r;p.push(y,-x,0),v.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let _=x+c*m,y=x+c*(m+1),w=x+1+c*(m+1),M=x+1+c*m;d.push(_,y,M),d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(v,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var so=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],u=new G,h=new G,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){let x=[],_=m/n,y=a+_*o,w=t*Math.cos(y),M=Math.sqrt(t*t-w*w),b=0;m===0&&a===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let S=0;S<=e;S++){let I=S/e,A=s+I*r;u.x=-M*Math.cos(A),u.y=w,u.z=M*Math.sin(A),p.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),g.push(I+b,1-_),x.push(c++)}f.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let _=f[m][x+1],y=f[m][x],w=f[m+1][x],M=f[m+1][x+1];(m!==0||a>0)&&d.push(_,y,M),(m!==n-1||l<Math.PI)&&d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(v,3)),this.setAttribute("uv",new Nt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ro=class extends ei{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new le(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(dp(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(dp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=ar(i[e]);for(let s in n)t[s]=n[s]}return t}function dp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function af(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var dm={clone:ar,merge:Rn},tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ev=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tv,this.fragmentShader=ev,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=Qg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(s.value);break;case"v2":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kl=class extends We{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var bn=class extends ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Kr=class extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jl=class extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Dr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Su,endingEnd:Su}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wu:r=t,o=2*e-n;break;case Eu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wu:a=t,l=2*n-e;break;case Eu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,g=v*p,m=-h*g+2*h*v-h*p,x=(1+h)*g+(-1.5-2*h)*v+(-.5+h)*p+1,_=(-1-d)*g+(1.5+d)*v+.5*p,y=d*g-d*v;for(let w=0;w!==o;++w)r[w]=m*a[f+w]+x*a[c+w]+_*a[l+w]+y*a[u+w];return r}},Zl=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),u=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*f;return r}},Ql=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tc=class extends Ts{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let p=(n-e)/(s-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=d*h+p*2,x=u[m],_=u[m+1],y=t*h+p*2,w=f[y],M=f[y+1],b=iv(n,e,x,w,s);r[p]=pm(b,v,_,M,g)}return r}};function pm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function nv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function iv(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=pm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=nv(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dr(e,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Dr(t.times,Array),values:Dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),yl(t.settings)&&(n.settings={inTangents:Dr(t.settings.inTangents,Array),outTangents:Dr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ka:e=this.InterpolantFactoryMethodDiscrete;break;case kl:e=this.InterpolantFactoryMethodLinear;break;case El:e=this.InterpolantFactoryMethodSmooth;break;case Mu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return kl;case this.InterpolantFactoryMethodSmooth:return El;case this.InterpolantFactoryMethodBezier:return Mu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;yl(this.settings)&&(pp(this.settings.inTangents,t),pp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;yl(this.settings)&&(mp(this.settings.inTangents,t),mp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&mg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===El,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let v=e[u+p];if(v!==e[h+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,yl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=kl;var As=class extends Xn{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=ka;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};ec.prototype.ValueTypeName="color";var nc=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};nc.prototype.ValueTypeName="number";var ic=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ao=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Xn{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=ka;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};sc.prototype.ValueTypeName="vector";var Al={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(gp(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!gp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var rc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mm=new rc,Jr=class{constructor(t){this.manager=t!==void 0?t:mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=new WeakMap,ac=class extends Jr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Al.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Fr.get(a);u===void 0&&(u=[],Fr.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=zr("img");function l(){f(),e&&e(this);let u=Fr.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}Fr.delete(this),r.manager.itemEnd(t)}function c(u){f(),s&&s(u),Al.remove(`image:${t}`);let h=Fr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(u)}Fr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Al.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var oo=class extends Jr{constructor(t){super(t)}load(t,e,n,s){let r=new Je,a=new ac(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},lo=class extends gn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},co=class extends lo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yu=new Te,vp=new G,bp=new G,oc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vp.setFromMatrixPosition(t.matrixWorld),e.position.copy(vp),bp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){yu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(yu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Br||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(yu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ml=new G,Sl=new mn,Li=new G,ho=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ml,Sl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,Sl,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ml,Sl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,Sl,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ss=new G,xp=new Wt,_p=new Wt,dn=class extends ho{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ol*2*Math.atan(Math.tan(Jh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,e){return this.getViewBounds(t,xp,_p),e.subVectors(_p,xp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var uo=class extends ho{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pu=class extends oc{constructor(){super(new uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fo=class extends lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Pu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var di=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Nr=-90,Ur=1,Yr=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Nr,Ur,t,e);s.layers=this.layers,this.add(s);let r=new dn(Nr,Ur,t,e);r.layers=this.layers,this.add(r);let a=new dn(Nr,Ur,t,e);a.layers=this.layers,this.add(a);let o=new dn(Nr,Ur,t,e);o.layers=this.layers,this.add(o);let l=new dn(Nr,Ur,t,e);l.layers=this.layers,this.add(l);let c=new dn(Nr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lc=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var of="\\[\\]\\.:\\/",sv=new RegExp("["+of+"]","g"),lf="[^"+of+"]",rv="[^"+of.replace("\\.","")+"]",av=/((?:WC+[\/:])*)/.source.replace("WC",lf),ov=/(WCOD+)?/.source.replace("WCOD",rv),lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lf),cv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lf),hv=new RegExp("^"+av+ov+lv+cv+"$"),uv=["material","materials","bones","map"],wl=["__proto__","constructor","prototype"],Iu=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sv,"")}static parseTrackName(t){let e=hv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(wl.includes(n)||wl.includes(e.objectIndex)||wl.includes(s)||wl.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Iu;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var JM=new Float32Array(1);var yp=new Te,po=class{constructor(t,e,n=0,s=1/0){this.ray=new Zs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yp),this}intersectObject(t,e=!0,n=[]){return Lu(t,this,n,e),n.sort(Mp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Lu(t[s],this,n,e);return n.sort(Mp),n}};function Mp(i,t){return i.distance-t.distance}function Lu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Lu(r[a],t,e,!0)}}var pf=class pf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};pf.prototype.isMatrix2=!0;var Du=pf;function cf(i,t,e,n){let s=fv(n);switch(e){case Yu:return i*t;case Qu:return i*t/s.components*s.byteLength;case mc:return i*t/s.components*s.byteLength;case Ps:return i*t*2/s.components*s.byteLength;case gc:return i*t*2/s.components*s.byteLength;case Zu:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case vc:return i*t*4/s.components*s.byteLength;case bo:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:case yc:return Math.max(i,16)*Math.max(t,8)/4;case bc:case _c:return Math.max(i,8)*Math.max(t,8)/2;case Mc:case Sc:case Ec:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:case Mo:case Ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Vc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qc:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*8;case So:case Xc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fv(i){switch(i){case Bn:case Xu:return{byteLength:1,components:1};case ea:case ju:case gi:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case mi:case fc:case _n:return{byteLength:4,components:1};case Ku:case Ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function km(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pv(i){let t=new WeakMap;function e(l,c){let f=l.array,u=l.usage,h=f.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,f,u),l.onUploadCallback();let p;if(f instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=i.HALF_FLOAT;else if(f instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=i.SHORT;else if(f instanceof Uint32Array)p=i.UNSIGNED_INT;else if(f instanceof Int32Array)p=i.INT;else if(f instanceof Int8Array)p=i.BYTE;else if(f instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){let u=c.array,h=c.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,u);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let v=h[d],g=h[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,v=h.length;p<v;p++){let g=h[p];i.bufferSubData(f,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var mv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gv=`#ifdef USE_ALPHAHASH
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
#endif`,vv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_v=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yv=`#ifdef USE_AOMAP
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
#endif`,Mv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sv=`#ifdef USE_BATCHING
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
#endif`,wv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ev=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Av=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rv=`#ifdef USE_IRIDESCENCE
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
#endif`,Cv=`#ifdef USE_BUMPMAP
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
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ov=`#define PI 3.141592653589793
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
} // validated`,Bv=`vec3 transformedNormal = objectNormal;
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
#endif`,zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wv="gl_FragColor = linearToOutputTexel( gl_FragColor );",qv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$v=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jv=`#ifdef USE_ENVMAP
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
#endif`,Yv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eb=`#ifdef USE_GRADIENTMAP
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
}`,nb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ib=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ab=`#ifdef USE_ANISOTROPY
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
#endif`,ob=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ub=`PhysicalMaterial material;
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
#endif`,fb=`uniform sampler2D dfgLUT;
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
}`,db=`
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
#endif`,pb=`#if defined( RE_IndirectDiffuse )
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
#endif`,mb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_b=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wb=`#if defined( USE_POINTS_UV )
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
#endif`,Eb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ab=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pb=`#ifdef USE_MORPHTARGETS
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
#endif`,Ib=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Db=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ub=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kb=`#ifdef USE_NORMALMAP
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
#endif`,Ob=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$b=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qb=`float getShadowMask() {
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
}`,tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ax=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#ifdef USE_TRANSMISSION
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mx=`uniform sampler2D t2D;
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform float backgroundBlurriness;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
}`,Mx=`#define DISTANCE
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
}`,Sx=`#define DISTANCE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Px=`#define LAMBERT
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
}`,Ix=`#define LAMBERT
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define MATCAP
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
}`,Fx=`#define NORMAL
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
}`,Nx=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,kx=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,Bx=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,Hx=`#define TOON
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
}`,Gx=`uniform float size;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,qx=`uniform vec3 color;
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
}`,$x=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:mv,alphahash_pars_fragment:gv,alphamap_fragment:vv,alphamap_pars_fragment:bv,alphatest_fragment:xv,alphatest_pars_fragment:_v,aomap_fragment:yv,aomap_pars_fragment:Mv,batching_pars_vertex:Sv,batching_vertex:wv,begin_vertex:Ev,beginnormal_vertex:Tv,bsdfs:Av,iridescence_fragment:Rv,bumpmap_pars_fragment:Cv,clipping_planes_fragment:Pv,clipping_planes_pars_fragment:Iv,clipping_planes_pars_vertex:Lv,clipping_planes_vertex:Dv,color_fragment:Fv,color_pars_fragment:Nv,color_pars_vertex:Uv,color_vertex:kv,common:Ov,defaultnormal_vertex:Bv,displacementmap_pars_vertex:zv,displacementmap_vertex:Hv,emissivemap_fragment:Gv,emissivemap_pars_fragment:Vv,colorspace_fragment:Wv,colorspace_pars_fragment:qv,envmap_fragment:$v,envmap_common_pars_fragment:Xv,envmap_pars_fragment:jv,envmap_pars_vertex:Kv,envmap_physical_pars_fragment:ab,envmap_vertex:Jv,fog_vertex:Yv,fog_pars_vertex:Zv,fog_fragment:Qv,fog_pars_fragment:tb,gradientmap_pars_fragment:eb,lightmap_pars_fragment:nb,lights_lambert_fragment:ib,lights_lambert_pars_fragment:sb,lights_pars_begin:rb,lights_toon_fragment:ob,lights_toon_pars_fragment:lb,lights_phong_fragment:cb,lights_phong_pars_fragment:hb,lights_physical_fragment:ub,lights_physical_pars_fragment:fb,lights_fragment_begin:db,lights_fragment_maps:pb,lights_fragment_end:mb,lightprobes_pars_fragment:gb,logdepthbuf_fragment:vb,logdepthbuf_pars_fragment:bb,logdepthbuf_pars_vertex:xb,logdepthbuf_vertex:_b,map_fragment:yb,map_pars_fragment:Mb,map_particle_fragment:Sb,map_particle_pars_fragment:wb,metalnessmap_fragment:Eb,metalnessmap_pars_fragment:Tb,morphinstance_vertex:Ab,morphcolor_vertex:Rb,morphnormal_vertex:Cb,morphtarget_pars_vertex:Pb,morphtarget_vertex:Ib,normal_fragment_begin:Lb,normal_fragment_maps:Db,normal_pars_fragment:Fb,normal_pars_vertex:Nb,normal_vertex:Ub,normalmap_pars_fragment:kb,clearcoat_normal_fragment_begin:Ob,clearcoat_normal_fragment_maps:Bb,clearcoat_pars_fragment:zb,iridescence_pars_fragment:Hb,opaque_fragment:Gb,packing:Vb,premultiplied_alpha_fragment:Wb,project_vertex:qb,dithering_fragment:$b,dithering_pars_fragment:Xb,roughnessmap_fragment:jb,roughnessmap_pars_fragment:Kb,shadowmap_pars_fragment:Jb,shadowmap_pars_vertex:Yb,shadowmap_vertex:Zb,shadowmask_pars_fragment:Qb,skinbase_vertex:tx,skinning_pars_vertex:ex,skinning_vertex:nx,skinnormal_vertex:ix,specularmap_fragment:sx,specularmap_pars_fragment:rx,tonemapping_fragment:ax,tonemapping_pars_fragment:ox,transmission_fragment:lx,transmission_pars_fragment:cx,uv_pars_fragment:hx,uv_pars_vertex:ux,uv_vertex:fx,worldpos_vertex:dx,background_vert:px,background_frag:mx,backgroundCube_vert:gx,backgroundCube_frag:vx,cube_vert:bx,cube_frag:xx,depth_vert:_x,depth_frag:yx,distance_vert:Mx,distance_frag:Sx,equirect_vert:wx,equirect_frag:Ex,linedashed_vert:Tx,linedashed_frag:Ax,meshbasic_vert:Rx,meshbasic_frag:Cx,meshlambert_vert:Px,meshlambert_frag:Ix,meshmatcap_vert:Lx,meshmatcap_frag:Dx,meshnormal_vert:Fx,meshnormal_frag:Nx,meshphong_vert:Ux,meshphong_frag:kx,meshphysical_vert:Ox,meshphysical_frag:Bx,meshtoon_vert:zx,meshtoon_frag:Hx,points_vert:Gx,points_frag:Vx,shadow_vert:Wx,shadow_frag:qx,sprite_vert:$x,sprite_frag:Xx},Ao=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oi(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:nr});r.uniforms.tEquirect.value=e;let a=new me(s,r),o=e.minFilter;return e.minFilter===hs&&(e.minFilter=Ve),new Yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Qc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new me(new Oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===cs||t.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=vm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function th(i,t,e){return new Ao(i,{minFilter:hs,generateMipmaps:t,type:gi,colorSpace:Oa,depthBuffer:e})}function ia(i,t,e){return new We({name:i,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:xn,blending:nr,depthTest:!1,depthWrite:!1})}function gm(i){return ia(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vm(i){return ia(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jx=256,bm=256,Kx=512,vf=class{constructor(t){this._cubeMapGenerator=new Qc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Kc(6/r),16),jx),o=Math.min(2*a,bm),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=th(a,!1,!1),n.texture.minFilter=Ve);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Jx());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===cs||t.mapping===Cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Kc(s),bm),Kx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=th(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Jx(){return ia("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Gi={basic:{uniforms:Rn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Rn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Rn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Rn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Rn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new le(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Rn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Rn([Pt.points,Pt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Rn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Rn([Pt.common,Pt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Rn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Rn([Pt.sprite,Pt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:Rn([Pt.common,Pt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:Rn([Pt.lights,Pt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Gi.physical={uniforms:Rn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Yc={r:0,b:0,g:0},Yx=new Te,Om=new te;Om.set(-1,0,0,0,1,0,0,0,1);function Zx(i,t,e,n,s,r){let a=new le(0),o=s===!0?0:1,l,c,f=null,u=0,h=null,d=new WeakMap,p=null;function v(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let b=M.mapping;(b===cs||b===Cs||b===go||b===vo)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(w):M=t.get(M)}return M}function g(w){let M=w.background,b=d.get(w);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},d.set(w,b));let S=w.backgroundBlurriness;if(b.texture!==M||b.version!==M.pmremVersion||b.blurriness!==S){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new vf(i)),b.renderTarget=p.fromTexture(M,S,b.renderTarget),b.texture!==M&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),M.addEventListener("dispose",b.onTextureDispose),b.texture=M),b.version=M.pmremVersion,b.blurriness=S}return b.renderTarget.texture}function m(w){let M=!1,b=v(w);b===null?_(a,o):b&&b.isColor&&(_(b,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,M){let b=v(M);b&&b.isCubeTexture?(c===void 0&&(c=new me(new Oi(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:ar(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Om),c.material.toneMapped=we.getTransfer(b.colorSpace)!==Ne,(f!==b||u!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,u=b.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new me(new Es(2,2),new We({name:"BackgroundMaterial",uniforms:ar(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=we.getTransfer(b.colorSpace)!==Ne,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||u!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=b,u=b.version,h=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,M){w.getRGB(Yc,af(i)),e.buffers.color.setClear(Yc.r,Yc.g,Yc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,M=1){a.set(w),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:m,addToRenderList:x,dispose:y}}function Qx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(L,P,C,N,z){let k=!1,O=u(L,N,C,P);r!==O&&(r=O,c(r.object)),k=d(L,N,C,z),k&&p(L,N,C,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(L,P,C,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function f(L){return i.deleteVertexArray(L)}function u(L,P,C,N){let z=N.wireframe===!0,k=n[P.id];k===void 0&&(k={},n[P.id]=k);let O=L.isInstancedMesh===!0?L.id:0,$=k[O];$===void 0&&($={},k[O]=$);let V=$[C.id];V===void 0&&(V={},$[C.id]=V);let J=V[z];return J===void 0&&(J=h(l()),V[z]=J),J}function h(L){let P=[],C=[],N=[];for(let z=0;z<e;z++)P[z]=0,C[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:N,object:L,attributes:{},index:null}}function d(L,P,C,N){let z=r.attributes,k=P.attributes,O=0,$=C.getAttributes();for(let V in $)if($[V].location>=0){let ot=z[V],dt=k[V];if(dt===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor)),ot===void 0||ot.attribute!==dt||dt&&ot.data!==dt.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function p(L,P,C,N){let z={},k=P.attributes,O=0,$=C.getAttributes();for(let V in $)if($[V].location>=0){let ot=k[V];ot===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(ot=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(ot=L.instanceColor));let dt={};dt.attribute=ot,ot&&ot.data&&(dt.data=ot.data),z[V]=dt,O++}r.attributes=z,r.attributesNum=O,r.index=N}function v(){let L=r.newAttributes;for(let P=0,C=L.length;P<C;P++)L[P]=0}function g(L){m(L,0)}function m(L,P){let C=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;C[L]=1,N[L]===0&&(i.enableVertexAttribArray(L),N[L]=1),z[L]!==P&&(i.vertexAttribDivisor(L,P),z[L]=P)}function x(){let L=r.newAttributes,P=r.enabledAttributes;for(let C=0,N=P.length;C<N;C++)P[C]!==L[C]&&(i.disableVertexAttribArray(C),P[C]=0)}function _(L,P,C,N,z,k,O){O===!0?i.vertexAttribIPointer(L,P,C,z,k):i.vertexAttribPointer(L,P,C,N,z,k)}function y(L,P,C,N){v();let z=N.attributes,k=C.getAttributes(),O=P.defaultAttributeValues;for(let $ in k){let V=k[$];if(V.location>=0){let J=z[$];if(J===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let ot=J.normalized,dt=J.itemSize,qt=t.get(J);if(qt===void 0)continue;let Q=qt.buffer,ft=qt.type,At=qt.bytesPerElement,Dt=ft===i.INT||ft===i.UNSIGNED_INT||J.gpuType===fc;if(J.isInterleavedBufferAttribute){let pt=J.data,Xt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Le=J.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Bt=0;Bt<V.locationSize;Bt++)m(V.location+Bt,pt.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Bt=0;Bt<V.locationSize;Bt++)g(V.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Bt=0;Bt<V.locationSize;Bt++)_(V.location+Bt,dt/V.locationSize,ft,ot,Xt*At,(Le+dt/V.locationSize*Bt)*At,Dt)}else{if(J.isInstancedBufferAttribute){for(let pt=0;pt<V.locationSize;pt++)m(V.location+pt,J.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let pt=0;pt<V.locationSize;pt++)g(V.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let pt=0;pt<V.locationSize;pt++)_(V.location+pt,dt/V.locationSize,ft,ot,dt*At,dt/V.locationSize*pt*At,Dt)}}else if(O!==void 0){let ot=O[$];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(V.location,ot);break;case 3:i.vertexAttrib3fv(V.location,ot);break;case 4:i.vertexAttrib4fv(V.location,ot);break;default:i.vertexAttrib1fv(V.location,ot)}}}}x()}function w(){I();for(let L in n){let P=n[L];for(let C in P){let N=P[C];for(let z in N){let k=N[z];for(let O in k)f(k[O].object),delete k[O];delete N[z]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let P=n[L.id];for(let C in P){let N=P[C];for(let z in N){let k=N[z];for(let O in k)f(k[O].object),delete k[O];delete N[z]}}delete n[L.id]}function b(L){for(let P in n){let C=n[P];for(let N in C){let z=C[N];if(z[L.id]===void 0)continue;let k=z[L.id];for(let O in k)f(k[O].object),delete k[O];delete z[L.id]}}}function S(L){for(let P in n){let C=n[P],N=L.isInstancedMesh===!0?L.id:0,z=C[N];if(z!==void 0){for(let k in z){let O=z[k];for(let $ in O)f(O[$].object),delete O[$];delete z[k]}delete C[N],Object.keys(C).length===0&&delete n[P]}}}function I(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function t1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function e1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==yn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let S=b===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Bn&&b!==_n&&!S&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Qt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:w,samples:M}}function n1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fi,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{let x=r?0:n,_=x*4,y=m.clippingState||null;l.value=y,y=f(p,h,_,d);for(let w=0;w!==_;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,d,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=d+v*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=d;_!==v;++_,y+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var xm=256,i1=3,s1=20,Bm=256,zm=16,r1=3,a1=new G,o1=new le,eh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=a1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(o1));let g=new Yr(n,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xm,Kc(t))}_fromTexture(t,e){t.mapping===cs||t.mapping===Cs?this._setSize(t.image.length===0?xm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=th(t,!1,!1),n=Math.log2(t)-i1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=th(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l1(),this._integrationMaterial=c1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-r1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function l1(){return ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bm}u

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
	`)}function c1(){return ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zm}},`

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
	`)}function h1(){return ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s1}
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
	`)}function u1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===go||d===vo)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new Ao(p.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===go||d===vo,v=d===cs||d===Cs;if(p||v){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new eh(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let x=h.image;return p&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new eh(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function o(h,d){return d===go?h.mapping=cs:d===vo&&(h.mapping=Cs),h}function l(h){let d=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function f1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Di("WebGLRenderer: "+n+" extension not supported."),s}}}function d1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function f(p){let v=p.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function u(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=v!==null?v.count:g.count-1,_=g.count>=65535?Va:Ga,y=new _(Math.ceil(x/3)*6,1),w=y.array;if(v!==null){let b=v.array;m=v.version;for(let S=0,I=0;S<x;S+=3){let A=b[S+0],L=b[S+1],P=b[S+2];w[I++]=A,w[I++]=L,w[I++]=L,w[I++]=P,w[I++]=P,w[I++]=A}}else{m=g.version;for(let b=0,S=0;b<x;b+=3){let I=b+0,A=b+1,L=b+2;w[S++]=I,w[S++]=A,w[S++]=A,w[S++]=L,w[S++]=L,w[S++]=I}}y.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function h(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:h,dispose:d}}function p1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),e.update(h,n,1)}function c(u,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,u*a,d),e.update(h,n,d))}function f(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function m1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g1(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let I=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*w*4*u),b=new Ha(M,y,w,u);b.type=_n,b.needsUpdate=!0;let S=_*4;for(let A=0;A<u;A++){let L=g[A],P=m[A],C=x[A],N=y*w*4*A;for(let z=0;z<L.count;z++){let k=z*S;d===!0&&(s.fromBufferAttribute(L,z),M[N+k+0]=s.x,M[N+k+1]=s.y,M[N+k+2]=s.z,M[N+k+3]=0),p===!0&&(s.fromBufferAttribute(P,z),M[N+k+4]=s.x,M[N+k+5]=s.y,M[N+k+6]=s.z,M[N+k+7]=0),v===!0&&(s.fromBufferAttribute(C,z),M[N+k+8]=s.x,M[N+k+9]=s.y,M[N+k+10]=s.z,M[N+k+11]=C.itemSize===4?s.w:1)}}h={count:u,texture:b,size:new Wt(y,w)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function v1(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var b1={[Bu]:"LINEAR_TONE_MAPPING",[zu]:"REINHARD_TONE_MAPPING",[Hu]:"CINEON_TONE_MAPPING",[Gu]:"ACES_FILMIC_TONE_MAPPING",[Wu]:"AGX_TONE_MAPPING",[mo]:"NEUTRAL_TONE_MAPPING",[Vu]:"CUSTOM_TONE_MAPPING"};function x1(i,t,e,n,s,r){let a=new $n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Me;f.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let u=new Kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new me(f,u),d=new uo(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,x=null,_=[],y=!1,w=performance.now();this.setSize=function(M,b){a.setSize(M,b),o!==null&&o.setSize(M,b),l!==null&&l.setSize(M,b);for(let S=0;S<_.length;S++){let I=_[S];I.setSize&&I.setSize(M,b)}},this.setEffects=function(M){_=M,y=_.length>0&&_[0].isRenderPass===!0;let b=a.width,S=a.height;_.length>0&&o===null&&(o=new $n(b,S,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new $n(b,S,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&_.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new ls(b,S),r===!0&&(c.format=zi,c.type=sr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<_.length;A++){let L=_[A];L.setSize&&L.setSize(b,S),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,b){if(g||M.toneMapping===Bi&&_.length===0)return!1;if(x=b,b!==null){let S=b.width,I=b.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return y===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Bi,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=m,g=!0;let b=performance.now(),S=(b-w)/1e3;w=b;let I=a,A=o;for(let L=0;L<_.length;L++){let P=_[L];P.enabled!==!1&&(P.render(M,A,I,S),P.needsSwap!==!1&&(I=A,A=A===o?l:o))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,u.defines={},we.getTransfer(p)===Ne&&(u.defines.SRGB_TRANSFER="");let L=b1[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(x),M.render(h,d),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}var Hm=new Je,Gm=new ls(1,1),Vm=new Ja(1),Wm=new Ha,qm=new Hl,$m=new Ka,_m=[],ym=[],Mm=new Float32Array(16),Sm=new Float32Array(9),wm=new Float32Array(4);function sa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_m[s];if(r===void 0&&(r=new Float32Array(s),_m[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ih(i,t){let e=ym[t];e===void 0&&(e=new Int32Array(t),ym[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function w1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;wm.set(n),i.uniformMatrix2fv(this.addr,!1,wm),ln(e,n)}}function E1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Sm.set(n),i.uniformMatrix3fv(this.addr,!1,Sm),ln(e,n)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Mm.set(n),i.uniformMatrix4fv(this.addr,!1,Mm),ln(e,n)}}function A1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function I1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function sh(i){return i.version===0&&(i.compareFunction=nf,i.needsUpdate=!0),i}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sh(Gm):r=Hm,e.setTexture2D(t||r,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qm,s)}function k1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sh(Vm):r=$m,e.setTextureCube(t||r,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wm,s)}function B1(i){switch(i){case 5126:return _1;case 35664:return y1;case 35665:return M1;case 35666:return S1;case 35674:return w1;case 35675:return E1;case 35676:return T1;case 5124:case 35670:return A1;case 35667:case 35671:return R1;case 35668:case 35672:return C1;case 35669:case 35673:return P1;case 5125:return I1;case 36294:return L1;case 36295:return D1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return k1;case 36289:case 36303:case 36311:case 36292:return O1}}function z1(i,t){i.uniform1fv(this.addr,t)}function H1(i,t){let e=sa(t,this.size,2);i.uniform2fv(this.addr,e)}function G1(i,t){let e=sa(t,this.size,3);i.uniform3fv(this.addr,e)}function V1(i,t){let e=sa(t,this.size,4);i.uniform4fv(this.addr,e)}function W1(i,t){let e=sa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function q1(i,t){let e=sa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $1(i,t){let e=sa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function X1(i,t){i.uniform1iv(this.addr,t)}function j1(i,t){i.uniform2iv(this.addr,t)}function K1(i,t){i.uniform3iv(this.addr,t)}function J1(i,t){i.uniform4iv(this.addr,t)}function Y1(i,t){i.uniform1uiv(this.addr,t)}function Z1(i,t){i.uniform2uiv(this.addr,t)}function Q1(i,t){i.uniform3uiv(this.addr,t)}function t_(i,t){i.uniform4uiv(this.addr,t)}function e_(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sh(Gm):a=Hm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function n_(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qm,r[a])}function i_(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sh(Vm):a=$m;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function s_(i,t,e){let n=this.cache,s=t.length,r=ih(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wm,r[a])}function r_(i){switch(i){case 5126:return z1;case 35664:return H1;case 35665:return G1;case 35666:return V1;case 35674:return W1;case 35675:return q1;case 35676:return $1;case 5124:case 35670:return X1;case 35667:case 35671:return j1;case 35668:case 35672:return K1;case 35669:case 35673:return J1;case 5125:return Y1;case 36294:return Z1;case 36295:return Q1;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}var bf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B1(e.type)}},xf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r_(e.type)}},_f=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},mf=/(\w+)(\])?(\[|\.)?/g;function Em(i,t){i.seq.push(t),i.map[t.id]=t}function a_(i,t,e){let n=i.name,s=n.length;for(mf.lastIndex=0;;){let r=mf.exec(n),a=mf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Em(e,c===void 0?new bf(o,i,t):new xf(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new _f(o),Em(e,u)),e=u}}}var na=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);a_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Tm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var o_=37297,l_=0;function c_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Am=new te;function h_(i){we._getMatrix(Am,we.workingColorSpace,i);let t=`mat3( ${Am.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Ba:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+c_(i.getShaderSource(t),o)}else return r}function u_(i,t){let e=h_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var f_={[Bu]:"Linear",[zu]:"Reinhard",[Hu]:"Cineon",[Gu]:"ACESFilmic",[Wu]:"AgX",[mo]:"Neutral",[Vu]:"Custom"};function d_(i,t){let e=f_[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zc=new G;function p_(){we.getLuminanceCoefficients(Zc);let i=Zc.x.toFixed(4),t=Zc.y.toFixed(4),e=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function g_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function v_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function To(i){return i!==""}function Cm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Pm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yf(i){return i.replace(b_,x_)}function x_(i,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yf(e)}var __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Im(i){return i.replace(__,y_)}function y_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var M_={[er]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function S_(i){return M_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w_={[Cs]:"ENVMAP_MODE_REFRACTION"};function E_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":w_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var T_={[hc]:"ENVMAP_BLENDING_MULTIPLY",[Wp]:"ENVMAP_BLENDING_MIX",[qp]:"ENVMAP_BLENDING_ADD"};function A_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":T_[i.combine]||"ENVMAP_BLENDING_NONE"}function R_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=S_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=E_(e),u=A_(e),h=m_(e),d=g_(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(To).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(To).join(`
`),g.length>0&&(g+=`
`)):(v=[Lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),g=[Lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?ge.tonemapping_pars_fragment:"",e.toneMapping!==Bi?d_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,u_("linearToOutputTexel",e.outputColorSpace),p_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(To).join(`
`)),a=yf(a),a=Cm(a,e),a=Pm(a,e),o=yf(o),o=Cm(o,e),o=Pm(o,e),a=Im(a),o=Im(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+v+a,_=m+g+o,y=Tm(s,s.VERTEX_SHADER,x),w=Tm(s,s.FRAGMENT_SHADER,_);s.attachShader(p,y),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(y)||"",C=s.getShaderInfoLog(w)||"",N=L.trim(),z=P.trim(),k=C.trim(),O=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let V=Rm(s,y,"vertex"),J=Rm(s,w,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+V+`
`+J)}else N!==""?Qt("WebGLProgram: Program Info Log:",N):(z===""||k==="")&&($=!1);$&&(A.diagnostics={runnable:O,programLog:N,vertexShader:{log:z,prefix:v},fragmentShader:{log:k,prefix:g}})}s.deleteShader(y),s.deleteShader(w),b=new na(s,p),S=v_(s,p)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,o_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var C_=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sf(t),e.set(t,n)),n}},Sf=class{constructor(t){this.id=C_++,this.code=t,this.usedTimes=0}};function P_(i){return i===Ps||i===Mo||i===So}function I_(i,t,e,n,s,r){let a=new Vr,o=new Mf,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,S,I,A,L,P){let C=A.fog,N=L.geometry,z=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?A.environment:null,k=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,O=t.get(b.envMap||z,k),$=h[b.type],V=n.precision;b.precision!==null&&(V=n.getMaxPrecision(b.precision),V!==b.precision&&Qt("WebGLProgram.getParameters:",b.precision,"not supported, using",V,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ot=J!==void 0?J.length:0,dt=0;N.morphAttributes.position!==void 0&&(dt=1),N.morphAttributes.normal!==void 0&&(dt=2),N.morphAttributes.color!==void 0&&(dt=3);let qt,Q,ft,At;if($){let Ct=Gi[$];qt=Ct.vertexShader,Q=Ct.fragmentShader}else{qt=b.vertexShader,Q=b.fragmentShader;let Ct=o.getVertexShaderStage(b),pe=o.getFragmentShaderStage(b);o.update(b,Ct,pe),ft=Ct.id,At=pe.id}let Dt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Xt=L.isInstancedMesh===!0,Le=L.isBatchedMesh===!0,Bt=!!b.map,ue=!!b.matcap,fe=!!O,Jt=fe&&O.isPMREMTexture===!0,rt=!!b.aoMap,lt=!!b.lightMap,gt=!!b.bumpMap&&b.wireframe===!1,_t=!!b.normalMap,Gt=!!b.displacementMap,kt=!!b.emissiveMap,Kt=!!b.metalnessMap,re=!!b.roughnessMap,Pe=b.anisotropy>0,U=b.clearcoat>0,he=b.diffuseRoughness>0,ne=b.dispersion>0,ie=b.retroreflectivity>0,ct=b.iridescence>0,ye=b.sheen>0,Ft=b.transmission>0,Et=Pe&&!!b.anisotropyMap,D=U&&!!b.clearcoatMap,E=U&&!!b.clearcoatNormalMap,q=U&&!!b.clearcoatRoughnessMap,at=he&&!!b.diffuseRoughnessMap,st=ct&&!!b.iridescenceMap,bt=ct&&!!b.iridescenceThicknessMap,yt=ye&&!!b.sheenColorMap,nt=ye&&!!b.sheenRoughnessMap,it=!!b.specularMap,xt=!!b.specularColorMap,Ot=!!b.specularIntensityMap,B=Ft&&!!b.transmissionMap,tt=Ft&&!!b.thicknessMap,ht=!!b.gradientMap,mt=!!b.alphaMap,wt=b.alphaTest>0,Rt=!!b.alphaHash,se=!!b.extensions,ut=Bi;b.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let de=Jt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,$t={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:qt,fragmentShader:Q,defines:b.defines,customVertexShaderID:ft,customFragmentShaderID:At,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:V,batching:Le,batchingColor:Le&&L._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&L.instanceColor!==null,instancingMorph:Xt&&L.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Bt,matcap:ue,envMap:fe,envMapMode:fe&&O.mapping,envMapPMREM:Jt,envMapMaxLod:Jt?de.length-1:null,envMapSize:Jt?de[0].width:null,aoMap:rt,lightMap:lt,bumpMap:gt,normalMap:_t,displacementMap:Gt,emissiveMap:kt,normalMapObjectSpace:_t&&b.normalMapType===jp,normalMapTangentSpace:_t&&b.normalMapType===jc,packedNormalMap:_t&&b.normalMapType===jc&&P_(b.normalMap.format),metalnessMap:Kt,roughnessMap:re,anisotropy:Pe,anisotropyMap:Et,clearcoat:U,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:q,diffuseRoughness:he,diffuseRoughnessMap:at,dispersion:ne,retroreflection:ie,iridescence:ct,iridescenceMap:st,iridescenceThicknessMap:bt,sheen:ye,sheenColorMap:yt,sheenRoughnessMap:nt,specularMap:it,specularColorMap:xt,specularIntensityMap:Ot,transmission:Ft,transmissionMap:B,thicknessMap:tt,gradientMap:ht,opaque:b.transparent===!1&&b.blending===Qr&&b.alphaToCoverage===!1,alphaMap:mt,alphaTest:wt,alphaHash:Rt,combine:b.combine,mapUv:Bt&&d(b.map.channel),aoMapUv:rt&&d(b.aoMap.channel),lightMapUv:lt&&d(b.lightMap.channel),bumpMapUv:gt&&d(b.bumpMap.channel),normalMapUv:_t&&d(b.normalMap.channel),displacementMapUv:Gt&&d(b.displacementMap.channel),emissiveMapUv:kt&&d(b.emissiveMap.channel),metalnessMapUv:Kt&&d(b.metalnessMap.channel),roughnessMapUv:re&&d(b.roughnessMap.channel),anisotropyMapUv:Et&&d(b.anisotropyMap.channel),clearcoatMapUv:D&&d(b.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(b.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(b.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&d(b.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(b.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(b.sheenRoughnessMap.channel),specularMapUv:it&&d(b.specularMap.channel),specularColorMapUv:xt&&d(b.specularColorMap.channel),specularIntensityMapUv:Ot&&d(b.specularIntensityMap.channel),transmissionMapUv:B&&d(b.transmissionMap.channel),thicknessMapUv:tt&&d(b.thicknessMap.channel),alphaMapUv:mt&&d(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_t||Pe),vertexNormals:!!N.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Bt||mt),fog:!!C,useFog:b.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||N.attributes.normal===void 0&&_t===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:dt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Bt&&b.map.isVideoTexture===!0&&we.getTransfer(b.map.colorSpace)===Ne,decodeVideoTextureEmissive:kt&&b.emissiveMap.isVideoTexture===!0&&we.getTransfer(b.emissiveMap.colorSpace)===Ne,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ye,flipSided:b.side===xn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:se&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&b.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function v(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)S.push(I),S.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(g(S,b),m(S,b)),S.push(b.customProgramCacheKey),S.join()}function g(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function m(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){let S=h[b.type],I;if(S){let A=Gi[S];I=dm.clone(A.uniforms)}else I=b.uniforms;return I}function _(b,S){let I=f.get(S);return I!==void 0?++I.usedTimes:(I=new R_(i,S,b,s),c.push(I),f.set(S,I)),I}function y(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),f.delete(b.cacheKey),b.destroy()}}function w(b){o.remove(b)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:_,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:M}}function L_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function D_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Dm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,v,g,m){let x=i[t];return x===void 0?(x={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:m},i[t]=x):(x.id=h.id,x.object=h,x.geometry=d,x.material=p,x.materialVariant=a(h),x.groupOrder=v,x.renderOrder=h.renderOrder,x.z=g,x.group=m),t++,x}function l(h,d,p,v,g,m,x){x.reversedDepth===!0&&(g=-g);let _=o(h,d,p,v,g,m);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):e.push(_)}function c(h,d,p,v,g,m){let x=o(h,d,p,v,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function f(h,d){e.length>1&&e.sort(h||D_),n.length>1&&n.sort(d||Dm),s.length>1&&s.sort(d||Dm)}function u(){for(let h=t,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function F_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fm,i.set(n,[a])):s>=r.length?(a=new Fm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function N_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new le};break;case"SpotLight":e={position:new G,direction:new G,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function U_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var k_=0;function O_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function B_(i){let t=new N_,e=U_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Te,a=new Te;function o(c){let f=0,u=0,h=0,d=0,p=0,v=0,g=0,m=0,x=0,_=0,y=0,w=0,M=0,b=0,S=0,I=0;c.sort(O_);for(let L=0,P=c.length;L<P;L++){let C=c[L],N=C.color,z=C.intensity,k=C.distance,O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ps?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=N.r*z,u+=N.g*z,h+=N.b*z;else if(C.isSunLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,J=e.get(C);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=O;let ot=V.getViewportCount();for(let dt=0;dt<ot;dt++)n.sunShadowMatrix[v+dt]=V.getMatrix(dt),n.sunShadowCascade[v+dt]=V._cascadeData[dt];v+=ot,p++}n.sun[d]=$,d++}else if(C.isDirectionalLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let V=C.shadow,J=e.get(C);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=C.shadow.matrix,w++}n.directional[g]=$,g++}else if(C.isSpotLight){let $=t.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(N).multiplyScalar(z),$.distance=k,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,n.spot[x]=$;let V=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,V.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[x]=V.matrix,C.castShadow){let J=e.get(C);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=O,b++}x++}else if(C.isRectAreaLight){let $=t.get(C);$.color.copy(N).multiplyScalar(z),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),n.rectArea[_]=$,_++}else if(C.isPointLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){let V=C.shadow,J=e.get(C);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=C.shadow.matrix,M++}n.point[m]=$,m++}else if(C.isHemisphereLight){let $=t.get(C);$.skyColor.copy(C.color).multiplyScalar(z),$.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[y]=$,y++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==_||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==M||A.numSpotShadows!==b||A.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=g,n.spot.length=x,n.rectArea.length=_,n.point.length=m,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,A.sunLength=d,A.directionalLength=g,A.pointLength=m,A.spotLength=x,A.rectAreaLength=_,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=M,A.numSpotShadows=b,A.numSpotMaps=S,n.version=k_++)}function l(c,f){let u=0,h=0,d=0,p=0,v=0,g=0,m=f.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){let y=c[x];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Nm(i){let t=new B_(i),e=[],n=[],s=[];function r(u){f.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function z_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nm(i),t.set(s,[o])):r>=a.length?(o=new Nm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G_=`uniform sampler2D shadow_pass;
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
}`,V_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],W_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Um=new Te,Eo=new G,gf=new G;function q_(i,t,e){let n=new ki,s=new Wt,r=new Wt,a=new Re,o=new Kr,l=new Jl,c={},f=e.maxTextureSize,u={[pi]:xn,[xn]:pi,[Ye]:Ye},h=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:H_,fragmentShader:G_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Me;p.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new me(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let m=this.type;this.render=function(M,b,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Ep&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),P=i.state;P.setBlending(nr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=m!==this.type;C&&b.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(z=>z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,z=M.length;N<z;N++){let k=M[N],O=k.shadow;if(O===void 0){Qt("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let $=O.getFrameExtents();s.multiply($),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/$.x),s.x=r.x*$.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/$.y),s.y=r.y*$.y,O.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||C===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Zr){if(k.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new $n(s.x,s.y,{format:Ps,type:gi,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new ls(s.x,s.y,_n),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=Fi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=$e,O.map.depthTexture.magFilter=$e}else k.isPointLight?(O.map=new Ao(s.x),O.map.depthTexture=new Ja(s.x,mi)):(O.map=new $n(s.x,s.y),O.map.depthTexture=new ls(s.x,s.y,mi)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=Fi,this.type===er?(O.map.depthTexture.compareFunction=V?ef:tf,O.map.depthTexture.minFilter=Ve,O.map.depthTexture.magFilter=Ve):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=$e,O.map.depthTexture.magFilter=$e);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,S);let ot=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let dt=0;dt<J;dt++){let qt=O.getCamera(dt);if(k.isPointLight){let Q=O.camera,ft=O.matrix,At=k.distance||Q.far;At!==Q.far&&(Q.far=At,Q.updateProjectionMatrix()),Eo.setFromMatrixPosition(k.matrixWorld),Q.position.copy(Eo),gf.copy(Q.position),gf.add(V_[dt]),Q.up.copy(W_[dt]),Q.lookAt(gf),Q.updateMatrixWorld(),ft.makeTranslation(-Eo.x,-Eo.y,-Eo.z),Um.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Um,Q.coordinateSystem,Q.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,dt),i.clear();else{dt===0&&(i.setRenderTarget(O.map),i.clear());let Q=O.getViewport(dt);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),P.viewport(a)}n=O.getFrustum(dt),y(b,S,qt,k,ot,this.type)}O.isPointLightShadow!==!0&&this.type===Zr&&x(O,S),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,A,L)};function x(M,b){let S=t.update(v);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new $n(s.x,s.y,{format:Ps,type:gi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(b,null,S,h,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(b,null,S,d,v,null)}function _(M,b,S,I){let A=null,L=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)A=L;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let P=A.uuid,C=b.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let z=N[C];z===void 0&&(z=A.clone(),N[C]=z,b.addEventListener("dispose",w)),A=z}if(A.visible=b.visible,A.wireframe=b.wireframe,I===Zr?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:u[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=i.properties.get(A);P.light=S}return A}function y(M,b,S,I,A,L){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Zr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let N=t.update(M),z=M.material;if(Array.isArray(z)){let k=N.groups;for(let O=0,$=k.length;O<$;O++){let V=k[O],J=z[V.materialIndex];if(J&&J.visible){let ot=_(M,J,I,L);M.onBeforeShadow(i,M,b,S,N,ot,V),i.renderBufferDirect(S,null,N,ot,M,V),M.onAfterShadow(i,M,b,S,N,ot,V)}}}else if(z.visible){let k=_(M,z,I,L);M.onBeforeShadow(i,M,b,S,N,k,null),i.renderBufferDirect(S,null,N,k,M,null),M.onAfterShadow(i,M,b,S,N,k,null)}}let C=M.children;for(let N=0,z=C.length;N<z;N++)y(C[N],b,S,I,A,L)}function w(M){M.target.removeEventListener("dispose",w);for(let S in c){let I=c[S],A=M.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function $_(i,t){function e(){let B=!1,tt=new Re,ht=null,mt=new Re(0,0,0,0);return{setMask:function(wt){ht!==wt&&!B&&(i.colorMask(wt,wt,wt,wt),ht=wt)},setLocked:function(wt){B=wt},setClear:function(wt,Rt,se,ut,de){de===!0&&(wt*=ut,Rt*=ut,se*=ut),tt.set(wt,Rt,se,ut),mt.equals(tt)===!1&&(i.clearColor(wt,Rt,se,ut),mt.copy(tt))},reset:function(){B=!1,ht=null,mt.set(-1,0,0,0)}}}function n(){let B=!1,tt=!1,ht=null,mt=null,wt=null;return{setReversed:function(Rt){if(tt!==Rt){let se=t.get("EXT_clip_control");Rt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),tt=Rt;let ut=wt;wt=null,this.setClear(ut)}},getReversed:function(){return tt},setTest:function(Rt){Rt?pt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(Rt){ht!==Rt&&!B&&(i.depthMask(Rt),ht=Rt)},setFunc:function(Rt){if(tt&&(Rt=sm[Rt]),mt!==Rt){switch(Rt){case Rl:i.depthFunc(i.NEVER);break;case Cl:i.depthFunc(i.ALWAYS);break;case Pl:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case Il:i.depthFunc(i.EQUAL);break;case Ll:i.depthFunc(i.GEQUAL);break;case Dl:i.depthFunc(i.GREATER);break;case Fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Rt}},setLocked:function(Rt){B=Rt},setClear:function(Rt){wt!==Rt&&(wt=Rt,tt&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){B=!1,ht=null,mt=null,wt=null,tt=!1}}}function s(){let B=!1,tt=null,ht=null,mt=null,wt=null,Rt=null,se=null,ut=null,de=null;return{setTest:function($t){B||($t?pt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function($t){tt!==$t&&!B&&(i.stencilMask($t),tt=$t)},setFunc:function($t,Ct,pe){(ht!==$t||mt!==Ct||wt!==pe)&&(i.stencilFunc($t,Ct,pe),ht=$t,mt=Ct,wt=pe)},setOp:function($t,Ct,pe){(Rt!==$t||se!==Ct||ut!==pe)&&(i.stencilOp($t,Ct,pe),Rt=$t,se=Ct,ut=pe)},setLocked:function($t){B=$t},setClear:function($t){de!==$t&&(i.clearStencil($t),de=$t)},reset:function(){B=!1,tt=null,ht=null,mt=null,wt=null,Rt=null,se=null,ut=null,de=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},u={},h={},d=new WeakMap,p=[],v=null,g=!1,m=null,x=null,_=null,y=null,w=null,M=null,b=null,S=new le(0,0,0),I=0,A=!1,L=null,P=null,C=null,N=null,z=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,$=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=$>=1):V.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=$>=2);let J=null,ot={},dt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),Q=new Re().fromArray(dt),ft=new Re().fromArray(qt);function At(B,tt,ht,mt){let wt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(B,Rt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let se=0;se<ht;se++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(tt+se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return Rt}let Dt={};Dt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(Or),_t(!1),Gt(Fu),pt(i.CULL_FACE),lt(nr);function pt(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function Xt(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function Le(B,tt){return B===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===tt&&h[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),h[i.DRAW_FRAMEBUFFER]=tt,h[i.READ_FRAMEBUFFER]=tt,!0):h[B]===tt?!1:(i.bindFramebuffer(B,tt),h[B]=tt,!0)}function Bt(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),h[B]||null}function ue(B,tt){let ht=p,mt=!1;if(B){ht=d.get(tt),ht===void 0&&(ht=[],d.set(tt,ht));let wt=B.textures;if(ht.length!==wt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,se=wt.length;Rt<se;Rt++)ht[Rt]=i.COLOR_ATTACHMENT0+Rt;ht.length=wt.length,mt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,mt=!0);mt&&i.drawBuffers(ht)}function fe(B){return v!==B?(i.useProgram(B),v=B,!0):!1}let Jt={[ir]:i.FUNC_ADD,[Ap]:i.FUNC_SUBTRACT,[Rp]:i.FUNC_REVERSE_SUBTRACT};Jt[Cp]=i.MIN,Jt[Pp]=i.MAX;let rt={[Ip]:i.ZERO,[Lp]:i.ONE,[Dp]:i.SRC_COLOR,[ku]:i.SRC_ALPHA,[Bp]:i.SRC_ALPHA_SATURATE,[kp]:i.DST_COLOR,[Np]:i.DST_ALPHA,[Fp]:i.ONE_MINUS_SRC_COLOR,[Ou]:i.ONE_MINUS_SRC_ALPHA,[Op]:i.ONE_MINUS_DST_COLOR,[Up]:i.ONE_MINUS_DST_ALPHA,[zp]:i.CONSTANT_COLOR,[Hp]:i.ONE_MINUS_CONSTANT_COLOR,[Gp]:i.CONSTANT_ALPHA,[Vp]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(B,tt,ht,mt,wt,Rt,se,ut,de,$t){if(B===nr){g===!0&&(Xt(i.BLEND),g=!1);return}if(g===!1&&(pt(i.BLEND),g=!0),B!==Tp){if(B!==m||$t!==A){if((x!==ir||w!==ir)&&(i.blendEquation(i.FUNC_ADD),x=ir,w=ir),$t)switch(B){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ta:i.blendFunc(i.ONE,i.ONE);break;case Nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Yt("WebGLState: Invalid blending: ",B);break}else switch(B){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nu:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uu:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",B);break}_=null,y=null,M=null,b=null,S.set(0,0,0),I=0,m=B,A=$t}return}wt=wt||tt,Rt=Rt||ht,se=se||mt,(tt!==x||wt!==w)&&(i.blendEquationSeparate(Jt[tt],Jt[wt]),x=tt,w=wt),(ht!==_||mt!==y||Rt!==M||se!==b)&&(i.blendFuncSeparate(rt[ht],rt[mt],rt[Rt],rt[se]),_=ht,y=mt,M=Rt,b=se),(ut.equals(S)===!1||de!==I)&&(i.blendColor(ut.r,ut.g,ut.b,de),S.copy(ut),I=de),m=B,A=!1}function gt(B,tt){B.side===Ye?Xt(i.CULL_FACE):pt(i.CULL_FACE);let ht=B.side===xn;tt&&(ht=!ht),_t(ht),B.blending===Qr&&B.transparent===!1?lt(nr):lt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let mt=B.stencilWrite;o.setTest(mt),mt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Kt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(B){L!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),L=B)}function Gt(B){B!==Sp?(pt(i.CULL_FACE),B!==P&&(B===Fu?i.cullFace(i.BACK):B===wp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),P=B}function kt(B){B!==C&&(O&&i.lineWidth(B),C=B)}function Kt(B,tt,ht){B?(pt(i.POLYGON_OFFSET_FILL),(N!==tt||z!==ht)&&(N=tt,z=ht,a.getReversed()&&(tt=-tt,ht=-ht),i.polygonOffset(tt,ht))):Xt(i.POLYGON_OFFSET_FILL)}function re(B){B?pt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function Pe(B){B===void 0&&(B=i.TEXTURE0+k-1),J!==B&&(i.activeTexture(B),J=B)}function U(B,tt,ht){ht===void 0&&(J===null?ht=i.TEXTURE0+k-1:ht=J);let mt=ot[ht];mt===void 0&&(mt={type:void 0,texture:void 0},ot[ht]=mt),(mt.type!==B||mt.texture!==tt)&&(J!==ht&&(i.activeTexture(ht),J=ht),i.bindTexture(B,tt||Dt[B]),mt.type=B,mt.texture=tt)}function he(){let B=ot[J];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ne(){try{i.compressedTexImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function ct(){try{i.texSubImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function ye(){try{i.texSubImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function Ft(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function D(){try{i.texStorage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function E(){try{i.texStorage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function q(){try{i.texImage2D(...arguments)}catch(B){Yt("WebGLState:",B)}}function at(){try{i.texImage3D(...arguments)}catch(B){Yt("WebGLState:",B)}}function st(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function bt(B,tt){u[B]!==tt&&(i.pixelStorei(B,tt),u[B]=tt)}function yt(B){Q.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Q.copy(B))}function nt(B){ft.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ft.copy(B))}function it(B,tt){let ht=c.get(tt);ht===void 0&&(ht=new WeakMap,c.set(tt,ht));let mt=ht.get(B);mt===void 0&&(mt=i.getUniformBlockIndex(tt,B.name),i.uniformBlockBinding(tt,mt,mt),ht.set(B,mt))}function xt(B,tt,ht){let wt=c.get(tt).get(B);l[wt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,ht),l[wt]=ht)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},J=null,ot={},h={},l={},d=new WeakMap,p=[],v=null,g=!1,m=null,x=null,_=null,y=null,w=null,M=null,b=null,S=new le(0,0,0),I=0,A=!1,L=null,P=null,C=null,N=null,z=null,Q.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Xt,bindFramebuffer:Le,getBoundFramebuffer:Bt,drawBuffers:ue,useProgram:fe,setBlending:lt,setMaterial:gt,setFlipSided:_t,setCullFace:Gt,setLineWidth:kt,setPolygonOffset:Kt,setScissorTest:re,activeTexture:Pe,bindTexture:U,unbindTexture:he,compressedTexImage2D:ne,compressedTexImage3D:ie,texImage2D:q,texImage3D:at,pixelStorei:bt,getParameter:st,updateUBOMapping:it,uniformBlockBinding:xt,texStorage2D:D,texStorage3D:E,texSubImage2D:ct,texSubImage3D:ye,compressedTexSubImage2D:Ft,compressedTexSubImage3D:Et,scissor:yt,viewport:nt,reset:Ot}}function X_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Wt,f=new WeakMap,u=new Set,h,d=new WeakMap,p=new Set,v=new FinalizationRegistry(D=>p.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,E){return g?new OffscreenCanvas(D,E):zr("canvas")}function x(D,E,q){let at=1,st=Et(D);if((st.width>q||st.height>q)&&(at=q/Math.max(st.width,st.height)),at<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let bt=Math.floor(at*st.width),yt=Math.floor(at*st.height);h===void 0&&(h=m(bt,yt));let nt=E?m(bt,yt):h;return nt.width=bt,nt.height=yt,nt.getContext("2d").drawImage(D,0,0,bt,yt),Qt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+bt+"x"+yt+")."),nt}else return"data"in D&&Qt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),D;return D}function _(D){return D.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function y(D){i.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,E,q,at,st,bt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let yt;at&&(yt=t.get("EXT_texture_norm16"),yt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=E;if(E===i.RED&&(q===i.FLOAT&&(nt=i.R32F),q===i.HALF_FLOAT&&(nt=i.R16F),q===i.UNSIGNED_BYTE&&(nt=i.R8),q===i.UNSIGNED_SHORT&&yt&&(nt=yt.R16_EXT),q===i.SHORT&&yt&&(nt=yt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.R8UI),q===i.UNSIGNED_SHORT&&(nt=i.R16UI),q===i.UNSIGNED_INT&&(nt=i.R32UI),q===i.BYTE&&(nt=i.R8I),q===i.SHORT&&(nt=i.R16I),q===i.INT&&(nt=i.R32I)),E===i.RG&&(q===i.FLOAT&&(nt=i.RG32F),q===i.HALF_FLOAT&&(nt=i.RG16F),q===i.UNSIGNED_BYTE&&(nt=i.RG8),q===i.UNSIGNED_SHORT&&yt&&(nt=yt.RG16_EXT),q===i.SHORT&&yt&&(nt=yt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RG8UI),q===i.UNSIGNED_SHORT&&(nt=i.RG16UI),q===i.UNSIGNED_INT&&(nt=i.RG32UI),q===i.BYTE&&(nt=i.RG8I),q===i.SHORT&&(nt=i.RG16I),q===i.INT&&(nt=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),q===i.UNSIGNED_INT&&(nt=i.RGB32UI),q===i.BYTE&&(nt=i.RGB8I),q===i.SHORT&&(nt=i.RGB16I),q===i.INT&&(nt=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),q===i.UNSIGNED_INT&&(nt=i.RGBA32UI),q===i.BYTE&&(nt=i.RGBA8I),q===i.SHORT&&(nt=i.RGBA16I),q===i.INT&&(nt=i.RGBA32I)),E===i.RGB&&(q===i.UNSIGNED_SHORT&&yt&&(nt=yt.RGB16_EXT),q===i.SHORT&&yt&&(nt=yt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),E===i.RGBA){let it=bt?Ba:we.getTransfer(st);q===i.FLOAT&&(nt=i.RGBA32F),q===i.HALF_FLOAT&&(nt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(nt=it===Ne?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&yt&&(nt=yt.RGBA16_EXT),q===i.SHORT&&yt&&(nt=yt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function b(D,E){let q;return D?E===null||E===mi||E===sr?q=i.DEPTH24_STENCIL8:E===_n?q=i.DEPTH32F_STENCIL8:E===ea&&(q=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===mi||E===sr?q=i.DEPTH_COMPONENT24:E===_n?q=i.DEPTH_COMPONENT32F:E===ea&&(q=i.DEPTH_COMPONENT16),q}function S(D,E){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==$e&&D.minFilter!==Ve?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function I(D){let E=new WeakRef(D);n.get(D).__ref=E,p.add(E),v.register(D,E,E)}function A(D){let E=n.get(D).__ref;E!==void 0&&(p.delete(E),v.unregister(E))}function L(D){C(D.target)}function P(D){N(D.target)}function C(D){D.removeEventListener("dispose",L),A(D),k(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&u.delete(D)}function N(D){D.removeEventListener("dispose",P),A(D),$(D)}function z(){for(let D of p){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):C(E))}p.clear(),u.clear()}function k(D){let E=n.get(D);if(E.__webglInit===void 0)return;let q=D.source,at=d.get(q);if(at){let st=at[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&O(D),Object.keys(at).length===0&&d.delete(q)}n.remove(D)}function O(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let q=D.source,at=d.get(q);delete at[E.__cacheKey],a.memory.textures--}function $(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&C(q),D.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let bt=0;bt<E.__webglFramebuffer[st].length;bt++)i.deleteFramebuffer(E.__webglFramebuffer[st][bt]);else i.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)i.deleteFramebuffer(E.__webglFramebuffer[st]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let at=D.textures;for(let st=0,bt=at.length;st<bt;st++){let yt=n.get(at[st]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(at[st])}n.remove(D)}let V=0;function J(){V=0}function ot(){return V}function dt(D){V=D}function qt(){let D=V;return D>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,D}function Q(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function ft(D,E){let q=n.get(D);if(D.isVideoTexture&&ye(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let at=D.image;if(at===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(q,D,E);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function At(D,E){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){lt(q,D,E);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function Dt(D,E){let q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){lt(q,D,E);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function pt(D,E){let q=n.get(D);if(D.version>0&&q.__version!==D.version){gt(q,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}let Xt={[Nl]:i.REPEAT,[On]:i.CLAMP_TO_EDGE,[Ul]:i.MIRRORED_REPEAT},Le={[$e]:i.NEAREST,[uc]:i.NEAREST_MIPMAP_NEAREST,[$u]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[$p]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},Bt={[Jp]:i.NEVER,[nf]:i.ALWAYS,[Yp]:i.LESS,[tf]:i.LEQUAL,[Zp]:i.EQUAL,[ef]:i.GEQUAL,[Qp]:i.GREATER,[tm]:i.NOTEQUAL};function ue(D,E){let q=E.magFilter,at=E.minFilter;if(E.type===_n&&E.format!==Fi&&E.format!==zi&&t.has("OES_texture_float_linear")===!1&&((q!==$e||at!==$e&&at!==uc)&&Di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=$e,at=at!==$e&&at!==Ve&&E.mipmaps.length>0?uc:$e),i.texParameteri(D,i.TEXTURE_WRAP_S,Xt[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Xt[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Xt[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Le[q]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Le[at]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Bt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===$e||E.minFilter!==$u&&E.minFilter!==hs||E.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function fe(D,E){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",L),I(E));let at=E.source,st=d.get(at);st===void 0&&(st={},d.set(at,st));let bt=Q(E);if(bt!==D.__cacheKey){st[bt]===void 0&&(st[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),st[bt].usedTimes++;let yt=st[D.__cacheKey];yt!==void 0&&(st[D.__cacheKey].usedTimes--,yt.usedTimes===0&&O(E)),D.__cacheKey=bt,D.__webglTexture=st[bt].texture}return q}function Jt(D,E,q){return Math.floor(Math.floor(D/q)/E)}function rt(D,E,q,at){let bt=D.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,q,at,E.data);else{bt.sort((Ot,B)=>Ot.start-B.start);let yt=0;for(let Ot=1;Ot<bt.length;Ot++){let B=bt[yt],tt=bt[Ot],ht=B.start+B.count,mt=Jt(tt.start,E.width,4),wt=Jt(B.start,E.width,4);tt.start<=ht+1&&mt===wt&&Jt(tt.start+tt.count-1,E.width,4)===mt?B.count=Math.max(B.count,tt.start+tt.count-B.start):(++yt,bt[yt]=tt)}bt.length=yt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ot=0,B=bt.length;Ot<B;Ot++){let tt=bt[Ot],ht=Math.floor(tt.start/4),mt=Math.ceil(tt.count/4),wt=ht%E.width,Rt=Math.floor(ht/E.width),se=mt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,wt,Rt,se,ut,q,at,E.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function lt(D,E,q){let at=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(at=i.TEXTURE_3D);let st=fe(D,E),bt=E.source;e.bindTexture(at,D.__webglTexture,i.TEXTURE0+q);let yt=n.get(bt);if(bt.version!==yt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ut=we.getPrimaries(we.workingColorSpace),de=E.colorSpace===an?null:we.getPrimaries(E.colorSpace),$t=E.colorSpace===an||ut===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let it=x(E.image,!1,s.maxTextureSize);it=Ft(E,it);let xt=r.convert(E.format,E.colorSpace),Ot=r.convert(E.type),B=M(E.internalFormat,xt,Ot,E.normalized,E.colorSpace,E.isVideoTexture);ue(at,E);let tt,ht=E.mipmaps,mt=E.isVideoTexture!==!0,wt=yt.__version===void 0||st===!0,Rt=bt.dataReady,se=S(E,it);if(E.isDepthTexture)B=b(E.format===zi,E.type),wt&&(mt?e.texStorage2D(i.TEXTURE_2D,1,B,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,B,it.width,it.height,0,xt,Ot,null));else if(E.isDataTexture)if(ht.length>0){mt&&wt&&e.texStorage2D(i.TEXTURE_2D,se,B,ht[0].width,ht[0].height);for(let ut=0,de=ht.length;ut<de;ut++)tt=ht[ut],mt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,xt,Ot,tt.data):e.texImage2D(i.TEXTURE_2D,ut,B,tt.width,tt.height,0,xt,Ot,tt.data);E.generateMipmaps=!1}else mt?(wt&&e.texStorage2D(i.TEXTURE_2D,se,B,it.width,it.height),Rt&&rt(E,it,xt,Ot)):e.texImage2D(i.TEXTURE_2D,0,B,it.width,it.height,0,xt,Ot,it.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){mt&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,B,ht[0].width,ht[0].height,it.depth);for(let ut=0,de=ht.length;ut<de;ut++)if(tt=ht[ut],E.format!==yn)if(xt!==null)if(mt){if(Rt)if(E.layerUpdates.size>0){let $t=cf(tt.width,tt.height,E.format,E.type);for(let Ct of E.layerUpdates){let pe=tt.data.subarray(Ct*$t/tt.data.BYTES_PER_ELEMENT,(Ct+1)*$t/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Ct,tt.width,tt.height,1,xt,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,tt.width,tt.height,it.depth,xt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,B,tt.width,tt.height,it.depth,0,tt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,tt.width,tt.height,it.depth,xt,Ot,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,B,tt.width,tt.height,it.depth,0,xt,Ot,tt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{mt&&wt&&e.texStorage2D(i.TEXTURE_2D,se,B,ht[0].width,ht[0].height);for(let ut=0,de=ht.length;ut<de;ut++)tt=ht[ut],E.format!==yn?xt!==null?mt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,xt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,B,tt.width,tt.height,0,tt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,xt,Ot,tt.data):e.texImage2D(i.TEXTURE_2D,ut,B,tt.width,tt.height,0,xt,Ot,tt.data)}else if(E.isDataArrayTexture)if(mt){if(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,se,B,it.width,it.height,it.depth),Rt)if(E.layerUpdates.size>0){let ut=cf(it.width,it.height,E.format,E.type);for(let de of E.layerUpdates){let $t=it.data.subarray(de*ut/it.data.BYTES_PER_ELEMENT,(de+1)*ut/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,it.width,it.height,1,xt,Ot,$t)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,xt,Ot,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,it.width,it.height,it.depth,0,xt,Ot,it.data);else if(E.isData3DTexture)mt?(wt&&e.texStorage3D(i.TEXTURE_3D,se,B,it.width,it.height,it.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,xt,Ot,it.data)):e.texImage3D(i.TEXTURE_3D,0,B,it.width,it.height,it.depth,0,xt,Ot,it.data);else if(E.isFramebufferTexture){if(wt)if(mt)e.texStorage2D(i.TEXTURE_2D,se,B,it.width,it.height);else{let ut=it.width,de=it.height;for(let $t=0;$t<se;$t++)e.texImage2D(i.TEXTURE_2D,$t,B,ut,de,0,xt,Ot,null),ut>>=1,de>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ut){ut.appendChild(it),u.add(E),ut.onpaint=pe=>{let tn=pe.changedElements;for(let ai of u)tn.includes(ai.image)&&(ai.needsUpdate=!0)},ut.requestPaint();return}let de;try{de=ut.getElementImageDefaultSize(it)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;ut.requestPaint();return}let $t=Math.ceil(de.width),Ct=Math.ceil(de.height);if($t===0||Ct===0)return;(wt||D.__width!==$t||D.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$t,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=$t,D.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:$t,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(mt&&wt){let ut=Et(ht[0]);e.texStorage2D(i.TEXTURE_2D,se,B,ut.width,ut.height)}for(let ut=0,de=ht.length;ut<de;ut++)tt=ht[ut],mt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,xt,Ot,tt):e.texImage2D(i.TEXTURE_2D,ut,B,xt,Ot,tt);E.generateMipmaps=!1}else if(mt){if(wt){let ut=Et(it);e.texStorage2D(i.TEXTURE_2D,se,B,ut.width,ut.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Ot,it)}else e.texImage2D(i.TEXTURE_2D,0,B,xt,Ot,it);_(E)&&E.mipmapsAutoUpdate===!0&&y(at),yt.__version=bt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function gt(D,E,q){if(E.image.length!==6)return;let at=fe(D,E),st=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+q);let bt=n.get(st);if(st.version!==bt.__version||at===!0){e.activeTexture(i.TEXTURE0+q);let yt=we.getPrimaries(we.workingColorSpace),nt=E.colorSpace===an?null:we.getPrimaries(E.colorSpace),it=E.colorSpace===an||yt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let xt=E.isCompressedTexture||E.image[0].isCompressedTexture,Ot=E.image[0]&&E.image[0].isDataTexture,B=[];for(let Ct=0;Ct<6;Ct++)!xt&&!Ot?B[Ct]=x(E.image[Ct],!0,s.maxCubemapSize):B[Ct]=Ot?E.image[Ct].image:E.image[Ct],B[Ct]=Ft(E,B[Ct]);let tt=B[0],ht=r.convert(E.format,E.colorSpace),mt=r.convert(E.type),wt=M(E.internalFormat,ht,mt,E.normalized,E.colorSpace),Rt=E.isVideoTexture!==!0,se=bt.__version===void 0||at===!0,ut=st.dataReady,de=S(E,tt);ue(i.TEXTURE_CUBE_MAP,E);let $t;if(E.isDepthTexture){if(wt=b(E.format===zi,E.type),se)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,wt,tt.width,tt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,wt,tt.width,tt.height,0,ht,mt,null)}else if(xt){Rt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,wt,tt.width,tt.height);for(let Ct=0;Ct<6;Ct++){$t=B[Ct].mipmaps;for(let pe=0;pe<$t.length;pe++){let tn=$t[pe];E.format!==yn?ht!==null?Rt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,0,0,tn.width,tn.height,ht,tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,wt,tn.width,tn.height,0,tn.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,0,0,tn.width,tn.height,ht,mt,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,wt,tn.width,tn.height,0,ht,mt,tn.data)}}}else{if($t=E.mipmaps,Rt&&se){$t.length>0&&de++;let Ct=Et(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,de,wt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Ot){Rt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,B[Ct].width,B[Ct].height,ht,mt,B[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,wt,B[Ct].width,B[Ct].height,0,ht,mt,B[Ct].data);for(let pe=0;pe<$t.length;pe++){let ai=$t[pe].image[Ct].image;Rt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,0,0,ai.width,ai.height,ht,mt,ai.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,wt,ai.width,ai.height,0,ht,mt,ai.data)}}else{Rt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ht,mt,B[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,wt,ht,mt,B[Ct]);for(let pe=0;pe<$t.length;pe++){let tn=$t[pe];Rt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,0,0,ht,mt,tn.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,wt,ht,mt,tn.image[Ct])}}}_(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),bt.__version=st.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function _t(D,E,q,at,st,bt){let yt=r.convert(q.format,q.colorSpace),nt=r.convert(q.type),it=M(q.internalFormat,yt,nt,q.normalized,q.colorSpace),xt=n.get(E),Ot=n.get(q);if(Ot.__renderTarget=E,!xt.__hasExternalTextures){let B=Math.max(1,E.width>>bt),tt=Math.max(1,E.height>>bt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,bt,it,B,tt,E.depth,0,yt,nt,null):e.texImage2D(st,bt,it,B,tt,0,yt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,st,Ot.__webglTexture,0,ie(E)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,st,Ot.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(D,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let at=E.depthTexture,st=at&&at.isDepthTexture?at.type:null,bt=b(E.stencilBuffer,st),yt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(E),bt,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(E),bt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,bt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,D)}else{let at=E.textures;for(let st=0;st<at.length;st++){let bt=at[st],yt=r.convert(bt.format,bt.colorSpace),nt=r.convert(bt.type),it=M(bt.internalFormat,yt,nt,bt.normalized,bt.colorSpace);ct(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(E),it,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(E),it,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,it,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function kt(D,E,q){let at=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(E.depthTexture);st.__renderTarget=E;let bt=at?E.depthTexture.image[0]:E.depthTexture.image;(!st.__webglTexture||bt.width!==E.width||bt.height!==E.height)&&(bt.width=E.width,bt.height=E.height,E.depthTexture.needsUpdate=!0),at?pt(E.depthTexture,0):ft(E.depthTexture,0);let yt=st.__webglTexture,nt=ie(E),it=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,xt=E.depthTexture.format===zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Fi)ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,it,yt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,it,yt,0);else if(E.depthTexture.format===zi)ct(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,it,yt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,it,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(D){let E=n.get(D),q=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let at=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),at){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,at.removeEventListener("dispose",st)};at.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=at}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let at=0;at<6;at++)kt(E.__webglFramebuffer[at],D,at);else D.texture.mipmaps.length>0?kt(E.__webglFramebuffer[0],D,0):kt(E.__webglFramebuffer,D,0);else if(q){E.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[at]),E.__webglDepthbuffer[at]===void 0)E.__webglDepthbuffer[at]=i.createRenderbuffer(),Gt(E.__webglDepthbuffer[at],D,!1);else{let st=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=E.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,bt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Gt(E.__webglDepthbuffer,D,!1);else{let st=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(D,E,q){let at=n.get(D);E!==void 0&&_t(at.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Kt(D)}function Pe(D){let E=D.texture,q=n.get(D),at=n.get(E);D.addEventListener("dispose",P),I(D);let st=D.textures,bt=D.isWebGLCubeRenderTarget===!0,yt=st.length>1;if(yt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=E.version,a.memory.textures++),bt){q.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0){q.__webglFramebuffer[nt]=[];for(let it=0;it<E.mipmaps.length;it++)q.__webglFramebuffer[nt][it]=i.createFramebuffer()}else q.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){q.__webglFramebuffer=[];for(let nt=0;nt<E.mipmaps.length;nt++)q.__webglFramebuffer[nt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(yt)for(let nt=0,it=st.length;nt<it;nt++){let xt=n.get(st[nt]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&ct(D)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let nt=0;nt<st.length;nt++){let it=st[nt];q.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);let xt=r.convert(it.format,it.colorSpace),Ot=r.convert(it.type),B=M(it.internalFormat,xt,Ot,it.normalized,it.colorSpace,D.isXRRenderTarget===!0),tt=ie(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,B,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,q.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),ue(i.TEXTURE_CUBE_MAP,E);for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)_t(q.__webglFramebuffer[nt][it],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,it);else _t(q.__webglFramebuffer[nt],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);_(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let nt=0,it=st.length;nt<it;nt++){let xt=st[nt],Ot=n.get(xt),B=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(B=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Ot.__webglTexture),ue(B,xt),_t(q.__webglFramebuffer,D,xt,i.COLOR_ATTACHMENT0+nt,B,0),_(xt)&&y(B)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(nt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,at.__webglTexture),ue(nt,E),E.mipmaps.length>0)for(let it=0;it<E.mipmaps.length;it++)_t(q.__webglFramebuffer[it],D,E,i.COLOR_ATTACHMENT0,nt,it);else _t(q.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,nt,0);_(E)?y(nt):E.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Kt(D)}function U(D){let E=D.textures;for(let q=0,at=E.length;q<at;q++){let st=E[q];if(_(st)&&st.mipmapsAutoUpdate===!0){let bt=w(D),yt=n.get(st).__webglTexture;e.bindTexture(bt,yt),y(bt),e.unbindTexture()}}}let he=[];function ne(D){if(D.samples>0){if(ct(D)===!1){let E=D.textures,q=D.width,at=D.height,st=i.COLOR_BUFFER_BIT,bt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(D),nt=E.length>1;if(nt)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let Ot=n.get(E[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,q,at,0,0,q,at,st,i.NEAREST),l===!0&&(he.length=0,he.push(i.COLOR_ATTACHMENT0+xt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&he.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let Ot=n.get(E[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ie(D){return Math.min(s.maxSamples,D.samples)}function ct(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ye(D){let E=a.render.frame;f.get(D)!==E&&(f.set(D,E),D.update())}function Ft(D,E){let q=D.colorSpace,at=D.format,st=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==Oa&&q!==an&&(we.getTransfer(q)===Ne?(at!==yn||st!==Bn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",q)),E}function Et(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=J,this.getTextureUnits=ot,this.setTextureUnits=dt,this.setTexture2D=ft,this.setTexture2DArray=At,this.setTexture3D=Dt,this.setTextureCube=pt,this.rebindTextures=re,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ct,this.dispose=z}function j_(i,t){function e(n,s=an){let r,a=we.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ju)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xu)return i.BYTE;if(n===ju)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===Zu)return i.RGB;if(n===yn)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===zi)return i.DEPTH_STENCIL;if(n===Qu)return i.RED;if(n===mc)return i.RED_INTEGER;if(n===Ps)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===bo||n===xo||n===_o||n===yo)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bc||n===xc||n===_c||n===yc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mc||n===Sc||n===wc||n===Ec||n===Tc||n===Mo||n===Ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mc||n===Sc)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ec)return r.COMPRESSED_R11_EAC;if(n===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Mo)return r.COMPRESSED_RG11_EAC;if(n===Ac)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Fc||n===Nc||n===Uc||n===kc||n===Oc||n===Bc||n===zc||n===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ic)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gc||n===Vc||n===Wc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gc)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===$c||n===So||n===Xc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var K_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J_=`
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

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:K_,fragmentShader:J_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Es(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ef=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,p=null,v=typeof XRWebGLBinding<"u",g=new wf,m={},x=e.getContextAttributes(),_=null,y=null,w=[],M=[],b=new Wt,S=null,I=null,A=new dn;A.viewport=new Re;let L=new dn;L.viewport=new Re;let P=[A,L],C=new lc,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ft=w[Q];return ft===void 0&&(ft=new Wr,w[Q]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Q){let ft=w[Q];return ft===void 0&&(ft=new Wr,w[Q]=ft),ft.getGripSpace()},this.getHand=function(Q){let ft=w[Q];return ft===void 0&&(ft=new Wr,w[Q]=ft),ft.getHandSpace()};function k(Q){let ft=M.indexOf(Q.inputSource);if(ft===-1)return;let At=w[ft];At!==void 0&&(At.update(Q.inputSource,Q.frame,c||a),At.dispatchEvent({type:Q.type,data:Q.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",$);for(let Q=0;Q<w.length;Q++){let ft=M[Q];ft!==null&&(M[Q]=null,w[Q].disconnect(ft))}N=null,z=null,g.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(_),d=null,h=null,u=null,s=null,y=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(b.width,b.height,!1),I!==null){let Q=I.camera;Q.fov=I.fov,Q.zoom=I.zoom,Q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Dt=null,pt=null;x.depth&&(pt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=x.stencil?zi:Fi,Dt=x.stencil?sr:mi);let Xt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Xt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new $n(h.textureWidth,h.textureHeight,{format:yn,type:Bn,depthTexture:new ls(h.textureWidth,h.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let At={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new $n(d.framebufferWidth,d.framebufferHeight,{format:yn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(Q){for(let ft=0;ft<Q.removed.length;ft++){let At=Q.removed[ft],Dt=M.indexOf(At);Dt>=0&&(M[Dt]=null,w[Dt].disconnect(At))}for(let ft=0;ft<Q.added.length;ft++){let At=Q.added[ft],Dt=M.indexOf(At);if(Dt===-1){for(let Xt=0;Xt<w.length;Xt++)if(Xt>=M.length){M.push(At),Dt=Xt;break}else if(M[Xt]===null){M[Xt]=At,Dt=Xt;break}if(Dt===-1)break}let pt=w[Dt];pt&&pt.connect(At)}}function V(Q,ft){ft===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ft.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ft=Q.near,At=Q.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(At=g.depthFar)),C.near=L.near=A.near=ft,C.far=L.far=A.far=At,(N!==C.near||z!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,z=C.far),C.layers.mask=Q.layers.mask|6,A.layers.mask=C.layers.mask&-5,L.layers.mask=C.layers.mask&-3;let Dt=Q.parent,pt=C.cameras;V(C,Dt);for(let Xt=0;Xt<pt.length;Xt++)V(pt[Xt],Dt);C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&Q.isPerspectiveCamera&&(I={camera:Q,fov:Q.fov,zoom:Q.zoom}),J(Q,C,Dt)};function J(Q,ft,At){At===null?Q.matrix.copy(ft.matrixWorld):(Q.matrix.copy(At.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ft.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ft.projectionMatrix),Q.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ol*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(Q){return m[Q]};let ot=null;function dt(Q,ft){if(f=ft.getViewerPose(c||a),p=ft,f!==null){let At=f.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Dt=!1;At.length!==C.cameras.length&&(C.cameras.length=0,Dt=!0);for(let Bt=0;Bt<At.length;Bt++){let ue=At[Bt],fe=null;if(d!==null)fe=d.getViewport(ue);else{let rt=u.getViewSubImage(h,ue);fe=rt.viewport,Bt===0&&(t.setRenderTargetTextures(y,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(y))}let Jt=P[Bt];Jt===void 0&&(Jt=new dn,Jt.layers.enable(Bt),Jt.viewport=new Re,P[Bt]=Jt),Jt.matrix.fromArray(ue.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(ue.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(fe.x,fe.y,fe.width,fe.height),Bt===0&&(C.matrix.copy(Jt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Dt===!0&&C.cameras.push(Jt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Bt=u.getDepthInformation(At[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(pt&&pt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Bt=0;Bt<At.length;Bt++){let ue=At[Bt].camera;if(ue){let fe=m[ue];fe||(fe=new Ya,m[ue]=fe);let Jt=u.getCameraImage(ue);fe.sourceTexture=Jt}}}}for(let At=0;At<w.length;At++){let Dt=M[At],pt=w[At];Dt!==null&&pt!==void 0&&pt.update(Dt,ft,c||a)}ot&&ot(Q,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),p=null}let qt=new km;qt.setAnimationLoop(dt),this.setAnimationLoop=function(Q){ot=Q},this.dispose=function(){}}},Y_=new Te,Xm=new te;Xm.set(-1,0,0,0,1,0,0,0,1);function Z_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,af(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,_,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===xn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===xn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),_=x.envMap,y=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q_(i,t,e,n){let s={},r={};function a(x,_){let y=_.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,_){let y=s[x.id];y===void 0&&(p(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",g));let w=_.program;n.updateUBOMapping(x,w);let M=t.render.frame;r[x.id]!==M&&(c(x),r[x.id]=M)}function l(x){let _=i.createBuffer(),y=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(x){let _=s[x.id],y=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,b=y.length;M<b;M++){let S=y[M];if(Array.isArray(S))for(let I=0,A=S.length;I<A;I++)f(S[I],M,I,w);else f(S,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,_,y,w){if(h(x,_,y,w)===!0){let M=x.__offset,b=x.value;if(Array.isArray(b)){let S=0;for(let I=0;I<b.length;I++){let A=b[I],L=v(A,!0);u(A,x.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function u(x,_,y){typeof x=="number"||typeof x=="boolean"?_[y]=x:x.isMatrix3?(_[y]=x.elements[0],_[y+1]=x.elements[1],_[y+2]=x.elements[2],_[y+3]=0,_[y+4]=x.elements[3],_[y+5]=x.elements[4],_[y+6]=x.elements[5],_[y+7]=0,_[y+8]=x.elements[6],_[y+9]=x.elements[7],_[y+10]=x.elements[8],_[y+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-y),y):x.toArray(_,y)}function h(x,_,y,w){let M=x.value,b=_+"_"+y;if(Array.isArray(M)){w[b]===void 0&&(w[b]=[]);let S=w[b],I=!1;for(let A=0;A<M.length;A++)d(M[A],S,A)===!0&&(I=!0);return I}return d(M,w,b)}function d(x,_,y){if(_[y]===void 0)return typeof x=="number"||typeof x=="boolean"?_[y]=x:ArrayBuffer.isView(x)?_[y]=x.slice():_[y]=x.clone(),!0;{let w=_[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return _[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function p(x){let _=x.uniforms,y=0,w=16;for(let b=0,S=_.length;b<S;b++){let I=Array.isArray(_[b])?_[b]:[_[b]];for(let A=0,L=I.length;A<L;A++){let P=I[A],C=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(_[b])||Array.isArray(P.value),z=y;for(let O=0,$=C.length;O<$;O++){let V=C[O],J=v(V,N),ot=y%w,dt=ot%J.boundary,qt=ot+dt;y+=dt,qt!==0&&w-qt<J.storage&&(y+=w-qt),O===0&&(z=y),y+=J.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((y-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}let M=y%w;return M>0&&(y+=w-M),x.__size=y,x.__cache={},this}function v(x,_){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let _=x.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function ey(){return Hi===null&&(Hi=new ni(ty,16,16,Ps,gi),Hi.name="DFG_LUT",Hi.minFilter=Ve,Hi.magFilter=Ve,Hi.wrapS=On,Hi.wrapT=On,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var nh=class{constructor(t={}){let{canvas:e=em(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Bn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,g=new Set([vc,gc,mc]),m=new Set([Bn,mi,ea,sr,dc,pc]),x=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,b=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,P=null,C=null,N=null,z=null;this._outputColorSpace=Dn;let k=0,O=0,$=null,V=-1,J=null,ot=new Re,dt=new Re,qt=null,Q=new le(0),ft=0,At=e.width,Dt=e.height,pt=1,Xt=null,Le=null,Bt=new Re(0,0,At,Dt),ue=new Re(0,0,At,Dt),fe=!1,Jt=new ki,rt=new Wl,lt=!1,gt=!1,_t=new Te,Gt=new G,kt=new Re,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Pe(){return $===null?pt:1}let U=n;function he(T,H){return e.getContext(T,H)}let ne,ie,ct,ye,Ft,Et,D,E,q,at,st,bt,yt,nt,it,xt,Ot,B,tt,ht,mt,wt,Rt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),U===null){let H="webgl2";if(U=he(H,T),U===null)throw he(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(T){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Yt("WebGLRenderer: "+T.message),T}function se(){ne=new f1(U),ne.init(),mt=new j_(U,ne),ie=new e1(U,ne,t,mt),ct=new $_(U,ne),ie.reversedDepthBuffer&&h&&ct.buffers.depth.setReversed(!0),C=U.createFramebuffer(),N=U.createFramebuffer(),z=U.createFramebuffer(),ye=new m1(U),Ft=new L_,Et=new X_(U,ne,ct,Ft,ie,mt,ye),D=new u1(A),E=new pv(U),wt=new Qx(U,E),q=new d1(U,E,ye,wt),at=new v1(U,q,E,wt,ye),B=new g1(U,ie,Et),it=new n1(Ft),st=new I_(A,D,ne,ie,wt,it),bt=new Z_(A,Ft),yt=new F_,nt=new z_(ne),Ot=new Zx(A,D,ct,at,p,l),xt=new q_(A,at,ie),Rt=new Q_(U,ye,ie,ct),tt=new t1(U,ne,ye),ht=new p1(U,ne,ye),ye.programs=st.programs,A.capabilities=ie,A.extensions=ne,A.properties=Ft,A.renderLists=yt,A.shadowMap=xt,A.state=ct,A.info=ye}v!==Bn&&(I=new x1(v,e.width,e.height,o,s,r));let ut=new Ef(A,U);this.xr=ut,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(T){T===void 0||T===pt||(pt=T,this.setSize(At,Dt,!1))},this.getSize=function(T){return T.set(At,Dt)},this.setSize=function(T,H,Y=!0){if(ut.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=T,Dt=H,e.width=Math.floor(T*pt),e.height=Math.floor(H*pt),Y===!0&&(e.style.width=T+"px",e.style.height=H+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(At*pt,Dt*pt).floor()},this.setDrawingBufferSize=function(T,H,Y){At=T,Dt=H,pt=Y,e.width=Math.floor(T*Y),e.height=Math.floor(H*Y),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(v===Bn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ot)},this.getViewport=function(T){return T.copy(Bt)},this.setViewport=function(T,H,Y,X){T.isVector4?Bt.set(T.x,T.y,T.z,T.w):Bt.set(T,H,Y,X),ct.viewport(ot.copy(Bt).multiplyScalar(Pe()).round())},this.getScissor=function(T){return T.copy(ue)},this.setScissor=function(T,H,Y,X){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,H,Y,X),ct.scissor(dt.copy(ue).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(T){ct.setScissorTest(fe=T)},this.setOpaqueSort=function(T){Xt=T},this.setTransparentSort=function(T){Le=T},this.getClearColor=function(T){return T.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,Y=!0){let X=0;if(T){let K=!1;if($!==null){let Mt=$.texture.format;K=g.has(Mt)}if(K){let Mt=$.texture.type,zt=m.has(Mt),St=Ot.getClearColor(),It=Ot.getClearAlpha(),jt=St.r,ae=St.g,Se=St.b;zt?(x[0]=jt,x[1]=ae,x[2]=Se,x[3]=It,U.clearBufferuiv(U.COLOR,0,x)):(_[0]=jt,_[1]=ae,_[2]=Se,_[3]=It,U.clearBufferiv(U.COLOR,0,_))}else X|=U.COLOR_BUFFER_BIT}H&&(X|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),I!==null&&I.dispose(),Ot.dispose(),yt.dispose(),nt.dispose(),Et.dispose(),Ft.dispose(),D.dispose(),at.dispose(),q.dispose(),wt.dispose(),Rt.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Td),ut.removeEventListener("sessionend",Ad),Vs.stop()};function de(T){T.preventDefault(),za("WebGLRenderer: Context Lost."),L=!0}function $t(){za("WebGLRenderer: Context Restored."),L=!1;let T=ye.autoReset,H=xt.enabled,Y=xt.autoUpdate,X=xt.needsUpdate,K=xt.type;se(),ye.autoReset=T,xt.enabled=H,xt.autoUpdate=Y,xt.needsUpdate=X,xt.type=K}function Ct(T){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pe(T){let H=T.target;H.removeEventListener("dispose",pe),tn(H)}function tn(T){ai(T),Ft.remove(T)}function ai(T){let H=Ft.get(T).programs;H!==void 0&&(H.forEach(function(Y){st.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&st.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,Y,X,K,Mt){H===null&&(H=Kt);let zt=K.isMesh&&K.matrixWorld.determinantAffine()<0,St=lg(T,H,Y,X,K);ct.setMaterial(X,zt);let It=Y.index,jt=1;if(X.wireframe===!0){if(It=q.getWireframeAttribute(Y),It===void 0)return;jt=2}let ae=Y.drawRange,Se=Y.attributes.position,Vt=ae.start*jt,be=(ae.start+ae.count)*jt;Mt!==null&&(Vt=Math.max(Vt,Mt.start*jt),be=Math.min(be,(Mt.start+Mt.count)*jt)),It!==null?(Vt=Math.max(Vt,0),be=Math.min(be,It.count)):Se!=null&&(Vt=Math.max(Vt,0),be=Math.min(be,Se.count));let je=be-Vt;if(je<0||je===1/0)return;wt.setup(K,X,St,Y,It);let Be,Oe=tt;if(It!==null&&(Be=E.get(It),Oe=ht,Oe.setIndex(Be)),K.isMesh)X.wireframe===!0?(ct.setLineWidth(X.wireframeLinewidth*Pe()),Oe.setMode(U.LINES)):Oe.setMode(U.TRIANGLES);else if(K.isLine){let wn=X.linewidth;wn===void 0&&(wn=1),ct.setLineWidth(wn*Pe()),K.isLineSegments?Oe.setMode(U.LINES):K.isLineLoop?Oe.setMode(U.LINE_LOOP):Oe.setMode(U.LINE_STRIP)}else K.isPoints?Oe.setMode(U.POINTS):K.isSprite&&Oe.setMode(U.TRIANGLES);if(K.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Oe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let wn=K._multiDrawStarts,Ht=K._multiDrawCounts,In=K._multiDrawCount,De=It?E.get(It).bytesPerElement:1,Ws=Ft.get(X).currentProgram.getUniforms();for(let En=0;En<In;En++)Ws.setValue(U,"_gl_DrawID",En),Oe.render(wn[En]/De,Ht[En])}else if(K.isInstancedMesh)Oe.renderInstances(Vt,je,K.count);else if(Y.isInstancedBufferGeometry){let wn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ht=Math.min(Y.instanceCount,wn);Oe.renderInstances(Vt,je,Ht)}else Oe.render(Vt,je)};function Ed(T,H,Y,X){P!==null&&T.isNodeMaterial&&P.setObject(X,T),lt===!0&&it.setState(T,Y,!1),T.transparent===!0&&T.side===Ye&&T.forceSinglePass===!1?(T.side=xn,T.needsUpdate=!0,Ta(T,H,X),T.side=pi,T.needsUpdate=!0,Ta(T,H,X),T.side=Ye):Ta(T,H,X)}this.compile=function(T,H,Y=null){Y===null&&(Y=T),P!==null&&P.renderStart(T,H,Y),M=nt.get(Y),M.init(H),S.push(M),Y.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),T!==Y&&T.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),gt=this.localClippingEnabled,lt=it.init(this.clippingPlanes,gt),lt===!0&&it.setGlobalState(this.clippingPlanes,H),P!==null&&xt.render(M.state.shadowsArray,Y,H);let X=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Mt=K.material;if(Mt)if(Array.isArray(Mt))for(let zt=0;zt<Mt.length;zt++){let St=Mt[zt];Ed(St,Y,H,K),X.add(St)}else Ed(Mt,Y,H,K),X.add(Mt)}),M=S.pop(),P!==null&&P.renderEnd(),X},this.compileAsync=function(T,H,Y=null){let X=this.compile(T,H,Y);return new Promise(K=>{function Mt(){if(X.forEach(function(zt){let It=Ft.get(zt).currentProgram;(It===void 0||It.isReady())&&X.delete(zt)}),X.size===0){K(T);return}setTimeout(Mt,10)}ne.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let jh=null;function ag(T){jh&&jh(T)}function Td(){Vs.stop()}function Ad(){Vs.start()}let Vs=new km;Vs.setAnimationLoop(ag),typeof self<"u"&&Vs.setContext(self),this.setAnimationLoop=function(T){jh=T,ut.setAnimationLoop(T),T===null?Vs.stop():Vs.start()},ut.addEventListener("sessionstart",Td),ut.addEventListener("sessionend",Ad),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(T,H);let Y=ut.enabled===!0&&ut.isPresenting===!0,X=I!==null&&($===null||Y)&&I.begin(A,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(H),H=ut.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,H,$),M=nt.get(T,S.length),M.init(H),M.state.textureUnits=Et.getTextureUnits(),S.push(M),_t.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?rt.setFromArrayCamera(H):Jt.setFromProjectionMatrix(_t,Qn,H.reversedDepth),gt=this.localClippingEnabled,lt=it.init(this.clippingPlanes,gt),w=yt.get(T,b.length),w.init(),b.push(w),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let zt=A.xr.getDepthSensingMesh();zt!==null&&Kh(zt,H,-1/0,A.sortObjects)}Kh(T,H,0,A.sortObjects),w.finish(),P!==null&&P.updateLights(M.state.lightsArray),A.sortObjects===!0&&w.sort(Xt,Le),re=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,re&&Ot.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),lt===!0&&it.beginShadows();let K=M.state.shadowsArray;if(xt.render(K,T,H),lt===!0&&it.endShadows(),(X&&I.hasRenderPass())===!1){let zt=w.opaque,St=w.transmissive;if(M.setupLights(),H.isArrayCamera){let It=H.cameras;if(St.length>0)for(let jt=0,ae=It.length;jt<ae;jt++){let Se=It[jt];Cd(zt,St,T,Se)}re&&Ot.render(T);for(let jt=0,ae=It.length;jt<ae;jt++){let Se=It[jt];Rd(w,T,Se,Se.viewport)}}else St.length>0&&Cd(zt,St,T,H),re&&Ot.render(T),Rd(w,T,H)}$!==null&&O===0&&(Et.updateMultisampleRenderTarget($),Et.updateRenderTargetMipmap($)),X&&I.end(A),T.isScene===!0&&T.onAfterRender(A,T,H),wt.resetDefaultState(),V=-1,J=null,S.pop(),S.length>0?(M=S[S.length-1],Et.setTextureUnits(M.state.textureUnits),lt===!0&&it.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?w=b[b.length-1]:w=null,P!==null&&P.renderEnd()};function Kh(T,H,Y,X){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let zt=H.isArrayCamera?rt:Jt;if(!T.frustumCulled||T.intersectsFrustum(zt)){X&&kt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);let St=at.update(T),It=T.material;It.visible&&w.push(T,St,It,Y,kt.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){let zt=H.isArrayCamera?rt:Jt;if(!T.frustumCulled||T.intersectsFrustum(zt)){let St=at.update(T),It=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),kt.copy(T.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),kt.copy(St.boundingSphere.center)),kt.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(It)){let jt=St.groups;for(let ae=0,Se=jt.length;ae<Se;ae++){let Vt=jt[ae],be=It[Vt.materialIndex];be&&be.visible&&w.push(T,St,be,Y,kt.z,Vt,H)}}else It.visible&&w.push(T,St,It,Y,kt.z,null,H)}}}let Mt=T.children;for(let zt=0,St=Mt.length;zt<St;zt++)Kh(Mt[zt],H,Y,X)}function Rd(T,H,Y,X){let{opaque:K,transmissive:Mt,transparent:zt}=T;M.setupLightsView(Y),lt===!0&&it.setGlobalState(A.clippingPlanes,Y),X&&ct.viewport(ot.copy(X)),K.length>0&&Vo(K,H,Y),Mt.length>0&&Vo(Mt,H,Y),zt.length>0&&Vo(zt,H,Y),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Cd(T,H,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Vt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new $n(1,1,{generateMipmaps:!0,type:Vt?gi:Bn,minFilter:hs,samples:Math.max(4,ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Mt=M.state.transmissionRenderTarget[X.id],zt=X.viewport||ot;Mt.setSize(zt.z*A.transmissionResolutionScale,zt.w*A.transmissionResolutionScale);let St=A.getRenderTarget(),It=A.getActiveCubeFace(),jt=A.getActiveMipmapLevel();A.setRenderTarget(Mt),A.getClearColor(Q),ft=A.getClearAlpha(),ft<1&&A.setClearColor(16777215,.5),A.clear(),re&&Ot.render(Y);let ae=A.toneMapping;A.toneMapping=Bi;let Se=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),lt===!0&&it.setGlobalState(A.clippingPlanes,X),Vo(T,Y,X),Et.updateMultisampleRenderTarget(Mt),Et.updateRenderTargetMipmap(Mt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let be=0,je=H.length;be<je;be++){let Be=H[be],{object:Oe,geometry:wn,material:Ht,group:In}=Be;if(Ht.side===Ye&&Oe.layers.test(X.layers)){let De=Ht.side;Ht.side=xn,Ht.needsUpdate=!0,Pd(Oe,Y,X,wn,Ht,In),Ht.side=De,Ht.needsUpdate=!0,Vt=!0}}Vt===!0&&(Et.updateMultisampleRenderTarget(Mt),Et.updateRenderTargetMipmap(Mt))}A.setRenderTarget(St,It,jt),A.setClearColor(Q,ft),Se!==void 0&&(X.viewport=Se),A.toneMapping=ae}function Vo(T,H,Y){let X=H.isScene===!0?H.overrideMaterial:null;for(let K=0,Mt=T.length;K<Mt;K++){let zt=T[K],{object:St,geometry:It,group:jt}=zt,ae=zt.material;ae.allowOverride===!0&&X!==null&&(ae=X),St.layers.test(Y.layers)&&Pd(St,H,Y,It,ae,jt)}}function Pd(T,H,Y,X,K,Mt){P!==null&&K.isNodeMaterial&&P.setObject(T,K),T.onBeforeRender(A,H,Y,X,K,Mt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(A,H,Y,X,T,Mt),K.transparent===!0&&K.side===Ye&&K.forceSinglePass===!1?(K.side=xn,K.needsUpdate=!0,A.renderBufferDirect(Y,H,X,K,T,Mt),K.side=pi,K.needsUpdate=!0,A.renderBufferDirect(Y,H,X,K,T,Mt),K.side=Ye):A.renderBufferDirect(Y,H,X,K,T,Mt),T.onAfterRender(A,H,Y,X,K,Mt)}function Id(T){let H=0;for(let Y of T)Y.texture!==null&&H++;return H}function Ta(T,H,Y){H.isScene!==!0&&(H=Kt);let X=Ft.get(T),K=M.state.lights,Mt=M.state.shadowsArray,zt=K.state.version,St=st.getParameters(T,K.state,Mt,H,Y,M.state.lightProbeGridArray),It=st.getProgramCacheKey(St),jt=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,X.fog=H.fog;let ae=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=D.get(T.envMap||X.environment,ae),X.envMapRotation=X.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,jt===void 0&&(T.addEventListener("dispose",pe),jt=new Map,X.programs=jt,X.programVariants=new Map);let Se=jt.get(It);if(Se!==void 0){if(X.currentProgram===Se&&X.lightsStateVersion===zt)return Dd(T,St),Se}else St.uniforms=st.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,Y,St),T.onBeforeCompile(St,A),Se=st.acquireProgram(St,It),jt.set(It,Se),X.uniforms=St.uniforms;let Vt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Vt.clippingPlanes=it.uniform),Dd(T,St),X.needsLights=hg(T),X.lightsStateVersion=zt,X.needsLights&&(Vt.ambientLightColor.value=K.state.ambient,Vt.sunLights.value=K.state.sun,Vt.sunLightShadows.value=K.state.sunShadow,Vt.directionalLights.value=K.state.directional,Vt.directionalLightShadows.value=K.state.directionalShadow,Vt.spotLights.value=K.state.spot,Vt.spotLightShadows.value=K.state.spotShadow,Vt.rectAreaLights.value=K.state.rectArea,Vt.ltc_1.value=K.state.rectAreaLTC1,Vt.ltc_2.value=K.state.rectAreaLTC2,Vt.pointLights.value=K.state.point,Vt.pointLightShadows.value=K.state.pointShadow,Vt.hemisphereLights.value=K.state.hemi,Vt.sunShadowMatrix.value=K.state.sunShadowMatrix,Vt.sunShadowCascade.value=K.state.sunShadowCascade,Vt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Vt.spotLightMatrix.value=K.state.spotLightMatrix,Vt.spotLightMap.value=K.state.spotLightMap,Vt.pointShadowMatrix.value=K.state.pointShadowMatrix),X.numLightProbeGrids=Id(M.state.lightProbeGridArray),X.currentProgram=Se,X.uniformsList=null,Se}function og(T,H,Y,X,K){let Mt=Ft.get(T),zt=Mt.currentProgram.id+","+X+","+K,St=Mt.programVariants.get(zt);return St===void 0?(St=Ta(T,H,Y),Mt.programVariants.set(zt,St)):(Mt.currentProgram=St,Mt.uniformsList=null,Mt.outputColorSpace=X,Mt.toneMapping=K),St}function Ld(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=na.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Dd(T,H){let Y=Ft.get(T);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function lg(T,H,Y,X,K){H.isScene!==!0&&(H=Kt),Et.resetTextureUnits();let Mt=H.fog,zt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?H.environment:null,St=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:we.workingColorSpace,It=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,jt=D.get(X.envMap||zt,It),ae=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Se=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Vt=!!Y.morphAttributes.position,be=!!Y.morphAttributes.normal,je=!!Y.morphAttributes.color,Be=Bi;X.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Be=A.toneMapping);let Oe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wn=Oe!==void 0?Oe.length:0,Ht=Ft.get(X),In=M.state.lights;if(lt===!0&&(gt===!0||T!==J)){let He=T===J&&X.id===V;it.setState(X,T,He)}let De=!1,Ws=!1;X.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==In.state.version||K.isBatchedMesh&&Ht.batching===!1||!K.isBatchedMesh&&Ht.batching===!0||K.isBatchedMesh&&Ht.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ht.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ht.instancing===!1||!K.isInstancedMesh&&Ht.instancing===!0||K.isSkinnedMesh&&Ht.skinning===!1||!K.isSkinnedMesh&&Ht.skinning===!0||K.isInstancedMesh&&Ht.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ht.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ht.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ht.instancingMorph===!1&&K.morphTexture!==null||Ht.envMap!==jt||X.fog===!0&&Ht.fog!==Mt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==it.numPlanes||Ht.numIntersection!==it.numIntersection)||Ht.vertexAlphas!==ae||Ht.vertexTangents!==Se||Ht.morphTargets!==Vt||Ht.morphNormals!==be||Ht.morphColors!==je||Ht.morphTargetsCount!==wn||Ht.numLightProbeGrids!==Id(M.state.lightProbeGridArray)?De=!0:(Ht.outputColorSpace!==St||Ht.toneMapping!==Be)&&(Ws=!0):(De=!0,Ht.__version=X.version);let En=Ht.currentProgram;(De===!0||Ws===!0)&&(En=Ws===!0?og(X,H,K,St,Be):Ta(X,H,K),P&&X.isNodeMaterial&&P.onUpdateProgram(X,En,Ht));let Wo=!1,xs=!1,qs=!1,Ie=En.getUniforms(),un=Ht.uniforms;if(ct.useProgram(En.program)&&(Wo=!0,xs=!0,qs=!0),X.id!==V&&(V=X.id,xs=!0),Wo||J!==T){ct.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ie.setValue(U,"projectionMatrix",T.projectionMatrix),Ie.setValue(U,"viewMatrix",T.matrixWorldInverse);let rn=Ie.map.cameraPosition;rn!==void 0&&rn.setValue(U,Gt.setFromMatrixPosition(T.matrixWorld)),ie.logarithmicDepthBuffer&&Ie.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ie.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),J!==T&&(J=T,xs=!0,qs=!0)}if(Ht.needsLights&&(In.state.sunShadowMap.length>0&&Ie.setValue(U,"sunShadowMap",In.state.sunShadowMap,Et),In.state.directionalShadowMap.length>0&&Ie.setValue(U,"directionalShadowMap",In.state.directionalShadowMap,Et),In.state.spotShadowMap.length>0&&Ie.setValue(U,"spotShadowMap",In.state.spotShadowMap,Et),In.state.pointShadowMap.length>0&&Ie.setValue(U,"pointShadowMap",In.state.pointShadowMap,Et)),K.isSkinnedMesh){Ie.setOptional(U,K,"bindMatrix"),Ie.setOptional(U,K,"bindMatrixInverse");let He=K.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),Ie.setValue(U,"boneTexture",He.boneTexture,Et))}K.isBatchedMesh&&(Ie.setOptional(U,K,"batchingTexture"),Ie.setValue(U,"batchingTexture",K._matricesTexture,Et),Ie.setOptional(U,K,"batchingIdTexture"),Ie.setValue(U,"batchingIdTexture",K._indirectTexture,Et),Ie.setOptional(U,K,"batchingColorTexture"),K._colorsTexture!==null&&Ie.setValue(U,"batchingColorTexture",K._colorsTexture,Et));let oi=Y.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&B.update(K,Y,En),(xs||Ht.receiveShadow!==K.receiveShadow)&&(Ht.receiveShadow=K.receiveShadow,Ie.setValue(U,"receiveShadow",K.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&H.environment!==null&&(un.envMapIntensity.value=H.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=ey()),xs){if(Ie.setValue(U,"toneMappingExposure",A.toneMappingExposure),Ht.needsLights&&cg(un,qs),Mt&&X.fog===!0&&bt.refreshFogUniforms(un,Mt),bt.refreshMaterialUniforms(un,X,pt,Dt,M.state.transmissionRenderTarget[T.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let He=y,rn=0;for(let Pi of M.state.lightProbeGridArray)Pi.texture!==null&&(He.textures[rn]=Pi.texture,He.min[rn]=Pi.boundingBox.min,He.max[rn]=Pi.boundingBox.max,He.resolution[rn]=Pi.resolution,He.intensity[rn]=Pi.intensity,rn++);for(let Pi in He)He[Pi].length=rn;un.probesSH.value=He.textures,un.probesMin.value=He.min,un.probesMax.value=He.max,un.probesResolution.value=He.resolution,un.probesIntensity.value=He.intensity}na.upload(U,Ld(Ht),un,Et)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(na.upload(U,Ld(Ht),un,Et),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ie.setValue(U,"center",K.center),Ie.setValue(U,"modelViewMatrix",K.modelViewMatrix),Ie.setValue(U,"normalMatrix",K.normalMatrix),Ie.setValue(U,"modelMatrix",K.matrixWorld),X.uniformsGroups!==void 0){let He=X.uniformsGroups;for(let rn=0,Pi=He.length;rn<Pi;rn++){let Nd=He[rn];Rt.update(Nd,En),Rt.bind(Nd,En)}}return En}function cg(T,H){T.ambientLightColor.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function hg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,H,Y){let X=Ft.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Ft.get(T.texture).__webglTexture=H,Ft.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let Y=Ft.get(T);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,Y=0){$=T,k=H,O=Y;let X=null,K=!1,Mt=!1;if(T){let St=Ft.get(T);if(St.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(U.FRAMEBUFFER,St.__webglFramebuffer),ot.copy(T.viewport),dt.copy(T.scissor),qt=T.scissorTest,ct.viewport(ot),ct.scissor(dt),ct.setScissorTest(qt),V=-1;return}else if(St.__webglFramebuffer===void 0)Et.setupRenderTarget(T);else if(St.__hasExternalTextures)Et.rebindTextures(T,Ft.get(T.texture).__webglTexture,Ft.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ae=T.depthTexture;if(St.__boundDepthTexture!==ae){if(ae!==null&&Ft.has(ae)&&(T.width!==ae.image.width||T.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(T)}}let It=T.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Mt=!0);let jt=Ft.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(jt[H])?X=jt[H][Y]:X=jt[H],K=!0):T.samples>0&&Et.useMultisampledRTT(T)===!1?X=Ft.get(T).__webglMultisampledFramebuffer:Array.isArray(jt)?X=jt[Y]:X=jt,ot.copy(T.viewport),dt.copy(T.scissor),qt=T.scissorTest}else ot.copy(Bt).multiplyScalar(pt).round(),dt.copy(ue).multiplyScalar(pt).round(),qt=fe;if(Y!==0&&(X=C),ct.bindFramebuffer(U.FRAMEBUFFER,X)&&ct.drawBuffers(T,X),ct.viewport(ot),ct.scissor(dt),ct.setScissorTest(qt),K){let St=Ft.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,St.__webglTexture,Y)}else if(Mt){let St=H;for(let It=0;It<T.textures.length;It++){let jt=Ft.get(T.textures[It]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+It,jt.__webglTexture,Y,St)}}else if(T!==null&&Y!==0){let St=Ft.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,St.__webglTexture,Y)}V=-1};function Fd(T){let H=Ft.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=ie.textureFormatReadable(T.format),H.__typeReadable=ie.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,Y,X,K,Mt,zt,St=0){if(!(T&&T.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(It=It[zt]),Array.isArray(It)&&(It=It[0]),It){let jt=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,It);try{let ae=T.textures[St],Se=ae.format,Vt=ae.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+St);let be=Fd(ae);if(be.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-X&&Y>=0&&Y<=T.height-K&&U.readPixels(H,Y,X,K,mt.convert(Se),mt.convert(Vt),Mt)}finally{ct.bindFramebuffer(U.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(T,H,Y,X,K,Mt,zt,St=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&zt!==void 0&&(It=It[zt]),Array.isArray(It)&&(It=It[0]),It)if(H>=0&&H<=T.width-X&&Y>=0&&Y<=T.height-K){let jt=ct.getBoundFramebuffer(U.READ_FRAMEBUFFER);ct.bindFramebuffer(U.READ_FRAMEBUFFER,It);let ae=T.textures[St],Se=ae.format,Vt=ae.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+St);let be=Fd(ae);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,je),U.bufferData(U.PIXEL_PACK_BUFFER,Mt.byteLength,U.STREAM_READ),U.readPixels(H,Y,X,K,mt.convert(Se),mt.convert(Vt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(U.READ_FRAMEBUFFER,jt);let Be=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await im(U,Be,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,je),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(je),U.deleteSync(Be),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,Y=0){let X=Math.pow(2,-Y),K=Math.floor(T.image.width*X),Mt=Math.floor(T.image.height*X),zt=H!==null?H.x:0,St=H!==null?H.y:0;Et.setTexture2D(T,0),ct.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,zt,St,K,Mt),ct.unbindTexture()},this.copyTextureToTexture=function(T,H,Y=null,X=null,K=0,Mt=0){let zt,St,It,jt,ae,Se,Vt,be,je,Be=T.isCompressedTexture?T.mipmaps[Mt]:T.image;if(Y!==null)zt=Y.max.x-Y.min.x,St=Y.max.y-Y.min.y,It=Y.isBox3?Y.max.z-Y.min.z:1,jt=Y.min.x,ae=Y.min.y,Se=Y.isBox3?Y.min.z:0;else{let Ie=Math.pow(2,-K);zt=Math.floor(T.width*Ie),St=Math.floor(T.height*Ie),T.isDataArrayTexture?It=Be.depth:T.isData3DTexture?It=Math.floor(Be.depth*Ie):It=1,jt=0,ae=0,Se=0}X!==null?(Vt=X.x,be=X.y,je=X.z):(Vt=0,be=0,je=0);let Oe=mt.convert(H.format),wn=mt.convert(H.type),Ht;H.isData3DTexture?(Et.setTexture3D(H,0),Ht=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Et.setTexture2DArray(H,0),Ht=U.TEXTURE_2D_ARRAY):(Et.setTexture2D(H,0),Ht=U.TEXTURE_2D),ct.activeTexture(U.TEXTURE0),ct.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),ct.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ct.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let In=ct.getParameter(U.UNPACK_ROW_LENGTH),De=ct.getParameter(U.UNPACK_IMAGE_HEIGHT),Ws=ct.getParameter(U.UNPACK_SKIP_PIXELS),En=ct.getParameter(U.UNPACK_SKIP_ROWS),Wo=ct.getParameter(U.UNPACK_SKIP_IMAGES);ct.pixelStorei(U.UNPACK_ROW_LENGTH,Be.width),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Be.height),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,jt),ct.pixelStorei(U.UNPACK_SKIP_ROWS,ae),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,Se);let xs=T.isDataArrayTexture||T.isData3DTexture,qs=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let Ie=Ft.get(T),un=Ft.get(H),oi=Ft.get(Ie.__renderTarget),He=Ft.get(un.__renderTarget);ct.bindFramebuffer(U.READ_FRAMEBUFFER,oi.__webglFramebuffer),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let rn=0;rn<It;rn++)xs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.get(T).__webglTexture,K,Se+rn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.get(H).__webglTexture,Mt,je+rn)),U.blitFramebuffer(jt,ae,jt+zt,ae+St,Vt,be,Vt+zt,be+St,U.DEPTH_BUFFER_BIT,U.NEAREST);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Ft.has(T)){let Ie=Ft.get(T),un=Ft.get(H);ct.bindFramebuffer(U.READ_FRAMEBUFFER,N),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let oi=0;oi<It;oi++)xs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ie.__webglTexture,K,Se+oi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ie.__webglTexture,K),qs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,un.__webglTexture,Mt,je+oi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,un.__webglTexture,Mt),K!==0?U.blitFramebuffer(jt,ae,jt+zt,ae+St,Vt,be,Vt+zt,be+St,U.COLOR_BUFFER_BIT,U.NEAREST):qs?U.copyTexSubImage3D(Ht,Mt,Vt,be,je+oi,jt,ae,zt,St):U.copyTexSubImage2D(Ht,Mt,Vt,be,jt,ae,zt,St);ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else qs?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Ht,Mt,Vt,be,je,zt,St,It,Oe,wn,Be.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Ht,Mt,Vt,be,je,Be.width,Be.height,It,Oe,Be.data):U.texSubImage3D(Ht,Mt,Vt,be,je,zt,St,It,Oe,wn,Be):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Mt,Vt,be,zt,St,Oe,wn,Be.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Mt,Vt,be,Be.width,Be.height,Oe,Be.data):U.texSubImage2D(U.TEXTURE_2D,Mt,Vt,be,zt,St,Oe,wn,Be);ct.pixelStorei(U.UNPACK_ROW_LENGTH,In),ct.pixelStorei(U.UNPACK_IMAGE_HEIGHT,De),ct.pixelStorei(U.UNPACK_SKIP_PIXELS,Ws),ct.pixelStorei(U.UNPACK_SKIP_ROWS,En),ct.pixelStorei(U.UNPACK_SKIP_IMAGES,Wo),Mt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&U.generateMipmap(Ht),ct.unbindTexture()},this.initRenderTarget=function(T){Ft.get(T).__webglFramebuffer===void 0&&Et.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Et.setTextureCube(T,0):T.isData3DTexture?Et.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Et.setTexture2DArray(T,0):Et.setTexture2D(T,0),ct.unbindTexture()},this.resetState=function(){k=0,O=0,$=null,ct.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var jn=Uint8Array,aa=Uint16Array,ny=Int32Array,jm=new jn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Km=new jn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),iy=new jn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Jm=function(i,t){for(var e=new aa(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new ny(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},Ym=Jm(jm,2),Zm=Ym.b,sy=Ym.r;Zm[28]=258,sy[258]=28;var Qm=Jm(Km,0),ry=Qm.b,uE=Qm.r,Rf=new aa(32768);for(Fe=0;Fe<32768;++Fe)us=(Fe&43690)>>1|(Fe&21845)<<1,us=(us&52428)>>2|(us&13107)<<2,us=(us&61680)>>4|(us&3855)<<4,Rf[Fe]=((us&65280)>>8|(us&255)<<8)>>1;var us,Fe,Ro=(function(i,t,e){for(var n=i.length,s=0,r=new aa(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new aa(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new aa(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],f=t-i[s],u=a[i[s]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)o[Rf[u]>>l]=c}else for(o=new aa(n),s=0;s<n;++s)i[s]&&(o[s]=Rf[a[i[s]-1]++]>>15-i[s]);return o}),Co=new jn(288);for(Fe=0;Fe<144;++Fe)Co[Fe]=8;var Fe;for(Fe=144;Fe<256;++Fe)Co[Fe]=9;var Fe;for(Fe=256;Fe<280;++Fe)Co[Fe]=7;var Fe;for(Fe=280;Fe<288;++Fe)Co[Fe]=8;var Fe,t0=new jn(32);for(Fe=0;Fe<32;++Fe)t0[Fe]=5;var Fe;var ay=Ro(Co,9,1);var oy=Ro(t0,5,1),Tf=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},vi=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Af=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},ly=function(i){return(i+7)/8|0},cy=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new jn(i.subarray(t,e))};var hy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],bi=function(i,t,e){var n=new Error(t||hy[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,bi),!e)throw n;return n},uy=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,f=t.f||0,u=t.p||0,h=t.b||0,d=t.l,p=t.d,v=t.m,g=t.n;if(!s||f&&!d)return o?new jn(0):e.subarray(0,t.b||0);o&&(e=new jn(s*3));var m=function(Bt){var ue=e.length;if(Bt>ue){var fe=new jn(Math.max(ue*2,Bt));fe.set(e),e=fe}};do{if(!d){f=vi(i,u,1);var x=vi(i,u+1,3);if(u+=3,x)if(x==1)d=ay,p=oy,v=9,g=5;else if(x==2){var M=vi(i,u,31)+257,b=vi(i,u+10,15)+4,S=M+vi(i,u+5,31)+1;u+=14;for(var I=new jn(S),A=new jn(19),L=0;L<b;++L)A[iy[L]]=vi(i,u+L*3,7);u+=b*3;for(var P=Tf(A),C=(1<<P)-1,N=Ro(A,P,1),L=0;L<S;){var z=N[vi(i,u,C)];u+=z&15;var _=z>>4;if(_<16)I[L++]=_;else{var k=0,O=0;for(_==16?(O=3+vi(i,u,3),u+=2,k=I[L-1]):_==17?(O=3+vi(i,u,7),u+=3):_==18&&(O=11+vi(i,u,127),u+=7);O--;)I[L++]=k}}var $=I.subarray(0,M),V=I.subarray(M);v=Tf($),g=Tf(V),d=Ro($,v,1),p=Ro(V,g,1)}else bi(1);else{var _=ly(u)+4,y=i[_-4]|i[_-3]<<8,w=_+y;if(w>s){l&&bi(0);break}c&&m(h+y),e.set(i.subarray(_,Math.min(w,_+e.length-h)),h),t.b=h+=y,t.p=u=w*8,t.f=f;continue}if(u>a){l&&bi(0);break}}c&&m(h+131072);for(var J=(1<<v)-1,ot=(1<<g)-1,dt=u;;dt=u){var k=d[Af(i,u)&J],qt=k>>4;if(u+=k&15,u>a){l&&bi(0);break}if(k||bi(2),qt<256)e[h++]=qt;else if(qt==256){dt=u,d=null;break}else{var Q=qt-254;if(qt>264){var L=qt-257,ft=jm[L];Q=vi(i,u,(1<<ft)-1)+Zm[L],u+=ft}var At=p[Af(i,u)&ot],Dt=At>>4;At||bi(3),u+=At&15;var V=ry[Dt];if(Dt>3){var ft=Km[Dt];V+=Af(i,u)&(1<<ft)-1,u+=ft}if(u>a){l&&bi(0);break}c&&m(h+131072);var pt=h+Q;if(h<V){var Xt=r-V,Le=Math.min(V,pt);for(Xt+h<0&&bi(3);h<Le;++h)e[h]=n[Xt+h]}for(;h<pt;++h)e[h]=e[h-V]}}t.l=d,t.p=dt,t.b=h,t.f=f,d&&(f=1,t.m=v,t.d=p,t.n=g)}while(!f&&(c||h<e.length));return h!=e.length&&o?cy(e,0,h):e.subarray(0,h)};var fy=new jn(0);var dy=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&bi(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},py=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function e0(i,t){var e=dy(i),n=i.length-e-8,s=py(i);return(n<0||s>n*1032)&&bi(6,"invalid gzip data"),uy(i.subarray(e,-8),{i:2},t&&t.out||new jn(s),t&&t.dictionary)}var my=typeof TextDecoder<"u"&&new TextDecoder,gy=0;try{my.decode(fy,{stream:!0}),gy=1}catch{}var vy={uint8:Uint8Array,int8:Int8Array,uint16:Uint16Array,int16:Int16Array},n0=39.9,ah=820,i0=320;function s0(i){let t=e0(new Uint8Array(i)),e=new DataView(t.buffer,t.byteOffset),n=e.getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n))),r=4+n,a={};for(let o in s){let[l,c,f,u]=s[o],h=c[0],d=c[1]||1,p=vy[l],v=p.BYTES_PER_ELEMENT,g=t.subarray(r,r+u),m=new p(h*d),x=new p(h*d);if(r+=u,v===1)new Uint8Array(m.buffer).set(g);else{let _=h*d,y=new Uint16Array(m.buffer);for(let w=0;w<_;w++)y[w]=g[w]|g[_+w]<<8}for(let _=0;_<d;_++){let y=0;for(let w=0;w<h;w++){let M=m[_*h+w];f?(y=y+M|0,x[w*d+_]=y):x[w*d+_]=M}}a[o]=x}return a}var by=329,xy=129,rh=class{constructor(t){let e=this.h0=new Float32Array(t.length);for(let n=0;n<e.length;n++)e[n]=t[n]/100;this.use()}use(t,e,n,s){this.h=t||this.h0,this.w=e||by,this.m=n||xy,this.s=s||5}at(t,e){let n=this.w,s=this.m,r=(t+ah)/this.s,a=(e+i0)/this.s;r=r<0?0:r>n-1.001?n-1.001:r,a=a<0?0:a>s-1.001?s-1.001:a;let o=r|0,l=a|0,c=r-o,f=a-l,u=this.h,h=l*n+o;return(u[h]*(1-c)+u[h+1]*c)*(1-f)+(u[h+n]*(1-c)+u[h+n+1]*c)*f}n(t,e,n){let r=(this.at(t+4,e)-this.at(t-4,e))/8,a=(this.at(t,e+4)-this.at(t,e-4))/8,o=1/Math.hypot(r,1,a);return n[0]=-r*o,n[1]=o,n[2]=-a*o,n}},fn=i=>i/n0-ah,Mn=i=>i/n0-i0;function Vi(i,t,e){let n=!1;for(let s=0,r=i.length/2,a=r-1;s<r;a=s++){let o=i[2*s],l=i[2*s+1],c=i[2*a],f=i[2*a+1];l>e!=f>e&&t<(c-o)*(e-l)/(f-l)+o&&(n=!n)}return n}var cn=Math.PI/180,_y=31.8557,yy=35.8427;function Wi(i,t,e,n){let s=Date.UTC(i,t-1,e)/864e5+24405875e-1+(n-3)/24,r=(s-2451545)/36525,a=(280.46646+r*(36000.76983+3032e-7*r))%360,o=(357.52911+r*(35999.05029-1537e-7*r))*cn,l=.016708634-r*(42037e-9+1267e-10*r),c=Math.sin(o)*(1.914602-r*(.004817+14e-6*r))+Math.sin(2*o)*(.019993-101e-6*r)+Math.sin(3*o)*289e-6,f=(125.04-1934.136*r)*cn,u=(a+c-.00569-.00478*Math.sin(f))*cn,h=(23+(26+(21.448-r*(46.815+r*(59e-5-r*.001813)))/60)/60+.00256*Math.cos(f))*cn,d=Math.asin(Math.sin(h)*Math.sin(u)),p=Math.tan(h/2)**2,v=a*cn,g=4/cn*(p*Math.sin(2*v)-2*l*Math.sin(o)+4*l*p*Math.sin(o)*Math.cos(2*v)-.5*p*p*Math.sin(4*v)-1.25*l*l*Math.sin(2*o)),m=(((n*60+g+4*yy-180)%1440+1440)%1440/4-180)*cn,x=_y*cn,_=Math.asin(Math.sin(x)*Math.sin(d)+Math.cos(x)*Math.cos(d)*Math.cos(m));return{az:(Math.atan2(-Math.sin(m)*Math.cos(d),(Math.sin(d)-Math.sin(_)*Math.sin(x))/Math.cos(x))/cn+360)%360,alt:_/cn}}function oa(i,t,e,n=-.833){let s=(r,a)=>{let o=Wi(i,t,e,a).alt>n;for(let l=0;l<30;l++){let c=(r+a)/2;Wi(i,t,e,c).alt>n===o?a=c:r=c}return(r+a)/2};return[s(2,12.5),s(12.5,23)]}function Is(i,t,e=[0,0,0]){let n=Math.cos(t*cn);return e[0]=n*Math.cos((i-124.4)*cn),e[1]=Math.sin(t*cn),e[2]=n*Math.cos((i-214.4)*cn),e}var r0=(i,t)=>{let e=i*Math.sin(124.4*cn)+t*Math.sin(214.4*cn),n=i*Math.cos(124.4*cn)+t*Math.cos(214.4*cn);return(Math.atan2(e,n)/cn+360)%360},Cf=()=>{let i=new Date(Date.now()+108e5);return{y:i.getUTCFullYear(),m:i.getUTCMonth()+1,d:i.getUTCDate(),h:i.getUTCHours()+i.getUTCMinutes()/60}};var Po=G,ii=i=>new le(i),ee=i=>({value:i}),Tt={uTime:ee(0),uNight:ee(0),uShade:ee(null),uPlot:ee(null),uCol:ee([]),uTint:ee(.8),uWin:ee(0),uLamp:ee(0),uGrow:ee(1),uCloud:ee(1),uAz:ee(new Wt(1,0)),uSky:ee(ii("#cfe3ee")),uLab:ee(1),uArea:ee(0),uFar:ee(0),uWalk:ee(0),uBlink:ee(0),uCam:ee(new Po),uFogC:ee(ii("#dfe8ea")),uFogK:ee(0),uCut:ee(0),uNear:ee(0),uWipe:ee(-1e9),uMk:ee(null),uMs:ee(new Re(0,0,0,0)),uMl:ee(new Re(0,0,0,0)),uTall:ee(1),uPx:ee(1),uVS:ee(new le(.9,.82,.68))},la=`
uniform sampler2D uMk;uniform vec4 uMs,uMl;
float seen(){if(uMl.w<.5)return 1.;vec2 n=gl_FragCoord.xy*uMs.xy+uMs.zw;n*=(1.+uMl.y*min(dot(n,n),1.5))*uMl.x;return 1.-smoothstep(.30,.70,texture2D(uMk,vec2(n.x+.5,.5-n.y*uMl.z)).r);}
`,lh=()=>({uMk:Tt.uMk,uMs:Tt.uMs,uMl:Tt.uMl}),My=`
uniform float uTime,uNight,uTint,uWin,uLamp,uCloud,uFar,uWalk,uBlink,uFogK,uCut,uWipe;uniform sampler2D uShade,uPlot;uniform vec3 uSky,uCam,uFogC,uVS;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec2 suv(vec2 p){return clamp((p+vec2(820.,320.))/vec2(1640.,640.),.002,.998);}
float aoAt(vec2 p){return texture2D(uShade,suv(p)*vec2(1.,.6667)).r;}
float lampAt(vec2 p){return texture2D(uShade,suv(p)*vec2(.5,.3333)+vec2(0.,.6667)).r;}
float cloudAt(vec2 p){float c=vn(p*.0031+vec2(uTime*.012,uTime*.004))*.65+vn(p*.0093+vec2(uTime*.02,0.))*.35;return 1.-uCloud*.34*smoothstep(.52,.74,c);}
vec3 fogIt(vec3 c,vec3 w){if(uFogK<=0.)return c;float d=distance(w,uCam);return mix(c,uFogC,uFogK*(1.-exp(-d*d*5.2e-7)));}
`,Sy=`#include <aomap_fragment>
 {float ao_=ao0;reflectedLight.indirectDiffuse*=ao_;reflectedLight.directDiffuse*=mix(1.,ao_,.22)*cloudAt(vW.xz);}`;function xi(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,Tt),t.u&&Object.assign(e.uniforms,t.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+(t.vp||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(t.vn||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vb||"")+`
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+My+(t.fp||"")).replace("#include <color_fragment>",`float ao0=1.;if(vW.x<uWipe&&uWipe<1e8)discard;
`+(t.fc||"")).replace("#include <emissivemap_fragment>",t.fe||"").replace("#include <aomap_fragment>",Sy).replace("#include <opaque_fragment>",`outgoingLight=fogIt(outgoingLight,vW);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>t.key,i}var wy=["asph","side","track","plot","line","garden","patio","pool","isl","svc","tan","terr","grove","plough","red","pave","scrub","cream","orch","scrubtan","crop","grovered","yard","redsoil","pitch","sand","basin","lawn","path"],Ey={asph:"#979a97",side:"#e8e3d7",track:"#e6d5b4",plot:"#dfcfac",line:"#f7f0df",garden:"#97b06f",patio:"#ece4d5",pool:"#46b7ca",isl:"#86ab64",svc:"#bdbb8e",tan:"#d6b98b",terr:"#ccb28c",grove:"#c69c76",plough:"#d1ab7d",red:"#c48a65",pave:"#ece5d8",scrub:"#a3ab84",cream:"#ecdcbe",orch:"#d2ab80",scrubtan:"#c3b78b",crop:"#88b066",grovered:"#b98162",yard:"#d6d1c5",redsoil:"#ba7a5c",pitch:"#469c60",sand:"#efdab0",basin:"#66bba6",lawn:"#8bb36d",path:"#ece5d8"},oh=[[-18,"#9db4ff",0,"#2a3d63","#1a2430",1.5,"#22365a","#0b1526","#152132",1],[-7,"#9db4ff",0,"#44598a","#2a3344",1.8,"#4c6194","#1b2d50","#22334f",1],[-3.6,"#ff9a5e",0,"#7f8ec4","#565468",1.95,"#c08c97","#405f92","#4d6493",1],[-1.2,"#ff9a5e",0,"#959fca","#756763",2,"#f0a988","#5a7bab","#8a93b5",1],[1.2,"#ff9450",3,"#a3b2d6","#8f7c6c",1.8,"#fac79f","#7ba0c8","#d8b9a6",1],[8,"#ffbd80",3.9,"#b3c8e4","#a08c74",1.75,"#fadcb8","#8fb9d6","#e6d6c1",1],[22,"#ffdfb2",4.1,"#c3d8ea","#ab9a80",1.8,"#eef0e8","#9cc7e2","#e9e8dd",1],[45,"#fff0d6",4.1,"#cbdeed","#b3a284",1.6,"#eaf1f1","#9fcae5","#e8ece4",1],[90,"#fff5e4",4,"#d0e1ee","#b6a689",1.5,"#eaf1f1","#9fcae5","#e9ede5",1]].map(i=>i.map((t,e)=>typeof t=="string"?ii(t):t)),_E=ii("#000");function Ty(i){let t=0;for(;t<oh.length-2&&i>oh[t+1][0];)t++;let e=oh[t],n=oh[t+1],s=Math.min(1,Math.max(0,(i-e[0])/(n[0]-e[0])));return e.map((r,a)=>typeof r=="number"?r+(n[a]-r)*s:r.clone().lerp(n[a],s))}var Pf=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},ch=class{constructor(t,{hi:e=!0,ar:n=1}={}){this.hi=e;let s=this.r=new nh({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});s.outputColorSpace=Dn,s.toneMapping=mo,s.shadowMap.enabled=!0,s.shadowMap.type=er,s.shadowMap.autoUpdate=!1,s.info.autoReset=!1,this.scene=new Ys,this.cam=new dn(30,n,1,9e3),this.cam.layers.enable(1);let r=this.sun=new fo("#fff",3);r.castShadow=!0,r.shadow.mapSize.setScalar(e?4096:2048),r.shadow.radius=1.6,r.layers.enable(2),r.layers.enable(3),this.scene.add(r,r.target),this.hemi=new co("#fff","#888",1.4),this.hemi.layers.enable(2),this.hemi.layers.enable(3),this.scene.add(this.hemi),this.sdir=new Po(0,1,0),this.shadow={x:0,z:0,s:0},this.dirtyShadow=!0}async load(t,e,n=""){let[s,r]=await Promise.all([fetch(t+"model.bin"+n).then(a=>a.arrayBuffer()),new oo().loadAsync(t+"shade.webp"+n)]);return r.flipY=!1,r.colorSpace=an,r.minFilter=Ve,r.generateMipmaps=!1,Tt.uShade.value=r,this.meta=e,this.b=s0(s),this.g=new rh(this.b.hg),this.build(),this}build(){let t=this.b;Tt.uCol.value=wy.map(s=>ii(Ey[s]));let e=this.meta.n;this.pd=new Uint8Array(e*4);let n=new ni(this.pd,e,1,yn);n.needsUpdate=!0,Tt.uPlot.value=n,this.pt=n,this.sky(),this.table(),this.ground(),this.slab(),this.tiles(),this.houses(),this.trees(),this.lamps(),this.cars(),this.labels(),this.farLand(),this.pickSetup()}sky(){let t=this.skyM=new We({side:xn,depthWrite:!1,uniforms:{uT:ee(ii("#9cc6e0")),uH:ee(ii("#e2ebec")),uG:ee(ii("#e2e5df")),uS:ee(new Po(0,1,0)),uSC:ee(ii("#fff")),uN:ee(0),uTime:Tt.uTime,uR:this.res=ee(new Wt(1,1))},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform vec3 uT,uH,uG,uS,uSC;uniform float uN,uTime;uniform vec2 uR;
      float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      void main(){vec3 v=normalize(d);float y=v.y;vec3 c=y>0.?mix(uH,uT,pow(min(y*1.7,1.),.62)):mix(uH,uG*mix(1.10,.86,smoothstep(.05,.85,length((gl_FragCoord.xy-.5*uR)/max(uR.x,uR.y))*1.25)),smoothstep(0.,.10,-y));   // a soft pool of light under the model
       float s=max(dot(v,uS),0.);float low=1.-smoothstep(.05,.5,uS.y);c+=uSC*(pow(s,6.)*.22*low+pow(s,48.)*.35+smoothstep(.99955,.9998,s)*3.)*(1.-uN)*step(-.02,y);
       if(uN>.02&&y>0.){vec3 q=floor(v*170.);float r=h(q);float st=smoothstep(.9965,1.,r)*smoothstep(.02,.3,y);vec3 f=fract(v*170.)-.5;c+=vec3(.9,.95,1.)*st*uN*smoothstep(.25,.0,dot(f,f))*(.7+.3*sin(uTime*2.+r*900.));}
       gl_FragColor=vec4(c,1.);
       #include <colorspace_fragment>
       gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/160.;   // fine grain, so wide screens show no rings
      }`}),e=new me(new so(4e3,48,24),t);e.frustumCulled=!1,e.renderOrder=-10,this.scene.add(e),this.skyMesh=e}ground(){let t=this.b,e=t.gc.length,n=new Float32Array(e*3),s=new Float32Array(e*3),r=[0,0,0];for(let c=0;c<e;c++){let f=fn(t.gx[2*c]),u=Mn(t.gx[2*c+1]);n[3*c]=f,n[3*c+1]=this.g.at(f,u),n[3*c+2]=u,this.g.n(f,u,r),s.set(r,3*c)}let a=new Me;a.setAttribute("position",new Ue(n,3)),a.setAttribute("normal",new Ue(s,3)),a.setAttribute("aC",new Ue(t.gc,1)),a.setAttribute("aP",new Ue(t.gp,1)),a.setIndex(new Ue(t.gi,1)),this.gpos=n;let o=xi(new bn,{key:"ground",vp:"attribute float aC,aP;flat varying float vC,vP;",vb:"vC=aC;vP=aP;",fp:"flat varying float vC,vP;uniform vec3 uCol[29];",fc:`int c=int(vC+.5);vec3 k=uCol[c];vec2 p=vW.xz;float a=vn(p*.031),b2=vn(p*.17),d2=vn(p*.9),px=length(fwidth(p));float fine=1.-smoothstep(.25,1.6,px);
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
     diffuseColor.rgb=k;ao0=aoAt(p);`,fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.55,1.0,.55);if(c==7)totalEmissiveRadiance+=vec3(.05,.42,.5)*uNight*1.3;if(st.r>.2){vec3 gl=st.r>.7?vec3(.05,.95,.48):vec3(.35,.45,.62);totalEmissiveRadiance+=gl*st.g*(c==4?.9:.12)*(.25+uNight);}}"}),l=this.groundM=new me(a,o);l.receiveShadow=!0,l.castShadow=!0,this.scene.add(l)}slab(){let t=this.b.bd,e=t.length/2,n=this.BOT=-20,s=[],r=[],a=[],o=[];for(let h=0;h<=e;h++){let d=h%e,p=(d+1)%e,v=(d+e-1)%e,g=fn(t[2*d]),m=Mn(t[2*d+1]),x=fn(t[2*p])-fn(t[2*v]),_=Mn(t[2*p+1])-Mn(t[2*v+1]),y=Math.hypot(x,_),w=this.g.at(g,m);for(let M of[w,n])s.push(g,M,m),r.push(_/y,0,-x/y),a.push(w);if(h<e){let M=2*h;o.push(M,M+2,M+1,M+1,M+2,M+3)}}let l=0;for(let h=0;h<e;h++){let d=(h+1)%e;l+=fn(t[2*h])*Mn(t[2*d+1])-fn(t[2*d])*Mn(t[2*h+1])}if(l<0)for(let h=0;h<r.length;h++)r[h]=-r[h];let c=new Me;c.setAttribute("position",new Nt(s,3)),c.setAttribute("normal",new Nt(r,3)),c.setAttribute("aT",new Nt(a,1)),c.setIndex(o);let f=xi(new bn({side:Ye}),{key:"slab",vp:"attribute float aT;varying float vT;",vb:"vT=aT;",fp:"varying float vT;",fc:`float d=vT-vW.y;float s=vW.x+vW.z*1.7;float w=(vn(vec2(s*.012,3.))-.5)*7.+(vn(vec2(s*.05,9.))-.5)*2.;float y=vW.y+w;
     vec3 k=mix(vec3(.60,.33,.20),vec3(.70,.45,.29),smoothstep(.0,3.,d));float band=vn(vec2(s*.006,y*.23)),b3=vn(vec2(s*.02,y*.9));
     vec3 lime=mix(vec3(.80,.66,.47),vec3(.93,.84,.66),smoothstep(.35,.65,band));lime=mix(lime,vec3(.66,.54,.40),smoothstep(.68,.82,band)*.7);lime*=.93+.14*b3;
     k=mix(k,lime,smoothstep(3.2+w*.25,5.5+w*.25,d));k*=mix(1.08,.92,smoothstep(8.,60.,d));k=mix(k,vec3(.42,.47,.22),1.-smoothstep(.25,.6,d));diffuseColor.rgb=k;ao0=mix(1.,.55,smoothstep(-6.,-20.,vW.y));`}),u=new me(c,f);u.castShadow=!0,u.receiveShadow=!1,this.scene.add(u),this.slabM=u}table(){let t=this.tabM=new ro({color:"#2b3440",opacity:.26});t.depthWrite=!1;let e=new me(new Es(6e3,6e3).rotateX(-Math.PI/2),t);e.position.y=-21.5,e.receiveShadow=!1,e.renderOrder=-5,this.scene.add(e),this.tableMesh=e;let n=document.createElement("canvas");n.width=512,n.height=256;let s=n.getContext("2d"),r=this.b.bd,a=r.length/2,o=512/2800;s.fillStyle="#000",s.fillRect(0,0,512,256),s.fillStyle="#fff",s.beginPath();for(let p=0;p<a;p++)s.lineTo((fn(r[2*p])+1400)*o,(Mn(r[2*p+1])+700)*o);s.fill();let l=s.getImageData(0,0,512,256),c=l.data,f=new Float32Array(512*256),u=new Float32Array(512*256);for(let p=0;p<f.length;p++)f[p]=c[4*p]/255;for(let p=0;p<3;p++){for(let g=0;g<256;g++)for(let m=0;m<512;m++){let x=0;for(let _=-9;_<=9;_++)x+=f[g*512+Math.min(511,Math.max(0,m+_))];u[g*512+m]=x/19}for(let g=0;g<256;g++)for(let m=0;m<512;m++){let x=0;for(let _=-9;_<=9;_++)x+=u[Math.min(255,Math.max(0,g+_))*512+m];f[g*512+m]=x/19}}let h=new Uint8Array(512*256*4);for(let p=0;p<f.length;p++)h[4*p]=h[4*p+1]=h[4*p+2]=f[p]*255,h[4*p+3]=255;let d=new ni(h,512,256);d.magFilter=d.minFilter=Ve,d.needsUpdate=!0,this.tabS=ee(new G(0,0,.3)),t.onBeforeCompile=p=>{p.uniforms.uBoard={value:d},p.uniforms.uOff=this.tabS,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=transformed.xz;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;uniform sampler2D uBoard;uniform vec3 uOff;float bd_(vec2 p){return texture2D(uBoard,clamp((p+vec2(1400.,700.))/vec2(2800.,1400.),0.,1.)).r;}`).replace(/gl_FragColor = vec4\( color[^;]*;/,"float a_=bd_(vQ);float c_=(bd_(vQ-uOff.xy*.35)+bd_(vQ-uOff.xy*.7)+bd_(vQ-uOff.xy))/3.;gl_FragColor=vec4(color,(.30*a_*a_+uOff.z*c_)*(1.-smoothstep(900.,1700.,length(vQ*vec2(.62,1.)))));")}}tiles(){let t=this.b,e=this.meta.plots,n=this.tid=Object.keys(e).filter(w=>e[w].st==="A"||e[w].st==="R"),s=new Map(n.map((w,M)=>[e[w].i,M]));this.tix=Object.fromEntries(n.map((w,M)=>[w,M]));let r=[],a=[],o=[],l=[],c=[],f=new Map,u=new Map,h=(w,M)=>{let b=w+"_"+M,S=f.get(b);if(S===void 0){S=r.length/3,f.set(b,S),r.push(fn(t.gx[2*w]),this.gpos[3*w+1],Mn(t.gx[2*w+1]));let I=[0,0,0];this.g.n(r[3*S],r[3*S+2],I),a.push(...I),o.push(M),l.push(t.gc[w]===4?1:0)}return S},d=w=>t.gx[2*w]*65536+t.gx[2*w+1];for(let w=0;w<t.gi.length;w+=3){let M=t.gi[w],b=s.get(t.gp[M]);if(b===void 0||t.gc[M]!==3&&t.gc[M]!==4)continue;let S=[0,1,2].map(I=>t.gi[w+I]);c.push(...S.map(I=>h(I,b)));for(let I=0;I<3;I++){let A=d(S[I]),L=d(S[(I+1)%3]),P=b+"|"+L+"|"+A;u.has(P)?u.delete(P):u.set(b+"|"+A+"|"+L,[S[I],S[(I+1)%3],b])}}for(let[w,M,b]of u.values()){let S=fn(t.gx[2*w]),I=Mn(t.gx[2*w+1]),A=fn(t.gx[2*M]),L=Mn(t.gx[2*M+1]),P=Math.hypot(A-S,L-I)||1,C=r.length/3;for(let[N,z,k]of[[S,I,1],[A,L,1],[A,L,-1],[S,I,-1]])r.push(N,this.g.at(N,z)-(k<0?.6:0),z),a.push(-(L-I)/P,0,(A-S)/P),o.push(b+(k<0?.5:0)),l.push(2);c.push(C,C+2,C+1,C,C+3,C+2)}let p=new Me;p.setAttribute("position",new Nt(r,3)),p.setAttribute("normal",new Nt(a,3)),p.setAttribute("aI",new Nt(o,1)),p.setAttribute("aE",new Nt(l,1)),p.setIndex(c);let v=n.length;this.td=new Float32Array(v*4);let g=this.tt=new ni(this.td,v,1,yn,_n);g.needsUpdate=!0,this.tU={uTile:ee(g)};let m="attribute float aI,aE;uniform sampler2D uTile;flat varying vec4 vS;varying float vE;varying float vSd;",x="{int i_=int(aI+.01);vec4 s_=texelFetch(uTile,ivec2(i_,0),0);vS=s_;vE=aE;float lo_=step(.25,fract(aI));vSd=1.-lo_;transformed.y+=mix(s_.r,0.,lo_);}",_=xi(new bn({transparent:!0}),{key:"tile",u:this.tU,vp:m,vb:x,fp:"flat varying vec4 vS;varying float vE,vSd;",fc:"if(vS.a<.02)discard;vec2 p=vW.xz;vec3 A=vec3(.0,.245,.088),R=vec3(.058,.082,.125);vec3 k=mix(R,A,vS.g);float edge=step(.5,vE)*step(vE,1.5),side=step(1.5,vE);k*=1.+(vn(p*.05)-.5)*.25;k=mix(k,k*2.1+vec3(.03),vS.b*.75);k=mix(k,mix(vec3(.42,.50,.62),vec3(.52,.92,.70),vS.g),edge*.85);k=mix(k,k*mix(.55,1.35,vSd),side);diffuseColor.rgb=k;diffuseColor.a=vS.a;ao0=mix(aoAt(p),1.,.55);",fe:"{vec3 gl=mix(vec3(.16,.22,.36),vec3(.02,.80,.36),vS.g);float e_=step(.5,vE);totalEmissiveRadiance+=gl*(uNight*(.30+.55*e_)+vS.b*(.10+.25*uNight+.2*e_));}"}),y=this.tileM=new me(p,_);y.receiveShadow=!0,y.castShadow=!0,y.renderOrder=2,y.frustumCulled=!1,y.customDepthMaterial=this.depth(this.tU,m.replace("flat varying vec4 vS;varying float vE;varying float vSd;",""),x.replace("vS=s_;vE=aE;","").replace("vSd=1.-lo_;",""),"tileD"),this.scene.add(y)}tileGeo(t){let e=this.b,n=this.meta.plots[t].i,s=[],r=[],a=[],o=new Map,l=[0,0,0];for(let f=0;f<e.gi.length;f+=3){let u=e.gi[f];if(e.gp[u]===n)for(let h=0;h<3;h++){let d=e.gi[f+h],p=e.gx[2*d]*65536+e.gx[2*d+1],v=o.get(p);if(v===void 0){v=s.length/3,o.set(p,v);let g=fn(e.gx[2*d]),m=Mn(e.gx[2*d+1]);s.push(g,this.g.at(g,m)+.05,m),this.g.n(g,m,l),r.push(...l)}a.push(v)}}let c=new Me;return c.setAttribute("position",new Nt(s,3)),c.setAttribute("normal",new Nt(r,3)),c.setIndex(a),c}depth(t,e,n,s){let r=new Kr({side:Ye});return r.onBeforeCompile=a=>{Object.assign(a.uniforms,Tt,t||{}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
`+e).replace("#include <begin_vertex>",`#include <begin_vertex>
`+n)},r.customProgramCacheKey=()=>s,r}houses(){let t=this.b,e=(f,u)=>{let h=t[f+"y"].length,d=new Float32Array(h*3);for(let v=0;v<h;v++)d[3*v]=fn(t[f+"x"][2*v]),d[3*v+1]=t[f+"y"][v]/100-20,d[3*v+2]=Mn(t[f+"x"][2*v+1]);let p=new Me;if(p.setAttribute("position",new Ue(d,3)),p.setAttribute("normal",new Ue(t[f+"n"],3,!0)),p.setIndex(new Ue(t[f+"i"],1)),u){let v=new Float32Array(h*2);for(let m=0;m<2*h;m++)v[m]=t.hu[m]/50;p.setAttribute("aU",new Ue(v,2)),p.setAttribute("aM",new Ue(t.hm,1)),p.setAttribute("aS",new Ue(t.hs,1));let g=new Float32Array(h);for(let m=0;m<h;m++)g[m]=t.hb[m]/100-20;p.setAttribute("aB",new Ue(g,1))}return p},n="uniform float uGrow;float gr_(float x){float t=clamp(uGrow*1.9-(x+800.)/1780.,0.,1.);float q=1.-pow(1.-t,3.);return q*(1.+.12*sin(t*3.1416)*(1.-t));}",s="attribute vec2 aU;attribute float aM,aS,aB;varying vec2 vU;flat varying float vM,vH;varying float vUp;"+n,a=xi(new bn({side:Ye}),{key:"house",vp:s,vb:"vU=aU;vM=aM;vH=aS;vUp=position.y-aB;if(uGrow<1.)transformed.y=mix(aB-1.,position.y,gr_(position.x));",fp:"varying vec2 vU;flat varying float vM,vH;varying float vUp;",fc:`int c=int(vM+.5);float s=vH;vec3 k;float r1=h21(vec2(s,1.7)),r2=h21(vec2(s,8.3));vec2 fw=fwidth(vU);float lit=0.;ao0=mix(.62,1.,smoothstep(0.,4.5,vUp));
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
     diffuseColor.rgb=k;`,fe:"{totalEmissiveRadiance+=lit*mix(vec3(1.7,.92,.36),vec3(1.6,1.15,.66),h21(vec2(vH,floor(vU.x))))*1.15;float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4)*exp(-vUp*.22);}"}),o=this.houseM=new me(e("h",1),a);o.castShadow=o.receiveShadow=!0,o.customDepthMaterial=this.depth(null,"attribute float aB;"+n,"if(uGrow<1.)transformed.y=mix(aB-1.,position.y,gr_(position.x));","houseD"),this.scene.add(o);let l=xi(new bn,{key:"fence",vp:n,vb:"if(uGrow<1.)transformed.y-=1.9*(1.-min(1.,gr_(position.x)));",fc:"diffuseColor.rgb=vec3(.80,.73,.60)*(.94+.12*vn(vW.xz*.6));ao0=.5+.5*aoAt(vW.xz);",fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4);}"}),c=this.fenceM=new me(e("w",0),l);c.castShadow=c.receiveShadow=!0,this.scene.add(c)}trees(){let t=this.b,e=t.tx.length/2,n=this.hi,s=[[],[],[]];for(let f=0;f<e;f++)s[t.tr[4*f+2]].push(f);let r=f=>{let u=[],h=[],d=[],p=[],v=(m,x)=>{let y=u.length/3;for(let w=0;w<=5;w++){let M=w/5*6.2832;for(let b of[0,x])u.push(Math.cos(M)*m*(b?.7:1),b,Math.sin(M)*m*(b?.7:1)),h.push(Math.cos(M),0,Math.sin(M)),d.push(0)}for(let w=0;w<5;w++){let M=y+2*w;p.push(M,M+1,M+2,M+1,M+3,M+2)}},g=(m,x,_,y,w,M,b,S)=>{let I=new io(1,b),A=I.attributes.position,L=new Map;for(let P=0;P<A.count;P++){let C=A.getX(P),N=A.getY(P),z=A.getZ(P),k=C.toFixed(3)+N.toFixed(3)+z.toFixed(3),O=L.get(k);if(O===void 0){O=u.length/3,L.set(k,O);let $=1+.13*Math.sin(C*5.1+S)*Math.cos(z*4.3+S*2)+.09*Math.sin(N*6+S);u.push(m+C*y*$,x+N*w*$,_+z*M*$);let V=Math.hypot(C/y,N/w,z/M);h.push(C/y/V,N/w/V,z/M/V),d.push(1)}p.push(O)}};if(f===0)v(.16,.42),g(0,.64,0,.96,.36,.96,n?1:0,1);else if(f===1)v(.12,.4),g(.06,.62,0,.84,.37,.84,n?1:0,3),n&&g(-.34,.5,.3,.5,.24,.5,0,5);else{let m=n?8:5,x=[[0,.06],[.62,.1],[.95,.24],[.88,.45],[.6,.7],[.28,.9],[0,1.02]],_=u.length/3;v(.16,.12);let y=u.length/3;for(let w=0;w<x.length;w++)for(let M=0;M<=m;M++){let b=M/m*6.2832,S=x[w][0]*(1+.08*Math.sin(M*2.4+w*1.7));u.push(Math.cos(b)*S,x[w][1],Math.sin(b)*S),h.push(Math.cos(b)*.93,.36*(w<2?-1:1),Math.sin(b)*.93),d.push(1)}for(let w=0;w<x.length-1;w++)for(let M=0;M<m;M++){let b=y+w*(m+1)+M;p.push(b,b+m+1,b+1,b+1,b+m+1,b+m+2)}}return[u,h,d,p]},a="attribute float aK;attribute vec4 iP;attribute vec2 iS;varying float vK,vY;flat varying float vSe;uniform float uTime,uWalk;uniform float uGrow;float tg_(float x){float t=clamp(uGrow*2.1-.35-(x+800.)/1780.,0.,1.);return t*t*(3.-2.*t);}",o="{float a_=iP.w*.3927,c_=cos(a_),s_=sin(a_);vec3 n_=vec3(objectNormal.x/iS.x,objectNormal.y/iS.y,objectNormal.z/iS.x);objectNormal=normalize(vec3(n_.x*c_-n_.z*s_,n_.y,n_.x*s_+n_.z*c_));}",l="{float a_=iP.w*.3927,c_=cos(a_),s_=sin(a_),g_=uGrow<1.?tg_(iP.x):1.;vec3 q_=vec3(position.x*iS.x,position.y*iS.y,position.z*iS.x)*g_;float w_=sin(uTime*1.3+iP.x*.05+iP.w)*.018*position.y*position.y*iS.y;transformed=vec3(q_.x*c_-q_.z*s_+iP.x+w_,q_.y+iP.y-.15,q_.x*s_+q_.z*c_+iP.z+w_*.6);}",c=[[".235,.285,.125",".33,.36,.19"],[".115,.225,.055",".21,.32,.085"],[".055,.135,.050",".10,.19,.065"]];this.treeMs=[],this.treeMats=[];for(let f=0;f<3;f++){let[u,h,d,p]=r(f),v=xi(new bn,{key:"tree"+f,vp:a,vn:o,vb:l+"vK=aK;vY=position.y;vSe=iP.w;",fp:"varying float vK,vY;flat varying float vSe;",fc:`float r=h21(vec2(vSe,3.1));vec3 f=mix(vec3(${c[f][0]}),vec3(${c[f][1]}),r);f*=.80+.42*smoothstep(.25,1.,vY)+.16*(vn(vW.xz*1.7+vW.y)-.5);diffuseColor.rgb=mix(vec3(.16,.10,.06),f,step(.5,vK));ao0=mix(.42,1.,smoothstep(.2,.8,vY))*mix(.75,1.,aoAt(vW.xz));`,fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.2,.85,.45)*(1.1-vY*.6);}"}),g=this.depth(null,a.replace("varying float vK,vY;flat varying float vSe;",""),l,"treeD");this.treeMats[f]=v;let m=new Map;for(let x of s[f]){let _=Math.floor((fn(t.tx[2*x])+ah)/164);(m.get(_)||m.set(_,[]).get(_)).push(x)}for(let x of m.values()){let _=new di;_.setAttribute("position",new Nt(u,3)),_.setAttribute("normal",new Nt(h,3)),_.setAttribute("aK",new Nt(d,1)),_.setIndex(p);let y=new Float32Array(x.length*4),w=new Float32Array(x.length*2),M=1e9,b=-1e9,S=1e9,I=-1e9;x.forEach((L,P)=>{let C=fn(t.tx[2*L]),N=Mn(t.tx[2*L+1]);y.set([C,this.g.at(C,N),N,t.tr[4*L+3]&15|0],4*P),y[4*P+3]=t.tr[4*L+3]/16,w[2*P]=t.tr[4*L]/20,w[2*P+1]=t.tr[4*L+1]/10,M=Math.min(M,C),b=Math.max(b,C),S=Math.min(S,N),I=Math.max(I,N)}),_.setAttribute("iP",new vn(y,4)),_.setAttribute("iS",new vn(w,2)),_.instanceCount=x.length,_.boundingSphere=new ti(new Po((M+b)/2,22,(S+I)/2),Math.hypot(b-M,I-S)/2+45);let A=new me(_,v);A.castShadow=A.receiveShadow=!0,A.customDepthMaterial=g,this.scene.add(A),this.treeMs.push(A)}}}lamps(){let t=this.b,e=t.la.length,n=new di,s=new Za(.07,.12,6.4,5,1,!0).translate(0,3.2,0),r=new Oi(1.7,.1,.1).translate(.85,6.35,0),a=new Oi(.75,.12,.3).translate(1.6,6.28,0),o=[],l=[],c=[],f=[];[[s,0],[r,0],[a,1]].forEach(([x,_])=>{let y=o.length/3;o.push(...x.attributes.position.array),l.push(...x.attributes.normal.array);for(let w=0;w<x.attributes.position.count;w++)c.push(_);for(let w of x.index.array)f.push(w+y)}),n.setAttribute("position",new Nt(o,3)),n.setAttribute("normal",new Nt(l,3)),n.setAttribute("aK",new Nt(c,1)),n.setIndex(f);let u=new Float32Array(e*4),h=new Float32Array(e*3);for(let x=0;x<e;x++){let _=fn(t.lx[2*x]),y=Mn(t.lx[2*x+1]),w=t.la[x]/255*6.28319;u.set([_,this.g.at(_,y),y,w],4*x),h.set([_+Math.cos(w)*1.6,u[4*x+1]+6.2,y+Math.sin(w)*1.6],3*x)}n.setAttribute("iP",new vn(u,4)),n.instanceCount=e;let d=xi(new bn,{key:"lamp",vp:"attribute float aK;attribute vec4 iP;varying float vK;",vn:"{float c_=cos(iP.w),s_=sin(iP.w);objectNormal=vec3(objectNormal.x*c_-objectNormal.z*s_,objectNormal.y,objectNormal.x*s_+objectNormal.z*c_);}",vb:"{float c_=cos(iP.w),s_=sin(iP.w);transformed=vec3(position.x*c_-position.z*s_+iP.x,position.y+iP.y,position.x*s_+position.z*c_+iP.z);vK=aK;}",fp:"varying float vK;",fc:"diffuseColor.rgb=mix(vec3(.23,.25,.25),vec3(.85,.82,.74),vK);",fe:"totalEmissiveRadiance+=vK*uLamp*vec3(3.,2.1,1.1);"}),p=new me(n,d);p.frustumCulled=!1,p.castShadow=!1,this.scene.add(p),this.lampM=p;let v=new Me;v.setAttribute("position",new Ue(h,3));let g=new We({transparent:!0,depthWrite:!1,blending:ta,uniforms:{uLamp:Tt.uLamp,uPx:ee(1)},vertexShader:"uniform float uPx;varying float a;void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;float s=uPx*15./-v.z;gl_PointSize=clamp(s,2.4,64.);a=min(1.,s/2.4+.25);}",fragmentShader:"uniform float uLamp;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=pow(max(0.,1.-d),2.2);gl_FragColor=vec4(vec3(1.,.74,.40)*g*uLamp*a*1.05,1.);}"}),m=this.glow=new Xa(v,g);m.frustumCulled=!1,m.renderOrder=6,this.scene.add(m)}carGeo(){let t=(l,c,f,u,h,d,p,v=1)=>{let g=new Oi(l,c,f),m=g.attributes.position;for(let x=0;x<m.count;x++)m.getY(x)>0&&(m.setX(x,m.getX(x)*v),m.setZ(x,m.getZ(x)*(v<1?.88:1)));return g.translate(u,h,d),g.computeVertexNormals(),[g,p]},e=[t(4.3,.72,1.8,0,.72,0,0),t(2.5,.62,1.62,-.15,1.36,0,1,.74),t(.08,.18,1.5,2.16,.82,0,2),t(.08,.18,1.5,-2.16,.86,0,3),t(.7,.62,1.86,1.35,.33,0,4),t(.7,.62,1.86,-1.35,.33,0,4)],n=[],s=[],r=[],a=[];for(let[l,c]of e){let f=n.length/3;n.push(...l.attributes.position.array),s.push(...l.attributes.normal.array);for(let u=0;u<l.attributes.position.count;u++)r.push(c);for(let u of l.index.array)a.push(u+f)}let o=new di;return o.setAttribute("position",new Nt(n,3)),o.setAttribute("normal",new Nt(s,3)),o.setAttribute("aK",new Nt(r,1)),o.setIndex(a),o}cars(){let t=this.b,e=t.ca.length/2,n=this.meta.routes,s=0;this.routes=n.map(x=>{let _=new Float32Array(x*2);for(let y=0;y<x;y++)_[2*y]=fn(t.rx[2*(s+y)]),_[2*y+1]=Mn(t.rx[2*(s+y)+1]);return s+=x,_});let r=this.mv=[];this.routes.forEach((x,_)=>{for(let y=0;y<(this.hi?4:3);y++)r.push({r:x,L:x.length/2-1,t:(y+.31*_)/(this.hi?4:3)%1*(x.length/2-1),v:(y%2?1:-1)*(.95+.35*((_*7+y*3)%5)/5),c:(_*3+y*5)%7})});let a=e+r.length,o=this.carGeo(),l=this.carA=new Float32Array(a*4),c=new Float32Array(a*3);for(let x=0;x<e;x++){let _=fn(t.cx[2*x]),y=Mn(t.cx[2*x+1]);l.set([_,this.g.at(_,y),y,t.ca[2*x]/255*6.28319],4*x),c.set([t.ca[2*x+1],0,0],3*x)}r.forEach((x,_)=>{c.set([x.c,1,0],3*(e+_))}),this.carN=e,this.carP=new vn(l,4),this.carP.setUsage(wo),this.carB=new vn(c,3),o.setAttribute("iP",this.carP),o.setAttribute("iB",this.carB),o.instanceCount=a;let f="attribute float aK;attribute vec4 iP;attribute vec3 iB;varying float vK;flat varying vec3 vB;",u="{float c_=cos(iP.w),s_=sin(iP.w);objectNormal=vec3(objectNormal.x*c_-objectNormal.z*s_,objectNormal.y,objectNormal.x*s_+objectNormal.z*c_);}",h="{float c_=cos(iP.w),s_=sin(iP.w);vec3 q_=position;q_.y+=q_.x*iB.z;transformed=vec3(q_.x*c_-q_.z*s_+iP.x,q_.y+iP.y,q_.x*s_+q_.z*c_+iP.z);}",d=xi(new bn,{key:"car",vp:f,vn:u,vb:h+"vK=aK;vB=iB;",fp:"varying float vK;flat varying vec3 vB;",fc:"float q=vB.x;vec3 k=q<1.5?vec3(.86):(q<2.5?vec3(.55,.56,.58):(q<3.5?vec3(.06):(q<4.5?vec3(.40,.05,.04):(q<5.5?vec3(.06,.13,.28):vec3(.62,.56,.45)))));diffuseColor.rgb=vK<.5?k:(vK<1.5?vec3(.05,.07,.09):(vK<2.5?vec3(.9):(vK<3.5?vec3(.35,.02,.02):vec3(.03))));ao0=.9;",fe:"if(vB.y>.5){if(vK>1.5&&vK<2.5)totalEmissiveRadiance+=vec3(3.,2.7,2.1)*uNight;if(vK>2.5&&vK<3.5)totalEmissiveRadiance+=vec3(2.2,.08,.04)*uNight;}{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4)*.7;}"}),p=this.carM=new me(o,d);p.frustumCulled=!1,p.castShadow=!0,p.customDepthMaterial=this.depth(null,f.replace("varying float vK;flat varying vec3 vB;",""),h,"carD"),this.scene.add(p);let v=new di;v.setAttribute("position",new Nt([2,.35,-1.1,17,.35,-4.6,17,.35,4.6,2,.35,1.1],3)),v.setIndex([0,2,1,0,3,2]),v.instanceCount=r.length,this.beam=new vn(new Float32Array(r.length*4),4),this.beam.setUsage(wo),this.beamS=new vn(new Float32Array(r.length),1),this.beamS.setUsage(wo),v.setAttribute("iP",this.beam),v.setAttribute("iZ",this.beamS);let g=new We({transparent:!0,depthWrite:!1,blending:ta,side:Ye,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{uNight:Tt.uNight},vertexShader:"attribute vec4 iP;attribute float iZ;varying vec2 q;void main(){float c=cos(iP.w),s=sin(iP.w);vec3 p=position;q=vec2((p.x-2.)/15.,p.z/(1.1+3.5*(p.x-2.)/15.));p.y+=p.x*iZ;vec3 w=vec3(p.x*c-p.z*s+iP.x,p.y+iP.y,p.x*s+p.z*c+iP.z);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:"uniform float uNight;varying vec2 q;void main(){float a=pow(1.-q.x,1.6)*(1.-q.y*q.y)*uNight*.42;gl_FragColor=vec4(vec3(1.,.93,.76)*a,1.);}"}),m=this.beamM=new me(v,g);m.frustumCulled=!1,m.renderOrder=5,this.scene.add(m),this.moveCars(0)}moveCars(t){let e=this.carA,n=this.carN;this.mv.forEach((s,r)=>{s.t+=s.v*t*8.2/6,s.t>s.L-.01&&(s.t=0),s.t<0&&(s.t=s.L-.02);let a=Math.floor(s.t),o=s.t-a,l=s.r,c=l[2*a],f=l[2*a+1],u=l[2*a+2],h=l[2*a+3],d=u-c,p=h-f,v=Math.hypot(d,p)||1;d/=v,p/=v,s.v<0&&(d=-d,p=-p);let g=c+(u-c)*o-p*1.9,m=f+(h-f)*o+d*1.9,x=this.g.at(g,m),_=(this.g.at(g+d*3,m+p*3)-this.g.at(g-d*3,m-p*3))/6,y=Math.atan2(p,d);(s.a===void 0||t===0)&&(s.a=y);let w=(y-s.a+9.42478)%6.28319-3.14159;s.a+=w*Math.min(1,t*5);let M=Math.min(s.t,s.L-s.t),b=M<1.2?-60:0,S=4*(n+r);e[S]=g,e[S+1]=x+b,e[S+2]=m,e[S+3]=s.a,this.carB.array[3*(n+r)+2]=_,this.beam.array.set([g,x+b,m,s.a],4*r),this.beamS.array[r]=_}),this.carP.needsUpdate=!0,this.carB.needsUpdate=!0,this.beam.needsUpdate=!0,this.beamS.needsUpdate=!0}labels(){let t=this.meta.plots,e=this.tid,n=e.length,s=256,r=192,a=2048,o=8,l=Math.ceil(n/o),c=document.createElement("canvas");c.width=a,c.height=l*r;let f=c.getContext("2d");f.textAlign="center",f.fillStyle="#fff",e.forEach((x,_)=>{let y=_%o*s+s/2,w=Math.floor(_/o)*r;f.font='600 108px "Lexend Variable",sans-serif',f.textBaseline="alphabetic",f.fillText(x,y,w+102),f.font='400 52px "Lexend Variable",sans-serif',t[x].a&&f.fillText(t[x].a+" m\xB2",y,w+166)});let u=new ws(c);u.anisotropy=8,u.flipY=!1,u.colorSpace=an;let h=new di;h.setAttribute("position",new Nt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,2,1,0,3,2]);let d=new Float32Array(n*4),p=new Float32Array(n*4);e.forEach((x,_)=>{let y=t[x],[w,M]=y.c,b=6,S=(this.g.at(w+b,M)-this.g.at(w-b,M))/(2*b),I=(this.g.at(w,M+b)-this.g.at(w,M-b))/(2*b);d.set([w,this.g.at(w,M),M,Math.min(11.5,y.R*1.02)],4*_),p.set([S,I,_%o,Math.floor(_/o)],4*_)}),h.setAttribute("iP",new vn(d,4)),h.setAttribute("iS",new vn(p,4)),h.instanceCount=n;let v=this.ex=e.map(x=>{let _=t[x].r,[y,w]=t[x].c,M=0,b=1,S=0;for(let A=0;A<_.length;A+=2){let L=(A+2)%_.length,P=_[L]-_[A],C=_[L+1]-_[A+1],N=Math.hypot(P,C);N>M&&(M=N,b=P/N,S=C/N)}let I=(A,L)=>{let P=1e9;for(let C=0;C<_.length;C+=2){let N=(C+2)%_.length,z=_[C]-y,k=_[C+1]-w,O=_[N]-_[C],$=_[N+1]-_[C+1],V=A*$-L*O;if(Math.abs(V)<1e-9)continue;let J=(z*$-k*O)/V,ot=(z*L-k*A)/V;J>0&&ot>=0&&ot<=1&&(P=Math.min(P,J))}return P>1e8?10:P};return[b,S,Math.min(I(b,S),I(-b,-S)),Math.min(I(-S,b),I(S,-b))]});h.setAttribute("iE",new vn(new Float32Array(v.flat()),4));let g=new We({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-20,uniforms:{uT:ee(u),uAz:Tt.uAz,uLab:Tt.uLab,uArea:Tt.uArea,uTile:this.tU.uTile,uGrid:ee(new Wt(1/o,1/l)),uNight:Tt.uNight,uSel:this.selU=ee(new Wt(-1,1)),uK:this.selK=ee(0),uUp:this.upU=ee(.35),uNear:Tt.uNear,uTall:Tt.uTall,...lh()},vertexShader:`attribute vec4 iP,iS,iE;uniform vec2 uAz,uGrid;uniform sampler2D uTile;uniform float uArea,uK,uUp,uNear,uTall;uniform vec2 uSel;varying vec2 q;varying vec2 l;flat varying vec4 st;
      void main(){st=texelFetch(uTile,ivec2(gl_InstanceID,0),0);l=position.xy;float z=iP.w*(abs(float(gl_InstanceID)-uSel.x)<.5?mix(1.,uSel.y,uK):1.);vec2 o=position.xy*vec2(z,z*.75);o.y+=z*.18*(1.-uArea);{float c_=abs(dot(uAz.yx,iE.xy)),s_=abs(uAz.y*iE.y-uAz.x*iE.x);o.y*=clamp(min(iE.z/max(c_,.001),iE.w/max(s_,.001))*.94/(.75*max(z,.01)),1.,uTall);}vec2 w=vec2(o.x*uAz.x+o.y*uAz.y,-o.x*uAz.y+o.y*uAz.x);q=(vec2(position.x,position.y)*.5+.5+iS.zw)*uGrid;
      vec3 p=vec3(iP.x+w.x,iP.y+w.x*iS.x+w.y*iS.y+st.r+uUp,iP.z+w.y);{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}`,fragmentShader:la+"uniform sampler2D uT;uniform float uLab,uArea,uNight;varying vec2 q;varying vec2 l;flat varying vec4 st;void main(){float a=texture2D(uT,q).a;a*=l.y>.14?uArea:1.;a*=uLab*smoothstep(.05,.5,st.a)*seen();if(a<.01)discard;gl_FragColor=vec4(vec3(1.),a*mix(.82,1.,st.g));}"}),m=this.labM=new me(h,g);m.frustumCulled=!1,m.renderOrder=4,m.layers.set(1),m.layers.enable(2),this.scene.add(m)}relabel(t){let e=this.meta.plots,n=this.labM.geometry,s=n.attributes.iP,r=n.attributes.iS;this.tid.forEach((a,o)=>{let[l,c]=e[a].c,f=6,u=Math.min(11.5,e[a].R*1.02),h=t&&t[a];h&&h.length>2&&(l=h[2],c=h[3],u*=h[4]),t&&(!h||h[0]<.1)&&(u=0),s.setXYZW(o,l,this.g.at(l,c),c,u);{let p=this.ex[o],v=n.attributes.iE,g=h&&h.length>2?e[a].R*h[4]:0;v.setXYZW(o,p[0],p[1],g||p[2],g||p[3]),v.needsUpdate=!0}let d=p=>Math.max(-.4,Math.min(.4,p));r.setX(o,d((this.g.at(l+f,c)-this.g.at(l-f,c))/(2*f))),r.setY(o,d((this.g.at(l,c+f)-this.g.at(l,c-f))/(2*f)))}),s.needsUpdate=r.needsUpdate=!0}drawn(t){for(let e of[this.groundM,this.slabM,this.tableMesh,this.tileM,this.houseM,this.fenceM,this.lampM,this.glow,this.carM,this.beamM,this.compG,this.farM,...this.treeMs])e&&(t||e!==this.farM)&&(e.visible=t);t&&this.farM&&(this.farM.visible=!1),this.isDrawn=t,this.dirtyShadow=!0}pickSetup(){let t=this.pickG=new pn;t.visible=!1,this.scene.add(t);let e=this.pU={uK:ee(0),uC:ee(ii("#ffffff")),uNight:Tt.uNight,uH:ee(7),uTime:Tt.uTime,uNear:Tt.uNear,...lh()};this.lineMat=new We({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-30,uniforms:e,vertexShader:"uniform float uNear;void main(){vec3 p=position;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}",fragmentShader:la+"uniform float uK;void main(){gl_FragColor=vec4(1.,1.,1.,uK*mix(.34,1.,seen()));}"}),this.curMat=new We({transparent:!0,depthWrite:!1,side:Ye,uniforms:e,vertexShader:"attribute float aT;varying float t;uniform float uH,uK,uNear;void main(){t=aT;vec3 p=position;p.y+=aT*uH*uK;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}",fragmentShader:la+"uniform float uK,uNight;varying float t;void main(){float a=pow(1.-t,2.4);vec3 c=mix(vec3(.10,.72,.38),vec3(.55,1.,.78),uNight);gl_FragColor=vec4(mix(vec3(1.),c,smoothstep(.0,.12,t)),a*uK*mix(.62,.72,uNight)*seen());}"});let n=this.dimC=document.createElement("canvas");n.width=1024,n.height=512,this.dimT=new ws(n),this.dimT.flipY=!1,this.dimT.anisotropy=8,this.dimT.colorSpace=an,this.dimMat=new We({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-10,polygonOffsetUnits:-40,uniforms:{...e,uT:ee(this.dimT),uAz:Tt.uAz},vertexShader:"attribute vec2 aD,aQ,aUV;attribute float aY;uniform vec2 uAz;uniform float uNear;varying vec2 q;void main(){float s=dot(aD,vec2(uAz.x,-uAz.y))<-.02?-1.:1.;vec2 e=aD*s,n=vec2(e.y,-e.x);vec2 w=e*aQ.x-n*aQ.y;vec3 p=vec3(position.x+w.x,position.y+aY,position.z+w.y);q=aUV;{vec4 v_=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v_;if(uNear>0.){vec4 q_=projectionMatrix*vec4(v_.xyz*(1.-min(.5,uNear/length(v_.xyz))),1.);gl_Position.z=q_.z/q_.w*gl_Position.w;}}}",fragmentShader:la+"uniform sampler2D uT;uniform float uK;varying vec2 q;void main(){vec4 t=texture2D(uT,q);if(t.a<.01)discard;gl_FragColor=vec4(t.rgb,t.a*uK*seen());}"})}pick(t){let e=this.pickG;for(let _ of[...e.children])e.remove(_),_.geometry.dispose();if(e.visible=!!t,this.selU.value.x=-1,!t)return;let n=this.meta.plots[t],s=n.r,r=s.length/2,a=this.g,o=[],l=[],c=[],f=[],u=[],h=0;for(let _=0;_<r;_++){let y=(_+1)%r;h+=s[2*_]*s[2*y+1]-s[2*y]*s[2*_+1]}let d=h>0?1:-1;for(let _=0;_<r;_++){let y=(_+1)%r,w=s[2*_],M=s[2*_+1],b=s[2*y],S=s[2*y+1],I=Math.hypot(b-w,S-M),A=Math.max(1,Math.round(I/3)),L=-(S-M)/I*d,P=(b-w)/I*d;for(let C=0;C<A;C++){let N=C/A,z=(C+1)/A,k=[[w+(b-w)*N,M+(S-M)*N],[w+(b-w)*z,M+(S-M)*z]],O=o.length/3,$=c.length/3;for(let V of k){let J=a.at(V[0],V[1]);o.push(V[0]-L*.15,J+.22,V[1]-P*.15,V[0]+L*.42,J+.22,V[1]+P*.42),c.push(V[0],J,V[1],V[0],J,V[1]),f.push(0,1)}l.push(O,O+1,O+2,O+1,O+3,O+2),u.push($,$+1,$+2,$+1,$+3,$+2)}}let p=new Me;p.setAttribute("position",new Nt(o,3)),p.setIndex(d>0?l:l.reverse()),this.lineMat.side=Ye;let v=new me(p,this.lineMat);v.renderOrder=5;let g=new Me;g.setAttribute("position",new Nt(c,3)),g.setAttribute("aT",new Nt(f,1)),g.setIndex(u);let m=new me(g,this.curMat);m.renderOrder=7,Tt.uNear.value>0?this.tid.includes(t)?(p.dispose(),g.dispose()):(e.add(v),g.dispose()):e.add(v,m);{let _=Math.min(11.5,n.R*1.02);this.selU.value.set(this.tid.indexOf(t),Math.min(1,Math.max(.6,(n.R-4.2)/(_*.84)))),this.selK=this.pU.uK}this.labM.material.uniforms.uK=this.pU.uK;let x=n.s||[];if(x.length){let _=this.dimC.getContext("2d");_.clearRect(0,0,1024,512),_.textAlign="center",_.textBaseline="middle",_.font='600 62px "Lexend Variable",sans-serif';let y=[],w=[],M=[],b=[],S=[],I=[],A=4,L=128,P=256;x.slice(0,16).forEach((z,k)=>{let O=(z[1]?"":"\u2248")+(z[1]?String(z[0]):z[0].toFixed(1)),$=k%A*P,V=Math.floor(k/A)*L;_.lineWidth=16,_.lineJoin="round",_.strokeStyle="rgba(6,40,24,.78)",_.strokeText(O,$+P/2,V+L/2+4),_.fillStyle="#fff",_.fillText(O,$+P/2,V+L/2+4);let J=Math.cos(z[4]),ot=Math.sin(z[4]),dt=-ot,qt=J,Q=z[2]+dt*2,ft=z[3]+qt*2,At=!1;for(let fe=0,Jt=r-1;fe<r;Jt=fe++){let rt=s[2*fe],lt=s[2*fe+1],gt=s[2*Jt],_t=s[2*Jt+1];lt>ft!=_t>ft&&Q<(gt-rt)*(ft-lt)/(_t-lt)+rt&&(At=!At)}At||(dt=-dt,qt=-qt);let Dt=Math.hypot(z[7]-z[5],z[8]-z[6]),pt=Math.min(3.7,Math.max(1.5,Dt*.42)),Xt=pt*.5+.75,Le=z[2]+dt*Xt,Bt=z[3]+qt*Xt,ue=y.length/3;for(let[fe,Jt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){y.push(Le,a.at(Le,Bt),Bt);let rt=1.5,lt=(a.at(Le+rt,Bt)-a.at(Le-rt,Bt))/(2*rt),gt=(a.at(Le,Bt+rt)-a.at(Le,Bt-rt))/(2*rt);w.push(J,ot),M.push(fe*pt,Jt*pt*.5),b.push(($+(fe+1)/2*P)/1024,(V+(Jt+1)/2*L)/512),S.push(.45+Math.abs(lt)*pt*.6+Math.abs(gt)*pt*.6)}I.push(ue,ue+2,ue+1,ue,ue+3,ue+2)}),this.dimT.needsUpdate=!0;let C=new Me;C.setAttribute("position",new Nt(y,3)),C.setAttribute("aD",new Nt(w,2)),C.setAttribute("aQ",new Nt(M,2)),C.setAttribute("aUV",new Nt(b,2)),C.setAttribute("aY",new Nt(S,1)),C.setIndex(I),this.dimMat.side=Ye;let N=this.dimM=new me(C,this.dimMat);N.renderOrder=8,N.frustumCulled=!1,e.add(N)}else this.dimM=null;for(let _ of e.children)_.layers.set(1),_.layers.enable(2)}compass(t){let e=this.compG||(this.compG=new pn);for(let l of[...e.children])e.remove(l),l.geometry.dispose();this.scene.add(e);let n=905,s=-20.6,r=[];for(let l=0;l<240;l++){let c=l/240*6.28319,f=(l+1)/240*6.28319;r.push(Math.cos(c)*n,s,Math.sin(c)*n,Math.cos(f)*n,s,Math.sin(f)*n)}for(let l=0;l<72;l++){let c=Is(l*5,0),f=l%18===0?0:l%3===0?26:13;f&&r.push(c[0]*n,s,c[2]*n,c[0]*(n+f),s,c[2]*(n+f))}let a=new Me;a.setAttribute("position",new Nt(r,3)),this.compL=this.compL||new Qs({transparent:!0,opacity:.3,depthWrite:!1});let o=new $a(a,this.compL);o.renderOrder=-4,e.add(o),t.forEach((l,c)=>{let f=document.createElement("canvas");f.width=f.height=128;let u=f.getContext("2d");u.font="500 "+(l.length>1?46:84)+'px "Readex Pro Variable","Lexend Variable",sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillStyle="#fff",u.fillText(l,64,70);let h=new ws(f),d=new We({transparent:!0,depthWrite:!1,uniforms:{uT:ee(h),uAz:Tt.uAz,uC:this.compC||(this.compC=ee(ii("#123")))},vertexShader:"uniform vec2 uAz;varying vec2 q;void main(){q=position.xy*.5+.5;q.y=1.-q.y;vec2 o=vec2(position.x,-position.y)*34.;vec2 w=vec2(o.x*uAz.x+o.y*uAz.y,-o.x*uAz.y+o.y*uAz.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(w.x,0.,w.y,1.);}",fragmentShader:`uniform sampler2D uT;uniform vec3 uC;varying vec2 q;void main(){float a=texture2D(uT,vec2(q.x,1.-q.y)).a;gl_FragColor=vec4(uC,a*.62);
#include <colorspace_fragment>
}`}),p=new me(new Es(2,2),d),v=Is(c*90,0);p.position.set(v[0]*(n+44),s,v[2]*(n+44)),p.frustumCulled=!1,p.renderOrder=-4,d.side=Ye,e.add(p)})}path(t,e,n,s){if(!this.pathL){this.pathL=new Xr(new Me,new Qs({color:"#e8a13a",transparent:!0,opacity:0,depthWrite:!1})),this.pathL.renderOrder=9,this.pathL.frustumCulled=!1,this.scene.add(this.pathL);let o=document.createElement("canvas");o.width=o.height=128;let l=o.getContext("2d"),c=l.createRadialGradient(64,64,6,64,64,64);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.28,"rgba(255,236,190,1)"),c.addColorStop(.34,"rgba(255,205,120,.55)"),c.addColorStop(1,"rgba(255,190,90,0)"),l.fillStyle=c,l.fillRect(0,0,128,128),this.sunS=new qa(new $r({map:new ws(o),transparent:!0,depthWrite:!1,opacity:0})),this.sunS.scale.setScalar(120),this.sunS.renderOrder=10,this.scene.add(this.sunS)}let r=[],a=620;for(let o=4;o<=21;o+=.2){let l=Wi(t,e,n,o);if(l.alt<-1)continue;let c=Is(l.az,l.alt);r.push(c[0]*a,20+c[1]*a,c[2]*a)}this.pathL.geometry.setAttribute("position",new Nt(r,3)),this.pathL.geometry.attributes.position.needsUpdate=!0}sunMark(t){if(!this.pathL)return;let e=Is(this.saz,this.alt),n=620;this.sunS.position.set(e[0]*n,20+e[1]*n,e[2]*n),this.sunS.material.opacity=this.alt>-1?t:0,this.pathL.material.opacity=t*.75}farLand(){let t=this.b.fg,e=141,n=111,s=[],r=[];for(let h=0;h<n;h++)for(let d=0;d<e;d++){let p=-1400+20*d,v=-1100+20*h;s.push(p,t[h*e+d]/10-.9,v)}let a=(h,d)=>h>-770&&h<770&&d>-250&&d<250;for(let h=0;h<n-1;h++)for(let d=0;d<e-1;d++){let p=h*e+d;r.push(p,p+e,p+1,p+1,p+e,p+e+1)}let o=new Me;o.setAttribute("position",new Nt(s,3)),o.setIndex(r),o.computeVertexNormals();let l=this.b.bd,c=l.length/2,f=xi(new bn,{key:"far",fc:"vec2 p=vW.xz;float a=vn(p*.0105),b2=vn(p*.034+7.),r=vn(p*.21);vec2 cell=floor(p/92.+vec2(vn(p*.02)*.35));float h=h21(cell);vec3 k=h<.3?vec3(.52,.27,.15):(h<.55?vec3(.60,.42,.25):(h<.75?vec3(.42,.40,.22):vec3(.66,.54,.36)));k=mix(k,vec3(.24,.27,.13),smoothstep(.52,.8,r)*.75*step(.25,h));k*=.86+.28*b2;diffuseColor.rgb=k;ao0=1.;"}),u=this.farM=new me(o,f);u.visible=!1,u.receiveShadow=!0,this.scene.add(u)}setSun(t,e,n,s){let r=Wi(t,e,n,s),a=r.alt,o=Ty(a);this.alt=a,this.saz=r.az,Is(r.az,Math.max(a,a>-3?1.2:0),this.sdir.toArray?this._d||(this._d=[0,0,0]):0);let l=this._d,c=this.night=Pf(3.5,-6,a),f=o[2],u=o[1];if(a<-3.2&&(Is(232,48,l),f=.85*Pf(-3.2,-8,a),u=ii("#9fb8ff")),this.sdir.set(...l),this.sun.color.copy(u),this.compL){let d=c>.5?"#ffffff":"#163528";this.compL.color.set(d),this.compC.value.set(d)}this.sun.intensity=f,this.hemi.color.copy(o[3]),this.hemi.groundColor.copy(o[4]),this.hemi.intensity=o[5]*1.12;let h=this.skyM.uniforms;h.uH.value.copy(o[6]),h.uT.value.copy(o[7]),h.uG.value.copy(o[8]),Is(r.az,a,l),h.uS.value.set(...l),h.uSC.value.copy(o[1]),h.uN.value=c,Tt.uNight.value=c,Tt.uWin.value=c*(s>=17||s<1?1:s<5.5?.18:.5),Tt.uLamp.value=Pf(1.5,-4.5,a),Tt.uSky.value.copy(o[7]).lerp(o[6],.5),Tt.uFogC.value.copy(o[6]),Tt.uCloud.value=a>2?1:0;{let d=Math.min(230,62/Math.max(.16,this.sdir.y)),p=Math.hypot(this.sdir.x,this.sdir.z)||1;this.tabS.value.set(-this.sdir.x/p*d,-this.sdir.z/p*d,a>0?.3:.16)}return this.r.toneMappingExposure=o[9],this.dirtyShadow=!0,r}fitShadow(t,e,n){let s=Math.min(860,Math.max(70,n*.62)),r=this.shadow,a=r.s;(!a||s>a*.98||s<a*.52)&&(a=Math.min(860,s*1.35),r.s=0);let o=a>=850;if(r.s&&!this.dirtyShadow&&!o&&Math.max(Math.abs(t-r.x),Math.abs(e-r.z))<a*.3||r.s&&o&&!this.dirtyShadow)return!1;r.s=a,r.x=o?0:t,r.z=o?0:e;let l=this.sun.shadow.camera,c=1500;l.left=-a,l.right=a,l.top=a*(o?.52:1),l.bottom=-a*(o?.52:1),l.near=10,l.far=c*2,l.updateProjectionMatrix();let f=this.g.at(r.x,r.z);if(this.sun.target.position.set(r.x,o?20:f,r.z),this.sun.position.copy(this.sun.target.position).addScaledVector(this.sdir,c),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld(),o){l.up.set(this.sdir.x*0+0,0,1);let u=new Po(1,0,0);l.up.crossVectors(this.sdir,u).normalize(),l.up.y<0&&Math.abs(l.up.z)<.1&&l.up.negate()}else l.up.set(0,1,.001);return this.sun.shadow.normalBias=o?1.1:a>200?.55:.22,this.sun.shadow.bias=o?-7e-4:-4e-4,this.r.shadowMap.needsUpdate=!0,this.dirtyShadow=!1,!0}resize(t,e,n){Tt.uPx.value=n,this.res.value.set(t*n,e*n),this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.w=t,this.h=e,this.glow.material.uniforms.uPx.value=e*n*1.1}render(){this.r.info.reset(),this.r.render(this.scene,this.cam)}};var{PI:Ls,sin:Cn,cos:Pn,min:or,max:hn,hypot:Kn,exp:Io,log:hh,abs:_i}=Math,Fn=(i,t,e)=>i<t?t:i>e?e:i,a0=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,Ay=i=>1-(1-i)**3,If=i=>(i=(i+Ls)%(2*Ls),i<0?i+Ls:i-Ls),uh=class{constructor(t,e,n){this.W=t,this.el=e,this.on=n,this.s={x:0,z:10,D:1900,a:0,p:.7,f:30},this.in={l:0,r:0,t:0,b:0},this.ins={...this.in},this.v={x:0,z:0,a:0,p:0},this.k=0,this.st=null,this.home=null,this.tw=null,this.pt=new Map,this.ray=new po,this.idle=0,this.spin=!1,this.q0=new mn,this.q1=new mn,this.p1=new G,this.m=new Te,this.bind()}limits(){let t=this.s;t.D=Fn(t.D,this.minD||46,this.maxD||3400),t.p=Fn(t.p,.16,1.5),t.x=Fn(t.x,-780,780),t.z=Fn(t.z,-270,280)}fit(t,e,n,s,r=14){let a=this.W,o=a.w,l=a.h,c=hn(160,o-this.in.l-this.in.r),f=hn(160,l-this.in.t-this.in.b),u=new dn(n,o/l,1,9e3),h=new G,d=0,p=0,v=1;for(let x of s)d+=x[0]/s.length,p+=x[2]/s.length;for(let x of s)v=hn(v,Kn(x[0]-d,x[2]-p));let g=v/Math.tan(n*Ls/360)*1.5*hn(1,l/o),m=(x,_,y)=>{let w=a.g.at(x,_);u.position.set(x+y*Pn(e)*Cn(t),w+y*Cn(e),_+y*Pn(e)*Pn(t)),u.lookAt(x,w,_),u.updateMatrixWorld(),u.updateProjectionMatrix();let M=9,b=-9,S=9,I=-9;for(let A of s)h.set(A[0],A[1],A[2]).project(u),M=or(M,h.x),b=hn(b,h.x),S=or(S,h.y),I=hn(I,h.y);return[M,b,S,I]};for(let x=0;x<r;x++){let _=m(d,p,g),y=(_[1]-_[0])*o/2/c,w=(_[3]-_[2])*l/2/f,M=(_[0]+_[1])/2,b=(_[2]+_[3])/2;g*=Fn(hn(y,w)**.9,.62,1.6);let S=g*Math.tan(n*Ls/360),I=M*S*o/l,A=b*S/hn(.35,Cn(e));d+=I*Pn(t)-A*Cn(t),p+=-I*Cn(t)-A*Pn(t)}return{x:d,z:p,D:g,a:t,p:e,f:n}}whole(t){let e=this.W.b.bd,n=e.length/2,s=[];for(let r=0;r<n;r+=6){let a=e[2*r]/39.9-820,o=e[2*r+1]/39.9-320;s.push([a,this.W.g.at(a,o)+4,o],[a,-20,o])}return this.fit(t,this.home.p,this.home.f,s,14)}setHome(){let t=this.W.b.bd,e=t.length/2,n=[];if(this.pts)for(let[c,f]of this.pts)n.push([c,this.W.g.at(c,f),f]);else for(let c=0;c<e;c+=6){let f=t[2*c]/39.9-820,u=t[2*c+1]/39.9-320;n.push([f,this.W.g.at(f,u)+4,u],[f,-20,u])}let s=this.W.w-this.in.l-this.in.r,r=this.W.h-this.in.t-this.in.b,a=s/r;this.port=a<1.02;let o=this.pts&&a>.8&&a<1.4?{r:[-.34,1.75],p:.84,f:34}:this.port?{r:[1.1,1.75],p:.84,f:36}:{r:[-.34,-.1],p:.74,f:30},l=null;for(let c=o.r[0];c<=o.r[1]+.001;c+=.055){let f=this.fit(c,o.p,o.f,n,7);f.c=f.D*(this.cost?this.cost(f):1),(!l||f.c<l.c)&&(l=f)}return this.home=this.fit(l.a,o.p,o.f,n,16),this.maxD=this.home.D*1.35,this.home}busy(){return!!this.tw}fly(t,{ms:e=1500,flat:n=!1,then:s}={}){if(this.minD&&t.D<this.minD&&(t={...t,D:this.minD}),this.away&&this.away(t,{ms:e,then:s}))return;let r={...this.s},a={...this.s,...t};a.a=r.a+If(a.a-r.a);let o=Kn(a.x-r.x,a.z-r.z),l=n?0:Fn(hh(1+o/(.9*hn(r.D,a.D)))*.55,0,.5);if(this.v={x:0,z:0,a:0,p:0},this.on.still||e<=0){Object.assign(this.s,a),this.apply(),this.on.move(),s&&s();return}this.tw={f:r,t:a,lift:l,t0:0,ms:e,then:s},this.on.wake()}stand(t,e,n,s,r=2200){this.st={x:t,z:e,e:n,a:s,p:-.03,f:64,te:n},this.kt=1,this.kms=this.on.still?0:r,this.on.wake()}leave(t=1500){this.kt=0,this.kms=this.on.still?0:t,this.on.wake()}step(t){let e=!1,n=this.s,s=this.v;for(let r in this.in){let a=this.in[r]-this.ins[r];_i(a)>.4?(this.ins[r]+=this.on.still?a:a*(1-Io(-t*9)),e=!0):this.ins[r]=this.in[r]}if(this.tw){let r=this.tw;r.t0+=t*1e3;let a=or(1,r.t0/r.ms),o=a0(a);for(let l of["x","z","a","p","f"])n[l]=r.f[l]+(r.t[l]-r.f[l])*o;n.D=Io(hh(r.f.D)+(hh(r.t.D)-hh(r.f.D))*o+r.lift*Cn(Ls*o)),e=!0,a>=1&&(this.tw=null,r.then&&r.then())}else if(!this.pt.size)if(Kn(s.x,s.z)>.4||_i(s.a)>.002||_i(s.p)>.002){n.x+=s.x*t,n.z+=s.z*t,n.a+=s.a*t,n.p+=s.p*t;let r=Io(-t*4.2);s.x*=r,s.z*=r,s.a*=r,s.p*=r,this.limits(),e=!0}else this.spin&&!this.on.still&&(n.a+=t*.035,e=!0);return this.kt!==void 0&&this.k!==this.kt&&(this.k=this.kms?Fn(this.k+(this.kt>this.k?1:-1)*t*1e3/this.kms,0,1):this.kt,e=!0,this.k===0&&(this.st=null),this.on.stand(this.k)),this.st&&_i(this.st.te-this.st.e)>.01&&(this.st.e+=(this.st.te-this.st.e)*(1-Io(-t*3.5)),e=!0),e&&this.apply(),e}apply(){let t=this.W,e=t.cam,n=this.s,s=t.g,r=s.at(n.x,n.z);if(e.aspect=t.w/t.h,this.ext){this.ext(e),this.on.move();return}e.position.set(n.x+n.D*Pn(n.p)*Cn(n.a),r+n.D*Cn(n.p),n.z+n.D*Pn(n.p)*Pn(n.a));let a=s.at(Fn(e.position.x,-800,800),Fn(e.position.z,-300,300))+5;e.position.y<a&&(e.position.y=a),e.up.set(0,1,0),e.lookAt(n.x,r,n.z);let o=n.f,l=hn(.6,n.D*.02),c=n.a;if(this.k>0&&this.st){let d=this.st,p=a0(this.k);this.p1.set(d.x,s.at(d.x,d.z)+d.e,d.z),this.q0.copy(e.quaternion),this.m.lookAt(new G(0,0,0),new G(-Cn(d.a)*Pn(d.p),Cn(d.p),-Pn(d.a)*Pn(d.p)),e.up),this.q1.setFromRotationMatrix(this.m),e.position.lerp(this.p1,Ay(p)),e.quaternion.copy(this.q0).slerp(this.q1,p),o=n.f+(d.f-n.f)*p,l=l+(.12-l)*p,c=p>.5?d.a:n.a}e.fov=o,e.near=l,e.far=9e3;let f=this.ins,u=(f.r-f.l)/2*(1-this.k),h=(f.b-f.t)/2*(1-this.k*.5);u||h?e.setViewOffset(t.w,t.h,u,h,t.w,t.h):e.clearViewOffset(),e.updateProjectionMatrix(),e.updateMatrixWorld(),Tt.uAz.value.set(Pn(c),Cn(c)),Tt.uCam.value.copy(e.position),t.skyMesh.position.copy(e.position),this.k>.55&&this.st?t.fitShadow(this.st.x,this.st.z,190):t.fitShadow(n.x,n.z,n.D),this.on.move()}rayAt(t,e){return this.ray.setFromCamera(new Wt(t/this.W.w*2-1,1-e/this.W.h*2),this.W.cam),this.ray.ray}plane(t,e,n){let s=this.rayAt(t,e),r=(n-s.origin.y)/s.direction.y;return!(r>0)||r>7e3?null:[s.origin.x+s.direction.x*r,s.origin.z+s.direction.z*r]}hit(t,e){let n=this.rayAt(t,e),s=n.origin,r=n.direction,a=this.W.g,o=f=>s.y+r.y*f-a.at(s.x+r.x*f,s.z+r.z*f),l=hn(0,r.y<0?(62-s.y)/r.y:0),c=hn(3,this.s.D*.008);o(l)<0&&(l=0);for(let f=0;f<900;f++){let u=l+c;if(o(u)<0){let h=l,d=u;for(let g=0;g<14;g++){let m=(h+d)/2;o(m)<0?d=m:h=m}let p=s.x+r.x*d,v=s.z+r.z*d;return _i(p)>812||_i(v)>312?null:[p,v]}if(l=u,s.y+r.y*l<-40)return null}return null}zoomAt(t,e,n){let s=this.s,r=this.W.g.at(s.x,s.z),a=this.plane(t,e,r);if(this.minD&&n<1&&s.D*n<this.minD){if(this.over=(this.over||1)*or(1,s.D*n/this.minD),this.over<.88&&(this.over=1,this.on.deep&&this.on.deep(t,e)))return}else this.over=1;s.D*=n,this.limits(),this.apply();let o=this.plane(t,e,r);if(a&&o){let l=Fn(1.6-s.p,.4,1);s.x+=(a[0]-o[0])*l,s.z+=(a[1]-o[1])*l,this.limits(),this.apply()}}turning(){return this.s.D>this.home.D*.62}bind(){let t=this.el,e=this.pt,n=u=>{let h=t.getBoundingClientRect();return[u.clientX-h.left,u.clientY-h.top]},s=null,r=0,a=0,o=0,l=null,c=()=>{let u=[...e.values()];if(this.v={x:0,z:0,a:0,p:0},u.length===1){let[h,d]=u[0].c,p=this.s;s={n:1,x:h,y:d,x0:h,y0:d,s:{...p},turn:u[0].b===2||u[0].sh||this.turning(),y0g:this.W.g.at(p.x,p.z),t:performance.now()},s.g=this.plane(h,d,s.y0g)}else if(u.length>1){let[h,d]=[u[0].c,u[1].c];s={n:2,d:Kn(h[0]-d[0],h[1]-d[1]),r:Math.atan2(d[1]-h[1],d[0]-h[0]),mx:(h[0]+d[0])/2,my:(h[1]+d[1])/2,mode:0,my0:(h[1]+d[1])/2,d0:Kn(h[0]-d[0],h[1]-d[1])}}};t.addEventListener("contextmenu",u=>u.preventDefault()),t.addEventListener("pointerdown",u=>{if(this.on.lock&&this.on.lock())return;try{t.setPointerCapture(u.pointerId)}catch{}let h=n(u);e.set(u.pointerId,{c:h,b:u.button,sh:u.shiftKey||u.ctrlKey}),this.spin=!1,this.idle=0,this.tw&&(this.tw=null),e.size===1?l={x:h[0],y:h[1],t:performance.now(),ok:u.button===0}:l=null,c(),this.on.touch(),this.on.wake()}),t.addEventListener("pointermove",u=>{let h=n(u),d=e.get(u.pointerId);if(!d){this.on.hover(h[0],h[1],u.pointerType);return}let p=performance.now();if(d.c=h,l&&Kn(h[0]-l.x,h[1]-l.y)>(u.pointerType==="touch"?9:5)&&(l.ok=!1),!s)return;let v=this.s;if(this.ext){if(s.n===1)this.on.look&&this.on.look(h[0]-s.x,h[1]-s.y,!0,hn(4,p-s.t)/1e3),s.t=p,s.x=h[0],s.y=h[1];else{let g=[...e.values()];if(g.length<2)return;let m=g[0].c,x=g[1].c,_=Kn(m[0]-x[0],m[1]-x[1]),y=(m[0]+x[0])/2,w=(m[1]+x[1])/2;this.on.look&&this.on.look(y-s.mx,w-s.my,!0,.016),this.on.zoom&&this.on.zoom(y,w,_/hn(1,s.d)),s.d=_,s.mx=y,s.my=w}return}if(this.st&&this.k>.5){if(s.n===1){let g=this.st,m=g.f/this.W.h*Ls/180*1.15;g.a+=(h[0]-s.x)*m,g.p=Fn(g.p+(h[1]-s.y)*m,-1.1,1),s.x=h[0],s.y=h[1],this.apply()}else{let g=[...e.values()],m=Kn(g[0].c[0]-g[1].c[0],g[0].c[1]-g[1].c[1]);this.st.f=Fn(this.st.f*s.d/m,28,80),s.d=m,this.apply()}return}if(s.n===1){let g=h[0]-s.x,m=h[1]-s.y,x=hn(8,p-s.t)/1e3;if(s.t=p,s.turn){let _=2.6/hn(360,or(this.W.w,900)),y=1.7/hn(500,this.W.h);v.a-=g*_,v.p+=m*y,this.limits(),this.v.a=this.v.a*.6-.4*g*_/x,this.v.p=this.v.p*.6+.4*m*y/x}else{let _=this.plane(h[0],h[1],s.y0g);if(_&&s.g){let y=s.g[0]-_[0],w=s.g[1]-_[1],M=Kn(y,w),b=v.D*.35;M>b&&(y*=b/M,w*=b/M),v.x+=y,v.z+=w,this.limits(),this.v.x=this.v.x*.6+.4*y/x,this.v.z=this.v.z*.6+.4*w/x}}s.x=h[0],s.y=h[1],this.apply()}else{let g=[...e.values()];if(g.length<2)return;let m=g[0].c,x=g[1].c,_=Kn(m[0]-x[0],m[1]-x[1]),y=Math.atan2(x[1]-m[1],x[0]-m[0]),w=(m[0]+x[0])/2,M=(m[1]+x[1])/2;if(s.mode||(_i(M-s.my0)>14&&_i(_-s.d0)<18&&_i(Cn(y))<.7?s.mode=2:(_i(_-s.d0)>8||_i(If(y-s.r))>.05)&&(s.mode=1)),s.mode===2)v.p+=(M-s.my)*.005,this.limits(),this.apply();else if(s.mode===1){let b=this.W.g.at(v.x,v.z),S=this.plane(s.mx,s.my,b);if(v.a+=If(y-s.r),v.D*=s.d/_,this.minD&&v.D<this.minD&&(this.over=(this.over||1)*v.D/this.minD,this.over<.88&&(this.over=1,this.on.deep&&this.on.deep(w,M)))){s.d=_;return}this.limits(),this.apply();let I=this.plane(w,M,b);if(S&&I){let A=Kn(S[0]-I[0],S[1]-I[1]),L=or(1,v.D*.5/hn(1,A));v.x+=(S[0]-I[0])*L,v.z+=(S[1]-I[1])*L,this.limits(),this.apply()}}s.mode&&(s.d=_,s.r=y),s.mx=w,s.my=M}this.on.wake()});let f=u=>{if(!e.get(u.pointerId))return;e.delete(u.pointerId);let d=performance.now();if(this.ext&&this.on.look&&!e.size&&this.on.look(0,0,!1,0,d-(s&&s.t||d)>70),e.size)c();else if(s&&s.n===1&&d-s.t>70&&(this.v={x:0,z:0,a:0,p:0}),this.st&&(this.v={x:0,z:0,a:0,p:0}),s=null,l&&l.ok&&u.type==="pointerup"&&d-l.t<420){let[p,v]=[l.x,l.y];if(d-r<310&&Kn(p-a,v-o)<34&&this.ext&&this.on.zoom)r=0,this.on.dbl(),this.on.tapZoom&&this.on.tapZoom(p,v);else if(d-r<310&&Kn(p-a,v-o)<34&&!this.st&&!this.ext){r=0,this.on.dbl();let g={...this.s},m=this.hit(p,v);m&&this.minD&&g.D*.5<this.minD*.8&&this.on.deep&&this.on.deep(p,v)||m&&this.fly({x:g.x+(m[0]-g.x)*.6,z:g.z+(m[1]-g.z)*.6,D:Fn(g.D*.5,this.minD||60,9999)},{ms:520,flat:!0})}else r=d,a=p,o=v,this.on.tap(p,v,u.pointerType)}l=null,this.on.wake()};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f),t.addEventListener("wheel",u=>{if(u.preventDefault(),this.on.lock&&this.on.lock())return;let h=n(u),d=Io(Fn(u.deltaY*(u.deltaMode===1?18:1),-240,240)*(u.ctrlKey?.008:.0014));if(this.ext){this.on.zoom&&this.on.zoom(h[0],h[1],1/d),this.on.wake();return}this.spin=!1,this.tw=null,this.st?(this.st.f=Fn(this.st.f*d,28,80),this.apply()):this.zoomAt(h[0],h[1],d),this.on.touch(),this.on.wake()},{passive:!1}),t.addEventListener("keydown",u=>{if(this.ext){this.on.key&&this.on.key(u);return}let h=this.s,d=u.key,p=h.D*.08,v=!0;this.st?d==="ArrowLeft"?this.st.a+=.12:d==="ArrowRight"?this.st.a-=.12:d==="ArrowUp"?this.st.p=or(1,this.st.p+.08):d==="ArrowDown"?this.st.p=hn(-1.1,this.st.p-.08):v=!1:d==="+"||d==="="?h.D*=.8:d==="-"?h.D*=1.25:d==="ArrowLeft"?u.shiftKey?h.a-=.12:(h.x-=Pn(h.a)*p,h.z+=Cn(h.a)*p):d==="ArrowRight"?u.shiftKey?h.a+=.12:(h.x+=Pn(h.a)*p,h.z-=Cn(h.a)*p):d==="ArrowUp"?u.shiftKey?h.p+=.08:(h.x-=Cn(h.a)*p,h.z-=Pn(h.a)*p):d==="ArrowDown"?u.shiftKey?h.p-=.08:(h.x+=Cn(h.a)*p,h.z+=Pn(h.a)*p):v=!1,v&&(u.preventDefault(),this.spin=!1,this.tw=null,this.limits(),this.apply(),this.on.wake())})}};var{hypot:lr,min:yi,max:zn,abs:Xe,sin:Ry,cos:TE,atan2:AE,PI:Cy,round:ua}=Math,ca=3.35,ha=i=>({value:i}),Lf=[[.95,.93,.88],[.9,.82,.68],[.84,.71,.52],[.86,.72,.63]],Df={f:2,s:.62,r:0,c:1,p:1,t:1};function Py(i){let t=i.r,e=t.length/2,n=0;for(let h=0;h<e;h++){let d=(h+1)%e;n+=t[2*h]*t[2*d+1]-t[2*d]*t[2*h+1]}let s=n>0?1:-1,r=[];for(let h=0;h<e;h++){let d=(h+1)%e,p=t[2*h],v=t[2*h+1],g=t[2*d],m=t[2*d+1],x=lr(g-p,m-v);if(x<.3)continue;let _=-(m-v)/x*s,y=(g-p)/x*s,w=0;for(let M of i.fr)_*M[6]+y*M[7]<-.93&&Xe((M[4]-p)*_+(M[5]-v)*y)<2.2&&(w=M[3]||12);r.push({x0:p,z0:v,x1:g,z1:m,l:x,ix:_,iz:y,st:w})}let a=i.fr.filter(h=>h[3]).sort((h,d)=>d[3]*1.2+d[0]*.2-h[3]*1.2-h[0]*.2)[0]||i.fr[0],o=-a[6],l=-a[7],c=r.filter(h=>{let d=Xe(h.ix*o+h.iz*l);return d>.93||d<.36}).sort((h,d)=>d.l-h.l)[0];if(c){let h=c.ix*o+c.iz*l;if(Xe(h)>.7)o=c.ix*Math.sign(h),l=c.iz*Math.sign(h);else{let d=-c.iz*o+c.ix*l;o=-c.iz*Math.sign(d),l=c.ix*Math.sign(d)}}let f=l,u=-o;return{E:r,F:a,ux:f,uz:u,vx:o,vz:l,o:[a[4],a[5]],P:[...Array(e).keys()].map(h=>[t[2*h],t[2*h+1]])}}var Iy=(i,t,e,n,s,r)=>{let a=0,o=1,l=e-i,c=n-t;for(let[d,p]of[[-l,i+s],[l,s-i],[-c,t+r],[c,r-t]])if(Xe(d)<1e-9)p<0&&(a=2);else{let v=p/d;d<0?a=zn(a,v):o=yi(o,v)}if(a<=o)return 0;let f=(d,p)=>lr(zn(Xe(d)-s,0),zn(Xe(p)-r,0)),u=yi(f(i,t),f(e,n)),h=l*l+c*c;for(let[d,p]of[[-s,-r],[s,-r],[s,r],[-s,r]]){let v=zn(0,yi(1,((d-i)*l+(p-t)*c)/h));u=yi(u,lr(i+l*v-d,t+c*v-p))}return u};function Ff(i,t){let e=Py(i),{ux:n,uz:s,vx:r,vz:a,o,E:l}=e,c=(P,C)=>[(P-o[0])*n+(C-o[1])*s,(P-o[0])*r+(C-o[1])*a],f=e.P.map(P=>c(P[0],P[1])),u=f.flat(),h=l.map(P=>{let C=c(P.x0,P.z0),N=c(P.x1,P.z1);return{a:C,b:N,nu:P.ix*n+P.iz*s,nv:P.ix*r+P.iz*a,s:P.st?4:3}}),d=yi(...f.map(P=>P[0])),p=zn(...f.map(P=>P[0])),v=yi(...f.map(P=>P[1])),g=zn(...f.map(P=>P[1])),m=(P,C,N,z)=>{if(!Vi(u,P,C))return!1;for(let k of h)if((P-k.a[0])*k.nu+(C-k.a[1])*k.nv-Xe(k.nu)*N/2-Xe(k.nv)*z/2<k.s-.01&&Iy(k.a[0]-P,k.a[1]-C,k.b[0]-P,k.b[1]-C,N/2,z/2)<k.s-.01)return!1;return!0},x=(P,C=.8)=>{let N=null;for(let z of[1.45,1.25,1.05,1.7,.88,2,.72,.6,2.4]){let k=Math.sqrt(P*z),O=P/k;if(!(O<7.2||k<7.2)){for(let $=v+O/2;$<=g-O/2+.01;$+=C)for(let V=d+k/2;V<=p-k/2+.01;V+=C)if(m(V,$,k,O)){let J=$*1+Xe(V-(d+p)/2)*.35+Xe(z-1.3)*5;(!N||J<N.s)&&(N={s:J,cu:V,cv:$,w:k,d:O})}}}return N},_=i.a||i.wh[0]*i.wh[1]*i.sq,y=60,w=yi(_*.52,620);if(i._mx===void 0){for(let P=0;P<8;P++){let C=(y+w)/2;x(C,1.1)?y=C:w=C}i._mx=y}y=i._mx;let M=Math.floor(y/5)*5,b=zn(80,Math.ceil(M*.42/5)*5),S=ua((b+(M-b)*t.s)/5)*5,I=x(S)||x(y);if(!I)return null;let A=t.f===3?.52:1,L=ua(S*yi(t.f,2)+(t.f===3?S*A:0)-(t.f>1?I.w*.36*3:0));return{fr:e,h:I,A:S,amin:b,amax:M,total:L,area:_,garden:zn(0,ua(_-S-(t.p?28:0))),cover:ua(S/_*100)}}var fh=class{constructor(){this.P=[],this.N=[],this.U=[],this.M=[],this.S=[],this.B=[],this.I=[],this.b=0}quad(t,e,n,s,r,a,o,l){let c=this.P.length/3;for(let d of[t,e,n,s])this.P.push(...d);for(let d=0;d<4;d++)this.N.push(...r),this.U.push(...a[d]),this.M.push(o),this.S.push(l),this.B.push(this.b);let f=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],u=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],h=[f[1]*u[2]-f[2]*u[1],f[2]*u[0]-f[0]*u[2],f[0]*u[1]-f[1]*u[0]];h[0]*r[0]+h[1]*r[1]+h[2]*r[2]>=0?this.I.push(c,c+1,c+2,c,c+2,c+3):this.I.push(c,c+2,c+1,c,c+3,c+2)}tri(t,e,n,s,r,a){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],c=[o[1]*l[2]-o[2]*l[1],o[2]*l[0]-o[0]*l[2],o[0]*l[1]-o[1]*l[0]],f=lr(...c)||1;c=c.map(p=>p/f);let u=[t,e,n],h=s;c[1]<0&&(c=c.map(p=>-p),u=[t,n,e],h=[s[0],s[2],s[1]]);let d=this.P.length/3;for(let p=0;p<3;p++)this.P.push(...u[p]),this.N.push(...c),this.U.push(...h[p]),this.M.push(r),this.S.push(a),this.B.push(this.b);this.I.push(d,d+1,d+2)}geo(){let t=new Me,e=(n,s,r)=>t.setAttribute(n,new Nt(s,r));return e("position",this.P,3),e("normal",this.N,3),e("aU",this.U,2),e("aM",this.M,1),e("aS",this.S,1),e("aB",this.B,1),t.setIndex(this.I),t}},dh=class{constructor(t){this.W=t,this.g=new pn,this.g.visible=!1,t.scene.add(this.g),this.k=1,this.yU={uH:ha(new Re),uF:ha(new Re),uO:ha(new Wt),uPool:ha(new Re),uDr:ha(new G),uIn:ha(1)},this.yM=xi(new bn({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),{key:"yard",u:this.yU,fp:"uniform vec4 uH,uF,uPool;uniform vec2 uO;uniform vec3 uDr;float bx(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}",fc:`vec2 q=vW.xz-uO;vec2 p=vec2(dot(q,uF.xy),dot(q,uF.zw));float px=length(fwidth(vW.xz))*.7+.01;
      vec3 k=vec3(.27,.40,.13);float st=sin(p.y*2.1);k*=1.+.07*smoothstep(-.2,.2,st)+(vn(vW.xz*.9)-.5)*.22+(vn(vW.xz*4.)-.5)*.10;
      float h=bx(p-uH.xy,uH.zw);float path=1.-smoothstep(-px,px,h-2.0);vec2 dq=vec2(p.x-uDr.x,p.y-uDr.z*.5);path=max(path,1.-smoothstep(-px,px,bx(dq,vec2(uDr.y,uDr.z*.5+.6))));
      float walk=1.-smoothstep(-px,px,bx(vec2(p.x-uH.x,p.y-uH.y*.5),vec2(.85,uH.y*.5+.6)));path=max(path,walk);
      vec2 til=abs(fract(vW.xz*.0+p/1.2)-.5);vec3 pv=vec3(.80,.73,.61)*(.94+.1*h21(floor(p/1.2)));pv*=1.-.13*smoothstep(.46,.49,max(til.x,til.y))*(1.-smoothstep(.15,.6,px));k=mix(k,pv,path);
      float bed=smoothstep(.0,.25,-abs(h-2.35)+.32)*(1.-path);k=mix(k,mix(vec3(.16,.30,.09),vec3(.75,.30,.38),step(.62,vn(vW.xz*3.1))),bed*.9);
      float wq=0.;if(uPool.z>0.){float d=bx(p-uPool.xy,uPool.zw);k=mix(k,vec3(.88,.83,.73),1.-smoothstep(-px,px,d-1.5));float w=1.-smoothstep(-px,px,d);wq=w;float c=vn(p*1.7+uTime*.45)+vn(p*2.9-uTime*.33);vec3 wa=mix(vec3(.05,.42,.52),vec3(.10,.60,.68),smoothstep(-2.2,.0,d));wa=mix(wa,vec3(.8,.97,1.),smoothstep(1.18,1.5,c)*.6);k=mix(k,wa,w);}
      diffuseColor.rgb=k;float sh=1.-.45*exp(-max(h,0.)*.55);ao0=mix(aoAt(vW.xz),1.,.6)*sh;`,fe:"{totalEmissiveRadiance+=wq*vec3(.03,.42,.52)*uNight*1.5;float l=exp(-max(h,0.)*.30)*uWin;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.0,.66,.34)*.8;}"})}clear(){for(let t of[...this.g.children])this.g.remove(t),t.geometry&&!t.userData.keep&&t.geometry.dispose()}show(t,e,n){let s=this.W,r=s.g,a=Ff(e,n);if(this.clear(),this.g.visible=!!a,this.pl=a,!a)return null;let{fr:o,h:l}=a,{ux:c,uz:f,vx:u,vz:h,o:d}=o,p=(rt,lt,gt)=>[d[0]+rt*c+lt*u,gt,d[1]+rt*f+lt*h],v=(rt,lt)=>{let gt=p(rt,lt,0);return r.at(gt[0],gt[2])},{cu:g,cv:m,w:x,d:_}=l,y=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([rt,lt])=>v(g+rt*x/2,m+lt*_/2)),w=yi(...y)-1,M=(y[0]+y[1])/2,b=zn(M,(M+zn(...y))/2)+.35,S=253+n.c*0,I=252,A=new fh;A.b=w,Tt.uVS.value.setRGB(...Lf[n.c]);let L=(rt,lt)=>[rt*c+lt*u,0,rt*f+lt*h],P=(rt,lt,gt,_t,Gt,kt,Kt,re,Pe="")=>{[[rt,gt,lt,gt,0,-1],[lt,gt,lt,_t,1,0],[lt,_t,rt,_t,0,1],[rt,_t,rt,gt,-1,0]].forEach(([he,ne,ie,ct,ye,Ft],Et)=>{if(Pe.includes(Et))return;let D=lr(ie-he,ct-ne),E=Kt===0&&D>1.7?zn(1,ua(D/3.6)):Kt===0?0:D;A.quad(p(he,ne,Gt),p(he,ne,kt),p(ie,ct,kt),p(ie,ct,Gt),L(ye,Ft),[[0,Gt-b],[0,kt-b],[E,kt-b],[E,Gt-b]],Kt,I)}),re!=null&&A.quad(p(rt,gt,kt),p(lt,gt,kt),p(lt,_t,kt),p(rt,_t,kt),[0,1,0],[[rt,gt],[lt,gt],[lt,_t],[rt,_t]],re,I)},C=(rt,lt,gt,_t,Gt,kt)=>{kt.includes("f")&&P(rt,lt,gt,gt+.22,Gt,Gt+.95,3,3),kt.includes("b")&&P(rt,lt,_t-.22,_t,Gt,Gt+.95,3,3),kt.includes("l")&&P(rt,rt+.22,gt,_t,Gt,Gt+.95,3,3),kt.includes("r")&&P(lt-.22,lt,gt,_t,Gt,Gt+.95,3,3)},N=(rt,lt,gt,_t,Gt)=>{rt-=.55,lt+=.55,gt-=.55,_t+=.55;let re=lt-rt,Pe=_t-gt,U=yi(re,Pe)/2,he=U*.44,ne=Gt-.12;P(rt,lt,gt,_t,ne-.16,ne,3,null);let ie=p(rt,gt,ne),ct=p(lt,gt,ne),ye=p(lt,_t,ne),Ft=p(rt,_t,ne);if(re>=Pe){let Et=p(rt+U,gt+U,ne+he),D=p(lt-U,gt+U,ne+he),E=(at,...st)=>st,q=(at,st)=>A.tri(at[0],at[1],at[2],st,1,I);q([ie,ct,D],[[0,0],[re,0],[re-U,U]]),q([ie,D,Et],[[0,0],[re-U,U],[U,U]]),q([ye,Ft,Et],[[0,0],[re,0],[re-U,U]]),q([ye,Et,D],[[0,0],[re-U,U],[U,U]]),q([ct,ye,D],[[0,0],[Pe,0],[U,U]]),q([Ft,ie,Et],[[0,0],[Pe,0],[U,U]])}else{let Et=p(rt+U,gt+U,ne+he),D=p(rt+U,_t-U,ne+he),E=(q,at)=>A.tri(q[0],q[1],q[2],at,1,I);E([ct,ye,D],[[0,0],[Pe,0],[Pe-U,U]]),E([ct,D,Et],[[0,0],[Pe-U,U],[U,U]]),E([Ft,ie,Et],[[0,0],[Pe,0],[Pe-U,U]]),E([Ft,Et,D],[[0,0],[Pe-U,U],[U,U]]),E([ie,ct,Et],[[0,0],[re,0],[U,U]]),E([ye,Ft,D],[[0,0],[re,0],[U,U]])}return ne+he},z=g-x/2,k=g+x/2,O=m-_/2,$=m+_/2,V=n.f,J=b+ca,ot=b+2*ca,dt=x*.36,qt=3,Q=n.r===0;P(z,k,O,$,w,J,0,2);let ft=g-x*.13;P(ft-1.9,ft+1.9,O-1.7,O+.02,b+2.75,b+3.05,3,3);for(let rt of[-1.65,1.65])P(ft+rt-.17,ft+rt+.17,O-1.6,O-1.26,w,b+2.75,3,null);P(ft-1.95,ft+1.95,O-1.8,O+.02,w,b+.02,3,3);{let rt=v(ft,O-2.6);for(let lt=0;lt<8&&b-.17*(lt+1)>rt+.03;lt++)P(ft-1.3,ft+1.3,O-1.8-.33*(lt+1),O-1.8-.33*lt,w,b-.17*(lt+1),3,3)}P(ft-.62,ft+.62,O-.05,O+.02,b,b+2.35,9,null);let At=(rt,lt,gt,_t,Gt,kt)=>{let Kt=gt;A.quad(p(rt,Kt,_t),p(rt,Kt,Gt),p(lt,Kt,Gt),p(lt,Kt,_t),L(0,kt),[[0,0],[0,Gt-_t],[lt-rt,Gt-_t],[lt-rt,0]],8,I)};At(ft+2.4,yi(k-.5,ft+2.4+x*.3),O-.05,b+.12,b+2.7,-1),At(g-x*.28,g+x*.28,$+.05,b+.1,b+2.75,1);let Dt=J;if(V===1)Q?Dt=N(z,k,O,$,J):(C(z,k,O,$,J,"fblr"),Dt=J+.95);else{P(z,k-dt,O,$,J,ot,0,2),P(k-dt,k,O+qt,$,J,ot,0,2,"3"),A.quad(p(k-dt,O,J),p(k-dt,O,ot),p(k-dt,O+qt,ot),p(k-dt,O+qt,J),L(1,0),[[0,ca],[0,2*ca],[1,2*ca],[1,ca]],0,I),C(k-dt,k,O,O+qt,J,"fr"),At(k-dt+.5,k-.5,O+qt-.05,J+.1,J+2.6,-1);for(let rt=0;rt<5;rt++)P(k-dt+.1,k-.05,O+.25+rt*.62,O+.37+rt*.62,J+2.75,J+2.9,9,9);if(P(k-.2,k-.05,O+.1,O+.25,J,J+2.75,9,null),P(k-dt,k,O+.08,O+.25,J+2.6,J+2.77,9,9),V===2)if(Q)Dt=N(z,k-dt,O,$,ot),Dt=zn(Dt,N(k-dt-.3,k,O+qt,$,ot-.02));else{C(z,k-dt,O,$,ot,"fbl"),C(k-dt,k,O+qt,$,ot,"fbr"),C(k-dt-.22,k-dt,O,O+qt,ot,"r"),Dt=ot+.95;let rt=[z+x*.62,O+_*.72];P(rt[0]-2,rt[0]+2,rt[1]-1.7,rt[1]+1.7,ot,ot+2.6,3,2)}else{let rt=ot+2.95,lt=z+x*.08,gt=z+x*.7,_t=O+_*.32,Gt=$-.02;C(z,k-dt,O,$,ot,"fl"),C(k-dt,k,O+qt,$,ot,"fr"),C(z,k,O,$,ot,"b"),P(lt,gt,_t,Gt,ot,rt,0,2),At(lt+.8,gt-.8,_t-.05,ot+.1,ot+2.55,-1);for(let kt=0;kt<6;kt++)P(lt,gt,_t-3.3+kt*.62,_t-3.18+kt*.62,ot+2.6,ot+2.74,9,9);for(let kt of[lt+.1,gt-.25])P(kt,kt+.15,_t-3.3,_t-3.15,ot,ot+2.6,9,null);Q?Dt=N(lt,gt,_t,Gt,rt):(C(lt,gt,_t,Gt,rt,"fblr"),Dt=rt+.95)}}let pt=new me(A.geo(),s.houseM.material);pt.castShadow=pt.receiveShadow=!0,pt.customDepthMaterial=s.houseM.customDepthMaterial,pt.frustumCulled=!1;let Xt=new pn;Xt.position.y=w,pt.position.y=-w,Xt.add(pt),this.g.add(Xt),this.hold=Xt;let Le=s.tileGeo(t),Bt=new me(Le,this.yM);Bt.receiveShadow=!0,Bt.renderOrder=1,this.g.add(Bt),this.yU.uH.value.set(g,m,x/2,_/2),this.yU.uF.value.set(c,f,u,h),this.yU.uO.value.set(d[0],d[1]),this.yU.uDr.value.set(k-1.7,1.75,m),this.pool=null;let ue=(rt,lt,gt)=>{let _t=p(rt,lt,0);return[[-gt[0],-gt[1]],[gt[0],-gt[1]],[gt[0],gt[1]],[-gt[0],gt[1]]].every(kt=>{let Kt=p(rt+kt[0],lt+kt[1],0);return Vi(e.r,Kt[0],Kt[2])})};if(n.p){let rt=null;for(let lt of[[4.2,2.1],[2.1,4.2],[3.4,1.8],[1.8,3.4]]){for(let gt=-1;gt<48;gt+=.8)for(let _t=g-34;_t<g+34;_t+=.8){if(Xe(_t-g)<x/2+lt[0]+2.6&&Xe(gt-m)<_/2+lt[1]+2.6||Xe(_t-(k-1.7))<lt[0]+2.4&&gt<m||!ue(_t,gt,[lt[0]+1.9,lt[1]+1.9]))continue;let Gt=(gt>m?0:14)+Xe(_t-g)*.4+Xe(gt-(m+_/2+lt[1]+3.2))*.6;(!rt||Gt<rt.s)&&(rt={s:Gt,u:_t,v:gt,r:lt})}if(rt)break}this.pool=rt}this.yU.uPool.value.set(...this.pool?[this.pool.u,this.pool.v,...this.pool.r]:[0,0,0,0]);let fe=new fh;fe.b=w;let Jt=o.P;for(let rt=0;rt<Jt.length;rt++){let lt=Jt[rt],gt=Jt[(rt+1)%Jt.length],_t=lr(gt[0]-lt[0],gt[1]-lt[1]),Gt=zn(1,ua(_t/3));for(let kt=0;kt<Gt;kt++){let Kt=[lt[0]+(gt[0]-lt[0])*kt/Gt,lt[1]+(gt[1]-lt[1])*kt/Gt],re=[lt[0]+(gt[0]-lt[0])*(kt+1)/Gt,lt[1]+(gt[1]-lt[1])*(kt+1)/Gt],Pe=(Kt[0]+re[0])/2-d[0],U=(Kt[1]+re[1])/2-d[1],he=Pe*c+U*f;if(Pe*u+U*h<m-_/2&&(Xe(he-(k-1.7))<2.6||Xe(he-g)<1.5))continue;let ie=(gt[1]-lt[1])/_t,ct=-(gt[0]-lt[0])/_t,ye=r.at(Kt[0],Kt[1]),Ft=r.at(re[0],re[1]),Et=.11,D=1.25;for(let E of[1,-1])fe.quad([Kt[0]+ie*Et*E,ye-.3,Kt[1]+ct*Et*E],[Kt[0]+ie*Et*E,ye+D,Kt[1]+ct*Et*E],[re[0]+ie*Et*E,Ft+D,re[1]+ct*Et*E],[re[0]+ie*Et*E,Ft-.3,re[1]+ct*Et*E],[ie*E,0,ct*E],[[0,0],[0,1],[1,1],[1,0]],3,I);fe.quad([Kt[0]+ie*Et,ye+D,Kt[1]+ct*Et],[re[0]+ie*Et,Ft+D,re[1]+ct*Et],[re[0]-ie*Et,Ft+D,re[1]-ct*Et],[Kt[0]-ie*Et,ye+D,Kt[1]-ct*Et],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],3,I)}}if(fe.P.length){let rt=new me(fe.geo(),s.houseM.material);rt.castShadow=rt.receiveShadow=!0,rt.customDepthMaterial=s.houseM.customDepthMaterial,rt.frustumCulled=!1,this.g.add(rt)}if(n.t){let rt=[[],[]],lt=+t*7919,gt=()=>(lt=lt*16807%2147483647,lt/2147483647);for(let _t=0;_t<Jt.length;_t++){let Gt=Jt[_t],kt=Jt[(_t+1)%Jt.length],Kt=lr(kt[0]-Gt[0],kt[1]-Gt[1]);for(let re=2.4;re<Kt-1.6;re+=3.3+gt()*1.4){let Pe=Gt[0]+(kt[0]-Gt[0])*re/Kt,U=Gt[1]+(kt[1]-Gt[1])*re/Kt,he=-(kt[1]-Gt[1])/Kt,ne=(kt[0]-Gt[0])/Kt;Vi(e.r,Pe+he*1.5,U+ne*1.5)||(he=-he,ne=-ne);let ie=Pe+he*1.7,ct=U+ne*1.7;if(!Vi(e.r,ie,ct))continue;let ye=(ie-d[0])*c+(ct-d[1])*f,Ft=(ie-d[0])*u+(ct-d[1])*h;if(Ft<m-_/2&&(Xe(ye-(k-1.7))<3.6||Xe(ye-g)<2.6)||Xe(ye-g)<x/2+1.9&&Xe(Ft-m)<_/2+1.9||this.pool&&Xe(ye-this.pool.u)<this.pool.r[0]+2.2&&Xe(Ft-this.pool.v)<this.pool.r[1]+2.2)continue;let Et=gt()<.55?1:0;rt[Et].push([ie,ct,Et?.95:1.75+gt()*.5,Et?4.6+gt()*1.6:3.9+gt()*1.3,gt()*16])}}[1,2].forEach((_t,Gt)=>{if(!rt[Gt].length)return;let kt=s.treeMs.find(he=>he.material===s.treeMats[_t]),Kt=new di;for(let he of["position","normal","aK"])Kt.setAttribute(he,kt.geometry.getAttribute(he));Kt.setIndex(kt.geometry.index);let re=new Float32Array(rt[Gt].length*4),Pe=new Float32Array(rt[Gt].length*2);rt[Gt].forEach((he,ne)=>{re.set([he[0],r.at(he[0],he[1]),he[1],he[4]],4*ne),Pe.set([he[2],he[3]],2*ne)}),Kt.setAttribute("iP",new vn(re,4)),Kt.setAttribute("iS",new vn(Pe,2)),Kt.instanceCount=rt[Gt].length;let U=new me(Kt,kt.material);U.castShadow=U.receiveShadow=!0,U.customDepthMaterial=kt.customDepthMaterial,U.frustumCulled=!1,this.g.add(U)})}return this.top=Dt,this.base=b,s.dirtyShadow=!0,a}hide(){this.clear(),this.g.visible=!1,this.pl=null,this.W.dirtyShadow=!0}grow(t){if(this.hold){let e=t>=1?1:(1-Math.pow(1-t,3))*(1+.1*Ry(t*Cy)*(1-t));this.hold.scale.y=zn(.001,e),this.W.dirtyShadow=!0}}};var Ly=i=>Math.round(i).toLocaleString("en-US"),Nn=Ly,Ze={ar:{dir:"rtl",other:"English",otherL:"EN",title:"\u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F \xB7 \u0627\u062E\u062A\u0631 \u0623\u0631\u0636\u0643",h1:"\u0627\u062E\u062A\u0631 \u0623\u0631\u0636\u0643 \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F",sub:"\u0645\u062C\u0633\u0651\u0645 \u062D\u064A\u0651 \u0645\u0628\u0646\u064A\u0651 \u0645\u0646 \u0627\u0644\u0645\u062E\u0637\u0637 \u0648\u0645\u0646\u0627\u0633\u064A\u0628 \u0627\u0644\u0634\u0648\u0627\u0631\u0639. \u0627\u0644\u0645\u0633 \u0623\u064A \u0642\u0637\u0639\u0629 \u062E\u0636\u0631\u0627\u0621.",load:"\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0635\u0648\u0631",go:"\u0627\u0628\u062F\u0623",ask:"\u0645\u062B\u0627\u0644: \u0632\u0627\u0648\u064A\u0629 \u062D\u0648\u0627\u0644\u064A 700 \u0645\u062A\u0631",askL:"\u0627\u0643\u062A\u0628 \u0645\u0627 \u062A\u0628\u062D\u062B \u0639\u0646\u0647",mic:"\u062A\u062D\u062F\u0651\u062B \u0628\u062F\u0644 \u0627\u0644\u0643\u062A\u0627\u0628\u0629",hear:"\u0623\u0633\u0645\u0639\u0643\u2026",micErr:"\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0647\u0646\u0627. \u0627\u0643\u062A\u0628 \u0645\u0627 \u062A\u0628\u062D\u062B \u0639\u0646\u0647.",clear:"\u0645\u0633\u062D \u0627\u0644\u0628\u062D\u062B",chips:[["s600","\u0623\u0642\u0644 \u0645\u0646 600 \u0645\xB2"],["corner","\u0632\u0627\u0648\u064A\u0629"],["park","\u0642\u0631\u064A\u0628\u0629 \u0645\u0646 \u0627\u0644\u062D\u062F\u064A\u0642\u0629"],["open","\u0625\u0637\u0644\u0627\u0644\u0629 \u0645\u0641\u062A\u0648\u062D\u0629"],["morning","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D"],["proj","\u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0633\u0643\u0646\u064A\u0629"],["villa","\u0627\u0644\u0641\u064A\u0644\u0627"]],availN:i=>i===1?"\u0642\u0637\u0639\u0629 \u0645\u062A\u0627\u062D\u0629":i===2?"\u0642\u0637\u0639\u062A\u0627\u0646 \u0645\u062A\u0627\u062D\u062A\u0627\u0646":i<=10?`${i} \u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629`:`${i} \u0642\u0637\u0639\u0629 \u0645\u062A\u0627\u062D\u0629`,matchN:i=>i===0?"\u0644\u0627 \u062A\u0648\u062C\u062F \u0642\u0637\u0639\u0629 \u0628\u0647\u0630\u0647 \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0622\u0646":i===1?"\u0642\u0637\u0639\u0629 \u0648\u0627\u062D\u062F\u0629 \u062A\u0646\u0627\u0633\u0628\u0643":i===2?"\u0642\u0637\u0639\u062A\u0627\u0646 \u062A\u0646\u0627\u0633\u0628\u0627\u0646\u0643":i<=10?`${i} \u0642\u0637\u0639 \u062A\u0646\u0627\u0633\u0628\u0643`:`${i} \u0642\u0637\u0639\u0629 \u062A\u0646\u0627\u0633\u0628\u0643`,none:"\u062C\u0631\u0651\u0628 \u0645\u0633\u0627\u062D\u0629 \u0623\u0648\u0633\u0639 \u0623\u0648 \u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0642\u0637\u0639\u0629\u060C \u0623\u0648 \u0631\u0627\u0633\u0644\u0646\u0627 \u0644\u0646\u0628\u0644\u063A\u0643 \u0639\u0646\u062F \u062A\u0648\u0641\u0651\u0631 \u0642\u0637\u0639\u0629 \u0645\u0634\u0627\u0628\u0647\u0629.",noneB:"\u0623\u0628\u0644\u063A\u0648\u0646\u064A \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",noneM:i=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0628\u062D\u062B \u0639\u0646 \u0642\u0637\u0639\u0629 \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F \u0628\u0647\u0630\u0647 \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A: ${i}`,sort:"\u0627\u0644\u062A\u0631\u062A\u064A\u0628",sorts:[["asc","\u0627\u0644\u0645\u0633\u0627\u062D\u0629: \u0627\u0644\u0623\u0635\u063A\u0631 \u0623\u0648\u0644\u0627\u064B"],["desc","\u0627\u0644\u0645\u0633\u0627\u062D\u0629: \u0627\u0644\u0623\u0643\u0628\u0631 \u0623\u0648\u0644\u0627\u064B"],["num","\u0631\u0642\u0645 \u0627\u0644\u0642\u0637\u0639\u0629"]],sortBest:"\u0627\u0644\u0623\u0646\u0633\u0628 \u0623\u0648\u0644\u0627\u064B",plot:"\u0642\u0637\u0639\u0629",A:"\u0645\u062A\u0627\u062D\u0629",R:"\u0645\u062D\u062C\u0648\u0632\u0629",m2:"\u0645\xB2",m:"\u0645",jod:"\u062F\u064A\u0646\u0627\u0631",from:i=>`\u062A\u0628\u062F\u0623 \u0645\u0646 ${i} \u062F\u064A\u0646\u0627\u0631`,fromS:i=>`\u0627\u0628\u062A\u062F\u0627\u0621\u064B \u0645\u0646 ${i} \u062F\u064A\u0646\u0627\u0631/\u0645\xB2\u060C \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0639\u0646\u062F \u0627\u0644\u062A\u0648\u0627\u0635\u0644`,onReq:"\u0627\u0644\u0633\u0639\u0631 \u0639\u0646\u062F \u0627\u0644\u062A\u0648\u0627\u0635\u0644",wa:"\u0648\u0627\u062A\u0633\u0627\u0628",call:"\u0627\u062A\u0635\u0627\u0644",route:"\u0627\u0644\u0627\u062A\u062C\u0627\u0647\u0627\u062A",share:"\u0645\u0634\u0627\u0631\u0643\u0629",save:"\u0623\u0636\u0641 \u0644\u0642\u0627\u0626\u0645\u062A\u064A",saved:"\u0641\u064A \u0642\u0627\u0626\u0645\u062A\u064A",close:"\u0625\u063A\u0644\u0627\u0642",back:"\u0631\u062C\u0648\u0639",waTop:"\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0623\u0631\u0627\u0636\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F",waPlot:(i,t,e)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u062D\u062C\u0632 / \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0627\u0644\u0642\u0637\u0639\u0629 \u0631\u0642\u0645 ${i}${t?` (${t})`:""} \u0641\u064A \u0645\u0634\u0631\u0648\u0639 \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631
${e}`,waRes:(i,t)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0627\u0644\u0642\u0637\u0639\u0629 \u0631\u0642\u0645 ${i} \u0645\u062D\u062C\u0648\u0632\u0629. \u0623\u0628\u0644\u063A\u0648\u0646\u064A \u0625\u0630\u0627 \u0623\u0635\u0628\u062D\u062A \u0645\u062A\u0627\u062D\u0629.
${t}`,resB:"\u0623\u0628\u0644\u063A\u0648\u0646\u064A \u0625\u0630\u0627 \u0623\u0635\u0628\u062D\u062A \u0645\u062A\u0627\u062D\u0629",stand:"\u0642\u0641 \u0639\u0644\u064A\u0647\u0627",standT:"\u0627\u0644\u0645\u0646\u0638\u0631 \u0645\u0646 \u0627\u0644\u0642\u0637\u0639\u0629",build:"\u0627\u0628\u0646\u0650 \u0639\u0644\u064A\u0647\u0627",buildT:"\u062A\u0635\u0648\u0651\u0631 \u0628\u064A\u062A\u0643",film:"\u0641\u064A\u062F\u064A\u0648 \u062C\u0648\u064A",filmT:i=>`\u0635\u064F\u0648\u0651\u0631 \u0641\u064A ${i}`,filmNote:"\u062D\u062F\u0648\u062F \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u0631\u0633\u0648\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u062A\u0642\u0631\u064A\u0628\u064A\u0629\u060C \u0648\u062D\u0627\u0644\u062A\u0647\u0627 \u0643\u0645\u0627 \u0643\u0627\u0646\u062A \u064A\u0648\u0645 \u0625\u0639\u062F\u0627\u062F\u0647.",shape:"\u0634\u0643\u0644 \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u0623\u0636\u0644\u0627\u0639\u0647\u0627",appr:"\u2248 \u0637\u0648\u0644 \u0645\u0642\u0627\u0633 \u0645\u0646 \u0627\u0644\u0645\u062E\u0637\u0637",street:i=>`\u0634\u0627\u0631\u0639 ${i} \u0645`,north:"\u0634\u0645\u0627\u0644",facts:"\u0645\u0627 \u064A\u0642\u0648\u0644\u0647 \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0646\u0647\u0627",D:{N:"\u0634\u0645\u0627\u0644\u064A\u0629",NE:"\u0634\u0645\u0627\u0644\u064A\u0629 \u0634\u0631\u0642\u064A\u0629",E:"\u0634\u0631\u0642\u064A\u0629",SE:"\u062C\u0646\u0648\u0628\u064A\u0629 \u0634\u0631\u0642\u064A\u0629",S:"\u062C\u0646\u0648\u0628\u064A\u0629",SW:"\u062C\u0646\u0648\u0628\u064A\u0629 \u063A\u0631\u0628\u064A\u0629",W:"\u063A\u0631\u0628\u064A\u0629",NW:"\u0634\u0645\u0627\u0644\u064A\u0629 \u063A\u0631\u0628\u064A\u0629"},DN:{N:"\u0627\u0644\u0634\u0645\u0627\u0644",NE:"\u0627\u0644\u0634\u0645\u0627\u0644 \u0627\u0644\u0634\u0631\u0642\u064A",E:"\u0627\u0644\u0634\u0631\u0642",SE:"\u0627\u0644\u062C\u0646\u0648\u0628 \u0627\u0644\u0634\u0631\u0642\u064A",S:"\u0627\u0644\u062C\u0646\u0648\u0628",SW:"\u0627\u0644\u062C\u0646\u0648\u0628 \u0627\u0644\u063A\u0631\u0628\u064A",W:"\u0627\u0644\u063A\u0631\u0628",NW:"\u0627\u0644\u0634\u0645\u0627\u0644 \u0627\u0644\u063A\u0631\u0628\u064A"},fFront:"\u0627\u0644\u0648\u0627\u062C\u0647\u0629 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0631\u0639",fFront2:"\u0648\u0627\u062C\u0647\u062A\u0627\u0646 \u0639\u0644\u0649 \u0634\u0627\u0631\u0639\u064A\u0646",fCorner:"\u0632\u0627\u0648\u064A\u0629",fCornerV:(i,t)=>`\u0632\u0627\u0648\u064A\u0629 \u0639\u0644\u0649 \u0634\u0627\u0631\u0639\u064A\u0646: ${i} \u0645 \u0648${t} \u0645`,fSun:"\u0627\u0644\u0634\u0645\u0633 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629",fSunV:(i,t)=>`\u0646\u062D\u0648 ${i} \u0633\u0627\u0639\u0627\u062A \u0641\u064A \u0627\u0644\u0634\u062A\u0627\u0621 \u0648${t} \u0641\u064A \u0627\u0644\u0635\u064A\u0641`,fWalk:"\u0627\u0644\u0645\u0634\u064A \u0625\u0644\u0649 \u0627\u0644\u062D\u062F\u064A\u0642\u0629",fWalkV:(i,t)=>i<=1?"\u0645\u0642\u0627\u0628\u0644 \u0627\u0644\u062D\u062F\u064A\u0642\u0629":`\u0646\u062D\u0648 ${i} ${i<=10?"\u062F\u0642\u0627\u0626\u0642":"\u062F\u0642\u064A\u0642\u0629"} (${t} \u0645)`,fLevel:"\u0641\u0631\u0642 \u0627\u0644\u0645\u0646\u0633\u0648\u0628 \u062F\u0627\u062E\u0644 \u0627\u0644\u0642\u0637\u0639\u0629",fLevelV:(i,t)=>`\u0646\u062D\u0648 ${i} \u0645\u060C \u062A\u0646\u062D\u062F\u0631 \u0646\u062D\u0648 ${t}`,fLevelF:"\u0634\u0628\u0647 \u0645\u0633\u062A\u0648\u064A\u0629",fView:"\u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0637\u0627\u0628\u0642 \u0627\u0644\u0623\u0648\u0644",fViewV:(i,t)=>`\u0645\u0641\u062A\u0648\u062D\u0629 \u0628\u0646\u0633\u0628\u0629 ${i}% \u062A\u0642\u0631\u064A\u0628\u0627\u064B\u060C \u0648\u0623\u0648\u0633\u0639\u0647\u0627 \u0646\u062D\u0648 ${t}`,fNb:"\u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629 \u062A\u0644\u0627\u0635\u0642\u0647\u0627",fGrp:i=>`\u0636\u0645\u0646 \u0645\u062C\u0645\u0648\u0639\u0629 ${i} \u0627\u0644\u0645\u0641\u0636\u0651\u0644\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0633\u0643\u0646\u064A\u0629`,factNote:"\u0623\u0631\u0642\u0627\u0645 \u062A\u0642\u062F\u064A\u0631\u064A\u0629 \u0645\u062D\u0633\u0648\u0628\u0629 \u0645\u0646 \u0627\u0644\u0645\u062E\u0637\u0637 \u0648\u0645\u0646\u0627\u0633\u064A\u0628 \u0627\u0644\u0634\u0648\u0627\u0631\u0639 \u0648\u0627\u0644\u0628\u064A\u0648\u062A \u0627\u0644\u0642\u0627\u0626\u0645\u0629\u060C \u062F\u0648\u0646 \u0627\u062D\u062A\u0633\u0627\u0628 \u0627\u0644\u0623\u0634\u062C\u0627\u0631.",sunBar:"\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0634\u0645\u0633 \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629",sw:"\u0627\u0644\u0634\u062A\u0627\u0621",ss:"\u0627\u0644\u0635\u064A\u0641",off:"\u0627\u0644\u062A\u0646\u0648\u064A\u0647: \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0648\u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0648\u0623\u0637\u0648\u0627\u0644 \u0627\u0644\u0623\u0636\u0644\u0627\u0639 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0647\u0646\u0627 \u0644\u0644\u062A\u0648\u0636\u064A\u062D \u0641\u0642\u0637 \u0648\u0642\u062F \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0623\u062E\u0637\u0627\u0621. \u0627\u0644\u0645\u0631\u062C\u0639 \u0627\u0644\u0631\u0633\u0645\u064A \u0627\u0644\u0648\u062D\u064A\u062F \u0644\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0648\u062F \u0647\u0648 \u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A \u0648\u0633\u0646\u062F \u0627\u0644\u062A\u0633\u062C\u064A\u0644 (\u0627\u0644\u0642\u0648\u0634\u0627\u0646) \u0648\u0645\u062E\u0637\u0637 \u0627\u0644\u0645\u0648\u0642\u0639.",naT:"\u0647\u0630\u0647 \u0627\u0644\u0642\u0637\u0639\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629",eye:["\u0645\u0646 \u0627\u0644\u0623\u0631\u0636","\u0645\u0646 \u0627\u0644\u0637\u0627\u0628\u0642 \u0627\u0644\u0623\u0648\u0644","\u0645\u0646 \u0627\u0644\u0633\u0637\u062D"],eyeH:["1.7","5","8.4"],look:"\u0627\u0633\u062D\u0628 \u0644\u062A\u0646\u0638\u0631 \u062D\u0648\u0644\u0643",turnOn:"\u062D\u0631\u0651\u0643 \u0627\u0644\u0647\u0627\u062A\u0641 \u0644\u062A\u0646\u0638\u0631",exit:"\u062E\u0631\u0648\u062C",standOn:i=>`\u0623\u0646\u062A \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629 ${i}`,standNote:"\u0627\u0644\u0628\u064A\u0648\u062A \u0627\u0644\u0645\u062D\u064A\u0637\u0629 \u062A\u0642\u0631\u064A\u0628\u064A\u0629 \u0627\u0644\u0634\u0643\u0644 \u0648\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639.",bFl:"\u0627\u0644\u0637\u0648\u0627\u0628\u0642",bSize:"\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0637\u0627\u0628\u0642",bRoof:"\u0627\u0644\u0633\u0642\u0641",bRoofs:["\u0642\u0631\u0645\u064A\u062F","\u0645\u0633\u062A\u0648\u064D"],bStone:"\u0627\u0644\u062D\u062C\u0631",stones:["\u0623\u0628\u064A\u0636","\u0643\u0631\u064A\u0645\u064A","\u0631\u0645\u0644\u064A","\u0648\u0631\u062F\u064A"],bPool:"\u0645\u0633\u0628\u062D",bTrees:"\u0623\u0634\u062C\u0627\u0631",bTotal:"\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0628\u0646\u0627\u0621",bGarden:"\u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0648\u0627\u0644\u0633\u0627\u062D\u0627\u062A",bCover:"\u0646\u0633\u0628\u0629 \u0627\u0644\u0628\u0646\u0627\u0621 \u0645\u0646 \u0627\u0644\u0623\u0631\u0636",bNote:"\u062A\u0635\u0648\u0651\u0631 \u0623\u0648\u0651\u0644\u064A \u0648\u0644\u064A\u0633 \u0645\u062E\u0637\u0637\u0627\u064B \u0647\u0646\u062F\u0633\u064A\u0627\u064B. \u0627\u0644\u0627\u0631\u062A\u062F\u0627\u062F\u0627\u062A \u0648\u0646\u0633\u0628\u0629 \u0627\u0644\u0628\u0646\u0627\u0621 \u0648\u0639\u062F\u062F \u0627\u0644\u0637\u0648\u0627\u0628\u0642 \u062A\u062D\u062F\u0651\u062F\u0647\u0627 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0646\u0638\u0651\u0645\u0629 \u0648\u0627\u0644\u0645\u0647\u0646\u062F\u0633.",bSend:"\u0623\u0631\u0633\u0644 \u0627\u0644\u062A\u0635\u0648\u0651\u0631 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",bShot:"\u0635\u0648\u0631\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u0643\u0629",bMsg:(i,t,e,n)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u062A\u0635\u0648\u0651\u0631\u062A \u0628\u064A\u062A\u0627\u064B \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629 \u0631\u0642\u0645 ${i} \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F: ${t}\u060C \u0628\u0646\u0627\u0621 \u0646\u062D\u0648 ${e} \u0645\xB2.
${n}`,bFlN:i=>i===1?"\u0637\u0627\u0628\u0642 \u0648\u0627\u062D\u062F":i===2?"\u0637\u0627\u0628\u0642\u0627\u0646":"3 \u0637\u0648\u0627\u0628\u0642",card:"\u0635\u0648\u0631\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u0643\u0629",cardT:"\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0642\u0637\u0639\u0629",cardGet:"\u062D\u0641\u0638 \u0627\u0644\u0635\u0648\u0631\u0629",cardShare:"\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0635\u0648\u0631\u0629",cardFoot:"\u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u062A\u0648\u0636\u064A\u062D\u060C \u0648\u0627\u0644\u0645\u0631\u062C\u0639 \u0647\u0648 \u0627\u0644\u0642\u0648\u0634\u0627\u0646 \u0648\u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A",list:"\u0642\u0627\u0626\u0645\u062A\u064A",listN:i=>`\u0642\u0627\u0626\u0645\u062A\u064A (${i})`,listE:"\u0623\u0636\u0641 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u062A\u064A \u062A\u0639\u062C\u0628\u0643 \u0644\u062A\u0642\u0627\u0631\u0646\u0647\u0627 \u0648\u062A\u0631\u0633\u0644\u0647\u0627 \u0628\u0631\u0633\u0627\u0644\u0629 \u0648\u0627\u062D\u062F\u0629.",listSend:"\u0623\u0631\u0633\u0644 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",listM:(i,t)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0647\u0630\u0647 \u0627\u0644\u0642\u0637\u0639 \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631:
${i}
${t}`,cmp:["\u0627\u0644\u0645\u0633\u0627\u062D\u0629","\u0627\u0644\u0633\u0639\u0631 \u064A\u0628\u062F\u0623 \u0645\u0646","\u0627\u0644\u0648\u0627\u062C\u0647\u0627\u062A","\u0627\u0644\u0634\u0627\u0631\u0639","\u0634\u0645\u0633 \u0627\u0644\u0634\u062A\u0627\u0621","\u0627\u0644\u0645\u0634\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629","\u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629"],del:"\u062D\u0630\u0641",hrs:i=>`${i} \u0633\u0627\u0639\u0627\u062A`,min:i=>i<=1?"\u0645\u0642\u0627\u0628\u0644\u0647\u0627":`${i} \u062F`,gT:"\u0623\u0631\u0627\u0636\u064D \u0645\u0641\u0636\u0651\u0644\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0633\u0643\u0646\u064A\u0629",gSub:"\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0645\u0646 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u062A\u062C\u0627\u0648\u0631\u0629 \u062A\u064F\u0634\u062A\u0631\u0649 \u0645\u0639\u0627\u064B\u060C \u0644\u062A\u0635\u0628\u062D \u0623\u0631\u0636\u0627\u064B \u0648\u0627\u062D\u062F\u0629 \u0643\u0628\u064A\u0631\u0629.",gN:["\u0623","\u0628","\u062C","\u062F","\u0647\u0640","\u0648","\u0632"],grp:"\u0645\u062C\u0645\u0648\u0639\u0629",gAv:(i,t)=>i===t?`${t} \u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629`:`${i} \u0645\u0646 ${t} \u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629`,gB:"\u0627\u0637\u0644\u0628 \u0639\u0631\u0636 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",gM:(i,t,e)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0645\u062C\u0645\u0648\u0639\u0629 ${i} \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F (\u0627\u0644\u0642\u0637\u0639 ${t}) \u0644\u0645\u0634\u0631\u0648\u0639 \u0633\u0643\u0646\u064A
${e}`,gUse:"\u062A\u0635\u0644\u062D \u0644\u0641\u0644\u0644 \u0634\u0628\u0647 \u0645\u062A\u0644\u0627\u0635\u0642\u0629\u060C \u0623\u0648 \u0641\u064A\u0644\u0627 \u0643\u0628\u064A\u0631\u0629 \u0645\u0639 \u062D\u062F\u064A\u0642\u0629 \u0648\u0645\u0633\u0628\u062D\u060C \u0623\u0648 \u0645\u062C\u0645\u0639 \u0634\u0642\u0642 \u0633\u0643\u0646\u064A\u0629.",gPrice:"\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0644\u0645\u0632\u064A\u062F \u0645\u0646 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0623\u0648 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0639\u0631\u0636 \u062E\u0627\u0635 \u0644\u0644\u0645\u062C\u0645\u0648\u0639\u0629",gTot:i=>`${i} \u0645\xB2 \u0645\u0639\u0627\u064B`,vT:"\u0641\u064A\u0644\u0627 \u0641\u0627\u062E\u0631\u0629 \u0644\u0644\u0628\u064A\u0639 \u0623\u0648 \u0627\u0644\u0625\u064A\u062C\u0627\u0631",vTag:"\u0641\u064A\u0644\u0627",vSub:"\u0627\u0644\u0642\u0637\u0639\u0629 225\u060C \u0633\u0643\u0646 \u0633\u0627\u0628\u0642 \u0644\u0644\u0633\u0641\u0627\u0631\u0629 \u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629 \u0644\u0645\u062F\u0629 4 \u0633\u0646\u0648\u0627\u062A",vSale:"\u0627\u0644\u0628\u064A\u0639",vYear:"\u0627\u0644\u0625\u064A\u062C\u0627\u0631 \u0627\u0644\u0633\u0646\u0648\u064A",vMonth:"\u0627\u0644\u0625\u064A\u062C\u0627\u0631 \u0627\u0644\u0634\u0647\u0631\u064A",vDep:"+ \u062A\u0623\u0645\u064A\u0646 \u0645\u0633\u062A\u0631\u062F",vLand:"\u0627\u0644\u0623\u0631\u0636",vBuilt:"\u0627\u0644\u0628\u0646\u0627\u0621",vRooms:(i,t)=>`${i} \u063A\u0631\u0641 \u0646\u0648\u0645\u060C ${t} \u062D\u0645\u0627\u0645\u0627\u062A`,vWa:"\u0627\u0633\u062A\u0641\u0633\u0631 \u0639\u0646 \u0627\u0644\u0641\u064A\u0644\u0627",vMsg:"\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0627\u0644\u0641\u064A\u0644\u0627 (\u0627\u0644\u0642\u0637\u0639\u0629 225) \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631",vAll:"\u0643\u0644 \u0627\u0644\u0635\u0648\u0631",vReel:"\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0641\u064A\u0644\u0627",vList:"\u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0639\u0644\u0649 \u0627\u0644\u0633\u0648\u0642 \u0627\u0644\u0645\u0641\u062A\u0648\u062D",vFeat:["\u0645\u0633\u0628\u062D \u062E\u0627\u0635 \u0648\u062D\u062F\u0627\u0626\u0642 \u0623\u0645\u0627\u0645\u064A\u0629 \u0648\u062E\u0644\u0641\u064A\u0629 \u0648\u062A\u0631\u0627\u0633\u0627\u062A \u0648\u0628\u0644\u0643\u0648\u0646\u0627\u062A \u0648\u0631\u0648\u0641","\u0648\u0627\u062C\u0647\u0627\u062A \u062D\u062C\u0631 \u0637\u0628\u064A\u0639\u064A\u060C \u0645\u0637\u0628\u062E \u0645\u062C\u0647\u0632\u060C \u062E\u0632\u0627\u0626\u0646 \u062D\u0627\u0626\u0637\u060C \u0641\u0631\u0646 \u0648\u062B\u0644\u0627\u062C\u0629 \u0648\u063A\u0633\u0627\u0644\u0629","\u062A\u062F\u0641\u0626\u0629 \u0623\u0631\u0636\u064A\u0629 \u0648\u062A\u0643\u064A\u064A\u0641\u060C \u0634\u0628\u0627\u0628\u064A\u0643 \u062F\u0628\u0644 \u062C\u0644\u0627\u0633\u060C \u0623\u0628\u0627\u062C\u0648\u0631\u0627\u062A \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629","\u063A\u0631\u0641\u0629 \u062E\u0627\u062F\u0645\u0629 \u0648\u063A\u0631\u0641\u0629 \u063A\u0633\u064A\u0644 \u0648\u0645\u062E\u0632\u0646 \u0648\u0645\u0646\u0637\u0642\u0629 \u0634\u0648\u0627\u0621 \u0648\u0643\u0631\u0627\u062C"],sun:"\u0627\u0644\u0634\u0645\u0633",days:["\u0627\u0644\u064A\u0648\u0645","\u0627\u0644\u0635\u064A\u0641","\u0627\u0644\u0634\u062A\u0627\u0621"],sunT:"\u0633\u0627\u0639\u0629 \u0627\u0644\u064A\u0648\u0645",rise:"\u0627\u0644\u0634\u0631\u0648\u0642",set:"\u0627\u0644\u063A\u0631\u0648\u0628",part:i=>i,parts:["\u0627\u0644\u0644\u064A\u0644","\u0627\u0644\u0641\u062C\u0631","\u0627\u0644\u0635\u0628\u0627\u062D","\u0627\u0644\u0636\u062D\u0649","\u0627\u0644\u0638\u0647\u0631","\u0627\u0644\u0639\u0635\u0631","\u0627\u0644\u063A\u0631\u0648\u0628","\u0627\u0644\u0645\u0633\u0627\u0621"],sunHint:"\u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0645\u0633",home:"\u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0643\u0627\u0645\u0644\u0627\u064B",north2:"\u0625\u0644\u0649 \u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u0634\u0645\u0627\u0644",menu:"\u0627\u0644\u0642\u0627\u0626\u0645\u0629",more:"\u0639\u0646 \u0627\u0644\u0645\u0634\u0631\u0648\u0639",tour:"\u0634\u0627\u0647\u062F \u0627\u0644\u062C\u0648\u0644\u0629",tourS:"\u0623\u0642\u0644 \u0645\u0646 \u062F\u0642\u064A\u0642\u0629",stop:"\u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u062C\u0648\u0644\u0629",ar:"\u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u0643",arS:"\u0628\u0627\u0644\u0648\u0627\u0642\u0639 \u0627\u0644\u0645\u0639\u0632\u0651\u0632 \u0639\u0644\u0649 \u0627\u0644\u0647\u0627\u062A\u0641",arQ:"\u0627\u0645\u0633\u062D \u0627\u0644\u0631\u0645\u0632 \u0628\u0647\u0627\u062A\u0641\u0643 \u0644\u064A\u0638\u0647\u0631 \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u0643.",arI:"\u064A\u0641\u062A\u062D \u0639\u0644\u0649 iPhone \u0641\u064A Safari\u060C \u0648\u0639\u0644\u0649 Android \u064A\u062D\u062A\u0627\u062C \u062E\u062F\u0645\u0627\u062A Google \u0644\u0644\u0648\u0627\u0642\u0639 \u0627\u0644\u0645\u0639\u0632\u0651\u0632.",arTap:"\u0627\u0644\u0645\u0633 \u0627\u0644\u0635\u0648\u0631\u0629 \u0644\u064A\u0638\u0647\u0631 \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u0643.",arGo:"\u0636\u0639\u0647 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u064A",scan:"\u0627\u0645\u0633\u062D \u0627\u0644\u0631\u0645\u0632 \u0644\u062A\u0641\u062A\u062D\u0647\u0627 \u0639\u0644\u0649 \u0647\u0627\u062A\u0641\u0643",tv:"\u0648\u0636\u0639 \u0634\u0627\u0634\u0629 \u0627\u0644\u0645\u0643\u062A\u0628",tvS:"\u0639\u0631\u0636 \u062A\u0644\u0642\u0627\u0626\u064A \u0645\u0639 \u0631\u0645\u0632 \u0644\u0643\u0644 \u0642\u0637\u0639\u0629",real:"\u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u062D\u0627\u0644\u064A",realS:"\u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0639\u0644\u0649 \u0635\u0648\u0631\u0629 \u0627\u0644\u0642\u0645\u0631 \u0627\u0644\u0635\u0646\u0627\u0639\u064A",svcT:"\u0643\u0648\u0645\u0628\u0627\u0648\u0646\u062F \u0645\u063A\u0644\u0642 \u0628\u0643\u0644 \u0627\u0644\u062E\u062F\u0645\u0627\u062A",svc:[["\u0643\u0648\u0645\u0628\u0627\u0648\u0646\u062F \u0645\u063A\u0644\u0642","\u062D\u0631\u0627\u0633\u0629 24 \u0633\u0627\u0639\u0629"],["\u0625\u0646\u062A\u0631\u0646\u062A \u0641\u0627\u064A\u0628\u0631","\u0643\u0647\u0631\u0628\u0627\u0621\u060C \u0645\u064A\u0627\u0647\u060C \u0635\u0631\u0641 \u0635\u062D\u064A"],["\u062D\u062F\u0627\u0626\u0642 \u0648\u0645\u0633\u0627\u062D\u0627\u062A \u062E\u0636\u0631\u0627\u0621","\u0625\u0633\u0637\u0628\u0644 \u062E\u064A\u0648\u0644\u060C \u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u064A\u0648\u063A\u0627"],["\u0642\u0631\u0628 \u0627\u0644\u0645\u062F\u0627\u0631\u0633","ICS \u0648\u0627\u0644\u0634\u0648\u064A\u0641\u0627\u062A \u0648\u0627\u0644\u062C\u0627\u0645\u0639\u0627\u062A"],["15 \u062F\u0642\u064A\u0642\u0629 \u0625\u0644\u0649 \u0643\u0627\u0631\u064A\u062F\u0648\u0631 \u0639\u0628\u062F\u0648\u0646","25 \u062F\u0642\u064A\u0642\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0637\u0627\u0631"],["\u062E\u062F\u0645\u0627\u062A \u0642\u0631\u064A\u0628\u0629","\u0645\u0633\u062C\u062F\u060C \u0635\u064A\u062F\u0644\u064A\u0629\u060C \u0633\u0648\u0628\u0631\u0645\u0627\u0631\u0643\u062A"]],near:"\u0627\u0644\u0645\u0633\u0627\u0641\u0627\u062A \u0645\u0646 \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F",nearL:[["\u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u062F\u0648\u0644\u064A\u0629 (ICS)","5\u201310 \u062F"],["\u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629 \u0627\u0644\u0623\u0631\u062F\u0646\u064A\u0629","10 \u062F"],["\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u0634\u0648\u064A\u0641\u0627\u062A","10\u201315 \u062F"],["\u0643\u0627\u0631\u064A\u062F\u0648\u0631 \u0639\u0628\u062F\u0648\u0646","15 \u062F"],["\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0628\u062A\u0631\u0627 \u0648\u0627\u0644\u0632\u064A\u062A\u0648\u0646\u0629","15\u201320 \u062F"],["\u0645\u0637\u0627\u0631 \u0627\u0644\u0645\u0644\u0643\u0629 \u0639\u0644\u064A\u0627\u0621","25 \u062F"]],contact:"\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627",loc:"\u0646\u0627\u0639\u0648\u0631\u060C \u0639\u0645\u0651\u0627\u0646",how:"\u0643\u064A\u0641 \u0628\u064F\u0646\u064A \u0627\u0644\u0645\u062C\u0633\u0651\u0645",howT:"\u062D\u062F\u0648\u062F \u0627\u0644\u0642\u0637\u0639 \u0648\u0627\u0644\u0634\u0648\u0627\u0631\u0639 \u0645\u0646 \u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A\u060C \u0648\u0627\u0631\u062A\u0641\u0627\u0639\u0627\u062A \u0627\u0644\u0623\u0631\u0636 \u0645\u0646 \u0645\u0646\u0627\u0633\u064A\u0628 \u0627\u0644\u0634\u0648\u0627\u0631\u0639 \u0627\u0644\u0645\u0643\u062A\u0648\u0628\u0629 \u0639\u0644\u064A\u0647 \u0648\u0645\u0646 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0631\u062A\u0641\u0627\u0639 \u0639\u0627\u0645\u0629\u060C \u0648\u0627\u0644\u0634\u0645\u0633 \u0645\u062D\u0633\u0648\u0628\u0629 \u0644\u0645\u0648\u0642\u0639 \u0646\u0627\u0639\u0648\u0631 \u0641\u064A \u0643\u0644 \u0633\u0627\u0639\u0629. \u0623\u0634\u0643\u0627\u0644 \u0627\u0644\u0628\u064A\u0648\u062A \u0648\u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0623\u0634\u062C\u0627\u0631 \u062A\u0642\u0631\u064A\u0628\u064A\u0629 \u0645\u0646 \u0635\u0648\u0631\u0629 \u062C\u0648\u064A\u0629\u060C \u0648\u0642\u062F \u064A\u0643\u0648\u0646 \u0628\u0639\u0636\u0647\u0627 \u062A\u063A\u064A\u0651\u0631. \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639: Terrain Tiles \u0648SRTM \u0628\u0625\u0630\u0646 \u0645\u0646 \u0647\u064A\u0626\u0629 \u0627\u0644\u0645\u0633\u062D \u0627\u0644\u062C\u064A\u0648\u0644\u0648\u062C\u064A \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A\u0629 (USGS).",copied:"\u0646\u064F\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637",err:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u062C\u0633\u0651\u0645. \u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.",retry:"\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629",nogl:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u0639\u0631\u0636 \u0627\u0644\u0645\u062C\u0633\u0651\u0645. \u0627\u0641\u062A\u062D \u0627\u0644\u0635\u0641\u062D\u0629 \u0641\u064A Chrome \u0623\u0648 Safari\u060C \u0623\u0648 \u0627\u0633\u062A\u0639\u0645\u0644 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u062D\u0627\u0644\u064A.",noFind:i=>`\u0627\u0644\u0642\u0637\u0639\u0629 ${i} \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0636\u0629 \u0644\u0644\u0628\u064A\u0639`,shareT:i=>`\u0627\u0644\u0642\u0637\u0639\u0629 ${i} \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631\u060C \u0639\u0645\u0651\u0627\u0646`,shareAll:"\u0623\u0631\u0627\u0636\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631\u060C \u0639\u0645\u0651\u0627\u0646",tags:{corner:"\u0632\u0627\u0648\u064A\u0629",park:"\u0642\u0631\u064A\u0628\u0629 \u0645\u0646 \u0627\u0644\u062D\u062F\u064A\u0642\u0629",open:"\u0625\u0637\u0644\u0627\u0644\u0629 \u0645\u0641\u062A\u0648\u062D\u0629",morning:"\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D",evening:"\u0634\u0645\u0633 \u0627\u0644\u0639\u0635\u0631",wide:i=>`\u0634\u0627\u0631\u0639 ${i} \u0645`,flat:"\u0634\u0628\u0647 \u0645\u0633\u062A\u0648\u064A\u0629",two:"\u0639\u0644\u0649 \u0634\u0627\u0631\u0639\u064A\u0646",proj:i=>`\u0645\u062C\u0645\u0648\u0639\u0629 ${i}`,film:"\u0641\u064A\u062F\u064A\u0648 \u062C\u0648\u064A",big:"\u0645\u0633\u0627\u062D\u0629 \u0643\u0628\u064A\u0631\u0629",reg:"\u0634\u0643\u0644 \u0645\u0646\u062A\u0638\u0645"},cap:["\u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F\u060C \u0646\u0627\u0639\u0648\u0631","\u0643\u0648\u0645\u0628\u0627\u0648\u0646\u062F \u0645\u063A\u0644\u0642 \u0628\u062D\u0631\u0627\u0633\u0629 24 \u0633\u0627\u0639\u0629","\u062D\u062F\u0627\u0626\u0642 \u0648\u0645\u0633\u0627\u062D\u0627\u062A \u062E\u0636\u0631\u0627\u0621 \u0628\u064A\u0646 \u0627\u0644\u0628\u064A\u0648\u062A","\u0641\u064A\u0644\u0627 \u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0628\u064A\u0639 \u0623\u0648 \u0627\u0644\u0625\u064A\u062C\u0627\u0631","\u0627\u062E\u062A\u0631 \u0642\u0637\u0639\u062A\u0643\u060C \u0643\u0644 \u0642\u0637\u0639\u0629 \u062E\u0636\u0631\u0627\u0621 \u0645\u062A\u0627\u062D\u0629","\u0642\u0641 \u0639\u0644\u064A\u0647\u0627 \u0648\u0627\u0646\u0638\u0631 \u062D\u0648\u0644\u0643","\u0643\u0627\u0631\u064A\u062F\u0648\u0631 \u0639\u0628\u062F\u0648\u0646 \u0639\u0644\u0649 \u0628\u0639\u062F 15 \u062F\u0642\u064A\u0642\u0629"],park:"\u0627\u0644\u062D\u062F\u064A\u0642\u0629",parkS:"\u0646\u062D\u0648 10,700 \u0645\xB2 \u0648\u0645\u0644\u0639\u0628"},en:{dir:"ltr",other:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",otherL:"\u0639",title:"GreenLand \xB7 Pick your plot",h1:"Pick your plot at GreenLand",sub:"A living model built from the land plan and its street levels. Tap any green plot.",load:"Getting the pictures ready",go:"Start",ask:"Example: corner, about 700 m\xB2",askL:"Describe what you want",mic:"Speak instead of typing",hear:"Listening\u2026",micErr:"The microphone is not available here. Type what you want.",clear:"Clear search",chips:[["s600","Under 600 m\xB2"],["corner","Corner"],["park","Near the park"],["open","Open view"],["morning","Morning sun"],["proj","For projects"],["villa","The villa"]],availN:i=>`${i} plot${i===1?"":"s"} available`,matchN:i=>i===0?"No plot matches this right now":`${i} plot${i===1?" matches":"s match"}`,none:"Try a wider size or type a plot number, or message us and we will tell you when a similar plot opens.",noneB:"Tell me on WhatsApp",noneM:i=>`Hello, I'm looking for a GreenLand plot like this: ${i}`,sort:"Sort",sorts:[["asc","Size: smallest first"],["desc","Size: largest first"],["num","Plot number"]],sortBest:"Best match first",plot:"Plot",A:"Available",R:"Reserved",m2:"m\xB2",m:"m",jod:"JOD",from:i=>`From ${i} JOD`,fromS:i=>`From ${i} JOD/m\xB2. Final price on request`,onReq:"Price on request",wa:"WhatsApp",call:"Call",route:"Directions",share:"Share",save:"Add to my list",saved:"In my list",close:"Close",back:"Back",waTop:"Hello, I would like to ask about GreenLand plots",waPlot:(i,t,e)=>`Hello, I'd like to book / ask about plot ${i}${t?` (${t})`:""} at GreenLand, Naour
${e}`,waRes:(i,t)=>`Hello, plot ${i} is reserved. Please tell me if it becomes available.
${t}`,resB:"Tell me if it opens",stand:"Stand on it",standT:"The view from the plot",build:"Build on it",buildT:"Imagine your house",film:"Aerial video",filmT:i=>`Filmed on ${i}`,filmNote:"Plot outlines drawn on the video are approximate, with statuses as of the day it was made.",shape:"Shape and sides",appr:"\u2248 length measured on the plan",street:i=>`${i} m street`,north:"North",facts:"What the model says about it",D:{N:"North",NE:"North-east",E:"East",SE:"South-east",S:"South",SW:"South-west",W:"West",NW:"North-west"},DN:{N:"the north",NE:"the north-east",E:"the east",SE:"the south-east",S:"the south",SW:"the south-west",W:"the west",NW:"the north-west"},fFront:"Street front",fFront2:"Fronts on two streets",fCorner:"Corner",fCornerV:(i,t)=>`Corner of two streets: ${i} m and ${t} m`,fSun:"Direct sun",fSunV:(i,t)=>`About ${i} hours in winter and ${t} in summer`,fWalk:"Walk to the park",fWalkV:(i,t)=>i<=1?"Across from the park":`About ${i} min (${t} m)`,fLevel:"Level change inside the plot",fLevelV:(i,t)=>`About ${i} m, falling towards ${t}`,fLevelF:"Almost level",fView:"View from the first floor",fViewV:(i,t)=>`About ${i}% open, widest towards ${t}`,fNb:"Available plots next to it",fGrp:i=>`Part of group ${i}, preferred for residential projects`,factNote:"Estimates worked out from the plan, the street levels and the houses standing today, trees not counted.",sunBar:"Hours of sun on the plot",sw:"Winter",ss:"Summer",off:"Disclaimer: the map, areas and side lengths shown here are for illustration only and may contain errors. The only official references for areas and boundaries are the land plan, the title deed (Qoushan) and the site plan.",naT:"This plot is not available",eye:["Ground","First floor","Roof"],eyeH:["1.7","5","8.4"],look:"Drag to look around",turnOn:"Move your phone to look",exit:"Leave",standOn:i=>`You are on plot ${i}`,standNote:"Nearby houses are approximate in shape and height.",bFl:"Floors",bSize:"Floor area",bRoof:"Roof",bRoofs:["Tiled","Flat"],bStone:"Stone",stones:["White","Cream","Sand","Rose"],bPool:"Pool",bTrees:"Trees",bTotal:"Total built",bGarden:"Garden and yards",bCover:"Share of the land built",bNote:"A first idea, not an engineering drawing. Setbacks, built share and number of floors are set by the planning authority and your engineer.",bSend:"Send this idea on WhatsApp",bShot:"Picture to share",bMsg:(i,t,e,n)=>`Hello, I imagined a house on plot ${i} at GreenLand: ${t}, about ${e} m\xB2 built.
${n}`,bFlN:i=>i===1?"one floor":`${i} floors`,card:"Picture to share",cardT:"Plot card",cardGet:"Save picture",cardShare:"Send picture",cardFoot:"Areas are for illustration. The title deed and land plan are the reference",list:"My list",listN:i=>`My list (${i})`,listE:"Add the plots you like to compare them and send them in one message.",listSend:"Send the list on WhatsApp",listM:(i,t)=>`Hello, I'd like to ask about these plots at GreenLand, Naour:
${i}
${t}`,cmp:["Area","Price from","Fronts","Street","Winter sun","Walk to park","View"],del:"Remove",hrs:i=>`${i} h`,min:i=>i<=1?"Across":`${i} min`,gT:"Preferred for residential projects",gSub:"Groups of neighbouring plots sold together as one large piece of land.",gN:["A","B","C","D","E","F","G"],grp:"Group",gAv:(i,t)=>i===t?`${t} plots available`:`${i} of ${t} plots available`,gB:"Request a group offer",gM:(i,t,e)=>`Hello, I'd like to ask about group ${i} at GreenLand (plots ${t}) for a residential project
${e}`,gUse:"Suits semi-detached villas, one large villa with a garden and pool, or an apartment complex.",gPrice:"Contact us for more information or a group offer",gTot:i=>`${i} m\xB2 together`,vT:"Luxury villa for sale or rent",vTag:"Villa",vSub:"Plot 225, former French Embassy residence for 4 years",vSale:"Sale",vYear:"Yearly rent",vMonth:"Monthly rent",vDep:"+ refundable deposit",vLand:"Land",vBuilt:"Built",vRooms:(i,t)=>`${i} bedrooms, ${t} bathrooms`,vWa:"Ask about the villa",vMsg:"Hello, I'd like to ask about the villa (plot 225) at GreenLand, Naour",vAll:"All photos",vReel:"Villa video",vList:"Listing on OpenSooq",vFeat:["Private pool, front and rear gardens, terraces, balconies and roof","Natural stone fronts, fitted kitchen, built-in wardrobes, oven, fridge and washer","Underfloor heating and A/C, double glazing, electric shutters","Maid's room, laundry, storage, BBQ area and garage"],sun:"Sun",days:["Today","Summer","Winter"],sunT:"Hour of the day",rise:"Sunrise",set:"Sunset",part:i=>i,parts:["Night","Dawn","Morning","Late morning","Midday","Afternoon","Sunset","Evening"],sunHint:"Drag the sun",home:"Whole project",north2:"Turn to north",menu:"Menu",more:"About",tour:"Watch the tour",tourS:"Under a minute",stop:"Stop the tour",ar:"The model on your table",arS:"Augmented reality on your phone",arQ:"Scan with your phone to see the model on your table.",arI:"Opens on iPhone in Safari. On Android it needs Google Play Services for AR.",arTap:"Tap the picture to see the model on your table.",arGo:"Put it on my table",scan:"Scan to open it on your phone",tv:"Office screen mode",tvS:"Runs by itself, with a code for every plot",real:"The current site",realS:"The map on a satellite picture",svcT:"A gated compound with every service",svc:[["Gated compound","24/7 security"],["Fibre internet","Electricity, water, sewage"],["Parks and green spaces","Horse stable, yoga studio"],["Near schools","ICS, Choueifat and universities"],["15 min to Abdoun Corridor","25 min to the airport"],["Services nearby","Mosque, pharmacy, supermarket"]],near:"Distances from GreenLand",nearL:[["ICS International School","5\u201310 min"],["German Jordanian University","10 min"],["Choueifat School","10\u201315 min"],["Abdoun Corridor","15 min"],["Petra and Al-Zaytoonah Univ.","15\u201320 min"],["Queen Alia Airport","25 min"]],contact:"Contact us",loc:"Naour, Amman",how:"How the model was made",howT:"Plot and street outlines come from the land plan, ground heights from the street levels written on it and public elevation data, and the sun is worked out for Naour at every hour. House shapes and tree positions are approximate, from an aerial picture, and some may have changed. Elevation data: Terrain Tiles, SRTM courtesy of the U.S. Geological Survey.",copied:"Link copied",err:"The model did not load. Check your connection and try again.",retry:"Try again",nogl:"This browser cannot show the model. Open the page in Chrome or Safari, or use the current site.",noFind:i=>`Plot ${i} is not for sale`,shareT:i=>`Plot ${i} at GreenLand - Naour, Amman`,shareAll:"GreenLand plots - Naour, Amman",tags:{corner:"Corner",park:"Near the park",open:"Open view",morning:"Morning sun",evening:"Afternoon sun",wide:i=>`${i} m street`,flat:"Almost level",two:"Two streets",proj:i=>`Group ${i}`,film:"Aerial video",big:"Large",reg:"Regular shape"},cap:["GreenLand, Naour","A gated compound with 24/7 security","Parks and green spaces between the houses","A finished villa for sale or rent","Pick your plot: every green one is available","Stand on it and look around","Abdoun Corridor is 15 minutes away"],park:"The park",parkS:"About 10,700 m\xB2 and a pitch"}};var Dy=i=>i.toLowerCase().replace(/[\u0660-\u0669]/g,t=>t.charCodeAt(0)-1632).replace(/[\u06f0-\u06f9]/g,t=>t.charCodeAt(0)-1776).replace(/[\u064b-\u0652\u0640]/g,"").replace(/[أإآٱ]/g,"\u0627").replace(/ة/g,"\u0647").replace(/ى/g,"\u064A").replace(/ؤ/g,"\u0648").replace(/ئ/g,"\u064A").replace(/٬/g,",").replace(/(\d)[,٫](?=\d{3}(\D|$))/g,"$1").replace(/\s+/g," ").trim(),o0=(i,...t)=>t.some(e=>i.includes(e)),Fy=[[/^(ثلاث|تلات|تلت|ثلث)ما?يه$/,300],[/^ا?ربعما?يه$/,400],[/^خمسما?يه$/,500],[/^ستما?يه$/,600],[/^سبعما?يه$/,700],[/^[ثت]ما?ني?ما?يه$/,800],[/^تسعما?يه$/,900],[/^ما?يت(ين|ان)$/,200],[/^ما?يه$/,100]],Ny={\u0639\u0634\u0631\u0647:10,\u0639\u0634\u0631\u064A\u0646:20,\u062B\u0644\u0627\u062B\u064A\u0646:30,\u062A\u0644\u0627\u062A\u064A\u0646:30,\u0627\u0631\u0628\u0639\u064A\u0646:40,\u062E\u0645\u0633\u064A\u0646:50,\u0633\u062A\u064A\u0646:60,\u0633\u0628\u0639\u064A\u0646:70,\u062B\u0645\u0627\u0646\u064A\u0646:80,\u062A\u0645\u0627\u0646\u064A\u0646:80,\u062A\u0633\u0639\u064A\u0646:90},Nf={\u0627\u0644\u0641:1e3,\u0627\u0644\u0641\u064A\u0646:2e3},Uy=["one","two","three","four","five","six","seven","eight","nine"],Uf=i=>{let t=Fy.find(e=>e[0].test(i));return t?t[1]:0};function ky(i){let t=i.split(" "),e=[],n=(r,a)=>a(r)?["",r]:/^[وبل]./.test(r)&&a(r.slice(1))?[r[0],r.slice(1)]:null,s=r=>{let a=t[r]||"";return a[0]==="\u0648"&&Ny[a.slice(1)]||0};for(let r=0;r<t.length;r++){let a=n(t[r],Uf),o="",l=0;if(a){o=a[0],l=Uf(a[1]);let c=s(r+1);c&&(l+=c,r++)}else if((a=n(t[r],c=>Nf[c]))&&!/\d$/.test(e[e.length-1]||"")){let c=t[r+1]||"",f=c[0]==="\u0648"?Uf(c.slice(1)):0;if(f){l=Nf[a[1]]+f,o=a[0],r++;let u=s(r+1);u&&(l+=u,r++)}else(!c||/^(متر|م|م2|م²)$/.test(c))&&(l=Nf[a[1]],o=a[0])}e.push(l?(o?o+" ":"")+l:t[r])}return e.join(" ").replace(/\b(one|two|three|four|five|six|seven|eight|nine) hundred(?: (?:and )?fifty)?/g,(r,a)=>(Uy.indexOf(a)+1)*100+(r.endsWith("fifty")?50:0))}function l0(i,t){let e=ky(Dy(i)),n={text:e,want:[]};if(!e)return n;if(/^#?\d{3}$/.test(e))return n.id=e.replace("#",""),n;let s=e.match(/(?:قطعه|قطعة|رقم|plot|lot|no\.?|#)\s*(?:رقم)?\s*#?\s*(\d{3})(?!\s*(?:م\b|متر|m\b|m2|m²|sqm))/);s&&(n.idm=s[1]);let r=[];e=e.replace(/(\d+(?:\.\d+)?)\s*(?:الف|الاف|k\b|thousand)(\s*(?:دينار|jod|jd|د\.?ا))?/g,(h,d)=>(r.push(+d*1e3)," $ ")).replace(/(\d{5,7})\s*(?:دينار|jod|jd|د\.?ا)?/g,(h,d)=>(r.push(+d)," $ ")),r.length===2?(n.pmin=Math.min(...r),n.pmax=Math.max(...r)):r.length===1&&(/(اكثر من|فوق|over|above|more than)[^$]{0,14}\$/.test(e)?n.pmin=r[0]:n.pmax=r[0]*(/(حوالي|تقريبا|حدود|نحو|around|about)[^$]{0,14}\$/.test(e)?1.08:1)),e=e.replace(/(شارع|عرض)( عرضه| ب?عرض)? (عشرين|عشره|اثني عشر|اثنعش|اتنعش|اطنعش|اربعه عشر|اربعطعش|اربعتعش|سته عشر|ستطعش|ستتعش)(?= |$)/g,(h,d,p,v)=>d+" "+(v==="\u0639\u0634\u0631\u064A\u0646"?20:v==="\u0639\u0634\u0631\u0647"?10:/^ا[ثتط]/.test(v)?12:/^ار/.test(v)?14:16));let a=e.match(/(?:شارع|street|road)[^\d]{0,10}(\d{2})(?!\d)/);a&&(n.wide=+a[1],e=e.replace(a[0]," ")),/(قطعتين|متجاور|متلاصق|جنب بعض|two plots|next to each other|adjacent|side by side|2 plots)/.test(e)&&n.want.push("pair");let l="(\\d{3,4})",c=h=>e.match(new RegExp(h)),f;(f=c(`(?:\u0628\u064A\u0646|\u0645\u0646|between|from)?\\s*${l}\\s*(?:\u0645|\u0645\u062A\u0631|\u06452|\u0645\xB2|m2|m\xB2|sqm)?\\s*(?:\u0648|\u0627\u0644\u064A|\u0644|\u0644\u0640|-|\u2013|to|and)\\s*(?:\u0627\u0644)?${l}`))?(n.min=Math.min(+f[1],+f[2]),n.max=Math.max(+f[1],+f[2])):(f=c(`(?:\u0627\u0642\u0644 \u0645\u0646|\u062A\u062D\u062A|\u0645\u0627 \u062A\u0632\u064A\u062F \u0639\u0646|\u0644\u0627 \u062A\u0632\u064A\u062F \u0639\u0646|\u0627\u0635\u063A\u0631 \u0645\u0646|under|below|less than|up to|max|smaller than)\\s*${l}`))?n.max=+f[1]:(f=c(`(?:\u0627\u0643\u062B\u0631 \u0645\u0646|\u0627\u0643\u0628\u0631 \u0645\u0646|\u0641\u0648\u0642|\u0639\u0644\u064A \u0627\u0644\u0627\u0642\u0644|\u0644\u0627 \u062A\u0642\u0644 \u0639\u0646|\u0645\u0627 \u062A\u0642\u0644 \u0639\u0646|over|above|more than|at least|min|bigger than|larger than)\\s*${l}`))?n.min=+f[1]:!n.idm&&(f=c(`(?:^|[^\\d])${l}(?:[^\\d]|$)`))&&(n.near=+f[1]);let u=(h,...d)=>{o0(e,...d)&&n.want.push(h)};return u("corner","\u0632\u0627\u0648\u064A","\u0643\u0648\u0631\u0646\u0631","\u0631\u0643\u0646","corner"),u("two","\u0634\u0627\u0631\u0639\u064A\u0646","two streets","\u0648\u0627\u062C\u0647\u062A\u064A\u0646"),u("park","\u062D\u062F\u064A\u0642","\u0628\u0627\u0631\u0643","\u0627\u0644\u0639\u0627\u0628","\u0627\u0648\u0644\u0627\u062F","\u0627\u0637\u0641\u0627\u0644","park","playground","kids","garden near"),u("open","\u0627\u0637\u0644\u0627\u0644","\u0645\u0637\u0644","\u0645\u0646\u0638\u0631","\u0645\u0643\u0634\u0648\u0641","\u0645\u0641\u062A\u0648\u062D","view","open","overlook"),u("morning","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u062D","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D","\u0627\u0644\u0635\u0628\u062D","\u0635\u0628\u0627\u062D","\u0634\u0631\u0642\u064A","morning","sunrise","east"),u("evening","\u0627\u0644\u0639\u0635\u0631","\u063A\u0631\u0648\u0628","\u0627\u0644\u0645\u063A\u0631\u0628","\u063A\u0631\u0628\u064A","sunset","west","afternoon","evening"),u("sunny","\u0645\u0634\u0645\u0633","\u0634\u0645\u0633 \u0643\u062B\u064A\u0631","\u0634\u0645\u0633 \u0627\u0644\u0634\u062A\u0627","\u0634\u0645\u0633 \u0641\u064A \u0627\u0644\u0634\u062A\u0627","sunny","winter sun"),n.want.includes("morning")&&n.want.includes("sunny")&&n.want.splice(n.want.indexOf("sunny"),1),u("flat","\u0645\u0633\u062A\u0648\u064A","\u0645\u0633\u0637\u062D","\u0633\u0647\u0644\u0647 \u0627\u0644\u0628\u0646\u0627\u0621","flat","level"),u("wide","\u0634\u0627\u0631\u0639 \u0639\u0631\u064A\u0636","\u0634\u0627\u0631\u0639 \u0648\u0627\u0633\u0639","wide street","wide road"),u("reg","\u0645\u0646\u062A\u0638\u0645","\u0645\u0631\u0628\u0639","\u0645\u0633\u062A\u0637\u064A\u0644","regular","square","rectang"),u("film","\u0641\u064A\u062F\u064A\u0648","\u062F\u0631\u0648\u0646","video","drone"),u("proj","\u0645\u0634\u0631\u0648\u0639","\u0645\u0634\u0627\u0631\u064A\u0639","\u0627\u0633\u0643\u0627\u0646","\u0634\u0642\u0642","\u0639\u0645\u0627\u0631\u0647","\u0628\u0646\u0627\u064A\u0647","\u0641\u0644\u0644","\u0645\u0633\u062A\u062B\u0645\u0631","\u0627\u0633\u062A\u062B\u0645\u0627\u0631","project","apartment","building","invest","complex","semi-detached"),u("villa","\u0641\u064A\u0644\u0627","\u0644\u0644\u0627\u064A\u062C\u0627\u0631","\u0627\u064A\u062C\u0627\u0631","\u062C\u0627\u0647\u0632","villa","rent","ready house"),u("big","\u0643\u0628\u064A\u0631","\u0648\u0627\u0633\u0639","large","big","spacious"),u("small","\u0635\u063A\u064A\u0631","\u0627\u0631\u062E\u0635","\u0631\u062E\u064A\u0635","\u0627\u0642\u062A\u0635\u0627\u062F","small","cheap","lowest price","budget"),u("best","\u0627\u062D\u0633\u0646","\u0627\u0641\u0636\u0644","best"),n.want.includes("villa")&&n.want.includes("proj")&&!o0(e,"\u0641\u0644\u0644","\u0645\u0634\u0631\u0648\u0639","project")&&n.want.splice(n.want.indexOf("proj"),1),n.pmax&&(n.max=Math.min(n.max||1e9,n.pmax/t)),n.pmin&&(n.min=Math.max(n.min||0,n.pmin/t)),n.empty=!n.want.length&&!n.min&&!n.max&&!n.near&&!n.idm&&!n.wide,n}var qi=i=>Math.max(0,Math.min(1,i));function c0(i,t,e){let n=t.fr.filter(c=>c[3]),s=n.length>1&&Math.abs((n[0][1]-n[1][1]+540)%360-180)<150&&Math.abs((n[0][1]-n[1][1]+540)%360-180)>40,r=n.length>1&&!s,a=e.findIndex(c=>c.includes(i)),o=Math.max(0,...n.map(c=>Math.cos((c[1]-100)*Math.PI/180)*Math.min(1,c[0]/14))),l=Math.max(0,...n.map(c=>Math.cos((c[1]-260)*Math.PI/180)*Math.min(1,c[0]/14)));return{corner:s,two:r,g:a,east:o,west:l,wide:Math.max(0,...n.map(c=>c[3])),walk:t.wk,open:t.op,flat:t.dh<2.6,winter:t.sun[0],reg:t.sq>.96,film:!!t.vid,area:t.a||0}}function ph(i,t,e,n,s){let r=[];for(let a of t){let o=e[a],l=n[a],c=o.a||0,f=0,u=0,h=[];if(!c||i.min&&c<i.min*.995||i.max&&c>i.max*1.005)continue;if(i.near){let v=Math.abs(c-i.near)/i.near;if(v>.16)continue;f+=1-v/.16,u++}let d=(v,g,m)=>v<m?!1:(f+=v,u++,g&&h.push(g),!0),p=!0;for(let v of i.want){let g=!0;if(v==="corner"?g=d(l.corner?1:0,"corner",.5):v==="two"?g=d(l.two||l.corner?1:0,l.two?"two":"corner",.5):v==="park"?g=d(qi(1.15-l.walk/900),"park",.28):v==="open"?g=d(qi((l.open-20)/42),"open",.42):v==="morning"?g=d(l.east,"morning",.62):v==="evening"?g=d(l.west,"evening",.55):v==="sunny"?g=d(qi((l.winter-6)/3.4),null,.7):v==="flat"?g=d(qi((5.2-o.dh)/3.4),l.flat?"flat":null,.55):v==="wide"?g=d(qi((l.wide-10)/8),["wide",l.wide],.45):v==="reg"?g=d(qi((o.sq-.8)/.18),"reg",.6):v==="film"?g=d(l.film?1:0,"film",.5):v==="proj"?g=d(l.g>=0?1:0,["proj",l.g],.5):v==="pair"?g=d(o.nb.some(m=>e[m]&&e[m].st==="A")?1:0,null,.5):v==="big"?d(qi((c-560)/340),null,0):v==="small"?d(qi((900-c)/390),null,0):v==="best"&&d(qi((l.open-20)/42)*.5+qi((l.winter-6)/3.4)*.5,null,0),!g){p=!1;break}}p&&(i.wide&&Math.abs(l.wide-i.wide)>.5&&!o.fr.some(v=>v[3]===i.wide)||(i.wide&&h.push(["wide",i.wide]),r.push({id:a,s:u?f/u:0,tags:h})))}return r.sort((a,o)=>o.s-a.s||e[a.id].a-e[o.id].a)}function h0(i,t,e,n,s){let r=["pair","film","reg","big","small","best","flat","wide","sunny","evening","morning","open","park","two","corner","proj"],a={...i,want:[...i.want]};for(let o=0;o<=r.length+2;o++){let l=ph(a,t,e,n,s);if(l.length)return l.slice(0,6);let c=r.find(u=>a.want.includes(u));if(c){a={...a,want:a.want.filter(u=>u!==c)};continue}if(a.wide){a={...a,wide:0};continue}let f=a.near||(a.max&&a.min?(a.min+a.max)/2:a.max||a.min);return f?t.filter(u=>e[u].a).sort((u,h)=>Math.abs(e[u].a-f)-Math.abs(e[h].a-f)).slice(0,4).map(u=>({id:u,s:0,tags:[]})):[]}return[]}var Oy={wa:'<path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" /> <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />',phone:'<path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />',route:'<path d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4" /> <path d="M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5" />',share:'<path d="M8 9h-1a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-8a2 2 0 0 0 -2 -2h-1" /> <path d="M12 14v-11" /> <path d="M9 6l3 -3l3 3" />',heart:'<path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />',x:'<path d="M18 6l-12 12" /> <path d="M6 6l12 12" />',back:'<path d="M5 12l14 0" /> <path d="M13 18l6 -6" /> <path d="M13 6l6 6" />',eye:'<path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />',house:'<path d="M3 21l18 0" /> <path d="M4 21v-11l2.5 -4.5l5.5 -2.5l5.5 2.5l2.5 4.5v11" /> <path d="M10 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M9 21v-5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v5" />',play:'<path d="M7 4v16l13 -8l-13 -8" />',mic:'<path d="M9 5a3 3 0 0 1 3 -3a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3a3 3 0 0 1 -3 -3l0 -5" /> <path d="M5 10a7 7 0 0 0 14 0" /> <path d="M8 21l8 0" /> <path d="M12 17l0 4" />',search:'<path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /> <path d="M21 21l-6 -6" />',sun:'<path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /> <path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7" />',moon:'<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" />',fit:'<path d="M16 4l4 0l0 4" /> <path d="M14 10l6 -6" /> <path d="M8 20l-4 0l0 -4" /> <path d="M4 20l6 -6" /> <path d="M16 20l4 0l0 -4" /> <path d="M14 14l6 6" /> <path d="M8 4l-4 0l0 4" /> <path d="M4 4l6 6" />',ar:'<path d="M4 8v-2a2 2 0 0 1 2 -2h2" /> <path d="M4 16v2a2 2 0 0 0 2 2h2" /> <path d="M16 4h2a2 2 0 0 1 2 2v2" /> <path d="M16 20h2a2 2 0 0 0 2 -2v-2" /> <path d="M12 12.5l4 -2.5" /> <path d="M8 10l4 2.5v4.5l4 -2.5v-4.5l-4 -2.5l-4 2.5" /> <path d="M8 10v4.5l4 2.5" />',tv:'<path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -9" /> <path d="M16 3l-4 4l-4 -4" />',menu:'<path d="M4 6l16 0" /> <path d="M4 12l16 0" /> <path d="M4 18l16 0" />',dl:'<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" /> <path d="M7 11l5 5l5 -5" /> <path d="M12 4l0 12" />',check:'<path d="M5 12l5 5l10 -10" />',trash:'<path d="M4 7l16 0" /> <path d="M10 11l0 6" /> <path d="M14 11l0 6" /> <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" /> <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />',pin:'<path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" /> <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0" />',send:'<path d="M10 14l11 -11" /> <path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5" />',photo:'<path d="M15 8h.01" /> <path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12" /> <path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5" /> <path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3" />',walk:'<path d="M11 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M7 21l3 -4" /> <path d="M16 21l-2 -4l-3 -3l1 -6" /> <path d="M6 12l2 -3l4 -1l3 3l3 1" />',mount:'<path d="M3 20h18l-6.921 -14.612a2.3 2.3 0 0 0 -4.158 0l-6.921 14.612" /> <path d="M7.5 11l2 2.5l2.5 -2.5l2 3l2.5 -2" />',compass:'<path d="M8 16l2 -6l6 -2l-2 6l-6 2" /> <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" /> <path d="M12 3l0 2" /> <path d="M12 19l0 2" /> <path d="M3 12l2 0" /> <path d="M19 12l2 0" />',stairs:'<path d="M22 5h-5v5h-5v5h-5v5h-5" />',users:'<path d="M10 13a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M8 21v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1" /> <path d="M15 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M17 10h2a2 2 0 0 1 2 2v1" /> <path d="M5 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M3 13v-1a2 2 0 0 1 2 -2h2" />',clock:'<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" /> <path d="M12 7v5l3 3" />',stop:'<path d="M5 7a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -10" />',mail:'<path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" /> <path d="M3 7l9 6l9 -6" />',lang:'<path d="M9 6.371c0 4.418 -2.239 6.629 -5 6.629" /> <path d="M4 6.371h7" /> <path d="M5 9c0 2.144 2.252 3.908 6 4" /> <path d="M12 20l4 -9l4 9" /> <path d="M19.1 18h-6.2" /> <path d="M6.694 3l.793 .582" />',map:'<path d="M12 18.5l-3 -1.5l-6 3v-13l6 -3l6 3l6 -3v7.5" /> <path d="M9 4v13" /> <path d="M15 7v5.5" /> <path d="M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879" /> <path d="M19 18v.01" />',plus:'<path d="M12 5l0 14" /> <path d="M5 12l14 0" />',shield:'<path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3" /> <path d="M11 11a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M12 12l0 2.5" />',wifi:'<path d="M12 18l.01 0" /> <path d="M9.172 15.172a4 4 0 0 1 5.656 0" /> <path d="M6.343 12.343a8 8 0 0 1 11.314 0" /> <path d="M3.515 9.515c4.686 -4.687 12.284 -4.687 17 0" />',trees:'<path d="M16 5l3 3l-2 1l4 4l-3 1l4 4h-9" /> <path d="M15 21l0 -3" /> <path d="M8 13l-2 -2" /> <path d="M8 12l2 -2" /> <path d="M8 21v-13" /> <path d="M5.824 16a3 3 0 0 1 -2.743 -3.69a3 3 0 0 1 .304 -4.833a3 3 0 0 1 4.615 -3.707a3 3 0 0 1 4.614 3.707a3 3 0 0 1 .305 4.833a3 3 0 0 1 -2.919 3.695h-4l-.176 -.005" />',school:'<path d="M22 9l-10 -4l-10 4l10 4l10 -4v6" /> <path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4" />',car:'<path d="M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" />',store:'<path d="M3 21l18 0" /> <path d="M3 7v1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4" /> <path d="M5 21l0 -10.15" /> <path d="M19 21l0 -10.15" /> <path d="M9 21v-4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v4" />',corner:'<path d="M4 20v-15a1 1 0 0 1 1 -1h15" />',up:'<path d="M6 15l6 -6l6 6" />',film:'<path d="M15 10l4.553 -2.276a1 1 0 0 1 1.447 .894v6.764a1 1 0 0 1 -1.447 .894l-4.553 -2.276v-4" /> <path d="M3 8a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8" />',device:'<path d="M3 8a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -8" /> <path d="M20 11v2" /> <path d="M7 12h-.01" />',link:'<path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" /> <path d="M11 13l9 -9" /> <path d="M15 4h5v5" />',road:'<path d="M4 19l4 -14" /> <path d="M16 5l4 14" /> <path d="M12 8v-2" /> <path d="M12 13v-2" /> <path d="M12 18v-2" />',list:'<path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />',drone:'<path d="M10 10h4v4h-4l0 -4" /> <path d="M10 10l-3.5 -3.5" /> <path d="M9.96 6a3.5 3.5 0 1 0 -3.96 3.96" /> <path d="M14 10l3.5 -3.5" /> <path d="M18 9.96a3.5 3.5 0 1 0 -3.96 -3.96" /> <path d="M14 14l3.5 3.5" /> <path d="M14.04 18a3.5 3.5 0 1 0 3.96 -3.96" /> <path d="M10 14l-3.5 3.5" /> <path d="M6 14.04a3.5 3.5 0 1 0 3.96 3.96" />',sat:'<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" /> <path d="M3.6 9h16.8" /> <path d="M3.6 15h16.8" /> <path d="M11.5 3a17 17 0 0 0 0 18" /> <path d="M12.5 3a17 17 0 0 1 0 18" />',cube:'<path d="M21 16.008v-8.018a1.98 1.98 0 0 0 -1 -1.717l-7 -4.008a2.016 2.016 0 0 0 -2 0l-7 4.008c-.619 .355 -1 1.01 -1 1.718v8.018c0 .709 .381 1.363 1 1.717l7 4.008a2.016 2.016 0 0 0 2 0l7 -4.008c.619 -.355 1 -1.01 1 -1.718" /> <path d="M12 22v-10" /> <path d="M12 12l8.73 -5.04" /> <path d="M3.27 6.96l8.73 5.04" />',pause:'<path d="M6 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" /> <path d="M14 6a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -12" />',cam:'<path d="M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2" /> <path d="M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />'},Ut=(i,t="")=>`<svg class="ic ${t}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Oy[i]||""}</svg>`;var cr=(i=>(i[i.Border=-1]="Border",i[i.Data=0]="Data",i[i.Function=1]="Function",i[i.Position=2]="Position",i[i.Timing=3]="Timing",i[i.Alignment=4]="Alignment",i))(cr||{}),By=[0,1],f0=[1,0],d0=[2,3],p0=[3,2],zy={L:By,M:f0,Q:d0,H:p0},Hy=/^\d*$/,Gy=/^[A-Z0-9 $%*+./:-]*$/,kf="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",Hf=1,Gf=40,u0=3,Vy=3,mh=40,Wy=10,m0=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],g0=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],Of=class{constructor(t,e,n,s){Aa(this,"size");Aa(this,"mask");Aa(this,"modules",[]);Aa(this,"types",[]);if(this.version=t,this.ecc=e,t<Hf||t>Gf)throw new RangeError("Version value out of range");if(s<-1||s>7)throw new RangeError("Mask value out of range");this.size=t*4+17;let r=Array.from({length:this.size}).fill(!1);for(let o=0;o<this.size;o++)this.modules.push(r.slice()),this.types.push(r.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),s===-1){let o=1e9;for(let l=0;l<8;l++){this.applyMask(l),this.drawFormatBits(l);let c=this.getPenaltyScore();c<o&&(s=l,o=c),this.applyMask(l)}}this.mask=s,this.applyMask(s),this.drawFormatBits(s)}getModule(t,e){return t>=0&&t<this.size&&e>=0&&e<this.size&&this.modules[e][t]}drawFunctionPatterns(){for(let n=0;n<this.size;n++)this.setFunctionModule(6,n,n%2===0,cr.Timing),this.setFunctionModule(n,6,n%2===0,cr.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let t=this.getAlignmentPatternPositions(),e=t.length;for(let n=0;n<e;n++)for(let s=0;s<e;s++)n===0&&s===0||n===0&&s===e-1||n===e-1&&s===0||this.drawAlignmentPattern(t[n],t[s]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(t){let e=this.ecc[1]<<3|t,n=e;for(let r=0;r<10;r++)n=n<<1^(n>>>9)*1335;let s=(e<<10|n)^21522;for(let r=0;r<=5;r++)this.setFunctionModule(8,r,fs(s,r));this.setFunctionModule(8,7,fs(s,6)),this.setFunctionModule(8,8,fs(s,7)),this.setFunctionModule(7,8,fs(s,8));for(let r=9;r<15;r++)this.setFunctionModule(14-r,8,fs(s,r));for(let r=0;r<8;r++)this.setFunctionModule(this.size-1-r,8,fs(s,r));for(let r=8;r<15;r++)this.setFunctionModule(8,this.size-15+r,fs(s,r));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let t=this.version;for(let n=0;n<12;n++)t=t<<1^(t>>>11)*7973;let e=this.version<<12|t;for(let n=0;n<18;n++){let s=fs(e,n),r=this.size-11+n%3,a=Math.floor(n/3);this.setFunctionModule(r,a,s),this.setFunctionModule(a,r,s)}}drawFinderPattern(t,e){for(let n=-4;n<=4;n++)for(let s=-4;s<=4;s++){let r=Math.max(Math.abs(s),Math.abs(n)),a=t+s,o=e+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,r!==2&&r!==4,cr.Position)}}drawAlignmentPattern(t,e){for(let n=-2;n<=2;n++)for(let s=-2;s<=2;s++)this.setFunctionModule(t+s,e+n,Math.max(Math.abs(s),Math.abs(n))!==1,cr.Alignment)}setFunctionModule(t,e,n,s=cr.Function){this.modules[e][t]=n,this.types[e][t]=s}addEccAndInterleave(t){let e=this.version,n=this.ecc;if(t.length!==gh(e,n))throw new RangeError("Invalid argument");let s=g0[n[0]][e],r=m0[n[0]][e],a=Math.floor(Bf(e)/8),o=s-a%s,l=Math.floor(a/s),c=[],f=Qy(r);for(let h=0,d=0;h<s;h++){let p=t.slice(d,d+l-r+(h<o?0:1));d+=p.length;let v=tM(p,f);h<o&&p.push(0),c.push(p.concat(v))}let u=[];for(let h=0;h<c[0].length;h++)c.forEach((d,p)=>{(h!==l-r||p>=o)&&u.push(d[h])});return u}drawCodewords(t){if(t.length!==Math.floor(Bf(this.version)/8))throw new RangeError("Invalid argument");let e=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let s=0;s<this.size;s++)for(let r=0;r<2;r++){let a=n-r,l=(n+1&2)===0?this.size-1-s:s;!this.types[l][a]&&e<t.length*8&&(this.modules[l][a]=fs(t[e>>>3],7-(e&7)),e++)}}}applyMask(t){if(t<0||t>7)throw new RangeError("Mask value out of range");for(let e=0;e<this.size;e++)for(let n=0;n<this.size;n++){let s;switch(t){case 0:s=(n+e)%2===0;break;case 1:s=e%2===0;break;case 2:s=n%3===0;break;case 3:s=(n+e)%3===0;break;case 4:s=(Math.floor(n/3)+Math.floor(e/2))%2===0;break;case 5:s=n*e%2+n*e%3===0;break;case 6:s=(n*e%2+n*e%3)%2===0;break;case 7:s=((n+e)%2+n*e%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[e][n]&&s&&(this.modules[e][n]=!this.modules[e][n])}}getPenaltyScore(){let t=0;for(let r=0;r<this.size;r++){let a=!1,o=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[r][c]===a?(o++,o===5?t+=u0:o>5&&t++):(this.finderPenaltyAddHistory(o,l),a||(t+=this.finderPenaltyCountPatterns(l)*mh),a=this.modules[r][c],o=1);t+=this.finderPenaltyTerminateAndCount(a,o,l)*mh}for(let r=0;r<this.size;r++){let a=!1,o=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[c][r]===a?(o++,o===5?t+=u0:o>5&&t++):(this.finderPenaltyAddHistory(o,l),a||(t+=this.finderPenaltyCountPatterns(l)*mh),a=this.modules[c][r],o=1);t+=this.finderPenaltyTerminateAndCount(a,o,l)*mh}for(let r=0;r<this.size-1;r++)for(let a=0;a<this.size-1;a++){let o=this.modules[r][a];o===this.modules[r][a+1]&&o===this.modules[r+1][a]&&o===this.modules[r+1][a+1]&&(t+=Vy)}let e=0;for(let r of this.modules)e=r.reduce((a,o)=>a+(o?1:0),e);let n=this.size*this.size,s=Math.ceil(Math.abs(e*20-n*10)/n)-1;return t+=s*Wy,t}getAlignmentPatternPositions(){if(this.version===1)return[];{let t=Math.floor(this.version/7)+2,e=this.version===32?26:Math.ceil((this.version*4+4)/(t*2-2))*2,n=[6];for(let s=this.size-7;n.length<t;s-=e)n.splice(1,0,s);return n}}finderPenaltyCountPatterns(t){let e=t[1],n=e>0&&t[2]===e&&t[3]===e*3&&t[4]===e&&t[5]===e;return(n&&t[0]>=e*4&&t[6]>=e?1:0)+(n&&t[6]>=e*4&&t[0]>=e?1:0)}finderPenaltyTerminateAndCount(t,e,n){return t&&(this.finderPenaltyAddHistory(e,n),e=0),e+=this.size,this.finderPenaltyAddHistory(e,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(t,e){e[0]===0&&(t+=this.size),e.pop(),e.unshift(t)}};function ds(i,t,e){if(t<0||t>31||i>>>t)throw new RangeError("Value out of range");for(let n=t-1;n>=0;n--)e.push(i>>>n&1)}function fs(i,t){return(i>>>t&1)!==0}var Lo=class{constructor(t,e,n){if(this.mode=t,this.numChars=e,this.bitData=n,e<0)throw new RangeError("Invalid argument");this.bitData=n.slice()}getData(){return this.bitData.slice()}},qy=[1,10,12,14],$y=[2,9,11,13],Xy=[4,8,16,16];function v0(i,t){return i[Math.floor((t+7)/17)+1]}function b0(i){let t=[];for(let e of i)ds(e,8,t);return new Lo(Xy,i.length,t)}function jy(i){if(!x0(i))throw new RangeError("String contains non-numeric characters");let t=[];for(let e=0;e<i.length;){let n=Math.min(i.length-e,3);ds(Number.parseInt(i.substring(e,e+n),10),n*3+1,t),e+=n}return new Lo(qy,i.length,t)}function Ky(i){if(!_0(i))throw new RangeError("String contains unencodable characters in alphanumeric mode");let t=[],e;for(e=0;e+2<=i.length;e+=2){let n=kf.indexOf(i.charAt(e))*45;n+=kf.indexOf(i.charAt(e+1)),ds(n,11,t)}return e<i.length&&ds(kf.indexOf(i.charAt(e)),6,t),new Lo($y,i.length,t)}function Jy(i){return i===""?[]:x0(i)?[jy(i)]:_0(i)?[Ky(i)]:[b0(Zy(i))]}function x0(i){return Hy.test(i)}function _0(i){return Gy.test(i)}function Yy(i,t){let e=0;for(let n of i){let s=v0(n.mode,t);if(n.numChars>=1<<s)return Number.POSITIVE_INFINITY;e+=4+s+n.bitData.length}return e}function Zy(i){i=encodeURI(i);let t=[];for(let e=0;e<i.length;e++)i.charAt(e)!=="%"?t.push(i.charCodeAt(e)):(t.push(Number.parseInt(i.substring(e+1,e+3),16)),e+=2);return t}function Bf(i){if(i<Hf||i>Gf)throw new RangeError("Version number out of range");let t=(16*i+128)*i+64;if(i>=2){let e=Math.floor(i/7)+2;t-=(25*e-10)*e-55,i>=7&&(t-=36)}return t}function gh(i,t){return Math.floor(Bf(i)/8)-m0[t[0]][i]*g0[t[0]][i]}function Qy(i){if(i<1||i>255)throw new RangeError("Degree out of range");let t=[];for(let n=0;n<i-1;n++)t.push(0);t.push(1);let e=1;for(let n=0;n<i;n++){for(let s=0;s<t.length;s++)t[s]=zf(t[s],e),s+1<t.length&&(t[s]^=t[s+1]);e=zf(e,2)}return t}function tM(i,t){let e=t.map(n=>0);for(let n of i){let s=n^e.shift();e.push(0),t.forEach((r,a)=>e[a]^=zf(r,s))}return e}function zf(i,t){if(i>>>8||t>>>8)throw new RangeError("Byte out of range");let e=0;for(let n=7;n>=0;n--)e=e<<1^(e>>>7)*285,e^=(t>>>n&1)*i;return e}function eM(i,t,e=1,n=40,s=-1,r=!0){if(!(Hf<=e&&e<=n&&n<=Gf)||s<-1||s>7)throw new RangeError("Invalid value");let a,o;for(a=e;;a++){let u=gh(a,t)*8,h=Yy(i,a);if(h<=u){o=h;break}if(a>=n)throw new RangeError("Data too long")}for(let u of[f0,d0,p0])r&&o<=gh(a,u)*8&&(t=u);let l=[];for(let u of i){ds(u.mode[0],4,l),ds(u.numChars,v0(u.mode,a),l);for(let h of u.getData())l.push(h)}let c=gh(a,t)*8;ds(0,Math.min(4,c-l.length),l),ds(0,(8-l.length%8)%8,l);for(let u=236;l.length<c;u^=253)ds(u,8,l);let f=Array.from({length:Math.ceil(l.length/8)},()=>0);return l.forEach((u,h)=>f[h>>>3]|=u<<7-(h&7)),new Of(a,t,f,s)}function Vf(i,t){let{ecc:e="L",boostEcc:n=!1,minVersion:s=1,maxVersion:r=40,maskPattern:a=-1,border:o=1}=t||{},l=typeof i=="string"?Jy(i):Array.isArray(i)?[b0(i)]:void 0;if(!l)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof i}`);let c=eM(l,zy[e],s,r,a,n),f=nM({version:c.version,maskPattern:c.mask,size:c.size,data:c.modules,types:c.types},o);return t?.invert&&(f.data=f.data.map(u=>u.map(h=>!h))),t?.onEncoded?.(f),f}function nM(i,t=1){if(!t)return i;let{size:e}=i,n=e+t*2;i.size=n,i.data.forEach(r=>{for(let a=0;a<t;a++)r.unshift(!1),r.push(!1)});for(let r=0;r<t;r++)i.data.unshift(Array.from({length:n},a=>!1)),i.data.push(Array.from({length:n},a=>!1));let s=cr.Border;i.types.forEach(r=>{for(let a=0;a<t;a++)r.unshift(s),r.push(s)});for(let r=0;r<t;r++)i.types.unshift(Array.from({length:n},a=>s)),i.types.push(Array.from({length:n},a=>s));return i}var y0=[.825,-.565],M0=[-.565,-.825],$i=(i,t)=>[i*y0[0]+t*y0[1],-(i*M0[0]+t*M0[1])],xe=i=>i.toFixed(1);function S0(i){let t=[];for(let u=0;u<i.r.length;u+=2)t.push($i(i.r[u],i.r[u+1]));let e=t.map(u=>u[0]),n=t.map(u=>u[1]),s=Math.min(...e),r=Math.max(...e),a=Math.min(...n),o=Math.max(...n),l=Math.max(r-s,o-a,34)*1.12,c=(s+r)/2,f=(a+o)/2;return`<svg class="sh" viewBox="${xe(c-l/2)} ${xe(f-l/2)} ${xe(l)} ${xe(l)}" aria-hidden="true"><path d="M${t.map(u=>xe(u[0])+" "+xe(u[1])).join("L")}Z"/></svg>`}function Wf(i,t,e){let n=[];for(let S=0;S<i.r.length;S+=2)n.push($i(i.r[S],i.r[S+1]));let s=$i(...i.c),r=Math.max(...n.map(S=>Math.hypot(S[0]-s[0],S[1]-s[1]))),a=r+10.5,o=(a+5)*2,l=(a+6.5)*2,c=s[0],f=s[1],u=Math.max(2.7,o/25),h=S=>xe(S[0]-c),d=S=>xe(S[1]-f),p="",v=e===1?[2026,6,21]:[2026,12,21],[g,m]=oa(...v),x=Wi(...v,g).az,_=Wi(...v,m).az,y=S=>[Math.sin(S*Math.PI/180)*a,-Math.cos(S*Math.PI/180)*a],w=y(x),M=y(_);p+=`<circle r="${xe(a)}" fill="none" stroke="var(--ha)" stroke-width=".5"/><path d="M${xe(w[0])} ${xe(w[1])}A${xe(a)} ${xe(a)} 0 ${_-x>180?1:0} 1 ${xe(M[0])} ${xe(M[1])}" fill="none" stroke="var(--go)" stroke-width="1.1"/>`;for(let[S,I]of[[w,t.rise],[M,t.set]]){let A=S[0]<0;p+=`<circle cx="${xe(S[0])}" cy="${xe(S[1])}" r="1.9" fill="var(--go)"/><text x="${xe(S[0]+(A?3:-3))}" y="${xe(S[1]+(S[1]>0?-3:5.4))}" font-size="${xe(u*.8)}" text-anchor="${A?"start":"end"}" style="fill:var(--go)" direction="ltr">${I}</text>`}p+=`<path d="M${n.map(S=>h(S)+" "+d(S)).join("L")}Z" fill="var(--bg)" stroke="var(--ln)" stroke-width=".9"/>`;for(let S of i.fr){if(!S[3])continue;let I=$i(S[6],S[7]),A,L,P=-I[1],C=I[0],N=null;for(let k of i.s||[]){let O=[k[7]-k[5],k[8]-k[6]],$=Math.hypot(...O)||1,V=Math.abs((O[0]*S[6]+O[1]*S[7])/$),J=Math.abs((k[2]-S[4])*S[6]+(k[3]-S[5])*S[7]);V<.35&&J<3.5&&(!N||$>N.l)&&(N={l:$,a:$i(k[5],k[6]),b:$i(k[7],k[8])})}if(N)A=(N.a[0]+N.b[0])/2-c,L=(N.a[1]+N.b[1])/2-f,p+=`<path d="M${h(N.a)} ${d(N.a)}L${h(N.b)} ${d(N.b)}" stroke="var(--ln)" stroke-width="2.4"/>`;else{let k=$i(S[4],S[5]);A=k[0]-c,L=k[1]-f}let z=Math.atan2(C,P)*180/Math.PI;z>90&&(z-=180),z<-90&&(z+=180),p+=`<text transform="translate(${xe(A+I[0]*6)} ${xe(L+I[1]*6)}) rotate(${xe(z)})" text-anchor="middle" dominant-baseline="central" font-size="${xe(u)}" font-weight="600">${t.street(S[3])}</text>`}let b=!1;for(let S of i.s||[]){let I=$i(S[2],S[3]),A=$i(S[5],S[6]),L=$i(S[7],S[8]),P=-(L[1]-A[1]),C=L[0]-A[0],N=Math.hypot(P,C)||1;P/=N,C/=N;let z=I[0]-c,k=I[1]-f;z*P+k*C>0&&(P=-P,C=-C);let O=Math.atan2(L[1]-A[1],L[0]-A[0])*180/Math.PI;O>90&&(O-=180),O<-90&&(O+=180),S[1]||(b=!0),p+=`<text transform="translate(${xe(z+P*3.3)} ${xe(k+C*3.3)}) rotate(${xe(O)})" text-anchor="middle" dominant-baseline="central" font-size="${xe(N<8?u*.8:u*.94)}" direction="ltr">${S[1]?S[0]:"\u2248"+S[0].toFixed(1)}</text>`}return p+=`<g transform="translate(0 ${xe(-a)})"><path d="M0 -4.6L2 -.2L0 -1.2L-2 -.2Z" fill="var(--fg)"/><text y="${xe(u*.95)}" text-anchor="middle" font-size="${xe(u*.8)}">${t.north}</text></g>`,{svg:`<svg viewBox="${xe(-o/2)} ${xe(-l/2)} ${xe(o)} ${xe(l)}" role="img" aria-label="${t.shape}">${p}</svg>`,ap:b}}function qf(i){return`<div class="bars">${i.map(t=>`<i class="${t<3?"z":""}" style="height:${Math.max(3,t)}%"></i>`).join("")}</div><div class="bx">${i.map((t,e)=>`<span class="num">${e%3===1?e+5:""}</span>`).join("")}</div>`}function $f(i,t="qr"){let e=Vf(i,{ecc:"M",border:0}),n=e.size,s="";for(let r=0;r<n;r++)for(let a=0;a<n;a++)e.data[r][a]&&(s+=`M${a} ${r}h1v1h-1z`);return`<svg class="${t}" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR"><path d="${s}" fill="#10261b"/></svg>`}function w0(i,t,e,n,s){let r=Vf(t,{ecc:"M",border:0}),a=r.size,o=s/a;i.fillStyle="#fff",i.fillRect(e-14,n-14,s+28,s+28),i.fillStyle="#10261b";for(let l=0;l<a;l++)for(let c=0;c<a;c++)r.data[l][c]&&i.fillRect(e+c*o,n+l*o,o+.4,o+.4)}var si=4,Ds=21.5;function E0(i,t,e,n,s=400,r=58){let a=p=>{let v=(p-si)/(Ds-si);return(n?1-v:v)*s},o=p=>r*.72-p/90*r*.72-(p<0?p*0:0),l=[];for(let p=si;p<=Ds+.01;p+=.25){let v=Wi(i,t,e,p).alt;l.push([a(p),Math.min(r-3,r*.74-Math.max(v,-26)*(v>0?r*.62/84:r*.24/26))])}let[c,f]=oa(i,t,e),u=r*.74,h=l.map(p=>xe(p[0])+" "+xe(p[1])).join("L"),d="u"+Math.round(c*1e3);return{svg:`<svg viewBox="0 0 ${s} ${r}" preserveAspectRatio="none"><defs><clipPath id="${d}"><rect x="0" y="0" width="${s}" height="${u}"/></clipPath></defs><g clip-path="url(#${d})"><path d="M${h}L${l[l.length-1][0]} ${u}L${l[0][0]} ${u}Z" fill="var(--go)" opacity=".20"/></g><path d="M0 ${xe(u)}H${s}" stroke="var(--ha)" stroke-width="1" vector-effect="non-scaling-stroke"/><path d="M${h}" fill="none" stroke="var(--go)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`,at:p=>{let v=Wi(i,t,e,p).alt;return[n?1-(p-si)/(Ds-si):(p-si)/(Ds-si),Math.min(r-3,r*.74-Math.max(v,-26)*(v>0?r*.62/84:r*.24/26))/r]},r:c,s:f}}var vh=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?o(t):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var x=new Uint8Array(m.length),_=0;_<m.length;++_){var y=m.charCodeAt(_);x[_]=y>96?y-97:y>64?y-39:y+4}for(var w=0,_=0;_<m.length;++_)x[w++]=x[_]<60?n[x[_]]:(x[_]-60)*64+x[++_];return x.buffer.slice(0,w)}function l(m,x,_,y,w,M,b){var S=m.exports.sbrk,I=y+3&-4,A=S(I*w),L=S(M.length),P=new Uint8Array(m.exports.memory.buffer);P.set(M,L);var C=x(A,y,w,L,M.length);if(C==0&&b&&b(A,I,w),_.set(P.subarray(A,A+y*w)),S(A-S(0)),C!=0)throw new Error("Malformed buffer data: "+C)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},f={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],h=0;function d(m){var x={object:new Worker(m),pending:0,requests:{}};return x.object.onmessage=function(_){var y=_.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function p(m){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(_),w=u.length;w<m;++w)u[w]=d(y);for(var w=m;w<u.length;++w)u[w].object.postMessage({});u.length=m,URL.revokeObjectURL(y)}function v(m,x,_,y,w){for(var M=u[0],b=1;b<u.length;++b)u[b].pending<M.pending&&(M=u[b]);return new Promise(function(S,I){var A=new Uint8Array(_),L=++h;M.pending+=m,M.requests[L]={resolve:S,reject:I},M.object.postMessage({id:L,count:m,size:x,source:A,mode:y,filter:w},[A.buffer])})}function g(m){var x=m.data;self.ready.then(function(_){if(!x.id)return self.close();try{var y=new Uint8Array(x.count*x.size);l(_,_.exports[x.mode],y,x.count,x.size,x.source,_.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(w){self.postMessage({id:x.id,count:x.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,x,_,y,w){l(r,r.exports.meshopt_decodeVertexBuffer,m,x,_,y,r.exports[c[w]])},decodeIndexBuffer:function(m,x,_,y){l(r,r.exports.meshopt_decodeIndexBuffer,m,x,_,y)},decodeIndexSequence:function(m,x,_,y){l(r,r.exports.meshopt_decodeIndexSequence,m,x,_,y)},decodeGltfBuffer:function(m,x,_,y,w,M){l(r,r.exports[f[w]],m,x,_,y,r.exports[c[M]])},decodeGltfBufferAsync:function(m,x,_,y,w){return u.length>0?v(m,x,_,f[y],c[w]):a.then(function(){var M=new Uint8Array(m*x);return l(r,r.exports[f[y]],M,m,x,_,r.exports[c[w]]),M})}}})();var T0=G,Mi=i=>({value:i}),{PI:Si,min:bh,max:ps,abs:iM,hypot:hr,tan:Yf,log:HE,floor:Fs}=Math,Xi=(i,t,e)=>i<t?t:i>e?e:i,Qe={uPoly:Mi(null),uInf:Mi(null),uTile:Mi(null),uPG:Mi(1),uMax:Mi(.56),uLift:Mi(3.2),uFogR:Mi(1),uGrade:Mi(1),uRef:Mi(1),uRs:Mi(.5)},sM=`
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
`,rM=`
uniform float uFogR,uGrade,uRef,uRs;
vec3 fogR(vec3 c,vec3 w){float d=distance(w,uCam);d*=d*1.1e-8;return mix(c,uFogC,uFogR*(1.-exp(-d*d)));}
vec3 soft(vec3 c){return mix(c,.72+(1.-exp(-(c-.72)/.28))*.28,step(.72,c));}
`;function A0(){let i=new bn({side:pi,toneMapped:!1});return i.uT=Mi(null),i.onBeforeCompile=t=>{Object.assign(t.uniforms,Tt,Qe,{uT:i.uT}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aT;varying vec3 vW;varying vec2 vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vT=aT;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec2 vT;uniform sampler2D uT;uniform float uTime,uNight,uCloud,uLamp,uWipe;uniform sampler2D uShade;uniform vec3 uCam,uFogC;
`+lM+rM).replace("#include <color_fragment>","if(vW.x>uWipe)discard;vec3 k=texture2D(uT,vT).rgb;k=mix(vec3(dot(k,vec3(.2126,.7152,.0722))),k,.90);k=pow(k*.95+.05,vec3(2.2));diffuseColor=vec4(1.);").replace("#include <normal_fragment_begin>","vec3 normal=normalize(normalize(vNormal)+(viewMatrix*vec4(0.,1.,0.,0.)).xyz*.4);vec3 nonPerturbedNormal=normal;").replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.directDiffuse*=cloudAt(vW.xz);`).replace("#include <emissivemap_fragment>","").replace("#include <opaque_fragment>",`{vec3 r=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*uRef;outgoingLight=k*mix(vec3(1.),r,uRs)*uGrade+k*lampAt(vW.xz)*uLamp*vec3(1.25,.84,.48);}outgoingLight=soft(fogR(outgoingLight,vW));
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"sat",i}var aM=()=>new We({colorWrite:!1,side:pi,vertexShader:"void main(){vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;vec4 q=projectionMatrix*vec4(v.xyz*(1.+2.4/max(4.,length(v.xyz))),1.);gl_Position.z=q.z/q.w*gl_Position.w;}",fragmentShader:"void main(){gl_FragColor=vec4(0.);}"});function oM(){return new We({transparent:!0,depthWrite:!1,side:Ye,uniforms:{uPoly:Qe.uPoly,uInf:Qe.uInf,uTile:Qe.uTile,uPG:Qe.uPG,uPx:Tt.uPx,uMax:Qe.uMax,uNight:Tt.uNight,uLift:Qe.uLift,...lh()},vertexShader:"attribute float aI;uniform float uLift;varying vec3 vW;flat varying float vI;void main(){vW=position;vI=aI;vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;float l=length(v.xyz);vec4 q=projectionMatrix*vec4(v.xyz*(1.-min(.5,uLift/l)),1.);gl_Position.z=q.z/q.w*gl_Position.w;}",fragmentShader:la+"varying vec3 vW;uniform float uNight;"+sM})}var lM=`
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec2 suv(vec2 p){return clamp((p+vec2(820.,320.))/vec2(1640.,640.),.002,.998);}
float lampAt(vec2 p){vec2 e=smoothstep(vec2(820.,320.),vec2(780.,290.),abs(p));return texture2D(uShade,suv(p)*vec2(.5,.3333)+vec2(0.,.6667)).r*e.x*e.y;}
float cloudAt(vec2 p){float c=vn(p*.0031+vec2(uTime*.012,uTime*.004))*.65+vn(p*.0093+vec2(uTime*.02,0.))*.35;return 1.-uCloud*.22*smoothstep(.52,.74,c);}
`;async function R0(i,t){try{return await createImageBitmap(i,t)}catch{try{return await createImageBitmap(i)}catch{let s=new Image;return s.src=URL.createObjectURL(i),await s.decode(),s}}}function cM(i,t){let e=[],n=i.map((s,r)=>{let a=[];for(let o=0;o<s.length;o+=2){let l=s[o],c=s[o+1],f=null,u=1.1;for(let h of e){if(h.p.has(r)){hr(h.x-l,h.z-c)<.05&&(f=h);continue}let d=hr(h.x-l,h.z-c);d<u&&(u=d,f=h)}f||e.push(f={x:l,z:c,k:0,p:new Set}),f.p.has(r)||(f.x=(f.x*f.k+l)/(f.k+1),f.z=(f.z*f.k+c)/(f.k+1),f.k++,f.p.add(r)),a[a.length-1]!==f&&a.push(f)}return a[0]===a[a.length-1]&&a.pop(),a});for(let s=0;s<6;s++)for(let r of e){let a=null;n.forEach((o,l)=>{if(!r.p.has(l))for(let c=0;c<o.length;c++){let f=o[c],u=o[(c+1)%o.length],h=u.x-f.x,d=u.z-f.z,p=h*h+d*d;if(p<9)continue;let v=((r.x-f.x)*h+(r.z-f.z)*d)/p;if(v<.01||v>.99)continue;let g=hr(r.x-f.x-h*v,r.z-f.z-d*v);g<.9&&(!a||g<a.d)&&(a={d:g,a:f,b:u,u:v})}}),a&&(r.t=a,r.x=a.a.x+(a.b.x-a.a.x)*a.u,r.z=a.a.z+(a.b.z-a.a.z)*a.u)}for(let s of e)s.y=t(s.x,s.z);for(let s=0;s<12;s++)for(let r of e)r.t&&(r.y=r.t.a.y+(r.t.b.y-r.t.a.y)*r.t.u);return n}var jf=class{constructor(t,e,n,s,r,a,o){this.k=t,this.l=e,this.x=n,this.z=s,this.s=r,this.box=new Ui(new T0(n,a,s),new T0(n+r,o,s+r)),this.ch=null,this.m=null,this.st=0,this.use=0}},_h=class{constructor(t,{mob:e=!1}={}){this.W=t,this.mob=e,this.on=!1,this.g=new pn,this.g.visible=!1,t.scene.add(this.g),this.sg=new pn,this.g.add(this.sg),this.pg=new pn,this.g.add(this.pg),this.busy=0,this.t=0,this.pending=1,this.film=()=>!1,this.fr=new ki,this.pm=new Te,this.up=[],this.loaded=0,this.changed=()=>{}}async load(t,e=""){this.base=t,this.v=e,await vh.ready;let n=this.J=await fetch(t+"index.json"+e).then(c=>c.json()),s=this.tv="?v="+n.v,r=await fetch(t+n.gr.file+s).then(c=>c.arrayBuffer()),a=n.gr.w*n.gr.h,o=new Int16Array(r,0,a),l=new Int16Array(r,a*2,n.g5.w*n.g5.h);this.far=new Float32Array(a);for(let c=0;c<a;c++)this.far[c]=o[c]/20;this.near=new Float32Array(l.length);for(let c=0;c<l.length;c++)this.near[c]=l[c]/100;this.nodes=new Map;for(let c in n.t){let[f,u,h]=c.split("_").map(Number),d=n.lv[f],p=n.t[c];this.nodes.set(c,new jf(c,f,n.x0+u*d,n.z0+h*d,d,p[1],p[2]))}for(let c of this.nodes.values()){let[f,u,h]=c.k.split("_").map(Number);c.ch=[0,1,2,3].map(d=>this.nodes.get(`${f+1}_${2*u+(d&1)}_${2*h+(d>>1)}`)).filter(Boolean)}return this.roots=[...this.nodes.values()].filter(c=>c.l===0),this.plots(),this.sat=Zf?new yh(this):new Jf(this),this}farAt(t,e){let n=this.J.gr,s=Xi((t-n.x0)/n.s,0,n.w-1.001),r=Xi((e-n.z0)/n.s,0,n.h-1.001),a=s|0,o=r|0,l=s-a,c=r-o,f=this.far,u=o*n.w+a;return(f[u]*(1-l)+f[u+1]*l)*(1-c)+(f[u+n.w]*(1-l)+f[u+n.w+1]*l)*c}plots(){let t=this.W,e=t.meta.plots,n=t.tid,s=n.length,r=this.J.g5,a=[],o=new Float32Array(s*4),l=Float32Array.from(this.near),c=(x,_)=>{let y=Xi((x+820)/r.s,0,r.w-1.001),w=Xi((_+320)/r.s,0,r.h-1.001),M=y|0,b=w|0,S=y-M,I=w-b,A=b*r.w+M;return(l[A]*(1-S)+l[A+1]*S)*(1-I)+(l[A+r.w]*(1-S)+l[A+r.w+1]*S)*I},f=cM(n.map(x=>e[x].r),c),u=[],h=[],d=[],p=2.4;f.forEach((x,_)=>{let y=x.length;o[4*_]=a.length/4,o[4*_+1]=y;let w=0;x.forEach((L,P)=>{let C=x[(P+1)%y];a.push(L.x,L.z,C.x,C.z),w+=L.x*C.z-C.x*L.z});let M=w>0?1:-1,b=u.length/3,S=(L,P)=>{let C=hr(P.x-L.x,P.z-L.z);return[(P.z-L.z)/C*M,-(P.x-L.x)/C*M]};for(let L of x)u.push(L.x,L.y,L.z),h.push(_);let I=no.triangulateShape(x.map(L=>new Wt(L.x,L.z)),[]);for(let L of I){d.push(b+L[0],b+L[1],b+L[2]);let[P,C,N]=L.map(k=>x[k]),z=(C.z-N.z)*(P.x-N.x)+(N.x-C.x)*(P.z-N.z);if(!(iM(z)<1e-6))for(let k=ps(0,Fs((bh(P.z,C.z,N.z)+320)/r.s));k<=bh(r.h-1,(ps(P.z,C.z,N.z)+320)/r.s+1);k++)for(let O=ps(0,Fs((bh(P.x,C.x,N.x)+820)/r.s));O<=bh(r.w-1,(ps(P.x,C.x,N.x)+820)/r.s+1);O++){let $=O*r.s-820,V=k*r.s-320,J=((C.z-N.z)*($-N.x)+(N.x-C.x)*(V-N.z))/z,ot=((N.z-P.z)*($-N.x)+(P.x-N.x)*(V-N.z))/z,dt=1-J-ot;J>=-.02&&ot>=-.02&&dt>=-.02&&(this.near[k*r.w+O]=J*P.y+ot*C.y+dt*N.y)}}let A=u.length/3;x.forEach((L,P)=>{let C=S(x[(P+y-1)%y],L),N=S(L,x[(P+1)%y]),z=C[0]+N[0],k=C[1]+N[1],O=hr(z,k)||1;z/=O,k/=O;let $=p/ps(.4,z*N[0]+k*N[1]);u.push(L.x+z*$,L.y,L.z+k*$),h.push(_)});for(let L=0;L<y;L++){let P=(L+1)%y;d.push(b+L,A+L,b+P,b+P,A+L,A+P)}});let v=(x,_,y,w,M)=>{let b=new ni(x,_,y,w,M);return b.needsUpdate=!0,b};Qe.uPoly.value=v(new Float32Array(a),a.length/4,1,yn,_n),Qe.uInf.value=v(o,s,1,yn,_n),Qe.uTile.value=t.tt;let g=new Me;g.setAttribute("position",new Nt(u,3)),g.setAttribute("aI",new Nt(h,1)),g.setIndex(d);let m=this.pm_=new me(g,oM());m.frustumCulled=!1,m.renderOrder=2,m.matrixAutoUpdate=!1,m.layers.enable(2),m.visible=!1,t.scene.add(m)}async get(t){t.st=1,this.busy++;try{let e=await fetch(this.base+t.k+".g"+this.tv).then(x=>{if(!x.ok)throw 0;return x.arrayBuffer()}),n=new DataView(e),s=x=>n.getUint32(4*x,!0),r=s(1),a=s(2),o=s(3),l=s(4),c=n.getFloat32(32,!0),f=n.getFloat32(36,!0),u=40,h=u+o+(-o&3),d=new Uint8Array(r*16),p=new Uint8Array(a*4);vh.decodeVertexBuffer(d,r,16,new Uint8Array(e,u,o)),vh.decodeIndexBuffer(p,a,4,new Uint8Array(e,h,l));let v=new Uint16Array(d.buffer),g=new Float32Array(r*3);for(let x=0;x<r;x++)g[3*x]=t.x-2+v[8*x]*f,g[3*x+1]=c+v[8*x+1]*f,g[3*x+2]=t.z-2+v[8*x+2]*f;let m=new Me;m.setAttribute("position",new Ue(g,3)),m.setIndex(new Ue(r<65536?new Uint16Array(new Uint32Array(p.buffer)):new Uint32Array(p.buffer),1)),m.boundingBox=t.box.clone(),m.boundingSphere=t.box.getBoundingSphere(new ti),this.up.push([t,m]),this.changed()}catch{t.st=0,t.bad=(t.bad||0)+1}this.busy--}tex(t){let e=new Je(t);return e.flipY=!1,e.colorSpace=an,e.anisotropy=this.mob?4:8,e.needsUpdate=!0,e.wrapS=e.wrapT=On,e}attach(){let t=this.mob?1:2,e=!1;for(;t--&&this.up.length;){let[n,s]=this.up.shift(),r=n.v=new me(s,this.ov||(this.ov=aM()));r.visible=!1,r.matrixAutoUpdate=!1,r.layers.set(4),r.renderOrder=-9,this.pg.add(r),n.st=2,this.loaded++,e=!0}return e}drop(t){this.pg.remove(t.v),t.v.geometry.dispose(),t.v=null,t.st=0,this.loaded--}update(){if(!this.on)return!1;let t=this.W,e=t.cam,n=e.position,s=this.film(),r=this.attach();this.t++,this.pm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.fr.setFromProjectionMatrix(this.pm);let a=t.r.getPixelRatio(),o=t.h*a/(2*Yf(e.fov*Si/360)),l=this.mob?4:2.6,c=[],f=[];if(s){let v=x=>this.fr.intersectsBox(x.box),g=x=>x.s/1016*o/ps(4,x.box.distanceToPoint(n)),m=x=>{let _=g(x);if(_>l&&x.ch.length){let y=x.ch.filter(v),w=!0;for(let M of y)M.use=this.t,M.st!==2&&(w=!1,M.st===0&&(M.bad||0)<3&&c.push([g(M)*(4-M.l),M]));if(x.st!==2&&x.st===0&&c.push([1e6,x]),w||x.st!==2&&y.every(M=>M.st===2)){for(let M of y)m(M);return}}x.st===2?f.push(x):x.st===0&&(x.bad||0)<3&&c.push([1e5+_,x])};for(let x of this.roots)v(x)&&m(x)}let u=this.shown||[],h=u.length!==f.length||f.some((v,g)=>u[g]!==v);for(let v of u)v.v&&(v.v.visible=!1);for(let v of f)v.v.visible=!0,v.use=this.t;this.shown=f,c.sort((v,g)=>g[0]-v[0]);for(let[,v]of c){if(this.busy>=(this.mob?4:8))break;v.st===0&&this.get(v)}let d=this.mob?40:127;if(this.loaded>d){let v=[...this.nodes.values()].filter(g=>g.st===2&&g.l>1&&g.use<this.t-30).sort((g,m)=>g.use-m.use);for(;this.loaded>d&&v.length;)this.drop(v.shift())}let p=!s&&this.sat.update(n,o,this.fr);return this.pending=c.length+this.busy+this.up.length+(this.sat.busy?1:0),r||h||p||this.up.length>0}light(){let t=this.W,e=o=>.2126*o.r+.7152*o.g+.0722*o.b,n=ps(0,t.sdir.y),s=t.night,r=(t.sun.intensity*n*e(t.sun.color)+t.hemi.intensity*e(t.hemi.color))/Si,a=1-Xi((t.alt-4)/22,0,1);Qe.uRef.value=1/ps(.05,r),Qe.uRs.value=(1-s)*(.34+.34*a)+s,Qe.uGrade.value=(1-s)*(1.02-.16*a)+s*.17}},Zf=(document.querySelector("meta[name=mapbox-token]")||{}).content||"",Kf=[["z14",0,0,14,1e3,974,1e3],["z16",0,0,16,1280,1254,1280],["z17a",-10240,-10240,17,1280,1254,1280],["z17b",10240,-10240,17,1280,1254,1280],["z17c",-10240,10239,17,1280,1254,1280],["z17d",10240,10239,17,1280,1254,1280]],Xf=512*2**21,xh=null,hM=async i=>R0(await fetch("../sat/"+i+".webp").then(t=>{if(!t.ok)throw 0;return t.blob()}),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),Qf=()=>(!Zf&&!xh&&(xh=[...Kf.map(i=>i[0]),"z11"].map(hM),xh.forEach(i=>i.catch(()=>{}))),xh),Jf=class{constructor(t){this.R=t,this.up=[],this.busy=0,this.n=0,this.pend=0,this.shown=[],this.ready=this.load()}xz(t,e){let n=Si*2,s=((35.8427+180)/360*Xf+t)/Xf,r=(1-Math.asinh(Yf(31.8557*Si/180))/Si)/2+e/Xf;return yh.prototype.xz.call({G:this.R.J.geo},Math.atan(Math.sinh(Si*(1-2*r)))*180/Si,s*360-180)}async load(){this.busy=1;try{let e=await Promise.all(Qf()),n=e.pop(),s=2560,r=2534,a=()=>{let h=document.createElement("canvas");h.width=s,h.height=r;let d=h.getContext("2d");return d.imageSmoothingQuality="high",[h,d]},[o,l]=a(),[c,f]=a();for(let[h,d]of[[0,l],[1,f]]){let[,,,p,v,g,m]=Kf[h],x=2**(17-p);d.drawImage(e[h],1280-v*x/2,1280-m*x/2,v*x,g*x)}Kf.forEach(([h,d,p,v],g)=>{v===17&&f.drawImage(e[g],Math.round((d+20480)/16-640),Math.round((p+20480)/16-640))}),f.globalCompositeOperation="destination-in";for(let[h,d,p,v]of[[0,0,130,0],[s,0,s-130,0],[0,0,0,130],[0,r,0,r-130]]){let g=f.createLinearGradient(h,d,p,v);g.addColorStop(0,"rgba(0,0,0,0)"),g.addColorStop(1,"#000"),f.fillStyle=g,f.fillRect(0,0,s,r)}l.drawImage(c,0,0),this.ring(o,20480,20480,20480,r*16-20480,0,96),this.ring(e[0],64e3,64e3,64e3,474*2**7,19400,150);let u=2**(21-11.5);this.ring(n,500*u,500*u,500*u,474*u,64e3*.93,90)}catch(t){console.warn("satellite pictures",t);let e=document.createElement("canvas");e.width=e.height=4;let n=e.getContext("2d");n.fillStyle="#b39a78",n.fillRect(0,0,4,4),this.ring(e,64e3,64e3,64e3,64e3,0,120)}this.busy=0,this.R.changed()}ring(t,e,n,s,r,a,o){let l=[],c=[],f=[],u=o+1;for(let v=0;v<=o;v++)for(let g=0;g<=o;g++){let m=g/o,x=v/o,_=-e+(e+s)*m,y=-n+(n+r)*x,[w,M]=this.xz(_,y);l.push(w,this.R.farAt(w,M)-(a?1.5+a/4e4:0),M),c.push(m,x)}for(let v=0;v<o;v++)for(let g=0;g<o;g++){let m=-e+(e+s)*g/o,x=-e+(e+s)*(g+1)/o,_=-n+(n+r)*v/o,y=-n+(n+r)*(v+1)/o;if(a&&m>-a&&x<a&&_>-a&&y<a)continue;let w=v*u+g;f.push(w,w+u,w+1,w+1,w+u,w+u+1)}let h=new Me;h.setAttribute("position",new Nt(l,3)),h.setAttribute("aT",new Nt(c,2)),h.setIndex(f),h.computeVertexNormals();let d=A0();d.uT.value=this.R.tex(t,!1);let p=new me(h,d);p.renderOrder=-2,p.matrixAutoUpdate=!1,this.R.sg.add(p),this.shown.push({z:t.width})}update(){return this.done||this.busy?!1:(this.done=!0,!0)}},yh=class{constructor(t){this.R=t;let e=this.G=t.J.geo;this.t=new Map,this.busy=0,this.up=[],this.n=0,this.zs=[13,t.mob?17:18];let n=this.ll(0,0),s=6500,r=2**13,a=s/111e3,o=c=>Fs((c+180)/360*r),l=c=>Fs((1-Math.asinh(Yf(c*Si/180))/Si)/2*r);this.roots=[];for(let c=o(n[1]-a*1.18);c<=o(n[1]+a*1.18);c++)for(let f=l(n[0]+a);f<=l(n[0]-a);f++)this.roots.push(this.mk(13,c,f))}xz(t,e){let n=this.G,s=(e-n.lo)*n.mlo-n.t[0],r=(t-n.la)*n.mla-n.t[1],a=(s*n.r[0]+r*n.r[2])/n.s,o=(s*n.r[1]+r*n.r[3])/n.s,l=n.w,c=0,f=0;if(l){let u=Xi((a-l.x0)/l.s,0,l.d.length-1.001),h=u|0,d=u-h;c=l.d[h][0]*(1-d)+l.d[h+1][0]*d,f=l.d[h][1]*(1-d)+l.d[h+1][1]*d}return[a-c,-o-f]}ll(t,e){let n=this.G,s=t*n.s,r=-e*n.s,a=s*n.r[0]+r*n.r[1]+n.t[0],o=s*n.r[2]+r*n.r[3]+n.t[1];return[n.la+o/n.mla,n.lo+a/n.mlo]}mk(t,e,n){let s=t+"/"+n+"/"+e,r=this.t.get(s);if(r)return r;let a=2**t,o=v=>v/a*360-180,l=v=>Math.atan(Math.sinh(Si*(1-2*v/a)))*180/Si,c=t>15?16:t>13?24:32,f=[],u=[],h=[],d=c+3;for(let v=-1;v<=c+1;v++)for(let g=-1;g<=c+1;g++){let m=Xi(g,0,c)/c,x=Xi(v,0,c)/c,[_,y]=this.xz(l(n+x),o(e+m)),w=g<0||v<0||g>c||v>c;f.push(_,this.R.farAt(_,y)-(w?25+400/(t-11):0),y),u.push(m,x)}for(let v=0;v<d-1;v++)for(let g=0;g<d-1;g++){let m=v*d+g;h.push(m,m+d,m+1,m+1,m+d,m+d+1)}let p=new Me;p.setAttribute("position",new Nt(f,3)),p.setAttribute("aT",new Nt(u,2)),p.setIndex(h),p.computeVertexNormals();{let v=p.attributes.normal;for(let g=0;g<d;g++)for(let m=0;m<d;m++){let x=Xi(m,1,d-2),_=Xi(g,1,d-2);if(x!==m||_!==g){let y=_*d+x,w=g*d+m;v.setXYZ(w,v.getX(y),v.getY(y),v.getZ(y))}}for(let g=1;g<d-1;g++)for(let m=1;m<d-1;m++)if(m===1||g===1||m===d-2||g===d-2){let x=f[3*(g*d+m)],_=f[3*(g*d+m)+2],y=12,w=(this.R.farAt(x+y,_)-this.R.farAt(x-y,_))/(2*y),M=(this.R.farAt(x,_+y)-this.R.farAt(x,_-y))/(2*y),b=1/hr(w,1,M);v.setXYZ(g*d+m,-w*b,b,-M*b)}}return p.computeBoundingBox(),p.computeBoundingSphere(),r={k:s,z:t,x:e,y:n,g:p,box:p.boundingBox,st:0,m:null,use:0},r.w=hr(f[3*(d+1)]-f[3*(d+1+c)],f[3*(d+1)+2]-f[3*(d+1+c)+2]),this.t.set(s,r),r}under(t){return!1}kids(t){return t.c||(t.c=[0,1,2,3].map(e=>this.mk(t.z+1,2*t.x+(e&1),2*t.y+(e>>1))))}async get(t){t.st=1,this.busy++;try{let e=await fetch(`https://api.mapbox.com/v4/mapbox.satellite/${t.z}/${t.x}/${t.y}@2x.jpg90?access_token=${Zf}`,{mode:"cors"}).then(s=>{if(!s.ok)throw 0;return s.blob()}),n=await R0(e,{premultiplyAlpha:"none",colorSpaceConversion:"none"});this.up.push([t,n]),this.R.changed()}catch{if(t.z===this.zs[0]){let n=document.createElement("canvas");n.width=n.height=4;let s=n.getContext("2d");s.fillStyle="#b39a78",s.fillRect(0,0,4,4),this.up.push([t,n]),this.R.changed()}else t.st=3}this.busy--}update(t,e,n){let s=!1,r=this.R.mob?2:4;for(;r--&&this.up.length;){let[d,p]=this.up.shift(),v=A0();v.uT.value=this.R.tex(p,!1),this.R.W.r.initTexture(v.uT.value),p.close&&p.close();let g=d.m=new me(d.g,v);g.renderOrder=-1,g.visible=!1,g.matrixAutoUpdate=!1,this.R.sg.add(g),d.st=2,this.n++,s=!0}let a=[],o=[],l=this.R.mob?1.7:1.25,c=d=>d.w/512*e/ps(20,d.box.distanceToPoint(t)),f=d=>{let p=c(d);if(p>l&&d.z<this.zs[1]&&!d.top&&!(d.z>14&&this.under(d))){let v=this.kids(d).filter(m=>n.intersectsBox(m.box)),g=!0;for(let m of v)m.use=this.R.t,m.st!==2&&(m.st===3?(d.top=!0,g=!1):(g=!1,m.st===0&&o.push([c(m)*(22-m.z),m])));if(g){for(let m of v)f(m);return}}d.st===2?a.push(d):d.st===0&&o.push([1e5+p,d])};for(let d of this.roots)n.intersectsBox(d.box)&&f(d);for(let d of this.shown||[])d.m&&(d.m.visible=!1);for(let d of a)d.m.visible=!0,d.use=this.R.t;let u=!this.shown||this.shown.length!==a.length||a.some((d,p)=>this.shown[p]!==d);this.shown=a,o.sort((d,p)=>p[0]-d[0]);for(let[,d]of o){if(this.busy>=(this.R.mob?6:12))break;this.get(d)}this.pend=o.length+this.busy+this.up.length;let h=this.R.mob?40:110;if(this.n>h){let d=[...this.t.values()].filter(p=>p.st===2&&p.z>14&&p.use<this.R.t-30).sort((p,v)=>p.use-v.use);for(;this.n>h&&d.length;){let p=d.shift();this.R.sg.remove(p.m),p.m.material.uT.value.dispose(),p.m.material.dispose(),p.m=null,p.st=0,this.n--}}return s||u||this.up.length>0}};var{PI:VE,min:uM,max:Mh,abs:Sh,tan:WE,atan:qE}=Math,td=(i,t,e)=>i<t?t:i>e?e:i;var Do=G,wh=mn,Eh=class{constructor(t,e,n,s,r){this.W=t,this.R=e,this.cam=n,this.PH=s,this.h=r,this.i=-1,this.p=new Do,this.q=new wh,this.rate=1.5,this.best={}}async load(){let t=this.R.base,e=this.R.v,n=this.J=await fetch(t+"flights.json"+e).then(d=>d.json());this.d=new Float32Array(await fetch(t+"flights.bin"+e).then(d=>d.arrayBuffer())),this.F=n.f;let s=this.W,r=s.meta.plots,a=s.g,o=new wh,l=new Do,c=.5/n.f,f=c/n.asp,u=this.h.mob()?.68:.85;this.best={};let h=13;for(let d in r){if(d==="225")continue;let p=r[d],v=a.at(p.c[0],p.c[1]),g=null,m=null;n.c.forEach((_,y)=>{let w=Math.ceil((_.a||0)*n.hz),M=[],b=[];for(let A=w;A<_.m;A+=6){let L=(_.o+A)*7,P=this.d;l.set(p.c[0]-P[L],v-P[L+1],p.c[1]-P[L+2]);let C=l.length();l.applyQuaternion(o.set(-P[L+3],-P[L+4],-P[L+5],P[L+6]));let N=-l.z,z=l.x/N/c,k=l.y/N/f;M.push(N>5&&Sh(z)<u&&Sh(k)<.8?(1-.55*Mh(Sh(z)*.85/u,Sh(k)))*td(150/C,.15,1.6):0),b.push(C)}let S=0,I=0;for(let A=0;A<M.length;A++)if(M[A]>.12){S++,I+=M[A];let L=(w+6*(A-S+1))/n.hz;if((!m||I>m.s)&&(m={i:y,t:L,s:I,D:b[A]}),S>=h){let P=0;for(let C=A-h+1;C<=A;C++)P+=M[C];(!g||P>g.s)&&(g={i:y,t:(w+6*(A-h+1))/n.hz,s:P,D:b[A-(h>>1)]})}}else S=I=0});let x=g||(m&&m.s>3?m:null);x&&(x.t=Mh(n.c[x.i].a||0,x.t-.4),this.best[d]=x)}return this.build(),this}pose(t,e,n,s){let r=this.J.c[t],a=td(e*this.J.hz,0,r.m-1.001),o=a|0,l=a-o,c=this.d,f=(r.o+o)*7,u=f+7;n.set(c[f]+(c[u]-c[f])*l,c[f+1]+(c[u+1]-c[f+1])*l,c[f+2]+(c[u+2]-c[f+2])*l),s.set(c[f+3],c[f+4],c[f+5],c[f+6]).slerp(this.tq||(this.tq=new wh),0),this.tq.set(c[u+3],c[u+4],c[u+5],c[u+6]),s.slerp(this.tq,l)}build(){let t=this.v=document.createElement("video");Object.assign(t,{muted:!0,playsInline:!0,crossOrigin:"anonymous",preload:"auto",loop:!1}),t.setAttribute("playsinline",""),t.setAttribute("muted","");for(let n of["seeked","loadeddata","canplay"])t.addEventListener(n,()=>{this.last=-1,this.on&&this.h.wake()});let e=this.t=new ja(t);e.colorSpace=an,e.generateMipmaps=!1,e.minFilter=e.magFilter=Ve,e.flipY=!1,this.live={live:!0,p:this.p,q:this.q,R:new te,L:new Do(this.J.f,this.J.k,1),tex:e,g:[0,0]}}src(t){let e=this.J.c[t],n=navigator.connection||{},s=n.saveData||/2g|3g/.test(n.effectiveType||""),r=Mh(this.W.w,this.W.h*this.J.asp)*uM(devicePixelRatio||1,2);return this.R.base+`f${e.id}.${r>1900&&!s?"h":"m"}.mp4`}open(t,e=0,n=null){e=Mh(e,this.J.c[t].a||0);let s=this.i!==t,r=this.PH;this.i=t,this.end=!1,s&&(this.v.src=this.src(t)),this.at=e,this.vt=void 0;let a=()=>{this.v.currentTime=e};this.v.readyState>0?a():this.v.addEventListener("loadedmetadata",a,{once:!0}),this.v.playbackRate=this.rate,this.play(),this.on=!0,this.last=-1,this.focus=n,this.put(e);let o=()=>{this.on&&this.i===t&&r.cur!==this.live&&r.show(this.live,n||this.eye(),{ms:1e3})};if(this.v.readyState>1&&!s)o();else{let l=0,c=()=>{l||(l=1,this.v.removeEventListener("canplay",c),o())};this.v.addEventListener("canplay",c),setTimeout(c,2500)}this.h.wake()}eye(){let t=new Do(0,0,-1).applyQuaternion(this.q),e=this.W.g,n=5;for(;n<340&&this.p.y+t.y*n>e.at(this.p.x+t.x*n,this.p.z+t.z*n);)n+=2;return new Do(this.p.x+t.x*n,e.at(this.p.x+t.x*n,this.p.z+t.z*n),this.p.z+t.z*n)}put(t){this.pose(this.i,t,this.p,this.q),this.live.R.setFromMatrix4((this.m4||(this.m4=new Te)).makeRotationFromQuaternion((this.qi||(this.qi=new wh)).copy(this.q).invert()))}play(){this.want=!0;let t=this.v.play();t&&t.catch(()=>{this.want=!1,this.h.ui()})}pause(){this.want=!1,this.v.pause(),this.h.ui()}seek(t){this.v.currentTime=td(t,this.J.c[this.i].a||0,this.J.c[this.i].dur-.05),this.end=!1,this.h.wake()}time(){return this.v.readyState>1?this.vt??this.v.currentTime:this.at}watch(){if(this.v.requestVideoFrameCallback&&!this.wt){this.wt=!0;let t=(e,n)=>{this.vt=n.mediaTime,this.vn=performance.now(),this.on?this.v.requestVideoFrameCallback(t):this.wt=!1};this.v.requestVideoFrameCallback(t)}}step(t){if(!this.on)return!1;let e=this.v.readyState>1&&!this.v.paused,n=this.time();return this.watch(),this.v.ended&&!this.end&&(this.end=!0,this.h.ended()),e||this.last!==n?(this.last=n,this.put(n),this.cam.ext&&this.cam.apply(),!0):!1}close(){this.on&&(this.put(this.time()),this.on=!1,this.v.pause(),this.want=!1)}};var{PI:fr,min:ji,max:nn,abs:Ki,hypot:Ji,sin:C0,cos:ed,atan:fM,atan2:Th,asin:KE,exp:fa,log:ur,sqrt:JE}=Math,Jn=16/9,Ns=(i,t,e)=>i<t?t:i>e?e:i,wi=i=>({value:i}),da=G,dM=mn,P0=te,Fo=Te,Ah=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,pa=(i,t,e)=>{let n=Ns((e-i)/(t-i),0,1);return n*n*(3-2*n)},nd=i=>(i=(i+fr)%(2*fr),i<0?i+fr:i-fr);async function pM(i,t){try{return await createImageBitmap(i,t)}catch{try{return await createImageBitmap(i)}catch{let s=new Image;return s.src=URL.createObjectURL(i),await s.decode(),s}}}var mM=`varying vec2 s;uniform mat4 uPI;uniform mat3 uCR,uRA,uRB;uniform vec3 uCP,uCA,uCB,uPL,uLA,uLB;uniform sampler2D uA,uB;
vec3 ray(out float t){vec4 p=uPI*vec4(s,-1.,1.);vec3 d=uCR*(p.xyz/p.w);float dn=d.y-uPL.x*d.x-uPL.y*d.z,h=uCP.y-uPL.x*uCP.x-uPL.y*uCP.z-uPL.z;t=dn<-1e-5?max(0.,-h/dn):1e7;return d;}
vec2 at(mat3 R,vec3 C,vec3 L,vec3 d,float t,out float v){vec3 q=R*(t<3e4?uCP+d*t-C:d);v=-q.z;vec2 n=q.xy/max(1e-4,-q.z);return n*(1.+L.y*min(dot(n,n),1.5))*L.x;}
`,Rh=class{constructor(t,e,n){this.W=t,this.cam=e,this.h=n,this.on=!1,this.cur=null,this.tr=null,this.vw={S:0,u:.5,v:.5},this.vel=[0,0],this.rec=new Map,this.fr=null,this.foc=null,this.id=null,this.push=0,this.tick=0,this.dim=1,this.house=!1}async load(t,e){this.base=t;let n=this.J=await fetch(t+"photos.json"+e).then(r=>r.json());this.tv="?v="+n.v;let s=new Fo;return this.P=n.p.map((r,a)=>{let o=new dM(r[5],r[6],r[7],r[8]);return{i:a,id:r[0],k:r[1],p:new da(r[2],r[3],r[4]),q:o,R:new P0().setFromMatrix4(s.makeRotationFromQuaternion(o.clone().invert())),L:new da(n.f[r[1]][0],n.f[r[1]][1],1),g:[r[9],r[10]],h:r[11],w:n.w[a]}}),this.build(),this}build(){let t=()=>wi(new P0),e=()=>wi(new da),n=new Uint8Array([120,130,120,255]),s=this.t0=new ni(n,1,1);s.needsUpdate=!0;let r=this.u={uPI:wi(new Fo),uCR:t(),uRA:t(),uRB:t(),uCP:e(),uCA:e(),uCB:e(),uPL:e(),uLA:e(),uLB:e(),uA:wi(s),uB:wi(s),uB2:wi(s),uSh:wi(0),uK:wi(1),uOp:wi(1),uBg:wi(0),uMk:Tt.uMk,uZ:wi(new Re)},a=new Me;a.setAttribute("position",new Nt([-1,-1,0,3,-1,0,-1,3,0],3));let o="varying vec2 s;void main(){s=position.xy;gl_Position=vec4(position.xy,0.,1.);}",l=(u,h)=>{let d=new me(a,new We({uniforms:r,vertexShader:o,fragmentShader:mM+u,depthWrite:!1,...h}));d.frustumCulled=!1;let p=new Ys;return p.add(d),p};this.qs=l(`uniform float uK,uOp,uBg,uSh;uniform sampler2D uB2;
     vec3 smp(sampler2D t,vec2 q,float v,out float cov){vec2 b=vec2(.5,${(.5/Jn).toFixed(6)}),o=max(abs(q)-b,0.);float e=length(o);cov=v>0.?1.-smoothstep(0.,.03,e):0.;vec2 c=clamp(vec2(q.x+.5,.5-q.y*${Jn.toFixed(6)}),.002,.998);vec3 a=texture2D(t,c).rgb;return e>0.?mix(a,textureLod(t,c,min(9.,3.5+e*16.)).rgb,smoothstep(0.,.02,e)):a;}
     void main(){float t;vec3 d=ray(t);float va,vb,ca,cb;vec2 qb=at(uRB,uCB,uLB,d,t,vb);vec3 b=smp(uB,qb,vb,cb);if(uSh>0.){float x_;vec3 h=smp(uB2,qb,vb,x_);b=mix(b,h,uSh);}
      if(uBg>.5){gl_FragColor=vec4(b,uOp*cb);return;}
      if(uK>=1.){gl_FragColor=vec4(b,uOp);return;}
      vec2 qa=at(uRA,uCA,uLA,d,t,va);vec3 a=smp(uA,qa,va,ca);float wa=(1.-uK)*(ca+.015),wb=uK*(cb+.015);gl_FragColor=vec4((a*wa+b*wb)/(wa+wb),uOp);}`,{transparent:!0,depthTest:!1}),this.fs=l(`uniform sampler2D uMk,uB2;uniform float uSh;uniform vec4 uZ;void main(){float t,v;vec3 d=ray(t);vec2 q=at(uRB,uCB,uLB,d,t,v);vec2 c=vec2(q.x+.5,.5-q.y*${Jn.toFixed(6)});vec4 m=texture2D(uMk,c);if(m.r<.04||m.g<.002)discard;float z=1./((m.g*255./254.)*uZ.x+uZ.y);gl_FragDepth=((uZ.z*-z+uZ.w)/z)*.5+.5;vec3 b=texture2D(uB,c).rgb;if(uSh>0.)b=mix(b,texture2D(uB2,c).rgb,uSh);gl_FragColor=vec4(b,smoothstep(.3,.7,m.r));}`,{transparent:!0,depthTest:!0});let[c,f]=this.J.z;this.zk=[1/c-1/f,1/f]}tx(t,e){let n=new Je(t);return n.flipY=!1,n.colorSpace=an,n.generateMipmaps=e,n.minFilter=e?hs:Ve,n.magFilter=Ve,n.anisotropy=e?4:1,n.wrapS=n.wrapT=On,n.needsUpdate=!0,n}async img(t,e={}){let n=await fetch(this.base+t+this.tv);if(!n.ok)throw Error(t);return pM(await n.blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none",...e})}want(t){let e=this.rec.get(t),n=this.P[t];return e||(e={i:t,use:0,lo:null,mk:null,hi:null,st:0},this.rec.set(t,e),e.p=Promise.all([this.img("q"+n.id+".webp"),this.img("m"+n.id+".webp")]).then(([s,r])=>(e.lo=this.tx(s,!0),e.mk=this.tx(r,!1),this.W.r.initTexture(e.lo),this.W.r.initTexture(e.mk),s.close&&s.close(),r.close&&r.close(),e)).catch(s=>{throw this.rec.delete(t),s})),e.use=++this.tick,e}full(t){if(t.st)return;t.st=1;let e=this.h.mob()&&(navigator.deviceMemory||4)<4;this.img("p"+this.P[t.i].id+".webp",e?{resizeWidth:2560,resizeHeight:1440,resizeQuality:"high"}:{}).then(n=>{t.im=n,t.st=2,this.h.wake()}).catch(()=>{t.st=0})}trim(){let t=new Set([this.cur,this.tr&&this.tr.a,this.tr&&this.tr.b].filter(a=>a&&!a.live).map(a=>a.i)),e=this.h.mob(),n=[...this.rec.values()].filter(a=>!t.has(a.i)).sort((a,o)=>a.use-o.use),s=n.filter(a=>a.hi).length;for(let a of n)a.hi&&s>(e?0:2)&&(a.hi.dispose(),a.hi=null,a.st=0,s--);let r=n.filter(a=>a.lo).length;for(let a of n)a.lo&&r>(e?8:24)&&(a.lo.dispose(),a.mk.dispose(),a.hi&&a.hi.dispose(),this.rec.delete(a.i),r--)}az(t,e){return Th(t.p.x-e.x,t.p.z-e.z)}F(t,e){return new da(t,this.W.g.at(t,e),e)}see(t,e){let n=e.clone().sub(t.p).applyMatrix3(t.R),s=-n.z;if(s<4)return null;let r=n.x/s,a=n.y/s,o=(1+t.L.y*ji(r*r+a*a,1.5))*t.L.x;return{u:r*o+.5,v:.5-a*o*Jn,d:s}}ringOf(t){return(this.J.pl[t]||[]).map(([e,n])=>({i:e,s:n}))}around(t,e){let n=null,s=1e9;for(let o of this.J.sp){let l=Ji(o[0]-t,o[1]-e);l<s&&(s=l,n=o)}let r=[];if(n&&s<60)for(let o=2;o<n.length;o+=2)r.push({i:n[o],s:n[o+1]/100});let a=this.F(t,e);return r.filter(o=>{let l=this.see(this.P[o.i],a);return l&&l.u>.03&&l.u<.97&&l.v>.05&&l.v<.97})}wideOf(t,e){let n=null,s=1e9;for(let o of this.J.sw){let l=Ji(o[0]-t,o[1]-e);l<s&&(s=l,n=o)}let r=[];if(n&&s<70)for(let o=2;o<n.length;o+=2)r.push({i:n[o],s:n[o+1]/100});let a=this.F(t,e);return r.filter(o=>{let l=this.see(this.P[o.i],a);return l&&l.u>.05&&l.u<.95&&l.v>.06&&l.v<.94})}choose(t,e,n,s){let r=null;for(let a of t){if(a.i===s)continue;let o=a.s*(n===void 0?1:.45+.55*ed(nd(this.az(this.P[a.i],e)-n)));(!r||o>r.s)&&(r={i:a.i,s:o})}return r&&r.s>.05?r.i:null}spot(t,e){let n=null;for(let s of this.J.sp){let r=Ji(s[0]-t,s[1]-e);s[3]>=25&&(!n||r<n.d)&&(n={d:r,x:s[0],z:s[1]})}return n}plot(t,e={}){let n=this.W.meta.plots[t],s=this.F(n.c[0],n.c[1]),r=this.ringOf(t),a=e.i??this.choose(r,s,e.az);return e.az===void 0&&r.length&&e.i===void 0&&(a=r[0].i),a==null?!1:(this.id=t,this.open(a,s,{ring:r,box:this.box(this.P[a],n.r,t==="225"?11:2),...e}))}ground(t,e,n={}){let s=n.wide?this.wideOf(t,e):this.around(t,e),r=this.F(t,e),a=this.choose(s,r,n.az,n.not);if(a==null&&n.wide&&(s=this.around(t,e),a=this.choose(s,r,n.az,n.not)),a==null){let o=this.spot(t,e);if(!o||o.d>(n.reach||140)||(s=this.around(o.x,o.z),r=this.F(o.x,o.z),a=this.choose(s,r,n.az,n.not),a==null))return!1}return this.id=null,this.open(a,r,{ring:s,...n})}group(t,e,n={}){let s=(this.J.gp[t]||[]).map(([c,f])=>({i:c,s:f}));if(!s.length)return!1;let r=0,a=0;for(let c=0;c<e.length;c+=2)r+=e[c],a+=e[c+1];let o=this.F(2*r/e.length,2*a/e.length),l=n.az===void 0?s[0].i:this.choose(s,o,n.az)??s[0].i;return this.id=null,this.boxR=e,this.open(l,o,{ring:s,box:this.box(this.P[l],e,2),fill:this.h.mob()?.92:.72,...n})}box(t,e,n=0){let s=9,r=-9,a=9,o=-9;for(let l=0;l<e.length;l+=2)for(let c of[0,n]){let f=this.F(e[l],e[l+1]);f.y+=c;let u=this.see(t,f);u&&(s=ji(s,u.u),r=nn(r,u.u),a=ji(a,u.v),o=nn(o,u.v))}return r>s?{a:s,b:r,c:a,d:o}:null}aim(t,e,n){let s=this.fr||(this.fr={...this.h.free()}),r=s.W-s.cl-s.cr,a=s.H-s.ct-s.cb,o=this.lo(t),l=this.hi(t),c=o*(n.zoom||1),f=.5,u=.5,h=e&&this.see(t,e);if(h&&(f=h.u,u=h.v),n.S)c=n.S;else if(n.box){let d=n.box,p=n.fill||(this.h.mob()?.74:.46);c=ji(p*r/nn(.02,d.b-d.a),p*a*Jn/nn(.02,d.d-d.c)),f=(d.a+d.b)/2,u=(d.c+d.d)/2}return{S:Ns(c,o,nn(o,ji(l*.72,o*2.1))),u:f,v:u}}async open(t,e,n={}){let s=this.seq=(this.seq||0)+1,r=setTimeout(()=>this.h.busy(!0),220),a;try{a=await this.want(t).p}catch{return clearTimeout(r),this.h.busy(!1),!1}return clearTimeout(r),this.h.busy(!1),s!==this.seq?!1:(this.show(this.P[t],e,n),this.full(a),this.trim(),this.near(),!0)}show(t,e,n={}){this.tr&&this.finish(),t.live&&(this.seq=(this.seq||0)+1),this.ring=n.ring||[],this.foc=e;let s=this.W.cam,r=this.on,a=this.aim(t,e,n);if(this.vel=[0,0],this.held=0,this.cur===t&&this.on){this.pan=n.still?null:{f:{...this.vw},t:a,k:0},n.still&&Object.assign(this.vw,a),this.h.shown(t),this.h.wake();return}let o={p:s.position.clone(),q:s.quaternion.clone(),m:s.projectionMatrix.clone()},l=o.p.distanceTo(e),c=t.p.distanceTo(e);this.vw=a,this.pan=null,this.push=0,this.tr={a:r?this.cur:null,b:t,from:o,t:0,ms:n.still||this.h.still()?0:n.ms||Ns(820+260*Ki(ur(nn(1,l)/nn(1,c))),820,1600),F:e.clone(),out:!1},this.on=!0,this.cam.tw=null,this.cam.spin=!1,this.cam.ext=f=>this.drive(f),r||this.h.enter(),this.h.shown(t),this.plane(e),this.mask(null),this.W.relabel(t.live?null:t.w),this.tr.ms===0&&this.finish(),this.h.wake()}near(){clearTimeout(this.nt),this.nt=setTimeout(()=>{if(!(!this.on||!this.cur||this.cur.live))for(let t of[1,-1]){let e=this.next(t);e!=null&&this.want(e).p.catch(()=>{})}},900)}plane(t){let e=this.W.g,n=45,s=(e.at(t.x+n,t.z)-e.at(t.x-n,t.z))/(2*n),r=(e.at(t.x,t.z+n)-e.at(t.x,t.z-n))/(2*n),a=0,o=0;for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let f=t.x+l*15,u=t.z+c*15;a+=e.at(f,u)-s*f-r*u,o++}this.u.uPL.value.set(s,r,a/o)}next(t){let e=this.foc;if(!e||!this.cur)return null;let n=this.az(this.cur,e),s=null;for(let r of this.ring){if(r.i===this.cur.i)continue;let a=nd(this.az(this.P[r.i],e)-n)*t;a<=0&&(a+=2*fr),a<.12&&(a+=2*fr),(!s||a<s.q)&&(s={q:a,i:r.i})}return s&&s.i}turn(t){let e=this.next(t);if(e==null)return!1;let n=this.id&&this.W.meta.plots[this.id],s=this.cur.p.distanceTo(this.foc),r=n?this.box(this.P[e],n.r,this.id==="225"?11:2):null;return this.open(e,this.foc,r?{ring:this.ring,box:r}:{ring:this.ring,S:this.vw.S*this.P[e].p.distanceTo(this.foc)/s}),!0}lo(t){let e=this.fr||this.h.free(),n=e.W-e.l-e.r,s=e.H-e.t-e.b;return nn(n,s*Jn)*1.012}hi(t){return t.live?this.lo(t)*2:nn(this.lo(t)*1.9,1.35*3840/this.W.r.getPixelRatio())}mid(){let t=this.fr;return[(t.cl+t.W-t.cr)/2,(t.ct+t.H-t.cb)/2]}clamp(){let t=this.tr?this.tr.b:this.cur,e=this.fr,n=this.vw;n.S=Ns(n.S,this.lo(t),this.hi(t));let s=.994*.5*n.S,r=s/Jn,[a,o]=this.mid(),l=a+(.5-n.u)*n.S,c=o+(.5-n.v)*n.S/Jn,f=Ns(l,e.W-e.r-s,e.l+s),u=Ns(c,e.H-e.b-r,e.t+r);return this.ov=[l-f,c-u],n.u=.5-(f-a)/n.S,n.v=.5-(u-o)*Jn/n.S,[f,u]}proj(t,e,n,s,r){let a=this.W,o=2,l=9e3,c=2*t.L.x*e;return r.set(c/a.w,0,1-2*n/a.w,0,0,c/a.h,2*s/a.h-1,0,0,0,-(l+o)/(l-o),-2*l*o/(l-o),0,0,-1,0)}drive(t){this.fr||(this.fr={...this.h.free()});let e=this.tr,n=e?e.b:this.cur,[s,r]=this.clamp(),a=this.m1||(this.m1=new Fo);this.proj(n,this.vw.S,s,r,a);let o=n.p,l=n.q;if(e&&e.t<1){let u=Ah(e.t),h=e.F,d=e.to||{p:o,q:l,m:a},p=e.from,v=p.p.clone().sub(h),g=d.p.clone().sub(h),m=Ji(v.x,v.z),x=Ji(g.x,g.z),_=Th(v.x,v.z),y=nd(Th(g.x,g.z)-_),w=_+y*u,M=fa(ur(nn(1,m))*(1-u)+ur(nn(1,x))*u),b=fa(ur(nn(1,v.y))*(1-u)+ur(nn(1,g.y))*u);o=new da(h.x+M*C0(w),h.y+b,h.z+M*ed(w)),l=p.q.clone().slerp(d.q,u);let S=this.m2||(this.m2=new Fo),I=S.elements,A=p.m.elements,L=d.m.elements;for(let k=0;k<16;k++)I[k]=A[k]+(L[k]-A[k])*u;let P=(k,O,$)=>{let V=h.clone().sub(k).applyQuaternion(O.clone().invert());return V.z>-1?null:[($[0]*V.x+$[8]*V.z)/-V.z,($[5]*V.y+$[9]*V.z)/-V.z]},C=P(p.p,p.q,A),N=P(d.p,d.q,L),z=P(o,l,I);C&&N&&z&&nn(Ki(C[0]),Ki(C[1]))<1.6&&(I[8]+=z[0]-(C[0]+(N[0]-C[0])*u),I[9]+=z[1]-(C[1]+(N[1]-C[1])*u)),t.projectionMatrix.copy(S)}else t.projectionMatrix.copy(a);t.position.copy(o),t.quaternion.copy(l),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.fov=2*fM(1/t.projectionMatrix.elements[5])*180/fr,t.near=2,t.far=9e3,t.updateMatrixWorld(),Tt.uCam.value.copy(t.position),this.W.skyMesh.position.copy(t.position);let c=new da(0,0,-1).applyQuaternion(t.quaternion),f=Th(-c.x,-c.z);Tt.uAz.value.set(ed(f),C0(f)),this.a=f,Tt.uTall.value=Ns(.62/nn(.2,-c.y),1,1.75)}mask(t){let e=t&&!t.live&&this.rec.get(t.i);if(!e||!e.mk){Tt.uMl.value.w=0;return}Tt.uMk.value=e.mk,Tt.uMl.value.set(t.L.x,t.L.y,Jn,1)}finish(){let t=this.tr;if(t){if(this.tr=null,t.out){this.shut(),t.then&&t.then();return}this.cur=t.b,this.fresh=0,this.mask(this.cur),this.cam.apply(),this.h.landed(this.cur),this.h.wake()}}done(){return new Promise(t=>{let e=()=>this.tr?setTimeout(e,60):t();e()})}drift(t,e){if(!this.cur)return;let n={...this.vw},s=n.S,r=this.foc&&this.see(this.cur,this.foc),a=t>1?1-1/t:0;this.pan={f:n,t:{S:s*t,u:r?n.u+(r.u-n.u)*a:n.u,v:r?n.v+(r.v-n.v)*a:n.v},k:0,ms:e,lin:!0},this.h.wake()}leave(t,e={}){if(!this.on||(this.tr&&this.finish(),!this.on))return!1;this.seq=(this.seq||0)+1;let n=this.cam,s=this.W.cam,r=n.ext,a={p:s.position.clone(),q:s.quaternion.clone(),m:s.projectionMatrix.clone()},o=this.cur,l=this.foc?this.foc.clone():this.F(o.g[0],o.g[1]);Tt.uTall.value=1,n.ext=null,Object.assign(n.s,t),n.limits(),n.v={x:0,z:0,a:0,p:0},n.apply();let c={p:s.position.clone(),q:s.quaternion.clone(),m:s.projectionMatrix.clone()};return n.ext=r,this.W.relabel(),this.mask(null),this.tr={a:null,b:o,from:a,to:c,t:0,ms:e.still||this.h.still()?0:e.ms||1250,F:l,out:!0,then:e.then},this.plane(l),this.tr.ms===0?this.finish():n.apply(),this.h.wake(),!0}shut(){this.on=!1,this.cur=null,this.tr=null,this.id=null,this.foc=null,Tt.uTall.value=1,this.mask(null),this.W.relabel(),this.cam.ext=null,this.cam.apply(),this.h.left(),this.trim(),this.h.wake()}step(t){if(!this.on)return!1;let e=!1,n=this.h.free(),s=this.fr||(this.fr={...n});for(let o in n){let l=n[o]-s[o];Ki(l)>.4?(s[o]=o==="W"||o==="H"||this.h.still()?n[o]:s[o]+l*(1-fa(-t*10)),e=!0):s[o]=n[o]}let r=this.tr;if(r&&(r.t=ji(1,r.t+t*1e3/nn(1,r.ms)),e=!0,r.t>=1&&(this.finish(),!this.on)))return!0;if(this.pan){let o=this.pan;o.k=ji(1,o.k+t*1e3/(o.ms||550));let l=o.lin?o.k:Ah(o.k);this.vw.S=fa(ur(o.f.S)*(1-l)+ur(o.t.S)*l),this.vw.u=o.f.u+(o.t.u-o.f.u)*l,this.vw.v=o.f.v+(o.t.v-o.f.v)*l,o.k>=1&&(this.pan=null),e=!0}else if(!this.hold&&Ji(...this.vel)>12){this.shift(this.vel[0]*t,this.vel[1]*t);let o=fa(-t*5);this.vel[0]*=o,this.vel[1]*=o,e=!0}if(this.cur&&this.cur.live&&!this.tr&&!this.pan&&!this.hold&&performance.now()-(this.held||0)>2600){let o=this.foc&&this.see(this.cur,this.foc),l=o&&o.u>0&&o.u<1?o.u:.5,c=o&&o.v>0&&o.v<1?o.v:.5,f=1-fa(-t*2),u=(l-this.vw.u)*f,h=(c-this.vw.v)*f;if(Ki(u)+Ki(h)>2e-4){let d=this.vw.u,p=this.vw.v;this.vw.u+=u,this.vw.v+=h,this.clamp(),Ki(this.vw.u-d)+Ki(this.vw.v-p)>1e-4&&(e=!0)}}let a=this.cur&&!this.tr&&!this.cur.live?this.rec.get(this.cur.i):null;return a&&(a.im&&!a.hi&&(a.hi=this.tx(a.im,!0),this.W.r.initTexture(a.hi),a.im.close&&a.im.close(),a.im=null,this.fresh=0,e=!0),a.hi&&this.fresh<1&&(this.fresh=ji(1,this.fresh+t/.35),e=!0)),e&&this.cam.apply(),e}shift(t,e){this.vw.u-=t/this.vw.S,this.vw.v-=e*Jn/this.vw.S,this.clamp()}drag(t,e,n,s){if(this.tr||!this.cur)return;if(this.held=performance.now(),this.cur.live){this.hold=n,n&&(this.pan=null,this.shift(t,e),this.cam.apply());return}if(!n){this.hold=!1;let l=this.push,c=this.pv;this.push=0,l>64&&c&&this.beyond(c);return}this.hold||(this.hold=!0,this.vel=[0,0],this.push=0),this.pan=null,this.shift(t,e);let r=this.ov||[0,0],a=Ji(r[0],r[1]);a>.5?(this.push+=a,this.pv=[-r[0],-r[1]]):this.push=nn(0,this.push-Ji(t,e));let o=nn(.008,s||.016);this.vel=[this.vel[0]*.6+.4*t/o,this.vel[1]*.6+.4*e/o],this.cam.apply()}beyond(t){let e=this.fr,n=this.W,s=Ji(t[0],t[1])||1,[r,a]=this.mid(),o=(e.W-e.cl-e.cr)/2,l=(e.H-e.ct-e.cb)/2,c=ji(o/nn(.01,Ki(t[0]/s)),l/nn(.01,Ki(t[1]/s)))*1.18,f=this.cam.plane(r+t[0]/s*c,a+t[1]/s*c,this.foc?this.foc.y:0);if(!f)return;let u=this.cur,h=this.F(u.g[0],u.g[1]),d=f[0],p=f[1],v=u.p.distanceTo(h)*1.1,g=Ji(d-h.x,p-h.z);g>v&&(d=h.x+(d-h.x)*v/g,p=h.z+(p-h.z)*v/g),this.ground(d,p,{az:this.az(u,h),not:u.i,reach:70,zoom:this.vw.S/this.lo(u)})&&this.h.moved()}zoom(t,e,n){if(this.tr||!this.cur)return;let s=this.vw,r=this.lo(this.cur),a=this.hi(this.cur),o=s.S,l=o*n;if(this.pan=null,this.vel=[0,0],this.cur.live&&(this.held=performance.now()),n<1&&o<=r*1.004){if(this.cur.live)return;this.back=(this.back||1)*n,this.back<.82&&(this.back=1,this.h.up());return}if(this.back=1,n>1&&o>=a*.998){if(this.cur.live)return;this.deep=(this.deep||1)*n,this.deep>1.25&&(this.deep=1,this.closer(t,e));return}this.deep=1;let[c,f]=this.mid(),u=Ns(l,r,a);s.u+=(t-c)*(1/o-1/u),s.v+=(e-f)*Jn*(1/o-1/u),s.S=u,this.clamp(),this.cam.apply()}closer(t,e){let n=this.cam.hit(t,e);if(!n)return;let s=this.F(...n),r=this.P[this.cur.i].p.distanceTo(s),a=this.az(this.cur,s),o=this.around(n[0],n[1]).filter(c=>c.i!==this.cur.i&&this.P[c.i].p.distanceTo(s)<r*.72),l=this.choose(o,s,a);if(l!=null){let c=this.P[l];this.id=null,this.open(l,s,{ring:this.around(n[0],n[1]),S:this.vw.S*c.p.distanceTo(s)/r*1.12}),this.h.moved()}}wider(){let t=this.cur;if(!t||t.live)return!1;let e=(this.foc||this.F(t.g[0],t.g[1])).clone(),n=t.p.distanceTo(e),s=this.wideOf(e.x,e.z),r=this.choose(s.filter(o=>o.i!==t.i&&this.P[o.i].p.distanceTo(e)>n*1.4),e,this.az(t,e));if(r==null)return!1;let a=this.P[r];return this.open(r,e,{ring:s,S:this.vw.S*a.p.distanceTo(e)/n*.62}),!0}tapZoom(t,e){if(this.tr||!this.cur)return;let n=this.lo(this.cur),s=this.hi(this.cur),r=this.vw,a=r.S>n*1.7?n:ji(s,r.S*2),[o,l]=this.mid(),c={S:a,u:r.u+(t-o)*(1/r.S-1/a),v:r.v+(e-l)*Jn*(1/r.S-1/a)};this.pan={f:{...r},t:c,k:0},this.h.wake()}async shot(t,e,n,s,r,a){let o=this.cur,l=this.ringOf(t),c=o&&!o.live&&l.some(g=>g.i===o.i)?o.i:l[0].i,f=this.P[c],u=this.W,h=u.meta.plots[t],d=this.F(h.c[0],h.c[1]),p;try{p=await this.want(c).p,this.full(p);for(let g=0;g<80&&!p.hi&&!p.im;g++)await new Promise(m=>setTimeout(m,100))}catch{return!1}this.tr&&await this.done(),p.im&&!p.hi&&(p.hi=this.tx(p.im,!0),u.r.initTexture(p.hi),p.im.close&&p.im.close(),p.im=null);let v={on:this.on,cur:this.cur,vw:this.vw,fr:this.fr,foc:this.foc,fresh:this.fresh,ext:this.cam.ext,house:this.house,w:u.w,h:u.h,pr:u.r.getPixelRatio()};return u.resize(e,n,1),this.fr={W:e,H:n,l:0,r:0,t:0,b:0,cl:40,cr:40,ct:60,cb:40},this.on=!0,this.cur=f,this.foc=d,this.fresh=1,this.house=s,this.vw=this.aim(f,d,{box:this.box(f,h.r,s?11:2),fill:s?.62:.6}),this.cam.ext=g=>this.drive(g),this.cam.apply(),this.mask(f),u.relabel(f.w),a&&a(),this.render(),r.drawImage(u.r.domElement,0,0,e,n),Object.assign(this,{on:v.on,cur:v.cur,vw:v.vw,fr:v.fr,foc:v.foc,fresh:v.fresh,house:v.house}),this.cam.ext=v.ext,u.resize(v.w,v.h,v.pr),v.on?(this.mask(v.cur),u.relabel(v.cur.live?null:v.cur.w)):(this.mask(null),u.relabel(),Tt.uTall.value=1),this.cam.apply(),!0}tex(t){if(t.tex)return[t.tex,t.tex,0];let e=this.rec.get(t.i);return e&&e.lo?[e.lo,e.hi||e.lo,e.hi?1:0]:[this.t0,this.t0,0]}quad(t,e,n,s,r,a){let o=this.u,[l,c,f]=this.tex(n),u=new Fo().makeRotationFromQuaternion(t.quaternion);if(o.uPI.value.copy(t.projectionMatrixInverse),o.uCR.value.setFromMatrix4(u),o.uCP.value.copy(t.position),o.uRB.value.copy(n.R),o.uCB.value.copy(n.p),o.uLB.value.copy(n.L),o.uB.value=l,o.uB2.value=c,o.uSh.value=f*(this.cur===n&&!this.tr?pa(0,1,this.fresh):1),e){let[h,d,p]=this.tex(e);o.uA.value=p?d:h,o.uRA.value.copy(e.R),o.uCA.value.copy(e.p),o.uLA.value.copy(e.L)}o.uK.value=e?s:1,o.uOp.value=r,o.uBg.value=a?1:0,this.W.r.render(this.qs,t)}render(){let t=this.W,e=t.r,n=t.cam,s=this.tr,r=s?s.b:this.cur;if(e.info.reset(),!r)return t.render();let a=e.shadowMap.enabled,o=t.scene.background,l=1;if(s&&(s.out||!s.a)){let c=Ah(s.t),f=s.out?1-pa(.05,.7,c):pa(.3,.92,c);f<.999?(e.autoClear=!0,t.render(),e.autoClear=!1):e.autoClear=!0,n.layers.set(0),this.quad(n,null,r,1,f,!0),e.autoClear=!1,l=s.out?0:pa(.86,1,s.t)}else e.autoClear=!0,n.layers.set(0),this.quad(n,s?s.a:null,r,s?pa(.12,.88,Ah(s.t)):1,1,!1),e.autoClear=!1,s&&(l=pa(.86,1,s.t));if(l>0){s&&this.mask(r);{let d=n.projectionMatrix.elements,p=e.getPixelRatio();Tt.uMs.value.set(2/(t.w*p*d[0]),2/(t.h*p*d[5]),(-1+d[8])/d[0],(-1+d[9])/d[5])}let c=Qe.uPG.value,f=Tt.uLab.value,u=t.pU.uK.value,h=Tt.uNight.value;if(Tt.uNight.value=0,Qe.uMax.value=.34,Qe.uPG.value=c*l,Tt.uLab.value=f*l,t.pU.uK.value=u*l,e.shadowMap.enabled=!1,n.layers.set(2),r.live&&(n.layers.enable(4),this.house&&n.layers.enable(3)),e.clearDepth(),e.render(t.scene,n),Qe.uPG.value=c,Tt.uLab.value=f,t.pU.uK.value=u,Tt.uNight.value=h,Qe.uMax.value=.56,e.shadowMap.enabled=a,this.house&&!s&&!r.live){let d=this.u,p=n.projectionMatrix.elements;e.clearDepth(),n.layers.set(3),e.render(t.scene,n),d.uZ.value.set(this.zk[0],this.zk[1],p[10],p[14]),e.shadowMap.enabled=!1,n.layers.set(0),e.render(this.fs,n),e.shadowMap.enabled=a}s&&this.mask(null)}n.layers.set(0),n.layers.enable(1),e.autoClear=!0,t.scene.background=o}};var Oo=new URL(import.meta.url).search,Z=i=>document.getElementById(i),ri=new URLSearchParams(location.search),gM=new URLSearchParams(location.hash.slice(1)),ze=document.documentElement,vM="962797033330",hd="+962797033330",Ih=location.origin+location.pathname.replace(/index\.html$/,"");var bM="https://maps.app.goo.gl/y7iQ64bgqMbDWtWJA",mr={get(i){try{return localStorage.getItem("gl3d_"+i)}catch{return null}},set(i,t){try{localStorage.setItem("gl3d_"+i,t)}catch{}}},R={v:"home",pid:null,gid:-1,crit:null,res:null,near:!1,q:"",chip:"",sort:"asc",list:[],h:12,day:0,live:!0,o:{...Df},season:0,eye:1,hov:null,tv:ri.has("tv"),still:matchMedia("(prefers-reduced-motion:reduce)").matches,home:!0,hero:!0},oe=null,Lt=null,j=null,Ce=!1;var F=Ze.ar,Ke,vt,et,W,_e,zs;var Zt=!1,Dh,ud=[],Ti="peek",ms=0,Yn={},Ae=!0,ba=0,Fh=0,z0=0,Un=null,Yi=null,ks=null,Us=0,Hn=null,sd=[],ke=null,ma=null,I0=0,gs=1,Hh=matchMedia("(pointer:coarse)").matches,Gn=(i,t,e)=>i<t?t:i>e?e:i,L0=(i,t,e)=>{let n=Gn((e-i)/(t-i),0,1);return n*n*(3-2*n)},H0=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),bs=i=>`https://wa.me/${vM}?text=${encodeURIComponent(i)}`;var D0=i=>{let t=Math.round(i*60);return Math.floor(t/60)%24+":"+String(t%60).padStart(2,"0")},kn=(i,t="",e="")=>{let n=[i&&"plot="+i,e,F===Ze.en&&"lang=en"].filter(Boolean).join("&");return Ih+(n?"?"+n:"")+(t?"#"+t:"")},G0=i=>`https://www.google.com/maps/dir/?api=1&destination=${i.ll[0]},${i.ll[1]}`,V0=i=>!!i&&Object.entries(Ke.vst[i]||{}).every(([t,e])=>vt[t]&&vt[t].st===e),Gh=i=>F===Ze.en?i.replace(/،/g,","):i,Hs=i=>i.a?`${Nn(i.a)} ${F.m2}`:"",wa=i=>Nn(Math.round(i.a*Ke.price/10)*10),xM=()=>{let i=Cf();return[[i.y,i.m,i.d],[i.y,6,21],[i.y,12,21]]},Vh=()=>xM()[R.day];function Vn(i,t=!0){R.h=i;let e=Vh();et.setSun(e[0],e[1],e[2],i),oe&&oe.light();let n=et.night>.55?"1":"0";ze.dataset.n!==n&&(ze.dataset.n=n,document.querySelector("meta[name=theme-color]").content=n==="1"?"#152132":"#eef3f0"),t&&W0(),et.sunMark(Us),Ae=!0,Wh()}function Nh(i,t=1200,e){if(R.still||t<=0){Vn(i),e&&e();return}Un={a:R.h,b:i,t:0,ms:t,then:e},ce()}function fd(){let i=Vh();ma=E0(i[0],i[1],i[2],F.dir==="rtl"),Z("sD").innerHTML=ma.svg+'<i id="sK"></i>',et&&et.path(i[0],i[1],i[2]),Z("sS").innerHTML=F.days.map((t,e)=>`<button data-a="day" data-i="${e}" class="${R.day===e?"on":""}">${t}</button>`).join(""),W0()}function W0(){if(!ma)return;let i=R.h,[t,e]=[ma.r,ma.s],n=F.parts,s=i<t-1.3||i>=21.5?0:i<t+.1?1:i<t+2.6?2:i<11.6?3:i<14.2?4:i<e-.7?5:i<e+.45?6:7;Z("sT").textContent=D0(i),Z("sP").textContent=n[s];let[r,a]=ma.at(Gn(i,si,Ds));a=Math.min(a,.74),r=Gn(r,.035,.965);let o=Z("sK");o.style.cssText=`position:absolute;left:${r*100}%;top:${a*100}%;width:26px;height:26px;margin:-13px;border-radius:50%;background:${et&&et.alt>-1?"var(--go)":"var(--bg)"};border:2px solid ${et&&et.alt>-1?"var(--bg)":"var(--go)"};box-shadow:0 0 0 1.5px var(--go)`,Z("sD").setAttribute("aria-valuenow",Math.round(i*60)),Z("sD").setAttribute("aria-valuetext",D0(i)+" "+n[s]),Z("sD").setAttribute("aria-label",F.sunT)}function _M(){let i=Z("sD"),t=!1,e=s=>{let r=i.getBoundingClientRect(),a=Gn((s-r.left)/r.width,0,1);F.dir==="rtl"&&(a=1-a),R.live=!1,Un=null,Vn(si+a*(Ds-si)),ce()};i.addEventListener("pointerdown",s=>{ke||(t=!0,i.setPointerCapture(s.pointerId),Z("sunbar").classList.add("open"),ga=1,e(s.clientX),sn(!1))}),i.addEventListener("pointermove",s=>t&&e(s.clientX));let n=()=>{t=!1,ga=0,ce()};i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("keydown",s=>{let r=(s.key==="ArrowRight"?1:s.key==="ArrowLeft"?-1:0)*(F.dir==="rtl"?-1:1)||(s.key==="ArrowUp"?1:s.key==="ArrowDown"?-1:0);r&&(s.preventDefault(),R.live=!1,Vn(Gn(R.h+r*.25,si,Ds)),ce())})}var ga=0;function ce(){z0=performance.now(),!ba&&!document.hidden&&(Fh=performance.now(),ba=requestAnimationFrame(qh))}var Wh=()=>{!ba&&!document.hidden&&(Fh=performance.now(),ba=requestAnimationFrame(qh))},yM=i=>!R.still&&(R.tv||ke||i-z0<45e3),Ch=0,Ph=[];function qh(i){ba=-1;let t=(i-Fh)/1e3;Fh=i,t=Gn(t,0,.1);let e=!1;if(W.step(t)&&(e=!0,Ae=!0),Lt&&Lt.step(t)&&(e=Ae=!0,Bs()),j&&j.step(t)&&(e=Ae=!0),j){let a=j.house=j.on&&!!_e.pl;a!==ld&&(ld=a,a?sg():Vn(R.h)),Ma&&!j.tr&&j.on&&wd()}let n=j&&j.on&&!j.tr,s=Lt&&Lt.on;if(Ai&&HM(t)&&(e=Ae=!0),oe&&oe.on&&(!n||s)&&!Ma&&(Ae||oe.pending||oe.sat.up.length)&&oe.update()&&(Ae=!0),Un){Un.t+=t*1e3;let a=Gn(Un.t/Un.ms,0,1),o=a<.5?2*a*a:1-(-2*a+2)**2/2;if(Vn(Un.a+(Un.b-Un.a)*o),e=!0,a>=1){let l=Un.then;Un=null,l&&l()}}Yi&&(Yi.t+=t,Tt.uGrow.value=Gn(Yi.t/Yi.d,0,1),et.dirtyShadow=!0,Ae=e=!0,Yi.t>=Yi.d&&(Yi=null,Tt.uGrow.value=1)),ks!==null&&(ks+=t/.9,_e.grow(ks),Ae=e=!0,ks>=1&&(ks=null)),dd(t)&&(e=Ae=!0),Math.abs(ga-Us)>.01?(Us+=(ga-Us)*(1-Math.exp(-t*6)),et.sunMark(Us),e=Ae=!0):Us!==ga&&(Us=ga,et.sunMark(Us),Ae=!0),ke&&ke.tick&&ke.tick(t);let r=!n&&yM(i);if(r&&(Tt.uTime.value+=t,!e&&Zt?Ch^=1:Ch=0,(!Ch||e)&&(Ce||et.moveCars(e||!Zt?t:t*2),Ae=!0)),Ae&&!(Ch&&!e)){if(et.dirtyShadow){let a=W.s;j&&j.on&&j.foc?et.fitShadow(j.foc.x,j.foc.z,120):W.k>.55&&W.st?et.fitShadow(W.st.x,W.st.z,190):et.fitShadow(a.x,a.z,a.D)}if(j&&j.on?j.render():et.render(),MM(),Ae=!1,(e||r)&&(Ph.push(t),Ph.length>=24)){let a=Ph.slice().sort((o,l)=>o-l)[12];Ph=[],a>.036&&gs>(Zt?.9:1)&&++I0>1&&(I0=0,gs=Math.max(Zt?.9:1,gs-.3),et.resize(et.w,et.h,gs),Ae=!0)}}ba=e||r||Ae||Ai||ke||oe&&oe.on&&(!n||s)&&(oe.pending||oe.sat.up.length)?requestAnimationFrame(qh):0}function dd(i){let t=L0(300,1500,W.s.D),e=W.k,n=R.pid,s=R.res,r=new Set(s?s.map(p=>p.id):[]),a=R.gid>=0?new Set(Ke.groups[R.gid]):null,o=!1,l=R.still?1:1-Math.exp(-i*7);et.tid.forEach((p,v)=>{let g=vt[p],m=ud[v],x=.6+t*6.5,_=0,y=.95;g.st==="S"||n&&(R.v==="build"||R.v==="plot"&&e>.4)&&p===n?(x=0,y=0):e>.3?(x=.05,y=Math.max(0,.5*(1-e))):n&&R.v!=="home"?p===n?(x=.35,_=.35,y=.66):(x*=.6,y=R.v==="build"?.55:.9):a?a.has(p)&&g.st==="A"?(x+=5+t*9,_=.45):(x=.2,y=.34):s&&(r.has(p)?(x+=3+t*11,_=.4):(x=.2,y=.34)),Hn&&Hn.t-1.5-(g.c[0]+800)/1600*1.3<0&&(x=0,y=0),R.hov===p&&(x+=1.2+t*5,_=Math.max(_,.6)),Ce&&(x=0,y=g.st==="S"?0:n&&p===n?.62:Math.max(y,.5),e>.3&&(y*=1-e*.7),R.v==="build"&&p===n&&(y=0));let w=[x,g.st==="A"?1:0,_,y];for(let M=0;M<4;M++){let b=w[M]-m[M];Math.abs(b)>.004?(m[M]+=M===1?b:b*l,o=!0):m[M]=w[M],et.td[4*v+M]=m[M]}}),o&&(et.tt.needsUpdate=!0,(W.s.D<900||Hn)&&(et.dirtyShadow=!0));let c=j&&j.on?220:W.s.D,f=1-e*.75,u=L0(720,470,c);Tt.uLab.value!==f&&(Tt.uLab.value=f,o=!0),Math.abs(Tt.uArea.value-u)>.004&&(Tt.uArea.value=u,o=!0);let h=R.pid&&(R.v==="plot"||R.v==="villa")?R.v==="plot"?1-e*.45:1:R.v==="build"?.35:0,d=et.pU.uK;return Math.abs(d.value-h)>.004?(d.value+=(h-d.value)*l,o=!0):d.value=h,et.dimM&&(et.dimM.visible=R.v==="plot"&&e<.5),Hn&&(Hn.t+=i),o}function pd(){let i=vt[225],t=(e,n,s,r={})=>{let a=document.createElement("div");a.className="pin",a.innerHTML=s,Z("pins").append(a),sd.push({e:a,x:e,z:n,...r,up:r.y??12})};Z("pins").innerHTML="",sd=[],t(i.c[0],i.c[1],`<button class="v" data-a="villa">${F.vTag}</button>`,{y:15,on:()=>j&&j.on?!j.tr&&!j.cur.live&&j.cur.w[225]&&R.v!=="build"&&!ke:R.v==="home"&&W.k<.2&&!R.res&&!Hn&&!(Zt&&R.hero)}),t(-520,-35,`<button data-a="park">${F.park}</button>`,{y:13,on:()=>j&&j.on?!j.tr&&!j.cur.live&&R.v!=="build"&&!ke&&Math.hypot(j.cur.p.x+520,j.cur.p.z+35)<260:R.v==="home"&&W.k<.2&&!R.res&&!Hn&&!(Zt&&R.hero)});for(let[e,n,s]of[["\u0639\u0628\u062F\u0648\u0646","Abdoun",24],["\u0645\u0637\u0627\u0631 \u0627\u0644\u0645\u0644\u0643\u0629 \u0639\u0644\u064A\u0627\u0621","Queen Alia Airport",136],["\u0627\u0644\u0628\u062D\u0631 \u0627\u0644\u0645\u064A\u062A","Dead Sea",249]]){let r=s*Math.PI/180;t(0,0,`<span>${F===Ze.ar?e:n}</span>`,{az:r,on:()=>W.k>.9&&R.from!=="build"})}}function MM(){let i=et.w,t=et.h,e=et.cam,n=e.projectionMatrix.elements,s=e.matrixWorldInverse.elements;for(let a of sd){let o=a.on(),l=a.x,c=o?et.g.at(a.x,a.z)+a.up:0,f=a.z;if(o&&a.az!==void 0&&W.st){let u=W.st,h=a.az*180/Math.PI;l=u.x+Math.cos((h-124.4)*Math.PI/180)*2500,f=u.z+Math.cos((h-214.4)*Math.PI/180)*2500,c=e.position.y+95}if(o){let u=s[0]*l+s[4]*c+s[8]*f+s[12],h=s[1]*l+s[5]*c+s[9]*f+s[13],d=s[2]*l+s[6]*c+s[10]*f+s[14];if(d>-1)o=!1;else{let p=((n[0]*u+n[8]*d)/-d*.5+.5)*i,v=(.5-(n[5]*h+n[9]*d)/-d*.5)*t;p<-40||p>i+40||v<30||v>t+30||Q0(p,v)?o=!1:a.e.style.transform=`translate(${p.toFixed(1)}px,${(v-(a.az===void 0?26:0)).toFixed(1)}px)`}}a.v!==o&&(a.v=o,a.e.style.display=o?"":"none")}if(W.st&&Dh){let a=r0(-Math.sin(W.st.a),-Math.cos(W.st.a));Dh.textContent=F.DN[["N","NE","E","SE","S","SW","W","NW"][Math.floor((a+22.5)/45)%8]]}let r=Z("bN").firstElementChild;r&&(r.style.transform=`rotate(${((j&&j.on?j.a:W.s.a)*180/Math.PI-34.4).toFixed(1)}deg)`)}var Lh=(i,t)=>{let e=vt[i],n=t&&t.length?t:wM(i);return`<button class="row ${e.st}" data-a="plot" data-id="${i}">${S0(e)}<span><span class="n num">${i}</span><span class="tg" style="display:block">${n.map(SM).join("\u060C ").replace(/، /g,F===Ze.ar?"\u060C ":", ")}</span></span><span class="r"><span class="a">${Hs(e)}</span><br><span class="p">${e.a?F.from(wa(e)):F.R}</span></span></button>`},SM=i=>Array.isArray(i)?i[0]==="proj"?F.tags.proj(F.gN[i[1]]):F.tags[i[0]](i[1]):F.tags[i],wM=i=>{let t=zs[i],e=[];return t.corner?e.push("corner"):t.two&&e.push("two"),t.walk<420&&e.push("park"),t.open>=46&&e.push("open"),t.flat&&e.push("flat"),e.length<2&&t.wide>=16&&e.push(["wide",t.wide]),e.length<2&&t.film&&V0(vt[i].vid)&&e.push("film"),e.slice(0,2)},gr=()=>Object.keys(vt).filter(i=>vt[i].st==="A"),EM=()=>Object.keys(vt).filter(i=>vt[i].st==="R");function q0(){Z("vHome").innerHTML=`<h1>${F.h1}</h1><p class="sub" id="subT">${Ce?ve.sub:F.sub}</p><div class="ask">${Ut("search")}<input id="q" type="search" enterkeyhint="search" autocomplete="off" aria-label="${F.askL}" placeholder="${F.ask}" value="${H0(R.q)}"><button id="qx" data-a="qx" aria-label="${F.clear}" hidden>${Ut("x")}</button>${ng?`<button id="mic" data-a="mic" aria-label="${F.mic}">${Ut("mic")}</button>`:""}</div>
  <div class="chips" id="chips">${F.chips.map(i=>`<button data-a="chip" data-c="${i[0]}" class="${R.chip===i[0]?"on":""}">${i[1]}</button>`).join("")}</div><div class="cnt"><span id="cnt" aria-live="polite"></span><select id="sort" aria-label="${F.sort}">${F.sorts.map(i=>`<option value="${i[0]}" ${R.sort===i[0]?"selected":""}>${i[1]}</option>`).join("")}</select></div><div id="rows"></div><div class="ft" id="ft"></div>`,Z("q").addEventListener("input",i=>{R.chip="",$h(i.target.value)}),Z("q").addEventListener("keydown",i=>{i.key==="Enter"&&(i.target.blur(),R.crit&&R.crit.id?$0(R.crit.id):Zt&&Sn("mid"))}),Z("q").addEventListener("focus",()=>{sn(!1),Zt&&Ti==="peek"&&Sn("mid")}),Z("sort").addEventListener("change",i=>{R.sort=i.target.value,Zi()}),Zi()}function Zi(){let i=R.chip==="proj"&&!R.q,t;if(Z("chips").querySelectorAll("button").forEach(n=>n.classList.toggle("on",n.dataset.c===R.chip)),Z("qx").hidden=!R.q,Z("sort").hidden=i||R.near,i){Z("cnt").textContent=F.gT,Z("rows").innerHTML=`<p class="no" style="margin:0 0 10px">${F.gSub}</p><div class="rows">${Ke.groups.map((n,s)=>{let r=n.filter(o=>vt[o].st==="A"),a=r.reduce((o,l)=>o+(vt[l].a||0),0);return`<button class="row" style="grid-template-columns:1fr auto" data-a="group" data-i="${s}"><span><span class="n">${F.grp} ${F.gN[s]}</span><span class="tg num" style="display:block">${n.join(", ")}</span></span><span class="r"><span class="a">${Nn(a)} ${F.m2}</span><br><span class="p">${F.gAv(r.length,n.length)}</span></span></button>`}).join("")}</div>`,Z("ft").innerHTML="";return}let e={asc:(n,s)=>vt[n].a-vt[s].a,desc:(n,s)=>vt[s].a-vt[n].a,num:(n,s)=>n-s}[R.sort];if(R.res){let s=R.crit&&(R.crit.want.length||R.crit.near)&&R.sort==="asc"?R.res:[...R.res].sort((r,a)=>e(r.id,a.id));Z("cnt").textContent=R.near?F.matchN(0):F.matchN(s.length),Z("rows").innerHTML=(R.near?`<div class="none"><p>${F.none}</p><a class="bt" target="_blank" rel="noopener" href="${bs(F.noneM(R.q))}">${Ut("wa")}${F.noneB}</a></div>`:"")+`<div class="rows">${s.map(r=>Lh(r.id,r.tags)).join("")}</div>`}else{t=gr().sort(e),Z("cnt").innerHTML=F.availN(t.length);let n=EM().sort((s,r)=>s-r);Z("rows").innerHTML=`<div class="rows">${t.map(s=>Lh(s)).join("")}${n.map(s=>Lh(s,[])).join("")}</div>`}Z("ft").innerHTML=`<button class="bt" data-a="about">${F.more}</button>`}function $h(i,t={}){R.q=i,R.gid=-1;let e=l0(i,Ke.price);if(R.crit=e,R.near=!1,!i.trim()||e.empty&&!e.id)R.res=null,i.trim()&&!e.id&&i.trim().length>2&&(R.res=null);else if(e.want.includes("villa")&&!e.want.includes("proj")){if(R.res=null,t.go)return Ri()}else if(e.id||e.idm){let n=e.id||e.idm;R.res=vt[n]&&vt[n].st!=="S"&&vt[n].st!=="U"?[{id:n,s:1,tags:[]}]:[],R.res.length||(R.res=null)}else R.res=ph(e,gr(),vt,zs,Ke.groups),R.res.length||(R.near=!0,R.res=h0(e,gr(),vt,zs,Ke.groups));Zi(),R.res&&R.res.length&&!t.noFly&&Bo(R.res.map(n=>n.id)),ce()}function $0(i){if(i==="225")return Ri();vt[i]&&(vt[i].st==="A"||vt[i].st==="R")?vs(i):Ci(F.noFind(i))}function TM(i){if(sn(!1),i==="villa")return Ri();if(R.chip===i){R.chip="",R.q="",Z("q").value="",R.res=null,R.gid=-1,Zi(),Qi();return}if(R.chip=i,R.q="",Z("q").value="",R.gid=-1,i==="proj")R.res=Ke.groups.flat().filter(t=>vt[t].st==="A").map(t=>({id:t,s:1,tags:[]})),R.crit=null,Zi(),Bo(R.res.map(t=>t.id)),Zt&&Sn("mid");else{let t={s600:{max:600,want:[]},corner:{want:["corner"]},park:{want:["park"]},open:{want:["open"]},morning:{want:["morning"]}}[i];R.crit={text:"",...t},R.res=ph(R.crit,gr(),vt,zs,Ke.groups),R.near=!1,Zi(),Bo(R.res.map(e=>e.id))}ce()}function br(i,t){R.v=t,Z("vHome").hidden=!0;let e=Z("vSub");e.hidden=!1,e.innerHTML=Gh(i),Z("scroll").scrollTop=0,Z("bList").hidden=!R.list.length,requestAnimationFrame(()=>ts()),Ae=!0,ce()}var F0=(i,t,e)=>{let n=kn(i,t,e),s=i?F.shareT(i):F.shareAll;navigator.share&&Hh?navigator.share({title:s,text:s,url:n}).catch(()=>{}):(navigator.clipboard?navigator.clipboard.writeText(n):Promise.reject()).then(()=>Ci(F.copied)).catch(()=>window.open(bs(s+`
`+n),"_blank","noopener"))},md=(i,t=6)=>{let e=[];for(let n=0;n<i.r.length;n+=2){let s=et.g.at(i.r[n],i.r[n+1]);e.push([i.r[n],s,i.r[n+1]],[i.r[n],s+t,i.r[n+1]])}return e};function AM(i){let t=i.fr.filter(e=>e[3]).sort((e,n)=>n[3]*1.2+n[0]*.2-e[3]*1.2-e[0]*.2)[0]||i.fr[0];return Math.atan2(t[6],t[7])}function Gs(i,t={}){let e=vt[i],n=AM(e)+(t.da??.34),s=W.fit(n,t.p??.86,t.f??30,md(e,t.h??3));return s.D*=t.k??(Zt?1.32:1.75),s}function Bo(i){if(!i.length)return;let t=i.flatMap(s=>md(vt[s],10)),e=W.s,n=W.fit(W.home.a,Gn(e.p,.7,.95),W.home.f,t);n.D=Math.max(n.D*1.16,260),n.D>W.home.D*.93&&Object.assign(n,W.home),R.home=n.D>=W.home.D*.93,W.fly(n,{ms:1300})}function Qi(i=1500){R.home=!0,W.spin=!1,W.fly(W.home,{ms:i})}function vs(i,t={}){let e=vt[i];if(!e)return;sn(!1),_e.pl&&_e.hide(),R.pid=i,R.hov=null,et.pick(i);let n=zs[i],s=e.st==="A",r=Hs(e),a=e.fr.filter(v=>v[3]),o=V0(e.vid),l=Lt&&Lt.best[i]&&(Lt.best[i].D<330||!o),c=n.g,f=Wf(e,F,R.season),u=e.nb.filter(v=>vt[v]&&vt[v].st==="A"),h=R.list.includes(i),d=kn(i),p=[[n.corner?F.fCorner:n.two?F.fFront2:F.fFront,n.corner?F.fCornerV(a[0][3],a[1][3]):a.map(v=>`${F.D[v[2]]}\u060C ${F.street(v[3])}`).join("<br>")]];n.corner&&p.push([F.cmp[2],a.map(v=>F.D[v[2]]).join("\u060C ")]),p.push([F.fSun,F.fSunV(Math.round(e.sun[0]),Math.round(e.sun[2]))],[F.fView,F.fViewV(Math.round(e.op/5)*5,F.DN[e.vd])],[F.fWalk,F.fWalkV(e.wk<60?1:Math.max(2,Math.round(e.wk/78)),Nn(Math.round(e.wk/10)*10))],[F.fLevel,n.flat?F.fLevelF:F.fLevelV(Math.round(e.dh),F.DN[e.dn])]),u.length&&p.push([F.fNb,u.map(v=>`<button class="num" data-a="plot" data-id="${v}">${v}</button>`).join("")]),c>=0&&p.push([F.grp+" "+F.gN[c],`<button data-a="group" data-i="${c}">${F.gAv(Ke.groups[c].filter(v=>vt[v].st==="A").length,Ke.groups[c].length)}</button>`]),br(`<div class="peek"><div class="hd"><div><span class="l">${F.plot}</span><div class="big">${i}</div></div><div style="display:flex;gap:8px"><button class="bt sq" data-a="share" data-id="${i}" aria-label="${F.share}">${Ut("share")}</button><button class="bt sq" data-a="home" aria-label="${F.close}">${Ut("x")}</button></div></div>
   <div style="display:flex;align-items:center;gap:12px;margin-top:8px;flex-wrap:wrap"><span class="st ${e.st}">${F[e.st]}</span>${r?`<span class="ar">${r}</span>`:""}</div>
   ${s?`<div class="pc" style="margin-top:4px"><b>${F.from(wa(e))}</b><small>${F.fromS(Ke.price)}</small></div>`:""}
   <div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${bs(s?F.waPlot(i,r,d):F.waRes(i,d))}">${Ut("wa")}${s?F.wa:F.resB}</a><a class="bt sq" href="tel:${hd}" aria-label="${F.call}">${Ut("phone")}</a><a class="bt sq" target="_blank" rel="noopener" href="${G0(e)}" aria-label="${F.route}">${Ut("route")}</a><button class="bt sq ${h?"on":""}" data-a="save" data-id="${i}" aria-pressed="${h}" aria-label="${h?F.saved:F.save}">${Ut("heart")}</button></div></div>
   <div class="try"><button data-a="stand" data-id="${i}">${Ut("eye")}${F.stand}<small>${oe?ve.standT:F.standT}</small></button>${s?`<button data-a="build" data-id="${i}">${Ut("house")}${F.build}<small>${F.buildT}</small></button>`:""}${l?`<button data-a="fly" data-id="${i}">${Ut("drone")}${ve.fromD}<small>${ve.fromDs}</small></button>`:o?`<button data-a="film">${Ut("play")}${F.film}<small>${Ke.vdate[e.vid]?F.filmT(Ke.vdate[e.vid]):""}</small></button>`:""}</div>
   <div id="film"></div>
   ${s?`<h2>${F.shape}</h2><div class="fig">${f.svg}</div>${f.ap?`<p class="no">${F.appr}</p>`:""}`:""}
   <h2>${F.facts}</h2><dl class="fx">${p.map(v=>`<div><dt>${v[0]}</dt><dd>${v[1]}</dd></div>`).join("")}</dl>
   <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:18px"><h2 style="margin:0">${F.sunBar}</h2><div class="seg" style="width:150px"><button data-a="season" data-i="0" class="${R.season?"":"on"}">${F.sw}</button><button data-a="season" data-i="1" class="${R.season?"on":""}">${F.ss}</button></div></div><div id="bars">${qf(e.lit[R.season?2:0])}</div>
   <p class="no">${F.factNote}</p>${s?`<div class="ft"><button class="bt" data-a="card" data-id="${i}">${Ut("photo")}${F.card}</button></div>`:""}<p class="no">${F.off}</p>`,"plot"),W.k>0&&!t.keep&&W.leave(900),R.home=!1,Sn("peek"),t.noFly||requestAnimationFrame(()=>{ts(),gd(i)||W.fly(Gs(i),{ms:t.ms??1500})});try{history.replaceState(null,"",kn(i))}catch{}}function gd(i,t={}){if(!Ce||!j)return!1;let e=j.on&&j.cur,n=j.J.pl[i];if(!n||!n.length)return!1;let s;if(e&&!e.live){let r=n.find(a=>a[0]===e.i);r&&r[1]>=(t.stay?.2:.5)&&(s=e.i)}return j.plot(i,{...s!==void 0?{i:s}:e?{az:j.a}:{},...oe.sat.busy?{still:!0}:{},...t}),!0}function dr(){_e.pl&&_e.hide(),R.v==="list"&&(R.res=R.q||R.chip?R.keep:null),R.pid=null,R.gid=-1,R.v="home",et.pick(null),Z("vSub").hidden=!0,Z("vSub").innerHTML="",Z("vHome").hidden=!1,Z("scroll").scrollTop=0,W.k>0&&W.leave(),Zi(),Sn("peek"),requestAnimationFrame(()=>{ts(),R.res&&R.res.length?Bo(R.res.map(i=>i.id)):Qi()});try{history.replaceState(null,"",kn())}catch{}ce()}function vd(i){sn(!1),_e.pl&&_e.hide(),R.pid=null,et.pick(null),R.gid=i;let t=Ke.groups[i],e=t.filter(r=>vt[r].st==="A"),n=e.reduce((r,a)=>r+(vt[a].a||0),0),s=F.gN[i];br(`<div class="peek"><div class="top2"><button class="bt sq" data-a="home" aria-label="${F.back}">${Ut("back","bk")}</button><h2>${F.grp} ${s}</h2></div><div class="ar">${F.gTot(Nn(n))}</div><p class="no" style="margin:2px 0 0">${F.gAv(e.length,t.length)}. ${F.gPrice}</p><div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${bs(F.gM(s,e.join(F===Ze.ar?"\u060C ":", "),kn()))}">${Ut("wa")}${F.gB}</a></div></div><p style="margin:16px 0 10px">${F.gUse}</p><div class="rows">${t.filter(r=>vt[r].st!=="S").map(r=>Lh(r)).join("")}</div>`,"group"),Sn("peek"),R.home=!1,requestAnimationFrame(()=>{if(ts(),Ce&&j&&j.group(i,t.flatMap(a=>vt[a].r)))return;let r=W.fit(W.home.a,.86,30,e.flatMap(a=>md(vt[a],8)));r.D=Math.max(r.D*1.35,190),W.fly(r,{ms:1400})}),ce()}function Ri(){sn(!1),_e.pl&&_e.hide(),R.gid=-1,R.res=null,R.chip="",R.pid="225",et.pick("225");let i=Ke.villa,t=vt[225],e=(n,s,r="")=>`<div><span>${n}${r?` <small>${r}</small>`:""}</span><b>${Nn(s)} ${F.jod}</b></div>`;br(`<div class="peek"><div class="top2"><button class="bt sq" data-a="home" aria-label="${F.back}">${Ut("back","bk")}</button><h2>${F.vT}</h2><button class="bt sq" data-a="share" data-id="225" aria-label="${F.share}">${Ut("share")}</button></div><p class="no" style="margin:0 0 4px">${F.vSub}</p><div class="act" style="margin-top:8px"><a class="bt pr" target="_blank" rel="noopener" href="${bs(F.vMsg+`
`+kn("225"))}">${Ut("wa")}${F.vWa}</a><a class="bt sq" href="tel:${hd}" aria-label="${F.call}">${Ut("phone")}</a><a class="bt sq" target="_blank" rel="noopener" href="${G0(t)}" aria-label="${F.route}">${Ut("route")}</a></div></div>
   ${Lt&&Lt.best[225]?`<div class="try"><button data-a="fly" data-id="225">${Ut("drone")}${ve.fromD}<small>${ve.fromDs}</small></button></div>`:""}<div class="prs">${e(F.vSale,i.sale)}${e(F.vYear,i.rent)}${e(F.vMonth,i.rentMonth,F.vDep)}</div><div class="sum"><div><b>${Nn(i.land)}</b><span>${F.vLand}\u060C ${F.m2}</span></div><div><b>${Nn(i.built)}</b><span>${F.vBuilt}\u060C ${F.m2}</span></div><div><b>${i.beds} + ${i.baths}</b><span>${F.vRooms(i.beds,i.baths)}</span></div></div>
   <h2>${F.vAll}</h2><div class="gal">${i.photos.map(n=>`<img src="../${n[0]}" width="${n[1]}" height="${n[2]}" style="aspect-ratio:${n[1]}/${n[2]}" loading="lazy" alt="${F.vT}">`).join("")}</div><h2>${F.vReel}</h2><video class="v" style="aspect-ratio:9/16;max-height:60vh;width:auto;margin:auto" controls playsinline preload="none" poster="../vid/villa.webp" src="../vid/villa.mp4"></video>
   <ul class="li" style="margin-top:18px">${F.vFeat.map(n=>`<li style="grid-template-columns:24px 1fr">${Ut("check")}<span>${n}</span></li>`).join("")}</ul><div class="ft"><a class="bt" target="_blank" rel="noopener" href="${i.listing}">${Ut("link")}${F.vList}</a></div>`,"villa"),W.k>0&&W.leave(900),R.home=!1,Sn("peek"),requestAnimationFrame(()=>{ts(),gd("225")||W.fly(Gs("225",{p:.62,h:10,k:Zt?1.5:1.9,da:.45}),{ms:1700})});try{history.replaceState(null,"",kn("225"))}catch{}ce()}function bd(){sn(!1);let i=["shield","wifi","trees","school","car","store"];_e.pl&&_e.hide(),R.pid=null,R.gid=-1,et.pick(null),br(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${F.back}">${Ut("back","bk")}</button><h2>${F.more}</h2></div>
  <div class="mk"><button class="bt pr" data-a="tour">${Ut("play")}<span>${F.tour}<small>${F.tourS}</small></span></button><button class="bt" data-a="ar">${Ut("ar")}<span>${F.ar}<small>${F.arS}</small></span></button>${Zt?"":`<a class="bt" href="?tv">${Ut("tv")}<span>${F.tv}<small>${F.tvS}</small></span></a>`}<a class="bt" href="../">${Ut("map")}<span>${F.real}<small>${F.realS}</small></span></a></div>
  <h2>${F.svcT}</h2><ul class="li">${F.svc.map((t,e)=>`<li>${Ut(i[e])}<span>${t[0]}<small>${t[1]}</small></span><span></span></li>`).join("")}</ul>
  <h2>${F.near}</h2><ul class="li pl">${F.nearL.map(t=>`<li><span>${t[0]}</span><b style="font-weight:600;white-space:nowrap">${t[1].replace(/^[\d–]+/,'<span class="num">$&</span>')}</b></li>`).join("")}</ul>
  <h2>${F.contact}</h2><div class="mk"><a class="bt pr" target="_blank" rel="noopener" href="${bs(F.waTop)}">${Ut("wa")}<span class="num">0797 033 330</span></a><a class="bt" href="tel:${hd}">${Ut("phone")}<span>${F.call}</span></a><a class="bt" href="mailto:info@greenland.jo">${Ut("mail")}<span class="num">info@greenland.jo</span></a><a class="bt" target="_blank" rel="noopener" href="${bM}">${Ut("pin")}<span>${F.loc}</span></a></div>
  <h2>${F.how}</h2>${oe?`<p style="margin-bottom:10px">${ve.how(...oe.J.dates)}</p>`:""}<p>${F.howT}</p><p class="no">${F.off}</p>`,"about"),Sn(Zt?"full":"mid"),W.k>0&&W.leave(900),Qi(1300)}function Uh(){sn(!1),_e.pl&&_e.hide(),R.gid=-1;let i=R.list.filter(n=>vt[n]&&vt[n].st!=="S");R.pid=null,et.pick(null),R.v!=="list"&&(R.keep=R.res),R.res=i.length?i.map(n=>({id:n,s:1,tags:[]})):null;let t=n=>{let s=vt[n],r=s.fr.filter(a=>a[3]);return[Hs(s)||F.R,s.a?`${wa(s)} ${F.jod}`:F.onReq,r.map(a=>F.D[a[2]]).join("<br>"),r.map(a=>a[3]+" "+F.m).join("<br>"),F.hrs(Math.round(s.sun[0])),F.min(s.wk<60?1:Math.max(2,Math.round(s.wk/78))),s.op+"%"]},e=i.map(t);br(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${F.back}">${Ut("back","bk")}</button><h2>${F.listN(i.length)}</h2></div>${i.length?`<div class="cw"><table class="cmp"><thead><tr><th></th>${i.map(n=>`<th scope="col"><button class="num" data-a="plot" data-id="${n}">${n}</button></th>`).join("")}</tr></thead><tbody>${F.cmp.map((n,s)=>`<tr><th scope="row">${n}</th>${e.map(r=>`<td>${r[s]}</td>`).join("")}</tr>`).join("")}<tr><th></th>${i.map(n=>`<td><button data-a="unsave" data-id="${n}" aria-label="${F.del} ${n}">${Ut("trash")}</button></td>`).join("")}</tr></tbody></table></div><div class="ft"><a class="bt pr" target="_blank" rel="noopener" href="${bs(F.listM(i.map(n=>`- ${F.plot} ${n}${vt[n].a?` (${Hs(vt[n])})`:""}: ${kn(n)}`).join(`
`),""))}">${Ut("wa")}${F.listSend}</a></div><p class="no">${F.factNote}</p>`:`<p>${F.listE}</p>`}`,"list"),Sn("mid"),i.length&&Bo(i),ce()}var kh=i=>`b=${i.f}.${Math.round(i.s*100)}.${i.r}.${i.c}.${i.p}.${i.t}`,RM=i=>{let t=(i||"").split(".").map(Number);return t.length===6&&t.every(e=>e>=0)?{f:Gn(t[0],1,3),s:Gn(t[1]/100,0,1),r:t[2]?1:0,c:Gn(t[3],0,3),p:t[4]?1:0,t:t[5]?1:0}:null};function Ea(i,t,e){sn(!1),R.pid=i,t&&(R.o={...t}),et.pick(i);let n=(s,r,a)=>`<button data-a="opt" data-k="${s}" data-v="${r}" class="${R.o[s]==r?"on":""}">${a}</button>`;br(`<div class="peek"><div class="top2"><button class="bt sq" data-a="plot" data-id="${i}" aria-label="${F.back}">${Ut("back","bk")}</button><h2>${F.buildT}\u060C ${F.plot} <span class="num">${i}</span></h2></div>
  <div class="ct"><span class="l">${F.bFl}</span><div class="seg" id="oF">${[1,2,3].map(s=>n("f",s,s)).join("")}</div><label for="oS">${F.bSize}<b id="oV" style="display:block;color:var(--fg);font-weight:600"></b></label><input id="oS" type="range" min="0" max="100" value="${Math.round(R.o.s*100)}"></div><div class="sum" id="sum"></div></div>
  <div class="ct" style="margin-top:16px"><span class="l">${F.bRoof}</span><div class="seg" id="oR">${F.bRoofs.map((s,r)=>n("r",r,s)).join("")}</div><span class="l">${F.bStone}</span><div class="sw" id="oC">${Lf.map((s,r)=>`<button data-a="opt" data-k="c" data-v="${r}" class="${R.o.c===r?"on":""}" aria-label="${F.stones[r]}" style="background:rgb(${s.map(a=>Math.round(255*Math.pow(a,1/2.2))).join(",")})"></button>`).join("")}</div><span class="l"></span><div style="display:flex;gap:8px"><button class="bt wd ${R.o.p?"on":""}" data-a="opt" data-k="p" data-v="x">${F.bPool}</button><button class="bt wd ${R.o.t?"on":""}" data-a="opt" data-k="t" data-v="x">${F.bTrees}</button></div></div>
  <div class="ft"><a class="bt pr" id="bW" target="_blank" rel="noopener">${Ut("wa")}${F.bSend}</a><div style="display:flex;gap:8px"><button class="bt wd" data-a="card" data-id="${i}">${Ut("photo")}${F.bShot}</button><button class="bt wd" data-a="stand" data-id="${i}">${Ut("eye")}${F.stand}</button></div>${Lt&&Lt.best[i]?`<button class="bt wd" data-a="flyb" data-id="${i}">${Ut("drone")}${ve.inF}</button>`:""}</div><p class="no">${F.bNote}</p>`,"build"),Z("oS").addEventListener("input",s=>{R.o.s=s.target.value/100,Oh()}),Oh(!0),R.home=!1,Sn("peek"),requestAnimationFrame(()=>{ts(),e||gd(i,{stay:!0,fill:Zt?.8:.52})||W.fly(Gs(i,{p:.5,h:9,k:Zt?1.18:1.5,da:.55,f:32}),{ms:1500})})}function Oh(i){let t=R.pid,e=vt[t],n=_e.show(t,e,R.o);if(!n)return;_e.g.traverse(r=>r.layers.enable(3)),et.dirtyShadow=!0,i&&!R.still?(ks=0,_e.grow(0)):(ks=null,_e.grow(1)),Z("sum").innerHTML=Gh(`<div><b class="num">${Nn(n.total)}</b><span>${F.bTotal}\u060C ${F.m2}</span></div><div><b class="num">${Nn(n.garden)}</b><span>${F.bGarden}\u060C ${F.m2}</span></div><div><b class="num">${n.cover}%</b><span>${F.bCover}</span></div>`),Z("oV").textContent=Nn(n.A)+" "+F.m2;let s=kh(R.o);Z("bW").href=bs(F.bMsg(t,F.bFlN(R.o.f),Nn(n.total),kn(t,s)));try{history.replaceState(null,"",kn(t,s))}catch{}Ae=!0,ce()}function xd(i){if(Ce&&j){let l={...Gs(i),a:j.on?j.a:W.s.a},c=()=>{R.wasR=!0,xd(i)};j.on?(vr(!1),j.leave(l,{ms:900,then:c})):(vr(!1),c());return}let t=vt[i];R.pid=i;let e=_e.pl&&R.v==="build";R.from=R.v;let n=t.c[0],s=t.c[1],r=Math.atan2(-Math.cos(t.va*Math.PI/180),-Math.sin(t.va*Math.PI/180));if(e){let l=Ff(t,R.o).fr,c=Math.min((l.F[3]||12)+1.5,15.5),f=_e.pl.h,u=l.o[0]+f.cu*l.ux,h=l.o[1]+f.cu*l.uz,d=5,p=-1;for(let v of[5,-5,2.5,-2.5,7.5,-7.5]){let g=u-l.vx*c+l.ux*v,m=h-l.vz*c+l.uz*v,x=Math.atan2(u+l.vx*4-g,h+l.vz*4-m),_=9;for(let y=0;y<et.b.la.length;y++){let w=et.b.lx[2*y]/39.9-820-g,M=et.b.lx[2*y+1]/39.9-320-m;if(Math.hypot(w,M)<c+3){let S=Math.abs(Math.atan2(w,M)-x);S>Math.PI&&(S=2*Math.PI-S),_=Math.min(_,S)}}_>p+.12&&(p=_,d=v)}n=u-l.vx*c+l.ux*d,s=h-l.vz*c+l.uz*d,r=Math.atan2(n-(u+l.vx*4),s-(h+l.vz*4))}R.eye=e?0:1;let a=e?1.7:+F.eyeH[1];et.farM.visible=!Ce,W.stand(n,s,a,r),e&&(W.st.p=.1,W.st.f=70);let o=typeof DeviceOrientationEvent<"u"&&Hh;Z("stand").innerHTML=`<div class="tp"><div class="tt"><span>${F.standOn(i)}</span><span id="hd"></span></div><button class="bt" data-a="leave">${F.exit}</button></div><div class="bm"><span class="hn">${F.look}</span><div class="seg" id="eyes">${F.eye.map((l,c)=>`<button data-a="eye" data-i="${c}" class="${R.eye===c?"on":""}">${l}</button>`).join("")}</div>${o?`<button class="bt" data-a="gyro">${Ut("device")}${F.turnOn}</button>`:""}</div>`,Dh=Z("hd"),Z("stand").hidden=!1,ze.classList.add("standing"),Z("sunbar").classList.remove("off"),ce()}var Uo=null;function CM(){let i=()=>{let e=null;Uo=n=>{if(n.alpha==null||!W.st)return;e||(e={al:n.alpha,a:W.st.a});let s=n.alpha-e.al;s=(s+540)%360-180,W.st.a=e.a+s*Math.PI/180,W.st.p=Gn((n.beta-90)*Math.PI/180,-1.1,1),W.apply(),Ae=!0,ce()},addEventListener("deviceorientation",Uo)},t=DeviceOrientationEvent;t.requestPermission?t.requestPermission().then(e=>e==="granted"&&i()).catch(()=>{}):i()}function X0(){Uo&&(removeEventListener("deviceorientation",Uo),Uo=null),ze.classList.remove("standing"),Z("stand").hidden=!0,Dh=null,W.leave(),xa(),ce()}function PM(){if(!R.wasR)return;R.wasR=!1;let i=R.pid;setTimeout(()=>{!Ce&&j&&W.k===0&&(i&&vt[i]&&R.v!=="home"?zh(i,{stay:!0}):Xh(!0,!0))},60)}async function j0(i){let t=vt[i],e=1080,n=1350,s=880,r=document.createElement("canvas");r.width=e,r.height=n;let a=r.getContext("2d"),o={...W.s},l={...W.in},c={...W.ins},f=et.w,u=et.h,h=R.v==="build",d=Tt.uLab.value,p=W.k;Ce&&j&&j.J.pl[i]&&j.J.pl[i].length&&await j.shot(i,e,s,h,a,()=>dd(1))||(W.in={l:0,r:0,t:0,b:0},W.ins={...W.in},W.k=0,et.resize(e,s,1),Object.assign(W.s,Gs(i,h?{p:.46,h:9,k:1.02,da:.55,f:32}:{p:.66,h:4,k:1.55})),W.apply(),Tt.uLab.value=h?0:1,et.render(),a.drawImage(Z("c"),0,0,e,s),Tt.uLab.value=d,W.in=l,W.ins=c,W.k=p,Object.assign(W.s,o),et.resize(f,u,gs),W.apply()),Ae=!0,ce();let g=F===Ze.ar,m=g?e-60:60,x=g?"right":"left",_=(A,L)=>`${L} ${A}px "Lexend Variable","Readex Pro Variable",sans-serif`;a.fillStyle="#fff",a.fillRect(0,s,e,n-s),a.fillStyle="#00874b",a.fillRect(0,s,e,10),a.direction=g?"rtl":"ltr",a.textAlign=x,a.textBaseline="alphabetic",a.fillStyle="#52675c",a.font=_(34,500),a.fillText(F.plot,m,s+66),a.fillStyle="#10261b",a.font=_(146,300),a.fillText(i,m+(g?6:-6),s+196),a.font=_(50,600),a.fillText(h&&_e.pl?`${F.bFlN(R.o.f)}\u060C ${Nn(_e.pl.total)} ${F.m2}`.replace("\u060C",g?"\u060C":","):Hs(t),m,s+268),a.font=_(38,500),a.fillText(F.from(wa(t)),m,s+324),a.font=_(34,600),a.fillText(g?"\u0648\u0627\u062A\u0633\u0627\u0628 \u20660797 033 330\u2069":"WhatsApp 0797 033 330",m,s+380),a.fillStyle="#52675c",a.font=_(22,400);{let A=e-120-300,L="",P=s+418;for(let C of(h?F.bNote.split(/[.]/)[0]+". ":"").concat(F.cardFoot).split(" "))L&&a.measureText(L+" "+C).width>A?(a.fillText(L,m,P),L=C,P+=30):L=L?L+" "+C:C;a.fillText(L,m,P)}let y=230,w=g?70:e-70-y;w0(a,kn(i,h?kh(R.o):""),w,s+66,y),await new Promise(A=>{let L=new Image;L.onload=()=>{a.fillStyle="#00874b",a.fillRect(w,s+316,y,108),a.drawImage(L,w+(y-178)/2,s+329,178,82),A()},L.onerror=A,L.src="../logo-white.svg"});let M=r.toDataURL("image/jpeg",.9),b=await(await fetch(M)).blob(),S=new File([b],`greenland-${i}.jpg`,{type:"image/jpeg"}),I=navigator.canShare&&navigator.canShare({files:[S]})&&Hh;J0(`<div class="top2"><h2>${F.cardT}</h2><button class="bt sq" data-a="mx" aria-label="${F.close}">${Ut("x")}</button></div><img class="cd" src="${M}" alt="${F.cardT} ${i}"><div class="act">${I?`<button class="bt pr" id="cS">${Ut("send")}${F.cardShare}</button>`:""}<a class="bt ${I?"":"pr"}" download="greenland-${i}.jpg" href="${M}">${Ut("dl")}${F.cardGet}</a></div>`),I&&(Z("cS").onclick=()=>navigator.share({files:[S],text:F.shareT(i)}).catch(()=>{}))}function K0(i){let t=navigator.userAgent,e=/iPhone|iPad|iPod/.test(t)||/Macintosh/.test(t)&&navigator.maxTouchPoints>1,n=/Android/.test(t),s=!!(i&&i.dataset),r="greenland.usdz#allowsContentScaling=1",a=`intent://arvr.google.com/scene-viewer/1.0?file=${encodeURIComponent(Ih+"greenland.glb")}&mode=ar_preferred&title=GreenLand#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(Ih)};end;`;if(s&&e){let l=document.createElement("a");l.rel="ar",l.href=r,l.append(document.createElement("img")),l.click();return}if(s&&n){location.href=a;return}let o=`<img src="ar.jpg" width="960" height="370" alt="${F.ar}" style="display:block;width:100%;height:auto">`;J0(`<div class="top2"><h2>${F.ar}</h2><button class="bt sq" data-a="mx" aria-label="${F.close}">${Ut("x")}</button></div>${e?`<a rel="ar" href="${r}" style="display:block;border:1.5px solid var(--ln)">${o}</a><p style="margin-top:12px">${F.arTap}</p>`:n?`${o}<div class="act"><a class="bt pr" href="${H0(a)}">${Ut("ar")}${F.arGo}</a></div>`:`${o}<p style="margin-top:12px">${F.arQ}</p>${$f(Ih+"?ar")}<p class="no" style="margin:0">${F.arI}</p>`}`)}var Os=(i,t)=>new Promise(e=>{let n=0,s=t.tick;t.tick=r=>{n+=r*1e3,(n>=i||t.off)&&(t.tick=null,e())}}),rd=(i,t)=>new Promise(e=>W.fly(i,{ms:t,then:e}));function pr(i){let t=Z("cap");if(!i){t.hidden=!0;return}t.hidden=!1,t.innerHTML=`<p>${i}</p><br><button class="bt" data-a="stop">${Ut("stop")}${F.stop}</button>`,R.tv&&t.querySelector("button").remove()}async function _d(i){let t=ke={off:!1};_e.pl&&_e.hide(),R.pid=null,et.pick(null),R.res=null,R.gid=-1,R.v="home",Z("vSub").hidden=!0,Z("vHome").hidden=!1,sn(!1),ze.classList.add("tour");let e={...W.in};W.in={l:0,r:0,t:0,b:0},R.live=!1,R.day=0;let n=F.cap,s=()=>!t.off,r=R.h,a={...W.home},o=async(c,f,u,h,d,p)=>{s()&&(pr(c),h!=null&&Nh(h,d),await rd(f,u),s()&&(W.spin=!0,await Os(p,t),W.spin=!1))};ce(),Vn(6.9);let l=No(-520,-32,.42,.6,230);if(await o(n[0],{...a,D:a.D*.8,a:a.a-.5,p:.4},10,8.6,5200,5e3),Ce&&j){let c=async(f,u,h,d)=>{s()&&(pr(f),!(!await u()||!s())&&(await j.done(),s()&&(j.drift(h,d+900),await Os(d,t))))};await c(n[1],()=>j.ground(-330,30,{zoom:1.02}),1.16,4600),await c(n[2],()=>j.ground(-520,-32,{reach:90,zoom:1.02}),1.18,4600),s()&&(R.pid="225",R.v="villa",et.pick("225")),await c(n[3],()=>j.plot("225",{fill:.36}),1.25,5200),s()&&(R.pid=null,R.v="home",et.pick(null)),s()&&(R.res=gr().map(f=>({id:f,s:1,tags:[]}))),await o(n[4],No(330,30,-.35,.8,820),2400,15,1200,3400),R.res=null,s()&&(R.pid="408",R.v="build",et.pick("408"),_e.show("408",vt[408],{...Df})&&_e.g.traverse(u=>u.layers.enable(3)),_e.grow(1),et.dirtyShadow=!0),await c(ve.home,()=>j.plot("408",{fill:.42}),1.22,5200),s()&&(_e.hide(),R.pid=null,R.v="home",et.pick(null))}else if(await o(n[1],No(-330,30,-.55,.42,420),4200,10,3800,2200),await o(n[2],l,3200,11.5,3e3,3e3),s()&&(R.pid="225",R.v="villa",et.pick("225")),await o(n[3],Gs("225",{p:.5,h:9,k:2.1,da:.5}),3400,13,3e3,3e3),s()&&(R.pid=null,R.v="home",et.pick(null)),s()&&(R.res=gr().map(c=>({id:c,s:1,tags:[]}))),await o(n[4],No(330,30,-.35,.62,820),3600,15,3200,3e3),R.res=null,s()){pr(n[5]);let c=vt[408];et.farM.visible=!Ce,W.stand(c.c[0],c.c[1],8.4,Math.atan2(-Math.cos(c.va*Math.PI/180),-Math.sin(c.va*Math.PI/180)),2600),Nh(16.9,4200),await Os(2700,t);let f=W.st&&W.st.a,u=0;for(;s()&&u<3600;)await Os(33,t),u+=33,W.st&&(W.st.a=f+u/3600*.8,W.apply(),Ae=!0);W.leave(2400),await Os(700,t)}await o(n[6],{...a,D:a.D*.92,p:.7},3600,19.3,6200,4200),ze.classList.remove("tour"),pr(null),W.in=e,W.spin=!1,ke===t&&(ke=null),R.res=null,i||(R.live=!0,Vn(zo()),Qi())}var No=(i,t,e,n,s)=>({x:i,z:t,a:e,p:n,D:s*(Zt?1.5:1),f:30});function yd(){if(!ke)return;ke.off=!0,W.tw=null,Un=null;let i=ke.tick;i&&i(0),W.k>0&&W.leave(600),_e.pl&&_e.hide(),ke=null,R.pid=null,R.v="home",et.pick(null),R.res=null,ze.classList.remove("tour"),pr(null),_a(),Vn(zo()),Qi()}async function IM(){ze.classList.add("tour","tv");let i=document.createElement("div");i.id="tv";let t=document.createElement("div");t.id="tvL",t.innerHTML='<i class="lg"></i>',document.body.append(i,t);let e=r=>{let a=vt[r],o=a.fr.filter(l=>l[3]);i.innerHTML=Gh(`<div class="k"><div class="big num">${r}</div></div><div class="k gr"><p>${Hs(a)}\u060C ${F.from(wa(a))}</p><p class="m">${(zs[r].corner?[F.fCornerV(o[0][3],o[1][3])]:o.map(l=>F.D[l[2]]+"\u060C "+F.street(l[3]))).join("\u060C ")}</p><p class="m">${F.wa} <span class="num">0797 033 330</span></p></div><div class="k q">${$f(kn(r),"")}<span>${F.scan}</span></div>`),i.hidden=!1},n=0,s=async()=>{if(!Lt)return;let r=ke={off:!1},a=n++%Lt.J.c.length;ze.classList.add("tour"),Sa(a,0),pr((F===Ze.ar?Lt.J.c[a].ar:Lt.J.c[a].en)+(F===Ze.ar?"\u060C ":", ")+ve.shot(Lt.J.date));let o=0;for(;!Lt.end&&o<45e3;)await Os(200,r),o+=200;pr(null),Go(!0),R.pid=null,R.v="home",W.in={l:0,r:0,t:0,b:0},await rd(W.home,1800),ke=null};for(;;){i.hidden=!0,await _d(!0),await s(),ze.classList.add("tour"),W.in={l:0,r:0,t:0,b:et.h*.24};let r=8;for(let a of gr().sort((o,l)=>vt[o].a-vt[l].a)){if(!vt[a]||vt[a].st!=="A")continue;let o=ke={off:!1};if(R.pid=a,R.v="plot",et.pick(a),e(a),r=r>19.4?8:r+.55,Ce&&j&&j.J.pl[a]){await j.plot(a,{az:j.on?j.a:void 0})&&(await j.done(),j.drift(1.14,7600)),await Os(6800,o);continue}Nh(r,2600),await rd(Gs(a,{p:.72,k:1.5}),2800),W.spin=!0,await Os(6200,o),W.spin=!1}R.pid=null,R.v="home",et.pick(null),ke=null}}function J0(i){Z("modal").innerHTML=`<div class="bx1" role="dialog" aria-modal="true">${i}</div>`,Z("modal").hidden=!1;let t=Z("modal").querySelector("button");t&&t.focus()}function Ci(i){let t=Z("toast");t.textContent=i,t.classList.add("on"),clearTimeout(Ci.t),Ci.t=setTimeout(()=>t.classList.remove("on"),2600)}function sn(i){R.hero=i,Z("hero").classList.toggle("off",!i),Ae=!0,W&&Wh()}function ts(){if(!Zt){ms=0;return}let i=Z("vSub").hidden?null:Z("vSub").querySelector(".peek"),t=innerHeight,e=Z("scroll").scrollTop,n=0;if(i)n=i.offsetHeight+24+16;else if(Z("vSub").hidden){let s=Z("vHome").querySelector(".cnt");n=s?s.offsetTop+s.offsetHeight+24-Z("vHome").offsetTop+2:200}else n=t*.5;Yn={peek:Math.min(Math.round(n),t*.62),mid:Math.round(t*.6),full:t-64},Yn.mid<Yn.peek+60&&(Yn.mid=Math.min(Yn.full,Yn.peek+140)),Bh()}function Bh(){if(!Zt)return;ms=Yn[Ti]||200;let i=Z("panel");i.dataset.s=Ti,i.style.setProperty("--vis",ms+"px"),ze.style.setProperty("--pk",ms+"px"),W.in={l:0,r:0,t:58,b:Ti==="full"?Yn.mid:ms+(Y0()?70:0)},xa(),ce()}function Sn(i){Ti=i,i==="peek"&&(Z("scroll").scrollTop=0),Zt&&Bh()}var Y0=()=>!(j&&j.on)&&(!Zt||Ti==="peek"&&["home","plot","build","villa","group"].includes(R.v));function xa(){Z("sunbar").classList.toggle("off",!(Y0()||ze.classList.contains("standing")))}var LM=()=>{let i=[[-600,-60],[-440,-60],[-520,20]];for(let t in vt)if(vt[t].st!=="S"&&vt[t].st!=="U"||t==="225")for(let e=0,n=vt[t].r;e<n.length;e+=2)i.push([n[e],n[e+1]]);return i},Z0=[],Q0=(i,t)=>Z0.some(e=>i+46>e.left&&i-46<e.right&&t-24>e.top&&t-66<e.bottom);function DM(i,t){let e=W.s,n=W.ins,s=W.ext,r=et.cam,a=0;W.s={...e,...i},W.ins={...t},W.ext=null,W.apply();for(let[o,l,c]of[[...vt[225].c,15],[-520,-35,13]]){let f=r.projectionMatrix.elements,u=r.matrixWorldInverse.elements,h=et.g.at(o,l)+c,d=u[0]*o+u[4]*h+u[8]*l+u[12],p=u[1]*o+u[5]*h+u[9]*l+u[13],v=-(u[2]*o+u[6]*h+u[10]*l+u[14]),g=((f[0]*d-f[8]*v)/v*.5+.5)*et.w,m=(.5-(f[5]*p-f[9]*v)/v*.5)*et.h;(g<50||g>et.w-50||m<70||Q0(g,m))&&a++}return W.s=e,W.ins=n,W.ext=s,W.apply(),1+.3*a}function tg(){Z0=["tools","logo","bMenu","bLang"].map(n=>Z(n).getBoundingClientRect()).filter(n=>n.width);let i=W.in,t=F.dir==="rtl",e=W.pts?Zt?[et.w*.1,et.w*.05,58]:[150,30,84]:[0,0,0];W.in={l:i.l+e[t?0:1],r:i.r+e[t?1:0],t:i.t+e[2],b:Zt&&Ti!=="peek"?Yn.peek+70:i.b},W.cost=W.pts?n=>DM(n,i):null,W.setHome(),W.in=i}function _a(i){let t=innerWidth,e=innerHeight;Zt=t<900,Z("panel").style.transform="",(i||!gs)&&(gs=Math.min(devicePixelRatio||1,Zt?1.75:2)),et.resize(t,e,gs);let s=F.dir==="rtl"?"r":"l";W.in={l:0,r:0,t:Zt?58:20,b:Zt?200:110},R.tv?W.in={l:0,r:0,t:30,b:70}:Zt||(W.in[s]=410),Zt?ts():(ze.style.setProperty("--pk","0px"),xa()),i&&(W.ins={...W.in}),Ce&&(W.minD=Sd()),tg(),R.home&&!i&&!Hn&&(Object.assign(W.s,W.home),W.apply()),Ae=!0}function FM(){let i=Z("grab"),t=Z("panel"),e=0,n=0,s=!1,r=0,a=0,o=0,l=0,c=h=>{Zt&&(h.currentTarget===t&&(Ti!=="peek"||h.target.closest("input,select,.chips,#grab"))||(s=!0,r=0,e=a=h.clientY,n=ms,o=0,l=h.timeStamp))},f=h=>{if(!s)return;let d=e-h.clientY;if(r=Math.max(r,Math.abs(d)),r>6){t.classList.add("drag"),o=(a-h.clientY)/Math.max(1,h.timeStamp-l);let p=Gn(n+d,120,Yn.full);t.style.setProperty("--vis",p+"px"),ms=p}a=h.clientY,l=h.timeStamp},u=h=>{if(!s)return;if(s=!1,t.classList.remove("drag"),r<=6){(h.currentTarget===i||h.target.closest("#grab"))&&Sn(Ti==="peek"?"mid":Ti==="mid"?"full":"peek");return}eg=performance.now();let d=["peek","mid","full"],p="peek",v=ms+o*170;for(let g of d)Math.abs(Yn[g]-v)<Math.abs(Yn[p]-v)&&(p=g);Sn(p)};i.addEventListener("pointerdown",h=>{i.setPointerCapture(h.pointerId),c(h)}),i.addEventListener("pointermove",f),i.addEventListener("pointerup",u),i.addEventListener("pointercancel",u),t.addEventListener("pointerdown",c),addEventListener("pointermove",h=>s&&f(h)),addEventListener("pointerup",h=>s&&u({currentTarget:t,target:h.target,timeStamp:h.timeStamp}))}var eg=0,ng=window.SpeechRecognition||window.webkitSpeechRecognition,Ei=null;function NM(){if(Ei){Ei.stop();return}try{Ei=new ng}catch{return}Ei.lang=F===Ze.ar?"ar-JO":"en-US",Ei.interimResults=!0;let i=Z("mic"),t=Z("q");i.classList.add("rec"),t.placeholder=F.hear,Ei.onresult=e=>{let n=[...e.results].map(s=>s[0].transcript).join(" ");t.value=n,R.chip="",$h(n,{noFly:!e.results[e.results.length-1].isFinal})},Ei.onend=()=>{Ei=null,i.classList.remove("rec"),t.placeholder=F.ask},Ei.onerror=e=>{/no-speech|aborted/.test(e.error||"")||Ci(F.micErr)};try{Ei.start()}catch{Ei.onend(),Ci(F.micErr)}}function Md(i){F=Ze[i],ve=ig[i],ze.lang=i,ze.dir=F.dir,mr.set("lang",i),document.title=F.title,document.querySelectorAll("[data-t]").forEach(t=>t.textContent=F[t.dataset.t]),Z("bLang").textContent=F.otherL,Z("bLang").setAttribute("aria-label",F.other),Z("bMenu").innerHTML=Ut("menu"),Z("bMenu").setAttribute("aria-label",F.menu),Z("bN").innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l5.6 17.2L12 16z" fill="currentColor"/><path d="M12 2.5L6.4 19.7 12 16z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',Z("bN").setAttribute("aria-label",F.north2),Z("bHome").innerHTML=Ut("fit"),Z("bHome").setAttribute("aria-label",F.home),Z("bList").innerHTML=Ut("heart"),Z("bList").setAttribute("aria-label",F.list),Z("c").setAttribute("aria-label",F.h1)}function UM(){let i=F===Ze.ar?"en":"ar";Md(i),pd(),Ho(),et.compass(F===Ze.ar?["\u0634","\u0642","\u062C","\u063A"]:["N","E","S","W"]),q0(),fd(),_a();let t=R.v,e=R.pid,n=R.gid;t==="plot"?vs(e,{noFly:!0}):t==="build"?Ea(e):t==="villa"?Ri():t==="group"?vd(n):t==="about"?bd():t==="list"?Uh():(ts(),Qi(600))}var ya={pl:()=>j.turn(-1),pr:()=>j.turn(1),real:()=>Xh(!Ce),fly:i=>VM(i.dataset.id),flyb:i=>{let t=i.dataset.id,e=Lt.best[t];e&&Sa(e.i,e.t,t,!0)},flights:GM,flight:i=>Sa(+i.dataset.i,0),fx:Go,fp:()=>{Lt.end?(Lt.seek(0),Lt.play()):Lt.want?Lt.pause():Lt.play(),Bs(!0)},fr:i=>{Lt.rate=Lt.rate>=2?1:Lt.rate+.5,Lt.v.playbackRate=Lt.rate,Bs(!0)},fw:qM,fc:()=>{Z("fcard").hidden=!0,R.pid=R.fh||null,R.fh&&(R.v="build"),et.pick(R.pid),Lt.play(),Bs(!0)},fd:i=>{let t=i.dataset.id;Go(!0),t==="225"?Ri():vs(t)},lang:UM,about:()=>R.v==="about"?dr():bd(),home:dr,villa:Ri,plot:i=>vs(i.dataset.id),group:i=>vd(+i.dataset.i),chip:i=>TM(i.dataset.c),qx:()=>{R.q="",R.chip="",Z("q").value="",R.res=null,R.near=!1,R.crit=null,Zi(),Qi()},mic:NM,fit:()=>{R.v!=="home"?dr():Qi()},north:()=>{W.spin=!1;let i=34.4*Math.PI/180;if(j&&j.on){let t=j.ring.map(e=>[Math.cos(j.az(j.P[e.i],j.foc)-i),e.i]).sort((e,n)=>n[0]-e[0])[0];if(t&&j.cur&&t[1]!==j.cur.i){let e=j.id&&vt[j.id];j.open(t[1],j.foc,{ring:j.ring,box:e?j.box(j.P[t[1]],e.r,2):null})}return}if(W.turning()){let t=W.whole(i);W.fly(t,{ms:1100})}else W.fly({a:i},{ms:900,flat:!0})},list:Uh,share:i=>F0(i.dataset.id,R.v==="build"?kh(R.o):""),fs:()=>F0(R.pid,R.fh&&R.v==="build"?kh(R.o):"",R.pid?"fly=1":"fly="+Lt.J.c[Lt.i].id),save:i=>{let t=i.dataset.id,e=R.list.indexOf(t);e<0?R.list.push(t):R.list.splice(e,1),mr.set("list",R.list.join(","));let n=e<0;i.classList.toggle("on",n),i.setAttribute("aria-pressed",n),i.setAttribute("aria-label",n?F.saved:F.save),Z("bList").hidden=!R.list.length,n&&Ci(F.listN(R.list.length))},unsave:i=>{R.list=R.list.filter(t=>t!==i.dataset.id),mr.set("list",R.list.join(",")),Uh()},stand:i=>xd(i.dataset.id),leave:X0,eye:i=>{R.eye=+i.dataset.i,W.st.te=+F.eyeH[R.eye],Z("eyes").querySelectorAll("button").forEach((t,e)=>t.classList.toggle("on",e===R.eye)),ce()},gyro:i=>{CM(),i.remove()},build:i=>Ea(i.dataset.id),opt:i=>{let t=i.dataset.k,e=i.dataset.v;e==="x"?(R.o[t]=R.o[t]?0:1,i.classList.toggle("on",!!R.o[t])):(R.o[t]=+e,i.parentNode.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n===i))),Oh(t==="f")},film:()=>{let i=vt[R.pid],t=Z("film");if(t.innerHTML){t.innerHTML="";return}t.innerHTML=`<video class="v" style="margin-top:12px" controls autoplay muted loop playsinline poster="../vid/${i.vid}.webp" src="../vid/${i.vid}.mp4"></video><p class="no" style="margin-top:6px">${F.filmNote}</p>`,Zt&&Sn("mid"),setTimeout(()=>t.scrollIntoView({block:"nearest",behavior:R.still?"auto":"smooth"}),250)},season:i=>{R.season=+i.dataset.i;let t=vt[R.pid];Z("bars").innerHTML=qf(t.lit[R.season?2:0]),i.parentNode.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n===i));let e=Z("vSub").querySelector(".fig");e&&(e.innerHTML=Wf(t,F,R.season).svg)},day:i=>{R.day=+i.dataset.i,fd(),Vn(R.h),ce()},card:i=>j0(i.dataset.id),mx:()=>{Z("modal").hidden=!0,Z("modal").innerHTML=""},ar:K0,tour:()=>{dr(),_d()},stop:yd,park:()=>{sn(!1),R.home=!1,Ce&&j&&j.ground(-520,-32,{reach:90})||W.fly(No(-520,-32,.3,.66,250),{ms:1500}),Ci(F.park+(F===Ze.ar?"\u060C ":", ")+F.parkS)}};document.addEventListener("click",i=>{if(performance.now()-eg<60){i.preventDefault();return}let t=i.target.closest("[data-a]");if(t){let e=ya[t.dataset.a];e&&(t.tagName!=="A"&&i.preventDefault(),e(t))}else i.target===Z("modal")&&ya.mx()});addEventListener("keydown",i=>{if(Lt&&Lt.on&&i.key===" "&&(i.preventDefault(),ya.fp()),i.key==="Escape"){if(Lt&&Lt.on){Go();return}Z("modal").hidden?ke&&!R.tv?yd():ze.classList.contains("standing")?X0():R.v!=="home"&&dr():ya.mx()}});function zo(){let i=Cf().h,[t,e]=oa(...Vh());return i>t+.5&&i<e-.4?i:e-2}var ad=(i,t)=>{let e=W.hit(i,t);if(!e)return null;for(let n of et.tid){let s=vt[n];if(s.st!=="S"&&Vi(s.r,e[0],e[1]))return n}if(Vi(vt[225].r,e[0],e[1]))return"225";for(let n in vt)if(Vi(vt[n].r,e[0],e[1]))return n;return e};function kM(i){let t=Z("vHome").querySelector(".row.hi");if(t&&t.classList.remove("hi"),i){let e=Z("vHome").querySelector(`.row[data-id="${i}"]`);e&&e.classList.add("hi")}}async function od(){let i=ri.get("lang")||mr.get("lang")||"ar";Md(Ze[i]?i:"ar"),Z("ldT").textContent=F.load,R.list=(mr.get("list")||"").split(",").filter(s=>/^\d{3}$/.test(s));let t=document.querySelector(".br b");t.style.width="18%",ri.get("view")!=="draw"&&Qf();let e=fetch("../plots-status.json?"+Date.now(),{cache:"no-store"}).then(s=>s.ok?s.json():null).catch(()=>null);Ke=await fetch("model.json"+Oo).then(s=>s.json()),vt=Ke.plots,t.style.width="34%",O0(await e),zs={};for(let s in vt)zs[s]=c0(s,vt[s],Ke.groups);Zt=innerWidth<900,R.tv&&ze.classList.add("tour","tv");let n=Zt||navigator.deviceMemory&&navigator.deviceMemory<4;et=new ch(Z("c"),{hi:!n}),await Promise.all([et.load("",Ke,Oo),document.fonts.load('600 40px "Lexend Variable"'),document.fonts.load('500 40px "Readex Pro Variable"',"\u0634\u0645\u0627\u0644")]),t.style.width="82%",_e=new dh(et),ud=et.tid.map(s=>[0,vt[s].st==="A"?1:0,0,0]),W=new uh(et,Z("c"),{still:R.still,move:()=>{Ae=!0,Wh()},wake:ce,touch:()=>{Hn&&va(),sn(!1),R.home=!1,!cd&&Ce&&j&&!j.on&&!Ai&&R.v==="home"&&(cd=!0,setTimeout(()=>{!j.on&&R.v==="home"&&Ci(ve.hint)},900)),Z("sunbar").classList.remove("open"),Zt&&Ti!=="peek"&&!ze.classList.contains("standing")&&Sn("peek")},dbl:()=>{clearTimeout(id)},lock:()=>!!ke,look:(s,r,a,o,l)=>{!j||!j.on||(!a&&l&&(j.vel=[0,0]),j.drag(s,r,a,o),Ae=!0,ce())},zoom:(s,r,a)=>{j&&j.on&&j.zoom(s,r,a)},tapZoom:(s,r)=>{j&&j.on&&j.tapZoom(s,r)},deep:(s,r)=>{if(!Ce||!j||j.on||Ai||Lt&&Lt.on)return!1;let a=W.hit(s,r);return!!(a&&j.ground(a[0],a[1],{az:W.s.a,wide:!0}))},key:s=>{if(!j||!j.on)return;let r=s.key;if(!(!j.cur||j.cur.live)){if(r==="ArrowLeft")j.turn(-1);else if(r==="ArrowRight")j.turn(1);else if(r==="+"||r==="=")j.tapZoom(et.w/2,et.h/2);else if(r==="-")j.h.up();else return;s.preventDefault(),ce()}},stand:s=>{et.farM.visible=s>.02&&!Ce,Tt.uFogK.value=Ce?0:s,et.tableMesh.visible=et.compG.visible=s<.5&&!Ce,s===0&&(xa(),PM())},hover:(s,r,a)=>{if(a==="touch"||ke||W.k>0||Hn||j&&j.on&&(j.tr||j.cur.live))return;let o=performance.now();if(o-(k0||0)<45)return;k0=o;let l=ad(s,r),c=typeof l=="string"&&vt[l].st!=="U"&&R.pid!==l?l:null;Z("c").classList.toggle("hov",!!c||l==="225"),R.hov!==c&&(R.hov=c,kM(c),ce())},tap:(s,r)=>{if(Lt&&Lt.on){WM(s,r);return}if(W.k>0||j&&j.tr)return;clearTimeout(id);let a=ad(s,r);id=setTimeout(()=>{if(typeof a=="string")a==="225"?Ri():vt[a].st!=="U"&&vs(a);else if(a)if(et.b?XM(a):null)Ci(F.naT);else if(Ce&&j&&!j.on&&!Ai&&R.v==="home"){let l=W.hit(s,r);l&&j.ground(l[0],l[1],{az:W.s.a,wide:!0})}else Zt&&!(j&&j.on)&&R.v!=="home"&&R.v!=="build"&&dr()},Hh?230:0)}}),q0(),pd(),et.compass(F===Ze.ar?["\u0634","\u0642","\u062C","\u063A"]:["N","E","S","W"]),_M(),FM(),Z("bList").hidden=!R.list.length,_a(!0),Object.assign(W.s,W.home),R.h=zo(),fd(),Vn(R.h),W.apply(),dd(1),et.render(),t.style.width="90%",document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{ts(),Ae=!0,ce()}),await Promise.race([new Promise(s=>zM(s)),new Promise(s=>setTimeout(s,Zt?8e3:7e3))]),t.style.width="100%",setTimeout(jM,120),addEventListener("resize",()=>{clearTimeout(od.r),od.r=setTimeout(()=>{_a(),ce()},120)}),document.addEventListener("visibilitychange",()=>{document.hidden||ce()}),setInterval(async()=>{if(document.hidden)return;let s=await fetch("../plots-status.json?"+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.json():null).catch(()=>null);O0(s)&&(R.v==="home"&&Zi(),ce()),R.live&&!Un&&!ke&&!ld&&R.day===0&&Vn(zo())},6e4),Z("c").addEventListener("webglcontextlost",s=>{s.preventDefault(),setTimeout(()=>location.reload(),400)}),window.GL={RU:Qe,get RL(){return oe},get FL(){return Lt},get PH(){return j},setReal:Xh,W:et,cam:W,S:R,A:ya,U:Tt,V:_e,plotV:vs,villaV:Ri,groupV:vd,buildV:Ea,standV:xd,aboutV:bd,listV:Uh,ask:$h,setSun:Vn,runTour:_d,stopTour:yd,card:j0,setSheet:Sn,frame:qh,get P(){return vt},get J(){return Ke}}}var ig={ar:{inF:"\u0634\u0627\u0647\u062F\u0647 \u0641\u064A \u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062F\u0631\u0648\u0646",real:"\u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629",draw:"\u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0627\u0644\u0645\u0631\u0633\u0648\u0645",fly:"\u0645\u0646 \u0643\u0627\u0645\u064A\u0631\u0627 \u0627\u0644\u062F\u0631\u0648\u0646",flyS:"\u0645\u0634\u0627\u0647\u062F \u0645\u0635\u0648\u0651\u0631\u0629\u060C \u0648\u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0645\u0631\u0633\u0648\u0645\u0629 \u0639\u0644\u064A\u0647\u0627 \u0628\u062D\u0627\u0644\u062A\u0647\u0627 \u0627\u0644\u0622\u0646",fromD:"\u0634\u0627\u0647\u062F\u0647\u0627 \u0645\u0646 \u0627\u0644\u062F\u0631\u0648\u0646",fromDs:"\u0641\u064A\u062F\u064A\u0648 \u0645\u0639 \u062D\u062F\u0648\u062F \u0627\u0644\u0642\u0637\u0639\u0629",shot:i=>"\u0635\u064F\u0648\u0651\u0631 \u0641\u064A "+i,walk:"\u062A\u062C\u0648\u0651\u0644 \u0645\u0646 \u0647\u0646\u0627",more:"\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644",cont:"\u0623\u0643\u0645\u0644",play:"\u062A\u0634\u063A\u064A\u0644",pause:"\u0625\u064A\u0642\u0627\u0641",speed:"\u0627\u0644\u0633\u0631\u0639\u0629",dr:"\u0627\u0644\u062F\u0631\u0648\u0646",sub:"\u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0645\u0646 \u0627\u0644\u0642\u0645\u0631 \u0627\u0644\u0635\u0646\u0627\u0639\u064A. \u0642\u0631\u0651\u0628 \u0623\u0648 \u0627\u0644\u0645\u0633 \u0623\u064A \u0642\u0637\u0639\u0629 \u0644\u062A\u0631\u0649 \u0623\u0631\u0636\u0647\u0627 \u0641\u064A \u0635\u0648\u0631\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0645\u0646 \u0627\u0644\u062F\u0631\u0648\u0646.",src:(i,t)=>`\u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u062F\u0631\u0648\u0646 ${i} \u0648${t}`,how:(i,t)=>`\u0643\u0644 \u0645\u0646\u0638\u0631 \u0642\u0631\u064A\u0628 \u0635\u0648\u0631\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0645\u0646 \u0627\u0644\u062F\u0631\u0648\u0646: \u0645\u0639\u0638\u0645 \u0627\u0644\u0635\u0648\u0631 \u0645\u0646 ${i}\u060C \u0648\u0645\u0627 \u0644\u0645 \u064A\u0638\u0647\u0631 \u0641\u064A\u0647\u0627 \u0645\u0646 ${t}\u060C \u0641\u0642\u062F \u064A\u062E\u062A\u0644\u0641 \u0628\u0639\u0636\u0647\u0627 \u0639\u0646 \u0627\u0644\u0648\u0627\u0642\u0639 \u0627\u0644\u064A\u0648\u0645. \u0627\u0644\u0645\u0646\u0638\u0631 \u0627\u0644\u0628\u0639\u064A\u062F \u0635\u0648\u0631\u0629 \u0642\u0645\u0631 \u0635\u0646\u0627\u0639\u064A \u0623\u0642\u062F\u0645 \u0645\u0646 \u062A\u0635\u0648\u064A\u0631 ${i}\u060C \u0641\u0644\u0627 \u062A\u0638\u0647\u0631 \u0641\u064A\u0647\u0627 \u0628\u0639\u0636 \u0627\u0644\u0628\u064A\u0648\u062A \u0627\u0644\u062C\u062F\u064A\u062F\u0629. \u0627\u0644\u0642\u0637\u0639 \u0645\u0631\u0633\u0648\u0645\u0629 \u0645\u0646 \u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A \u0648\u0645\u0636\u0628\u0648\u0637\u0629 \u0639\u0644\u0649 \u0623\u0631\u0635\u0641\u0629 \u0627\u0644\u0634\u0648\u0627\u0631\u0639.`,sat:"\u0627\u0644\u0623\u0642\u0645\u0627\u0631 \xA9 Mapbox \xA9 OpenStreetMap \xA9 Maxar",standT:"\u0631\u0633\u0645 \u062A\u0642\u0631\u064A\u0628\u064A \u0644\u0644\u0645\u0646\u0638\u0631 \u0645\u0646\u0647\u0627",look:"\u0627\u0633\u062D\u0628 \u0644\u062A\u0646\u0638\u0631 \u062D\u0648\u0644\u0643\u060C \u0648\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0642\u0637\u0639\u0629",ang:(i,t)=>`\u0632\u0627\u0648\u064A\u0629 ${i} \u0645\u0646 ${t}`,one:"\u0635\u0648\u0631\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0645\u0646 \u0627\u0644\u062F\u0631\u0648\u0646",pd:i=>"\u0635\u064F\u0648\u0651\u0631\u062A \u0641\u064A "+i,pl:"\u0627\u0644\u0632\u0627\u0648\u064A\u0629 \u0627\u0644\u0633\u0627\u0628\u0642\u0629",pr:"\u0627\u0644\u0632\u0627\u0648\u064A\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",hint:"\u0642\u0631\u0651\u0628 \u0639\u0644\u0649 \u0623\u064A \u0645\u0643\u0627\u0646 \u0644\u062A\u0631\u0649 \u0635\u0648\u0631\u062A\u0647 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629",home:"\u062A\u062E\u064A\u0651\u0644 \u0628\u064A\u062A\u0643 \u0639\u0644\u064A\u0647\u0627"},en:{inF:"See it in the drone film",real:"Real photo view",draw:"Drawn model",fly:"From the drone camera",flyS:"Filmed scenes with the available plots drawn on them at their current status",fromD:"See it from the drone",fromDs:"Video with the plot outlined",shot:i=>"Filmed "+i,walk:"Explore from here",more:"Details",cont:"Continue",play:"Play",pause:"Pause",speed:"Speed",dr:"Drone",sub:"The project from the satellite. Zoom in or tap any plot to see its ground in a real drone picture.",src:(i,t)=>`Drone footage ${i} and ${t}`,how:(i,t)=>`Every close look is a real drone picture: most are from ${i}, and places they missed are from ${t}, so some may differ from today. The view from far away is a satellite picture older than ${i}, so some new houses are missing in it. Plots are drawn from the land plan and fitted to the street kerbs.`,sat:"Satellite \xA9 Mapbox \xA9 OpenStreetMap \xA9 Maxar",standT:"A rough drawing of its view",look:"Drag to look around, tap any plot",ang:(i,t)=>`Angle ${i} of ${t}`,one:"Real drone picture",pd:i=>"Taken "+i,pl:"Previous angle",pr:"Next angle",hint:"Zoom in anywhere to see its real picture",home:"Picture your own house on it"}},ve=ig.ar,Sd=()=>Math.max(800,Math.min((W.home&&W.home.D||2400)*.8,et.h/(2*Math.tan((Zt?36:30)*Math.PI/360)*1.07))),ld=!1,Ma=!1,sg=()=>{let i=j&&j.cur;if(!i)return;let t=i.k===2;et.setSun(t?2024:2026,5,t?4:9,i.live?15:Math.min(i.h,16)),oe.light(),Ae=!0,ce()};function vr(i){Ai=null,Ce=i,oe.on=i,rg(i),Tt.uWipe.value=i?1e9:-1e9,oe.g.visible=i,et.drawn(!i),Ae=!0,ce()}function wd(){Ma&&(Ma=!1,et.drawn(!1),oe.g.visible=!0,Ae=!0,ce())}function zh(i,t,e){vr(!0),Ma=!0,et.drawn(!0),oe.g.visible=!1;let n=j.J.pl[i],s=i&&n&&n.length?j.plot(i,t):e?j.ground(e[0],e[1],t):!1;Promise.resolve(s).then(r=>{r||(wd(),W.limits(),W.fly({D:Math.max(W.s.D,W.minD)},{ms:600}))})}function N0(i){let t=i?Math.min(devicePixelRatio||1,3):gs;et.r.getPixelRatio()!==t&&(et.resize(et.w,et.h,t),Ae=!0)}var OM=()=>{let i=R.tv||ke||ze.classList.contains("flying"),t=Zt||i?0:410,e=F.dir==="rtl",n=Zt&&!i?Math.min(ms||0,Yn.mid||0):0,s=Zt?8:26;return{W:et.w,H:et.h,l:e?0:t,r:e?t:0,t:0,b:n,cl:(e?0:t)+s,cr:(e?t:0)+s,ct:R.tv?et.h*.05:Zt?66:22,cb:R.tv?et.h*.27:n+(i?Zt?120:80:Zt?72:86)}},BM={wake:ce,still:()=>R.still,mob:()=>Zt,free:OM,busy:i=>ze.classList.toggle("busy",i),enter(){ze.classList.add("pic"),Hn&&va(),sn(!1),Bh(),xa()},left(){ze.classList.remove("pic"),N0(!1),Bh(),xa(),U0(),et.shadow.s=0,et.dirtyShadow=!0},landed(i){wd(),i.live||N0(!0),j.house&&sg()},shown(i){i.live||(cd=!0),U0()},moved(){R.home=!1},up(){let i=j.foc;i&&(R.home=!1,!j.wider()&&W.fly({x:i.x*.8,z:i.z*.8,a:j.a,p:.8,D:W.minD*1.25,f:W.home.f},{ms:1300}))}},cd=!1;function U0(){let i=Z("picb"),t=j&&j.tr,e=j&&j.on&&!(t&&t.out)?t?t.b:j.cur:null;if(!e||e.live||ke||R.tv){i.hidden=!0;return}i.hidden=!1;let n=j.foc,s=[...j.ring],r=s.length,a=r?j.az(j.P[s[0].i],n):0,o=c=>{let f=((j.az(j.P[c.i],n)-a)*(F.dir==="rtl"?-1:1)+4*Math.PI)%(2*Math.PI);return c===j.ring[0]?0:f},l=s.sort((c,f)=>o(c)-o(f)).findIndex(c=>c.i===e.i)+1;i.innerHTML=`<button class="bt sq" data-a="pl" aria-label="${ve.pl}" ${r>1?"":"hidden"}>${Ut("back")}</button><div><b>${r>1&&l?ve.ang(l,r):ve.one}</b><small>${ve.pd(j.J.d[e.k])}</small></div><button class="bt sq" data-a="pr" aria-label="${ve.pr}" ${r>1?"":"hidden"}>${Ut("back")}</button>`}async function zM(i){if(ri.get("view")==="draw"||ze.dataset.rv==="off"&&ri.get("view")!=="real"){i();return}try{oe=new _h(et,{mob:Zt}),oe.changed=()=>{Ae=!0,Wh()},oe.film=()=>Lt&&Lt.on;let t=new Rh(et,W,BM);await Promise.all([oe.load("real/",Oo),t.load("real/",Oo)]),j=t,oe.light(),Ho(),W.away=(f,u)=>j.on&&j.leave(f,u),Lt=new Eh(et,oe,W,j,{wake:ce,mob:()=>Zt,ui:()=>Bs(!0),ended:()=>Bs(!0)}),et.g.use(oe.near,oe.J.g5.w,oe.J.g5.h,oe.J.g5.s),await Lt.load(),Ce||et.g.use(),Ho();let e=mr.get("mode")==="draw"&&ri.get("view")!=="real",n=j.ringOf(ri.get("plot"))[0];for(!e&&!ko&&(await(n?j.want(n.i).p.catch(()=>0):oe.sat.ready),ko||vr(!0)),i();!ko;)await new Promise(f=>setTimeout(f,60));let s=ri.get("fly"),r=ri.get("plot"),a=s&&r?Lt.best[r]:null,o=Lt.J.c.findIndex(f=>f.id===s);if(a){va(),Sa(a.i,a.t,r,R.v==="build");return}if(o>=0){va(),Sa(o,0);return}if(e||Ce)return;let l=R.v,c=R.pid;if(c&&(l==="plot"||l==="villa"||l==="build")&&j.J.pl[c]){va(),l==="plot"&&Lt.best[c]&&!Z("scroll").scrollTop&&vs(c,{noFly:!0}),zh(c,l==="build"?{stay:!0,fill:Zt?.8:.52}:{});return}Xh(!0,!0)}catch(t){console.error(t),oe=null,Lt=null,j=null,i()}}function Xh(i,t){if(!oe||Ce===i||Ai||Lt&&Lt.on)return;t||mr.set("mode",i?"real":"draw");let e=R.pid;if(!i&&j&&j.on){let n=j.foc.clone(),s=j.a;vr(!1),W.fly(e&&vt[e]?{...Gs(e),a:s}:{x:n.x,z:n.z,a:s,p:.8,D:260,f:30},{ms:1100});return}if(i&&(R.v==="plot"||R.v==="villa"||R.v==="build")&&e&&j.J.pl[e]){zh(e,{stay:!0});return}if(i&&W.k===0&&!ke&&W.s.D<Sd()-1){zh(null,{az:W.s.a},[W.s.x,W.s.z]);return}if(i&&(oe.on=!0,oe.g.visible=!0),R.still||W.k>0||R.v==="build"||ke){vr(i);return}et.drawn(!0),et.tableMesh.visible=et.compG.visible=!i,Ce=i,Ai={t:0,on:i,ms:2400,mid:!1},Ho(),ce()}var Ai=null;function HM(i){let t=Ai;if(t.on&&t.t===0&&oe.pending&&(t.w=(t.w||0)+i)<7)return Tt.uWipe.value=-1e9,!0;t.t=Math.min(1,t.t+i*1e3/t.ms);let e=t.t<.5?2*t.t*t.t:1-(-2*t.t+2)**2/2,n=t.on?e:1-e;{let s=2*n-1;Tt.uWipe.value=900*s+6100*s**7}return et.slabM.visible=n<.5,!t.mid&&t.t>.5&&(t.mid=!0,rg(t.on)),t.t>=1&&(Tt.uWipe.value=t.on?1e9:-1e9,et.drawn(!t.on),oe.on=oe.g.visible=t.on,Ai=null,et.dirtyShadow=!0,R.home&&!ke&&R.v==="home"&&Qi(900)),!0}function rg(i){let t=oe.J.g5;i?et.g.use(oe.near,t.w,t.h,t.s):et.g.use(),et.upU.value=i?.6:.35,Tt.uNear.value=i?4.5:0,oe.pm_.visible=i,W.pts=i?LM():null,tg(),ko||Object.assign(W.s,W.home),W.minD=i?Sd():0,et.relabel(),et.pick(R.pid),_e.pl&&R.pid&&R.v==="build"&&Oh(),pd(),oe.light(),ze.dataset.real=i?"1":"0",et.shadow.s=0,et.dirtyShadow=!0,W.apply(),Ho(),Ae=!0,ce()}function Ho(){let i=Z("bReal"),t=Z("bFly");i.hidden=!oe,t.hidden=!Lt,i.innerHTML=Ut(Ce?"cube":"sat"),i.setAttribute("aria-label",Ce?ve.draw:ve.real),i.title=Ce?ve.draw:ve.real,t.innerHTML=Ut("drone")+`<span>${ve.dr}</span>`,t.setAttribute("aria-label",ve.fly),t.title=ve.fly;let e=Z("src");e.hidden=!Ce;{let n=Z("subT"),s=Z("hero").querySelector("p");n&&(n.textContent=Ce?ve.sub:F.sub),s&&(s.textContent=Ce?ve.sub:F.sub)}oe&&Ce&&(e.innerHTML=`<a id="mbx" href="https://www.mapbox.com/about/maps/" target="_blank" rel="noopener" aria-label="Mapbox"></a><span>${ve.src(...oe.J.dates)}${F===Ze.ar?"\u060C ":". "}${ve.sat}</span>`),oe&&(e.lang=F===Ze.ar?"ar":"en")}function GM(){sn(!1),_e.pl&&_e.hide(),R.pid=null,R.gid=-1,R.res=null,et.pick(null);let i=Lt.J.c,t=F===Ze.ar;br(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${F.back}">${Ut("back","bk")}</button><h2>${ve.fly}</h2></div><p class="no" style="margin:0 0 14px">${ve.flyS}</p><div class="fls">${i.map((e,n)=>`<button data-a="flight" data-i="${n}"><img src="real/f${e.id}.webp${Oo}" width="640" height="360" loading="lazy" alt=""><span>${t?e.ar:e.en}</span></button>`).join("")}</div><p class="no">${ve.shot(Lt.J.date)}</p>`,"flights"),Sn(Zt?"mid":"peek"),ce()}var VM=i=>{let t=Lt.best[i];t&&Sa(t.i,t.t,i)};function Sa(i,t,e,n){R.fh=n?e:null,(!Ce||Ai)&&(vr(!0),j.on||(Ma=!0,et.drawn(!0),oe.g.visible=!1)),n&&(ks=null,_e.grow(1)),W.k>0&&W.leave(0),_e.pl&&!n&&_e.hide(),R.pid=e||null,n||(et.pick(e||null),e&&(R.v=e==="225"?"villa":"plot")),R.res=null,R.gid=-1,sn(!1),W.spin=!1,W.tw=null,ze.classList.add("flying"),Z("flyb").hidden=!1,Z("fcard").hidden=!0,Z("flyb").innerHTML=`<div class="tp"><div class="tt"><b id="fT"></b><span id="fD"></span></div><div style="display:flex;gap:8px"><button class="bt sq" data-a="fs" aria-label="${F.share}">${Ut("share")}</button><button class="bt sq" data-a="fx" aria-label="${F.close}">${Ut("x")}</button></div></div><div class="bm"><button class="bt sq" id="fP" data-a="fp"></button><input id="fS" type="range" min="0" max="1000" value="0" aria-label="${ve.play}"><button class="bt sq tx num" id="fR" data-a="fr" aria-label="${ve.speed}"></button><button class="bt pr" data-a="fw">${Ut("walk")}<span>${ve.walk}</span></button></div>`;let s=Z("fS");s.addEventListener("input",()=>{Lt.seek(s.value/1e3*Lt.J.c[Lt.i].dur),Ae=!0,ce()}),Lt.open(i,t,e&&vt[e]?j.F(vt[e].c[0],vt[e].c[1]):null),_a(),Bs(!0),R.tv||Ci(ve.look)}function Bs(i){if(!Lt||!Lt.on||Z("flyb").hidden)return;let t=Lt.J.c[Lt.i],e=Z("fS");(document.activeElement!==e||!e.matches(":active"))&&(e.value=Lt.time()/t.dur*1e3),e.style.setProperty("--v",Lt.time()/t.dur*100+"%"),i&&(Z("fT").textContent=F===Ze.ar?t.ar:t.en,Z("fD").textContent=ve.shot(Lt.J.date),Z("fP").innerHTML=Ut(Lt.end||!Lt.want?"play":"pause"),Z("fP").setAttribute("aria-label",Lt.want?ve.pause:ve.play),Z("fR").textContent=Lt.rate+"\xD7")}function WM(i,t){let e=ad(i,t);if(typeof e!="string"||vt[e].st!=="A"&&vt[e].st!=="R"&&e!=="225"){Z("fcard").hidden||ya.fc();return}Lt.pause(),R.pid=e,R.v=e==="225"?"villa":"plot",et.pick(e);let n=vt[e],s=e==="225";Z("fcard").hidden=!1,Z("fcard").innerHTML=Gh(`<div class="hd"><div><span class="l">${s?F.vTag:F.plot}</span><div class="big num">${e}</div></div><div class="ar">${s?Nn(Ke.villa.land)+" "+F.m2:Hs(n)}</div></div>${s?"":`<p>${n.st==="A"?F.from(wa(n)):F.R}</p>`}<div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${bs(s?F.vMsg+`
`+kn("225"):n.st==="A"?F.waPlot(e,Hs(n),kn(e)):F.waRes(e,kn(e)))}">${Ut("wa")}${F.wa}</a><button class="bt" data-a="fd" data-id="${e}">${ve.more}</button><button class="bt sq" data-a="fc" aria-label="${ve.cont}">${Ut("play")}</button></div>`),Bs(!0),Ae=!0,ce()}function qM(){let i=R.pid,t=R.v==="build"&&R.fh;if(Go(!0),t){Ea(t);return}if(i&&vt[i]){i==="225"?Ri():vs(i);return}R.v="home",$M();let e=Lt.eye(),n=j.ground(e.x,e.z,{az:j.a,reach:220});Promise.resolve(n).then(s=>{s||Qi()})}function $M(){R.pid=null,et.pick(null),Z("vSub").hidden=!0,Z("vSub").innerHTML="",Z("vHome").hidden=!1,R.home=!1,Zi(),Sn("peek"),ts(),ce()}function Go(i){if(Lt.close(),ze.classList.remove("flying"),Z("flyb").hidden=!0,Z("fcard").hidden=!0,_a(),Ae=!0,i===!0)return;let t=R.pid;if(R.fh&&R.v==="build"){Ea(R.fh);return}t&&vt[t]&&R.v==="plot"?vs(t):R.v==="villa"?Ri():dr()}var id=0,k0=0,XM=i=>{let t=et.b,e=null;for(let n=0;n<t.gi.length;n+=3){let s=t.gi[n];if(t.gp[s]<0)continue;let r=[0,1,2].map(a=>[t.gx[2*t.gi[n+a]]/39.9-820,t.gx[2*t.gi[n+a]+1]/39.9-320]).flat();if(Vi(r,i[0],i[1])){e=t.gp[s];break}}return e!==null};function O0(i){if(!Array.isArray(i))return!1;let t=!1;for(let e of i){let n=vt[e.plot_id];if(!n||e.plot_id==="225")continue;let s={Available:"A",Reserved:"R",Sold:"S"}[e.status];s&&n.st!==s&&(n.st=s,t=!0)}return t}var ko=!1;function jM(){ko=!0;let i=ri.get("plot"),t=RM(gM.get("b")),e=ri.get("q");if(Z("load").classList.add("off"),setTimeout(()=>Z("load").remove(),800),R.tv){sn(!1),Tt.uGrow.value=1,IM();return}if(i&&vt[i]){ud.forEach((a,o)=>{a[0]=2,a[3]=.95}),sn(!1),i==="225"?Ri():vt[i].st==="A"&&t?Ea(i,t):$0(i),ce();return}if(ri.has("ar")&&K0(),e){sn(!1),Z("q").value=e,$h(e,{go:!0}),ce();return}if(R.still){Zt&&sn(!1),ce();return}let n=R.h,s=W.home,r=oa(...Vh())[0]+.12;Hn={t:0},Ce||(Tt.uGrow.value=0,Yi={t:0,d:2.9}),R.h=r,Vn(r),Object.assign(W.s,{...s,a:s.a-.62,p:Math.min(1.2,s.p+.28),D:s.D*1.12}),W.apply(),W.fly(s,{ms:4200,flat:!0,then:()=>{W.spin=!Zt}}),Nh(n,4200,()=>{va(),Zt&&setTimeout(()=>sn(!1),1300)}),ce()}function va(){Hn&&(Hn=null,Yi&&(Yi=null,Tt.uGrow.value=1,et.dirtyShadow=!0),Un&&(Un=null,Vn(zo())),ce())}try{if(!document.createElement("canvas").getContext("webgl2"))throw 0;od().catch(t=>{console.error(t),B0(F.err)})}catch{Md("ar"),B0(F.nogl)}function B0(i){let t=Z("load");t&&(t.innerHTML=`<div class="ld"><i class="lg"></i><p>${i}</p><p><a class="bt" href="">${F.retry}</a></p><p><a class="bt" href="../">${F.real}</a></p></div>`)}
