var Mm=Object.defineProperty;var bm=(i,t,e)=>t in i?Mm(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Nr=(i,t,e)=>bm(i,typeof t!="symbol"?t+"":t,e);var Hf=0,gh=1,Gf=2;var Es=1,Vf=2,dr=3,is=0,tn=1,We=2,Ts=0,pr=1,mr=2,vh=3,xh=4,Wf=5;var As=100,$f=101,qf=102,Xf=103,Yf=104,Zf=200,Kf=201,Jf=202,jf=203,_h=204,yh=205,Qf=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,ad=213,od=214,Ro=0,Co=1,Po=2,tr=3,Io=4,Lo=5,Do=6,No=7,hl=0,ld=1,cd=2,_i=0,Mh=1,bh=2,Sh=3,wh=4,Eh=5,Th=6,ga=7;var Ah=300,Fi=301,ss=302,va=303,xa=304,Uo=1e3,di=1001,Fo=1002,Ue=1003,ul=1004;var Rh=1005;var Ze=1006,hd=1007;var Rs=1008;var wn=1009,Ch=1010,Ph=1011,gr=1012,fl=1013,ti=1014,En=1015,ei=1016,dl=1017,pl=1018,Cs=1020,Ih=35902,Lh=35899,Dh=1021,Nh=1022,Tn=1023,mi=1026,yi=1027,Uh=1028,ml=1029,rs=1030,gl=1031;var vl=1033,_a=33776,ya=33777,Ma=33778,ba=33779,xl=35840,_l=35841,yl=35842,Ml=35843,bl=36196,Sl=37492,wl=37496,El=37488,Tl=37489,Sa=37490,Al=37491,Rl=37808,Cl=37809,Pl=37810,Il=37811,Ll=37812,Dl=37813,Nl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,zl=37819,kl=37820,Hl=37821,Gl=36492,Vl=36494,Wl=36495,$l=36283,ql=36284,wa=36285,Xl=36286;var Vr=2300,Oo=2301,Eo=2302,oh=2303,lh=2400,ch=2401,hh=2402;var ud=3200;var Yl=0,fd=1,Un="",vn="srgb",Wr="srgb-linear",$r="linear",Ee="srgb";var To=7680;var dd=519,pd=512,md=513,gd=514,Fh=515,vd=516,xd=517,Oh=518,Bh=519,zh=35044,Ea=35048;var kh="300 es",Hn=2e3,er=2001;function Sm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var wm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wm.Float16Array=Float16Array);function Em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _d(){let i=nr("canvas");return i.style.display="block",i}var nf={},ir=null;function qr(...i){let t="THREE."+i.shift();ir?ir("log",t,...i):console.log(t,...i)}function yd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=yd(i);let t="THREE."+i.shift();if(ir)ir("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=yd(i);let t="THREE."+i.shift();if(ir)ir("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pi(...i){let t=i.join(" ");t in nf||(nf[t]=!0,Zt(...i))}function Md(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bd={[Ro]:Ro,[Po]:Do,[Io]:Io,[tr]:Lo,[Co]:Co,[Do]:Po,[No]:No,[Lo]:tr},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uc=Math.PI/180,Bo=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Tm(i,t){return(i%t+t)%t}function Fc(i,t,e){return(1-e)*i+e*t}function Zl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var $h=class $h{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$h.prototype.isVector2=!0;var Ht=$h,Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==h||c!==d||f!==p){let g=l*h+c*d+f*p+u*x;g<0&&(h=-h,d=-d,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);m=Math.sin(m*_)/b,o=Math.sin(o*_)/b,l=l*m+h*o,c=c*m+d*o,f=f*m+p*o,u=u*m+x*o}else{l=l*m+h*o,c=c*m+d*o,f=f*m+p*o,u=u*m+x*o;let _=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=_,c*=_,f*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],u=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*u+l*d-c*h,t[e+1]=l*p+f*h+c*u-o*d,t[e+2]=c*p+f*d+o*h-l*u,t[e+3]=f*p-o*u-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),u=o(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u+h*d*p;break;case"YZX":this._x=h*f*u+c*d*p,this._y=c*d*u+h*f*p,this._z=c*f*p-h*d*u,this._w=c*f*u-h*d*p;break;case"XZY":this._x=h*f*u-c*d*p,this._y=c*d*u-h*f*p,this._z=c*f*p+h*d*u,this._w=c*f*u+h*d*p;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],u=e[10],h=n+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qh=class qh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*f,this.y=n+l*f+o*c-r*u,this.z=s+l*u+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oc.copy(this).projectOnVector(t),this.sub(Oc)}reflect(t){return this.sub(Oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qh.prototype.isVector3=!0;var G=qh,Oc=new G,sf=new Ln,Xh=class Xh{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],u=n[7],h=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],b=s[4],S=s[7],E=s[2],M=s[5],v=s[8];return r[0]=a*x+o*_+l*E,r[3]=a*g+o*b+l*M,r[6]=a*m+o*S+l*v,r[1]=c*x+f*_+u*E,r[4]=c*g+f*b+u*M,r[7]=c*m+f*S+u*v,r[2]=h*x+d*_+p*E,r[5]=h*g+d*b+p*M,r[8]=h*m+d*S+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=f*a-o*c,h=o*l-f*r,d=c*r-a*l,p=e*u+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-f*n)*x,t[2]=(o*n-s*a)*x,t[3]=h*x,t[4]=(f*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(t,e)),this}rotate(t){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-t)),this}translate(t,e){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Xh.prototype.isMatrix3=!0;var ee=Xh,Bc=new ee,rf=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Am(){let i={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?$r:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wr]:{primaries:t,whitePoint:n,transfer:$r,toXYZ:rf,fromXYZ:af,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:rf,fromXYZ:af,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var me=Am();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=nr("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rm=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zc(s[a].image)):r.push(zc(s[a]))}else r=zc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Cm=0,kc=new G,hn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=Ze,a=Rs,o=Tn,l=wn,c=i.DEFAULT_ANISOTROPY,f=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Ps(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kc).x}get height(){return this.source.getSize(kc).y}get depth(){return this.source.getSize(kc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Uo:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Uo:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Ah;hn.DEFAULT_ANISOTROPY=1;var Yh=class Yh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],u=l[8],h=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,S=(d+1)/2,E=(m+1)/2,M=(f+h)/4,v=(u+x)/4,y=(p+g)/4;return b>S&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=v/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=y/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=y/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(h-f)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yh.prototype.isVector4=!0;var Ae=Yh,ko=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var cl=class cl{constructor(t,e,n,s,r,a,o,l,c,f,u,h,d,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,u,h,d,p,x,g)}set(t,e,n,s,r,a,o,l,c,f,u,h,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),a=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*f,d=a*u,p=o*f,x=o*u;e[0]=l*f,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,d=l*u,p=c*f,x=c*u;e[0]=h+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,d=l*u,p=c*f,x=c*u;e[0]=h-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,d=a*u,p=o*f,x=o*u;e[0]=l*f,e[4]=p*c-d,e[8]=h*c+x,e[1]=l*u,e[5]=x*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*f,e[4]=x-h*u,e[8]=p*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*u+p,e[10]=h-x*u}else if(t.order==="XZY"){let h=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*f,e[4]=-u,e[8]=c*f,e[1]=h*u+x,e[5]=a*f,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*f,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pm,t,Im)}lookAt(t,e,n){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),$i.crossVectors(n,Cn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),$i.crossVectors(n,Cn)),$i.normalize(),qa.crossVectors(Cn,$i),s[0]=$i.x,s[4]=qa.x,s[8]=Cn.x,s[1]=$i.y,s[5]=qa.y,s[9]=Cn.y,s[2]=$i.z,s[6]=qa.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],u=n[5],h=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],b=n[7],S=n[11],E=n[15],M=s[0],v=s[4],y=s[8],C=s[12],A=s[1],N=s[5],P=s[9],L=s[13],B=s[2],H=s[6],z=s[10],O=s[14],X=s[3],W=s[7],Z=s[11],ct=s[15];return r[0]=a*M+o*A+l*B+c*X,r[4]=a*v+o*N+l*H+c*W,r[8]=a*y+o*P+l*z+c*Z,r[12]=a*C+o*L+l*O+c*ct,r[1]=f*M+u*A+h*B+d*X,r[5]=f*v+u*N+h*H+d*W,r[9]=f*y+u*P+h*z+d*Z,r[13]=f*C+u*L+h*O+d*ct,r[2]=p*M+x*A+g*B+m*X,r[6]=p*v+x*N+g*H+m*W,r[10]=p*y+x*P+g*z+m*Z,r[14]=p*C+x*L+g*O+m*ct,r[3]=_*M+b*A+S*B+E*X,r[7]=_*v+b*N+S*H+E*W,r[11]=_*y+b*P+S*z+E*Z,r[15]=_*C+b*L+S*O+E*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],u=t[6],h=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15],_=l*d-c*h,b=o*d-c*u,S=o*h-l*u,E=a*d-c*f,M=a*h-l*f,v=a*u-o*f;return e*(x*_-g*b+m*S)-n*(p*_-g*E+m*M)+s*(p*b-x*E+m*v)-r*(p*S-x*M+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],u=t[9],h=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=e*o-n*a,b=e*l-s*a,S=e*c-r*a,E=n*l-s*o,M=n*c-r*o,v=s*c-r*l,y=f*x-u*p,C=f*g-h*p,A=f*m-d*p,N=u*g-h*x,P=u*m-d*x,L=h*m-d*g,B=_*L-b*P+S*N+E*A-M*C+v*y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(o*L-l*P+c*N)*H,t[1]=(s*P-n*L-r*N)*H,t[2]=(x*v-g*M+m*E)*H,t[3]=(h*M-u*v-d*E)*H,t[4]=(l*A-a*L-c*C)*H,t[5]=(e*L-s*A+r*C)*H,t[6]=(g*S-p*v-m*b)*H,t[7]=(f*v-h*S+d*b)*H,t[8]=(a*P-o*A+c*y)*H,t[9]=(n*A-e*P-r*y)*H,t[10]=(p*M-x*S+m*_)*H,t[11]=(u*S-f*M-d*_)*H,t[12]=(o*C-a*N-l*y)*H,t[13]=(e*N-n*C+s*y)*H,t[14]=(x*b-p*E-g*_)*H,t[15]=(f*E-u*b+h*_)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,u=o+o,h=r*c,d=r*f,p=r*u,x=a*f,g=a*u,m=o*u,_=l*c,b=l*f,S=l*u,E=n.x,M=n.y,v=n.z;return s[0]=(1-(x+m))*E,s[1]=(d+S)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(d-S)*M,s[5]=(1-(h+m))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(p+b)*v,s[9]=(g-_)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),l=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let c=1/a,f=1/o,u=1/l;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=f,Yn.elements[5]*=f,Yn.elements[6]*=f,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,e.setFromRotationMatrix(Yn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Hn,l=!1){let c=this.elements,f=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Hn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===er)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Hn,l=!1){let c=this.elements,f=2/(e-t),u=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Hn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===er)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};cl.prototype.isMatrix4=!0;var Te=cl,Fs=new G,Yn=new Te,Pm=new G(0,0,0),Im=new G(1,1,1),$i=new G,qa=new G,Cn=new G,of=new Te,lf=new Ln,Ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(of,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lf.setFromEuler(this),this.setFromQuaternion(lf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lm=0,cf=new G,Os=new Ln,Ri=new Te,Xa=new G,Ur=new G,Dm=new G,Nm=new Ln,hf=new G(1,0,0),uf=new G(0,1,0),ff=new G(0,0,1),df={type:"added"},Um={type:"removed"},Bs={type:"childadded",child:null},Hc={type:"childremoved",child:null},Gc=!0,Vc=!0,Qe=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Ni,n=new Ln,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new ee}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=Gc,this.matrixWorldAutoUpdate=Vc,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(hf,t)}rotateY(t){return this.rotateOnAxis(uf,t)}rotateZ(t){return this.rotateOnAxis(ff,t)}translateOnAxis(t,e){return cf.copy(t).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hf,t)}translateY(t){return this.translateOnAxis(uf,t)}translateZ(t){return this.translateOnAxis(ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xa.copy(t):Xa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Ur,Xa,this.up):Ri.lookAt(Xa,Ur,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(Ri),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(df),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Um),Hc.child=t,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(df),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Nm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vc=t}};Qe.DEFAULT_UP=new G(0,1,0);var In=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fm={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Tm(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wc(a,r,t+1/3),this.g=Wc(a,r,t),this.b=Wc(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=Ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return me.workingToColorSpace(cn.copy(this),t),Math.round(ge(cn.r*255,0,255))*65536+Math.round(ge(cn.g*255,0,255))*256+Math.round(ge(cn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(cn.copy(this),e);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=vn){me.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,s=cn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(xs),Zn.s===0&&(Zn.h=xs.h),xs.s===0&&(xs.h=Zn.h);let n=Fc(Zn.h,xs.h,e),s=Fc(Zn.s,xs.s,e),r=Fc(Zn.l,xs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new ne;ne.NAMES=Ed;var Yr=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new G,Ci=new G,$c=new G,Pi=new G,zs=new G,ks=new G,pf=new G,qc=new G,Xc=new G,Yc=new G,Zc=new Ae,Kc=new Ae,Jc=new Ae,or=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Ci.subVectors(n,e),$c.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(Ci),l=Kn.dot($c),c=Ci.dot(Ci),f=Ci.dot($c),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(c*l-o*f)*h,p=(a*f-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Zc.setScalar(0),Kc.setScalar(0),Jc.setScalar(0),Zc.fromBufferAttribute(t,e),Kc.fromBufferAttribute(t,n),Jc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zc,r.x),a.addScaledVector(Kc,r.y),a.addScaledVector(Jc,r.z),a}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Ci.subVectors(t,e),Kn.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Kn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,n),ks.subVectors(r,n),qc.subVectors(t,n);let l=zs.dot(qc),c=ks.dot(qc);if(l<=0&&c<=0)return e.copy(n);Xc.subVectors(t,s);let f=zs.dot(Xc),u=ks.dot(Xc);if(f>=0&&u<=f)return e.copy(s);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(zs,a);Yc.subVectors(t,r);let d=zs.dot(Yc),p=ks.dot(Yc);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(ks,o);let g=f*p-d*u;if(g<=0&&u-f>=0&&d-p>=0)return pf.subVectors(r,s),o=(u-f)/(u-f+(d-p)),e.copy(s).addScaledVector(pf,o);let m=1/(g+x+h);return a=x*m,o=h*m,e.copy(n).addScaledVector(zs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fr),Za.subVectors(this.max,Fr),Hs.subVectors(t.a,Fr),Gs.subVectors(t.b,Fr),Vs.subVectors(t.c,Fr),!jc(Om,Hs,Gs,Vs,Za)))return!1;qi.subVectors(Gs,Hs),Xi.subVectors(Vs,Gs),_s.subVectors(Hs,Vs);let e=[0,-qi.z,qi.y,0,-Xi.z,Xi.y,0,-_s.z,_s.y,qi.z,0,-qi.x,Xi.z,0,-Xi.x,_s.z,0,-_s.x,-qi.y,qi.x,0,-Xi.y,Xi.x,0,-_s.y,_s.x,0];return jc(e,Hs,Gs,Vs,Za)?(Ka.crossVectors(qi,Xi),e=[Ka.x,Ka.y,Ka.z],jc(e,Hs,Gs,Vs,Za)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new G,new G,new G,new G,new G,new G,new G,new G],Jn=new G,Ya=new Zi,Hs=new G,Gs=new G,Vs=new G,qi=new G,Xi=new G,_s=new G,Fr=new G,Za=new G,Ka=new G,ys=new G,Om=[1,0,0,0,1,0,0,0,1];function jc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ys.fromArray(i,r);let o=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=t.dot(ys),c=e.dot(ys),f=n.dot(ys);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var He=new G,Ja=new Ht,Bm=0,Ie=class extends gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zh,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?Kl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ja.fromBufferAttribute(this,e),Ja.applyMatrix3(t),this.setXY(e,Ja.x,Ja.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wd(t,this.array)}};var Zr=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kr=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gt=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},zm=new Zi,Or=new G,Qc=new G,vi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Qc)),this.expandByPoint(Or.copy(t.center).sub(Qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},km=0,kn=new Te,th=new Qe,Ws=new G,Pn=new Zi,Br=new Zi,ui=new G,ja=new G,Qa=new G,Re=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sm(t)?Kr:Zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return th.lookAt(t),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ja.addVectors(this.boundingBox.min,Pn.min),Qa.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(ja),this.boundingBox.expandByPoint(Qa)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(ja.addVectors(Pn.min,Br.min),Qa.addVectors(Pn.max,Br.max),Pn.expandByPoint(ja),Pn.expandByPoint(Qa)):(Pn.expandByPoint(Br.min),Pn.expandByPoint(Br.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ui));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ui.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(t,c),ui.add(Ws)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ie(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new G,l[C]=new G;let f=new G,u=new G,h=new G,d=new Ht,p=new Ht,x=new Ht,g=new G,m=new G;function _(C,A,N){c[C]=c[A]=c[N]=1,f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,N),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,N),u.sub(f),h.sub(f),p.sub(d),x.sub(d);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(P),o[C].add(g),o[A].add(g),o[N].add(g),l[C].add(m),l[A].add(m),l[N].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,A=b.length;C<A;++C){let N=b[C],P=N.start,L=N.count;for(let B=P,H=Math.min(t.count,P+L);B<H;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let S=new G,E=new G,M=new G,v=new G;function y(C){M.fromBufferAttribute(s,C),v.copy(M);let A=o[C];S.copy(A),S.sub(M.multiplyScalar(M.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),E.crossVectors(v,A);let P=E.dot(l[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,P)}for(let C=0,A=n.count;C<A;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,f=new G,u=new G;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*f;for(let m=0;m<f;m++)h[p++]=c[d++]}return new Ie(h,f,u)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],u=r[c];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Go=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zh,this.updateRanges=[],this.version=0,this.uuid=Ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function mf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ps()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new G,Jr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Kl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wd(t,this.data.array)}},eh=new G,Hm=new G,Gm=new ee,jn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=eh.subVectors(n,e).cross(Hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gm.getNormalMatrix(t),s=this.coplanarPoint(eh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vm=0,Gn=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Ps(),this.name="",this.type="Material",this.blending=pr,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=yh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new jn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},lr=class extends Gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$s,zr=new G,qs=new G,Xs=new G,Ys=new Ht,kr=new Ht,Td=new Te,to=new G,Hr=new G,eo=new G,gf=new Ht,nh=new Ht,vf=new Ht,jr=class extends Qe{constructor(t=new lr){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Go(e,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new Jr(n,3,0,!1)),$s.setAttribute("uv",new Jr(n,2,3,!1))}this.geometry=$s,this.material=t,this.center=new Ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),Td.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Xs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;no(to.set(-.5,-.5,0),Xs,a,qs,s,r),no(Hr.set(.5,-.5,0),Xs,a,qs,s,r),no(eo.set(.5,.5,0),Xs,a,qs,s,r),gf.set(0,0),nh.set(1,0),vf.set(1,1);let o=t.ray.intersectTriangle(to,Hr,eo,!1,zr);if(o===null&&(no(Hr.set(-.5,.5,0),Xs,a,qs,s,r),nh.set(0,1),o=t.ray.intersectTriangle(to,eo,Hr,!1,zr),o===null))return;let l=t.ray.origin.distanceTo(zr);l<t.near||l>t.far||e.push({distance:l,point:zr.clone(),uv:or.getInterpolation(zr,to,Hr,eo,gf,nh,vf,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function no(i,t,e,n,s,r){Ys.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(kr.x=r*Ys.x-s*Ys.y,kr.y=s*Ys.x+r*Ys.y):kr.copy(Ys),i.copy(t),i.x+=kr.x,i.y+=kr.y,i.applyMatrix4(Td)}var Li=new G,ih=new G,io=new G,so=new G,Ss=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ih.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),so.copy(this.origin).sub(ih);let r=t.distanceTo(e)*.5,a=-this.direction.dot(io),o=so.dot(this.direction),l=-so.dot(io),c=so.lengthSq(),f=Math.abs(1-a*a),u,h,d,p;if(f>0)if(u=a*l-o,h=a*o-l,p=r*f,u>=0)if(h>=-p)if(h<=p){let x=1/f;u*=x,h*=x,d=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c):h<=p?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ih).addScaledVector(io,h),d}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,l=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,l=(t.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,b=n.z-a.z,S=Math.abs(l),E=Math.abs(c),M=Math.abs(f),v,y,C,A,N,P,L,B,H,z,O,X;if(S>=E&&S>=M?(C=l,P=u,H=p,X=m,l>=0?(v=c,y=f,A=h,N=d,L=x,B=g,z=_,O=b):(v=f,y=c,A=d,N=h,L=g,B=x,z=b,O=_)):E>=M?(C=c,P=h,H=x,X=_,c>=0?(v=f,y=l,A=d,N=u,L=g,B=p,z=b,O=m):(v=l,y=f,A=u,N=d,L=p,B=g,z=m,O=b)):(C=f,P=d,H=g,X=b,f>=0?(v=l,y=c,A=u,N=h,L=p,B=x,z=m,O=_):(v=c,y=l,A=h,N=u,L=x,B=p,z=_,O=m)),C===0)return null;let W=v/C,Z=y/C,ct=1/C,ut=A-W*P,zt=N-Z*P,K=L-W*H,ht=B-Z*H,St=z-W*X,Ct=O-Z*X,ft=St*ht-Ct*K,Vt=ut*Ct-zt*St,Me=K*zt-ht*ut;if(s){if(ft<0||Vt<0||Me<0)return null}else if((ft<0||Vt<0||Me<0)&&(ft>0||Vt>0||Me>0))return null;let Nt=ft+Vt+Me;if(Nt===0)return null;let ae=ct*(ft*P+Vt*H+Me*X);return(Nt>0?ae<0:ae>0)?null:this.at(ae/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vo=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xf=new Te,Ms=new Ss,ro=new vi,_f=new G,ao=new G,oo=new G,lo=new G,yf=new G,Mf=new G,bf=new G,co=new Ht,ho=new Ht,uo=new Ht,sh=new Ae,fo=new Ae,Sf=new G,po=new G,ye=class extends Qe{constructor(t=new Re,e=new Vo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){fo.setScalar(0);for(let c=0,f=a.length;c<f;c++){let u=l[c];u!==0&&(sh.fromBufferAttribute(a[c],e),o?fo.addScaledVector(sh,u):fo.addScaledVector(sh.sub(n),u))}n.add(fo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),Ms.copy(t.ray).recast(t.near),!(ro.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(ro,_f)===null||Ms.origin.distanceToSquared(_f)>(t.far-t.near)**2))&&(xf.copy(r).invert(),Ms.copy(t.ray).applyMatrix4(xf),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,E=b;S<E;S+=3){let M=o.getX(S),v=o.getX(S+1),y=o.getX(S+2);s=mo(this,m,t,n,c,f,u,M,v,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),b=o.getX(g+1),S=o.getX(g+2);s=mo(this,a,t,n,c,f,u,_,b,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=_,E=b;S<E;S+=3){let M=S,v=S+1,y=S+2;s=mo(this,m,t,n,c,f,u,M,v,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let _=g,b=g+1,S=g+2;s=mo(this,a,t,n,c,f,u,_,b,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Wm(i,t,e,n,s,r,a,o){let l;if(t.side===tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===is,o),l===null)return null;po.copy(o),po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(po);return c<e.near||c>e.far?null:{distance:c,point:po.clone(),object:i}}function mo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ao),i.getVertexAttribute("position",l,oo),i.getVertexAttribute("position",c,lo);let f=Wm(i,t,e,n,ao,oo,lo,Sf);if(f){let u=new G;or.getBarycoord(Sf,ao,oo,lo,u),s&&(i.getVertexAttribute("uv",o,co),i.getVertexAttribute("uv",l,ho),i.getVertexAttribute("uv",c,uo),f.uv=new Ht().addScaledVector(co,u.x).addScaledVector(ho,u.y).addScaledVector(uo,u.z)),r&&(i.getVertexAttribute("uv1",o,co),i.getVertexAttribute("uv1",l,ho),i.getVertexAttribute("uv1",c,uo),f.uv1=new Ht().addScaledVector(co,u.x).addScaledVector(ho,u.y).addScaledVector(uo,u.z)),a&&(i.getVertexAttribute("normal",o,yf),i.getVertexAttribute("normal",l,Mf),i.getVertexAttribute("normal",c,bf),f.normal=new G().addScaledVector(yf,u.x).addScaledVector(Mf,u.y).addScaledVector(bf,u.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new G,materialIndex:0};or.getNormal(ao,oo,lo,h.normal),f.face=h,f.barycoord=u}return f}var Ki=class extends hn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ue,f=Ue,u,h){super(null,a,o,l,c,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var bs=new vi,$m=new Ht(.5,.5),go=new G,Ji=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],u=r[5],h=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],b=r[13],S=r[14],E=r[15];if(s[0].setComponents(c-a,d-f,m-p,E-_).normalize(),s[1].setComponents(c+a,d+f,m+p,E+_).normalize(),s[2].setComponents(c+o,d+u,m+x,E+b).normalize(),s[3].setComponents(c-o,d-u,m-x,E-b).normalize(),n)s[4].setComponents(l,h,g,S).normalize(),s[5].setComponents(c-l,d-h,m-g,E-S).normalize();else if(s[4].setComponents(c-l,d-h,m-g,E-S).normalize(),e===Hn)s[5].setComponents(c+l,d+h,m+g,E+S).normalize();else if(e===er)s[5].setComponents(l,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(t){bs.center.set(0,0,0);let e=$m.distanceTo(t.center);return bs.radius=.7071067811865476+e,bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wf=new Te,Wo=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];wf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(wf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ws=class extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$o=new G,qo=new G,Ef=new Te,Gr=new Ss,vo=new vi,rh=new G,Tf=new G,cr=class extends Qe{constructor(t=new Re,e=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$o.fromBufferAttribute(e,s-1),qo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$o.distanceTo(qo);t.setAttribute("lineDistance",new Gt(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,t.ray.intersectsSphere(vo)===!1)return;Ef.copy(s).invert(),Gr.copy(t.ray).applyMatrix4(Ef);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=f.getX(x),_=f.getX(x+1),b=xo(this,t,Gr,l,m,_,x);b&&e.push(b)}if(this.isLineLoop){let x=f.getX(p-1),g=f.getX(d),m=xo(this,t,Gr,l,x,g,p-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,g=p-1;x<g;x+=c){let m=xo(this,t,Gr,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=xo(this,t,Gr,l,p-1,d,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if($o.fromBufferAttribute(o,s),qo.fromBufferAttribute(o,r),e.distanceSqToSegment($o,qo,rh,Tf)>n)return;rh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(rh);if(!(c<t.near||c>t.far))return{distance:c,point:Tf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Af=new G,Rf=new G,Qr=class extends cr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Af.fromBufferAttribute(e,s),Rf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Af.distanceTo(Rf);t.setAttribute("lineDistance",new Gt(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xo=class extends Gn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cf=new Te,uh=new Ss,_o=new vi,yo=new G,ta=class extends Qe{constructor(t=new Re,e=new Xo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;Cf.copy(s).invert(),uh.copy(t.ray).applyMatrix4(Cf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,x=d;p<x;p++){let g=c.getX(p);yo.fromBufferAttribute(u,g),Pf(yo,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=h,x=d;p<x;p++)yo.fromBufferAttribute(u,p),Pf(yo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pf(i,t,e,n,s,r,a){let o=uh.distanceSqToPoint(i);if(o<e){let l=new G;uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ea=class extends hn{constructor(t=[],e=Fi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ji=class extends hn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends hn{constructor(t,e,n=ti,s,r,a,o=Ue,l=Ue,c,f=mi,u=1){if(f!==mi&&f!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},na=class extends Ui{constructor(t,e=ti,n=Fi,s,r,a=Ue,o=Ue,l,c=mi){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ia=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xi=class i extends Re{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(u,2));function p(x,g,m,_,b,S,E,M,v,y,C){let A=S/v,N=E/y,P=S/2,L=E/2,B=M/2,H=v+1,z=y+1,O=0,X=0,W=new G;for(let Z=0;Z<z;Z++){let ct=Z*N-L;for(let ut=0;ut<H;ut++){let zt=ut*A-P;W[x]=zt*_,W[g]=ct*b,W[m]=B,c.push(W.x,W.y,W.z),W[x]=0,W[g]=0,W[m]=M>0?1:-1,f.push(W.x,W.y,W.z),u.push(ut/v),u.push(1-Z/y),O+=1}}for(let Z=0;Z<y;Z++)for(let ct=0;ct<v;ct++){let ut=h+ct+H*Z,zt=h+ct+H*(Z+1),K=h+(ct+1)+H*(Z+1),ht=h+(ct+1)+H*Z;l.push(ut,zt,ht),l.push(zt,K,ht),X+=6}o.addGroup(d,X,C),d+=X,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var sa=class i extends Re{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],d=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(d,2));function _(){let S=new G,E=new G,M=0,v=(e-t)/n;for(let y=0;y<=r;y++){let C=[],A=y/r,N=A*(e-t)+t;for(let P=0;P<=s;P++){let L=P/s,B=L*l+o,H=Math.sin(B),z=Math.cos(B);E.x=N*H,E.y=-A*n+g,E.z=N*z,u.push(E.x,E.y,E.z),S.set(H,v,z).normalize(),h.push(S.x,S.y,S.z),d.push(L,1-A),C.push(p++)}x.push(C)}for(let y=0;y<s;y++)for(let C=0;C<r;C++){let A=x[C][y],N=x[C+1][y],P=x[C+1][y+1],L=x[C][y+1];(t>0||C!==0)&&(f.push(A,N,L),M+=3),(e>0||C!==r-1)&&(f.push(N,P,L),M+=3)}c.addGroup(m,M,0),m+=M}function b(S){let E=p,M=new Ht,v=new G,y=0,C=S===!0?t:e,A=S===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*A,0),h.push(0,A,0),d.push(.5,.5),p++;let N=p;for(let P=0;P<=s;P++){let B=P/s*l+o,H=Math.cos(B),z=Math.sin(B);v.x=C*z,v.y=g*A,v.z=C*H,u.push(v.x,v.y,v.z),h.push(0,A,0),M.x=H*.5+.5,M.y=z*.5*A+.5,d.push(M.x,M.y),p++}for(let P=0;P<s;P++){let L=E+P,B=N+P;S===!0?f.push(B,B+1,L):f.push(B+1,B,L),y+=3}c.addGroup(m,y,S===!0?1:2),m+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yo=class i extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new G,S=new G,E=new G;for(let M=0;M<e.length;M+=3)d(e[M+0],b),d(e[M+1],S),d(e[M+2],E),l(b,S,E,_)}function l(_,b,S,E){let M=E+1,v=[];for(let y=0;y<=M;y++){v[y]=[];let C=_.clone().lerp(S,y/M),A=b.clone().lerp(S,y/M),N=M-y;for(let P=0;P<=N;P++)P===0&&y===M?v[y][P]=C:v[y][P]=C.clone().lerp(A,P/N)}for(let y=0;y<M;y++)for(let C=0;C<2*(M-y)-1;C++){let A=Math.floor(C/2);C%2===0?(h(v[y][A+1]),h(v[y+1][A]),h(v[y][A])):(h(v[y][A+1]),h(v[y+1][A+1]),h(v[y+1][A]))}}function c(_){let b=new G;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(_),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function f(){let _=new G;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let S=g(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;a.push(S,1-E)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let b=a[_+0],S=a[_+2],E=a[_+4],M=Math.max(b,S,E),v=Math.min(b,S,E);M>.9&&v<.1&&(b<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function d(_,b){let S=_*3;b.x=t[S+0],b.y=t[S+1],b.z=t[S+2]}function p(){let _=new G,b=new G,S=new G,E=new G,M=new Ht,v=new Ht,y=new Ht;for(let C=0,A=0;C<r.length;C+=9,A+=6){_.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),S.set(r[C+6],r[C+7],r[C+8]),M.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),E.copy(_).add(b).add(S).divideScalar(3);let N=g(E);x(M,A+0,_,N),x(v,A+2,b,N),x(y,A+4,S,N)}}function x(_,b,S,E){E<0&&_.x===1&&(a[b]=_.x-1),S.x===0&&S.z===0&&(a[b]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ra=class i extends Yo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Qi=class i extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,u=t/o,h=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<f;m++){let _=m*h-a;for(let b=0;b<c;b++){let S=b*u-r;p.push(S,-_,0),x.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let b=_+c*m,S=_+c*(m+1),E=_+1+c*(m+1),M=_+1+c*m;d.push(b,S,M),d.push(S,E,M)}this.setIndex(d),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var aa=class i extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],u=new G,h=new G,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],b=m/n,S=a+b*o,E=t*Math.cos(S),M=Math.sqrt(t*t-E*E),v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){let C=y/e,A=s+C*r;u.x=-M*Math.cos(A),u.y=E,u.z=M*Math.sin(A),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),g.push(C+v,1-b),_.push(c++)}f.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let b=f[m][_+1],S=f[m][_],E=f[m+1][_],M=f[m+1][_+1];(m!==0||a>0)&&d.push(b,S,M),(m!==n-1||l<Math.PI)&&d.push(S,E,M)}this.setIndex(d),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(x,3)),this.setAttribute("uv",new Gt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oa=class extends Gn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ne(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(If(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(If(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=Is(i[e]);for(let s in n)t[s]=n[s]}return t}function If(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Ad={clone:Is,merge:fn},Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=qm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zo=class extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var xn=class extends Gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},hr=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ko=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jo=class extends ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ch:r=t,o=2*e-n;break;case hh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:a=t,l=2*n-e;break;case hh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,_=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,b=(-1-d)*g+(1.5+d)*x+.5*p,S=d*g-d*x;for(let E=0;E!==o;++E)r[E]=m*a[f+E]+_*a[c+E]+b*a[l+E]+S*a[u+E];return r}},jo=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),u=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*f;return r}},Qo=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tl=class extends ts{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=d*h+p*2,_=u[m],b=u[m+1],S=t*h+p*2,E=f[S],M=f[S+1],v=Km(n,e,_,E,s);r[p]=Rd(v,x,b,M,g)}return r}};function Rd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Zm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Km(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Rd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Zm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Mo(t.settings)&&(n.settings={inTangents:Zs(t.settings.inTangents,Array),outTangents:Zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Oo:e=this.InterpolantFactoryMethodLinear;break;case Eo:e=this.InterpolantFactoryMethodSmooth;break;case oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Oo;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Mo(this.settings)&&(Lf(this.settings.inTangents,t),Lf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Mo(this.settings)&&(Df(this.settings.inTangents,t),Df(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Em(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[h+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Df(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Oo;var es=class extends Nn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Vr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="color";var nl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="number";var il=class extends ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)Ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},la=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Nn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Vr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Nn{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="vector";var Ao={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Nf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Nf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Nf(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var rl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cd=new rl,ur=class{constructor(t){this.manager=t!==void 0?t:Cd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=new WeakMap,al=class extends ur{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ao.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ks.get(a);u===void 0&&(u=[],Ks.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=nr("img");function l(){f(),e&&e(this);let u=Ks.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}Ks.delete(this),r.manager.itemEnd(t)}function c(u){f(),s&&s(u),Ao.remove(`image:${t}`);let h=Ks.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(u)}Ks.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ao.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ca=class extends ur{constructor(t){super(t)}load(t,e,n,s){let r=new hn,a=new al(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ha=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ua=class extends ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ah=new Te,Uf=new G,Ff=new G,ol=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uf),Ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ff),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ah,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===er||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bo=new G,So=new Ln,fi=new G,fa=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bo,So,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,So,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(bo,So,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,So,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new G,Of=new Ht,Bf=new Ht,je=class extends fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Uc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,Of,Bf),e.subVectors(Bf,Of)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Uc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var da=class extends fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fh=class extends ol{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qn=class extends Re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Js=-90,js=1,fr=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new je(Js,js,t,e);s.layers=this.layers,this.add(s);let r=new je(Js,js,t,e);r.layers=this.layers,this.add(r);let a=new je(Js,js,t,e);a.layers=this.layers,this.add(a);let o=new je(Js,js,t,e);o.layers=this.layers,this.add(o);let l=new je(Js,js,t,e);l.layers=this.layers,this.add(l);let c=new je(Js,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ll=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Gh="\\[\\]\\.:\\/",Jm=new RegExp("["+Gh+"]","g"),Vh="[^"+Gh+"]",jm="[^"+Gh.replace("\\.","")+"]",Qm=/((?:WC+[\/:])*)/.source.replace("WC",Vh),t0=/(WCOD+)?/.source.replace("WCOD",jm),e0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),n0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),i0=new RegExp("^"+Qm+t0+e0+n0+"$"),s0=["material","materials","bones","map"],wo=["__proto__","constructor","prototype"],dh=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(t){let e=i0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);s0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(wo.includes(n)||wo.includes(e.objectIndex)||wo.includes(s)||wo.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=dh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v1=new Float32Array(1);var zf=new Te,ma=class{constructor(t,e,n=0,s=1/0){this.ray=new Ss(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Xt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zf),this}intersectObject(t,e=!0,n=[]){return ph(t,this,n,e),n.sort(kf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ph(t[s],this,n,e);return n.sort(kf),n}};function kf(i,t){return i.distance-t.distance}function ph(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ph(r[a],t,e,!0)}}var Zh=class Zh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Zh.prototype.isMatrix2=!0;var mh=Zh;function Wh(i,t,e,n){let s=r0(n);switch(e){case Dh:return i*t;case Uh:return i*t/s.components*s.byteLength;case ml:return i*t/s.components*s.byteLength;case rs:return i*t*2/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case Nh:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case vl:return i*t*4/s.components*s.byteLength;case _a:case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case xl:case yl:return Math.max(i,8)*Math.max(t,8)/2;case bl:case Sl:case El:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wl:case Sa:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $l:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wa:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function r0(i){switch(i){case wn:case Ch:return{byteLength:1,components:1};case gr:case Ph:case ei:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case ti:case fl:case En:return{byteLength:4,components:1};case Ih:case Lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function o0(i){let t=new WeakMap;function e(l,c){let f=l.array,u=l.usage,h=f.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,f,u),l.onUploadCallback();let p;if(f instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=i.HALF_FLOAT;else if(f instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=i.SHORT;else if(f instanceof Uint32Array)p=i.UNSIGNED_INT;else if(f instanceof Int32Array)p=i.INT;else if(f instanceof Int8Array)p=i.BYTE;else if(f instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){let u=c.array,h=c.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,u);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let x=h[d],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let g=h[p];i.bufferSubData(f,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,L0=`vec3 transformedNormal = objectNormal;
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
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Q0=`#ifdef USE_ANISOTROPY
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
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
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
#endif`,rg=`uniform sampler2D dfgLUT;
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
}`,ag=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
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
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pg=`#ifdef USE_NORMALMAP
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
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,Zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ov=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lv=`uniform sampler2D t2D;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform float backgroundBlurriness;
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`#include <common>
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
}`,pv=`#if DEPTH_PACKING == 3200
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
}`,mv=`#define DISTANCE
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
}`,gv=`#define DISTANCE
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`uniform float scale;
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
}`,yv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,bv=`uniform vec3 diffuse;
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
}`,Sv=`#define LAMBERT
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
}`,wv=`#define LAMBERT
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
}`,Ev=`#define MATCAP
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
}`,Tv=`#define MATCAP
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
}`,Av=`#define NORMAL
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define PHONG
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
}`,Pv=`#define PHONG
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
}`,Iv=`#define STANDARD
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
}`,Lv=`#define STANDARD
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
}`,Dv=`#define TOON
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
}`,Nv=`#define TOON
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
}`,Uv=`uniform float size;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#include <common>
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
}`,Bv=`uniform vec3 color;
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
}`,zv=`uniform float rotation;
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
}`,kv=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:l0,alphahash_pars_fragment:c0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:f0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:v0,begin_vertex:x0,beginnormal_vertex:_0,bsdfs:y0,iridescence_fragment:M0,bumpmap_pars_fragment:b0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:T0,color_fragment:A0,color_pars_fragment:R0,color_pars_vertex:C0,color_vertex:P0,common:I0,defaultnormal_vertex:L0,displacementmap_pars_vertex:D0,displacementmap_vertex:N0,emissivemap_fragment:U0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:z0,envmap_common_pars_fragment:k0,envmap_pars_fragment:H0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:Q0,envmap_vertex:V0,fog_vertex:W0,fog_pars_vertex:$0,fog_fragment:q0,fog_pars_fragment:X0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:Z0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:J0,lights_pars_begin:j0,lights_toon_fragment:tg,lights_toon_pars_fragment:eg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:rg,lights_fragment_begin:ag,lights_fragment_maps:og,lights_fragment_end:lg,lightprobes_pars_fragment:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:vg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:_g,morphinstance_vertex:yg,morphcolor_vertex:Mg,morphnormal_vertex:bg,morphtarget_pars_vertex:Sg,morphtarget_vertex:wg,normal_fragment_begin:Eg,normal_fragment_maps:Tg,normal_pars_fragment:Ag,normal_pars_vertex:Rg,normal_vertex:Cg,normalmap_pars_fragment:Pg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ng,opaque_fragment:Ug,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:zg,dithering_pars_fragment:kg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Gg,shadowmap_pars_fragment:Vg,shadowmap_pars_vertex:Wg,shadowmap_vertex:$g,shadowmask_pars_fragment:qg,skinbase_vertex:Xg,skinning_pars_vertex:Yg,skinning_vertex:Zg,skinnormal_vertex:Kg,specularmap_fragment:Jg,specularmap_pars_fragment:jg,tonemapping_fragment:Qg,tonemapping_pars_fragment:tv,transmission_fragment:ev,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:sv,uv_vertex:rv,worldpos_vertex:av,background_vert:ov,background_frag:lv,backgroundCube_vert:cv,backgroundCube_frag:hv,cube_vert:uv,cube_frag:fv,depth_vert:dv,depth_frag:pv,distance_vert:mv,distance_frag:gv,equirect_vert:vv,equirect_frag:xv,linedashed_vert:_v,linedashed_frag:yv,meshbasic_vert:Mv,meshbasic_frag:bv,meshlambert_vert:Sv,meshlambert_frag:wv,meshmatcap_vert:Ev,meshmatcap_frag:Tv,meshnormal_vert:Av,meshnormal_frag:Rv,meshphong_vert:Cv,meshphong_frag:Pv,meshphysical_vert:Iv,meshphysical_frag:Lv,meshtoon_vert:Dv,meshtoon_frag:Nv,points_vert:Uv,points_frag:Fv,shadow_vert:Ov,shadow_frag:Bv,sprite_vert:zv,sprite_frag:kv},Ra=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ea(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xi(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Ts});r.uniforms.tEquirect.value=e;let a=new ye(s,r),o=e.minFilter;return e.minFilter===Rs&&(e.minFilter=Ze),new fr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ql=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new fr(1,10,null),this._boxMesh=new ye(new xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fi||t.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tc(i,t,e){return new Ra(i,{minFilter:Rs,generateMipmaps:t,type:ei,colorSpace:Wr,depthBuffer:e})}function xr(i,t,e){return new Ve({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:tn,blending:Ts,depthTest:!1,depthWrite:!1})}function Pd(i){return xr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Id(i){return xr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hv=256,Ld=256,Gv=512,jh=class{constructor(t){this._cubeMapGenerator=new Ql(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zl(6/r),16),Hv),o=Math.min(2*a,Ld),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=tc(a,!1,!1),n.texture.minFilter=Ze);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Vv());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fi||t.mapping===ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zl(s),Ld),Gv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Vv(){return xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},bi={basic:{uniforms:fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:fn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:fn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:fn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ne(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:fn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:fn([Tt.points,Tt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:fn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:fn([Tt.common,Tt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:fn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:fn([Tt.sprite,Tt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:fn([Tt.common,Tt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:fn([Tt.lights,Tt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};bi.physical={uniforms:fn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Jl={r:0,b:0,g:0},Wv=new Te,jd=new ee;jd.set(-1,0,0,0,1,0,0,0,1);function $v(i,t,e,n,s,r){let a=new ne(0),o=s===!0?0:1,l,c,f=null,u=0,h=null,d=new WeakMap,p=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Fi||v===ss||v===va||v===xa)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=t.get(M)}return M}function g(E){let M=E.background,v=d.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(E,v));let y=E.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==y){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new jh(i)),v.renderTarget=p.fromTexture(M,y,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function m(E){let M=!1,v=x(E);v===null?b(a,o):v&&v.isColor&&(b(v,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,M){let v=x(M);v&&v.isCubeTexture?(c===void 0&&(c=new ye(new xi(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:Is(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jd),c.material.toneMapped=me.getTransfer(v.colorSpace)!==Ee,(f!==v||u!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ye(new Qi(2,2),new Ve({name:"BackgroundMaterial",uniforms:Is(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=me.getTransfer(v.colorSpace)!==Ee,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,M){E.getRGB(Jl,Hh(i)),e.buffers.color.setClear(Jl.r,Jl.g,Jl.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:m,addToRenderList:_,dispose:S}}function qv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(N,P,L,B,H){let z=!1,O=u(N,B,L,P);r!==O&&(r=O,c(r.object)),z=d(N,B,L,H),z&&p(N,B,L,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,S(N,P,L,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function f(N){return i.deleteVertexArray(N)}function u(N,P,L,B){let H=B.wireframe===!0,z=n[P.id];z===void 0&&(z={},n[P.id]=z);let O=N.isInstancedMesh===!0?N.id:0,X=z[O];X===void 0&&(X={},z[O]=X);let W=X[L.id];W===void 0&&(W={},X[L.id]=W);let Z=W[H];return Z===void 0&&(Z=h(l()),W[H]=Z),Z}function h(N){let P=[],L=[],B=[];for(let H=0;H<e;H++)P[H]=0,L[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:B,object:N,attributes:{},index:null}}function d(N,P,L,B){let H=r.attributes,z=P.attributes,O=0,X=L.getAttributes();for(let W in X)if(X[W].location>=0){let ct=H[W],ut=z[W];if(ut===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(ut=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(ut=N.instanceColor)),ct===void 0||ct.attribute!==ut||ut&&ct.data!==ut.data)return!0;O++}return r.attributesNum!==O||r.index!==B}function p(N,P,L,B){let H={},z=P.attributes,O=0,X=L.getAttributes();for(let W in X)if(X[W].location>=0){let ct=z[W];ct===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(ct=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(ct=N.instanceColor));let ut={};ut.attribute=ct,ct&&ct.data&&(ut.data=ct.data),H[W]=ut,O++}r.attributes=H,r.attributesNum=O,r.index=B}function x(){let N=r.newAttributes;for(let P=0,L=N.length;P<L;P++)N[P]=0}function g(N){m(N,0)}function m(N,P){let L=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;L[N]=1,B[N]===0&&(i.enableVertexAttribArray(N),B[N]=1),H[N]!==P&&(i.vertexAttribDivisor(N,P),H[N]=P)}function _(){let N=r.newAttributes,P=r.enabledAttributes;for(let L=0,B=P.length;L<B;L++)P[L]!==N[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function b(N,P,L,B,H,z,O){O===!0?i.vertexAttribIPointer(N,P,L,H,z):i.vertexAttribPointer(N,P,L,B,H,z)}function S(N,P,L,B){x();let H=B.attributes,z=L.getAttributes(),O=P.defaultAttributeValues;for(let X in z){let W=z[X];if(W.location>=0){let Z=H[X];if(Z===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor)),Z!==void 0){let ct=Z.normalized,ut=Z.itemSize,zt=t.get(Z);if(zt===void 0)continue;let K=zt.buffer,ht=zt.type,St=zt.bytesPerElement,Ct=ht===i.INT||ht===i.UNSIGNED_INT||Z.gpuType===fl;if(Z.isInterleavedBufferAttribute){let ft=Z.data,Vt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Me=Z.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Nt=0;Nt<W.locationSize;Nt++)m(W.location+Nt,ft.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Nt=0;Nt<W.locationSize;Nt++)g(W.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Nt=0;Nt<W.locationSize;Nt++)b(W.location+Nt,ut/W.locationSize,ht,ct,Vt*St,(Me+ut/W.locationSize*Nt)*St,Ct)}else{if(Z.isInstancedBufferAttribute){for(let ft=0;ft<W.locationSize;ft++)m(W.location+ft,Z.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ft=0;ft<W.locationSize;ft++)g(W.location+ft);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ft=0;ft<W.locationSize;ft++)b(W.location+ft,ut/W.locationSize,ht,ct,ut*St,ut/W.locationSize*ft*St,Ct)}}else if(O!==void 0){let ct=O[X];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(W.location,ct);break;case 3:i.vertexAttrib3fv(W.location,ct);break;case 4:i.vertexAttrib4fv(W.location,ct);break;default:i.vertexAttrib1fv(W.location,ct)}}}}_()}function E(){C();for(let N in n){let P=n[N];for(let L in P){let B=P[L];for(let H in B){let z=B[H];for(let O in z)f(z[O].object),delete z[O];delete B[H]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let P=n[N.id];for(let L in P){let B=P[L];for(let H in B){let z=B[H];for(let O in z)f(z[O].object),delete z[O];delete B[H]}}delete n[N.id]}function v(N){for(let P in n){let L=n[P];for(let B in L){let H=L[B];if(H[N.id]===void 0)continue;let z=H[N.id];for(let O in z)f(z[O].object),delete z[O];delete H[N.id]}}}function y(N){for(let P in n){let L=n[P],B=N.isInstancedMesh===!0?N.id:0,H=L[B];if(H!==void 0){for(let z in H){let O=H[z];for(let X in O)f(O[X].object),delete O[X];delete H[z]}delete L[B],Object.keys(L).length===0&&delete n[P]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Xv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Tn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let y=v===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==wn&&v!==En&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Zt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:S,maxSamples:E,samples:M}}function Zv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new jn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{let _=r?0:n,b=_*4,S=m.clippingState||null;l.value=S,S=f(p,h,b,d);for(let E=0;E!==b;++E)S[E]=e[E];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,h,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,S=d;b!==x;++b,S+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Dd=256,Kv=3,Jv=20,Qd=256,tp=16,jv=3,Qv=new G,tx=new ne,ec=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ql(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Qv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(tx));let g=new fr(n,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Dd,Zl(t))}_fromTexture(t,e){t.mapping===Fi||t.mapping===ss?this._setSize(t.image.length===0?Dd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tc(t,!1,!1),n=Math.log2(t)-Kv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ex(),this._integrationMaterial=nx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/tp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-jv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Qd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ix());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ex(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qd}u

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
	`)}function nx(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tp}},`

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
	`)}function ix(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jv}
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
	`)}function sx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===va||d===xa)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new Ra(p.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===va||d===xa,x=d===Fi||d===ss;if(p||x){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new ec(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let _=h.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new ec(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function o(h,d){return d===va?h.mapping=Fi:d===xa&&(h.mapping=ss),h}function l(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function rx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pi("WebGLRenderer: "+n+" extension not supported."),s}}}function ax(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,b=g.count>=65535?Kr:Zr,S=new b(Math.ceil(_/3)*6,1),E=S.array;if(x!==null){let v=x.array;m=x.version;for(let y=0,C=0;y<_;y+=3){let A=v[y+0],N=v[y+1],P=v[y+2];E[C++]=A,E[C++]=N,E[C++]=N,E[C++]=P,E[C++]=P,E[C++]=A}}else{m=g.version;for(let v=0,y=0;v<_;v+=3){let C=v+0,A=v+1,N=v+2;E[y++]=C,E[y++]=A,E[y++]=A,E[y++]=N,E[y++]=N,E[y++]=C}}S.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,S)}function h(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:h,dispose:d}}function ox(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),e.update(h,n,1)}function c(u,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,u*a,d),e.update(h,n,d))}function f(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,d);let x=0;for(let g=0;g<d;g++)x+=h[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function lx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cx(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let S=o.attributes.position.count*b,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*E*4*u),v=new Xr(M,S,E,u);v.type=En,v.needsUpdate=!0;let y=b*4;for(let A=0;A<u;A++){let N=g[A],P=m[A],L=_[A],B=S*E*4*A;for(let H=0;H<N.count;H++){let z=H*y;d===!0&&(s.fromBufferAttribute(N,H),M[B+z+0]=s.x,M[B+z+1]=s.y,M[B+z+2]=s.z,M[B+z+3]=0),p===!0&&(s.fromBufferAttribute(P,H),M[B+z+4]=s.x,M[B+z+5]=s.y,M[B+z+6]=s.z,M[B+z+7]=0),x===!0&&(s.fromBufferAttribute(L,H),M[B+z+8]=s.x,M[B+z+9]=s.y,M[B+z+10]=s.z,M[B+z+11]=L.itemSize===4?s.w:1)}}h={count:u,texture:v,size:new Ht(S,E)},n.set(o,h),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function hx(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var ux={[Mh]:"LINEAR_TONE_MAPPING",[bh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[wh]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[ga]:"NEUTRAL_TONE_MAPPING",[Eh]:"CUSTOM_TONE_MAPPING"};function fx(i,t,e,n,s,r){let a=new Dn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Re;f.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let u=new Zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ye(f,u),d=new da(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,b=[],S=!1,E=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let y=0;y<b.length;y++){let C=b[y];C.setSize&&C.setSize(M,v)}},this.setEffects=function(M){b=M,S=b.length>0&&b[0].isRenderPass===!0;let v=a.width,y=a.height;b.length>0&&o===null&&(o=new Dn(v,y,{type:ei,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(v,y,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&b.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ui(v,y),r===!0&&(c.format=yi,c.type=Cs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<b.length;A++){let N=b[A];N.setSize&&N.setSize(v,y),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,v){if(g||M.toneMapping===_i&&b.length===0)return!1;if(_=v,v!==null){let y=v.width,C=v.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return S===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=_i,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=m,g=!0;let v=performance.now(),y=(v-E)/1e3;E=v;let C=a,A=o;for(let N=0;N<b.length;N++){let P=b[N];P.enabled!==!1&&(P.render(M,A,C,y),P.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},me.getTransfer(p)===Ee&&(u.defines.SRGB_TRANSFER="");let N=ux[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(_),M.render(h,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}var ep=new hn,np=new Ui(1,1),ip=new na(1),sp=new Xr,rp=new Ho,ap=new ea,Nd=[],Ud=[],Fd=new Float32Array(16),Od=new Float32Array(9),Bd=new Float32Array(4);function _r(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nd[s];if(r===void 0&&(r=new Float32Array(s),Nd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ic(i,t){let e=Ud[t];e===void 0&&(e=new Int32Array(t),Ud[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function vx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;Bd.set(n),i.uniformMatrix2fv(this.addr,!1,Bd),qe(e,n)}}function xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),qe(e,n)}}function _x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if($e(e,n))return;Fd.set(n),i.uniformMatrix4fv(this.addr,!1,Fd),qe(e,n)}}function yx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function wx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function sc(i){return i.version===0&&(i.compareFunction=Bh,i.needsUpdate=!0),i}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sc(np):r=ep,e.setTexture2D(t||r,s)}function Cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||rp,s)}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sc(ip):r=ap,e.setTextureCube(t||r,s)}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sp,s)}function Lx(i){switch(i){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return vx;case 35675:return xx;case 35676:return _x;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return bx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Ix}}function Dx(i,t){i.uniform1fv(this.addr,t)}function Nx(i,t){let e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function Ux(i,t){let e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function Fx(i,t){let e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function Ox(i,t){let e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Bx(i,t){let e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zx(i,t){let e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kx(i,t){i.uniform1iv(this.addr,t)}function Hx(i,t){i.uniform2iv(this.addr,t)}function Gx(i,t){i.uniform3iv(this.addr,t)}function Vx(i,t){i.uniform4iv(this.addr,t)}function Wx(i,t){i.uniform1uiv(this.addr,t)}function $x(i,t){i.uniform2uiv(this.addr,t)}function qx(i,t){i.uniform3uiv(this.addr,t)}function Xx(i,t){i.uniform4uiv(this.addr,t)}function Yx(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sc(np):a=ep;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Zx(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||rp,r[a])}function Kx(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sc(ip):a=ap;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Jx(i,t,e){let n=this.cache,s=t.length,r=ic(e,s);$e(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||sp,r[a])}function jx(i){switch(i){case 5126:return Dx;case 35664:return Nx;case 35665:return Ux;case 35666:return Fx;case 35674:return Ox;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Hx;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Wx;case 36294:return $x;case 36295:return qx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return Jx}}var Qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lx(e.type)}},tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jx(e.type)}},eu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function zd(i,t){i.seq.push(t),i.map[t.id]=t}function Qx(i,t,e){let n=i.name,s=n.length;for(Kh.lastIndex=0;;){let r=Kh.exec(n),a=Kh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zd(e,c===void 0?new Qh(o,i,t):new tu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new eu(o),zd(e,u)),e=u}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Qx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function kd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var t_=37297,e_=0;function n_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Hd=new ee;function i_(i){me._getMatrix(Hd,me.workingColorSpace,i);let t=`mat3( ${Hd.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case $r:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+n_(i.getShaderSource(t),o)}else return r}function s_(i,t){let e=i_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var r_={[Mh]:"Linear",[bh]:"Reinhard",[Sh]:"Cineon",[wh]:"ACESFilmic",[Th]:"AgX",[ga]:"Neutral",[Eh]:"Custom"};function a_(i,t){let e=r_[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jl=new G;function o_(){me.getLuminanceCoefficients(jl);let i=jl.x.toFixed(4),t=jl.y.toFixed(4),e=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function c_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Aa(i){return i!==""}function Vd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(i){return i.replace(u_,f_)}function f_(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nu(e)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(i){return i.replace(d_,p_)}function p_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var m_={[Es]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function g_(i){return m_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v_={[ss]:"ENVMAP_MODE_REFRACTION"};function x_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":v_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var __={[hl]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};function y_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":__[i.combine]||"ENVMAP_BLENDING_NONE"}function M_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=g_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=x_(e),u=y_(e),h=l_(e),d=c_(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Aa).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Aa).join(`
`),g.length>0&&(g+=`
`)):(x=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),g=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?he.tonemapping_pars_fragment:"",e.toneMapping!==_i?a_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,s_("linearToOutputTexel",e.outputColorSpace),o_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),a=nu(a),a=Vd(a,e),a=Wd(a,e),o=nu(o),o=Vd(o,e),o=Wd(o,e),a=$d(a),o=$d(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+a,b=m+g+o,S=kd(s,s.VERTEX_SHADER,_),E=kd(s,s.FRAGMENT_SHADER,b);s.attachShader(p,S),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(A){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(E)||"",B=N.trim(),H=P.trim(),z=L.trim(),O=!0,X=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,E);else{let W=Gd(s,S,"vertex"),Z=Gd(s,E,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+W+`
`+Z)}else B!==""?Zt("WebGLProgram: Program Info Log:",B):(H===""||z==="")&&(X=!1);X&&(A.diagnostics={runnable:O,programLog:B,vertexShader:{log:H,prefix:x},fragmentShader:{log:z,prefix:g}})}s.deleteShader(S),s.deleteShader(E),v=new vr(s,p),y=h_(s,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,t_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=E,this}var b_=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new su(t),e.set(t,n)),n}},su=class{constructor(t){this.id=b_++,this.code=t,this.usedTimes=0}};function S_(i){return i===rs||i===Sa||i===wa}function w_(i,t,e,n,s,r){let a=new rr,o=new iu,l=new Set,c=[],f=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,C,A,N,P){let L=A.fog,B=N.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=t.get(v.envMap||H,z),X=h[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&Zt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ct=Z!==void 0?Z.length:0,ut=0;B.morphAttributes.position!==void 0&&(ut=1),B.morphAttributes.normal!==void 0&&(ut=2),B.morphAttributes.color!==void 0&&(ut=3);let zt,K,ht,St;if(X){let Et=bi[X];zt=Et.vertexShader,K=Et.fragmentShader}else{zt=v.vertexShader,K=v.fragmentShader;let Et=o.getVertexShaderStage(v),ce=o.getFragmentShaderStage(v);o.update(v,Et,ce),ht=Et.id,St=ce.id}let Ct=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),Vt=N.isInstancedMesh===!0,Me=N.isBatchedMesh===!0,Nt=!!v.map,ae=!!v.matcap,oe=!!O,qt=oe&&O.isPMREMTexture===!0,nt=!!v.aoMap,st=!!v.lightMap,pt=!!v.bumpMap&&v.wireframe===!1,vt=!!v.normalMap,Ot=!!v.displacementMap,Lt=!!v.emissiveMap,$t=!!v.metalnessMap,Qt=!!v.roughnessMap,xe=v.anisotropy>0,D=v.clearcoat>0,ie=v.diffuseRoughness>0,Kt=v.dispersion>0,Jt=v.retroreflectivity>0,rt=v.iridescence>0,de=v.sheen>0,It=v.transmission>0,bt=xe&&!!v.anisotropyMap,R=D&&!!v.clearcoatMap,w=D&&!!v.clearcoatNormalMap,V=D&&!!v.clearcoatRoughnessMap,it=ie&&!!v.diffuseRoughnessMap,et=rt&&!!v.iridescenceMap,mt=rt&&!!v.iridescenceThicknessMap,xt=de&&!!v.sheenColorMap,j=de&&!!v.sheenRoughnessMap,Q=!!v.specularMap,gt=!!v.specularColorMap,Dt=!!v.specularIntensityMap,F=It&&!!v.transmissionMap,J=It&&!!v.thicknessMap,ot=!!v.gradientMap,dt=!!v.alphaMap,Mt=v.alphaTest>0,wt=!!v.alphaHash,jt=!!v.extensions,lt=_i;v.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(lt=i.toneMapping);let le=qt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,kt={shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:zt,fragmentShader:K,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Me,batchingColor:Me&&N._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&N.instanceColor!==null,instancingMorph:Vt&&N.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Nt,matcap:ae,envMap:oe,envMapMode:oe&&O.mapping,envMapPMREM:qt,envMapMaxLod:qt?le.length-1:null,envMapSize:qt?le[0].width:null,aoMap:nt,lightMap:st,bumpMap:pt,normalMap:vt,displacementMap:Ot,emissiveMap:Lt,normalMapObjectSpace:vt&&v.normalMapType===fd,normalMapTangentSpace:vt&&v.normalMapType===Yl,packedNormalMap:vt&&v.normalMapType===Yl&&S_(v.normalMap.format),metalnessMap:$t,roughnessMap:Qt,anisotropy:xe,anisotropyMap:bt,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:ie,diffuseRoughnessMap:it,dispersion:Kt,retroreflection:Jt,iridescence:rt,iridescenceMap:et,iridescenceThicknessMap:mt,sheen:de,sheenColorMap:xt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:gt,specularIntensityMap:Dt,transmission:It,transmissionMap:F,thicknessMap:J,gradientMap:ot,opaque:v.transparent===!1&&v.blending===pr&&v.alphaToCoverage===!1,alphaMap:dt,alphaTest:Mt,alphaHash:wt,combine:v.combine,mapUv:Nt&&d(v.map.channel),aoMapUv:nt&&d(v.aoMap.channel),lightMapUv:st&&d(v.lightMap.channel),bumpMapUv:pt&&d(v.bumpMap.channel),normalMapUv:vt&&d(v.normalMap.channel),displacementMapUv:Ot&&d(v.displacementMap.channel),emissiveMapUv:Lt&&d(v.emissiveMap.channel),metalnessMapUv:$t&&d(v.metalnessMap.channel),roughnessMapUv:Qt&&d(v.roughnessMap.channel),anisotropyMapUv:bt&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(v.sheenRoughnessMap.channel),specularMapUv:Q&&d(v.specularMap.channel),specularColorMapUv:gt&&d(v.specularColorMap.channel),specularIntensityMapUv:Dt&&d(v.specularIntensityMap.channel),transmissionMapUv:F&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:dt&&d(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(vt||xe),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Nt||dt),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&vt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ut,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Nt&&v.map.isVideoTexture===!0&&me.getTransfer(v.map.colorSpace)===Ee,decodeVideoTextureEmissive:Lt&&v.emissiveMap.isVideoTexture===!0&&me.getTransfer(v.emissiveMap.colorSpace)===Ee,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===We,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:jt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&v.extensions.multiDraw===!0||Me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function x(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)y.push(C),y.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(y,v),m(y,v)),y.push(v.customProgramCacheKey),y.join()}function g(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function m(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let y=h[v.type],C;if(y){let A=bi[y];C=Ad.clone(A.uniforms)}else C=v.uniforms;return C}function b(v,y){let C=f.get(y);return C!==void 0?++C.usedTimes:(C=new M_(i,y,v,s),c.push(C),f.set(y,C)),C}function S(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:M}}function E_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function T_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Yd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,g,m){let _=i[t];return _===void 0?(_={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},i[t]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=p,_.materialVariant=a(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=g,_.group=m),t++,_}function l(h,d,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let b=o(h,d,p,x,g,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(h,d,p,x,g,m){let _=o(h,d,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function f(h,d){e.length>1&&e.sort(h||T_),n.length>1&&n.sort(d||Xd),s.length>1&&s.sort(d||Xd)}function u(){for(let h=t,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:f}}function A_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Yd,i.set(n,[a])):s>=r.length?(a=new Yd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function R_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new ne};break;case"SpotLight":e={position:new G,direction:new G,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function C_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var P_=0;function I_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L_(i){let t=new R_,e=C_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Te,a=new Te;function o(c){let f=0,u=0,h=0,d=0,p=0,x=0,g=0,m=0,_=0,b=0,S=0,E=0,M=0,v=0,y=0,C=0;c.sort(I_);for(let N=0,P=c.length;N<P;N++){let L=c[N],B=L.color,H=L.intensity,z=L.distance,O=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===rs?O=L.shadow.map.texture:O=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=B.r*H,u+=B.g*H,h+=B.b*H;else if(L.isSunLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Z=e.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=Z,n.sunShadowMap[p]=O;let ct=W.getViewportCount();for(let ut=0;ut<ct;ut++)n.sunShadowMatrix[x+ut]=W.getMatrix(ut),n.sunShadowCascade[x+ut]=W._cascadeData[ut];x+=ct,p++}n.sun[d]=X,d++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,Z=e.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=L.shadow.matrix,E++}n.directional[g]=X,g++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(B).multiplyScalar(H),X.distance=z,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[_]=X;let W=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,W.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[_]=W.matrix,L.castShadow){let Z=e.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,n.spotShadow[_]=Z,n.spotShadowMap[_]=O,v++}_++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(B).multiplyScalar(H),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=X,b++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){let W=L.shadow,Z=e.get(L);Z.shadowIntensity=W.intensity,Z.shadowBias=W.bias,Z.shadowNormalBias=W.normalBias,Z.shadowRadius=W.radius,Z.shadowMapSize=W.mapSize,Z.shadowCameraNear=W.camera.near,Z.shadowCameraFar=W.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=L.shadow.matrix,M++}n.point[m]=X,m++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(H),X.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[S]=X,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==b||A.hemiLength!==S||A.numSunShadows!==p||A.numDirectionalShadows!==E||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=m,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=g,A.pointLength=m,A.spotLength=_,A.rectAreaLength=b,A.hemiLength=S,A.numSunShadows=p,A.numDirectionalShadows=E,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=y,n.version=P_++)}function l(c,f){let u=0,h=0,d=0,p=0,x=0,g=0,m=f.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let S=c[_];if(S.isSunLight){let E=n.sun[u];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),h++}else if(S.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Zd(i){let t=new L_(i),e=[],n=[],s=[];function r(u){f.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function D_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Zd(i),t.set(s,[o])):r>=a.length?(o=new Zd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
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
}`,F_=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],O_=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Kd=new Te,Ta=new G,Jh=new G;function B_(i,t,e){let n=new Ji,s=new Ht,r=new Ht,a=new Ae,o=new hr,l=new Ko,c={},f=e.maxTextureSize,u={[is]:tn,[tn]:is,[We]:We},h=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:N_,fragmentShader:U_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Re;p.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ye(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Es;let m=this.type;this.render=function(M,v,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Vf&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Es);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Ts),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=m!==this.type;L&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=M.length;B<H;B++){let z=M[B],O=z.shadow;if(O===void 0){Zt("WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let X=O.getFrameExtents();s.multiply(X),r.copy(O.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/X.x),s.x=r.x*X.x,O.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/X.y),s.y=r.y*X.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===dr){if(z.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Dn(s.x,s.y,{format:rs,type:ei,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),O.map.texture.name=z.name+".shadowMap",O.map.depthTexture=new Ui(s.x,s.y,En),O.map.depthTexture.name=z.name+".shadowMapDepth",O.map.depthTexture.format=mi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ue,O.map.depthTexture.magFilter=Ue}else z.isPointLight?(O.map=new Ra(s.x),O.map.depthTexture=new na(s.x,ti)):(O.map=new Dn(s.x,s.y),O.map.depthTexture=new Ui(s.x,s.y,ti)),O.map.depthTexture.name=z.name+".shadowMap",O.map.depthTexture.format=mi,this.type===Es?(O.map.depthTexture.compareFunction=W?Oh:Fh,O.map.depthTexture.minFilter=Ze,O.map.depthTexture.magFilter=Ze):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ue,O.map.depthTexture.magFilter=Ue);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Z=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();z.isPointLight!==!0&&O.updateMatrices(z,y);let ct=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let ut=0;ut<Z;ut++){let zt=O.getCamera(ut);if(z.isPointLight){let K=O.camera,ht=O.matrix,St=z.distance||K.far;St!==K.far&&(K.far=St,K.updateProjectionMatrix()),Ta.setFromMatrixPosition(z.matrixWorld),K.position.copy(Ta),Jh.copy(K.position),Jh.add(F_[ut]),K.up.copy(O_[ut]),K.lookAt(Jh),K.updateMatrixWorld(),ht.makeTranslation(-Ta.x,-Ta.y,-Ta.z),Kd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Kd,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(O.map),i.clear());let K=O.getViewport(ut);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),P.viewport(a)}n=O.getFrustum(ut),S(v,y,zt,z,ct,this.type)}O.isPointLightShadow!==!0&&this.type===dr&&_(O,y),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(C,A,N)};function _(M,v){let y=t.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Dn(s.x,s.y,{format:rs,type:ei}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,y,h,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,y,d,x,null)}function b(M,v,y,C){let A=null,N=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)A=N;else if(A=y.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=A.uuid,L=v.uuid,B=c[P];B===void 0&&(B={},c[P]=B);let H=B[L];H===void 0&&(H=A.clone(),B[L]=H,v.addEventListener("dispose",E)),A=H}if(A.visible=v.visible,A.wireframe=v.wireframe,C===dr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=i.properties.get(A);P.light=y}return A}function S(M,v,y,C,A,N){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===dr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let B=t.update(M),H=M.material;if(Array.isArray(H)){let z=B.groups;for(let O=0,X=z.length;O<X;O++){let W=z[O],Z=H[W.materialIndex];if(Z&&Z.visible){let ct=b(M,Z,C,N);M.onBeforeShadow(i,M,v,y,B,ct,W),i.renderBufferDirect(y,null,B,ct,M,W),M.onAfterShadow(i,M,v,y,B,ct,W)}}}else if(H.visible){let z=b(M,H,C,N);M.onBeforeShadow(i,M,v,y,B,z,null),i.renderBufferDirect(y,null,B,z,M,null),M.onAfterShadow(i,M,v,y,B,z,null)}}let L=M.children;for(let B=0,H=L.length;B<H;B++)S(L[B],v,y,C,A,N)}function E(M){M.target.removeEventListener("dispose",E);for(let y in c){let C=c[y],A=M.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function z_(i,t){function e(){let F=!1,J=new Ae,ot=null,dt=new Ae(0,0,0,0);return{setMask:function(Mt){ot!==Mt&&!F&&(i.colorMask(Mt,Mt,Mt,Mt),ot=Mt)},setLocked:function(Mt){F=Mt},setClear:function(Mt,wt,jt,lt,le){le===!0&&(Mt*=lt,wt*=lt,jt*=lt),J.set(Mt,wt,jt,lt),dt.equals(J)===!1&&(i.clearColor(Mt,wt,jt,lt),dt.copy(J))},reset:function(){F=!1,ot=null,dt.set(-1,0,0,0)}}}function n(){let F=!1,J=!1,ot=null,dt=null,Mt=null;return{setReversed:function(wt){if(J!==wt){let jt=t.get("EXT_clip_control");wt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),J=wt;let lt=Mt;Mt=null,this.setClear(lt)}},getReversed:function(){return J},setTest:function(wt){wt?ft(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(wt){ot!==wt&&!F&&(i.depthMask(wt),ot=wt)},setFunc:function(wt){if(J&&(wt=bd[wt]),dt!==wt){switch(wt){case Ro:i.depthFunc(i.NEVER);break;case Co:i.depthFunc(i.ALWAYS);break;case Po:i.depthFunc(i.LESS);break;case tr:i.depthFunc(i.LEQUAL);break;case Io:i.depthFunc(i.EQUAL);break;case Lo:i.depthFunc(i.GEQUAL);break;case Do:i.depthFunc(i.GREATER);break;case No:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=wt}},setLocked:function(wt){F=wt},setClear:function(wt){Mt!==wt&&(Mt=wt,J&&(wt=1-wt),i.clearDepth(wt))},reset:function(){F=!1,ot=null,dt=null,Mt=null,J=!1}}}function s(){let F=!1,J=null,ot=null,dt=null,Mt=null,wt=null,jt=null,lt=null,le=null;return{setTest:function(kt){F||(kt?ft(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(kt){J!==kt&&!F&&(i.stencilMask(kt),J=kt)},setFunc:function(kt,Et,ce){(ot!==kt||dt!==Et||Mt!==ce)&&(i.stencilFunc(kt,Et,ce),ot=kt,dt=Et,Mt=ce)},setOp:function(kt,Et,ce){(wt!==kt||jt!==Et||lt!==ce)&&(i.stencilOp(kt,Et,ce),wt=kt,jt=Et,lt=ce)},setLocked:function(kt){F=kt},setClear:function(kt){le!==kt&&(i.clearStencil(kt),le=kt)},reset:function(){F=!1,J=null,ot=null,dt=null,Mt=null,wt=null,jt=null,lt=null,le=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},u={},h={},d=new WeakMap,p=[],x=null,g=!1,m=null,_=null,b=null,S=null,E=null,M=null,v=null,y=new ne(0,0,0),C=0,A=!1,N=null,P=null,L=null,B=null,H=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=X>=2);let Z=null,ct={},ut=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),K=new Ae().fromArray(ut),ht=new Ae().fromArray(zt);function St(F,J,ot,dt){let Mt=new Uint8Array(4),wt=i.createTexture();i.bindTexture(F,wt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<ot;jt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(J+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return wt}let Ct={};Ct[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(i.DEPTH_TEST),a.setFunc(tr),vt(!1),Ot(gh),ft(i.CULL_FACE),st(Ts);function ft(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function Vt(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function Me(F,J){return F===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===J&&h[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),h[i.DRAW_FRAMEBUFFER]=J,h[i.READ_FRAMEBUFFER]=J,!0):h[F]===J?!1:(i.bindFramebuffer(F,J),h[F]=J,!0)}function Nt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),h[F]||null}function ae(F,J){let ot=p,dt=!1;if(F){ot=d.get(J),ot===void 0&&(ot=[],d.set(J,ot));let Mt=F.textures;if(ot.length!==Mt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,jt=Mt.length;wt<jt;wt++)ot[wt]=i.COLOR_ATTACHMENT0+wt;ot.length=Mt.length,dt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,dt=!0);dt&&i.drawBuffers(ot)}function oe(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let qt={[As]:i.FUNC_ADD,[$f]:i.FUNC_SUBTRACT,[qf]:i.FUNC_REVERSE_SUBTRACT};qt[Xf]=i.MIN,qt[Yf]=i.MAX;let nt={[Zf]:i.ZERO,[Kf]:i.ONE,[Jf]:i.SRC_COLOR,[_h]:i.SRC_ALPHA,[id]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[Qf]:i.DST_ALPHA,[jf]:i.ONE_MINUS_SRC_COLOR,[yh]:i.ONE_MINUS_SRC_ALPHA,[nd]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function st(F,J,ot,dt,Mt,wt,jt,lt,le,kt){if(F===Ts){g===!0&&(Vt(i.BLEND),g=!1);return}if(g===!1&&(ft(i.BLEND),g=!0),F!==Wf){if(F!==m||kt!==A){if((_!==As||E!==As)&&(i.blendEquation(i.FUNC_ADD),_=As,E=As),kt)switch(F){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mr:i.blendFunc(i.ONE,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",F);break}else switch(F){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vh:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",F);break}b=null,S=null,M=null,v=null,y.set(0,0,0),C=0,m=F,A=kt}return}Mt=Mt||J,wt=wt||ot,jt=jt||dt,(J!==_||Mt!==E)&&(i.blendEquationSeparate(qt[J],qt[Mt]),_=J,E=Mt),(ot!==b||dt!==S||wt!==M||jt!==v)&&(i.blendFuncSeparate(nt[ot],nt[dt],nt[wt],nt[jt]),b=ot,S=dt,M=wt,v=jt),(lt.equals(y)===!1||le!==C)&&(i.blendColor(lt.r,lt.g,lt.b,le),y.copy(lt),C=le),m=F,A=!1}function pt(F,J){F.side===We?Vt(i.CULL_FACE):ft(i.CULL_FACE);let ot=F.side===tn;J&&(ot=!ot),vt(ot),F.blending===pr&&F.transparent===!1?st(Ts):st(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let dt=F.stencilWrite;o.setTest(dt),dt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),$t(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(F){N!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),N=F)}function Ot(F){F!==Hf?(ft(i.CULL_FACE),F!==P&&(F===gh?i.cullFace(i.BACK):F===Gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),P=F}function Lt(F){F!==L&&(O&&i.lineWidth(F),L=F)}function $t(F,J,ot){F?(ft(i.POLYGON_OFFSET_FILL),(B!==J||H!==ot)&&(B=J,H=ot,a.getReversed()&&(J=-J,ot=-ot),i.polygonOffset(J,ot))):Vt(i.POLYGON_OFFSET_FILL)}function Qt(F){F?ft(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function xe(F){F===void 0&&(F=i.TEXTURE0+z-1),Z!==F&&(i.activeTexture(F),Z=F)}function D(F,J,ot){ot===void 0&&(Z===null?ot=i.TEXTURE0+z-1:ot=Z);let dt=ct[ot];dt===void 0&&(dt={type:void 0,texture:void 0},ct[ot]=dt),(dt.type!==F||dt.texture!==J)&&(Z!==ot&&(i.activeTexture(ot),Z=ot),i.bindTexture(F,J||Ct[F]),dt.type=F,dt.texture=J)}function ie(){let F=ct[Z];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Kt(){try{i.compressedTexImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Jt(){try{i.compressedTexImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function rt(){try{i.texSubImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function de(){try{i.texSubImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function R(){try{i.texStorage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function w(){try{i.texStorage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function V(){try{i.texImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function it(){try{i.texImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function et(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function mt(F,J){u[F]!==J&&(i.pixelStorei(F,J),u[F]=J)}function xt(F){K.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function j(F){ht.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ht.copy(F))}function Q(F,J){let ot=c.get(J);ot===void 0&&(ot=new WeakMap,c.set(J,ot));let dt=ot.get(F);dt===void 0&&(dt=i.getUniformBlockIndex(J,F.name),i.uniformBlockBinding(J,dt,dt),ot.set(F,dt))}function gt(F,J,ot){let Mt=c.get(J).get(F);l[Mt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,ot),l[Mt]=ot)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},u={},Z=null,ct={},h={},l={},d=new WeakMap,p=[],x=null,g=!1,m=null,_=null,b=null,S=null,E=null,M=null,v=null,y=new ne(0,0,0),C=0,A=!1,N=null,P=null,L=null,B=null,H=null,K.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Vt,bindFramebuffer:Me,getBoundFramebuffer:Nt,drawBuffers:ae,useProgram:oe,setBlending:st,setMaterial:pt,setFlipSided:vt,setCullFace:Ot,setLineWidth:Lt,setPolygonOffset:$t,setScissorTest:Qt,activeTexture:xe,bindTexture:D,unbindTexture:ie,compressedTexImage2D:Kt,compressedTexImage3D:Jt,texImage2D:V,texImage3D:it,pixelStorei:mt,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:gt,texStorage2D:R,texStorage3D:w,texSubImage2D:rt,texSubImage3D:de,compressedTexSubImage2D:It,compressedTexSubImage3D:bt,scissor:xt,viewport:j,reset:Dt}}function k_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ht,f=new WeakMap,u=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return g?new OffscreenCanvas(R,w):nr("canvas")}function _(R,w,V){let it=1,et=bt(R);if((et.width>V||et.height>V)&&(it=V/Math.max(et.width,et.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let mt=Math.floor(it*et.width),xt=Math.floor(it*et.height);h===void 0&&(h=m(mt,xt));let j=w?m(mt,xt):h;return j.width=mt,j.height=xt,j.getContext("2d").drawImage(R,0,0,mt,xt),Zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+mt+"x"+xt+")."),j}else return"data"in R&&Zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function b(R){return R.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,w,V,it,et,mt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xt;it&&(xt=t.get("EXT_texture_norm16"),xt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=w;if(w===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8),V===i.UNSIGNED_SHORT&&xt&&(j=xt.R16_EXT),V===i.SHORT&&xt&&(j=xt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),w===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8),V===i.UNSIGNED_SHORT&&xt&&(j=xt.RG16_EXT),V===i.SHORT&&xt&&(j=xt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),w===i.RGB&&(V===i.UNSIGNED_SHORT&&xt&&(j=xt.RGB16_EXT),V===i.SHORT&&xt&&(j=xt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),w===i.RGBA){let Q=mt?$r:me.getTransfer(et);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Q===Ee?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&xt&&(j=xt.RGBA16_EXT),V===i.SHORT&&xt&&(j=xt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(R,w){let V;return R?w===null||w===ti||w===Cs?V=i.DEPTH24_STENCIL8:w===En?V=i.DEPTH32F_STENCIL8:w===gr&&(V=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ti||w===Cs?V=i.DEPTH_COMPONENT24:w===En?V=i.DEPTH_COMPONENT32F:w===gr&&(V=i.DEPTH_COMPONENT16),V}function y(R,w){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ue&&R.minFilter!==Ze?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);n.get(R).__ref=w,p.add(w),x.register(R,w,w)}function A(R){let w=n.get(R).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function N(R){L(R.target)}function P(R){B(R.target)}function L(R){R.removeEventListener("dispose",N),A(R),z(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&u.delete(R)}function B(R){R.removeEventListener("dispose",P),A(R),X(R)}function H(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):L(w))}p.clear(),u.clear()}function z(R){let w=n.get(R);if(w.__webglInit===void 0)return;let V=R.source,it=d.get(V);if(it){let et=it[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&O(R),Object.keys(it).length===0&&d.delete(V)}n.remove(R)}function O(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let V=R.source,it=d.get(V);delete it[w.__cacheKey],a.memory.textures--}function X(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&L(V),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(w.__webglFramebuffer[et]))for(let mt=0;mt<w.__webglFramebuffer[et].length;mt++)i.deleteFramebuffer(w.__webglFramebuffer[et][mt]);else i.deleteFramebuffer(w.__webglFramebuffer[et]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[et])}else{if(Array.isArray(w.__webglFramebuffer))for(let et=0;et<w.__webglFramebuffer.length;et++)i.deleteFramebuffer(w.__webglFramebuffer[et]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let et=0;et<w.__webglColorRenderbuffer.length;et++)w.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[et]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let it=R.textures;for(let et=0,mt=it.length;et<mt;et++){let xt=n.get(it[et]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),a.memory.textures--),n.remove(it[et])}n.remove(R)}let W=0;function Z(){W=0}function ct(){return W}function ut(R){W=R}function zt(){let R=W;return R>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function K(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ht(R,w){let V=n.get(R);if(R.isVideoTexture&&de(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let it=R.image;if(it===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{st(V,R,w);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function St(R,w){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){st(V,R,w);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function Ct(R,w){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){st(V,R,w);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function ft(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){pt(V,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let Vt={[Uo]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Fo]:i.MIRRORED_REPEAT},Me={[Ue]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[Rh]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[hd]:i.LINEAR_MIPMAP_NEAREST,[Rs]:i.LINEAR_MIPMAP_LINEAR},Nt={[pd]:i.NEVER,[Bh]:i.ALWAYS,[md]:i.LESS,[Fh]:i.LEQUAL,[gd]:i.EQUAL,[Oh]:i.GEQUAL,[vd]:i.GREATER,[xd]:i.NOTEQUAL};function ae(R,w){let V=w.magFilter,it=w.minFilter;if(w.type===En&&w.format!==mi&&w.format!==yi&&t.has("OES_texture_float_linear")===!1&&((V!==Ue||it!==Ue&&it!==ul)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Ue,it=it!==Ue&&it!==Ze&&w.mipmaps.length>0?ul:Ue),i.texParameteri(R,i.TEXTURE_WRAP_S,Vt[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Vt[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Vt[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Me[V]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Me[it]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ue||w.minFilter!==Rh&&w.minFilter!==Rs||w.type===En&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function oe(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",N),C(w));let it=w.source,et=d.get(it);et===void 0&&(et={},d.set(it,et));let mt=K(w);if(mt!==R.__cacheKey){et[mt]===void 0&&(et[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[mt].usedTimes++;let xt=et[R.__cacheKey];xt!==void 0&&(et[R.__cacheKey].usedTimes--,xt.usedTimes===0&&O(w)),R.__cacheKey=mt,R.__webglTexture=et[mt].texture}return V}function qt(R,w,V){return Math.floor(Math.floor(R/V)/w)}function nt(R,w,V,it){let mt=R.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,V,it,w.data);else{mt.sort((Dt,F)=>Dt.start-F.start);let xt=0;for(let Dt=1;Dt<mt.length;Dt++){let F=mt[xt],J=mt[Dt],ot=F.start+F.count,dt=qt(J.start,w.width,4),Mt=qt(F.start,w.width,4);J.start<=ot+1&&dt===Mt&&qt(J.start+J.count-1,w.width,4)===dt?F.count=Math.max(F.count,J.start+J.count-F.start):(++xt,mt[xt]=J)}mt.length=xt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Dt=0,F=mt.length;Dt<F;Dt++){let J=mt[Dt],ot=Math.floor(J.start/4),dt=Math.ceil(J.count/4),Mt=ot%w.width,wt=Math.floor(ot/w.width),jt=dt,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,wt,jt,lt,V,it,w.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function st(R,w,V){let it=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=i.TEXTURE_3D);let et=oe(R,w),mt=w.source;e.bindTexture(it,R.__webglTexture,i.TEXTURE0+V);let xt=n.get(mt);if(mt.version!==xt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let lt=me.getPrimaries(me.workingColorSpace),le=w.colorSpace===Un?null:me.getPrimaries(w.colorSpace),kt=w.colorSpace===Un||lt===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=_(w.image,!1,s.maxTextureSize);Q=It(w,Q);let gt=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type),F=M(w.internalFormat,gt,Dt,w.normalized,w.colorSpace,w.isVideoTexture);ae(it,w);let J,ot=w.mipmaps,dt=w.isVideoTexture!==!0,Mt=xt.__version===void 0||et===!0,wt=mt.dataReady,jt=y(w,Q);if(w.isDepthTexture)F=v(w.format===yi,w.type),Mt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,F,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,F,Q.width,Q.height,0,gt,Dt,null));else if(w.isDataTexture)if(ot.length>0){dt&&Mt&&e.texStorage2D(i.TEXTURE_2D,jt,F,ot[0].width,ot[0].height);for(let lt=0,le=ot.length;lt<le;lt++)J=ot[lt],dt?wt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,gt,Dt,J.data):e.texImage2D(i.TEXTURE_2D,lt,F,J.width,J.height,0,gt,Dt,J.data);w.generateMipmaps=!1}else dt?(Mt&&e.texStorage2D(i.TEXTURE_2D,jt,F,Q.width,Q.height),wt&&nt(w,Q,gt,Dt)):e.texImage2D(i.TEXTURE_2D,0,F,Q.width,Q.height,0,gt,Dt,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){dt&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,F,ot[0].width,ot[0].height,Q.depth);for(let lt=0,le=ot.length;lt<le;lt++)if(J=ot[lt],w.format!==Tn)if(gt!==null)if(dt){if(wt)if(w.layerUpdates.size>0){let kt=Wh(J.width,J.height,w.format,w.type);for(let Et of w.layerUpdates){let ce=J.data.subarray(Et*kt/J.data.BYTES_PER_ELEMENT,(Et+1)*kt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Et,J.width,J.height,1,gt,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,Q.depth,gt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,F,J.width,J.height,Q.depth,0,J.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,Q.depth,gt,Dt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,F,J.width,J.height,Q.depth,0,gt,Dt,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{dt&&Mt&&e.texStorage2D(i.TEXTURE_2D,jt,F,ot[0].width,ot[0].height);for(let lt=0,le=ot.length;lt<le;lt++)J=ot[lt],w.format!==Tn?gt!==null?dt?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,gt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,F,J.width,J.height,0,J.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?wt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,J.width,J.height,gt,Dt,J.data):e.texImage2D(i.TEXTURE_2D,lt,F,J.width,J.height,0,gt,Dt,J.data)}else if(w.isDataArrayTexture)if(dt){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,F,Q.width,Q.height,Q.depth),wt)if(w.layerUpdates.size>0){let lt=Wh(Q.width,Q.height,w.format,w.type);for(let le of w.layerUpdates){let kt=Q.data.subarray(le*lt/Q.data.BYTES_PER_ELEMENT,(le+1)*lt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,Q.width,Q.height,1,gt,Dt,kt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,Dt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,Q.width,Q.height,Q.depth,0,gt,Dt,Q.data);else if(w.isData3DTexture)dt?(Mt&&e.texStorage3D(i.TEXTURE_3D,jt,F,Q.width,Q.height,Q.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,Dt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,F,Q.width,Q.height,Q.depth,0,gt,Dt,Q.data);else if(w.isFramebufferTexture){if(Mt)if(dt)e.texStorage2D(i.TEXTURE_2D,jt,F,Q.width,Q.height);else{let lt=Q.width,le=Q.height;for(let kt=0;kt<jt;kt++)e.texImage2D(i.TEXTURE_2D,kt,F,lt,le,0,gt,Dt,null),lt>>=1,le>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==lt){lt.appendChild(Q),u.add(w),lt.onpaint=ce=>{let ke=ce.changedElements;for(let qn of u)ke.includes(qn.image)&&(qn.needsUpdate=!0)},lt.requestPaint();return}let le;try{le=lt.getElementImageDefaultSize(Q)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;lt.requestPaint();return}let kt=Math.ceil(le.width),Et=Math.ceil(le.height);if(kt===0||Et===0)return;(Mt||R.__width!==kt||R.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=kt,R.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:kt,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(dt&&Mt){let lt=bt(ot[0]);e.texStorage2D(i.TEXTURE_2D,jt,F,lt.width,lt.height)}for(let lt=0,le=ot.length;lt<le;lt++)J=ot[lt],dt?wt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,gt,Dt,J):e.texImage2D(i.TEXTURE_2D,lt,F,gt,Dt,J);w.generateMipmaps=!1}else if(dt){if(Mt){let lt=bt(Q);e.texStorage2D(i.TEXTURE_2D,jt,F,lt.width,lt.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Dt,Q)}else e.texImage2D(i.TEXTURE_2D,0,F,gt,Dt,Q);b(w)&&w.mipmapsAutoUpdate===!0&&S(it),xt.__version=mt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function pt(R,w,V){if(w.image.length!==6)return;let it=oe(R,w),et=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let mt=n.get(et);if(et.version!==mt.__version||it===!0){e.activeTexture(i.TEXTURE0+V);let xt=me.getPrimaries(me.workingColorSpace),j=w.colorSpace===Un?null:me.getPrimaries(w.colorSpace),Q=w.colorSpace===Un||xt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let gt=w.isCompressedTexture||w.image[0].isCompressedTexture,Dt=w.image[0]&&w.image[0].isDataTexture,F=[];for(let Et=0;Et<6;Et++)!gt&&!Dt?F[Et]=_(w.image[Et],!0,s.maxCubemapSize):F[Et]=Dt?w.image[Et].image:w.image[Et],F[Et]=It(w,F[Et]);let J=F[0],ot=r.convert(w.format,w.colorSpace),dt=r.convert(w.type),Mt=M(w.internalFormat,ot,dt,w.normalized,w.colorSpace),wt=w.isVideoTexture!==!0,jt=mt.__version===void 0||it===!0,lt=et.dataReady,le=y(w,J);ae(i.TEXTURE_CUBE_MAP,w);let kt;if(w.isDepthTexture){if(Mt=v(w.format===yi,w.type),jt)if(wt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,J.width,J.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Mt,J.width,J.height,0,ot,dt,null)}else if(gt){wt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Mt,J.width,J.height);for(let Et=0;Et<6;Et++){kt=F[Et].mipmaps;for(let ce=0;ce<kt.length;ce++){let ke=kt[ce];w.format!==Tn?ot!==null?wt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,0,0,ke.width,ke.height,ot,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,Mt,ke.width,ke.height,0,ke.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,0,0,ke.width,ke.height,ot,dt,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce,Mt,ke.width,ke.height,0,ot,dt,ke.data)}}}else{if(kt=w.mipmaps,wt&&jt){kt.length>0&&le++;let Et=bt(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Mt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Dt){wt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,F[Et].width,F[Et].height,ot,dt,F[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Mt,F[Et].width,F[Et].height,0,ot,dt,F[Et].data);for(let ce=0;ce<kt.length;ce++){let qn=kt[ce].image[Et].image;wt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,0,0,qn.width,qn.height,ot,dt,qn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,Mt,qn.width,qn.height,0,ot,dt,qn.data)}}else{wt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ot,dt,F[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Mt,ot,dt,F[Et]);for(let ce=0;ce<kt.length;ce++){let ke=kt[ce];wt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,0,0,ot,dt,ke.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ce+1,Mt,ot,dt,ke.image[Et])}}}b(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),mt.__version=et.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function vt(R,w,V,it,et,mt){let xt=r.convert(V.format,V.colorSpace),j=r.convert(V.type),Q=M(V.internalFormat,xt,j,V.normalized,V.colorSpace),gt=n.get(w),Dt=n.get(V);if(Dt.__renderTarget=w,!gt.__hasExternalTextures){let F=Math.max(1,w.width>>mt),J=Math.max(1,w.height>>mt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,mt,Q,F,J,w.depth,0,xt,j,null):e.texImage2D(et,mt,Q,F,J,0,xt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),rt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,et,Dt.__webglTexture,0,Jt(w)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,et,Dt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(R,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let it=w.depthTexture,et=it&&it.isDepthTexture?it.type:null,mt=v(w.stencilBuffer,et),xt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(w),mt,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(w),mt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,mt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,R)}else{let it=w.textures;for(let et=0;et<it.length;et++){let mt=it[et],xt=r.convert(mt.format,mt.colorSpace),j=r.convert(mt.type),Q=M(mt.internalFormat,xt,j,mt.normalized,mt.colorSpace);rt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(w),Q,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(w),Q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Q,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(R,w,V){let it=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(w.depthTexture);et.__renderTarget=w;let mt=it?w.depthTexture.image[0]:w.depthTexture.image;(!et.__webglTexture||mt.width!==w.width||mt.height!==w.height)&&(mt.width=w.width,mt.height=w.height,w.depthTexture.needsUpdate=!0),it?ft(w.depthTexture,0):ht(w.depthTexture,0);let xt=et.__webglTexture,j=Jt(w),Q=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,gt=w.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===mi)rt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Q,xt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,gt,Q,xt,0);else if(w.depthTexture.format===yi)rt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Q,xt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,gt,Q,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(R){let w=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let it=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=it}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let it=0;it<6;it++)Lt(w.__webglFramebuffer[it],R,it);else R.texture.mipmaps.length>0?Lt(w.__webglFramebuffer[0],R,0):Lt(w.__webglFramebuffer,R,0);else if(V){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=i.createRenderbuffer(),Ot(w.__webglDepthbuffer[it],R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,mt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ot(w.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(R,w,V){let it=n.get(R);w!==void 0&&vt(it.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&$t(R)}function xe(R){let w=R.texture,V=n.get(R),it=n.get(w);R.addEventListener("dispose",P),C(R);let et=R.textures,mt=R.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(xt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=w.version,a.memory.textures++),mt){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let Q=0;Q<w.mipmaps.length;Q++)V.__webglFramebuffer[j][Q]=i.createFramebuffer()}else V.__webglFramebuffer[j]=i.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)V.__webglFramebuffer[j]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(xt)for(let j=0,Q=et.length;j<Q;j++){let gt=n.get(et[j]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&rt(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];V.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let gt=r.convert(Q.format,Q.colorSpace),Dt=r.convert(Q.type),F=M(Q.internalFormat,gt,Dt,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),J=Jt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,F,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,V.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ae(i.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)vt(V.__webglFramebuffer[j][Q],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else vt(V.__webglFramebuffer[j],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let j=0,Q=et.length;j<Q;j++){let gt=et[j],Dt=n.get(gt),F=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Dt.__webglTexture),ae(F,gt),vt(V.__webglFramebuffer,R,gt,i.COLOR_ATTACHMENT0+j,F,0),b(gt)&&S(F)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,it.__webglTexture),ae(j,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)vt(V.__webglFramebuffer[Q],R,w,i.COLOR_ATTACHMENT0,j,Q);else vt(V.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,j,0);b(w)?S(j):w.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&$t(R)}function D(R){let w=R.textures;for(let V=0,it=w.length;V<it;V++){let et=w[V];if(b(et)&&et.mipmapsAutoUpdate===!0){let mt=E(R),xt=n.get(et).__webglTexture;e.bindTexture(mt,xt),S(mt),e.unbindTexture()}}}let ie=[];function Kt(R){if(R.samples>0){if(rt(R)===!1){let w=R.textures,V=R.width,it=R.height,et=i.COLOR_BUFFER_BIT,mt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(R),j=w.length>1;if(j)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Dt=n.get(w[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,V,it,0,0,V,it,et,i.NEAREST),l===!0&&(ie.length=0,ie.push(i.COLOR_ATTACHMENT0+gt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ie.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Dt=n.get(w[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Jt(R){return Math.min(s.maxSamples,R.samples)}function rt(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function de(R){let w=a.render.frame;f.get(R)!==w&&(f.set(R,w),R.update())}function It(R,w){let V=R.colorSpace,it=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Wr&&V!==Un&&(me.getTransfer(V)===Ee?(it!==Tn||et!==wn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",V)),w}function bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=Z,this.getTextureUnits=ct,this.setTextureUnits=ut,this.setTexture2D=ht,this.setTexture2DArray=St,this.setTexture3D=Ct,this.setTextureCube=ft,this.rebindTextures=Qt,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=rt,this.dispose=H}function H_(i,t){function e(n,s=Un){let r,a=me.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ch)return i.BYTE;if(n===Ph)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Dh)return i.ALPHA;if(n===Nh)return i.RGB;if(n===Tn)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Uh)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===vl)return i.RGBA_INTEGER;if(n===_a||n===ya||n===Ma||n===ba)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===_l||n===yl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===Sl||n===wl||n===El||n===Tl||n===Sa||n===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bl||n===Sl)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return r.COMPRESSED_RG11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$l||n===ql||n===wa||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V_=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ve({vertexShader:G_,fragmentShader:V_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Qi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new ru,m={},_=e.getContextAttributes(),b=null,S=null,E=[],M=[],v=new Ht,y=null,C=null,A=new je;A.viewport=new Ae;let N=new je;N.viewport=new Ae;let P=[A,N],L=new ll,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ht=E[K];return ht===void 0&&(ht=new ar,E[K]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(K){let ht=E[K];return ht===void 0&&(ht=new ar,E[K]=ht),ht.getGripSpace()},this.getHand=function(K){let ht=E[K];return ht===void 0&&(ht=new ar,E[K]=ht),ht.getHandSpace()};function z(K){let ht=M.indexOf(K.inputSource);if(ht===-1)return;let St=E[ht];St!==void 0&&(St.update(K.inputSource,K.frame,c||a),St.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let K=0;K<E.length;K++){let ht=M[K];ht!==null&&(M[K]=null,E[K].disconnect(ht))}B=null,H=null,g.reset();for(let K in m)delete m[K];if(t.setRenderTarget(b),d=null,h=null,u=null,s=null,S=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ct=null,ft=null;_.depth&&(ft=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=_.stencil?yi:mi,Ct=_.stencil?Cs:ti);let Vt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Vt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Dn(h.textureWidth,h.textureHeight,{format:Tn,type:wn,depthTexture:new Ui(h.textureWidth,h.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let St={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Dn(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:wn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(K){for(let ht=0;ht<K.removed.length;ht++){let St=K.removed[ht],Ct=M.indexOf(St);Ct>=0&&(M[Ct]=null,E[Ct].disconnect(St))}for(let ht=0;ht<K.added.length;ht++){let St=K.added[ht],Ct=M.indexOf(St);if(Ct===-1){for(let Vt=0;Vt<E.length;Vt++)if(Vt>=M.length){M.push(St),Ct=Vt;break}else if(M[Vt]===null){M[Vt]=St,Ct=Vt;break}if(Ct===-1)break}let ft=E[Ct];ft&&ft.connect(St)}}function W(K,ht){ht===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ht.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ht=K.near,St=K.far;g.texture!==null&&(g.depthNear>0&&(ht=g.depthNear),g.depthFar>0&&(St=g.depthFar)),L.near=N.near=A.near=ht,L.far=N.far=A.far=St,(B!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,H=L.far),L.layers.mask=K.layers.mask|6,A.layers.mask=L.layers.mask&-5,N.layers.mask=L.layers.mask&-3;let Ct=K.parent,ft=L.cameras;W(L,Ct);for(let Vt=0;Vt<ft.length;Vt++)W(ft[Vt],Ct);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),Z(K,L,Ct)};function Z(K,ht,St){St===null?K.matrix.copy(ht.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(ht.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ht.projectionMatrix),K.projectionMatrixInverse.copy(ht.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Bo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(K){return m[K]};let ct=null;function ut(K,ht){if(f=ht.getViewerPose(c||a),p=ht,f!==null){let St=f.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Ct=!1;St.length!==L.cameras.length&&(L.cameras.length=0,Ct=!0);for(let Nt=0;Nt<St.length;Nt++){let ae=St[Nt],oe=null;if(d!==null)oe=d.getViewport(ae);else{let nt=u.getViewSubImage(h,ae);oe=nt.viewport,Nt===0&&(t.setRenderTargetTextures(S,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(S))}let qt=P[Nt];qt===void 0&&(qt=new je,qt.layers.enable(Nt),qt.viewport=new Ae,P[Nt]=qt),qt.matrix.fromArray(ae.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(ae.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(oe.x,oe.y,oe.width,oe.height),Nt===0&&(L.matrix.copy(qt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ct===!0&&L.cameras.push(qt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Nt=u.getDepthInformation(St[0]);Nt&&Nt.isValid&&Nt.texture&&g.init(Nt,s.renderState)}if(ft&&ft.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Nt=0;Nt<St.length;Nt++){let ae=St[Nt].camera;if(ae){let oe=m[ae];oe||(oe=new ia,m[ae]=oe);let qt=u.getCameraImage(ae);oe.sourceTexture=qt}}}}for(let St=0;St<E.length;St++){let Ct=M[St],ft=E[St];Ct!==null&&ft!==void 0&&ft.update(Ct,ht,c||a)}ct&&ct(K,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),p=null}let zt=new Jd;zt.setAnimationLoop(ut),this.setAnimationLoop=function(K){ct=K},this.dispose=function(){}}},W_=new Te,op=new ee;op.set(-1,0,0,0,1,0,0,0,1);function $_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Hh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,b,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),b=_.envMap,S=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(W_.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(op),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function q_(i,t,e,n){let s={},r={};function a(_,b){let S=b.program;n.uniformBlockBinding(_,S,s[_.id])}function o(_,b){let S=s[_.id];S===void 0&&(p(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",g));let E=b.program;n.updateUBOMapping(_,E);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let b=i.createBuffer(),S=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],S=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,v=S.length;M<v;M++){let y=S[M];if(Array.isArray(y))for(let C=0,A=y.length;C<A;C++)f(y[C],M,C,E);else f(y,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,b,S,E){if(h(_,b,S,E)===!0){let M=_.__offset,v=_.value;if(Array.isArray(v)){let y=0;for(let C=0;C<v.length;C++){let A=v[C],N=x(A,!0);u(A,_.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function u(_,b,S){typeof _=="number"||typeof _=="boolean"?b[S]=_:_.isMatrix3?(b[S]=_.elements[0],b[S+1]=_.elements[1],b[S+2]=_.elements[2],b[S+3]=0,b[S+4]=_.elements[3],b[S+5]=_.elements[4],b[S+6]=_.elements[5],b[S+7]=0,b[S+8]=_.elements[6],b[S+9]=_.elements[7],b[S+10]=_.elements[8],b[S+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-S),S):_.toArray(b,S)}function h(_,b,S,E){let M=_.value,v=b+"_"+S;if(Array.isArray(M)){E[v]===void 0&&(E[v]=[]);let y=E[v],C=!1;for(let A=0;A<M.length;A++)d(M[A],y,A)===!0&&(C=!0);return C}return d(M,E,v)}function d(_,b,S){if(b[S]===void 0)return typeof _=="number"||typeof _=="boolean"?b[S]=_:ArrayBuffer.isView(_)?b[S]=_.slice():b[S]=_.clone(),!0;{let E=b[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let b=_.uniforms,S=0,E=16;for(let v=0,y=b.length;v<y;v++){let C=Array.isArray(b[v])?b[v]:[b[v]];for(let A=0,N=C.length;A<N;A++){let P=C[A],L=Array.isArray(P.value)?P.value:[P.value],B=Array.isArray(b[v])||Array.isArray(P.value),H=S;for(let O=0,X=L.length;O<X;O++){let W=L[O],Z=x(W,B),ct=S%E,ut=ct%Z.boundary,zt=ct+ut;S+=ut,zt!==0&&E-zt<Z.storage&&(S+=E-zt),O===0&&(H=S),S+=Z.storage}let z=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new z((S-H)/Float32Array.BYTES_PER_ELEMENT),P.__offset=H}}let M=S%E;return M>0&&(S+=E-M),_.__size=S,_.__cache={},this}function x(_,b){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){let b=_.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var X_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function Y_(){return Mi===null&&(Mi=new Ki(X_,16,16,rs,ei),Mi.name="DFG_LUT",Mi.minFilter=Ze,Mi.magFilter=Ze,Mi.wrapS=di,Mi.wrapT=di,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var nc=class{constructor(t={}){let{canvas:e=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=wn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,g=new Set([vl,gl,ml]),m=new Set([wn,ti,gr,Cs,dl,pl]),_=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,v=[],y=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,P=null,L=null,B=null,H=null;this._outputColorSpace=vn;let z=0,O=0,X=null,W=-1,Z=null,ct=new Ae,ut=new Ae,zt=null,K=new ne(0),ht=0,St=e.width,Ct=e.height,ft=1,Vt=null,Me=null,Nt=new Ae(0,0,St,Ct),ae=new Ae(0,0,St,Ct),oe=!1,qt=new Ji,nt=new Wo,st=!1,pt=!1,vt=new Te,Ot=new G,Lt=new Ae,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function xe(){return X===null?ft:1}let D=n;function ie(T,k){return e.getContext(T,k)}let Kt,Jt,rt,de,It,bt,R,w,V,it,et,mt,xt,j,Q,gt,Dt,F,J,ot,dt,Mt,wt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),D===null){let k="webgl2";if(D=ie(k,T),D===null)throw ie(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(T){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Xt("WebGLRenderer: "+T.message),T}function jt(){Kt=new rx(D),Kt.init(),dt=new H_(D,Kt),Jt=new Yv(D,Kt,t,dt),rt=new z_(D,Kt),Jt.reversedDepthBuffer&&h&&rt.buffers.depth.setReversed(!0),L=D.createFramebuffer(),B=D.createFramebuffer(),H=D.createFramebuffer(),de=new lx(D),It=new E_,bt=new k_(D,Kt,rt,It,Jt,dt,de),R=new sx(A),w=new o0(D),Mt=new qv(D,w),V=new ax(D,w,de,Mt),it=new hx(D,V,w,Mt,de),F=new cx(D,Jt,bt),Q=new Zv(It),et=new w_(A,R,Kt,Jt,Mt,Q),mt=new $_(A,It),xt=new A_,j=new D_(Kt),Dt=new $v(A,R,rt,it,p,l),gt=new B_(A,it,Jt),wt=new q_(D,de,Jt,rt),J=new Xv(D,Kt,de),ot=new ox(D,Kt,de),de.programs=et.programs,A.capabilities=Jt,A.extensions=Kt,A.properties=It,A.renderLists=xt,A.shadowMap=gt,A.state=rt,A.info=de}x!==wn&&(C=new fx(x,e.width,e.height,o,s,r));let lt=new au(A,D);this.xr=lt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=Kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(T){T===void 0||T===ft||(ft=T,this.setSize(St,Ct,!1))},this.getSize=function(T){return T.set(St,Ct)},this.setSize=function(T,k,Y=!0){if(lt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=T,Ct=k,e.width=Math.floor(T*ft),e.height=Math.floor(k*ft),Y===!0&&(e.style.width=T+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(St*ft,Ct*ft).floor()},this.setDrawingBufferSize=function(T,k,Y){St=T,Ct=k,ft=Y,e.width=Math.floor(T*Y),e.height=Math.floor(k*Y),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(x===wn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ct)},this.getViewport=function(T){return T.copy(Nt)},this.setViewport=function(T,k,Y,$){T.isVector4?Nt.set(T.x,T.y,T.z,T.w):Nt.set(T,k,Y,$),rt.viewport(ct.copy(Nt).multiplyScalar(xe()).round())},this.getScissor=function(T){return T.copy(ae)},this.setScissor=function(T,k,Y,$){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,k,Y,$),rt.scissor(ut.copy(ae).multiplyScalar(xe()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(T){rt.setScissorTest(oe=T)},this.setOpaqueSort=function(T){Vt=T},this.setTransparentSort=function(T){Me=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,Y=!0){let $=0;if(T){let q=!1;if(X!==null){let _t=X.texture.format;q=g.has(_t)}if(q){let _t=X.texture.type,Ut=m.has(_t),yt=Dt.getClearColor(),At=Dt.getClearAlpha(),Wt=yt.r,te=yt.g,pe=yt.b;Ut?(_[0]=Wt,_[1]=te,_[2]=pe,_[3]=At,D.clearBufferuiv(D.COLOR,0,_)):(b[0]=Wt,b[1]=te,b[2]=pe,b[3]=At,D.clearBufferiv(D.COLOR,0,b))}else $|=D.COLOR_BUFFER_BIT}k&&($|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),C!==null&&C.dispose(),Dt.dispose(),xt.dispose(),j.dispose(),bt.dispose(),It.dispose(),R.dispose(),it.dispose(),V.dispose(),Mt.dispose(),wt.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",qu),lt.removeEventListener("sessionend",Xu),ms.stop()};function le(T){T.preventDefault(),qr("WebGLRenderer: Context Lost."),N=!0}function kt(){qr("WebGLRenderer: Context Restored."),N=!1;let T=de.autoReset,k=gt.enabled,Y=gt.autoUpdate,$=gt.needsUpdate,q=gt.type;jt(),de.autoReset=T,gt.enabled=k,gt.autoUpdate=Y,gt.needsUpdate=$,gt.type=q}function Et(T){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ce(T){let k=T.target;k.removeEventListener("dispose",ce),ke(k)}function ke(T){qn(T),It.remove(T)}function qn(T){let k=It.get(T).programs;k!==void 0&&(k.forEach(function(Y){et.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Y,$,q,_t){k===null&&(k=$t);let Ut=q.isMesh&&q.matrixWorld.determinantAffine()<0,yt=xm(T,k,Y,$,q);rt.setMaterial($,Ut);let At=Y.index,Wt=1;if($.wireframe===!0){if(At=V.getWireframeAttribute(Y),At===void 0)return;Wt=2}let te=Y.drawRange,pe=Y.attributes.position,Bt=te.start*Wt,ue=(te.start+te.count)*Wt;_t!==null&&(Bt=Math.max(Bt,_t.start*Wt),ue=Math.min(ue,(_t.start+_t.count)*Wt)),At!==null?(Bt=Math.max(Bt,0),ue=Math.min(ue,At.count)):pe!=null&&(Bt=Math.max(Bt,0),ue=Math.min(ue,pe.count));let Oe=ue-Bt;if(Oe<0||Oe===1/0)return;Mt.setup(q,$,yt,Y,At);let Pe,Ce=J;if(At!==null&&(Pe=w.get(At),Ce=ot,Ce.setIndex(Pe)),q.isMesh)$.wireframe===!0?(rt.setLineWidth($.wireframeLinewidth*xe()),Ce.setMode(D.LINES)):Ce.setMode(D.TRIANGLES);else if(q.isLine){let an=$.linewidth;an===void 0&&(an=1),rt.setLineWidth(an*xe()),q.isLineSegments?Ce.setMode(D.LINES):q.isLineLoop?Ce.setMode(D.LINE_LOOP):Ce.setMode(D.LINE_STRIP)}else q.isPoints?Ce.setMode(D.POINTS):q.isSprite&&Ce.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(Kt.get("WEBGL_multi_draw"))Ce.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let an=q._multiDrawStarts,Ft=q._multiDrawCounts,mn=q._multiDrawCount,be=At?w.get(At).bytesPerElement:1,gs=It.get($).currentProgram.getUniforms();for(let on=0;on<mn;on++)gs.setValue(D,"_gl_DrawID",on),Ce.render(an[on]/be,Ft[on])}else if(q.isInstancedMesh)Ce.renderInstances(Bt,Oe,q.count);else if(Y.isInstancedBufferGeometry){let an=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ft=Math.min(Y.instanceCount,an);Ce.renderInstances(Bt,Oe,Ft)}else Ce.render(Bt,Oe)};function $u(T,k,Y,$){P!==null&&T.isNodeMaterial&&P.setObject($,T),st===!0&&Q.setState(T,Y,!1),T.transparent===!0&&T.side===We&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,Dr(T,k,$),T.side=is,T.needsUpdate=!0,Dr(T,k,$),T.side=We):Dr(T,k,$)}this.compile=function(T,k,Y=null){Y===null&&(Y=T),P!==null&&P.renderStart(T,k,Y),M=j.get(Y),M.init(k),y.push(M),Y.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),T!==Y&&T.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),pt=this.localClippingEnabled,st=Q.init(this.clippingPlanes,pt),st===!0&&Q.setGlobalState(this.clippingPlanes,k),P!==null&&gt.render(M.state.shadowsArray,Y,k);let $=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _t=q.material;if(_t)if(Array.isArray(_t))for(let Ut=0;Ut<_t.length;Ut++){let yt=_t[Ut];$u(yt,Y,k,q),$.add(yt)}else $u(_t,Y,k,q),$.add(_t)}),M=y.pop(),P!==null&&P.renderEnd(),$},this.compileAsync=function(T,k,Y=null){let $=this.compile(T,k,Y);return new Promise(q=>{function _t(){if($.forEach(function(Ut){let At=It.get(Ut).currentProgram;(At===void 0||At.isReady())&&$.delete(Ut)}),$.size===0){q(T);return}setTimeout(_t,10)}Kt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Dc=null;function gm(T){Dc&&Dc(T)}function qu(){ms.stop()}function Xu(){ms.start()}let ms=new Jd;ms.setAnimationLoop(gm),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(T){Dc=T,lt.setAnimationLoop(T),T===null?ms.stop():ms.start()},lt.addEventListener("sessionstart",qu),lt.addEventListener("sessionend",Xu),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;P!==null&&P.renderStart(T,k);let Y=lt.enabled===!0&&lt.isPresenting===!0,$=C!==null&&(X===null||Y)&&C.begin(A,X);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(k),k=lt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,k,X),M=j.get(T,y.length),M.init(k),M.state.textureUnits=bt.getTextureUnits(),y.push(M),vt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?nt.setFromArrayCamera(k):qt.setFromProjectionMatrix(vt,Hn,k.reversedDepth),pt=this.localClippingEnabled,st=Q.init(this.clippingPlanes,pt),E=xt.get(T,v.length),E.init(),v.push(E),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Ut=A.xr.getDepthSensingMesh();Ut!==null&&Nc(Ut,k,-1/0,A.sortObjects)}Nc(T,k,0,A.sortObjects),E.finish(),P!==null&&P.updateLights(M.state.lightsArray),A.sortObjects===!0&&E.sort(Vt,Me),Qt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Qt&&Dt.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),st===!0&&Q.beginShadows();let q=M.state.shadowsArray;if(gt.render(q,T,k),st===!0&&Q.endShadows(),($&&C.hasRenderPass())===!1){let Ut=E.opaque,yt=E.transmissive;if(M.setupLights(),k.isArrayCamera){let At=k.cameras;if(yt.length>0)for(let Wt=0,te=At.length;Wt<te;Wt++){let pe=At[Wt];Zu(Ut,yt,T,pe)}Qt&&Dt.render(T);for(let Wt=0,te=At.length;Wt<te;Wt++){let pe=At[Wt];Yu(E,T,pe,pe.viewport)}}else yt.length>0&&Zu(Ut,yt,T,k),Qt&&Dt.render(T),Yu(E,T,k)}X!==null&&O===0&&(bt.updateMultisampleRenderTarget(X),bt.updateRenderTargetMipmap(X)),$&&C.end(A),T.isScene===!0&&T.onAfterRender(A,T,k),Mt.resetDefaultState(),W=-1,Z=null,y.pop(),y.length>0?(M=y[y.length-1],bt.setTextureUnits(M.state.textureUnits),st===!0&&Q.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,P!==null&&P.renderEnd()};function Nc(T,k,Y,$){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Ut=k.isArrayCamera?nt:qt;if(!T.frustumCulled||T.intersectsFrustum(Ut)){$&&Lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(vt);let yt=it.update(T),At=T.material;At.visible&&E.push(T,yt,At,Y,Lt.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Ut=k.isArrayCamera?nt:qt;if(!T.frustumCulled||T.intersectsFrustum(Ut)){let yt=it.update(T),At=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Lt.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Lt.copy(yt.boundingSphere.center)),Lt.applyMatrix4(T.matrixWorld).applyMatrix4(vt)),Array.isArray(At)){let Wt=yt.groups;for(let te=0,pe=Wt.length;te<pe;te++){let Bt=Wt[te],ue=At[Bt.materialIndex];ue&&ue.visible&&E.push(T,yt,ue,Y,Lt.z,Bt,k)}}else At.visible&&E.push(T,yt,At,Y,Lt.z,null,k)}}}let _t=T.children;for(let Ut=0,yt=_t.length;Ut<yt;Ut++)Nc(_t[Ut],k,Y,$)}function Yu(T,k,Y,$){let{opaque:q,transmissive:_t,transparent:Ut}=T;M.setupLightsView(Y),st===!0&&Q.setGlobalState(A.clippingPlanes,Y),$&&rt.viewport(ct.copy($)),q.length>0&&Wa(q,k,Y),_t.length>0&&Wa(_t,k,Y),Ut.length>0&&Wa(Ut,k,Y),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Zu(T,k,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){let Bt=Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new Dn(1,1,{generateMipmaps:!0,type:Bt?ei:wn,minFilter:Rs,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let _t=M.state.transmissionRenderTarget[$.id],Ut=$.viewport||ct;_t.setSize(Ut.z*A.transmissionResolutionScale,Ut.w*A.transmissionResolutionScale);let yt=A.getRenderTarget(),At=A.getActiveCubeFace(),Wt=A.getActiveMipmapLevel();A.setRenderTarget(_t),A.getClearColor(K),ht=A.getClearAlpha(),ht<1&&A.setClearColor(16777215,.5),A.clear(),Qt&&Dt.render(Y);let te=A.toneMapping;A.toneMapping=_i;let pe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),st===!0&&Q.setGlobalState(A.clippingPlanes,$),Wa(T,Y,$),bt.updateMultisampleRenderTarget(_t),bt.updateRenderTargetMipmap(_t),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let ue=0,Oe=k.length;ue<Oe;ue++){let Pe=k[ue],{object:Ce,geometry:an,material:Ft,group:mn}=Pe;if(Ft.side===We&&Ce.layers.test($.layers)){let be=Ft.side;Ft.side=tn,Ft.needsUpdate=!0,Ku(Ce,Y,$,an,Ft,mn),Ft.side=be,Ft.needsUpdate=!0,Bt=!0}}Bt===!0&&(bt.updateMultisampleRenderTarget(_t),bt.updateRenderTargetMipmap(_t))}A.setRenderTarget(yt,At,Wt),A.setClearColor(K,ht),pe!==void 0&&($.viewport=pe),A.toneMapping=te}function Wa(T,k,Y){let $=k.isScene===!0?k.overrideMaterial:null;for(let q=0,_t=T.length;q<_t;q++){let Ut=T[q],{object:yt,geometry:At,group:Wt}=Ut,te=Ut.material;te.allowOverride===!0&&$!==null&&(te=$),yt.layers.test(Y.layers)&&Ku(yt,k,Y,At,te,Wt)}}function Ku(T,k,Y,$,q,_t){P!==null&&q.isNodeMaterial&&P.setObject(T,q),T.onBeforeRender(A,k,Y,$,q,_t),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(A,k,Y,$,T,_t),q.transparent===!0&&q.side===We&&q.forceSinglePass===!1?(q.side=tn,q.needsUpdate=!0,A.renderBufferDirect(Y,k,$,q,T,_t),q.side=is,q.needsUpdate=!0,A.renderBufferDirect(Y,k,$,q,T,_t),q.side=We):A.renderBufferDirect(Y,k,$,q,T,_t),T.onAfterRender(A,k,Y,$,q,_t)}function Ju(T){let k=0;for(let Y of T)Y.texture!==null&&k++;return k}function Dr(T,k,Y){k.isScene!==!0&&(k=$t);let $=It.get(T),q=M.state.lights,_t=M.state.shadowsArray,Ut=q.state.version,yt=et.getParameters(T,q.state,_t,k,Y,M.state.lightProbeGridArray),At=et.getProgramCacheKey(yt),Wt=$.programs;$.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;let te=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;$.envMap=R.get(T.envMap||$.environment,te),$.envMapRotation=$.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Wt===void 0&&(T.addEventListener("dispose",ce),Wt=new Map,$.programs=Wt,$.programVariants=new Map);let pe=Wt.get(At);if(pe!==void 0){if($.currentProgram===pe&&$.lightsStateVersion===Ut)return Qu(T,yt),pe}else yt.uniforms=et.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,Y,yt),T.onBeforeCompile(yt,A),pe=et.acquireProgram(yt,At),Wt.set(At,pe),$.uniforms=yt.uniforms;let Bt=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=Q.uniform),Qu(T,yt),$.needsLights=ym(T),$.lightsStateVersion=Ut,$.needsLights&&(Bt.ambientLightColor.value=q.state.ambient,Bt.sunLights.value=q.state.sun,Bt.sunLightShadows.value=q.state.sunShadow,Bt.directionalLights.value=q.state.directional,Bt.directionalLightShadows.value=q.state.directionalShadow,Bt.spotLights.value=q.state.spot,Bt.spotLightShadows.value=q.state.spotShadow,Bt.rectAreaLights.value=q.state.rectArea,Bt.ltc_1.value=q.state.rectAreaLTC1,Bt.ltc_2.value=q.state.rectAreaLTC2,Bt.pointLights.value=q.state.point,Bt.pointLightShadows.value=q.state.pointShadow,Bt.hemisphereLights.value=q.state.hemi,Bt.sunShadowMatrix.value=q.state.sunShadowMatrix,Bt.sunShadowCascade.value=q.state.sunShadowCascade,Bt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Bt.spotLightMatrix.value=q.state.spotLightMatrix,Bt.spotLightMap.value=q.state.spotLightMap,Bt.pointShadowMatrix.value=q.state.pointShadowMatrix),$.numLightProbeGrids=Ju(M.state.lightProbeGridArray),$.currentProgram=pe,$.uniformsList=null,pe}function vm(T,k,Y,$,q){let _t=It.get(T),Ut=_t.currentProgram.id+","+$+","+q,yt=_t.programVariants.get(Ut);return yt===void 0?(yt=Dr(T,k,Y),_t.programVariants.set(Ut,yt)):(_t.currentProgram=yt,_t.uniformsList=null,_t.outputColorSpace=$,_t.toneMapping=q),yt}function ju(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=vr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Qu(T,k){let Y=It.get(T);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function xm(T,k,Y,$,q){k.isScene!==!0&&(k=$t),bt.resetTextureUnits();let _t=k.fog,Ut=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,yt=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:me.workingColorSpace,At=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Wt=R.get($.envMap||Ut,At),te=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pe=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Bt=!!Y.morphAttributes.position,ue=!!Y.morphAttributes.normal,Oe=!!Y.morphAttributes.color,Pe=_i;$.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Pe=A.toneMapping);let Ce=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,an=Ce!==void 0?Ce.length:0,Ft=It.get($),mn=M.state.lights;if(st===!0&&(pt===!0||T!==Z)){let Le=T===Z&&$.id===W;Q.setState($,T,Le)}let be=!1,gs=!1;$.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==mn.state.version||q.isBatchedMesh&&Ft.batching===!1||!q.isBatchedMesh&&Ft.batching===!0||q.isBatchedMesh&&Ft.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ft.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ft.instancing===!1||!q.isInstancedMesh&&Ft.instancing===!0||q.isSkinnedMesh&&Ft.skinning===!1||!q.isSkinnedMesh&&Ft.skinning===!0||q.isInstancedMesh&&Ft.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ft.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ft.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ft.instancingMorph===!1&&q.morphTexture!==null||Ft.envMap!==Wt||$.fog===!0&&Ft.fog!==_t||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==Q.numPlanes||Ft.numIntersection!==Q.numIntersection)||Ft.vertexAlphas!==te||Ft.vertexTangents!==pe||Ft.morphTargets!==Bt||Ft.morphNormals!==ue||Ft.morphColors!==Oe||Ft.morphTargetsCount!==an||Ft.numLightProbeGrids!==Ju(M.state.lightProbeGridArray)?be=!0:(Ft.outputColorSpace!==yt||Ft.toneMapping!==Pe)&&(gs=!0):(be=!0,Ft.__version=$.version);let on=Ft.currentProgram;(be===!0||gs===!0)&&(on=gs===!0?vm($,k,q,yt,Pe):Dr($,k,q),P&&$.isNodeMaterial&&P.onUpdateProgram($,on,Ft));let $a=!1,Wi=!1,vs=!1,_e=on.getUniforms(),Ye=Ft.uniforms;if(rt.useProgram(on.program)&&($a=!0,Wi=!0,vs=!0),$.id!==W&&(W=$.id,Wi=!0),$a||Z!==T){rt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_e.setValue(D,"projectionMatrix",T.projectionMatrix),_e.setValue(D,"viewMatrix",T.matrixWorldInverse);let Ge=_e.map.cameraPosition;Ge!==void 0&&Ge.setValue(D,Ot.setFromMatrixPosition(T.matrixWorld)),Jt.logarithmicDepthBuffer&&_e.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&_e.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,Wi=!0,vs=!0)}if(Ft.needsLights&&(mn.state.sunShadowMap.length>0&&_e.setValue(D,"sunShadowMap",mn.state.sunShadowMap,bt),mn.state.directionalShadowMap.length>0&&_e.setValue(D,"directionalShadowMap",mn.state.directionalShadowMap,bt),mn.state.spotShadowMap.length>0&&_e.setValue(D,"spotShadowMap",mn.state.spotShadowMap,bt),mn.state.pointShadowMap.length>0&&_e.setValue(D,"pointShadowMap",mn.state.pointShadowMap,bt)),q.isSkinnedMesh){_e.setOptional(D,q,"bindMatrix"),_e.setOptional(D,q,"bindMatrixInverse");let Le=q.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),_e.setValue(D,"boneTexture",Le.boneTexture,bt))}q.isBatchedMesh&&(_e.setOptional(D,q,"batchingTexture"),_e.setValue(D,"batchingTexture",q._matricesTexture,bt),_e.setOptional(D,q,"batchingIdTexture"),_e.setValue(D,"batchingIdTexture",q._indirectTexture,bt),_e.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&_e.setValue(D,"batchingColorTexture",q._colorsTexture,bt));let Xn=Y.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&F.update(q,Y,on),(Wi||Ft.receiveShadow!==q.receiveShadow)&&(Ft.receiveShadow=q.receiveShadow,_e.setValue(D,"receiveShadow",q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(Ye.envMapIntensity.value=k.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=Y_()),Wi){if(_e.setValue(D,"toneMappingExposure",A.toneMappingExposure),Ft.needsLights&&_m(Ye,vs),_t&&$.fog===!0&&mt.refreshFogUniforms(Ye,_t),mt.refreshMaterialUniforms(Ye,$,ft,Ct,M.state.transmissionRenderTarget[T.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Le=S,Ge=0;for(let hi of M.state.lightProbeGridArray)hi.texture!==null&&(Le.textures[Ge]=hi.texture,Le.min[Ge]=hi.boundingBox.min,Le.max[Ge]=hi.boundingBox.max,Le.resolution[Ge]=hi.resolution,Le.intensity[Ge]=hi.intensity,Ge++);for(let hi in Le)Le[hi].length=Ge;Ye.probesSH.value=Le.textures,Ye.probesMin.value=Le.min,Ye.probesMax.value=Le.max,Ye.probesResolution.value=Le.resolution,Ye.probesIntensity.value=Le.intensity}vr.upload(D,ju(Ft),Ye,bt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(vr.upload(D,ju(Ft),Ye,bt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&_e.setValue(D,"center",q.center),_e.setValue(D,"modelViewMatrix",q.modelViewMatrix),_e.setValue(D,"normalMatrix",q.normalMatrix),_e.setValue(D,"modelMatrix",q.matrixWorld),$.uniformsGroups!==void 0){let Le=$.uniformsGroups;for(let Ge=0,hi=Le.length;Ge<hi;Ge++){let ef=Le[Ge];wt.update(ef,on),wt.bind(ef,on)}}return on}function _m(T,k){T.ambientLightColor.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function ym(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(T,k,Y){let $=It.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),It.get(T.texture).__webglTexture=k,It.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let Y=It.get(T);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,Y=0){X=T,z=k,O=Y;let $=null,q=!1,_t=!1;if(T){let yt=It.get(T);if(yt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(D.FRAMEBUFFER,yt.__webglFramebuffer),ct.copy(T.viewport),ut.copy(T.scissor),zt=T.scissorTest,rt.viewport(ct),rt.scissor(ut),rt.setScissorTest(zt),W=-1;return}else if(yt.__webglFramebuffer===void 0)bt.setupRenderTarget(T);else if(yt.__hasExternalTextures)bt.rebindTextures(T,It.get(T.texture).__webglTexture,It.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let te=T.depthTexture;if(yt.__boundDepthTexture!==te){if(te!==null&&It.has(te)&&(T.width!==te.image.width||T.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(T)}}let At=T.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(_t=!0);let Wt=It.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Wt[k])?$=Wt[k][Y]:$=Wt[k],q=!0):T.samples>0&&bt.useMultisampledRTT(T)===!1?$=It.get(T).__webglMultisampledFramebuffer:Array.isArray(Wt)?$=Wt[Y]:$=Wt,ct.copy(T.viewport),ut.copy(T.scissor),zt=T.scissorTest}else ct.copy(Nt).multiplyScalar(ft).round(),ut.copy(ae).multiplyScalar(ft).round(),zt=oe;if(Y!==0&&($=L),rt.bindFramebuffer(D.FRAMEBUFFER,$)&&rt.drawBuffers(T,$),rt.viewport(ct),rt.scissor(ut),rt.setScissorTest(zt),q){let yt=It.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,yt.__webglTexture,Y)}else if(_t){let yt=k;for(let At=0;At<T.textures.length;At++){let Wt=It.get(T.textures[At]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+At,Wt.__webglTexture,Y,yt)}}else if(T!==null&&Y!==0){let yt=It.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,yt.__webglTexture,Y)}W=-1};function tf(T){let k=It.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Jt.textureFormatReadable(T.format),k.__typeReadable=Jt.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,Y,$,q,_t,Ut,yt=0){if(!(T&&T.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(At=At[Ut]),Array.isArray(At)&&(At=At[0]),At){let Wt=rt.getBoundFramebuffer(D.READ_FRAMEBUFFER);rt.bindFramebuffer(D.READ_FRAMEBUFFER,At);try{let te=T.textures[yt],pe=te.format,Bt=te.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+yt);let ue=tf(te);if(ue.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-$&&Y>=0&&Y<=T.height-q&&D.readPixels(k,Y,$,q,dt.convert(pe),dt.convert(Bt),_t)}finally{rt.bindFramebuffer(D.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(T,k,Y,$,q,_t,Ut,yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ut!==void 0&&(At=At[Ut]),Array.isArray(At)&&(At=At[0]),At)if(k>=0&&k<=T.width-$&&Y>=0&&Y<=T.height-q){let Wt=rt.getBoundFramebuffer(D.READ_FRAMEBUFFER);rt.bindFramebuffer(D.READ_FRAMEBUFFER,At);let te=T.textures[yt],pe=te.format,Bt=te.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+yt);let ue=tf(te);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Oe),D.bufferData(D.PIXEL_PACK_BUFFER,_t.byteLength,D.STREAM_READ),D.readPixels(k,Y,$,q,dt.convert(pe),dt.convert(Bt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(D.READ_FRAMEBUFFER,Wt);let Pe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Md(D,Pe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Oe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_t),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Oe),D.deleteSync(Pe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,Y=0){let $=Math.pow(2,-Y),q=Math.floor(T.image.width*$),_t=Math.floor(T.image.height*$),Ut=k!==null?k.x:0,yt=k!==null?k.y:0;bt.setTexture2D(T,0),rt.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Ut,yt,q,_t),rt.unbindTexture()},this.copyTextureToTexture=function(T,k,Y=null,$=null,q=0,_t=0){let Ut,yt,At,Wt,te,pe,Bt,ue,Oe,Pe=T.isCompressedTexture?T.mipmaps[_t]:T.image;if(Y!==null)Ut=Y.max.x-Y.min.x,yt=Y.max.y-Y.min.y,At=Y.isBox3?Y.max.z-Y.min.z:1,Wt=Y.min.x,te=Y.min.y,pe=Y.isBox3?Y.min.z:0;else{let _e=Math.pow(2,-q);Ut=Math.floor(T.width*_e),yt=Math.floor(T.height*_e),T.isDataArrayTexture?At=Pe.depth:T.isData3DTexture?At=Math.floor(Pe.depth*_e):At=1,Wt=0,te=0,pe=0}$!==null?(Bt=$.x,ue=$.y,Oe=$.z):(Bt=0,ue=0,Oe=0);let Ce=dt.convert(k.format),an=dt.convert(k.type),Ft;k.isData3DTexture?(bt.setTexture3D(k,0),Ft=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(bt.setTexture2DArray(k,0),Ft=D.TEXTURE_2D_ARRAY):(bt.setTexture2D(k,0),Ft=D.TEXTURE_2D),rt.activeTexture(D.TEXTURE0),rt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),rt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),rt.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let mn=rt.getParameter(D.UNPACK_ROW_LENGTH),be=rt.getParameter(D.UNPACK_IMAGE_HEIGHT),gs=rt.getParameter(D.UNPACK_SKIP_PIXELS),on=rt.getParameter(D.UNPACK_SKIP_ROWS),$a=rt.getParameter(D.UNPACK_SKIP_IMAGES);rt.pixelStorei(D.UNPACK_ROW_LENGTH,Pe.width),rt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pe.height),rt.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),rt.pixelStorei(D.UNPACK_SKIP_ROWS,te),rt.pixelStorei(D.UNPACK_SKIP_IMAGES,pe);let Wi=T.isDataArrayTexture||T.isData3DTexture,vs=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let _e=It.get(T),Ye=It.get(k),Xn=It.get(_e.__renderTarget),Le=It.get(Ye.__renderTarget);rt.bindFramebuffer(D.READ_FRAMEBUFFER,Xn.__webglFramebuffer),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ge=0;Ge<At;Ge++)Wi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.get(T).__webglTexture,q,pe+Ge),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.get(k).__webglTexture,_t,Oe+Ge)),D.blitFramebuffer(Wt,te,Wt+Ut,te+yt,Bt,ue,Bt+Ut,ue+yt,D.DEPTH_BUFFER_BIT,D.NEAREST);rt.bindFramebuffer(D.READ_FRAMEBUFFER,null),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||It.has(T)){let _e=It.get(T),Ye=It.get(k);rt.bindFramebuffer(D.READ_FRAMEBUFFER,B),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let Xn=0;Xn<At;Xn++)Wi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_e.__webglTexture,q,pe+Xn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_e.__webglTexture,q),vs?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.__webglTexture,_t,Oe+Xn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ye.__webglTexture,_t),q!==0?D.blitFramebuffer(Wt,te,Wt+Ut,te+yt,Bt,ue,Bt+Ut,ue+yt,D.COLOR_BUFFER_BIT,D.NEAREST):vs?D.copyTexSubImage3D(Ft,_t,Bt,ue,Oe+Xn,Wt,te,Ut,yt):D.copyTexSubImage2D(Ft,_t,Bt,ue,Wt,te,Ut,yt);rt.bindFramebuffer(D.READ_FRAMEBUFFER,null),rt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else vs?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ft,_t,Bt,ue,Oe,Ut,yt,At,Ce,an,Pe.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(Ft,_t,Bt,ue,Oe,Pe.width,Pe.height,At,Ce,Pe.data):D.texSubImage3D(Ft,_t,Bt,ue,Oe,Ut,yt,At,Ce,an,Pe):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,_t,Bt,ue,Ut,yt,Ce,an,Pe.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,_t,Bt,ue,Pe.width,Pe.height,Ce,Pe.data):D.texSubImage2D(D.TEXTURE_2D,_t,Bt,ue,Ut,yt,Ce,an,Pe);rt.pixelStorei(D.UNPACK_ROW_LENGTH,mn),rt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,be),rt.pixelStorei(D.UNPACK_SKIP_PIXELS,gs),rt.pixelStorei(D.UNPACK_SKIP_ROWS,on),rt.pixelStorei(D.UNPACK_SKIP_IMAGES,$a),_t===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&D.generateMipmap(Ft),rt.unbindTexture()},this.initRenderTarget=function(T){It.get(T).__webglFramebuffer===void 0&&bt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?bt.setTextureCube(T,0):T.isData3DTexture?bt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?bt.setTexture2DArray(T,0):bt.setTexture2D(T,0),rt.unbindTexture()},this.resetState=function(){z=0,O=0,X=null,rt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Fn=Uint8Array,yr=Uint16Array,Z_=Int32Array,lp=new Fn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),cp=new Fn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),K_=new Fn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),hp=function(i,t){for(var e=new yr(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Z_(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},up=hp(lp,2),fp=up.b,J_=up.r;fp[28]=258,J_[258]=28;var dp=hp(cp,0),j_=dp.b,NS=dp.r,hu=new yr(32768);for(Se=0;Se<32768;++Se)Oi=(Se&43690)>>1|(Se&21845)<<1,Oi=(Oi&52428)>>2|(Oi&13107)<<2,Oi=(Oi&61680)>>4|(Oi&3855)<<4,hu[Se]=((Oi&65280)>>8|(Oi&255)<<8)>>1;var Oi,Se,Ca=(function(i,t,e){for(var n=i.length,s=0,r=new yr(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new yr(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new yr(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],f=t-i[s],u=a[i[s]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)o[hu[u]>>l]=c}else for(o=new yr(n),s=0;s<n;++s)i[s]&&(o[s]=hu[a[i[s]-1]++]>>15-i[s]);return o}),Pa=new Fn(288);for(Se=0;Se<144;++Se)Pa[Se]=8;var Se;for(Se=144;Se<256;++Se)Pa[Se]=9;var Se;for(Se=256;Se<280;++Se)Pa[Se]=7;var Se;for(Se=280;Se<288;++Se)Pa[Se]=8;var Se,pp=new Fn(32);for(Se=0;Se<32;++Se)pp[Se]=5;var Se;var Q_=Ca(Pa,9,1);var ty=Ca(pp,5,1),lu=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},ni=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},cu=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},ey=function(i){return(i+7)/8|0},ny=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Fn(i.subarray(t,e))};var iy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ii=function(i,t,e){var n=new Error(t||iy[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ii),!e)throw n;return n},sy=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,f=t.f||0,u=t.p||0,h=t.b||0,d=t.l,p=t.d,x=t.m,g=t.n;if(!s||f&&!d)return o?new Fn(0):e.subarray(0,t.b||0);o&&(e=new Fn(s*3));var m=function(Nt){var ae=e.length;if(Nt>ae){var oe=new Fn(Math.max(ae*2,Nt));oe.set(e),e=oe}};do{if(!d){f=ni(i,u,1);var _=ni(i,u+1,3);if(u+=3,_)if(_==1)d=Q_,p=ty,x=9,g=5;else if(_==2){var M=ni(i,u,31)+257,v=ni(i,u+10,15)+4,y=M+ni(i,u+5,31)+1;u+=14;for(var C=new Fn(y),A=new Fn(19),N=0;N<v;++N)A[K_[N]]=ni(i,u+N*3,7);u+=v*3;for(var P=lu(A),L=(1<<P)-1,B=Ca(A,P,1),N=0;N<y;){var H=B[ni(i,u,L)];u+=H&15;var b=H>>4;if(b<16)C[N++]=b;else{var z=0,O=0;for(b==16?(O=3+ni(i,u,3),u+=2,z=C[N-1]):b==17?(O=3+ni(i,u,7),u+=3):b==18&&(O=11+ni(i,u,127),u+=7);O--;)C[N++]=z}}var X=C.subarray(0,M),W=C.subarray(M);x=lu(X),g=lu(W),d=Ca(X,x,1),p=Ca(W,g,1)}else ii(1);else{var b=ey(u)+4,S=i[b-4]|i[b-3]<<8,E=b+S;if(E>s){l&&ii(0);break}c&&m(h+S),e.set(i.subarray(b,Math.min(E,b+e.length-h)),h),t.b=h+=S,t.p=u=E*8,t.f=f;continue}if(u>a){l&&ii(0);break}}c&&m(h+131072);for(var Z=(1<<x)-1,ct=(1<<g)-1,ut=u;;ut=u){var z=d[cu(i,u)&Z],zt=z>>4;if(u+=z&15,u>a){l&&ii(0);break}if(z||ii(2),zt<256)e[h++]=zt;else if(zt==256){ut=u,d=null;break}else{var K=zt-254;if(zt>264){var N=zt-257,ht=lp[N];K=ni(i,u,(1<<ht)-1)+fp[N],u+=ht}var St=p[cu(i,u)&ct],Ct=St>>4;St||ii(3),u+=St&15;var W=j_[Ct];if(Ct>3){var ht=cp[Ct];W+=cu(i,u)&(1<<ht)-1,u+=ht}if(u>a){l&&ii(0);break}c&&m(h+131072);var ft=h+K;if(h<W){var Vt=r-W,Me=Math.min(W,ft);for(Vt+h<0&&ii(3);h<Me;++h)e[h]=n[Vt+h]}for(;h<ft;++h)e[h]=e[h-W]}}t.l=d,t.p=ut,t.b=h,t.f=f,d&&(f=1,t.m=x,t.d=p,t.n=g)}while(!f&&(c||h<e.length));return h!=e.length&&o?ny(e,0,h):e.subarray(0,h)};var ry=new Fn(0);var ay=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ii(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},oy=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0};function mp(i,t){var e=ay(i),n=i.length-e-8,s=oy(i);return(n<0||s>n*1032)&&ii(6,"invalid gzip data"),sy(i.subarray(e,-8),{i:2},t&&t.out||new Fn(s),t&&t.dictionary)}var ly=typeof TextDecoder<"u"&&new TextDecoder,cy=0;try{ly.decode(ry,{stream:!0}),cy=1}catch{}var hy={uint8:Uint8Array,int8:Int8Array,uint16:Uint16Array,int16:Int16Array},vp=39.9,ac=820,xp=320;function _p(i){let t=mp(new Uint8Array(i)),e=new DataView(t.buffer,t.byteOffset),n=e.getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,4+n))),r=4+n,a={};for(let o in s){let[l,c,f,u]=s[o],h=c[0],d=c[1]||1,p=hy[l],x=p.BYTES_PER_ELEMENT,g=t.subarray(r,r+u),m=new p(h*d),_=new p(h*d);if(r+=u,x===1)new Uint8Array(m.buffer).set(g);else{let b=h*d,S=new Uint16Array(m.buffer);for(let E=0;E<b;E++)S[E]=g[E]|g[b+E]<<8}for(let b=0;b<d;b++){let S=0;for(let E=0;E<h;E++){let M=m[b*h+E];f?(S=S+M|0,_[E*d+b]=S):_[E*d+b]=M}}a[o]=_}return a}var Ia=329,gp=129,rc=class{constructor(t){let e=this.h=new Float32Array(t.length);for(let n=0;n<e.length;n++)e[n]=t[n]/100}at(t,e){let n=(t+ac)/5,s=(e+xp)/5;n=n<0?0:n>Ia-1.001?Ia-1.001:n,s=s<0?0:s>gp-1.001?gp-1.001:s;let r=n|0,a=s|0,o=n-r,l=s-a,c=this.h,f=a*Ia+r;return(c[f]*(1-o)+c[f+1]*o)*(1-l)+(c[f+Ia]*(1-o)+c[f+Ia+1]*o)*l}n(t,e,n){let r=(this.at(t+4,e)-this.at(t-4,e))/8,a=(this.at(t,e+4)-this.at(t,e-4))/8,o=1/Math.hypot(r,1,a);return n[0]=-r*o,n[1]=o,n[2]=-a*o,n}},Ke=i=>i/vp-ac,en=i=>i/vp-xp;function Si(i,t,e){let n=!1;for(let s=0,r=i.length/2,a=r-1;s<r;a=s++){let o=i[2*s],l=i[2*s+1],c=i[2*a],f=i[2*a+1];l>e!=f>e&&t<(c-o)*(e-l)/(f-l)+o&&(n=!n)}return n}var Xe=Math.PI/180,uy=31.8557,fy=35.8427;function wi(i,t,e,n){let s=Date.UTC(i,t-1,e)/864e5+24405875e-1+(n-3)/24,r=(s-2451545)/36525,a=(280.46646+r*(36000.76983+3032e-7*r))%360,o=(357.52911+r*(35999.05029-1537e-7*r))*Xe,l=.016708634-r*(42037e-9+1267e-10*r),c=Math.sin(o)*(1.914602-r*(.004817+14e-6*r))+Math.sin(2*o)*(.019993-101e-6*r)+Math.sin(3*o)*289e-6,f=(125.04-1934.136*r)*Xe,u=(a+c-.00569-.00478*Math.sin(f))*Xe,h=(23+(26+(21.448-r*(46.815+r*(59e-5-r*.001813)))/60)/60+.00256*Math.cos(f))*Xe,d=Math.asin(Math.sin(h)*Math.sin(u)),p=Math.tan(h/2)**2,x=a*Xe,g=4/Xe*(p*Math.sin(2*x)-2*l*Math.sin(o)+4*l*p*Math.sin(o)*Math.cos(2*x)-.5*p*p*Math.sin(4*x)-1.25*l*l*Math.sin(2*o)),m=(((n*60+g+4*fy-180)%1440+1440)%1440/4-180)*Xe,_=uy*Xe,b=Math.asin(Math.sin(_)*Math.sin(d)+Math.cos(_)*Math.cos(d)*Math.cos(m));return{az:(Math.atan2(-Math.sin(m)*Math.cos(d),(Math.sin(d)-Math.sin(b)*Math.sin(_))/Math.cos(_))/Xe+360)%360,alt:b/Xe}}function La(i,t,e,n=-.833){let s=(r,a)=>{let o=wi(i,t,e,a).alt>n;for(let l=0;l<30;l++){let c=(r+a)/2;wi(i,t,e,c).alt>n===o?a=c:r=c}return(r+a)/2};return[s(2,12.5),s(12.5,23)]}function as(i,t,e=[0,0,0]){let n=Math.cos(t*Xe);return e[0]=n*Math.cos((i-124.4)*Xe),e[1]=Math.sin(t*Xe),e[2]=n*Math.cos((i-214.4)*Xe),e}var yp=(i,t)=>{let e=i*Math.sin(124.4*Xe)+t*Math.sin(214.4*Xe),n=i*Math.cos(124.4*Xe)+t*Math.cos(214.4*Xe);return(Math.atan2(e,n)/Xe+360)%360},uu=()=>{let i=new Date(Date.now()+108e5);return{y:i.getUTCFullYear(),m:i.getUTCMonth()+1,d:i.getUTCDate(),h:i.getUTCHours()+i.getUTCMinutes()/60}};var Da=G,Vn=i=>new ne(i),re=i=>({value:i}),se={uTime:re(0),uNight:re(0),uShade:re(null),uPlot:re(null),uCol:re([]),uTint:re(.8),uWin:re(0),uLamp:re(0),uGrow:re(1),uCloud:re(1),uAz:re(new Ht(1,0)),uSky:re(Vn("#cfe3ee")),uLab:re(1),uArea:re(0),uFar:re(0),uWalk:re(0),uBlink:re(0),uCam:re(new Da),uFogC:re(Vn("#dfe8ea")),uFogK:re(0),uCut:re(0),uVS:re(new ne(.9,.82,.68))},dy=`
uniform float uTime,uNight,uTint,uWin,uLamp,uCloud,uFar,uWalk,uBlink,uFogK,uCut;uniform sampler2D uShade,uPlot;uniform vec3 uSky,uCam,uFogC,uVS;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec2 suv(vec2 p){return clamp((p+vec2(820.,320.))/vec2(1640.,640.),.002,.998);}
float aoAt(vec2 p){return texture2D(uShade,suv(p)*vec2(1.,.6667)).r;}
float lampAt(vec2 p){return texture2D(uShade,suv(p)*vec2(.5,.3333)+vec2(0.,.6667)).r;}
float cloudAt(vec2 p){float c=vn(p*.0031+vec2(uTime*.012,uTime*.004))*.65+vn(p*.0093+vec2(uTime*.02,0.))*.35;return 1.-uCloud*.34*smoothstep(.52,.74,c);}
vec3 fogIt(vec3 c,vec3 w){if(uFogK<=0.)return c;float d=distance(w,uCam);return mix(c,uFogC,uFogK*(1.-exp(-d*d*5.2e-7)));}
`,py=`#include <aomap_fragment>
 {float ao_=ao0;reflectedLight.indirectDiffuse*=ao_;reflectedLight.directDiffuse*=mix(1.,ao_,.22)*cloudAt(vW.xz);}`;function si(i,t){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,se),t.u&&Object.assign(e.uniforms,t.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+(t.vp||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(t.vn||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vb||"")+`
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;
`+dy+(t.fp||"")).replace("#include <color_fragment>",`float ao0=1.;
`+(t.fc||"")).replace("#include <emissivemap_fragment>",t.fe||"").replace("#include <aomap_fragment>",py).replace("#include <opaque_fragment>",`outgoingLight=fogIt(outgoingLight,vW);
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>t.key,i}var my=["asph","side","track","plot","line","garden","patio","pool","isl","svc","tan","terr","grove","plough","red","pave","scrub","cream","orch","scrubtan","crop","grovered","yard","redsoil","pitch","sand","basin","lawn","path"],gy={asph:"#979a97",side:"#e8e3d7",track:"#e6d5b4",plot:"#dfcfac",line:"#f7f0df",garden:"#97b06f",patio:"#ece4d5",pool:"#46b7ca",isl:"#86ab64",svc:"#bdbb8e",tan:"#d6b98b",terr:"#ccb28c",grove:"#c69c76",plough:"#d1ab7d",red:"#c48a65",pave:"#ece5d8",scrub:"#a3ab84",cream:"#ecdcbe",orch:"#d2ab80",scrubtan:"#c3b78b",crop:"#88b066",grovered:"#b98162",yard:"#d6d1c5",redsoil:"#ba7a5c",pitch:"#469c60",sand:"#efdab0",basin:"#66bba6",lawn:"#8bb36d",path:"#ece5d8"},oc=[[-18,"#9db4ff",0,"#2a3d63","#1a2430",1.5,"#22365a","#0b1526","#152132",1],[-7,"#9db4ff",0,"#44598a","#2a3344",1.8,"#4c6194","#1b2d50","#22334f",1],[-3.6,"#ff9a5e",0,"#7f8ec4","#565468",1.95,"#c08c97","#405f92","#4d6493",1],[-1.2,"#ff9a5e",0,"#959fca","#756763",2,"#f0a988","#5a7bab","#8a93b5",1],[1.2,"#ff9450",3,"#a3b2d6","#8f7c6c",1.8,"#fac79f","#7ba0c8","#d8b9a6",1],[8,"#ffbd80",3.9,"#b3c8e4","#a08c74",1.75,"#fadcb8","#8fb9d6","#e6d6c1",1],[22,"#ffdfb2",4.1,"#c3d8ea","#ab9a80",1.8,"#eef0e8","#9cc7e2","#e9e8dd",1],[45,"#fff0d6",4.1,"#cbdeed","#b3a284",1.6,"#eaf1f1","#9fcae5","#e8ece4",1],[90,"#fff5e4",4,"#d0e1ee","#b6a689",1.5,"#eaf1f1","#9fcae5","#e9ede5",1]].map(i=>i.map((t,e)=>typeof t=="string"?Vn(t):t)),VS=Vn("#000");function vy(i){let t=0;for(;t<oc.length-2&&i>oc[t+1][0];)t++;let e=oc[t],n=oc[t+1],s=Math.min(1,Math.max(0,(i-e[0])/(n[0]-e[0])));return e.map((r,a)=>typeof r=="number"?r+(n[a]-r)*s:r.clone().lerp(n[a],s))}var fu=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},lc=class{constructor(t,{hi:e=!0,ar:n=1}={}){this.hi=e;let s=this.r=new nc({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1});s.outputColorSpace=vn,s.toneMapping=ga,s.shadowMap.enabled=!0,s.shadowMap.type=Es,s.shadowMap.autoUpdate=!1,s.info.autoReset=!1,this.scene=new Yr,this.cam=new je(30,n,1,9e3);let r=this.sun=new pa("#fff",3);r.castShadow=!0,r.shadow.mapSize.setScalar(e?4096:2048),r.shadow.radius=1.6,this.scene.add(r,r.target),this.hemi=new ua("#fff","#888",1.4),this.scene.add(this.hemi),this.sdir=new Da(0,1,0),this.shadow={x:0,z:0,s:0},this.dirtyShadow=!0}async load(t,e,n=""){let[s,r]=await Promise.all([fetch(t+"model.bin"+n).then(a=>a.arrayBuffer()),new ca().loadAsync(t+"shade.webp"+n)]);return r.flipY=!1,r.colorSpace=Un,r.minFilter=Ze,r.generateMipmaps=!1,se.uShade.value=r,this.meta=e,this.b=_p(s),this.g=new rc(this.b.hg),this.build(),this}build(){let t=this.b;se.uCol.value=my.map(s=>Vn(gy[s]));let e=this.meta.n;this.pd=new Uint8Array(e*4);let n=new Ki(this.pd,e,1,Tn);n.needsUpdate=!0,se.uPlot.value=n,this.pt=n,this.sky(),this.table(),this.ground(),this.slab(),this.tiles(),this.houses(),this.trees(),this.lamps(),this.cars(),this.labels(),this.farLand(),this.pickSetup()}sky(){let t=this.skyM=new Ve({side:tn,depthWrite:!1,uniforms:{uT:re(Vn("#9cc6e0")),uH:re(Vn("#e2ebec")),uG:re(Vn("#e2e5df")),uS:re(new Da(0,1,0)),uSC:re(Vn("#fff")),uN:re(0),uTime:se.uTime,uR:this.res=re(new Ht(1,1))},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform vec3 uT,uH,uG,uS,uSC;uniform float uN,uTime;uniform vec2 uR;
      float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      void main(){vec3 v=normalize(d);float y=v.y;vec3 c=y>0.?mix(uH,uT,pow(min(y*1.7,1.),.62)):mix(uH,uG*mix(1.10,.86,smoothstep(.05,.85,length((gl_FragCoord.xy-.5*uR)/max(uR.x,uR.y))*1.25)),smoothstep(0.,.10,-y));   // a soft pool of light under the model
       float s=max(dot(v,uS),0.);float low=1.-smoothstep(.05,.5,uS.y);c+=uSC*(pow(s,6.)*.22*low+pow(s,48.)*.35+smoothstep(.99955,.9998,s)*3.)*(1.-uN)*step(-.02,y);
       if(uN>.02&&y>0.){vec3 q=floor(v*170.);float r=h(q);float st=smoothstep(.9965,1.,r)*smoothstep(.02,.3,y);vec3 f=fract(v*170.)-.5;c+=vec3(.9,.95,1.)*st*uN*smoothstep(.25,.0,dot(f,f))*(.7+.3*sin(uTime*2.+r*900.));}
       gl_FragColor=vec4(c,1.);
       #include <colorspace_fragment>
       gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/160.;   // fine grain, so wide screens show no rings
      }`}),e=new ye(new aa(4e3,48,24),t);e.frustumCulled=!1,e.renderOrder=-10,this.scene.add(e),this.skyMesh=e}ground(){let t=this.b,e=t.gc.length,n=new Float32Array(e*3),s=new Float32Array(e*3),r=[0,0,0];for(let c=0;c<e;c++){let f=Ke(t.gx[2*c]),u=en(t.gx[2*c+1]);n[3*c]=f,n[3*c+1]=this.g.at(f,u),n[3*c+2]=u,this.g.n(f,u,r),s.set(r,3*c)}let a=new Re;a.setAttribute("position",new Ie(n,3)),a.setAttribute("normal",new Ie(s,3)),a.setAttribute("aC",new Ie(t.gc,1)),a.setAttribute("aP",new Ie(t.gp,1)),a.setIndex(new Ie(t.gi,1)),this.gpos=n;let o=si(new xn,{key:"ground",vp:"attribute float aC,aP;flat varying float vC,vP;",vb:"vC=aC;vP=aP;",fp:"flat varying float vC,vP;uniform vec3 uCol[29];",fc:`int c=int(vC+.5);vec3 k=uCol[c];vec2 p=vW.xz;float a=vn(p*.031),b2=vn(p*.17),d2=vn(p*.9),px=length(fwidth(p));float fine=1.-smoothstep(.25,1.6,px);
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
     diffuseColor.rgb=k;ao0=aoAt(p);`,fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.55,1.0,.55);if(c==7)totalEmissiveRadiance+=vec3(.05,.42,.5)*uNight*1.3;if(st.r>.2){vec3 gl=st.r>.7?vec3(.05,.95,.48):vec3(.35,.45,.62);totalEmissiveRadiance+=gl*st.g*(c==4?.9:.12)*(.25+uNight);}}"}),l=this.groundM=new ye(a,o);l.receiveShadow=!0,l.castShadow=!0,this.scene.add(l)}slab(){let t=this.b.bd,e=t.length/2,n=this.BOT=-20,s=[],r=[],a=[],o=[];for(let h=0;h<=e;h++){let d=h%e,p=(d+1)%e,x=(d+e-1)%e,g=Ke(t[2*d]),m=en(t[2*d+1]),_=Ke(t[2*p])-Ke(t[2*x]),b=en(t[2*p+1])-en(t[2*x+1]),S=Math.hypot(_,b),E=this.g.at(g,m);for(let M of[E,n])s.push(g,M,m),r.push(b/S,0,-_/S),a.push(E);if(h<e){let M=2*h;o.push(M,M+2,M+1,M+1,M+2,M+3)}}let l=0;for(let h=0;h<e;h++){let d=(h+1)%e;l+=Ke(t[2*h])*en(t[2*d+1])-Ke(t[2*d])*en(t[2*h+1])}if(l<0)for(let h=0;h<r.length;h++)r[h]=-r[h];let c=new Re;c.setAttribute("position",new Gt(s,3)),c.setAttribute("normal",new Gt(r,3)),c.setAttribute("aT",new Gt(a,1)),c.setIndex(o);let f=si(new xn({side:We}),{key:"slab",vp:"attribute float aT;varying float vT;",vb:"vT=aT;",fp:"varying float vT;",fc:`float d=vT-vW.y;float s=vW.x+vW.z*1.7;float w=(vn(vec2(s*.012,3.))-.5)*7.+(vn(vec2(s*.05,9.))-.5)*2.;float y=vW.y+w;
     vec3 k=mix(vec3(.60,.33,.20),vec3(.70,.45,.29),smoothstep(.0,3.,d));float band=vn(vec2(s*.006,y*.23)),b3=vn(vec2(s*.02,y*.9));
     vec3 lime=mix(vec3(.80,.66,.47),vec3(.93,.84,.66),smoothstep(.35,.65,band));lime=mix(lime,vec3(.66,.54,.40),smoothstep(.68,.82,band)*.7);lime*=.93+.14*b3;
     k=mix(k,lime,smoothstep(3.2+w*.25,5.5+w*.25,d));k*=mix(1.08,.92,smoothstep(8.,60.,d));k=mix(k,vec3(.42,.47,.22),1.-smoothstep(.25,.6,d));diffuseColor.rgb=k;ao0=mix(1.,.55,smoothstep(-6.,-20.,vW.y));`}),u=new ye(c,f);u.castShadow=!0,u.receiveShadow=!1,this.scene.add(u),this.slabM=u}table(){let t=this.tabM=new oa({color:"#2b3440",opacity:.26});t.depthWrite=!1;let e=new ye(new Qi(6e3,6e3).rotateX(-Math.PI/2),t);e.position.y=-21.5,e.receiveShadow=!1,e.renderOrder=-5,this.scene.add(e),this.tableMesh=e;let n=document.createElement("canvas");n.width=512,n.height=256;let s=n.getContext("2d"),r=this.b.bd,a=r.length/2,o=512/2800;s.fillStyle="#000",s.fillRect(0,0,512,256),s.fillStyle="#fff",s.beginPath();for(let p=0;p<a;p++)s.lineTo((Ke(r[2*p])+1400)*o,(en(r[2*p+1])+700)*o);s.fill();let l=s.getImageData(0,0,512,256),c=l.data,f=new Float32Array(512*256),u=new Float32Array(512*256);for(let p=0;p<f.length;p++)f[p]=c[4*p]/255;for(let p=0;p<3;p++){for(let g=0;g<256;g++)for(let m=0;m<512;m++){let _=0;for(let b=-9;b<=9;b++)_+=f[g*512+Math.min(511,Math.max(0,m+b))];u[g*512+m]=_/19}for(let g=0;g<256;g++)for(let m=0;m<512;m++){let _=0;for(let b=-9;b<=9;b++)_+=u[Math.min(255,Math.max(0,g+b))*512+m];f[g*512+m]=_/19}}let h=new Uint8Array(512*256*4);for(let p=0;p<f.length;p++)h[4*p]=h[4*p+1]=h[4*p+2]=f[p]*255,h[4*p+3]=255;let d=new Ki(h,512,256);d.magFilter=d.minFilter=Ze,d.needsUpdate=!0,this.tabS=re(new G(0,0,.3)),t.onBeforeCompile=p=>{p.uniforms.uBoard={value:d},p.uniforms.uOff=this.tabS,p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=transformed.xz;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vQ;uniform sampler2D uBoard;uniform vec3 uOff;float bd_(vec2 p){return texture2D(uBoard,clamp((p+vec2(1400.,700.))/vec2(2800.,1400.),0.,1.)).r;}`).replace(/gl_FragColor = vec4\( color[^;]*;/,"float a_=bd_(vQ);float c_=(bd_(vQ-uOff.xy*.35)+bd_(vQ-uOff.xy*.7)+bd_(vQ-uOff.xy))/3.;gl_FragColor=vec4(color,(.30*a_*a_+uOff.z*c_)*(1.-smoothstep(900.,1700.,length(vQ*vec2(.62,1.)))));")}}tiles(){let t=this.b,e=this.meta.plots,n=this.tid=Object.keys(e).filter(E=>e[E].st==="A"||e[E].st==="R"),s=new Map(n.map((E,M)=>[e[E].i,M]));this.tix=Object.fromEntries(n.map((E,M)=>[E,M]));let r=[],a=[],o=[],l=[],c=[],f=new Map,u=new Map,h=(E,M)=>{let v=E+"_"+M,y=f.get(v);if(y===void 0){y=r.length/3,f.set(v,y),r.push(Ke(t.gx[2*E]),this.gpos[3*E+1],en(t.gx[2*E+1]));let C=[0,0,0];this.g.n(r[3*y],r[3*y+2],C),a.push(...C),o.push(M),l.push(t.gc[E]===4?1:0)}return y},d=E=>t.gx[2*E]*65536+t.gx[2*E+1];for(let E=0;E<t.gi.length;E+=3){let M=t.gi[E],v=s.get(t.gp[M]);if(v===void 0||t.gc[M]!==3&&t.gc[M]!==4)continue;let y=[0,1,2].map(C=>t.gi[E+C]);c.push(...y.map(C=>h(C,v)));for(let C=0;C<3;C++){let A=d(y[C]),N=d(y[(C+1)%3]),P=v+"|"+N+"|"+A;u.has(P)?u.delete(P):u.set(v+"|"+A+"|"+N,[y[C],y[(C+1)%3],v])}}for(let[E,M,v]of u.values()){let y=Ke(t.gx[2*E]),C=en(t.gx[2*E+1]),A=Ke(t.gx[2*M]),N=en(t.gx[2*M+1]),P=Math.hypot(A-y,N-C)||1,L=r.length/3;for(let[B,H,z]of[[y,C,1],[A,N,1],[A,N,-1],[y,C,-1]])r.push(B,this.g.at(B,H)-(z<0?.6:0),H),a.push(-(N-C)/P,0,(A-y)/P),o.push(v+(z<0?.5:0)),l.push(2);c.push(L,L+2,L+1,L,L+3,L+2)}let p=new Re;p.setAttribute("position",new Gt(r,3)),p.setAttribute("normal",new Gt(a,3)),p.setAttribute("aI",new Gt(o,1)),p.setAttribute("aE",new Gt(l,1)),p.setIndex(c);let x=n.length;this.td=new Float32Array(x*4);let g=this.tt=new Ki(this.td,x,1,Tn,En);g.needsUpdate=!0,this.tU={uTile:re(g)};let m="attribute float aI,aE;uniform sampler2D uTile;flat varying vec4 vS;varying float vE;varying float vSd;",_="{int i_=int(aI+.01);vec4 s_=texelFetch(uTile,ivec2(i_,0),0);vS=s_;vE=aE;float lo_=step(.25,fract(aI));vSd=1.-lo_;transformed.y+=mix(s_.r,0.,lo_);}",b=si(new xn({transparent:!0}),{key:"tile",u:this.tU,vp:m,vb:_,fp:"flat varying vec4 vS;varying float vE,vSd;",fc:"if(vS.a<.02)discard;vec2 p=vW.xz;vec3 A=vec3(.0,.245,.088),R=vec3(.058,.082,.125);vec3 k=mix(R,A,vS.g);float edge=step(.5,vE)*step(vE,1.5),side=step(1.5,vE);k*=1.+(vn(p*.05)-.5)*.25;k=mix(k,k*2.1+vec3(.03),vS.b*.75);k=mix(k,mix(vec3(.42,.50,.62),vec3(.52,.92,.70),vS.g),edge*.85);k=mix(k,k*mix(.55,1.35,vSd),side);diffuseColor.rgb=k;diffuseColor.a=vS.a;ao0=mix(aoAt(p),1.,.55);",fe:"{vec3 gl=mix(vec3(.16,.22,.36),vec3(.02,.80,.36),vS.g);float e_=step(.5,vE);totalEmissiveRadiance+=gl*(uNight*(.30+.55*e_)+vS.b*(.10+.25*uNight+.2*e_));}"}),S=this.tileM=new ye(p,b);S.receiveShadow=!0,S.castShadow=!0,S.renderOrder=2,S.frustumCulled=!1,S.customDepthMaterial=this.depth(this.tU,m.replace("flat varying vec4 vS;varying float vE;varying float vSd;",""),_.replace("vS=s_;vE=aE;","").replace("vSd=1.-lo_;",""),"tileD"),this.scene.add(S)}tileGeo(t){let e=this.b,n=this.meta.plots[t].i,s=[],r=[],a=[],o=new Map,l=[0,0,0];for(let f=0;f<e.gi.length;f+=3){let u=e.gi[f];if(e.gp[u]===n)for(let h=0;h<3;h++){let d=e.gi[f+h],p=e.gx[2*d]*65536+e.gx[2*d+1],x=o.get(p);if(x===void 0){x=s.length/3,o.set(p,x);let g=Ke(e.gx[2*d]),m=en(e.gx[2*d+1]);s.push(g,this.g.at(g,m)+.05,m),this.g.n(g,m,l),r.push(...l)}a.push(x)}}let c=new Re;return c.setAttribute("position",new Gt(s,3)),c.setAttribute("normal",new Gt(r,3)),c.setIndex(a),c}depth(t,e,n,s){let r=new hr({side:We});return r.onBeforeCompile=a=>{Object.assign(a.uniforms,se,t||{}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
`+e).replace("#include <begin_vertex>",`#include <begin_vertex>
`+n)},r.customProgramCacheKey=()=>s,r}houses(){let t=this.b,e=(f,u)=>{let h=t[f+"y"].length,d=new Float32Array(h*3);for(let x=0;x<h;x++)d[3*x]=Ke(t[f+"x"][2*x]),d[3*x+1]=t[f+"y"][x]/100-20,d[3*x+2]=en(t[f+"x"][2*x+1]);let p=new Re;if(p.setAttribute("position",new Ie(d,3)),p.setAttribute("normal",new Ie(t[f+"n"],3,!0)),p.setIndex(new Ie(t[f+"i"],1)),u){let x=new Float32Array(h*2);for(let m=0;m<2*h;m++)x[m]=t.hu[m]/50;p.setAttribute("aU",new Ie(x,2)),p.setAttribute("aM",new Ie(t.hm,1)),p.setAttribute("aS",new Ie(t.hs,1));let g=new Float32Array(h);for(let m=0;m<h;m++)g[m]=t.hb[m]/100-20;p.setAttribute("aB",new Ie(g,1))}return p},n="uniform float uGrow;float gr_(float x){float t=clamp(uGrow*1.9-(x+800.)/1780.,0.,1.);float q=1.-pow(1.-t,3.);return q*(1.+.12*sin(t*3.1416)*(1.-t));}",s="attribute vec2 aU;attribute float aM,aS,aB;varying vec2 vU;flat varying float vM,vH;varying float vUp;"+n,a=si(new xn({side:We}),{key:"house",vp:s,vb:"vU=aU;vM=aM;vH=aS;vUp=position.y-aB;if(uGrow<1.)transformed.y=mix(aB-1.,position.y,gr_(position.x));",fp:"varying vec2 vU;flat varying float vM,vH;varying float vUp;",fc:`int c=int(vM+.5);float s=vH;vec3 k;float r1=h21(vec2(s,1.7)),r2=h21(vec2(s,8.3));vec2 fw=fwidth(vU);float lit=0.;ao0=mix(.62,1.,smoothstep(0.,4.5,vUp));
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
     diffuseColor.rgb=k;`,fe:"{totalEmissiveRadiance+=lit*mix(vec3(1.7,.92,.36),vec3(1.6,1.15,.66),h21(vec2(vH,floor(vU.x))))*1.15;float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4)*exp(-vUp*.22);}"}),o=this.houseM=new ye(e("h",1),a);o.castShadow=o.receiveShadow=!0,o.customDepthMaterial=this.depth(null,"attribute float aB;"+n,"if(uGrow<1.)transformed.y=mix(aB-1.,position.y,gr_(position.x));","houseD"),this.scene.add(o);let l=si(new xn,{key:"fence",vp:n,vb:"if(uGrow<1.)transformed.y-=1.9*(1.-min(1.,gr_(position.x)));",fc:"diffuseColor.rgb=vec3(.80,.73,.60)*(.94+.12*vn(vW.xz*.6));ao0=.5+.5*aoAt(vW.xz);",fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4);}"}),c=this.fenceM=new ye(e("w",0),l);c.castShadow=c.receiveShadow=!0,this.scene.add(c)}trees(){let t=this.b,e=t.tx.length/2,n=this.hi,s=[[],[],[]];for(let f=0;f<e;f++)s[t.tr[4*f+2]].push(f);let r=f=>{let u=[],h=[],d=[],p=[],x=(m,_)=>{let S=u.length/3;for(let E=0;E<=5;E++){let M=E/5*6.2832;for(let v of[0,_])u.push(Math.cos(M)*m*(v?.7:1),v,Math.sin(M)*m*(v?.7:1)),h.push(Math.cos(M),0,Math.sin(M)),d.push(0)}for(let E=0;E<5;E++){let M=S+2*E;p.push(M,M+1,M+2,M+1,M+3,M+2)}},g=(m,_,b,S,E,M,v,y)=>{let C=new ra(1,v),A=C.attributes.position,N=new Map;for(let P=0;P<A.count;P++){let L=A.getX(P),B=A.getY(P),H=A.getZ(P),z=L.toFixed(3)+B.toFixed(3)+H.toFixed(3),O=N.get(z);if(O===void 0){O=u.length/3,N.set(z,O);let X=1+.13*Math.sin(L*5.1+y)*Math.cos(H*4.3+y*2)+.09*Math.sin(B*6+y);u.push(m+L*S*X,_+B*E*X,b+H*M*X);let W=Math.hypot(L/S,B/E,H/M);h.push(L/S/W,B/E/W,H/M/W),d.push(1)}p.push(O)}};if(f===0)x(.16,.42),g(0,.64,0,.96,.36,.96,n?1:0,1);else if(f===1)x(.12,.4),g(.06,.62,0,.84,.37,.84,n?1:0,3),n&&g(-.34,.5,.3,.5,.24,.5,0,5);else{let m=n?8:5,_=[[0,.06],[.62,.1],[.95,.24],[.88,.45],[.6,.7],[.28,.9],[0,1.02]],b=u.length/3;x(.16,.12);let S=u.length/3;for(let E=0;E<_.length;E++)for(let M=0;M<=m;M++){let v=M/m*6.2832,y=_[E][0]*(1+.08*Math.sin(M*2.4+E*1.7));u.push(Math.cos(v)*y,_[E][1],Math.sin(v)*y),h.push(Math.cos(v)*.93,.36*(E<2?-1:1),Math.sin(v)*.93),d.push(1)}for(let E=0;E<_.length-1;E++)for(let M=0;M<m;M++){let v=S+E*(m+1)+M;p.push(v,v+m+1,v+1,v+1,v+m+1,v+m+2)}}return[u,h,d,p]},a="attribute float aK;attribute vec4 iP;attribute vec2 iS;varying float vK,vY;flat varying float vSe;uniform float uTime,uWalk;uniform float uGrow;float tg_(float x){float t=clamp(uGrow*2.1-.35-(x+800.)/1780.,0.,1.);return t*t*(3.-2.*t);}",o="{float a_=iP.w*.3927,c_=cos(a_),s_=sin(a_);vec3 n_=vec3(objectNormal.x/iS.x,objectNormal.y/iS.y,objectNormal.z/iS.x);objectNormal=normalize(vec3(n_.x*c_-n_.z*s_,n_.y,n_.x*s_+n_.z*c_));}",l="{float a_=iP.w*.3927,c_=cos(a_),s_=sin(a_),g_=uGrow<1.?tg_(iP.x):1.;vec3 q_=vec3(position.x*iS.x,position.y*iS.y,position.z*iS.x)*g_;float w_=sin(uTime*1.3+iP.x*.05+iP.w)*.018*position.y*position.y*iS.y;transformed=vec3(q_.x*c_-q_.z*s_+iP.x+w_,q_.y+iP.y-.15,q_.x*s_+q_.z*c_+iP.z+w_*.6);}",c=[[".235,.285,.125",".33,.36,.19"],[".115,.225,.055",".21,.32,.085"],[".055,.135,.050",".10,.19,.065"]];this.treeMs=[],this.treeMats=[];for(let f=0;f<3;f++){let[u,h,d,p]=r(f),x=si(new xn,{key:"tree"+f,vp:a,vn:o,vb:l+"vK=aK;vY=position.y;vSe=iP.w;",fp:"varying float vK,vY;flat varying float vSe;",fc:`float r=h21(vec2(vSe,3.1));vec3 f=mix(vec3(${c[f][0]}),vec3(${c[f][1]}),r);f*=.80+.42*smoothstep(.25,1.,vY)+.16*(vn(vW.xz*1.7+vW.y)-.5);diffuseColor.rgb=mix(vec3(.16,.10,.06),f,step(.5,vK));ao0=mix(.42,1.,smoothstep(.2,.8,vY))*mix(.75,1.,aoAt(vW.xz));`,fe:"{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.2,.85,.45)*(1.1-vY*.6);}"}),g=this.depth(null,a.replace("varying float vK,vY;flat varying float vSe;",""),l,"treeD");this.treeMats[f]=x;let m=new Map;for(let _ of s[f]){let b=Math.floor((Ke(t.tx[2*_])+ac)/164);(m.get(b)||m.set(b,[]).get(b)).push(_)}for(let _ of m.values()){let b=new Qn;b.setAttribute("position",new Gt(u,3)),b.setAttribute("normal",new Gt(h,3)),b.setAttribute("aK",new Gt(d,1)),b.setIndex(p);let S=new Float32Array(_.length*4),E=new Float32Array(_.length*2),M=1e9,v=-1e9,y=1e9,C=-1e9;_.forEach((N,P)=>{let L=Ke(t.tx[2*N]),B=en(t.tx[2*N+1]);S.set([L,this.g.at(L,B),B,t.tr[4*N+3]&15|0],4*P),S[4*P+3]=t.tr[4*N+3]/16,E[2*P]=t.tr[4*N]/20,E[2*P+1]=t.tr[4*N+1]/10,M=Math.min(M,L),v=Math.max(v,L),y=Math.min(y,B),C=Math.max(C,B)}),b.setAttribute("iP",new un(S,4)),b.setAttribute("iS",new un(E,2)),b.instanceCount=_.length,b.boundingSphere=new vi(new Da((M+v)/2,22,(y+C)/2),Math.hypot(v-M,C-y)/2+45);let A=new ye(b,x);A.castShadow=A.receiveShadow=!0,A.customDepthMaterial=g,this.scene.add(A),this.treeMs.push(A)}}}lamps(){let t=this.b,e=t.la.length,n=new Qn,s=new sa(.07,.12,6.4,5,1,!0).translate(0,3.2,0),r=new xi(1.7,.1,.1).translate(.85,6.35,0),a=new xi(.75,.12,.3).translate(1.6,6.28,0),o=[],l=[],c=[],f=[];[[s,0],[r,0],[a,1]].forEach(([_,b])=>{let S=o.length/3;o.push(..._.attributes.position.array),l.push(..._.attributes.normal.array);for(let E=0;E<_.attributes.position.count;E++)c.push(b);for(let E of _.index.array)f.push(E+S)}),n.setAttribute("position",new Gt(o,3)),n.setAttribute("normal",new Gt(l,3)),n.setAttribute("aK",new Gt(c,1)),n.setIndex(f);let u=new Float32Array(e*4),h=new Float32Array(e*3);for(let _=0;_<e;_++){let b=Ke(t.lx[2*_]),S=en(t.lx[2*_+1]),E=t.la[_]/255*6.28319;u.set([b,this.g.at(b,S),S,E],4*_),h.set([b+Math.cos(E)*1.6,u[4*_+1]+6.2,S+Math.sin(E)*1.6],3*_)}n.setAttribute("iP",new un(u,4)),n.instanceCount=e;let d=si(new xn,{key:"lamp",vp:"attribute float aK;attribute vec4 iP;varying float vK;",vn:"{float c_=cos(iP.w),s_=sin(iP.w);objectNormal=vec3(objectNormal.x*c_-objectNormal.z*s_,objectNormal.y,objectNormal.x*s_+objectNormal.z*c_);}",vb:"{float c_=cos(iP.w),s_=sin(iP.w);transformed=vec3(position.x*c_-position.z*s_+iP.x,position.y+iP.y,position.x*s_+position.z*c_+iP.z);vK=aK;}",fp:"varying float vK;",fc:"diffuseColor.rgb=mix(vec3(.23,.25,.25),vec3(.85,.82,.74),vK);",fe:"totalEmissiveRadiance+=vK*uLamp*vec3(3.,2.1,1.1);"}),p=new ye(n,d);p.frustumCulled=!1,p.castShadow=!1,this.scene.add(p),this.lampM=p;let x=new Re;x.setAttribute("position",new Ie(h,3));let g=new Ve({transparent:!0,depthWrite:!1,blending:mr,uniforms:{uLamp:se.uLamp,uPx:re(1)},vertexShader:"uniform float uPx;varying float a;void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;float s=uPx*15./-v.z;gl_PointSize=clamp(s,2.4,64.);a=min(1.,s/2.4+.25);}",fragmentShader:"uniform float uLamp;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=pow(max(0.,1.-d),2.2);gl_FragColor=vec4(vec3(1.,.74,.40)*g*uLamp*a*1.05,1.);}"}),m=this.glow=new ta(x,g);m.frustumCulled=!1,m.renderOrder=6,this.scene.add(m)}carGeo(){let t=(l,c,f,u,h,d,p,x=1)=>{let g=new xi(l,c,f),m=g.attributes.position;for(let _=0;_<m.count;_++)m.getY(_)>0&&(m.setX(_,m.getX(_)*x),m.setZ(_,m.getZ(_)*(x<1?.88:1)));return g.translate(u,h,d),g.computeVertexNormals(),[g,p]},e=[t(4.3,.72,1.8,0,.72,0,0),t(2.5,.62,1.62,-.15,1.36,0,1,.74),t(.08,.18,1.5,2.16,.82,0,2),t(.08,.18,1.5,-2.16,.86,0,3),t(.7,.62,1.86,1.35,.33,0,4),t(.7,.62,1.86,-1.35,.33,0,4)],n=[],s=[],r=[],a=[];for(let[l,c]of e){let f=n.length/3;n.push(...l.attributes.position.array),s.push(...l.attributes.normal.array);for(let u=0;u<l.attributes.position.count;u++)r.push(c);for(let u of l.index.array)a.push(u+f)}let o=new Qn;return o.setAttribute("position",new Gt(n,3)),o.setAttribute("normal",new Gt(s,3)),o.setAttribute("aK",new Gt(r,1)),o.setIndex(a),o}cars(){let t=this.b,e=t.ca.length/2,n=this.meta.routes,s=0;this.routes=n.map(_=>{let b=new Float32Array(_*2);for(let S=0;S<_;S++)b[2*S]=Ke(t.rx[2*(s+S)]),b[2*S+1]=en(t.rx[2*(s+S)+1]);return s+=_,b});let r=this.mv=[];this.routes.forEach((_,b)=>{for(let S=0;S<(this.hi?4:3);S++)r.push({r:_,L:_.length/2-1,t:(S+.31*b)/(this.hi?4:3)%1*(_.length/2-1),v:(S%2?1:-1)*(.95+.35*((b*7+S*3)%5)/5),c:(b*3+S*5)%7})});let a=e+r.length,o=this.carGeo(),l=this.carA=new Float32Array(a*4),c=new Float32Array(a*3);for(let _=0;_<e;_++){let b=Ke(t.cx[2*_]),S=en(t.cx[2*_+1]);l.set([b,this.g.at(b,S),S,t.ca[2*_]/255*6.28319],4*_),c.set([t.ca[2*_+1],0,0],3*_)}r.forEach((_,b)=>{c.set([_.c,1,0],3*(e+b))}),this.carN=e,this.carP=new un(l,4),this.carP.setUsage(Ea),this.carB=new un(c,3),o.setAttribute("iP",this.carP),o.setAttribute("iB",this.carB),o.instanceCount=a;let f="attribute float aK;attribute vec4 iP;attribute vec3 iB;varying float vK;flat varying vec3 vB;",u="{float c_=cos(iP.w),s_=sin(iP.w);objectNormal=vec3(objectNormal.x*c_-objectNormal.z*s_,objectNormal.y,objectNormal.x*s_+objectNormal.z*c_);}",h="{float c_=cos(iP.w),s_=sin(iP.w);vec3 q_=position;q_.y+=q_.x*iB.z;transformed=vec3(q_.x*c_-q_.z*s_+iP.x,q_.y+iP.y,q_.x*s_+q_.z*c_+iP.z);}",d=si(new xn,{key:"car",vp:f,vn:u,vb:h+"vK=aK;vB=iB;",fp:"varying float vK;flat varying vec3 vB;",fc:"float q=vB.x;vec3 k=q<1.5?vec3(.86):(q<2.5?vec3(.55,.56,.58):(q<3.5?vec3(.06):(q<4.5?vec3(.40,.05,.04):(q<5.5?vec3(.06,.13,.28):vec3(.62,.56,.45)))));diffuseColor.rgb=vK<.5?k:(vK<1.5?vec3(.05,.07,.09):(vK<2.5?vec3(.9):(vK<3.5?vec3(.35,.02,.02):vec3(.03))));ao0=.9;",fe:"if(vB.y>.5){if(vK>1.5&&vK<2.5)totalEmissiveRadiance+=vec3(3.,2.7,2.1)*uNight;if(vK>2.5&&vK<3.5)totalEmissiveRadiance+=vec3(2.2,.08,.04)*uNight;}{float l=lampAt(vW.xz)*uLamp;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.1,.72,.4)*.7;}"}),p=this.carM=new ye(o,d);p.frustumCulled=!1,p.castShadow=!0,p.customDepthMaterial=this.depth(null,f.replace("varying float vK;flat varying vec3 vB;",""),h,"carD"),this.scene.add(p);let x=new Qn;x.setAttribute("position",new Gt([2,.35,-1.1,17,.35,-4.6,17,.35,4.6,2,.35,1.1],3)),x.setIndex([0,2,1,0,3,2]),x.instanceCount=r.length,this.beam=new un(new Float32Array(r.length*4),4),this.beam.setUsage(Ea),this.beamS=new un(new Float32Array(r.length),1),this.beamS.setUsage(Ea),x.setAttribute("iP",this.beam),x.setAttribute("iZ",this.beamS);let g=new Ve({transparent:!0,depthWrite:!1,blending:mr,side:We,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,uniforms:{uNight:se.uNight},vertexShader:"attribute vec4 iP;attribute float iZ;varying vec2 q;void main(){float c=cos(iP.w),s=sin(iP.w);vec3 p=position;q=vec2((p.x-2.)/15.,p.z/(1.1+3.5*(p.x-2.)/15.));p.y+=p.x*iZ;vec3 w=vec3(p.x*c-p.z*s+iP.x,p.y+iP.y,p.x*s+p.z*c+iP.z);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:"uniform float uNight;varying vec2 q;void main(){float a=pow(1.-q.x,1.6)*(1.-q.y*q.y)*uNight*.42;gl_FragColor=vec4(vec3(1.,.93,.76)*a,1.);}"}),m=this.beamM=new ye(x,g);m.frustumCulled=!1,m.renderOrder=5,this.scene.add(m),this.moveCars(0)}moveCars(t){let e=this.carA,n=this.carN;this.mv.forEach((s,r)=>{s.t+=s.v*t*8.2/6,s.t>s.L-.01&&(s.t=0),s.t<0&&(s.t=s.L-.02);let a=Math.floor(s.t),o=s.t-a,l=s.r,c=l[2*a],f=l[2*a+1],u=l[2*a+2],h=l[2*a+3],d=u-c,p=h-f,x=Math.hypot(d,p)||1;d/=x,p/=x,s.v<0&&(d=-d,p=-p);let g=c+(u-c)*o-p*1.9,m=f+(h-f)*o+d*1.9,_=this.g.at(g,m),b=(this.g.at(g+d*3,m+p*3)-this.g.at(g-d*3,m-p*3))/6,S=Math.atan2(p,d);(s.a===void 0||t===0)&&(s.a=S);let E=(S-s.a+9.42478)%6.28319-3.14159;s.a+=E*Math.min(1,t*5);let M=Math.min(s.t,s.L-s.t),v=M<1.2?-60:0,y=4*(n+r);e[y]=g,e[y+1]=_+v,e[y+2]=m,e[y+3]=s.a,this.carB.array[3*(n+r)+2]=b,this.beam.array.set([g,_+v,m,s.a],4*r),this.beamS.array[r]=b}),this.carP.needsUpdate=!0,this.carB.needsUpdate=!0,this.beam.needsUpdate=!0,this.beamS.needsUpdate=!0}labels(){let t=this.meta.plots,e=this.tid,n=e.length,s=256,r=192,a=2048,o=8,l=Math.ceil(n/o),c=document.createElement("canvas");c.width=a,c.height=l*r;let f=c.getContext("2d");f.textAlign="center",f.fillStyle="#fff",e.forEach((m,_)=>{let b=_%o*s+s/2,S=Math.floor(_/o)*r;f.font='600 108px "Lexend Variable",sans-serif',f.textBaseline="alphabetic",f.fillText(m,b,S+102),f.font='400 52px "Lexend Variable",sans-serif',t[m].a&&f.fillText(t[m].a+" m\xB2",b,S+166)});let u=new ji(c);u.anisotropy=8,u.flipY=!1,u.colorSpace=Un;let h=new Qn;h.setAttribute("position",new Gt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,2,1,0,3,2]);let d=new Float32Array(n*4),p=new Float32Array(n*4);e.forEach((m,_)=>{let b=t[m],[S,E]=b.c,M=6,v=(this.g.at(S+M,E)-this.g.at(S-M,E))/(2*M),y=(this.g.at(S,E+M)-this.g.at(S,E-M))/(2*M);d.set([S,this.g.at(S,E),E,Math.min(11.5,b.R*1.02)],4*_),p.set([v,y,_%o,Math.floor(_/o)],4*_)}),h.setAttribute("iP",new un(d,4)),h.setAttribute("iS",new un(p,4)),h.instanceCount=n;let x=new Ve({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-20,uniforms:{uT:re(u),uAz:se.uAz,uLab:se.uLab,uArea:se.uArea,uTile:this.tU.uTile,uGrid:re(new Ht(1/o,1/l)),uNight:se.uNight,uSel:this.selU=re(new Ht(-1,1)),uK:this.selK=re(0)},vertexShader:`attribute vec4 iP,iS;uniform vec2 uAz,uGrid;uniform sampler2D uTile;uniform float uArea,uK;uniform vec2 uSel;varying vec2 q;varying vec2 l;flat varying vec4 st;
      void main(){st=texelFetch(uTile,ivec2(gl_InstanceID,0),0);l=position.xy;float z=iP.w*(abs(float(gl_InstanceID)-uSel.x)<.5?mix(1.,uSel.y,uK):1.);vec2 o=position.xy*vec2(z,z*.75);o.y+=z*.18*(1.-uArea);vec2 w=vec2(o.x*uAz.x+o.y*uAz.y,-o.x*uAz.y+o.y*uAz.x);q=(vec2(position.x,position.y)*.5+.5+iS.zw)*uGrid;
      vec3 p=vec3(iP.x+w.x,iP.y+w.x*iS.x+w.y*iS.y+st.r+.35,iP.z+w.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:"uniform sampler2D uT;uniform float uLab,uArea,uNight;varying vec2 q;varying vec2 l;flat varying vec4 st;void main(){float a=texture2D(uT,q).a;a*=l.y>.14?uArea:1.;a*=uLab*smoothstep(.05,.5,st.a);if(a<.01)discard;gl_FragColor=vec4(vec3(1.),a*mix(.82,1.,st.g));}"}),g=this.labM=new ye(h,x);g.frustumCulled=!1,g.renderOrder=4,this.scene.add(g)}pickSetup(){let t=this.pickG=new In;t.visible=!1,this.scene.add(t);let e=this.pU={uK:re(0),uC:re(Vn("#ffffff")),uNight:se.uNight,uH:re(7),uTime:se.uTime};this.lineMat=new Ve({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-30,uniforms:e,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uK;void main(){gl_FragColor=vec4(1.,1.,1.,uK);}"}),this.curMat=new Ve({transparent:!0,depthWrite:!1,side:We,uniforms:e,vertexShader:"attribute float aT;varying float t;uniform float uH,uK;void main(){t=aT;vec3 p=position;p.y+=aT*uH*uK;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"uniform float uK,uNight;varying float t;void main(){float a=pow(1.-t,2.4);vec3 c=mix(vec3(.10,.72,.38),vec3(.55,1.,.78),uNight);gl_FragColor=vec4(mix(vec3(1.),c,smoothstep(.0,.12,t)),a*uK*mix(.62,.72,uNight));}"});let n=this.dimC=document.createElement("canvas");n.width=1024,n.height=512,this.dimT=new ji(n),this.dimT.flipY=!1,this.dimT.anisotropy=8,this.dimT.colorSpace=Un,this.dimMat=new Ve({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-10,polygonOffsetUnits:-40,uniforms:{...e,uT:re(this.dimT),uAz:se.uAz},vertexShader:"attribute vec2 aD,aQ,aUV;attribute float aY;uniform vec2 uAz;varying vec2 q;void main(){float s=dot(aD,vec2(uAz.x,-uAz.y))<-.02?-1.:1.;vec2 e=aD*s,n=vec2(e.y,-e.x);vec2 w=e*aQ.x-n*aQ.y;vec3 p=vec3(position.x+w.x,position.y+aY,position.z+w.y);q=aUV;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"uniform sampler2D uT;uniform float uK;varying vec2 q;void main(){vec4 t=texture2D(uT,q);if(t.a<.01)discard;gl_FragColor=vec4(t.rgb,t.a*uK);}"})}pick(t){let e=this.pickG;for(let b of[...e.children])e.remove(b),b.geometry.dispose();if(e.visible=!!t,this.selU.value.x=-1,!t)return;let n=this.meta.plots[t],s=n.r,r=s.length/2,a=this.g,o=[],l=[],c=[],f=[],u=[],h=0;for(let b=0;b<r;b++){let S=(b+1)%r;h+=s[2*b]*s[2*S+1]-s[2*S]*s[2*b+1]}let d=h>0?1:-1;for(let b=0;b<r;b++){let S=(b+1)%r,E=s[2*b],M=s[2*b+1],v=s[2*S],y=s[2*S+1],C=Math.hypot(v-E,y-M),A=Math.max(1,Math.round(C/3)),N=-(y-M)/C*d,P=(v-E)/C*d;for(let L=0;L<A;L++){let B=L/A,H=(L+1)/A,z=[[E+(v-E)*B,M+(y-M)*B],[E+(v-E)*H,M+(y-M)*H]],O=o.length/3,X=c.length/3;for(let W of z){let Z=a.at(W[0],W[1]);o.push(W[0]-N*.15,Z+.22,W[1]-P*.15,W[0]+N*.42,Z+.22,W[1]+P*.42),c.push(W[0],Z,W[1],W[0],Z,W[1]),f.push(0,1)}l.push(O,O+1,O+2,O+1,O+3,O+2),u.push(X,X+1,X+2,X+1,X+3,X+2)}}let p=new Re;p.setAttribute("position",new Gt(o,3)),p.setIndex(d>0?l:l.reverse()),this.lineMat.side=We;let x=new ye(p,this.lineMat);x.renderOrder=5;let g=new Re;g.setAttribute("position",new Gt(c,3)),g.setAttribute("aT",new Gt(f,1)),g.setIndex(u);let m=new ye(g,this.curMat);m.renderOrder=7,e.add(x,m);{let b=Math.min(11.5,n.R*1.02);this.selU.value.set(this.tid.indexOf(t),Math.min(1,Math.max(.56,(n.R-3.6)/(b*.84)))),this.selK=this.pU.uK}this.labM.material.uniforms.uK=this.pU.uK;let _=n.s||[];if(_.length){let b=this.dimC.getContext("2d");b.clearRect(0,0,1024,512),b.textAlign="center",b.textBaseline="middle",b.font='600 62px "Lexend Variable",sans-serif';let S=[],E=[],M=[],v=[],y=[],C=[],A=4,N=128,P=256;_.slice(0,16).forEach((H,z)=>{let O=(H[1]?"":"\u2248")+(H[1]?String(H[0]):H[0].toFixed(1)),X=z%A*P,W=Math.floor(z/A)*N;b.lineWidth=16,b.lineJoin="round",b.strokeStyle="rgba(6,40,24,.78)",b.strokeText(O,X+P/2,W+N/2+4),b.fillStyle="#fff",b.fillText(O,X+P/2,W+N/2+4);let Z=Math.cos(H[4]),ct=Math.sin(H[4]),ut=-ct,zt=Z,K=H[2]+ut*2,ht=H[3]+zt*2,St=!1;for(let oe=0,qt=r-1;oe<r;qt=oe++){let nt=s[2*oe],st=s[2*oe+1],pt=s[2*qt],vt=s[2*qt+1];st>ht!=vt>ht&&K<(pt-nt)*(ht-st)/(vt-st)+nt&&(St=!St)}St||(ut=-ut,zt=-zt);let Ct=Math.hypot(H[7]-H[5],H[8]-H[6]),ft=Math.min(3.7,Math.max(1.5,Ct*.42)),Vt=ft*.5+.75,Me=H[2]+ut*Vt,Nt=H[3]+zt*Vt,ae=S.length/3;for(let[oe,qt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){S.push(Me,a.at(Me,Nt),Nt);let nt=1.5,st=(a.at(Me+nt,Nt)-a.at(Me-nt,Nt))/(2*nt),pt=(a.at(Me,Nt+nt)-a.at(Me,Nt-nt))/(2*nt);E.push(Z,ct),M.push(oe*ft,qt*ft*.5),v.push((X+(oe+1)/2*P)/1024,(W+(qt+1)/2*N)/512),y.push(.45+Math.abs(st)*ft*.6+Math.abs(pt)*ft*.6)}C.push(ae,ae+2,ae+1,ae,ae+3,ae+2)}),this.dimT.needsUpdate=!0;let L=new Re;L.setAttribute("position",new Gt(S,3)),L.setAttribute("aD",new Gt(E,2)),L.setAttribute("aQ",new Gt(M,2)),L.setAttribute("aUV",new Gt(v,2)),L.setAttribute("aY",new Gt(y,1)),L.setIndex(C),this.dimMat.side=We;let B=this.dimM=new ye(L,this.dimMat);B.renderOrder=8,B.frustumCulled=!1,e.add(B)}else this.dimM=null}compass(t){let e=this.compG||(this.compG=new In);for(let l of[...e.children])e.remove(l),l.geometry.dispose();this.scene.add(e);let n=905,s=-20.6,r=[];for(let l=0;l<240;l++){let c=l/240*6.28319,f=(l+1)/240*6.28319;r.push(Math.cos(c)*n,s,Math.sin(c)*n,Math.cos(f)*n,s,Math.sin(f)*n)}for(let l=0;l<72;l++){let c=as(l*5,0),f=l%18===0?0:l%3===0?26:13;f&&r.push(c[0]*n,s,c[2]*n,c[0]*(n+f),s,c[2]*(n+f))}let a=new Re;a.setAttribute("position",new Gt(r,3)),this.compL=this.compL||new ws({transparent:!0,opacity:.3,depthWrite:!1});let o=new Qr(a,this.compL);o.renderOrder=-4,e.add(o),t.forEach((l,c)=>{let f=document.createElement("canvas");f.width=f.height=128;let u=f.getContext("2d");u.font="500 "+(l.length>1?46:84)+'px "Readex Pro Variable","Lexend Variable",sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillStyle="#fff",u.fillText(l,64,70);let h=new ji(f),d=new Ve({transparent:!0,depthWrite:!1,uniforms:{uT:re(h),uAz:se.uAz,uC:this.compC||(this.compC=re(Vn("#123")))},vertexShader:"uniform vec2 uAz;varying vec2 q;void main(){q=position.xy*.5+.5;q.y=1.-q.y;vec2 o=vec2(position.x,-position.y)*34.;vec2 w=vec2(o.x*uAz.x+o.y*uAz.y,-o.x*uAz.y+o.y*uAz.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(w.x,0.,w.y,1.);}",fragmentShader:`uniform sampler2D uT;uniform vec3 uC;varying vec2 q;void main(){float a=texture2D(uT,vec2(q.x,1.-q.y)).a;gl_FragColor=vec4(uC,a*.62);
#include <colorspace_fragment>
}`}),p=new ye(new Qi(2,2),d),x=as(c*90,0);p.position.set(x[0]*(n+44),s,x[2]*(n+44)),p.frustumCulled=!1,p.renderOrder=-4,d.side=We,e.add(p)})}path(t,e,n,s){if(!this.pathL){this.pathL=new cr(new Re,new ws({color:"#e8a13a",transparent:!0,opacity:0,depthWrite:!1})),this.pathL.renderOrder=9,this.pathL.frustumCulled=!1,this.scene.add(this.pathL);let o=document.createElement("canvas");o.width=o.height=128;let l=o.getContext("2d"),c=l.createRadialGradient(64,64,6,64,64,64);c.addColorStop(0,"rgba(255,255,255,1)"),c.addColorStop(.28,"rgba(255,236,190,1)"),c.addColorStop(.34,"rgba(255,205,120,.55)"),c.addColorStop(1,"rgba(255,190,90,0)"),l.fillStyle=c,l.fillRect(0,0,128,128),this.sunS=new jr(new lr({map:new ji(o),transparent:!0,depthWrite:!1,opacity:0})),this.sunS.scale.setScalar(120),this.sunS.renderOrder=10,this.scene.add(this.sunS)}let r=[],a=620;for(let o=4;o<=21;o+=.2){let l=wi(t,e,n,o);if(l.alt<-1)continue;let c=as(l.az,l.alt);r.push(c[0]*a,20+c[1]*a,c[2]*a)}this.pathL.geometry.setAttribute("position",new Gt(r,3)),this.pathL.geometry.attributes.position.needsUpdate=!0}sunMark(t){if(!this.pathL)return;let e=as(this.saz,this.alt),n=620;this.sunS.position.set(e[0]*n,20+e[1]*n,e[2]*n),this.sunS.material.opacity=this.alt>-1?t:0,this.pathL.material.opacity=t*.75}farLand(){let t=this.b.fg,e=141,n=111,s=[],r=[];for(let h=0;h<n;h++)for(let d=0;d<e;d++){let p=-1400+20*d,x=-1100+20*h;s.push(p,t[h*e+d]/10-.9,x)}let a=(h,d)=>h>-770&&h<770&&d>-250&&d<250;for(let h=0;h<n-1;h++)for(let d=0;d<e-1;d++){let p=h*e+d;r.push(p,p+e,p+1,p+1,p+e,p+e+1)}let o=new Re;o.setAttribute("position",new Gt(s,3)),o.setIndex(r),o.computeVertexNormals();let l=this.b.bd,c=l.length/2,f=si(new xn,{key:"far",fc:"vec2 p=vW.xz;float a=vn(p*.0105),b2=vn(p*.034+7.),r=vn(p*.21);vec2 cell=floor(p/92.+vec2(vn(p*.02)*.35));float h=h21(cell);vec3 k=h<.3?vec3(.52,.27,.15):(h<.55?vec3(.60,.42,.25):(h<.75?vec3(.42,.40,.22):vec3(.66,.54,.36)));k=mix(k,vec3(.24,.27,.13),smoothstep(.52,.8,r)*.75*step(.25,h));k*=.86+.28*b2;diffuseColor.rgb=k;ao0=1.;"}),u=this.farM=new ye(o,f);u.visible=!1,u.receiveShadow=!0,this.scene.add(u)}setSun(t,e,n,s){let r=wi(t,e,n,s),a=r.alt,o=vy(a);this.alt=a,this.saz=r.az,as(r.az,Math.max(a,a>-3?1.2:0),this.sdir.toArray?this._d||(this._d=[0,0,0]):0);let l=this._d,c=this.night=fu(3.5,-6,a),f=o[2],u=o[1];if(a<-3.2&&(as(232,48,l),f=.85*fu(-3.2,-8,a),u=Vn("#9fb8ff")),this.sdir.set(...l),this.sun.color.copy(u),this.compL){let d=c>.5?"#ffffff":"#163528";this.compL.color.set(d),this.compC.value.set(d)}this.sun.intensity=f,this.hemi.color.copy(o[3]),this.hemi.groundColor.copy(o[4]),this.hemi.intensity=o[5]*1.12;let h=this.skyM.uniforms;h.uH.value.copy(o[6]),h.uT.value.copy(o[7]),h.uG.value.copy(o[8]),as(r.az,a,l),h.uS.value.set(...l),h.uSC.value.copy(o[1]),h.uN.value=c,se.uNight.value=c,se.uWin.value=c*(s>=17||s<1?1:s<5.5?.18:.5),se.uLamp.value=fu(1.5,-4.5,a),se.uSky.value.copy(o[7]).lerp(o[6],.5),se.uFogC.value.copy(o[6]),se.uCloud.value=a>2?1:0;{let d=Math.min(230,62/Math.max(.16,this.sdir.y)),p=Math.hypot(this.sdir.x,this.sdir.z)||1;this.tabS.value.set(-this.sdir.x/p*d,-this.sdir.z/p*d,a>0?.3:.16)}return this.r.toneMappingExposure=o[9],this.dirtyShadow=!0,r}fitShadow(t,e,n){let s=Math.min(860,Math.max(70,n*.62)),r=this.shadow,a=r.s;(!a||s>a*.98||s<a*.52)&&(a=Math.min(860,s*1.35),r.s=0);let o=a>=850;if(r.s&&!this.dirtyShadow&&!o&&Math.max(Math.abs(t-r.x),Math.abs(e-r.z))<a*.3||r.s&&o&&!this.dirtyShadow)return!1;r.s=a,r.x=o?0:t,r.z=o?0:e;let l=this.sun.shadow.camera,c=1500;l.left=-a,l.right=a,l.top=a*(o?.52:1),l.bottom=-a*(o?.52:1),l.near=10,l.far=c*2,l.updateProjectionMatrix();let f=this.g.at(r.x,r.z);if(this.sun.target.position.set(r.x,o?20:f,r.z),this.sun.position.copy(this.sun.target.position).addScaledVector(this.sdir,c),this.sun.target.updateMatrixWorld(),this.sun.updateMatrixWorld(),o){l.up.set(this.sdir.x*0+0,0,1);let u=new Da(1,0,0);l.up.crossVectors(this.sdir,u).normalize(),l.up.y<0&&Math.abs(l.up.z)<.1&&l.up.negate()}else l.up.set(0,1,.001);return this.sun.shadow.normalBias=o?1.1:a>200?.55:.22,this.sun.shadow.bias=o?-7e-4:-4e-4,this.r.shadowMap.needsUpdate=!0,this.dirtyShadow=!1,!0}resize(t,e,n){this.res.value.set(t*n,e*n),this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.w=t,this.h=e,this.glow.material.uniforms.uPx.value=e*n*1.1}render(){this.r.info.reset(),this.r.render(this.scene,this.cam)}};var{PI:os,sin:dn,cos:pn,min:Mr,max:nn,hypot:ri,exp:Na,log:cc,abs:ai}=Math,_n=(i,t,e)=>i<t?t:i>e?e:i,Mp=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,xy=i=>1-(1-i)**3,du=i=>(i=(i+os)%(2*os),i<0?i+os:i-os),hc=class{constructor(t,e,n){this.W=t,this.el=e,this.on=n,this.s={x:0,z:10,D:1900,a:0,p:.7,f:30},this.in={l:0,r:0,t:0,b:0},this.ins={...this.in},this.v={x:0,z:0,a:0,p:0},this.k=0,this.st=null,this.home=null,this.tw=null,this.pt=new Map,this.ray=new ma,this.idle=0,this.spin=!1,this.q0=new Ln,this.q1=new Ln,this.p1=new G,this.m=new Te,this.bind()}limits(){let t=this.s;t.D=_n(t.D,46,this.maxD||3400),t.p=_n(t.p,.16,1.5),t.x=_n(t.x,-780,780),t.z=_n(t.z,-270,280)}fit(t,e,n,s,r=14){let a=this.W,o=a.w,l=a.h,c=nn(160,o-this.in.l-this.in.r),f=nn(160,l-this.in.t-this.in.b),u=new je(n,o/l,1,9e3),h=new G,d=0,p=0,x=1;for(let _ of s)d+=_[0]/s.length,p+=_[2]/s.length;for(let _ of s)x=nn(x,ri(_[0]-d,_[2]-p));let g=x/Math.tan(n*os/360)*1.5*nn(1,l/o),m=(_,b,S)=>{let E=a.g.at(_,b);u.position.set(_+S*pn(e)*dn(t),E+S*dn(e),b+S*pn(e)*pn(t)),u.lookAt(_,E,b),u.updateMatrixWorld(),u.updateProjectionMatrix();let M=9,v=-9,y=9,C=-9;for(let A of s)h.set(A[0],A[1],A[2]).project(u),M=Mr(M,h.x),v=nn(v,h.x),y=Mr(y,h.y),C=nn(C,h.y);return[M,v,y,C]};for(let _=0;_<r;_++){let b=m(d,p,g),S=(b[1]-b[0])*o/2/c,E=(b[3]-b[2])*l/2/f,M=(b[0]+b[1])/2,v=(b[2]+b[3])/2;g*=_n(nn(S,E)**.9,.62,1.6);let y=g*Math.tan(n*os/360),C=M*y*o/l,A=v*y/nn(.35,dn(e));d+=C*pn(t)-A*dn(t),p+=-C*dn(t)-A*pn(t)}return{x:d,z:p,D:g,a:t,p:e,f:n}}whole(t){let e=this.W.b.bd,n=e.length/2,s=[];for(let r=0;r<n;r+=6){let a=e[2*r]/39.9-820,o=e[2*r+1]/39.9-320;s.push([a,this.W.g.at(a,o)+4,o],[a,-20,o])}return this.fit(t,this.home.p,this.home.f,s,14)}setHome(){let t=this.W.b.bd,e=t.length/2,n=[];for(let c=0;c<e;c+=6){let f=t[2*c]/39.9-820,u=t[2*c+1]/39.9-320;n.push([f,this.W.g.at(f,u)+4,u],[f,-20,u])}let s=this.W.w-this.in.l-this.in.r,r=this.W.h-this.in.t-this.in.b,a=s/r;this.port=a<1.02;let o=this.port?{r:[1.1,1.75],p:.84,f:36}:{r:[-.34,-.1],p:.74,f:30},l=null;for(let c=o.r[0];c<=o.r[1]+.001;c+=.055){let f=this.fit(c,o.p,o.f,n,7);(!l||f.D<l.D)&&(l=f)}return this.home=this.fit(l.a,o.p,o.f,n,16),this.maxD=this.home.D*1.35,this.home}busy(){return!!this.tw}fly(t,{ms:e=1500,flat:n=!1,then:s}={}){let r={...this.s},a={...this.s,...t};a.a=r.a+du(a.a-r.a);let o=ri(a.x-r.x,a.z-r.z),l=n?0:_n(cc(1+o/(.9*nn(r.D,a.D)))*.55,0,.5);if(this.v={x:0,z:0,a:0,p:0},this.on.still||e<=0){Object.assign(this.s,a),this.apply(),this.on.move(),s&&s();return}this.tw={f:r,t:a,lift:l,t0:0,ms:e,then:s},this.on.wake()}stand(t,e,n,s,r=2200){this.st={x:t,z:e,e:n,a:s,p:-.03,f:64,te:n},this.kt=1,this.kms=this.on.still?0:r,this.on.wake()}leave(t=1500){this.kt=0,this.kms=this.on.still?0:t,this.on.wake()}step(t){let e=!1,n=this.s,s=this.v;for(let r in this.in){let a=this.in[r]-this.ins[r];ai(a)>.4?(this.ins[r]+=this.on.still?a:a*(1-Na(-t*9)),e=!0):this.ins[r]=this.in[r]}if(this.tw){let r=this.tw;r.t0+=t*1e3;let a=Mr(1,r.t0/r.ms),o=Mp(a);for(let l of["x","z","a","p","f"])n[l]=r.f[l]+(r.t[l]-r.f[l])*o;n.D=Na(cc(r.f.D)+(cc(r.t.D)-cc(r.f.D))*o+r.lift*dn(os*o)),e=!0,a>=1&&(this.tw=null,r.then&&r.then())}else if(!this.pt.size)if(ri(s.x,s.z)>.4||ai(s.a)>.002||ai(s.p)>.002){n.x+=s.x*t,n.z+=s.z*t,n.a+=s.a*t,n.p+=s.p*t;let r=Na(-t*4.2);s.x*=r,s.z*=r,s.a*=r,s.p*=r,this.limits(),e=!0}else this.spin&&!this.on.still&&(n.a+=t*.035,e=!0);return this.kt!==void 0&&this.k!==this.kt&&(this.k=this.kms?_n(this.k+(this.kt>this.k?1:-1)*t*1e3/this.kms,0,1):this.kt,e=!0,this.k===0&&(this.st=null),this.on.stand(this.k)),this.st&&ai(this.st.te-this.st.e)>.01&&(this.st.e+=(this.st.te-this.st.e)*(1-Na(-t*3.5)),e=!0),e&&this.apply(),e}apply(){let t=this.W,e=t.cam,n=this.s,s=t.g,r=s.at(n.x,n.z);e.aspect=t.w/t.h,e.position.set(n.x+n.D*pn(n.p)*dn(n.a),r+n.D*dn(n.p),n.z+n.D*pn(n.p)*pn(n.a));let a=s.at(_n(e.position.x,-800,800),_n(e.position.z,-300,300))+5;e.position.y<a&&(e.position.y=a),e.up.set(0,1,0),e.lookAt(n.x,r,n.z);let o=n.f,l=nn(.6,n.D*.02),c=n.a;if(this.k>0&&this.st){let d=this.st,p=Mp(this.k);this.p1.set(d.x,s.at(d.x,d.z)+d.e,d.z),this.q0.copy(e.quaternion),this.m.lookAt(new G(0,0,0),new G(-dn(d.a)*pn(d.p),dn(d.p),-pn(d.a)*pn(d.p)),e.up),this.q1.setFromRotationMatrix(this.m),e.position.lerp(this.p1,xy(p)),e.quaternion.copy(this.q0).slerp(this.q1,p),o=n.f+(d.f-n.f)*p,l=l+(.12-l)*p,c=p>.5?d.a:n.a}e.fov=o,e.near=l,e.far=9e3;let f=this.ins,u=(f.r-f.l)/2*(1-this.k),h=(f.b-f.t)/2*(1-this.k*.5);u||h?e.setViewOffset(t.w,t.h,u,h,t.w,t.h):e.clearViewOffset(),e.updateProjectionMatrix(),e.updateMatrixWorld(),se.uAz.value.set(pn(c),dn(c)),se.uCam.value.copy(e.position),t.skyMesh.position.copy(e.position),this.k>.55&&this.st?t.fitShadow(this.st.x,this.st.z,190):t.fitShadow(n.x,n.z,n.D),this.on.move()}rayAt(t,e){return this.ray.setFromCamera(new Ht(t/this.W.w*2-1,1-e/this.W.h*2),this.W.cam),this.ray.ray}plane(t,e,n){let s=this.rayAt(t,e),r=(n-s.origin.y)/s.direction.y;return!(r>0)||r>7e3?null:[s.origin.x+s.direction.x*r,s.origin.z+s.direction.z*r]}hit(t,e){let n=this.rayAt(t,e),s=n.origin,r=n.direction,a=this.W.g,o=f=>s.y+r.y*f-a.at(s.x+r.x*f,s.z+r.z*f),l=nn(0,r.y<0?(62-s.y)/r.y:0),c=nn(3,this.s.D*.008);o(l)<0&&(l=0);for(let f=0;f<900;f++){let u=l+c;if(o(u)<0){let h=l,d=u;for(let g=0;g<14;g++){let m=(h+d)/2;o(m)<0?d=m:h=m}let p=s.x+r.x*d,x=s.z+r.z*d;return ai(p)>812||ai(x)>312?null:[p,x]}if(l=u,s.y+r.y*l<-40)return null}return null}zoomAt(t,e,n){let s=this.s,r=this.W.g.at(s.x,s.z),a=this.plane(t,e,r);s.D*=n,this.limits(),this.apply();let o=this.plane(t,e,r);if(a&&o){let l=_n(1.6-s.p,.4,1);s.x+=(a[0]-o[0])*l,s.z+=(a[1]-o[1])*l,this.limits(),this.apply()}}turning(){return this.s.D>this.home.D*.62}bind(){let t=this.el,e=this.pt,n=u=>{let h=t.getBoundingClientRect();return[u.clientX-h.left,u.clientY-h.top]},s=null,r=0,a=0,o=0,l=null,c=()=>{let u=[...e.values()];if(this.v={x:0,z:0,a:0,p:0},u.length===1){let[h,d]=u[0].c,p=this.s;s={n:1,x:h,y:d,x0:h,y0:d,s:{...p},turn:u[0].b===2||u[0].sh||this.turning(),y0g:this.W.g.at(p.x,p.z),t:performance.now()},s.g=this.plane(h,d,s.y0g)}else if(u.length>1){let[h,d]=[u[0].c,u[1].c];s={n:2,d:ri(h[0]-d[0],h[1]-d[1]),r:Math.atan2(d[1]-h[1],d[0]-h[0]),mx:(h[0]+d[0])/2,my:(h[1]+d[1])/2,mode:0,my0:(h[1]+d[1])/2,d0:ri(h[0]-d[0],h[1]-d[1])}}};t.addEventListener("contextmenu",u=>u.preventDefault()),t.addEventListener("pointerdown",u=>{if(this.on.lock&&this.on.lock())return;try{t.setPointerCapture(u.pointerId)}catch{}let h=n(u);e.set(u.pointerId,{c:h,b:u.button,sh:u.shiftKey||u.ctrlKey}),this.spin=!1,this.idle=0,this.tw&&(this.tw=null),e.size===1?l={x:h[0],y:h[1],t:performance.now(),ok:u.button===0}:l=null,c(),this.on.touch(),this.on.wake()}),t.addEventListener("pointermove",u=>{let h=n(u),d=e.get(u.pointerId);if(!d){this.on.hover(h[0],h[1],u.pointerType);return}let p=performance.now();if(d.c=h,l&&ri(h[0]-l.x,h[1]-l.y)>(u.pointerType==="touch"?9:5)&&(l.ok=!1),!s)return;let x=this.s;if(this.st&&this.k>.5){if(s.n===1){let g=this.st,m=g.f/this.W.h*os/180*1.15;g.a+=(h[0]-s.x)*m,g.p=_n(g.p+(h[1]-s.y)*m,-1.1,1),s.x=h[0],s.y=h[1],this.apply()}else{let g=[...e.values()],m=ri(g[0].c[0]-g[1].c[0],g[0].c[1]-g[1].c[1]);this.st.f=_n(this.st.f*s.d/m,28,80),s.d=m,this.apply()}return}if(s.n===1){let g=h[0]-s.x,m=h[1]-s.y,_=nn(8,p-s.t)/1e3;if(s.t=p,s.turn){let b=2.6/nn(360,Mr(this.W.w,900)),S=1.7/nn(500,this.W.h);x.a-=g*b,x.p+=m*S,this.limits(),this.v.a=this.v.a*.6-.4*g*b/_,this.v.p=this.v.p*.6+.4*m*S/_}else{let b=this.plane(h[0],h[1],s.y0g);if(b&&s.g){let S=s.g[0]-b[0],E=s.g[1]-b[1],M=ri(S,E),v=x.D*.35;M>v&&(S*=v/M,E*=v/M),x.x+=S,x.z+=E,this.limits(),this.v.x=this.v.x*.6+.4*S/_,this.v.z=this.v.z*.6+.4*E/_}}s.x=h[0],s.y=h[1],this.apply()}else{let g=[...e.values()];if(g.length<2)return;let m=g[0].c,_=g[1].c,b=ri(m[0]-_[0],m[1]-_[1]),S=Math.atan2(_[1]-m[1],_[0]-m[0]),E=(m[0]+_[0])/2,M=(m[1]+_[1])/2;if(s.mode||(ai(M-s.my0)>14&&ai(b-s.d0)<18&&ai(dn(S))<.7?s.mode=2:(ai(b-s.d0)>8||ai(du(S-s.r))>.05)&&(s.mode=1)),s.mode===2)x.p+=(M-s.my)*.005,this.limits(),this.apply();else if(s.mode===1){let v=this.W.g.at(x.x,x.z),y=this.plane(s.mx,s.my,v);x.a+=du(S-s.r),x.D*=s.d/b,this.limits(),this.apply();let C=this.plane(E,M,v);if(y&&C){let A=ri(y[0]-C[0],y[1]-C[1]),N=Mr(1,x.D*.5/nn(1,A));x.x+=(y[0]-C[0])*N,x.z+=(y[1]-C[1])*N,this.limits(),this.apply()}}s.mode&&(s.d=b,s.r=S),s.mx=E,s.my=M}this.on.wake()});let f=u=>{if(!e.get(u.pointerId))return;e.delete(u.pointerId);let d=performance.now();if(e.size)c();else if(s&&s.n===1&&d-s.t>70&&(this.v={x:0,z:0,a:0,p:0}),this.st&&(this.v={x:0,z:0,a:0,p:0}),s=null,l&&l.ok&&u.type==="pointerup"&&d-l.t<420){let[p,x]=[l.x,l.y];if(d-r<310&&ri(p-a,x-o)<34&&!this.st){r=0,this.on.dbl();let g={...this.s},m=this.hit(p,x);m&&this.fly({x:g.x+(m[0]-g.x)*.6,z:g.z+(m[1]-g.z)*.6,D:_n(g.D*.5,60,9999)},{ms:520,flat:!0})}else r=d,a=p,o=x,this.on.tap(p,x,u.pointerType)}l=null,this.on.wake()};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f),t.addEventListener("wheel",u=>{if(u.preventDefault(),this.on.lock&&this.on.lock())return;this.spin=!1,this.tw=null;let h=n(u),d=Na(_n(u.deltaY*(u.deltaMode===1?18:1),-240,240)*(u.ctrlKey?.008:.0014));this.st?(this.st.f=_n(this.st.f*d,28,80),this.apply()):this.zoomAt(h[0],h[1],d),this.on.touch(),this.on.wake()},{passive:!1}),t.addEventListener("keydown",u=>{let h=this.s,d=u.key,p=h.D*.08,x=!0;this.st?d==="ArrowLeft"?this.st.a+=.12:d==="ArrowRight"?this.st.a-=.12:d==="ArrowUp"?this.st.p=Mr(1,this.st.p+.08):d==="ArrowDown"?this.st.p=nn(-1.1,this.st.p-.08):x=!1:d==="+"||d==="="?h.D*=.8:d==="-"?h.D*=1.25:d==="ArrowLeft"?u.shiftKey?h.a-=.12:(h.x-=pn(h.a)*p,h.z+=dn(h.a)*p):d==="ArrowRight"?u.shiftKey?h.a+=.12:(h.x+=pn(h.a)*p,h.z-=dn(h.a)*p):d==="ArrowUp"?u.shiftKey?h.p+=.08:(h.x-=dn(h.a)*p,h.z-=pn(h.a)*p):d==="ArrowDown"?u.shiftKey?h.p-=.08:(h.x+=dn(h.a)*p,h.z+=pn(h.a)*p):x=!1,x&&(u.preventDefault(),this.spin=!1,this.tw=null,this.limits(),this.apply(),this.on.wake())})}};var{hypot:Ls,min:oi,max:An,abs:Fe,sin:_y,cos:ZS,atan2:KS,PI:yy,round:wr}=Math,br=3.35,Sr=i=>({value:i}),pu=[[.95,.93,.88],[.9,.82,.68],[.84,.71,.52],[.86,.72,.63]],bp={f:2,s:.62,r:0,c:1,p:1,t:1};function My(i){let t=i.r,e=t.length/2,n=0;for(let h=0;h<e;h++){let d=(h+1)%e;n+=t[2*h]*t[2*d+1]-t[2*d]*t[2*h+1]}let s=n>0?1:-1,r=[];for(let h=0;h<e;h++){let d=(h+1)%e,p=t[2*h],x=t[2*h+1],g=t[2*d],m=t[2*d+1],_=Ls(g-p,m-x);if(_<.3)continue;let b=-(m-x)/_*s,S=(g-p)/_*s,E=0;for(let M of i.fr)b*M[6]+S*M[7]<-.93&&Fe((M[4]-p)*b+(M[5]-x)*S)<2.2&&(E=M[3]||12);r.push({x0:p,z0:x,x1:g,z1:m,l:_,ix:b,iz:S,st:E})}let a=i.fr.filter(h=>h[3]).sort((h,d)=>d[3]*1.2+d[0]*.2-h[3]*1.2-h[0]*.2)[0]||i.fr[0],o=-a[6],l=-a[7],c=r.filter(h=>{let d=Fe(h.ix*o+h.iz*l);return d>.93||d<.36}).sort((h,d)=>d.l-h.l)[0];if(c){let h=c.ix*o+c.iz*l;if(Fe(h)>.7)o=c.ix*Math.sign(h),l=c.iz*Math.sign(h);else{let d=-c.iz*o+c.ix*l;o=-c.iz*Math.sign(d),l=c.ix*Math.sign(d)}}let f=l,u=-o;return{E:r,F:a,ux:f,uz:u,vx:o,vz:l,o:[a[4],a[5]],P:[...Array(e).keys()].map(h=>[t[2*h],t[2*h+1]])}}var by=(i,t,e,n,s,r)=>{let a=0,o=1,l=e-i,c=n-t;for(let[d,p]of[[-l,i+s],[l,s-i],[-c,t+r],[c,r-t]])if(Fe(d)<1e-9)p<0&&(a=2);else{let x=p/d;d<0?a=An(a,x):o=oi(o,x)}if(a<=o)return 0;let f=(d,p)=>Ls(An(Fe(d)-s,0),An(Fe(p)-r,0)),u=oi(f(i,t),f(e,n)),h=l*l+c*c;for(let[d,p]of[[-s,-r],[s,-r],[s,r],[-s,r]]){let x=An(0,oi(1,((d-i)*l+(p-t)*c)/h));u=oi(u,Ls(i+l*x-d,t+c*x-p))}return u};function mu(i,t){let e=My(i),{ux:n,uz:s,vx:r,vz:a,o,E:l}=e,c=(P,L)=>[(P-o[0])*n+(L-o[1])*s,(P-o[0])*r+(L-o[1])*a],f=e.P.map(P=>c(P[0],P[1])),u=f.flat(),h=l.map(P=>{let L=c(P.x0,P.z0),B=c(P.x1,P.z1);return{a:L,b:B,nu:P.ix*n+P.iz*s,nv:P.ix*r+P.iz*a,s:P.st?4:3}}),d=oi(...f.map(P=>P[0])),p=An(...f.map(P=>P[0])),x=oi(...f.map(P=>P[1])),g=An(...f.map(P=>P[1])),m=(P,L,B,H)=>{if(!Si(u,P,L))return!1;for(let z of h)if((P-z.a[0])*z.nu+(L-z.a[1])*z.nv-Fe(z.nu)*B/2-Fe(z.nv)*H/2<z.s-.01&&by(z.a[0]-P,z.a[1]-L,z.b[0]-P,z.b[1]-L,B/2,H/2)<z.s-.01)return!1;return!0},_=(P,L=.8)=>{let B=null;for(let H of[1.45,1.25,1.05,1.7,.88,2,.72,.6,2.4]){let z=Math.sqrt(P*H),O=P/z;if(!(O<7.2||z<7.2)){for(let X=x+O/2;X<=g-O/2+.01;X+=L)for(let W=d+z/2;W<=p-z/2+.01;W+=L)if(m(W,X,z,O)){let Z=X*1+Fe(W-(d+p)/2)*.35+Fe(H-1.3)*5;(!B||Z<B.s)&&(B={s:Z,cu:W,cv:X,w:z,d:O})}}}return B},b=i.a||i.wh[0]*i.wh[1]*i.sq,S=60,E=oi(b*.52,620);if(i._mx===void 0){for(let P=0;P<8;P++){let L=(S+E)/2;_(L,1.1)?S=L:E=L}i._mx=S}S=i._mx;let M=Math.floor(S/5)*5,v=An(80,Math.ceil(M*.42/5)*5),y=wr((v+(M-v)*t.s)/5)*5,C=_(y)||_(S);if(!C)return null;let A=t.f===3?.52:1,N=wr(y*oi(t.f,2)+(t.f===3?y*A:0)-(t.f>1?C.w*.36*3:0));return{fr:e,h:C,A:y,amin:v,amax:M,total:N,area:b,garden:An(0,wr(b-y-(t.p?28:0))),cover:wr(y/b*100)}}var uc=class{constructor(){this.P=[],this.N=[],this.U=[],this.M=[],this.S=[],this.B=[],this.I=[],this.b=0}quad(t,e,n,s,r,a,o,l){let c=this.P.length/3;for(let d of[t,e,n,s])this.P.push(...d);for(let d=0;d<4;d++)this.N.push(...r),this.U.push(...a[d]),this.M.push(o),this.S.push(l),this.B.push(this.b);let f=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],u=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],h=[f[1]*u[2]-f[2]*u[1],f[2]*u[0]-f[0]*u[2],f[0]*u[1]-f[1]*u[0]];h[0]*r[0]+h[1]*r[1]+h[2]*r[2]>=0?this.I.push(c,c+1,c+2,c,c+2,c+3):this.I.push(c,c+2,c+1,c,c+3,c+2)}tri(t,e,n,s,r,a){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],l=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],c=[o[1]*l[2]-o[2]*l[1],o[2]*l[0]-o[0]*l[2],o[0]*l[1]-o[1]*l[0]],f=Ls(...c)||1;c=c.map(p=>p/f);let u=[t,e,n],h=s;c[1]<0&&(c=c.map(p=>-p),u=[t,n,e],h=[s[0],s[2],s[1]]);let d=this.P.length/3;for(let p=0;p<3;p++)this.P.push(...u[p]),this.N.push(...c),this.U.push(...h[p]),this.M.push(r),this.S.push(a),this.B.push(this.b);this.I.push(d,d+1,d+2)}geo(){let t=new Re,e=(n,s,r)=>t.setAttribute(n,new Gt(s,r));return e("position",this.P,3),e("normal",this.N,3),e("aU",this.U,2),e("aM",this.M,1),e("aS",this.S,1),e("aB",this.B,1),t.setIndex(this.I),t}},fc=class{constructor(t){this.W=t,this.g=new In,this.g.visible=!1,t.scene.add(this.g),this.k=1,this.yU={uH:Sr(new Ae),uF:Sr(new Ae),uO:Sr(new Ht),uPool:Sr(new Ae),uDr:Sr(new G),uIn:Sr(1)},this.yM=si(new xn({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),{key:"yard",u:this.yU,fp:"uniform vec4 uH,uF,uPool;uniform vec2 uO;uniform vec3 uDr;float bx(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}",fc:`vec2 q=vW.xz-uO;vec2 p=vec2(dot(q,uF.xy),dot(q,uF.zw));float px=length(fwidth(vW.xz))*.7+.01;
      vec3 k=vec3(.27,.40,.13);float st=sin(p.y*2.1);k*=1.+.07*smoothstep(-.2,.2,st)+(vn(vW.xz*.9)-.5)*.22+(vn(vW.xz*4.)-.5)*.10;
      float h=bx(p-uH.xy,uH.zw);float path=1.-smoothstep(-px,px,h-2.0);vec2 dq=vec2(p.x-uDr.x,p.y-uDr.z*.5);path=max(path,1.-smoothstep(-px,px,bx(dq,vec2(uDr.y,uDr.z*.5+.6))));
      float walk=1.-smoothstep(-px,px,bx(vec2(p.x-uH.x,p.y-uH.y*.5),vec2(.85,uH.y*.5+.6)));path=max(path,walk);
      vec2 til=abs(fract(vW.xz*.0+p/1.2)-.5);vec3 pv=vec3(.80,.73,.61)*(.94+.1*h21(floor(p/1.2)));pv*=1.-.13*smoothstep(.46,.49,max(til.x,til.y))*(1.-smoothstep(.15,.6,px));k=mix(k,pv,path);
      float bed=smoothstep(.0,.25,-abs(h-2.35)+.32)*(1.-path);k=mix(k,mix(vec3(.16,.30,.09),vec3(.75,.30,.38),step(.62,vn(vW.xz*3.1))),bed*.9);
      float wq=0.;if(uPool.z>0.){float d=bx(p-uPool.xy,uPool.zw);k=mix(k,vec3(.88,.83,.73),1.-smoothstep(-px,px,d-1.5));float w=1.-smoothstep(-px,px,d);wq=w;float c=vn(p*1.7+uTime*.45)+vn(p*2.9-uTime*.33);vec3 wa=mix(vec3(.05,.42,.52),vec3(.10,.60,.68),smoothstep(-2.2,.0,d));wa=mix(wa,vec3(.8,.97,1.),smoothstep(1.18,1.5,c)*.6);k=mix(k,wa,w);}
      diffuseColor.rgb=k;float sh=1.-.45*exp(-max(h,0.)*.55);ao0=mix(aoAt(vW.xz),1.,.6)*sh;`,fe:"{totalEmissiveRadiance+=wq*vec3(.03,.42,.52)*uNight*1.5;float l=exp(-max(h,0.)*.30)*uWin;totalEmissiveRadiance+=diffuseColor.rgb*l*vec3(1.0,.66,.34)*.8;}"})}clear(){for(let t of[...this.g.children])this.g.remove(t),t.geometry&&!t.userData.keep&&t.geometry.dispose()}show(t,e,n){let s=this.W,r=s.g,a=mu(e,n);if(this.clear(),this.g.visible=!!a,this.pl=a,!a)return null;let{fr:o,h:l}=a,{ux:c,uz:f,vx:u,vz:h,o:d}=o,p=(nt,st,pt)=>[d[0]+nt*c+st*u,pt,d[1]+nt*f+st*h],x=(nt,st)=>{let pt=p(nt,st,0);return r.at(pt[0],pt[2])},{cu:g,cv:m,w:_,d:b}=l,S=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([nt,st])=>x(g+nt*_/2,m+st*b/2)),E=oi(...S)-1,M=(S[0]+S[1])/2,v=An(M,(M+An(...S))/2)+.35,y=253+n.c*0,C=252,A=new uc;A.b=E,se.uVS.value.setRGB(...pu[n.c]);let N=(nt,st)=>[nt*c+st*u,0,nt*f+st*h],P=(nt,st,pt,vt,Ot,Lt,$t,Qt,xe="")=>{[[nt,pt,st,pt,0,-1],[st,pt,st,vt,1,0],[st,vt,nt,vt,0,1],[nt,vt,nt,pt,-1,0]].forEach(([ie,Kt,Jt,rt,de,It],bt)=>{if(xe.includes(bt))return;let R=Ls(Jt-ie,rt-Kt),w=$t===0&&R>1.7?An(1,wr(R/3.6)):$t===0?0:R;A.quad(p(ie,Kt,Ot),p(ie,Kt,Lt),p(Jt,rt,Lt),p(Jt,rt,Ot),N(de,It),[[0,Ot-v],[0,Lt-v],[w,Lt-v],[w,Ot-v]],$t,C)}),Qt!=null&&A.quad(p(nt,pt,Lt),p(st,pt,Lt),p(st,vt,Lt),p(nt,vt,Lt),[0,1,0],[[nt,pt],[st,pt],[st,vt],[nt,vt]],Qt,C)},L=(nt,st,pt,vt,Ot,Lt)=>{Lt.includes("f")&&P(nt,st,pt,pt+.22,Ot,Ot+.95,3,3),Lt.includes("b")&&P(nt,st,vt-.22,vt,Ot,Ot+.95,3,3),Lt.includes("l")&&P(nt,nt+.22,pt,vt,Ot,Ot+.95,3,3),Lt.includes("r")&&P(st-.22,st,pt,vt,Ot,Ot+.95,3,3)},B=(nt,st,pt,vt,Ot)=>{nt-=.55,st+=.55,pt-=.55,vt+=.55;let Qt=st-nt,xe=vt-pt,D=oi(Qt,xe)/2,ie=D*.44,Kt=Ot-.12;P(nt,st,pt,vt,Kt-.16,Kt,3,null);let Jt=p(nt,pt,Kt),rt=p(st,pt,Kt),de=p(st,vt,Kt),It=p(nt,vt,Kt);if(Qt>=xe){let bt=p(nt+D,pt+D,Kt+ie),R=p(st-D,pt+D,Kt+ie),w=(it,...et)=>et,V=(it,et)=>A.tri(it[0],it[1],it[2],et,1,C);V([Jt,rt,R],[[0,0],[Qt,0],[Qt-D,D]]),V([Jt,R,bt],[[0,0],[Qt-D,D],[D,D]]),V([de,It,bt],[[0,0],[Qt,0],[Qt-D,D]]),V([de,bt,R],[[0,0],[Qt-D,D],[D,D]]),V([rt,de,R],[[0,0],[xe,0],[D,D]]),V([It,Jt,bt],[[0,0],[xe,0],[D,D]])}else{let bt=p(nt+D,pt+D,Kt+ie),R=p(nt+D,vt-D,Kt+ie),w=(V,it)=>A.tri(V[0],V[1],V[2],it,1,C);w([rt,de,R],[[0,0],[xe,0],[xe-D,D]]),w([rt,R,bt],[[0,0],[xe-D,D],[D,D]]),w([It,Jt,bt],[[0,0],[xe,0],[xe-D,D]]),w([It,bt,R],[[0,0],[xe-D,D],[D,D]]),w([Jt,rt,bt],[[0,0],[Qt,0],[D,D]]),w([de,It,R],[[0,0],[Qt,0],[D,D]])}return Kt+ie},H=g-_/2,z=g+_/2,O=m-b/2,X=m+b/2,W=n.f,Z=v+br,ct=v+2*br,ut=_*.36,zt=3,K=n.r===0;P(H,z,O,X,E,Z,0,2);let ht=g-_*.13;P(ht-1.9,ht+1.9,O-1.7,O+.02,v+2.75,v+3.05,3,3);for(let nt of[-1.65,1.65])P(ht+nt-.17,ht+nt+.17,O-1.6,O-1.26,E,v+2.75,3,null);P(ht-1.95,ht+1.95,O-1.8,O+.02,E,v+.02,3,3);{let nt=x(ht,O-2.6);for(let st=0;st<8&&v-.17*(st+1)>nt+.03;st++)P(ht-1.3,ht+1.3,O-1.8-.33*(st+1),O-1.8-.33*st,E,v-.17*(st+1),3,3)}P(ht-.62,ht+.62,O-.05,O+.02,v,v+2.35,9,null);let St=(nt,st,pt,vt,Ot,Lt)=>{let $t=pt;A.quad(p(nt,$t,vt),p(nt,$t,Ot),p(st,$t,Ot),p(st,$t,vt),N(0,Lt),[[0,0],[0,Ot-vt],[st-nt,Ot-vt],[st-nt,0]],8,C)};St(ht+2.4,oi(z-.5,ht+2.4+_*.3),O-.05,v+.12,v+2.7,-1),St(g-_*.28,g+_*.28,X+.05,v+.1,v+2.75,1);let Ct=Z;if(W===1)K?Ct=B(H,z,O,X,Z):(L(H,z,O,X,Z,"fblr"),Ct=Z+.95);else{P(H,z-ut,O,X,Z,ct,0,2),P(z-ut,z,O+zt,X,Z,ct,0,2,"3"),A.quad(p(z-ut,O,Z),p(z-ut,O,ct),p(z-ut,O+zt,ct),p(z-ut,O+zt,Z),N(1,0),[[0,br],[0,2*br],[1,2*br],[1,br]],0,C),L(z-ut,z,O,O+zt,Z,"fr"),St(z-ut+.5,z-.5,O+zt-.05,Z+.1,Z+2.6,-1);for(let nt=0;nt<5;nt++)P(z-ut+.1,z-.05,O+.25+nt*.62,O+.37+nt*.62,Z+2.75,Z+2.9,9,9);if(P(z-.2,z-.05,O+.1,O+.25,Z,Z+2.75,9,null),P(z-ut,z,O+.08,O+.25,Z+2.6,Z+2.77,9,9),W===2)if(K)Ct=B(H,z-ut,O,X,ct),Ct=An(Ct,B(z-ut-.3,z,O+zt,X,ct-.02));else{L(H,z-ut,O,X,ct,"fbl"),L(z-ut,z,O+zt,X,ct,"fbr"),L(z-ut-.22,z-ut,O,O+zt,ct,"r"),Ct=ct+.95;let nt=[H+_*.62,O+b*.72];P(nt[0]-2,nt[0]+2,nt[1]-1.7,nt[1]+1.7,ct,ct+2.6,3,2)}else{let nt=ct+2.95,st=H+_*.08,pt=H+_*.7,vt=O+b*.32,Ot=X-.02;L(H,z-ut,O,X,ct,"fl"),L(z-ut,z,O+zt,X,ct,"fr"),L(H,z,O,X,ct,"b"),P(st,pt,vt,Ot,ct,nt,0,2),St(st+.8,pt-.8,vt-.05,ct+.1,ct+2.55,-1);for(let Lt=0;Lt<6;Lt++)P(st,pt,vt-3.3+Lt*.62,vt-3.18+Lt*.62,ct+2.6,ct+2.74,9,9);for(let Lt of[st+.1,pt-.25])P(Lt,Lt+.15,vt-3.3,vt-3.15,ct,ct+2.6,9,null);K?Ct=B(st,pt,vt,Ot,nt):(L(st,pt,vt,Ot,nt,"fblr"),Ct=nt+.95)}}let ft=new ye(A.geo(),s.houseM.material);ft.castShadow=ft.receiveShadow=!0,ft.customDepthMaterial=s.houseM.customDepthMaterial,ft.frustumCulled=!1;let Vt=new In;Vt.position.y=E,ft.position.y=-E,Vt.add(ft),this.g.add(Vt),this.hold=Vt;let Me=s.tileGeo(t),Nt=new ye(Me,this.yM);Nt.receiveShadow=!0,Nt.renderOrder=1,this.g.add(Nt),this.yU.uH.value.set(g,m,_/2,b/2),this.yU.uF.value.set(c,f,u,h),this.yU.uO.value.set(d[0],d[1]),this.yU.uDr.value.set(z-1.7,1.75,m),this.pool=null;let ae=(nt,st,pt)=>{let vt=p(nt,st,0);return[[-pt[0],-pt[1]],[pt[0],-pt[1]],[pt[0],pt[1]],[-pt[0],pt[1]]].every(Lt=>{let $t=p(nt+Lt[0],st+Lt[1],0);return Si(e.r,$t[0],$t[2])})};if(n.p){let nt=null;for(let st of[[4.2,2.1],[2.1,4.2],[3.4,1.8],[1.8,3.4]]){for(let pt=-1;pt<48;pt+=.8)for(let vt=g-34;vt<g+34;vt+=.8){if(Fe(vt-g)<_/2+st[0]+2.6&&Fe(pt-m)<b/2+st[1]+2.6||Fe(vt-(z-1.7))<st[0]+2.4&&pt<m||!ae(vt,pt,[st[0]+1.9,st[1]+1.9]))continue;let Ot=(pt>m?0:14)+Fe(vt-g)*.4+Fe(pt-(m+b/2+st[1]+3.2))*.6;(!nt||Ot<nt.s)&&(nt={s:Ot,u:vt,v:pt,r:st})}if(nt)break}this.pool=nt}this.yU.uPool.value.set(...this.pool?[this.pool.u,this.pool.v,...this.pool.r]:[0,0,0,0]);let oe=new uc;oe.b=E;let qt=o.P;for(let nt=0;nt<qt.length;nt++){let st=qt[nt],pt=qt[(nt+1)%qt.length],vt=Ls(pt[0]-st[0],pt[1]-st[1]),Ot=An(1,wr(vt/3));for(let Lt=0;Lt<Ot;Lt++){let $t=[st[0]+(pt[0]-st[0])*Lt/Ot,st[1]+(pt[1]-st[1])*Lt/Ot],Qt=[st[0]+(pt[0]-st[0])*(Lt+1)/Ot,st[1]+(pt[1]-st[1])*(Lt+1)/Ot],xe=($t[0]+Qt[0])/2-d[0],D=($t[1]+Qt[1])/2-d[1],ie=xe*c+D*f;if(xe*u+D*h<m-b/2&&(Fe(ie-(z-1.7))<2.6||Fe(ie-g)<1.5))continue;let Jt=(pt[1]-st[1])/vt,rt=-(pt[0]-st[0])/vt,de=r.at($t[0],$t[1]),It=r.at(Qt[0],Qt[1]),bt=.11,R=1.25;for(let w of[1,-1])oe.quad([$t[0]+Jt*bt*w,de-.3,$t[1]+rt*bt*w],[$t[0]+Jt*bt*w,de+R,$t[1]+rt*bt*w],[Qt[0]+Jt*bt*w,It+R,Qt[1]+rt*bt*w],[Qt[0]+Jt*bt*w,It-.3,Qt[1]+rt*bt*w],[Jt*w,0,rt*w],[[0,0],[0,1],[1,1],[1,0]],3,C);oe.quad([$t[0]+Jt*bt,de+R,$t[1]+rt*bt],[Qt[0]+Jt*bt,It+R,Qt[1]+rt*bt],[Qt[0]-Jt*bt,It+R,Qt[1]-rt*bt],[$t[0]-Jt*bt,de+R,$t[1]-rt*bt],[0,1,0],[[0,0],[1,0],[1,1],[0,1]],3,C)}}if(oe.P.length){let nt=new ye(oe.geo(),s.houseM.material);nt.castShadow=nt.receiveShadow=!0,nt.customDepthMaterial=s.houseM.customDepthMaterial,nt.frustumCulled=!1,this.g.add(nt)}if(n.t){let nt=[[],[]],st=+t*7919,pt=()=>(st=st*16807%2147483647,st/2147483647);for(let vt=0;vt<qt.length;vt++){let Ot=qt[vt],Lt=qt[(vt+1)%qt.length],$t=Ls(Lt[0]-Ot[0],Lt[1]-Ot[1]);for(let Qt=2.4;Qt<$t-1.6;Qt+=3.3+pt()*1.4){let xe=Ot[0]+(Lt[0]-Ot[0])*Qt/$t,D=Ot[1]+(Lt[1]-Ot[1])*Qt/$t,ie=-(Lt[1]-Ot[1])/$t,Kt=(Lt[0]-Ot[0])/$t;Si(e.r,xe+ie*1.5,D+Kt*1.5)||(ie=-ie,Kt=-Kt);let Jt=xe+ie*1.7,rt=D+Kt*1.7;if(!Si(e.r,Jt,rt))continue;let de=(Jt-d[0])*c+(rt-d[1])*f,It=(Jt-d[0])*u+(rt-d[1])*h;if(It<m-b/2&&(Fe(de-(z-1.7))<3.6||Fe(de-g)<2.6)||Fe(de-g)<_/2+1.9&&Fe(It-m)<b/2+1.9||this.pool&&Fe(de-this.pool.u)<this.pool.r[0]+2.2&&Fe(It-this.pool.v)<this.pool.r[1]+2.2)continue;let bt=pt()<.55?1:0;nt[bt].push([Jt,rt,bt?.95:1.75+pt()*.5,bt?4.6+pt()*1.6:3.9+pt()*1.3,pt()*16])}}[1,2].forEach((vt,Ot)=>{if(!nt[Ot].length)return;let Lt=s.treeMs.find(ie=>ie.material===s.treeMats[vt]),$t=new Qn;for(let ie of["position","normal","aK"])$t.setAttribute(ie,Lt.geometry.getAttribute(ie));$t.setIndex(Lt.geometry.index);let Qt=new Float32Array(nt[Ot].length*4),xe=new Float32Array(nt[Ot].length*2);nt[Ot].forEach((ie,Kt)=>{Qt.set([ie[0],r.at(ie[0],ie[1]),ie[1],ie[4]],4*Kt),xe.set([ie[2],ie[3]],2*Kt)}),$t.setAttribute("iP",new un(Qt,4)),$t.setAttribute("iS",new un(xe,2)),$t.instanceCount=nt[Ot].length;let D=new ye($t,Lt.material);D.castShadow=D.receiveShadow=!0,D.customDepthMaterial=Lt.customDepthMaterial,D.frustumCulled=!1,this.g.add(D)})}return this.top=Ct,this.base=v,s.dirtyShadow=!0,a}hide(){this.clear(),this.g.visible=!1,this.pl=null,this.W.dirtyShadow=!0}grow(t){if(this.hold){let e=t>=1?1:(1-Math.pow(1-t,3))*(1+.1*_y(t*yy)*(1-t));this.hold.scale.y=An(.001,e),this.W.dirtyShadow=!0}}};var Sy=i=>Math.round(i).toLocaleString("en-US"),Rn=Sy,yn={ar:{dir:"rtl",other:"English",otherL:"EN",title:"\u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F \xB7 \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0627\u0644\u062D\u064A\u0651",h1:"\u0627\u062E\u062A\u0631 \u0623\u0631\u0636\u0643 \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F",sub:"\u0645\u062C\u0633\u0651\u0645 \u062D\u064A\u0651 \u0645\u0628\u0646\u064A\u0651 \u0645\u0646 \u0627\u0644\u0645\u062E\u0637\u0637 \u0648\u0645\u0646\u0627\u0633\u064A\u0628 \u0627\u0644\u0634\u0648\u0627\u0631\u0639. \u0627\u0644\u0645\u0633 \u0623\u064A \u0642\u0637\u0639\u0629 \u062E\u0636\u0631\u0627\u0621.",load:"\u0646\u0628\u0646\u064A \u0627\u0644\u0645\u062C\u0633\u0651\u0645",go:"\u0627\u0628\u062F\u0623",ask:"\u0645\u062B\u0627\u0644: \u0632\u0627\u0648\u064A\u0629 \u062D\u0648\u0627\u0644\u064A 700 \u0645\u062A\u0631",askL:"\u0627\u0643\u062A\u0628 \u0645\u0627 \u062A\u0628\u062D\u062B \u0639\u0646\u0647",mic:"\u062A\u062D\u062F\u0651\u062B \u0628\u062F\u0644 \u0627\u0644\u0643\u062A\u0627\u0628\u0629",hear:"\u0623\u0633\u0645\u0639\u0643\u2026",micErr:"\u0627\u0644\u0645\u064A\u0643\u0631\u0648\u0641\u0648\u0646 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0647\u0646\u0627. \u0627\u0643\u062A\u0628 \u0645\u0627 \u062A\u0628\u062D\u062B \u0639\u0646\u0647.",clear:"\u0645\u0633\u062D \u0627\u0644\u0628\u062D\u062B",chips:[["s600","\u0623\u0642\u0644 \u0645\u0646 600 \u0645\xB2"],["corner","\u0632\u0627\u0648\u064A\u0629"],["park","\u0642\u0631\u064A\u0628\u0629 \u0645\u0646 \u0627\u0644\u062D\u062F\u064A\u0642\u0629"],["open","\u0625\u0637\u0644\u0627\u0644\u0629 \u0645\u0641\u062A\u0648\u062D\u0629"],["morning","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D"],["proj","\u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0633\u0643\u0646\u064A\u0629"],["villa","\u0627\u0644\u0641\u064A\u0644\u0627"]],availN:i=>i===1?"\u0642\u0637\u0639\u0629 \u0645\u062A\u0627\u062D\u0629":i===2?"\u0642\u0637\u0639\u062A\u0627\u0646 \u0645\u062A\u0627\u062D\u062A\u0627\u0646":i<=10?`${i} \u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629`:`${i} \u0642\u0637\u0639\u0629 \u0645\u062A\u0627\u062D\u0629`,matchN:i=>i===0?"\u0644\u0627 \u062A\u0648\u062C\u062F \u0642\u0637\u0639\u0629 \u0628\u0647\u0630\u0647 \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A \u0627\u0644\u0622\u0646":i===1?"\u0642\u0637\u0639\u0629 \u0648\u0627\u062D\u062F\u0629 \u062A\u0646\u0627\u0633\u0628\u0643":i===2?"\u0642\u0637\u0639\u062A\u0627\u0646 \u062A\u0646\u0627\u0633\u0628\u0627\u0646\u0643":i<=10?`${i} \u0642\u0637\u0639 \u062A\u0646\u0627\u0633\u0628\u0643`:`${i} \u0642\u0637\u0639\u0629 \u062A\u0646\u0627\u0633\u0628\u0643`,none:"\u062C\u0631\u0651\u0628 \u0645\u0633\u0627\u062D\u0629 \u0623\u0648\u0633\u0639 \u0623\u0648 \u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0642\u0637\u0639\u0629\u060C \u0623\u0648 \u0631\u0627\u0633\u0644\u0646\u0627 \u0644\u0646\u0628\u0644\u063A\u0643 \u0639\u0646\u062F \u062A\u0648\u0641\u0651\u0631 \u0642\u0637\u0639\u0629 \u0645\u0634\u0627\u0628\u0647\u0629.",noneB:"\u0623\u0628\u0644\u063A\u0648\u0646\u064A \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",noneM:i=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0628\u062D\u062B \u0639\u0646 \u0642\u0637\u0639\u0629 \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F \u0628\u0647\u0630\u0647 \u0627\u0644\u0645\u0648\u0627\u0635\u0641\u0627\u062A: ${i}`,sort:"\u0627\u0644\u062A\u0631\u062A\u064A\u0628",sorts:[["asc","\u0627\u0644\u0645\u0633\u0627\u062D\u0629: \u0627\u0644\u0623\u0635\u063A\u0631 \u0623\u0648\u0644\u0627\u064B"],["desc","\u0627\u0644\u0645\u0633\u0627\u062D\u0629: \u0627\u0644\u0623\u0643\u0628\u0631 \u0623\u0648\u0644\u0627\u064B"],["num","\u0631\u0642\u0645 \u0627\u0644\u0642\u0637\u0639\u0629"]],sortBest:"\u0627\u0644\u0623\u0646\u0633\u0628 \u0623\u0648\u0644\u0627\u064B",plot:"\u0642\u0637\u0639\u0629",A:"\u0645\u062A\u0627\u062D\u0629",R:"\u0645\u062D\u062C\u0648\u0632\u0629",m2:"\u0645\xB2",m:"\u0645",jod:"\u062F\u064A\u0646\u0627\u0631",from:i=>`\u062A\u0628\u062F\u0623 \u0645\u0646 ${i} \u062F\u064A\u0646\u0627\u0631`,fromS:i=>`\u0627\u0628\u062A\u062F\u0627\u0621\u064B \u0645\u0646 ${i} \u062F\u064A\u0646\u0627\u0631/\u0645\xB2\u060C \u0648\u0627\u0644\u0633\u0639\u0631 \u0627\u0644\u0646\u0647\u0627\u0626\u064A \u0639\u0646\u062F \u0627\u0644\u062A\u0648\u0627\u0635\u0644`,onReq:"\u0627\u0644\u0633\u0639\u0631 \u0639\u0646\u062F \u0627\u0644\u062A\u0648\u0627\u0635\u0644",wa:"\u0648\u0627\u062A\u0633\u0627\u0628",call:"\u0627\u062A\u0635\u0627\u0644",route:"\u0627\u0644\u0627\u062A\u062C\u0627\u0647\u0627\u062A",share:"\u0645\u0634\u0627\u0631\u0643\u0629",save:"\u0623\u0636\u0641 \u0644\u0642\u0627\u0626\u0645\u062A\u064A",saved:"\u0641\u064A \u0642\u0627\u0626\u0645\u062A\u064A",close:"\u0625\u063A\u0644\u0627\u0642",back:"\u0631\u062C\u0648\u0639",waTop:"\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0623\u0631\u0627\u0636\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F",waPlot:(i,t,e)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u062D\u062C\u0632 / \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0627\u0644\u0642\u0637\u0639\u0629 \u0631\u0642\u0645 ${i}${t?` (${t})`:""} \u0641\u064A \u0645\u0634\u0631\u0648\u0639 \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631
${e}`,waRes:(i,t)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0627\u0644\u0642\u0637\u0639\u0629 \u0631\u0642\u0645 ${i} \u0645\u062D\u062C\u0648\u0632\u0629. \u0623\u0628\u0644\u063A\u0648\u0646\u064A \u0625\u0630\u0627 \u0623\u0635\u0628\u062D\u062A \u0645\u062A\u0627\u062D\u0629.
${t}`,resB:"\u0623\u0628\u0644\u063A\u0648\u0646\u064A \u0625\u0630\u0627 \u0623\u0635\u0628\u062D\u062A \u0645\u062A\u0627\u062D\u0629",stand:"\u0642\u0641 \u0639\u0644\u064A\u0647\u0627",standT:"\u0627\u0644\u0645\u0646\u0638\u0631 \u0645\u0646 \u0627\u0644\u0642\u0637\u0639\u0629",build:"\u0627\u0628\u0646\u0650 \u0639\u0644\u064A\u0647\u0627",buildT:"\u062A\u0635\u0648\u0651\u0631 \u0628\u064A\u062A\u0643",film:"\u0641\u064A\u062F\u064A\u0648 \u062C\u0648\u064A",filmT:i=>`\u0635\u064F\u0648\u0651\u0631 \u0641\u064A ${i}`,filmNote:"\u062D\u062F\u0648\u062F \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u0631\u0633\u0648\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u062A\u0642\u0631\u064A\u0628\u064A\u0629\u060C \u0648\u062D\u0627\u0644\u062A\u0647\u0627 \u0643\u0645\u0627 \u0643\u0627\u0646\u062A \u064A\u0648\u0645 \u0625\u0639\u062F\u0627\u062F\u0647.",shape:"\u0634\u0643\u0644 \u0627\u0644\u0642\u0637\u0639\u0629 \u0648\u0623\u0636\u0644\u0627\u0639\u0647\u0627",appr:"\u2248 \u0637\u0648\u0644 \u0645\u0642\u0627\u0633 \u0645\u0646 \u0627\u0644\u0645\u062E\u0637\u0637",street:i=>`\u0634\u0627\u0631\u0639 ${i} \u0645`,north:"\u0634\u0645\u0627\u0644",facts:"\u0645\u0627 \u064A\u0642\u0648\u0644\u0647 \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0646\u0647\u0627",D:{N:"\u0634\u0645\u0627\u0644\u064A\u0629",NE:"\u0634\u0645\u0627\u0644\u064A\u0629 \u0634\u0631\u0642\u064A\u0629",E:"\u0634\u0631\u0642\u064A\u0629",SE:"\u062C\u0646\u0648\u0628\u064A\u0629 \u0634\u0631\u0642\u064A\u0629",S:"\u062C\u0646\u0648\u0628\u064A\u0629",SW:"\u062C\u0646\u0648\u0628\u064A\u0629 \u063A\u0631\u0628\u064A\u0629",W:"\u063A\u0631\u0628\u064A\u0629",NW:"\u0634\u0645\u0627\u0644\u064A\u0629 \u063A\u0631\u0628\u064A\u0629"},DN:{N:"\u0627\u0644\u0634\u0645\u0627\u0644",NE:"\u0627\u0644\u0634\u0645\u0627\u0644 \u0627\u0644\u0634\u0631\u0642\u064A",E:"\u0627\u0644\u0634\u0631\u0642",SE:"\u0627\u0644\u062C\u0646\u0648\u0628 \u0627\u0644\u0634\u0631\u0642\u064A",S:"\u0627\u0644\u062C\u0646\u0648\u0628",SW:"\u0627\u0644\u062C\u0646\u0648\u0628 \u0627\u0644\u063A\u0631\u0628\u064A",W:"\u0627\u0644\u063A\u0631\u0628",NW:"\u0627\u0644\u0634\u0645\u0627\u0644 \u0627\u0644\u063A\u0631\u0628\u064A"},fFront:"\u0627\u0644\u0648\u0627\u062C\u0647\u0629 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0631\u0639",fFront2:"\u0648\u0627\u062C\u0647\u062A\u0627\u0646 \u0639\u0644\u0649 \u0634\u0627\u0631\u0639\u064A\u0646",fCorner:"\u0632\u0627\u0648\u064A\u0629",fCornerV:(i,t)=>`\u0632\u0627\u0648\u064A\u0629 \u0639\u0644\u0649 \u0634\u0627\u0631\u0639\u064A\u0646: ${i} \u0645 \u0648${t} \u0645`,fSun:"\u0627\u0644\u0634\u0645\u0633 \u0627\u0644\u0645\u0628\u0627\u0634\u0631\u0629",fSunV:(i,t)=>`\u0646\u062D\u0648 ${i} \u0633\u0627\u0639\u0627\u062A \u0641\u064A \u0627\u0644\u0634\u062A\u0627\u0621 \u0648${t} \u0641\u064A \u0627\u0644\u0635\u064A\u0641`,fWalk:"\u0627\u0644\u0645\u0634\u064A \u0625\u0644\u0649 \u0627\u0644\u062D\u062F\u064A\u0642\u0629",fWalkV:(i,t)=>i<=1?"\u0645\u0642\u0627\u0628\u0644 \u0627\u0644\u062D\u062F\u064A\u0642\u0629":`\u0646\u062D\u0648 ${i} ${i<=10?"\u062F\u0642\u0627\u0626\u0642":"\u062F\u0642\u064A\u0642\u0629"} (${t} \u0645)`,fLevel:"\u0641\u0631\u0642 \u0627\u0644\u0645\u0646\u0633\u0648\u0628 \u062F\u0627\u062E\u0644 \u0627\u0644\u0642\u0637\u0639\u0629",fLevelV:(i,t)=>`\u0646\u062D\u0648 ${i} \u0645\u060C \u062A\u0646\u062D\u062F\u0631 \u0646\u062D\u0648 ${t}`,fLevelF:"\u0634\u0628\u0647 \u0645\u0633\u062A\u0648\u064A\u0629",fView:"\u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629 \u0645\u0646 \u0627\u0644\u0637\u0627\u0628\u0642 \u0627\u0644\u0623\u0648\u0644",fViewV:(i,t)=>`\u0645\u0641\u062A\u0648\u062D\u0629 \u0628\u0646\u0633\u0628\u0629 ${i}% \u062A\u0642\u0631\u064A\u0628\u0627\u064B\u060C \u0648\u0623\u0648\u0633\u0639\u0647\u0627 \u0646\u062D\u0648 ${t}`,fNb:"\u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629 \u062A\u0644\u0627\u0635\u0642\u0647\u0627",fGrp:i=>`\u0636\u0645\u0646 \u0645\u062C\u0645\u0648\u0639\u0629 ${i} \u0627\u0644\u0645\u0641\u0636\u0651\u0644\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0633\u0643\u0646\u064A\u0629`,factNote:"\u0623\u0631\u0642\u0627\u0645 \u062A\u0642\u062F\u064A\u0631\u064A\u0629 \u0645\u062D\u0633\u0648\u0628\u0629 \u0645\u0646 \u0627\u0644\u0645\u062E\u0637\u0637 \u0648\u0645\u0646\u0627\u0633\u064A\u0628 \u0627\u0644\u0634\u0648\u0627\u0631\u0639 \u0648\u0627\u0644\u0628\u064A\u0648\u062A \u0627\u0644\u0642\u0627\u0626\u0645\u0629\u060C \u062F\u0648\u0646 \u0627\u062D\u062A\u0633\u0627\u0628 \u0627\u0644\u0623\u0634\u062C\u0627\u0631.",sunBar:"\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0634\u0645\u0633 \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629",sw:"\u0627\u0644\u0634\u062A\u0627\u0621",ss:"\u0627\u0644\u0635\u064A\u0641",off:"\u0627\u0644\u062A\u0646\u0648\u064A\u0647: \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0648\u0627\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0648\u0623\u0637\u0648\u0627\u0644 \u0627\u0644\u0623\u0636\u0644\u0627\u0639 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0647\u0646\u0627 \u0644\u0644\u062A\u0648\u0636\u064A\u062D \u0641\u0642\u0637 \u0648\u0642\u062F \u062A\u062D\u062A\u0648\u064A \u0639\u0644\u0649 \u0623\u062E\u0637\u0627\u0621. \u0627\u0644\u0645\u0631\u062C\u0639 \u0627\u0644\u0631\u0633\u0645\u064A \u0627\u0644\u0648\u062D\u064A\u062F \u0644\u0644\u0645\u0633\u0627\u062D\u0627\u062A \u0648\u0627\u0644\u062D\u062F\u0648\u062F \u0647\u0648 \u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A \u0648\u0633\u0646\u062F \u0627\u0644\u062A\u0633\u062C\u064A\u0644 (\u0627\u0644\u0642\u0648\u0634\u0627\u0646) \u0648\u0645\u062E\u0637\u0637 \u0627\u0644\u0645\u0648\u0642\u0639.",naT:"\u0647\u0630\u0647 \u0627\u0644\u0642\u0637\u0639\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629",eye:["\u0645\u0646 \u0627\u0644\u0623\u0631\u0636","\u0645\u0646 \u0627\u0644\u0637\u0627\u0628\u0642 \u0627\u0644\u0623\u0648\u0644","\u0645\u0646 \u0627\u0644\u0633\u0637\u062D"],eyeH:["1.7","5","8.4"],look:"\u0627\u0633\u062D\u0628 \u0644\u062A\u0646\u0638\u0631 \u062D\u0648\u0644\u0643",turnOn:"\u062D\u0631\u0651\u0643 \u0627\u0644\u0647\u0627\u062A\u0641 \u0644\u062A\u0646\u0638\u0631",exit:"\u062E\u0631\u0648\u062C",standOn:i=>`\u0623\u0646\u062A \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629 ${i}`,standNote:"\u0627\u0644\u0628\u064A\u0648\u062A \u0627\u0644\u0645\u062D\u064A\u0637\u0629 \u062A\u0642\u0631\u064A\u0628\u064A\u0629 \u0627\u0644\u0634\u0643\u0644 \u0648\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639.",bFl:"\u0627\u0644\u0637\u0648\u0627\u0628\u0642",bSize:"\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0637\u0627\u0628\u0642",bRoof:"\u0627\u0644\u0633\u0642\u0641",bRoofs:["\u0642\u0631\u0645\u064A\u062F","\u0645\u0633\u062A\u0648\u064D"],bStone:"\u0627\u0644\u062D\u062C\u0631",stones:["\u0623\u0628\u064A\u0636","\u0643\u0631\u064A\u0645\u064A","\u0631\u0645\u0644\u064A","\u0648\u0631\u062F\u064A"],bPool:"\u0645\u0633\u0628\u062D",bTrees:"\u0623\u0634\u062C\u0627\u0631",bTotal:"\u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0628\u0646\u0627\u0621",bGarden:"\u0627\u0644\u062D\u062F\u064A\u0642\u0629 \u0648\u0627\u0644\u0633\u0627\u062D\u0627\u062A",bCover:"\u0646\u0633\u0628\u0629 \u0627\u0644\u0628\u0646\u0627\u0621 \u0645\u0646 \u0627\u0644\u0623\u0631\u0636",bNote:"\u062A\u0635\u0648\u0651\u0631 \u0623\u0648\u0651\u0644\u064A \u0648\u0644\u064A\u0633 \u0645\u062E\u0637\u0637\u0627\u064B \u0647\u0646\u062F\u0633\u064A\u0627\u064B. \u0627\u0644\u0627\u0631\u062A\u062F\u0627\u062F\u0627\u062A \u0648\u0646\u0633\u0628\u0629 \u0627\u0644\u0628\u0646\u0627\u0621 \u0648\u0639\u062F\u062F \u0627\u0644\u0637\u0648\u0627\u0628\u0642 \u062A\u062D\u062F\u0651\u062F\u0647\u0627 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0645\u0646\u0638\u0651\u0645\u0629 \u0648\u0627\u0644\u0645\u0647\u0646\u062F\u0633.",bSend:"\u0623\u0631\u0633\u0644 \u0627\u0644\u062A\u0635\u0648\u0651\u0631 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",bShot:"\u0635\u0648\u0631\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u0643\u0629",bMsg:(i,t,e,n)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u062A\u0635\u0648\u0651\u0631\u062A \u0628\u064A\u062A\u0627\u064B \u0639\u0644\u0649 \u0627\u0644\u0642\u0637\u0639\u0629 \u0631\u0642\u0645 ${i} \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F: ${t}\u060C \u0628\u0646\u0627\u0621 \u0646\u062D\u0648 ${e} \u0645\xB2.
${n}`,bFlN:i=>i===1?"\u0637\u0627\u0628\u0642 \u0648\u0627\u062D\u062F":i===2?"\u0637\u0627\u0628\u0642\u0627\u0646":"3 \u0637\u0648\u0627\u0628\u0642",card:"\u0635\u0648\u0631\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u0643\u0629",cardT:"\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0642\u0637\u0639\u0629",cardGet:"\u062D\u0641\u0638 \u0627\u0644\u0635\u0648\u0631\u0629",cardShare:"\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0635\u0648\u0631\u0629",cardFoot:"\u0627\u0644\u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u062A\u0648\u0636\u064A\u062D\u060C \u0648\u0627\u0644\u0645\u0631\u062C\u0639 \u0647\u0648 \u0627\u0644\u0642\u0648\u0634\u0627\u0646 \u0648\u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A",list:"\u0642\u0627\u0626\u0645\u062A\u064A",listN:i=>`\u0642\u0627\u0626\u0645\u062A\u064A (${i})`,listE:"\u0623\u0636\u0641 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u062A\u064A \u062A\u0639\u062C\u0628\u0643 \u0644\u062A\u0642\u0627\u0631\u0646\u0647\u0627 \u0648\u062A\u0631\u0633\u0644\u0647\u0627 \u0628\u0631\u0633\u0627\u0644\u0629 \u0648\u0627\u062D\u062F\u0629.",listSend:"\u0623\u0631\u0633\u0644 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628",listM:(i,t)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0647\u0630\u0647 \u0627\u0644\u0642\u0637\u0639 \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631:
${i}
${t}`,cmp:["\u0627\u0644\u0645\u0633\u0627\u062D\u0629","\u0627\u0644\u0633\u0639\u0631 \u064A\u0628\u062F\u0623 \u0645\u0646","\u0627\u0644\u0648\u0627\u062C\u0647\u0627\u062A","\u0627\u0644\u0634\u0627\u0631\u0639","\u0634\u0645\u0633 \u0627\u0644\u0634\u062A\u0627\u0621","\u0627\u0644\u0645\u0634\u064A \u0644\u0644\u062D\u062F\u064A\u0642\u0629","\u0627\u0644\u0625\u0637\u0644\u0627\u0644\u0629"],del:"\u062D\u0630\u0641",hrs:i=>`${i} \u0633\u0627\u0639\u0627\u062A`,min:i=>i<=1?"\u0645\u0642\u0627\u0628\u0644\u0647\u0627":`${i} \u062F`,gT:"\u0623\u0631\u0627\u0636\u064D \u0645\u0641\u0636\u0651\u0644\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u064A\u0639 \u0627\u0644\u0633\u0643\u0646\u064A\u0629",gSub:"\u0645\u062C\u0645\u0648\u0639\u0627\u062A \u0645\u0646 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0645\u062A\u062C\u0627\u0648\u0631\u0629 \u062A\u064F\u0634\u062A\u0631\u0649 \u0645\u0639\u0627\u064B\u060C \u0644\u062A\u0635\u0628\u062D \u0623\u0631\u0636\u0627\u064B \u0648\u0627\u062D\u062F\u0629 \u0643\u0628\u064A\u0631\u0629.",gN:["\u0623","\u0628","\u062C","\u062F","\u0647\u0640","\u0648","\u0632"],grp:"\u0645\u062C\u0645\u0648\u0639\u0629",gAv:(i,t)=>i===t?`${t} \u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629`:`${i} \u0645\u0646 ${t} \u0642\u0637\u0639 \u0645\u062A\u0627\u062D\u0629`,gB:"\u0627\u0637\u0644\u0628 \u0639\u0631\u0636 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629",gM:(i,t,e)=>`\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0645\u062C\u0645\u0648\u0639\u0629 ${i} \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F (\u0627\u0644\u0642\u0637\u0639 ${t}) \u0644\u0645\u0634\u0631\u0648\u0639 \u0633\u0643\u0646\u064A
${e}`,gUse:"\u062A\u0635\u0644\u062D \u0644\u0641\u0644\u0644 \u0634\u0628\u0647 \u0645\u062A\u0644\u0627\u0635\u0642\u0629\u060C \u0623\u0648 \u0641\u064A\u0644\u0627 \u0643\u0628\u064A\u0631\u0629 \u0645\u0639 \u062D\u062F\u064A\u0642\u0629 \u0648\u0645\u0633\u0628\u062D\u060C \u0623\u0648 \u0645\u062C\u0645\u0639 \u0634\u0642\u0642 \u0633\u0643\u0646\u064A\u0629.",gPrice:"\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627 \u0644\u0645\u0632\u064A\u062F \u0645\u0646 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0623\u0648 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0639\u0631\u0636 \u062E\u0627\u0635 \u0644\u0644\u0645\u062C\u0645\u0648\u0639\u0629",gTot:i=>`${i} \u0645\xB2 \u0645\u0639\u0627\u064B`,vT:"\u0641\u064A\u0644\u0627 \u0641\u0627\u062E\u0631\u0629 \u0644\u0644\u0628\u064A\u0639 \u0623\u0648 \u0627\u0644\u0625\u064A\u062C\u0627\u0631",vTag:"\u0641\u064A\u0644\u0627",vSub:"\u0627\u0644\u0642\u0637\u0639\u0629 225\u060C \u0633\u0643\u0646 \u0633\u0627\u0628\u0642 \u0644\u0644\u0633\u0641\u0627\u0631\u0629 \u0627\u0644\u0641\u0631\u0646\u0633\u064A\u0629 \u0644\u0645\u062F\u0629 4 \u0633\u0646\u0648\u0627\u062A",vSale:"\u0627\u0644\u0628\u064A\u0639",vYear:"\u0627\u0644\u0625\u064A\u062C\u0627\u0631 \u0627\u0644\u0633\u0646\u0648\u064A",vMonth:"\u0627\u0644\u0625\u064A\u062C\u0627\u0631 \u0627\u0644\u0634\u0647\u0631\u064A",vDep:"+ \u062A\u0623\u0645\u064A\u0646 \u0645\u0633\u062A\u0631\u062F",vLand:"\u0627\u0644\u0623\u0631\u0636",vBuilt:"\u0627\u0644\u0628\u0646\u0627\u0621",vRooms:(i,t)=>`${i} \u063A\u0631\u0641 \u0646\u0648\u0645\u060C ${t} \u062D\u0645\u0627\u0645\u0627\u062A`,vWa:"\u0627\u0633\u062A\u0641\u0633\u0631 \u0639\u0646 \u0627\u0644\u0641\u064A\u0644\u0627",vMsg:"\u0645\u0631\u062D\u0628\u0627\u064B\u060C \u0623\u0631\u064A\u062F \u0627\u0644\u0627\u0633\u062A\u0641\u0633\u0627\u0631 \u0639\u0646 \u0627\u0644\u0641\u064A\u0644\u0627 (\u0627\u0644\u0642\u0637\u0639\u0629 225) \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631",vAll:"\u0643\u0644 \u0627\u0644\u0635\u0648\u0631",vReel:"\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0641\u064A\u0644\u0627",vList:"\u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0639\u0644\u0649 \u0627\u0644\u0633\u0648\u0642 \u0627\u0644\u0645\u0641\u062A\u0648\u062D",vFeat:["\u0645\u0633\u0628\u062D \u062E\u0627\u0635 \u0648\u062D\u062F\u0627\u0626\u0642 \u0623\u0645\u0627\u0645\u064A\u0629 \u0648\u062E\u0644\u0641\u064A\u0629 \u0648\u062A\u0631\u0627\u0633\u0627\u062A \u0648\u0628\u0644\u0643\u0648\u0646\u0627\u062A \u0648\u0631\u0648\u0641","\u0648\u0627\u062C\u0647\u0627\u062A \u062D\u062C\u0631 \u0637\u0628\u064A\u0639\u064A\u060C \u0645\u0637\u0628\u062E \u0645\u062C\u0647\u0632\u060C \u062E\u0632\u0627\u0626\u0646 \u062D\u0627\u0626\u0637\u060C \u0641\u0631\u0646 \u0648\u062B\u0644\u0627\u062C\u0629 \u0648\u063A\u0633\u0627\u0644\u0629","\u062A\u062F\u0641\u0626\u0629 \u0623\u0631\u0636\u064A\u0629 \u0648\u062A\u0643\u064A\u064A\u0641\u060C \u0634\u0628\u0627\u0628\u064A\u0643 \u062F\u0628\u0644 \u062C\u0644\u0627\u0633\u060C \u0623\u0628\u0627\u062C\u0648\u0631\u0627\u062A \u0643\u0647\u0631\u0628\u0627\u0626\u064A\u0629","\u063A\u0631\u0641\u0629 \u062E\u0627\u062F\u0645\u0629 \u0648\u063A\u0631\u0641\u0629 \u063A\u0633\u064A\u0644 \u0648\u0645\u062E\u0632\u0646 \u0648\u0645\u0646\u0637\u0642\u0629 \u0634\u0648\u0627\u0621 \u0648\u0643\u0631\u0627\u062C"],sun:"\u0627\u0644\u0634\u0645\u0633",days:["\u0627\u0644\u064A\u0648\u0645","\u0627\u0644\u0635\u064A\u0641","\u0627\u0644\u0634\u062A\u0627\u0621"],sunT:"\u0633\u0627\u0639\u0629 \u0627\u0644\u064A\u0648\u0645",rise:"\u0627\u0644\u0634\u0631\u0648\u0642",set:"\u0627\u0644\u063A\u0631\u0648\u0628",part:i=>i,parts:["\u0627\u0644\u0644\u064A\u0644","\u0627\u0644\u0641\u062C\u0631","\u0627\u0644\u0635\u0628\u0627\u062D","\u0627\u0644\u0636\u062D\u0649","\u0627\u0644\u0638\u0647\u0631","\u0627\u0644\u0639\u0635\u0631","\u0627\u0644\u063A\u0631\u0648\u0628","\u0627\u0644\u0645\u0633\u0627\u0621"],sunHint:"\u0627\u0633\u062D\u0628 \u0627\u0644\u0634\u0645\u0633",home:"\u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0643\u0627\u0645\u0644\u0627\u064B",north2:"\u0625\u0644\u0649 \u0627\u062A\u062C\u0627\u0647 \u0627\u0644\u0634\u0645\u0627\u0644",menu:"\u0627\u0644\u0642\u0627\u0626\u0645\u0629",more:"\u0639\u0646 \u0627\u0644\u0645\u0634\u0631\u0648\u0639",tour:"\u0634\u0627\u0647\u062F \u0627\u0644\u062C\u0648\u0644\u0629",tourS:"\u0623\u0642\u0644 \u0645\u0646 \u062F\u0642\u064A\u0642\u0629",stop:"\u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u062C\u0648\u0644\u0629",ar:"\u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u0643",arS:"\u0628\u0627\u0644\u0648\u0627\u0642\u0639 \u0627\u0644\u0645\u0639\u0632\u0651\u0632 \u0639\u0644\u0649 \u0627\u0644\u0647\u0627\u062A\u0641",arQ:"\u0627\u0645\u0633\u062D \u0627\u0644\u0631\u0645\u0632 \u0628\u0647\u0627\u062A\u0641\u0643 \u0644\u064A\u0638\u0647\u0631 \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u0643.",arI:"\u064A\u0641\u062A\u062D \u0639\u0644\u0649 iPhone \u0641\u064A Safari\u060C \u0648\u0639\u0644\u0649 Android \u064A\u062D\u062A\u0627\u062C \u062E\u062F\u0645\u0627\u062A Google \u0644\u0644\u0648\u0627\u0642\u0639 \u0627\u0644\u0645\u0639\u0632\u0651\u0632.",arTap:"\u0627\u0644\u0645\u0633 \u0627\u0644\u0635\u0648\u0631\u0629 \u0644\u064A\u0638\u0647\u0631 \u0627\u0644\u0645\u062C\u0633\u0651\u0645 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u0643.",arGo:"\u0636\u0639\u0647 \u0639\u0644\u0649 \u0637\u0627\u0648\u0644\u062A\u064A",scan:"\u0627\u0645\u0633\u062D \u0627\u0644\u0631\u0645\u0632 \u0644\u062A\u0641\u062A\u062D\u0647\u0627 \u0639\u0644\u0649 \u0647\u0627\u062A\u0641\u0643",tv:"\u0648\u0636\u0639 \u0634\u0627\u0634\u0629 \u0627\u0644\u0645\u0643\u062A\u0628",tvS:"\u0639\u0631\u0636 \u062A\u0644\u0642\u0627\u0626\u064A \u0645\u0639 \u0631\u0645\u0632 \u0644\u0643\u0644 \u0642\u0637\u0639\u0629",real:"\u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u062D\u0627\u0644\u064A",realS:"\u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0639\u0644\u0649 \u0635\u0648\u0631\u0629 \u0627\u0644\u0642\u0645\u0631 \u0627\u0644\u0635\u0646\u0627\u0639\u064A",svcT:"\u0643\u0648\u0645\u0628\u0627\u0648\u0646\u062F \u0645\u063A\u0644\u0642 \u0628\u0643\u0644 \u0627\u0644\u062E\u062F\u0645\u0627\u062A",svc:[["\u0643\u0648\u0645\u0628\u0627\u0648\u0646\u062F \u0645\u063A\u0644\u0642","\u062D\u0631\u0627\u0633\u0629 24 \u0633\u0627\u0639\u0629"],["\u0625\u0646\u062A\u0631\u0646\u062A \u0641\u0627\u064A\u0628\u0631","\u0643\u0647\u0631\u0628\u0627\u0621\u060C \u0645\u064A\u0627\u0647\u060C \u0635\u0631\u0641 \u0635\u062D\u064A"],["\u062D\u062F\u0627\u0626\u0642 \u0648\u0645\u0633\u0627\u062D\u0627\u062A \u062E\u0636\u0631\u0627\u0621","\u0625\u0633\u0637\u0628\u0644 \u062E\u064A\u0648\u0644\u060C \u0627\u0633\u062A\u0648\u062F\u064A\u0648 \u064A\u0648\u063A\u0627"],["\u0642\u0631\u0628 \u0627\u0644\u0645\u062F\u0627\u0631\u0633","ICS \u0648\u0627\u0644\u0634\u0648\u064A\u0641\u0627\u062A \u0648\u0627\u0644\u062C\u0627\u0645\u0639\u0627\u062A"],["15 \u062F\u0642\u064A\u0642\u0629 \u0625\u0644\u0649 \u0643\u0627\u0631\u064A\u062F\u0648\u0631 \u0639\u0628\u062F\u0648\u0646","25 \u062F\u0642\u064A\u0642\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u0637\u0627\u0631"],["\u062E\u062F\u0645\u0627\u062A \u0642\u0631\u064A\u0628\u0629","\u0645\u0633\u062C\u062F\u060C \u0635\u064A\u062F\u0644\u064A\u0629\u060C \u0633\u0648\u0628\u0631\u0645\u0627\u0631\u0643\u062A"]],near:"\u0627\u0644\u0645\u0633\u0627\u0641\u0627\u062A \u0645\u0646 \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F",nearL:[["\u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u062F\u0648\u0644\u064A\u0629 (ICS)","5\u201310 \u062F"],["\u0627\u0644\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064A\u0629 \u0627\u0644\u0623\u0631\u062F\u0646\u064A\u0629","10 \u062F"],["\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u0634\u0648\u064A\u0641\u0627\u062A","10\u201315 \u062F"],["\u0643\u0627\u0631\u064A\u062F\u0648\u0631 \u0639\u0628\u062F\u0648\u0646","15 \u062F"],["\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0628\u062A\u0631\u0627 \u0648\u0627\u0644\u0632\u064A\u062A\u0648\u0646\u0629","15\u201320 \u062F"],["\u0645\u0637\u0627\u0631 \u0627\u0644\u0645\u0644\u0643\u0629 \u0639\u0644\u064A\u0627\u0621","25 \u062F"]],contact:"\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627",loc:"\u0646\u0627\u0639\u0648\u0631\u060C \u0639\u0645\u0651\u0627\u0646",how:"\u0643\u064A\u0641 \u0628\u064F\u0646\u064A \u0627\u0644\u0645\u062C\u0633\u0651\u0645",howT:"\u062D\u062F\u0648\u062F \u0627\u0644\u0642\u0637\u0639 \u0648\u0627\u0644\u0634\u0648\u0627\u0631\u0639 \u0645\u0646 \u0645\u062E\u0637\u0637 \u0627\u0644\u0623\u0631\u0627\u0636\u064A\u060C \u0648\u0627\u0631\u062A\u0641\u0627\u0639\u0627\u062A \u0627\u0644\u0623\u0631\u0636 \u0645\u0646 \u0645\u0646\u0627\u0633\u064A\u0628 \u0627\u0644\u0634\u0648\u0627\u0631\u0639 \u0627\u0644\u0645\u0643\u062A\u0648\u0628\u0629 \u0639\u0644\u064A\u0647 \u0648\u0645\u0646 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0631\u062A\u0641\u0627\u0639 \u0639\u0627\u0645\u0629\u060C \u0648\u0627\u0644\u0634\u0645\u0633 \u0645\u062D\u0633\u0648\u0628\u0629 \u0644\u0645\u0648\u0642\u0639 \u0646\u0627\u0639\u0648\u0631 \u0641\u064A \u0643\u0644 \u0633\u0627\u0639\u0629. \u0623\u0634\u0643\u0627\u0644 \u0627\u0644\u0628\u064A\u0648\u062A \u0648\u0623\u0645\u0627\u0643\u0646 \u0627\u0644\u0623\u0634\u062C\u0627\u0631 \u062A\u0642\u0631\u064A\u0628\u064A\u0629 \u0645\u0646 \u0635\u0648\u0631\u0629 \u062C\u0648\u064A\u0629\u060C \u0648\u0642\u062F \u064A\u0643\u0648\u0646 \u0628\u0639\u0636\u0647\u0627 \u062A\u063A\u064A\u0651\u0631. \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639: Terrain Tiles \u0648SRTM \u0628\u0625\u0630\u0646 \u0645\u0646 \u0647\u064A\u0626\u0629 \u0627\u0644\u0645\u0633\u062D \u0627\u0644\u062C\u064A\u0648\u0644\u0648\u062C\u064A \u0627\u0644\u0623\u0645\u0631\u064A\u0643\u064A\u0629 (USGS).",copied:"\u0646\u064F\u0633\u062E \u0627\u0644\u0631\u0627\u0628\u0637",err:"\u062A\u0639\u0630\u0651\u0631 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u0645\u062C\u0633\u0651\u0645. \u062A\u062D\u0642\u0651\u0642 \u0645\u0646 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629.",retry:"\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629",nogl:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u0639\u0631\u0636 \u0627\u0644\u0645\u062C\u0633\u0651\u0645. \u0627\u0641\u062A\u062D \u0627\u0644\u0635\u0641\u062D\u0629 \u0641\u064A Chrome \u0623\u0648 Safari\u060C \u0623\u0648 \u0627\u0633\u062A\u0639\u0645\u0644 \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u062D\u0627\u0644\u064A.",noFind:i=>`\u0627\u0644\u0642\u0637\u0639\u0629 ${i} \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0636\u0629 \u0644\u0644\u0628\u064A\u0639`,shareT:i=>`\u0627\u0644\u0642\u0637\u0639\u0629 ${i} \u0641\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631\u060C \u0639\u0645\u0651\u0627\u0646`,shareAll:"\u0623\u0631\u0627\u0636\u064A \u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F - \u0646\u0627\u0639\u0648\u0631\u060C \u0639\u0645\u0651\u0627\u0646",tags:{corner:"\u0632\u0627\u0648\u064A\u0629",park:"\u0642\u0631\u064A\u0628\u0629 \u0645\u0646 \u0627\u0644\u062D\u062F\u064A\u0642\u0629",open:"\u0625\u0637\u0644\u0627\u0644\u0629 \u0645\u0641\u062A\u0648\u062D\u0629",morning:"\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D",evening:"\u0634\u0645\u0633 \u0627\u0644\u0639\u0635\u0631",wide:i=>`\u0634\u0627\u0631\u0639 ${i} \u0645`,flat:"\u0634\u0628\u0647 \u0645\u0633\u062A\u0648\u064A\u0629",two:"\u0639\u0644\u0649 \u0634\u0627\u0631\u0639\u064A\u0646",proj:i=>`\u0645\u062C\u0645\u0648\u0639\u0629 ${i}`,film:"\u0641\u064A\u062F\u064A\u0648 \u062C\u0648\u064A",big:"\u0645\u0633\u0627\u062D\u0629 \u0643\u0628\u064A\u0631\u0629",reg:"\u0634\u0643\u0644 \u0645\u0646\u062A\u0638\u0645"},cap:["\u062C\u0631\u064A\u0646 \u0644\u0627\u0646\u062F\u060C \u0646\u0627\u0639\u0648\u0631","\u0643\u0648\u0645\u0628\u0627\u0648\u0646\u062F \u0645\u063A\u0644\u0642 \u0628\u062D\u0631\u0627\u0633\u0629 24 \u0633\u0627\u0639\u0629","\u062D\u062F\u0627\u0626\u0642 \u0648\u0645\u0633\u0627\u062D\u0627\u062A \u062E\u0636\u0631\u0627\u0621 \u0628\u064A\u0646 \u0627\u0644\u0628\u064A\u0648\u062A","\u0641\u064A\u0644\u0627 \u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0628\u064A\u0639 \u0623\u0648 \u0627\u0644\u0625\u064A\u062C\u0627\u0631","\u0627\u062E\u062A\u0631 \u0642\u0637\u0639\u062A\u0643\u060C \u0643\u0644 \u0642\u0637\u0639\u0629 \u062E\u0636\u0631\u0627\u0621 \u0645\u062A\u0627\u062D\u0629","\u0642\u0641 \u0639\u0644\u064A\u0647\u0627 \u0648\u0627\u0646\u0638\u0631 \u062D\u0648\u0644\u0643","\u0643\u0627\u0631\u064A\u062F\u0648\u0631 \u0639\u0628\u062F\u0648\u0646 \u0639\u0644\u0649 \u0628\u0639\u062F 15 \u062F\u0642\u064A\u0642\u0629"],park:"\u0627\u0644\u062D\u062F\u064A\u0642\u0629",parkS:"\u0646\u062D\u0648 10,700 \u0645\xB2 \u0648\u0645\u0644\u0639\u0628"},en:{dir:"ltr",other:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",otherL:"\u0639",title:"GreenLand \xB7 The living model",h1:"Pick your plot at GreenLand",sub:"A living model built from the land plan and its street levels. Tap any green plot.",load:"Building the model",go:"Start",ask:"Example: corner, about 700 m\xB2",askL:"Describe what you want",mic:"Speak instead of typing",hear:"Listening\u2026",micErr:"The microphone is not available here. Type what you want.",clear:"Clear search",chips:[["s600","Under 600 m\xB2"],["corner","Corner"],["park","Near the park"],["open","Open view"],["morning","Morning sun"],["proj","For projects"],["villa","The villa"]],availN:i=>`${i} plot${i===1?"":"s"} available`,matchN:i=>i===0?"No plot matches this right now":`${i} plot${i===1?" matches":"s match"}`,none:"Try a wider size or type a plot number, or message us and we will tell you when a similar plot opens.",noneB:"Tell me on WhatsApp",noneM:i=>`Hello, I'm looking for a GreenLand plot like this: ${i}`,sort:"Sort",sorts:[["asc","Size: smallest first"],["desc","Size: largest first"],["num","Plot number"]],sortBest:"Best match first",plot:"Plot",A:"Available",R:"Reserved",m2:"m\xB2",m:"m",jod:"JOD",from:i=>`From ${i} JOD`,fromS:i=>`From ${i} JOD/m\xB2. Final price on request`,onReq:"Price on request",wa:"WhatsApp",call:"Call",route:"Directions",share:"Share",save:"Add to my list",saved:"In my list",close:"Close",back:"Back",waTop:"Hello, I would like to ask about GreenLand plots",waPlot:(i,t,e)=>`Hello, I'd like to book / ask about plot ${i}${t?` (${t})`:""} at GreenLand, Naour
${e}`,waRes:(i,t)=>`Hello, plot ${i} is reserved. Please tell me if it becomes available.
${t}`,resB:"Tell me if it opens",stand:"Stand on it",standT:"The view from the plot",build:"Build on it",buildT:"Imagine your house",film:"Aerial video",filmT:i=>`Filmed on ${i}`,filmNote:"Plot outlines drawn on the video are approximate, with statuses as of the day it was made.",shape:"Shape and sides",appr:"\u2248 length measured on the plan",street:i=>`${i} m street`,north:"North",facts:"What the model says about it",D:{N:"North",NE:"North-east",E:"East",SE:"South-east",S:"South",SW:"South-west",W:"West",NW:"North-west"},DN:{N:"the north",NE:"the north-east",E:"the east",SE:"the south-east",S:"the south",SW:"the south-west",W:"the west",NW:"the north-west"},fFront:"Street front",fFront2:"Fronts on two streets",fCorner:"Corner",fCornerV:(i,t)=>`Corner of two streets: ${i} m and ${t} m`,fSun:"Direct sun",fSunV:(i,t)=>`About ${i} hours in winter and ${t} in summer`,fWalk:"Walk to the park",fWalkV:(i,t)=>i<=1?"Across from the park":`About ${i} min (${t} m)`,fLevel:"Level change inside the plot",fLevelV:(i,t)=>`About ${i} m, falling towards ${t}`,fLevelF:"Almost level",fView:"View from the first floor",fViewV:(i,t)=>`About ${i}% open, widest towards ${t}`,fNb:"Available plots next to it",fGrp:i=>`Part of group ${i}, preferred for residential projects`,factNote:"Estimates worked out from the plan, the street levels and the houses standing today, trees not counted.",sunBar:"Hours of sun on the plot",sw:"Winter",ss:"Summer",off:"Disclaimer: the map, areas and side lengths shown here are for illustration only and may contain errors. The only official references for areas and boundaries are the land plan, the title deed (Qoushan) and the site plan.",naT:"This plot is not available",eye:["Ground","First floor","Roof"],eyeH:["1.7","5","8.4"],look:"Drag to look around",turnOn:"Move your phone to look",exit:"Leave",standOn:i=>`You are on plot ${i}`,standNote:"Nearby houses are approximate in shape and height.",bFl:"Floors",bSize:"Floor area",bRoof:"Roof",bRoofs:["Tiled","Flat"],bStone:"Stone",stones:["White","Cream","Sand","Rose"],bPool:"Pool",bTrees:"Trees",bTotal:"Total built",bGarden:"Garden and yards",bCover:"Share of the land built",bNote:"A first idea, not an engineering drawing. Setbacks, built share and number of floors are set by the planning authority and your engineer.",bSend:"Send this idea on WhatsApp",bShot:"Picture to share",bMsg:(i,t,e,n)=>`Hello, I imagined a house on plot ${i} at GreenLand: ${t}, about ${e} m\xB2 built.
${n}`,bFlN:i=>i===1?"one floor":`${i} floors`,card:"Picture to share",cardT:"Plot card",cardGet:"Save picture",cardShare:"Send picture",cardFoot:"Areas are for illustration. The title deed and land plan are the reference",list:"My list",listN:i=>`My list (${i})`,listE:"Add the plots you like to compare them and send them in one message.",listSend:"Send the list on WhatsApp",listM:(i,t)=>`Hello, I'd like to ask about these plots at GreenLand, Naour:
${i}
${t}`,cmp:["Area","Price from","Fronts","Street","Winter sun","Walk to park","View"],del:"Remove",hrs:i=>`${i} h`,min:i=>i<=1?"Across":`${i} min`,gT:"Preferred for residential projects",gSub:"Groups of neighbouring plots sold together as one large piece of land.",gN:["A","B","C","D","E","F","G"],grp:"Group",gAv:(i,t)=>i===t?`${t} plots available`:`${i} of ${t} plots available`,gB:"Request a group offer",gM:(i,t,e)=>`Hello, I'd like to ask about group ${i} at GreenLand (plots ${t}) for a residential project
${e}`,gUse:"Suits semi-detached villas, one large villa with a garden and pool, or an apartment complex.",gPrice:"Contact us for more information or a group offer",gTot:i=>`${i} m\xB2 together`,vT:"Luxury villa for sale or rent",vTag:"Villa",vSub:"Plot 225, former French Embassy residence for 4 years",vSale:"Sale",vYear:"Yearly rent",vMonth:"Monthly rent",vDep:"+ refundable deposit",vLand:"Land",vBuilt:"Built",vRooms:(i,t)=>`${i} bedrooms, ${t} bathrooms`,vWa:"Ask about the villa",vMsg:"Hello, I'd like to ask about the villa (plot 225) at GreenLand, Naour",vAll:"All photos",vReel:"Villa video",vList:"Listing on OpenSooq",vFeat:["Private pool, front and rear gardens, terraces, balconies and roof","Natural stone fronts, fitted kitchen, built-in wardrobes, oven, fridge and washer","Underfloor heating and A/C, double glazing, electric shutters","Maid's room, laundry, storage, BBQ area and garage"],sun:"Sun",days:["Today","Summer","Winter"],sunT:"Hour of the day",rise:"Sunrise",set:"Sunset",part:i=>i,parts:["Night","Dawn","Morning","Late morning","Midday","Afternoon","Sunset","Evening"],sunHint:"Drag the sun",home:"Whole project",north2:"Turn to north",menu:"Menu",more:"About",tour:"Watch the tour",tourS:"Under a minute",stop:"Stop the tour",ar:"The model on your table",arS:"Augmented reality on your phone",arQ:"Scan with your phone to see the model on your table.",arI:"Opens on iPhone in Safari. On Android it needs Google Play Services for AR.",arTap:"Tap the picture to see the model on your table.",arGo:"Put it on my table",scan:"Scan to open it on your phone",tv:"Office screen mode",tvS:"Runs by itself, with a code for every plot",real:"The current site",realS:"The map on a satellite picture",svcT:"A gated compound with every service",svc:[["Gated compound","24/7 security"],["Fibre internet","Electricity, water, sewage"],["Parks and green spaces","Horse stable, yoga studio"],["Near schools","ICS, Choueifat and universities"],["15 min to Abdoun Corridor","25 min to the airport"],["Services nearby","Mosque, pharmacy, supermarket"]],near:"Distances from GreenLand",nearL:[["ICS International School","5\u201310 min"],["German Jordanian University","10 min"],["Choueifat School","10\u201315 min"],["Abdoun Corridor","15 min"],["Petra and Al-Zaytoonah Univ.","15\u201320 min"],["Queen Alia Airport","25 min"]],contact:"Contact us",loc:"Naour, Amman",how:"How the model was made",howT:"Plot and street outlines come from the land plan, ground heights from the street levels written on it and public elevation data, and the sun is worked out for Naour at every hour. House shapes and tree positions are approximate, from an aerial picture, and some may have changed. Elevation data: Terrain Tiles, SRTM courtesy of the U.S. Geological Survey.",copied:"Link copied",err:"The model did not load. Check your connection and try again.",retry:"Try again",nogl:"This browser cannot show the model. Open the page in Chrome or Safari, or use the current site.",noFind:i=>`Plot ${i} is not for sale`,shareT:i=>`Plot ${i} at GreenLand - Naour, Amman`,shareAll:"GreenLand plots - Naour, Amman",tags:{corner:"Corner",park:"Near the park",open:"Open view",morning:"Morning sun",evening:"Afternoon sun",wide:i=>`${i} m street`,flat:"Almost level",two:"Two streets",proj:i=>`Group ${i}`,film:"Aerial video",big:"Large",reg:"Regular shape"},cap:["GreenLand, Naour","A gated compound with 24/7 security","Parks and green spaces between the houses","A finished villa for sale or rent","Pick your plot: every green one is available","Stand on it and look around","Abdoun Corridor is 15 minutes away"],park:"The park",parkS:"About 10,700 m\xB2 and a pitch"}};var wy=i=>i.toLowerCase().replace(/[\u0660-\u0669]/g,t=>t.charCodeAt(0)-1632).replace(/[\u06f0-\u06f9]/g,t=>t.charCodeAt(0)-1776).replace(/[\u064b-\u0652\u0640]/g,"").replace(/[أإآٱ]/g,"\u0627").replace(/ة/g,"\u0647").replace(/ى/g,"\u064A").replace(/ؤ/g,"\u0648").replace(/ئ/g,"\u064A").replace(/٬/g,",").replace(/(\d)[,٫](?=\d{3}(\D|$))/g,"$1").replace(/\s+/g," ").trim(),Sp=(i,...t)=>t.some(e=>i.includes(e)),Ey=[[/^(ثلاث|تلات|تلت|ثلث)ما?يه$/,300],[/^ا?ربعما?يه$/,400],[/^خمسما?يه$/,500],[/^ستما?يه$/,600],[/^سبعما?يه$/,700],[/^[ثت]ما?ني?ما?يه$/,800],[/^تسعما?يه$/,900],[/^ما?يت(ين|ان)$/,200],[/^ما?يه$/,100]],Ty={\u0639\u0634\u0631\u0647:10,\u0639\u0634\u0631\u064A\u0646:20,\u062B\u0644\u0627\u062B\u064A\u0646:30,\u062A\u0644\u0627\u062A\u064A\u0646:30,\u0627\u0631\u0628\u0639\u064A\u0646:40,\u062E\u0645\u0633\u064A\u0646:50,\u0633\u062A\u064A\u0646:60,\u0633\u0628\u0639\u064A\u0646:70,\u062B\u0645\u0627\u0646\u064A\u0646:80,\u062A\u0645\u0627\u0646\u064A\u0646:80,\u062A\u0633\u0639\u064A\u0646:90},gu={\u0627\u0644\u0641:1e3,\u0627\u0644\u0641\u064A\u0646:2e3},Ay=["one","two","three","four","five","six","seven","eight","nine"],vu=i=>{let t=Ey.find(e=>e[0].test(i));return t?t[1]:0};function Ry(i){let t=i.split(" "),e=[],n=(r,a)=>a(r)?["",r]:/^[وبل]./.test(r)&&a(r.slice(1))?[r[0],r.slice(1)]:null,s=r=>{let a=t[r]||"";return a[0]==="\u0648"&&Ty[a.slice(1)]||0};for(let r=0;r<t.length;r++){let a=n(t[r],vu),o="",l=0;if(a){o=a[0],l=vu(a[1]);let c=s(r+1);c&&(l+=c,r++)}else if((a=n(t[r],c=>gu[c]))&&!/\d$/.test(e[e.length-1]||"")){let c=t[r+1]||"",f=c[0]==="\u0648"?vu(c.slice(1)):0;if(f){l=gu[a[1]]+f,o=a[0],r++;let u=s(r+1);u&&(l+=u,r++)}else(!c||/^(متر|م|م2|م²)$/.test(c))&&(l=gu[a[1]],o=a[0])}e.push(l?(o?o+" ":"")+l:t[r])}return e.join(" ").replace(/\b(one|two|three|four|five|six|seven|eight|nine) hundred(?: (?:and )?fifty)?/g,(r,a)=>(Ay.indexOf(a)+1)*100+(r.endsWith("fifty")?50:0))}function wp(i,t){let e=Ry(wy(i)),n={text:e,want:[]};if(!e)return n;if(/^#?\d{3}$/.test(e))return n.id=e.replace("#",""),n;let s=e.match(/(?:قطعه|قطعة|رقم|plot|lot|no\.?|#)\s*(?:رقم)?\s*#?\s*(\d{3})(?!\s*(?:م\b|متر|m\b|m2|m²|sqm))/);s&&(n.idm=s[1]);let r=[];e=e.replace(/(\d+(?:\.\d+)?)\s*(?:الف|الاف|k\b|thousand)(\s*(?:دينار|jod|jd|د\.?ا))?/g,(h,d)=>(r.push(+d*1e3)," $ ")).replace(/(\d{5,7})\s*(?:دينار|jod|jd|د\.?ا)?/g,(h,d)=>(r.push(+d)," $ ")),r.length===2?(n.pmin=Math.min(...r),n.pmax=Math.max(...r)):r.length===1&&(/(اكثر من|فوق|over|above|more than)[^$]{0,14}\$/.test(e)?n.pmin=r[0]:n.pmax=r[0]*(/(حوالي|تقريبا|حدود|نحو|around|about)[^$]{0,14}\$/.test(e)?1.08:1)),e=e.replace(/(شارع|عرض)( عرضه| ب?عرض)? (عشرين|عشره|اثني عشر|اثنعش|اتنعش|اطنعش|اربعه عشر|اربعطعش|اربعتعش|سته عشر|ستطعش|ستتعش)(?= |$)/g,(h,d,p,x)=>d+" "+(x==="\u0639\u0634\u0631\u064A\u0646"?20:x==="\u0639\u0634\u0631\u0647"?10:/^ا[ثتط]/.test(x)?12:/^ار/.test(x)?14:16));let a=e.match(/(?:شارع|street|road)[^\d]{0,10}(\d{2})(?!\d)/);a&&(n.wide=+a[1],e=e.replace(a[0]," ")),/(قطعتين|متجاور|متلاصق|جنب بعض|two plots|next to each other|adjacent|side by side|2 plots)/.test(e)&&n.want.push("pair");let l="(\\d{3,4})",c=h=>e.match(new RegExp(h)),f;(f=c(`(?:\u0628\u064A\u0646|\u0645\u0646|between|from)?\\s*${l}\\s*(?:\u0645|\u0645\u062A\u0631|\u06452|\u0645\xB2|m2|m\xB2|sqm)?\\s*(?:\u0648|\u0627\u0644\u064A|\u0644|\u0644\u0640|-|\u2013|to|and)\\s*(?:\u0627\u0644)?${l}`))?(n.min=Math.min(+f[1],+f[2]),n.max=Math.max(+f[1],+f[2])):(f=c(`(?:\u0627\u0642\u0644 \u0645\u0646|\u062A\u062D\u062A|\u0645\u0627 \u062A\u0632\u064A\u062F \u0639\u0646|\u0644\u0627 \u062A\u0632\u064A\u062F \u0639\u0646|\u0627\u0635\u063A\u0631 \u0645\u0646|under|below|less than|up to|max|smaller than)\\s*${l}`))?n.max=+f[1]:(f=c(`(?:\u0627\u0643\u062B\u0631 \u0645\u0646|\u0627\u0643\u0628\u0631 \u0645\u0646|\u0641\u0648\u0642|\u0639\u0644\u064A \u0627\u0644\u0627\u0642\u0644|\u0644\u0627 \u062A\u0642\u0644 \u0639\u0646|\u0645\u0627 \u062A\u0642\u0644 \u0639\u0646|over|above|more than|at least|min|bigger than|larger than)\\s*${l}`))?n.min=+f[1]:!n.idm&&(f=c(`(?:^|[^\\d])${l}(?:[^\\d]|$)`))&&(n.near=+f[1]);let u=(h,...d)=>{Sp(e,...d)&&n.want.push(h)};return u("corner","\u0632\u0627\u0648\u064A","\u0643\u0648\u0631\u0646\u0631","\u0631\u0643\u0646","corner"),u("two","\u0634\u0627\u0631\u0639\u064A\u0646","two streets","\u0648\u0627\u062C\u0647\u062A\u064A\u0646"),u("park","\u062D\u062F\u064A\u0642","\u0628\u0627\u0631\u0643","\u0627\u0644\u0639\u0627\u0628","\u0627\u0648\u0644\u0627\u062F","\u0627\u0637\u0641\u0627\u0644","park","playground","kids","garden near"),u("open","\u0627\u0637\u0644\u0627\u0644","\u0645\u0637\u0644","\u0645\u0646\u0638\u0631","\u0645\u0643\u0634\u0648\u0641","\u0645\u0641\u062A\u0648\u062D","view","open","overlook"),u("morning","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u062D","\u0634\u0645\u0633 \u0627\u0644\u0635\u0628\u0627\u062D","\u0627\u0644\u0635\u0628\u062D","\u0635\u0628\u0627\u062D","\u0634\u0631\u0642\u064A","morning","sunrise","east"),u("evening","\u0627\u0644\u0639\u0635\u0631","\u063A\u0631\u0648\u0628","\u0627\u0644\u0645\u063A\u0631\u0628","\u063A\u0631\u0628\u064A","sunset","west","afternoon","evening"),u("sunny","\u0645\u0634\u0645\u0633","\u0634\u0645\u0633 \u0643\u062B\u064A\u0631","\u0634\u0645\u0633 \u0627\u0644\u0634\u062A\u0627","\u0634\u0645\u0633 \u0641\u064A \u0627\u0644\u0634\u062A\u0627","sunny","winter sun"),n.want.includes("morning")&&n.want.includes("sunny")&&n.want.splice(n.want.indexOf("sunny"),1),u("flat","\u0645\u0633\u062A\u0648\u064A","\u0645\u0633\u0637\u062D","\u0633\u0647\u0644\u0647 \u0627\u0644\u0628\u0646\u0627\u0621","flat","level"),u("wide","\u0634\u0627\u0631\u0639 \u0639\u0631\u064A\u0636","\u0634\u0627\u0631\u0639 \u0648\u0627\u0633\u0639","wide street","wide road"),u("reg","\u0645\u0646\u062A\u0638\u0645","\u0645\u0631\u0628\u0639","\u0645\u0633\u062A\u0637\u064A\u0644","regular","square","rectang"),u("film","\u0641\u064A\u062F\u064A\u0648","\u062F\u0631\u0648\u0646","video","drone"),u("proj","\u0645\u0634\u0631\u0648\u0639","\u0645\u0634\u0627\u0631\u064A\u0639","\u0627\u0633\u0643\u0627\u0646","\u0634\u0642\u0642","\u0639\u0645\u0627\u0631\u0647","\u0628\u0646\u0627\u064A\u0647","\u0641\u0644\u0644","\u0645\u0633\u062A\u062B\u0645\u0631","\u0627\u0633\u062A\u062B\u0645\u0627\u0631","project","apartment","building","invest","complex","semi-detached"),u("villa","\u0641\u064A\u0644\u0627","\u0644\u0644\u0627\u064A\u062C\u0627\u0631","\u0627\u064A\u062C\u0627\u0631","\u062C\u0627\u0647\u0632","villa","rent","ready house"),u("big","\u0643\u0628\u064A\u0631","\u0648\u0627\u0633\u0639","large","big","spacious"),u("small","\u0635\u063A\u064A\u0631","\u0627\u0631\u062E\u0635","\u0631\u062E\u064A\u0635","\u0627\u0642\u062A\u0635\u0627\u062F","small","cheap","lowest price","budget"),u("best","\u0627\u062D\u0633\u0646","\u0627\u0641\u0636\u0644","best"),n.want.includes("villa")&&n.want.includes("proj")&&!Sp(e,"\u0641\u0644\u0644","\u0645\u0634\u0631\u0648\u0639","project")&&n.want.splice(n.want.indexOf("proj"),1),n.pmax&&(n.max=Math.min(n.max||1e9,n.pmax/t)),n.pmin&&(n.min=Math.max(n.min||0,n.pmin/t)),n.empty=!n.want.length&&!n.min&&!n.max&&!n.near&&!n.idm&&!n.wide,n}var Ei=i=>Math.max(0,Math.min(1,i));function Ep(i,t,e){let n=t.fr.filter(c=>c[3]),s=n.length>1&&Math.abs((n[0][1]-n[1][1]+540)%360-180)<150&&Math.abs((n[0][1]-n[1][1]+540)%360-180)>40,r=n.length>1&&!s,a=e.findIndex(c=>c.includes(i)),o=Math.max(0,...n.map(c=>Math.cos((c[1]-100)*Math.PI/180)*Math.min(1,c[0]/14))),l=Math.max(0,...n.map(c=>Math.cos((c[1]-260)*Math.PI/180)*Math.min(1,c[0]/14)));return{corner:s,two:r,g:a,east:o,west:l,wide:Math.max(0,...n.map(c=>c[3])),walk:t.wk,open:t.op,flat:t.dh<2.6,winter:t.sun[0],reg:t.sq>.96,film:!!t.vid,area:t.a||0}}function dc(i,t,e,n,s){let r=[];for(let a of t){let o=e[a],l=n[a],c=o.a||0,f=0,u=0,h=[];if(!c||i.min&&c<i.min*.995||i.max&&c>i.max*1.005)continue;if(i.near){let x=Math.abs(c-i.near)/i.near;if(x>.16)continue;f+=1-x/.16,u++}let d=(x,g,m)=>x<m?!1:(f+=x,u++,g&&h.push(g),!0),p=!0;for(let x of i.want){let g=!0;if(x==="corner"?g=d(l.corner?1:0,"corner",.5):x==="two"?g=d(l.two||l.corner?1:0,l.two?"two":"corner",.5):x==="park"?g=d(Ei(1.15-l.walk/900),"park",.28):x==="open"?g=d(Ei((l.open-20)/42),"open",.42):x==="morning"?g=d(l.east,"morning",.62):x==="evening"?g=d(l.west,"evening",.55):x==="sunny"?g=d(Ei((l.winter-6)/3.4),null,.7):x==="flat"?g=d(Ei((5.2-o.dh)/3.4),l.flat?"flat":null,.55):x==="wide"?g=d(Ei((l.wide-10)/8),["wide",l.wide],.45):x==="reg"?g=d(Ei((o.sq-.8)/.18),"reg",.6):x==="film"?g=d(l.film?1:0,"film",.5):x==="proj"?g=d(l.g>=0?1:0,["proj",l.g],.5):x==="pair"?g=d(o.nb.some(m=>e[m]&&e[m].st==="A")?1:0,null,.5):x==="big"?d(Ei((c-560)/340),null,0):x==="small"?d(Ei((900-c)/390),null,0):x==="best"&&d(Ei((l.open-20)/42)*.5+Ei((l.winter-6)/3.4)*.5,null,0),!g){p=!1;break}}p&&(i.wide&&Math.abs(l.wide-i.wide)>.5&&!o.fr.some(x=>x[3]===i.wide)||(i.wide&&h.push(["wide",i.wide]),r.push({id:a,s:u?f/u:0,tags:h})))}return r.sort((a,o)=>o.s-a.s||e[a.id].a-e[o.id].a)}function Tp(i,t,e,n,s){let r=["pair","film","reg","big","small","best","flat","wide","sunny","evening","morning","open","park","two","corner","proj"],a={...i,want:[...i.want]};for(let o=0;o<=r.length+2;o++){let l=dc(a,t,e,n,s);if(l.length)return l.slice(0,6);let c=r.find(u=>a.want.includes(u));if(c){a={...a,want:a.want.filter(u=>u!==c)};continue}if(a.wide){a={...a,wide:0};continue}let f=a.near||(a.max&&a.min?(a.min+a.max)/2:a.max||a.min);return f?t.filter(u=>e[u].a).sort((u,h)=>Math.abs(e[u].a-f)-Math.abs(e[h].a-f)).slice(0,4).map(u=>({id:u,s:0,tags:[]})):[]}return[]}var Cy={wa:'<path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" /> <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" />',phone:'<path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />',route:'<path d="M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4" /> <path d="M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5" />',share:'<path d="M8 9h-1a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-8a2 2 0 0 0 -2 -2h-1" /> <path d="M12 14v-11" /> <path d="M9 6l3 -3l3 3" />',heart:'<path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />',x:'<path d="M18 6l-12 12" /> <path d="M6 6l12 12" />',back:'<path d="M5 12l14 0" /> <path d="M13 18l6 -6" /> <path d="M13 6l6 6" />',eye:'<path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" />',house:'<path d="M3 21l18 0" /> <path d="M4 21v-11l2.5 -4.5l5.5 -2.5l5.5 2.5l2.5 4.5v11" /> <path d="M10 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M9 21v-5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v5" />',play:'<path d="M7 4v16l13 -8l-13 -8" />',mic:'<path d="M9 5a3 3 0 0 1 3 -3a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3a3 3 0 0 1 -3 -3l0 -5" /> <path d="M5 10a7 7 0 0 0 14 0" /> <path d="M8 21l8 0" /> <path d="M12 17l0 4" />',search:'<path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" /> <path d="M21 21l-6 -6" />',sun:'<path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /> <path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7" />',moon:'<path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" />',fit:'<path d="M16 4l4 0l0 4" /> <path d="M14 10l6 -6" /> <path d="M8 20l-4 0l0 -4" /> <path d="M4 20l6 -6" /> <path d="M16 20l4 0l0 -4" /> <path d="M14 14l6 6" /> <path d="M8 4l-4 0l0 4" /> <path d="M4 4l6 6" />',ar:'<path d="M4 8v-2a2 2 0 0 1 2 -2h2" /> <path d="M4 16v2a2 2 0 0 0 2 2h2" /> <path d="M16 4h2a2 2 0 0 1 2 2v2" /> <path d="M16 20h2a2 2 0 0 0 2 -2v-2" /> <path d="M12 12.5l4 -2.5" /> <path d="M8 10l4 2.5v4.5l4 -2.5v-4.5l-4 -2.5l-4 2.5" /> <path d="M8 10v4.5l4 2.5" />',tv:'<path d="M3 9a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -9" /> <path d="M16 3l-4 4l-4 -4" />',menu:'<path d="M4 6l16 0" /> <path d="M4 12l16 0" /> <path d="M4 18l16 0" />',dl:'<path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" /> <path d="M7 11l5 5l5 -5" /> <path d="M12 4l0 12" />',check:'<path d="M5 12l5 5l10 -10" />',trash:'<path d="M4 7l16 0" /> <path d="M10 11l0 6" /> <path d="M14 11l0 6" /> <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" /> <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />',pin:'<path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" /> <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0" />',send:'<path d="M10 14l11 -11" /> <path d="M21 3l-6.5 18a.55 .55 0 0 1 -1 0l-3.5 -7l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5" />',photo:'<path d="M15 8h.01" /> <path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12" /> <path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5" /> <path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3" />',walk:'<path d="M11 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M7 21l3 -4" /> <path d="M16 21l-2 -4l-3 -3l1 -6" /> <path d="M6 12l2 -3l4 -1l3 3l3 1" />',mount:'<path d="M3 20h18l-6.921 -14.612a2.3 2.3 0 0 0 -4.158 0l-6.921 14.612" /> <path d="M7.5 11l2 2.5l2.5 -2.5l2 3l2.5 -2" />',compass:'<path d="M8 16l2 -6l6 -2l-2 6l-6 2" /> <path d="M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" /> <path d="M12 3l0 2" /> <path d="M12 19l0 2" /> <path d="M3 12l2 0" /> <path d="M19 12l2 0" />',stairs:'<path d="M22 5h-5v5h-5v5h-5v5h-5" />',users:'<path d="M10 13a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M8 21v-1a2 2 0 0 1 2 -2h4a2 2 0 0 1 2 2v1" /> <path d="M15 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M17 10h2a2 2 0 0 1 2 2v1" /> <path d="M5 5a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M3 13v-1a2 2 0 0 1 2 -2h2" />',clock:'<path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" /> <path d="M12 7v5l3 3" />',stop:'<path d="M5 7a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2l0 -10" />',mail:'<path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10" /> <path d="M3 7l9 6l9 -6" />',lang:'<path d="M9 6.371c0 4.418 -2.239 6.629 -5 6.629" /> <path d="M4 6.371h7" /> <path d="M5 9c0 2.144 2.252 3.908 6 4" /> <path d="M12 20l4 -9l4 9" /> <path d="M19.1 18h-6.2" /> <path d="M6.694 3l.793 .582" />',map:'<path d="M12 18.5l-3 -1.5l-6 3v-13l6 -3l6 3l6 -3v7.5" /> <path d="M9 4v13" /> <path d="M15 7v5.5" /> <path d="M21.121 20.121a3 3 0 1 0 -4.242 0c.418 .419 1.125 1.045 2.121 1.879c1.051 -.89 1.759 -1.516 2.121 -1.879" /> <path d="M19 18v.01" />',plus:'<path d="M12 5l0 14" /> <path d="M5 12l14 0" />',shield:'<path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3" /> <path d="M11 11a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M12 12l0 2.5" />',wifi:'<path d="M12 18l.01 0" /> <path d="M9.172 15.172a4 4 0 0 1 5.656 0" /> <path d="M6.343 12.343a8 8 0 0 1 11.314 0" /> <path d="M3.515 9.515c4.686 -4.687 12.284 -4.687 17 0" />',trees:'<path d="M16 5l3 3l-2 1l4 4l-3 1l4 4h-9" /> <path d="M15 21l0 -3" /> <path d="M8 13l-2 -2" /> <path d="M8 12l2 -2" /> <path d="M8 21v-13" /> <path d="M5.824 16a3 3 0 0 1 -2.743 -3.69a3 3 0 0 1 .304 -4.833a3 3 0 0 1 4.615 -3.707a3 3 0 0 1 4.614 3.707a3 3 0 0 1 .305 4.833a3 3 0 0 1 -2.919 3.695h-4l-.176 -.005" />',school:'<path d="M22 9l-10 -4l-10 4l10 4l10 -4v6" /> <path d="M6 10.6v5.4a6 3 0 0 0 12 0v-5.4" />',car:'<path d="M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /> <path d="M5 17h-2v-6l2 -5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0h-6m-6 -6h15m-6 0v-5" />',store:'<path d="M3 21l18 0" /> <path d="M3 7v1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1m0 1a3 3 0 0 0 6 0v-1h-18l2 -4h14l2 4" /> <path d="M5 21l0 -10.15" /> <path d="M19 21l0 -10.15" /> <path d="M9 21v-4a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v4" />',corner:'<path d="M4 20v-15a1 1 0 0 1 1 -1h15" />',up:'<path d="M6 15l6 -6l6 6" />',film:'<path d="M15 10l4.553 -2.276a1 1 0 0 1 1.447 .894v6.764a1 1 0 0 1 -1.447 .894l-4.553 -2.276v-4" /> <path d="M3 8a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -8" />',device:'<path d="M3 8a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2l0 -8" /> <path d="M20 11v2" /> <path d="M7 12h-.01" />',link:'<path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6" /> <path d="M11 13l9 -9" /> <path d="M15 4h5v5" />',road:'<path d="M4 19l4 -14" /> <path d="M16 5l4 14" /> <path d="M12 8v-2" /> <path d="M12 13v-2" /> <path d="M12 18v-2" />',list:'<path d="M19.5 12.572l-7.5 7.428l-7.5 -7.428a5 5 0 1 1 7.5 -6.566a5 5 0 1 1 7.5 6.572" />'},Yt=(i,t="")=>`<svg class="ic ${t}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Cy[i]||""}</svg>`;var Ds=(i=>(i[i.Border=-1]="Border",i[i.Data=0]="Data",i[i.Function=1]="Function",i[i.Position=2]="Position",i[i.Timing=3]="Timing",i[i.Alignment=4]="Alignment",i))(Ds||{}),Py=[0,1],Rp=[1,0],Cp=[2,3],Pp=[3,2],Iy={L:Py,M:Rp,Q:Cp,H:Pp},Ly=/^\d*$/,Dy=/^[A-Z0-9 $%*+./:-]*$/,xu="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",bu=1,Su=40,Ap=3,Ny=3,pc=40,Uy=10,Ip=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Lp=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],_u=class{constructor(t,e,n,s){Nr(this,"size");Nr(this,"mask");Nr(this,"modules",[]);Nr(this,"types",[]);if(this.version=t,this.ecc=e,t<bu||t>Su)throw new RangeError("Version value out of range");if(s<-1||s>7)throw new RangeError("Mask value out of range");this.size=t*4+17;let r=Array.from({length:this.size}).fill(!1);for(let o=0;o<this.size;o++)this.modules.push(r.slice()),this.types.push(r.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),s===-1){let o=1e9;for(let l=0;l<8;l++){this.applyMask(l),this.drawFormatBits(l);let c=this.getPenaltyScore();c<o&&(s=l,o=c),this.applyMask(l)}}this.mask=s,this.applyMask(s),this.drawFormatBits(s)}getModule(t,e){return t>=0&&t<this.size&&e>=0&&e<this.size&&this.modules[e][t]}drawFunctionPatterns(){for(let n=0;n<this.size;n++)this.setFunctionModule(6,n,n%2===0,Ds.Timing),this.setFunctionModule(n,6,n%2===0,Ds.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let t=this.getAlignmentPatternPositions(),e=t.length;for(let n=0;n<e;n++)for(let s=0;s<e;s++)n===0&&s===0||n===0&&s===e-1||n===e-1&&s===0||this.drawAlignmentPattern(t[n],t[s]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(t){let e=this.ecc[1]<<3|t,n=e;for(let r=0;r<10;r++)n=n<<1^(n>>>9)*1335;let s=(e<<10|n)^21522;for(let r=0;r<=5;r++)this.setFunctionModule(8,r,Bi(s,r));this.setFunctionModule(8,7,Bi(s,6)),this.setFunctionModule(8,8,Bi(s,7)),this.setFunctionModule(7,8,Bi(s,8));for(let r=9;r<15;r++)this.setFunctionModule(14-r,8,Bi(s,r));for(let r=0;r<8;r++)this.setFunctionModule(this.size-1-r,8,Bi(s,r));for(let r=8;r<15;r++)this.setFunctionModule(8,this.size-15+r,Bi(s,r));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let t=this.version;for(let n=0;n<12;n++)t=t<<1^(t>>>11)*7973;let e=this.version<<12|t;for(let n=0;n<18;n++){let s=Bi(e,n),r=this.size-11+n%3,a=Math.floor(n/3);this.setFunctionModule(r,a,s),this.setFunctionModule(a,r,s)}}drawFinderPattern(t,e){for(let n=-4;n<=4;n++)for(let s=-4;s<=4;s++){let r=Math.max(Math.abs(s),Math.abs(n)),a=t+s,o=e+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,r!==2&&r!==4,Ds.Position)}}drawAlignmentPattern(t,e){for(let n=-2;n<=2;n++)for(let s=-2;s<=2;s++)this.setFunctionModule(t+s,e+n,Math.max(Math.abs(s),Math.abs(n))!==1,Ds.Alignment)}setFunctionModule(t,e,n,s=Ds.Function){this.modules[e][t]=n,this.types[e][t]=s}addEccAndInterleave(t){let e=this.version,n=this.ecc;if(t.length!==mc(e,n))throw new RangeError("Invalid argument");let s=Lp[n[0]][e],r=Ip[n[0]][e],a=Math.floor(yu(e)/8),o=s-a%s,l=Math.floor(a/s),c=[],f=Wy(r);for(let h=0,d=0;h<s;h++){let p=t.slice(d,d+l-r+(h<o?0:1));d+=p.length;let x=$y(p,f);h<o&&p.push(0),c.push(p.concat(x))}let u=[];for(let h=0;h<c[0].length;h++)c.forEach((d,p)=>{(h!==l-r||p>=o)&&u.push(d[h])});return u}drawCodewords(t){if(t.length!==Math.floor(yu(this.version)/8))throw new RangeError("Invalid argument");let e=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let s=0;s<this.size;s++)for(let r=0;r<2;r++){let a=n-r,l=(n+1&2)===0?this.size-1-s:s;!this.types[l][a]&&e<t.length*8&&(this.modules[l][a]=Bi(t[e>>>3],7-(e&7)),e++)}}}applyMask(t){if(t<0||t>7)throw new RangeError("Mask value out of range");for(let e=0;e<this.size;e++)for(let n=0;n<this.size;n++){let s;switch(t){case 0:s=(n+e)%2===0;break;case 1:s=e%2===0;break;case 2:s=n%3===0;break;case 3:s=(n+e)%3===0;break;case 4:s=(Math.floor(n/3)+Math.floor(e/2))%2===0;break;case 5:s=n*e%2+n*e%3===0;break;case 6:s=(n*e%2+n*e%3)%2===0;break;case 7:s=((n+e)%2+n*e%3)%2===0;break;default:throw new Error("Unreachable")}!this.types[e][n]&&s&&(this.modules[e][n]=!this.modules[e][n])}}getPenaltyScore(){let t=0;for(let r=0;r<this.size;r++){let a=!1,o=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[r][c]===a?(o++,o===5?t+=Ap:o>5&&t++):(this.finderPenaltyAddHistory(o,l),a||(t+=this.finderPenaltyCountPatterns(l)*pc),a=this.modules[r][c],o=1);t+=this.finderPenaltyTerminateAndCount(a,o,l)*pc}for(let r=0;r<this.size;r++){let a=!1,o=0,l=[0,0,0,0,0,0,0];for(let c=0;c<this.size;c++)this.modules[c][r]===a?(o++,o===5?t+=Ap:o>5&&t++):(this.finderPenaltyAddHistory(o,l),a||(t+=this.finderPenaltyCountPatterns(l)*pc),a=this.modules[c][r],o=1);t+=this.finderPenaltyTerminateAndCount(a,o,l)*pc}for(let r=0;r<this.size-1;r++)for(let a=0;a<this.size-1;a++){let o=this.modules[r][a];o===this.modules[r][a+1]&&o===this.modules[r+1][a]&&o===this.modules[r+1][a+1]&&(t+=Ny)}let e=0;for(let r of this.modules)e=r.reduce((a,o)=>a+(o?1:0),e);let n=this.size*this.size,s=Math.ceil(Math.abs(e*20-n*10)/n)-1;return t+=s*Uy,t}getAlignmentPatternPositions(){if(this.version===1)return[];{let t=Math.floor(this.version/7)+2,e=this.version===32?26:Math.ceil((this.version*4+4)/(t*2-2))*2,n=[6];for(let s=this.size-7;n.length<t;s-=e)n.splice(1,0,s);return n}}finderPenaltyCountPatterns(t){let e=t[1],n=e>0&&t[2]===e&&t[3]===e*3&&t[4]===e&&t[5]===e;return(n&&t[0]>=e*4&&t[6]>=e?1:0)+(n&&t[6]>=e*4&&t[0]>=e?1:0)}finderPenaltyTerminateAndCount(t,e,n){return t&&(this.finderPenaltyAddHistory(e,n),e=0),e+=this.size,this.finderPenaltyAddHistory(e,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(t,e){e[0]===0&&(t+=this.size),e.pop(),e.unshift(t)}};function zi(i,t,e){if(t<0||t>31||i>>>t)throw new RangeError("Value out of range");for(let n=t-1;n>=0;n--)e.push(i>>>n&1)}function Bi(i,t){return(i>>>t&1)!==0}var Ua=class{constructor(t,e,n){if(this.mode=t,this.numChars=e,this.bitData=n,e<0)throw new RangeError("Invalid argument");this.bitData=n.slice()}getData(){return this.bitData.slice()}},Fy=[1,10,12,14],Oy=[2,9,11,13],By=[4,8,16,16];function Dp(i,t){return i[Math.floor((t+7)/17)+1]}function Np(i){let t=[];for(let e of i)zi(e,8,t);return new Ua(By,i.length,t)}function zy(i){if(!Up(i))throw new RangeError("String contains non-numeric characters");let t=[];for(let e=0;e<i.length;){let n=Math.min(i.length-e,3);zi(Number.parseInt(i.substring(e,e+n),10),n*3+1,t),e+=n}return new Ua(Fy,i.length,t)}function ky(i){if(!Fp(i))throw new RangeError("String contains unencodable characters in alphanumeric mode");let t=[],e;for(e=0;e+2<=i.length;e+=2){let n=xu.indexOf(i.charAt(e))*45;n+=xu.indexOf(i.charAt(e+1)),zi(n,11,t)}return e<i.length&&zi(xu.indexOf(i.charAt(e)),6,t),new Ua(Oy,i.length,t)}function Hy(i){return i===""?[]:Up(i)?[zy(i)]:Fp(i)?[ky(i)]:[Np(Vy(i))]}function Up(i){return Ly.test(i)}function Fp(i){return Dy.test(i)}function Gy(i,t){let e=0;for(let n of i){let s=Dp(n.mode,t);if(n.numChars>=1<<s)return Number.POSITIVE_INFINITY;e+=4+s+n.bitData.length}return e}function Vy(i){i=encodeURI(i);let t=[];for(let e=0;e<i.length;e++)i.charAt(e)!=="%"?t.push(i.charCodeAt(e)):(t.push(Number.parseInt(i.substring(e+1,e+3),16)),e+=2);return t}function yu(i){if(i<bu||i>Su)throw new RangeError("Version number out of range");let t=(16*i+128)*i+64;if(i>=2){let e=Math.floor(i/7)+2;t-=(25*e-10)*e-55,i>=7&&(t-=36)}return t}function mc(i,t){return Math.floor(yu(i)/8)-Ip[t[0]][i]*Lp[t[0]][i]}function Wy(i){if(i<1||i>255)throw new RangeError("Degree out of range");let t=[];for(let n=0;n<i-1;n++)t.push(0);t.push(1);let e=1;for(let n=0;n<i;n++){for(let s=0;s<t.length;s++)t[s]=Mu(t[s],e),s+1<t.length&&(t[s]^=t[s+1]);e=Mu(e,2)}return t}function $y(i,t){let e=t.map(n=>0);for(let n of i){let s=n^e.shift();e.push(0),t.forEach((r,a)=>e[a]^=Mu(r,s))}return e}function Mu(i,t){if(i>>>8||t>>>8)throw new RangeError("Byte out of range");let e=0;for(let n=7;n>=0;n--)e=e<<1^(e>>>7)*285,e^=(t>>>n&1)*i;return e}function qy(i,t,e=1,n=40,s=-1,r=!0){if(!(bu<=e&&e<=n&&n<=Su)||s<-1||s>7)throw new RangeError("Invalid value");let a,o;for(a=e;;a++){let u=mc(a,t)*8,h=Gy(i,a);if(h<=u){o=h;break}if(a>=n)throw new RangeError("Data too long")}for(let u of[Rp,Cp,Pp])r&&o<=mc(a,u)*8&&(t=u);let l=[];for(let u of i){zi(u.mode[0],4,l),zi(u.numChars,Dp(u.mode,a),l);for(let h of u.getData())l.push(h)}let c=mc(a,t)*8;zi(0,Math.min(4,c-l.length),l),zi(0,(8-l.length%8)%8,l);for(let u=236;l.length<c;u^=253)zi(u,8,l);let f=Array.from({length:Math.ceil(l.length/8)},()=>0);return l.forEach((u,h)=>f[h>>>3]|=u<<7-(h&7)),new _u(a,t,f,s)}function wu(i,t){let{ecc:e="L",boostEcc:n=!1,minVersion:s=1,maxVersion:r=40,maskPattern:a=-1,border:o=1}=t||{},l=typeof i=="string"?Hy(i):Array.isArray(i)?[Np(i)]:void 0;if(!l)throw new Error(`uqr only supports encoding string and binary data, but got: ${typeof i}`);let c=qy(l,Iy[e],s,r,a,n),f=Xy({version:c.version,maskPattern:c.mask,size:c.size,data:c.modules,types:c.types},o);return t?.invert&&(f.data=f.data.map(u=>u.map(h=>!h))),t?.onEncoded?.(f),f}function Xy(i,t=1){if(!t)return i;let{size:e}=i,n=e+t*2;i.size=n,i.data.forEach(r=>{for(let a=0;a<t;a++)r.unshift(!1),r.push(!1)});for(let r=0;r<t;r++)i.data.unshift(Array.from({length:n},a=>!1)),i.data.push(Array.from({length:n},a=>!1));let s=Ds.Border;i.types.forEach(r=>{for(let a=0;a<t;a++)r.unshift(s),r.push(s)});for(let r=0;r<t;r++)i.types.unshift(Array.from({length:n},a=>s)),i.types.push(Array.from({length:n},a=>s));return i}var Op=[.825,-.565],Bp=[-.565,-.825],Ti=(i,t)=>[i*Op[0]+t*Op[1],-(i*Bp[0]+t*Bp[1])],fe=i=>i.toFixed(1);function zp(i){let t=[];for(let u=0;u<i.r.length;u+=2)t.push(Ti(i.r[u],i.r[u+1]));let e=t.map(u=>u[0]),n=t.map(u=>u[1]),s=Math.min(...e),r=Math.max(...e),a=Math.min(...n),o=Math.max(...n),l=Math.max(r-s,o-a,34)*1.12,c=(s+r)/2,f=(a+o)/2;return`<svg class="sh" viewBox="${fe(c-l/2)} ${fe(f-l/2)} ${fe(l)} ${fe(l)}" aria-hidden="true"><path d="M${t.map(u=>fe(u[0])+" "+fe(u[1])).join("L")}Z"/></svg>`}function Eu(i,t,e){let n=[];for(let y=0;y<i.r.length;y+=2)n.push(Ti(i.r[y],i.r[y+1]));let s=Ti(...i.c),r=Math.max(...n.map(y=>Math.hypot(y[0]-s[0],y[1]-s[1]))),a=r+10.5,o=(a+5)*2,l=(a+6.5)*2,c=s[0],f=s[1],u=Math.max(2.7,o/25),h=y=>fe(y[0]-c),d=y=>fe(y[1]-f),p="",x=e===1?[2026,6,21]:[2026,12,21],[g,m]=La(...x),_=wi(...x,g).az,b=wi(...x,m).az,S=y=>[Math.sin(y*Math.PI/180)*a,-Math.cos(y*Math.PI/180)*a],E=S(_),M=S(b);p+=`<circle r="${fe(a)}" fill="none" stroke="var(--ha)" stroke-width=".5"/><path d="M${fe(E[0])} ${fe(E[1])}A${fe(a)} ${fe(a)} 0 ${b-_>180?1:0} 1 ${fe(M[0])} ${fe(M[1])}" fill="none" stroke="var(--go)" stroke-width="1.1"/>`;for(let[y,C]of[[E,t.rise],[M,t.set]]){let A=y[0]<0;p+=`<circle cx="${fe(y[0])}" cy="${fe(y[1])}" r="1.9" fill="var(--go)"/><text x="${fe(y[0]+(A?3:-3))}" y="${fe(y[1]+(y[1]>0?-3:5.4))}" font-size="${fe(u*.8)}" text-anchor="${A?"start":"end"}" style="fill:var(--go)" direction="ltr">${C}</text>`}p+=`<path d="M${n.map(y=>h(y)+" "+d(y)).join("L")}Z" fill="var(--bg)" stroke="var(--ln)" stroke-width=".9"/>`;for(let y of i.fr){if(!y[3])continue;let C=Ti(y[6],y[7]),A,N,P=-C[1],L=C[0],B=null;for(let z of i.s||[]){let O=[z[7]-z[5],z[8]-z[6]],X=Math.hypot(...O)||1,W=Math.abs((O[0]*y[6]+O[1]*y[7])/X),Z=Math.abs((z[2]-y[4])*y[6]+(z[3]-y[5])*y[7]);W<.35&&Z<3.5&&(!B||X>B.l)&&(B={l:X,a:Ti(z[5],z[6]),b:Ti(z[7],z[8])})}if(B)A=(B.a[0]+B.b[0])/2-c,N=(B.a[1]+B.b[1])/2-f,p+=`<path d="M${h(B.a)} ${d(B.a)}L${h(B.b)} ${d(B.b)}" stroke="var(--ln)" stroke-width="2.4"/>`;else{let z=Ti(y[4],y[5]);A=z[0]-c,N=z[1]-f}let H=Math.atan2(L,P)*180/Math.PI;H>90&&(H-=180),H<-90&&(H+=180),p+=`<text transform="translate(${fe(A+C[0]*6)} ${fe(N+C[1]*6)}) rotate(${fe(H)})" text-anchor="middle" dominant-baseline="central" font-size="${fe(u)}" font-weight="600">${t.street(y[3])}</text>`}let v=!1;for(let y of i.s||[]){let C=Ti(y[2],y[3]),A=Ti(y[5],y[6]),N=Ti(y[7],y[8]),P=-(N[1]-A[1]),L=N[0]-A[0],B=Math.hypot(P,L)||1;P/=B,L/=B;let H=C[0]-c,z=C[1]-f;H*P+z*L>0&&(P=-P,L=-L);let O=Math.atan2(N[1]-A[1],N[0]-A[0])*180/Math.PI;O>90&&(O-=180),O<-90&&(O+=180),y[1]||(v=!0),p+=`<text transform="translate(${fe(H+P*3.3)} ${fe(z+L*3.3)}) rotate(${fe(O)})" text-anchor="middle" dominant-baseline="central" font-size="${fe(B<8?u*.8:u*.94)}" direction="ltr">${y[1]?y[0]:"\u2248"+y[0].toFixed(1)}</text>`}return p+=`<g transform="translate(0 ${fe(-a)})"><path d="M0 -4.6L2 -.2L0 -1.2L-2 -.2Z" fill="var(--fg)"/><text y="${fe(u*.95)}" text-anchor="middle" font-size="${fe(u*.8)}">${t.north}</text></g>`,{svg:`<svg viewBox="${fe(-o/2)} ${fe(-l/2)} ${fe(o)} ${fe(l)}" role="img" aria-label="${t.shape}">${p}</svg>`,ap:v}}function Tu(i){return`<div class="bars">${i.map(t=>`<i class="${t<3?"z":""}" style="height:${Math.max(3,t)}%"></i>`).join("")}</div><div class="bx">${i.map((t,e)=>`<span class="num">${e%3===1?e+5:""}</span>`).join("")}</div>`}function Au(i,t="qr"){let e=wu(i,{ecc:"M",border:0}),n=e.size,s="";for(let r=0;r<n;r++)for(let a=0;a<n;a++)e.data[r][a]&&(s+=`M${a} ${r}h1v1h-1z`);return`<svg class="${t}" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR"><path d="${s}" fill="#10261b"/></svg>`}function kp(i,t,e,n,s){let r=wu(t,{ecc:"M",border:0}),a=r.size,o=s/a;i.fillStyle="#fff",i.fillRect(e-14,n-14,s+28,s+28),i.fillStyle="#10261b";for(let l=0;l<a;l++)for(let c=0;c<a;c++)r.data[l][c]&&i.fillRect(e+c*o,n+l*o,o+.4,o+.4)}var On=4,ki=21.5;function Hp(i,t,e,n,s=400,r=58){let a=p=>{let x=(p-On)/(ki-On);return(n?1-x:x)*s},o=p=>r*.72-p/90*r*.72-(p<0?p*0:0),l=[];for(let p=On;p<=ki+.01;p+=.25){let x=wi(i,t,e,p).alt;l.push([a(p),Math.min(r-3,r*.74-Math.max(x,-26)*(x>0?r*.62/84:r*.24/26))])}let[c,f]=La(i,t,e),u=r*.74,h=l.map(p=>fe(p[0])+" "+fe(p[1])).join("L"),d="u"+Math.round(c*1e3);return{svg:`<svg viewBox="0 0 ${s} ${r}" preserveAspectRatio="none"><defs><clipPath id="${d}"><rect x="0" y="0" width="${s}" height="${u}"/></clipPath></defs><g clip-path="url(#${d})"><path d="M${h}L${l[l.length-1][0]} ${u}L${l[0][0]} ${u}Z" fill="var(--go)" opacity=".20"/></g><path d="M0 ${fe(u)}H${s}" stroke="var(--ha)" stroke-width="1" vector-effect="non-scaling-stroke"/><path d="M${h}" fill="none" stroke="var(--go)" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`,at:p=>{let x=wi(i,t,e,p).alt;return[n?1-(p-On)/(ki-On):(p-On)/(ki-On),Math.min(r-3,r*.74-Math.max(x,-26)*(x>0?r*.62/84:r*.24/26))/r]},r:c,s:f}}var Gp=new URL(import.meta.url).search,at=i=>document.getElementById(i),Oa=new URLSearchParams(location.search),Yy=new URLSearchParams(location.hash.slice(1)),rn=document.documentElement,Zy="962797033330",Lu="+962797033330",xc=location.origin+location.pathname.replace(/index\.html$/,"");var Ky="https://maps.app.goo.gl/y7iQ64bgqMbDWtWJA",za={get(i){try{return localStorage.getItem("gl3d_"+i)}catch{return null}},set(i,t){try{localStorage.setItem("gl3d_"+i,t)}catch{}}},U={v:"home",pid:null,gid:-1,crit:null,res:null,near:!1,q:"",chip:"",sort:"asc",list:[],h:12,day:0,live:!0,o:{...bp},season:0,eye:1,hov:null,tv:Oa.has("tv"),still:matchMedia("(prefers-reduced-motion:reduce)").matches,home:!0,hero:!0},I=yn.ar,ze,Pt,Rt,tt,Ne,us;var ve=!1,bc,Du=[],ci="peek",cs=0,Wn={},Be=!0,Rr=0,Sc=0,Kp=0,Mn=null,Ai=null,Ns=null,ls=0,Bn=null,Cu=[],Je=null,Er=null,Vp=0,hs=1,Rc=matchMedia("(pointer:coarse)").matches,bn=(i,t,e)=>i<t?t:i>e?e:i,Wp=(i,t,e)=>{let n=bn((e-i)/(t-i),0,1);return n*n*(3-2*n)},Jp=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ps=i=>`https://wa.me/${Zy}?text=${encodeURIComponent(i)}`;var $p=i=>{let t=Math.round(i*60);return Math.floor(t/60)%24+":"+String(t%60).padStart(2,"0")},$n=(i,t="")=>xc+(i?"?plot="+i:"")+(I===yn.en?(i?"&":"?")+"lang=en":"")+(t?"#"+t:""),jp=i=>`https://www.google.com/maps/dir/?api=1&destination=${i.ll[0]},${i.ll[1]}`,Qp=i=>!!i&&Object.entries(ze.vst[i]||{}).every(([t,e])=>Pt[t]&&Pt[t].st===e),Nu=i=>I===yn.en?i.replace(/،/g,","):i,Cr=i=>i.a?`${Rn(i.a)} ${I.m2}`:"",Va=i=>Rn(Math.round(i.a*ze.price/10)*10),Jy=()=>{let i=uu();return[[i.y,i.m,i.d],[i.y,6,21],[i.y,12,21]]},Uu=()=>Jy()[U.day];function zn(i,t=!0){U.h=i;let e=Uu();Rt.setSun(e[0],e[1],e[2],i);let n=Rt.night>.55?"1":"0";rn.dataset.n!==n&&(rn.dataset.n=n,document.querySelector("meta[name=theme-color]").content=n==="1"?"#152132":"#eef3f0"),t&&tm(),Rt.sunMark(ls),Be=!0,Ou()}function wc(i,t=1200,e){if(U.still||t<=0){zn(i),e&&e();return}Mn={a:U.h,b:i,t:0,ms:t,then:e},we()}function Fu(){let i=Uu();Er=Hp(i[0],i[1],i[2],I.dir==="rtl"),at("sD").innerHTML=Er.svg+'<i id="sK"></i>',Rt&&Rt.path(i[0],i[1],i[2]),at("sS").innerHTML=I.days.map((t,e)=>`<button data-a="day" data-i="${e}" class="${U.day===e?"on":""}">${t}</button>`).join(""),tm()}function tm(){if(!Er)return;let i=U.h,[t,e]=[Er.r,Er.s],n=I.parts,s=i<t-1.3||i>=21.5?0:i<t+.1?1:i<t+2.6?2:i<11.6?3:i<14.2?4:i<e-.7?5:i<e+.45?6:7;at("sT").textContent=$p(i),at("sP").textContent=n[s];let[r,a]=Er.at(bn(i,On,ki));a=Math.min(a,.74),r=bn(r,.035,.965);let o=at("sK");o.style.cssText=`position:absolute;left:${r*100}%;top:${a*100}%;width:26px;height:26px;margin:-13px;border-radius:50%;background:${Rt&&Rt.alt>-1?"var(--go)":"var(--bg)"};border:2px solid ${Rt&&Rt.alt>-1?"var(--bg)":"var(--go)"};box-shadow:0 0 0 1.5px var(--go)`,at("sD").setAttribute("aria-valuenow",Math.round(i*60)),at("sD").setAttribute("aria-valuetext",$p(i)+" "+n[s]),at("sD").setAttribute("aria-label",I.sunT)}function jy(){let i=at("sD"),t=!1,e=s=>{let r=i.getBoundingClientRect(),a=bn((s-r.left)/r.width,0,1);I.dir==="rtl"&&(a=1-a),U.live=!1,Mn=null,zn(On+a*(ki-On)),we()};i.addEventListener("pointerdown",s=>{Je||(t=!0,i.setPointerCapture(s.pointerId),at("sunbar").classList.add("open"),Tr=1,e(s.clientX),sn(!1))}),i.addEventListener("pointermove",s=>t&&e(s.clientX));let n=()=>{t=!1,Tr=0,we()};i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("keydown",s=>{let r=(s.key==="ArrowRight"?1:s.key==="ArrowLeft"?-1:0)*(I.dir==="rtl"?-1:1)||(s.key==="ArrowUp"?1:s.key==="ArrowDown"?-1:0);r&&(s.preventDefault(),U.live=!1,zn(bn(U.h+r*.25,On,ki)),we())})}var Tr=0;function we(){Kp=performance.now(),!Rr&&!document.hidden&&(Sc=performance.now(),Rr=requestAnimationFrame(Cc))}var Ou=()=>{!Rr&&!document.hidden&&(Sc=performance.now(),Rr=requestAnimationFrame(Cc))},Qy=i=>!U.still&&(U.tv||Je||i-Kp<45e3),gc=0,vc=[];function Cc(i){Rr=-1;let t=(i-Sc)/1e3;Sc=i,t=bn(t,0,.1);let e=!1;if(tt.step(t)&&(e=!0,Be=!0),Mn){Mn.t+=t*1e3;let s=bn(Mn.t/Mn.ms,0,1),r=s<.5?2*s*s:1-(-2*s+2)**2/2;if(zn(Mn.a+(Mn.b-Mn.a)*r),e=!0,s>=1){let a=Mn.then;Mn=null,a&&a()}}Ai&&(Ai.t+=t,se.uGrow.value=bn(Ai.t/Ai.d,0,1),Rt.dirtyShadow=!0,Be=e=!0,Ai.t>=Ai.d&&(Ai=null,se.uGrow.value=1)),Ns!==null&&(Ns+=t/.9,Ne.grow(Ns),Be=e=!0,Ns>=1&&(Ns=null)),em(t)&&(e=Be=!0),Math.abs(Tr-ls)>.01?(ls+=(Tr-ls)*(1-Math.exp(-t*6)),Rt.sunMark(ls),e=Be=!0):ls!==Tr&&(ls=Tr,Rt.sunMark(ls),Be=!0),Je&&Je.tick&&Je.tick(t);let n=Qy(i);if(n&&(se.uTime.value+=t,!e&&ve?gc^=1:gc=0,(!gc||e)&&(Rt.moveCars(e||!ve?t:t*2),Be=!0)),Be&&!(gc&&!e)){if(Rt.dirtyShadow){let s=tt.s;tt.k>.55&&tt.st?Rt.fitShadow(tt.st.x,tt.st.z,190):Rt.fitShadow(s.x,s.z,s.D)}if(Rt.render(),t1(),Be=!1,(e||n)&&(vc.push(t),vc.length>=24)){let s=vc.slice().sort((r,a)=>r-a)[12];vc=[],s>.036&&hs>(ve?.9:1)&&++Vp>1&&(Vp=0,hs=Math.max(ve?.9:1,hs-.3),Rt.resize(Rt.w,Rt.h,hs),Be=!0)}}Rr=e||n||Be?requestAnimationFrame(Cc):0}function em(i){let t=Wp(300,1500,tt.s.D),e=tt.k,n=U.pid,s=U.res,r=new Set(s?s.map(p=>p.id):[]),a=U.gid>=0?new Set(ze.groups[U.gid]):null,o=!1,l=U.still?1:1-Math.exp(-i*7);Rt.tid.forEach((p,x)=>{let g=Pt[p],m=Du[x],_=.6+t*6.5,b=0,S=.95;g.st==="S"||n&&(U.v==="build"||U.v==="plot"&&e>.4)&&p===n?(_=0,S=0):e>.3?(_=.05,S=Math.max(0,.5*(1-e))):n&&U.v!=="home"?p===n?(_=.35,b=.35,S=.66):(_*=.6,S=U.v==="build"?.55:.9):a?a.has(p)&&g.st==="A"?(_+=5+t*9,b=.45):(_=.2,S=.34):s&&(r.has(p)?(_+=3+t*11,b=.4):(_=.2,S=.34)),Bn&&Bn.t-1.5-(g.c[0]+800)/1600*1.3<0&&(_=0,S=0),U.hov===p&&(_+=1.2+t*5,b=Math.max(b,.6));let E=[_,g.st==="A"?1:0,b,S];for(let M=0;M<4;M++){let v=E[M]-m[M];Math.abs(v)>.004?(m[M]+=M===1?v:v*l,o=!0):m[M]=E[M],Rt.td[4*x+M]=m[M]}}),o&&(Rt.tt.needsUpdate=!0,(tt.s.D<900||Bn)&&(Rt.dirtyShadow=!0));let c=tt.s.D,f=1-e*.75,u=Wp(720,470,c);se.uLab.value!==f&&(se.uLab.value=f,o=!0),Math.abs(se.uArea.value-u)>.004&&(se.uArea.value=u,o=!0);let h=U.pid&&(U.v==="plot"||U.v==="villa")?U.v==="plot"?1-e*.45:1:U.v==="build"?.35:0,d=Rt.pU.uK;return Math.abs(d.value-h)>.004?(d.value+=(h-d.value)*l,o=!0):d.value=h,Rt.dimM&&(Rt.dimM.visible=U.v==="plot"&&e<.5),Bn&&(Bn.t+=i),o}function nm(){let i=Pt[225],t=(e,n,s,r={})=>{let a=document.createElement("div");a.className="pin",a.innerHTML=s,at("pins").append(a),Cu.push({e:a,x:e,z:n,y:Rt.g.at(e,n)+(r.y??12),...r})};at("pins").innerHTML="",Cu=[],t(i.c[0],i.c[1],`<button class="v" data-a="villa">${I.vTag}</button>`,{y:14,on:()=>U.v==="home"&&tt.k<.2&&!U.res&&!Bn&&!(ve&&U.hero)}),t(-520,-35,`<button data-a="park">${I.park}</button>`,{y:13,on:()=>U.v==="home"&&tt.k<.2&&!U.res&&!Bn&&!(ve&&U.hero)});for(let[e,n,s]of[["\u0639\u0628\u062F\u0648\u0646","Abdoun",24],["\u0645\u0637\u0627\u0631 \u0627\u0644\u0645\u0644\u0643\u0629 \u0639\u0644\u064A\u0627\u0621","Queen Alia Airport",136],["\u0627\u0644\u0628\u062D\u0631 \u0627\u0644\u0645\u064A\u062A","Dead Sea",249]]){let r=s*Math.PI/180;t(0,0,`<span>${I===yn.ar?e:n}</span>`,{az:r,on:()=>tt.k>.9&&U.from!=="build"})}}function t1(){let i=Rt.w,t=Rt.h,e=Rt.cam,n=e.projectionMatrix.elements,s=e.matrixWorldInverse.elements;for(let a of Cu){let o=a.on(),l=a.x,c=a.y,f=a.z;if(o&&a.az!==void 0&&tt.st){let u=tt.st,h=a.az*180/Math.PI;l=u.x+Math.cos((h-124.4)*Math.PI/180)*2500,f=u.z+Math.cos((h-214.4)*Math.PI/180)*2500,c=e.position.y+95}if(o){let u=s[0]*l+s[4]*c+s[8]*f+s[12],h=s[1]*l+s[5]*c+s[9]*f+s[13],d=s[2]*l+s[6]*c+s[10]*f+s[14];if(d>-1)o=!1;else{let p=((n[0]*u+n[8]*d)/-d*.5+.5)*i,x=(.5-(n[5]*h+n[9]*d)/-d*.5)*t;p<-40||p>i+40||x<30||x>t+30?o=!1:a.e.style.transform=`translate(${p.toFixed(1)}px,${(x-(a.az===void 0?26:0)).toFixed(1)}px)`}}a.v!==o&&(a.v=o,a.e.style.display=o?"":"none")}if(tt.st&&bc){let a=yp(-Math.sin(tt.st.a),-Math.cos(tt.st.a));bc.textContent=I.DN[["N","NE","E","SE","S","SW","W","NW"][Math.floor((a+22.5)/45)%8]]}let r=at("bN").firstElementChild;r&&(r.style.transform=`rotate(${(tt.s.a*180/Math.PI-34.4).toFixed(1)}deg)`)}var _c=(i,t)=>{let e=Pt[i],n=t&&t.length?t:n1(i);return`<button class="row ${e.st}" data-a="plot" data-id="${i}">${zp(e)}<span><span class="n num">${i}</span><span class="tg" style="display:block">${n.map(e1).join("\u060C ").replace(/، /g,I===yn.ar?"\u060C ":", ")}</span></span><span class="r"><span class="a">${Cr(e)}</span><br><span class="p">${e.a?I.from(Va(e)):I.R}</span></span></button>`},e1=i=>Array.isArray(i)?i[0]==="proj"?I.tags.proj(I.gN[i[1]]):I.tags[i[0]](i[1]):I.tags[i],n1=i=>{let t=us[i],e=[];return t.corner?e.push("corner"):t.two&&e.push("two"),t.walk<420&&e.push("park"),t.open>=46&&e.push("open"),t.flat&&e.push("flat"),e.length<2&&t.wide>=16&&e.push(["wide",t.wide]),e.length<2&&t.film&&Qp(Pt[i].vid)&&e.push("film"),e.slice(0,2)},Pr=()=>Object.keys(Pt).filter(i=>Pt[i].st==="A"),i1=()=>Object.keys(Pt).filter(i=>Pt[i].st==="R");function im(){at("vHome").innerHTML=`<h1>${I.h1}</h1><p class="sub">${I.sub}</p><div class="ask">${Yt("search")}<input id="q" type="search" enterkeyhint="search" autocomplete="off" aria-label="${I.askL}" placeholder="${I.ask}" value="${Jp(U.q)}"><button id="qx" data-a="qx" aria-label="${I.clear}" hidden>${Yt("x")}</button>${pm?`<button id="mic" data-a="mic" aria-label="${I.mic}">${Yt("mic")}</button>`:""}</div>
  <div class="chips" id="chips">${I.chips.map(i=>`<button data-a="chip" data-c="${i[0]}" class="${U.chip===i[0]?"on":""}">${i[1]}</button>`).join("")}</div><div class="cnt"><span id="cnt" aria-live="polite"></span><select id="sort" aria-label="${I.sort}">${I.sorts.map(i=>`<option value="${i[0]}" ${U.sort===i[0]?"selected":""}>${i[1]}</option>`).join("")}</select></div><div id="rows"></div><div class="ft" id="ft"></div>`,at("q").addEventListener("input",i=>{U.chip="",Pc(i.target.value)}),at("q").addEventListener("keydown",i=>{i.key==="Enter"&&(i.target.blur(),U.crit&&U.crit.id?sm(U.crit.id):ve&&Sn("mid"))}),at("q").addEventListener("focus",()=>{sn(!1),ve&&ci==="peek"&&Sn("mid")}),at("sort").addEventListener("change",i=>{U.sort=i.target.value,Hi()}),Hi()}function Hi(){let i=U.chip==="proj"&&!U.q,t;if(at("chips").querySelectorAll("button").forEach(n=>n.classList.toggle("on",n.dataset.c===U.chip)),at("qx").hidden=!U.q,at("sort").hidden=i||U.near,i){at("cnt").textContent=I.gT,at("rows").innerHTML=`<p class="no" style="margin:0 0 10px">${I.gSub}</p><div class="rows">${ze.groups.map((n,s)=>{let r=n.filter(o=>Pt[o].st==="A"),a=r.reduce((o,l)=>o+(Pt[l].a||0),0);return`<button class="row" style="grid-template-columns:1fr auto" data-a="group" data-i="${s}"><span><span class="n">${I.grp} ${I.gN[s]}</span><span class="tg num" style="display:block">${n.join(", ")}</span></span><span class="r"><span class="a">${Rn(a)} ${I.m2}</span><br><span class="p">${I.gAv(r.length,n.length)}</span></span></button>`}).join("")}</div>`,at("ft").innerHTML="";return}let e={asc:(n,s)=>Pt[n].a-Pt[s].a,desc:(n,s)=>Pt[s].a-Pt[n].a,num:(n,s)=>n-s}[U.sort];if(U.res){let s=U.crit&&(U.crit.want.length||U.crit.near)&&U.sort==="asc"?U.res:[...U.res].sort((r,a)=>e(r.id,a.id));at("cnt").textContent=U.near?I.matchN(0):I.matchN(s.length),at("rows").innerHTML=(U.near?`<div class="none"><p>${I.none}</p><a class="bt" target="_blank" rel="noopener" href="${ps(I.noneM(U.q))}">${Yt("wa")}${I.noneB}</a></div>`:"")+`<div class="rows">${s.map(r=>_c(r.id,r.tags)).join("")}</div>`}else{t=Pr().sort(e),at("cnt").innerHTML=I.availN(t.length);let n=i1().sort((s,r)=>s-r);at("rows").innerHTML=`<div class="rows">${t.map(s=>_c(s)).join("")}${n.map(s=>_c(s,[])).join("")}</div>`}at("ft").innerHTML=`<button class="bt" data-a="about">${I.more}</button>`}function Pc(i,t={}){U.q=i,U.gid=-1;let e=wp(i,ze.price);if(U.crit=e,U.near=!1,!i.trim()||e.empty&&!e.id)U.res=null,i.trim()&&!e.id&&i.trim().length>2&&(U.res=null);else if(e.want.includes("villa")&&!e.want.includes("proj")){if(U.res=null,t.go)return ds()}else if(e.id||e.idm){let n=e.id||e.idm;U.res=Pt[n]&&Pt[n].st!=="S"&&Pt[n].st!=="U"?[{id:n,s:1,tags:[]}]:[],U.res.length||(U.res=null)}else U.res=dc(e,Pr(),Pt,us,ze.groups),U.res.length||(U.near=!0,U.res=Tp(e,Pr(),Pt,us,ze.groups));Hi(),U.res&&U.res.length&&!t.noFly&&ka(U.res.map(n=>n.id)),we()}function sm(i){if(i==="225")return ds();Pt[i]&&(Pt[i].st==="A"||Pt[i].st==="R")?Ha(i):Gi(I.noFind(i))}function s1(i){if(sn(!1),i==="villa")return ds();if(U.chip===i){U.chip="",U.q="",at("q").value="",U.res=null,U.gid=-1,Hi(),fs();return}if(U.chip=i,U.q="",at("q").value="",U.gid=-1,i==="proj")U.res=ze.groups.flat().filter(t=>Pt[t].st==="A").map(t=>({id:t,s:1,tags:[]})),U.crit=null,Hi(),ka(U.res.map(t=>t.id)),ve&&Sn("mid");else{let t={s600:{max:600,want:[]},corner:{want:["corner"]},park:{want:["park"]},open:{want:["open"]},morning:{want:["morning"]}}[i];U.crit={text:"",...t},U.res=dc(U.crit,Pr(),Pt,us,ze.groups),U.near=!1,Hi(),ka(U.res.map(e=>e.id))}we()}function Ir(i,t){U.v=t,at("vHome").hidden=!0;let e=at("vSub");e.hidden=!1,e.innerHTML=Nu(i),at("scroll").scrollTop=0,at("bList").hidden=!U.list.length,requestAnimationFrame(()=>Vi()),Be=!0,we()}var r1=(i,t)=>{let e=$n(i,t),n=i?I.shareT(i):I.shareAll;navigator.share&&Rc?navigator.share({title:n,text:n,url:e}).catch(()=>{}):(navigator.clipboard?navigator.clipboard.writeText(e):Promise.reject()).then(()=>Gi(I.copied)).catch(()=>window.open(ps(n+`
`+e),"_blank","noopener"))},Bu=(i,t=6)=>{let e=[];for(let n=0;n<i.r.length;n+=2){let s=Rt.g.at(i.r[n],i.r[n+1]);e.push([i.r[n],s,i.r[n+1]],[i.r[n],s+t,i.r[n+1]])}return e};function a1(i){let t=i.fr.filter(e=>e[3]).sort((e,n)=>n[3]*1.2+n[0]*.2-e[3]*1.2-e[0]*.2)[0]||i.fr[0];return Math.atan2(t[6],t[7])}function Lr(i,t={}){let e=Pt[i],n=a1(e)+(t.da??.34),s=tt.fit(n,t.p??.86,t.f??30,Bu(e,t.h??3));return s.D*=t.k??(ve?1.32:1.75),s}function ka(i){if(!i.length)return;let t=i.flatMap(s=>Bu(Pt[s],10)),e=tt.s,n=tt.fit(tt.home.a,bn(e.p,.7,.95),tt.home.f,t);n.D=Math.max(n.D*1.16,260),n.D>tt.home.D*.93&&Object.assign(n,tt.home),U.home=n.D>=tt.home.D*.93,tt.fly(n,{ms:1300})}function fs(i=1500){U.home=!0,tt.spin=!1,tt.fly(tt.home,{ms:i})}function Ha(i,t={}){let e=Pt[i];if(!e)return;sn(!1),Ne.pl&&Ne.hide(),U.pid=i,U.hov=null,Rt.pick(i);let n=us[i],s=e.st==="A",r=Cr(e),a=e.fr.filter(p=>p[3]),o=Qp(e.vid),l=n.g,c=Eu(e,I,U.season),f=e.nb.filter(p=>Pt[p]&&Pt[p].st==="A"),u=U.list.includes(i),h=$n(i),d=[[n.corner?I.fCorner:n.two?I.fFront2:I.fFront,n.corner?I.fCornerV(a[0][3],a[1][3]):a.map(p=>`${I.D[p[2]]}\u060C ${I.street(p[3])}`).join("<br>")]];n.corner&&d.push([I.cmp[2],a.map(p=>I.D[p[2]]).join("\u060C ")]),d.push([I.fSun,I.fSunV(Math.round(e.sun[0]),Math.round(e.sun[2]))],[I.fView,I.fViewV(Math.round(e.op/5)*5,I.DN[e.vd])],[I.fWalk,I.fWalkV(e.wk<60?1:Math.max(2,Math.round(e.wk/78)),Rn(Math.round(e.wk/10)*10))],[I.fLevel,n.flat?I.fLevelF:I.fLevelV(Math.round(e.dh),I.DN[e.dn])]),f.length&&d.push([I.fNb,f.map(p=>`<button class="num" data-a="plot" data-id="${p}">${p}</button>`).join("")]),l>=0&&d.push([I.grp+" "+I.gN[l],`<button data-a="group" data-i="${l}">${I.gAv(ze.groups[l].filter(p=>Pt[p].st==="A").length,ze.groups[l].length)}</button>`]),Ir(`<div class="peek"><div class="hd"><div><span class="l">${I.plot}</span><div class="big">${i}</div></div><div style="display:flex;gap:8px"><button class="bt sq" data-a="share" data-id="${i}" aria-label="${I.share}">${Yt("share")}</button><button class="bt sq" data-a="home" aria-label="${I.close}">${Yt("x")}</button></div></div>
   <div style="display:flex;align-items:center;gap:12px;margin-top:8px;flex-wrap:wrap"><span class="st ${e.st}">${I[e.st]}</span>${r?`<span class="ar">${r}</span>`:""}</div>
   ${s?`<div class="pc" style="margin-top:4px"><b>${I.from(Va(e))}</b><small>${I.fromS(ze.price)}</small></div>`:""}
   <div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${ps(s?I.waPlot(i,r,h):I.waRes(i,h))}">${Yt("wa")}${s?I.wa:I.resB}</a><a class="bt sq" href="tel:${Lu}" aria-label="${I.call}">${Yt("phone")}</a><a class="bt sq" target="_blank" rel="noopener" href="${jp(e)}" aria-label="${I.route}">${Yt("route")}</a><button class="bt sq ${u?"on":""}" data-a="save" data-id="${i}" aria-pressed="${u}" aria-label="${u?I.saved:I.save}">${Yt("heart")}</button></div></div>
   <div class="try"><button data-a="stand" data-id="${i}">${Yt("eye")}${I.stand}<small>${I.standT}</small></button>${s?`<button data-a="build" data-id="${i}">${Yt("house")}${I.build}<small>${I.buildT}</small></button>`:""}${o?`<button data-a="film">${Yt("play")}${I.film}<small>${ze.vdate[e.vid]?I.filmT(ze.vdate[e.vid]):""}</small></button>`:""}</div>
   <div id="film"></div>
   ${s?`<h2>${I.shape}</h2><div class="fig">${c.svg}</div>${c.ap?`<p class="no">${I.appr}</p>`:""}`:""}
   <h2>${I.facts}</h2><dl class="fx">${d.map(p=>`<div><dt>${p[0]}</dt><dd>${p[1]}</dd></div>`).join("")}</dl>
   <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:18px"><h2 style="margin:0">${I.sunBar}</h2><div class="seg" style="width:150px"><button data-a="season" data-i="0" class="${U.season?"":"on"}">${I.sw}</button><button data-a="season" data-i="1" class="${U.season?"on":""}">${I.ss}</button></div></div><div id="bars">${Tu(e.lit[U.season?2:0])}</div>
   <p class="no">${I.factNote}</p>${s?`<div class="ft"><button class="bt" data-a="card" data-id="${i}">${Yt("photo")}${I.card}</button></div>`:""}<p class="no">${I.off}</p>`,"plot"),tt.k>0&&tt.leave(900),U.home=!1,Sn("peek"),t.noFly||requestAnimationFrame(()=>{Vi(),tt.fly(Lr(i),{ms:t.ms??1500})});try{history.replaceState(null,"",$n(i))}catch{}}function Ar(){Ne.pl&&Ne.hide(),U.v==="list"&&(U.res=U.q||U.chip?U.keep:null),U.pid=null,U.gid=-1,U.v="home",Rt.pick(null),at("vSub").hidden=!0,at("vSub").innerHTML="",at("vHome").hidden=!1,at("scroll").scrollTop=0,tt.k>0&&tt.leave(),Hi(),Sn("peek"),requestAnimationFrame(()=>{Vi(),U.res&&U.res.length?ka(U.res.map(i=>i.id)):fs()});try{history.replaceState(null,"",$n())}catch{}we()}function zu(i){sn(!1),Ne.pl&&Ne.hide(),U.pid=null,Rt.pick(null),U.gid=i;let t=ze.groups[i],e=t.filter(r=>Pt[r].st==="A"),n=e.reduce((r,a)=>r+(Pt[a].a||0),0),s=I.gN[i];Ir(`<div class="peek"><div class="top2"><button class="bt sq" data-a="home" aria-label="${I.back}">${Yt("back","bk")}</button><h2>${I.grp} ${s}</h2></div><div class="ar">${I.gTot(Rn(n))}</div><p class="no" style="margin:2px 0 0">${I.gAv(e.length,t.length)}. ${I.gPrice}</p><div class="act"><a class="bt pr" target="_blank" rel="noopener" href="${ps(I.gM(s,e.join(I===yn.ar?"\u060C ":", "),$n()))}">${Yt("wa")}${I.gB}</a></div></div><p style="margin:16px 0 10px">${I.gUse}</p><div class="rows">${t.filter(r=>Pt[r].st!=="S").map(r=>_c(r)).join("")}</div>`,"group"),Sn("peek"),U.home=!1,requestAnimationFrame(()=>{Vi();let r=tt.fit(tt.home.a,.86,30,e.flatMap(a=>Bu(Pt[a],8)));r.D=Math.max(r.D*1.35,190),tt.fly(r,{ms:1400})}),we()}function ds(){sn(!1),Ne.pl&&Ne.hide(),U.gid=-1,U.res=null,U.chip="",U.pid="225",Rt.pick("225");let i=ze.villa,t=Pt[225],e=(n,s,r="")=>`<div><span>${n}${r?` <small>${r}</small>`:""}</span><b>${Rn(s)} ${I.jod}</b></div>`;Ir(`<div class="peek"><div class="top2"><button class="bt sq" data-a="home" aria-label="${I.back}">${Yt("back","bk")}</button><h2>${I.vT}</h2><button class="bt sq" data-a="share" data-id="225" aria-label="${I.share}">${Yt("share")}</button></div><p class="no" style="margin:0 0 4px">${I.vSub}</p><div class="act" style="margin-top:8px"><a class="bt pr" target="_blank" rel="noopener" href="${ps(I.vMsg+`
`+$n("225"))}">${Yt("wa")}${I.vWa}</a><a class="bt sq" href="tel:${Lu}" aria-label="${I.call}">${Yt("phone")}</a><a class="bt sq" target="_blank" rel="noopener" href="${jp(t)}" aria-label="${I.route}">${Yt("route")}</a></div></div>
   <div class="prs">${e(I.vSale,i.sale)}${e(I.vYear,i.rent)}${e(I.vMonth,i.rentMonth,I.vDep)}</div><div class="sum"><div><b>${Rn(i.land)}</b><span>${I.vLand}\u060C ${I.m2}</span></div><div><b>${Rn(i.built)}</b><span>${I.vBuilt}\u060C ${I.m2}</span></div><div><b>${i.beds} + ${i.baths}</b><span>${I.vRooms(i.beds,i.baths)}</span></div></div>
   <h2>${I.vAll}</h2><div class="gal">${i.photos.map(n=>`<img src="../${n[0]}" width="${n[1]}" height="${n[2]}" style="aspect-ratio:${n[1]}/${n[2]}" loading="lazy" alt="${I.vT}">`).join("")}</div><h2>${I.vReel}</h2><video class="v" style="aspect-ratio:9/16;max-height:60vh;width:auto;margin:auto" controls playsinline preload="none" poster="../vid/villa.webp" src="../vid/villa.mp4"></video>
   <ul class="li" style="margin-top:18px">${I.vFeat.map(n=>`<li style="grid-template-columns:24px 1fr">${Yt("check")}<span>${n}</span></li>`).join("")}</ul><div class="ft"><a class="bt" target="_blank" rel="noopener" href="${i.listing}">${Yt("link")}${I.vList}</a></div>`,"villa"),tt.k>0&&tt.leave(900),U.home=!1,Sn("peek"),requestAnimationFrame(()=>{Vi(),tt.fly(Lr("225",{p:.62,h:10,k:ve?1.5:1.9,da:.45}),{ms:1700})});try{history.replaceState(null,"",$n("225"))}catch{}we()}function ku(){sn(!1);let i=["shield","wifi","trees","school","car","store"];Ne.pl&&Ne.hide(),U.pid=null,U.gid=-1,Rt.pick(null),Ir(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${I.back}">${Yt("back","bk")}</button><h2>${I.more}</h2></div>
  <div class="mk"><button class="bt pr" data-a="tour">${Yt("play")}<span>${I.tour}<small>${I.tourS}</small></span></button><button class="bt" data-a="ar">${Yt("ar")}<span>${I.ar}<small>${I.arS}</small></span></button>${ve?"":`<a class="bt" href="?tv">${Yt("tv")}<span>${I.tv}<small>${I.tvS}</small></span></a>`}<a class="bt" href="../">${Yt("map")}<span>${I.real}<small>${I.realS}</small></span></a></div>
  <h2>${I.svcT}</h2><ul class="li">${I.svc.map((t,e)=>`<li>${Yt(i[e])}<span>${t[0]}<small>${t[1]}</small></span><span></span></li>`).join("")}</ul>
  <h2>${I.near}</h2><ul class="li pl">${I.nearL.map(t=>`<li><span>${t[0]}</span><b style="font-weight:600;white-space:nowrap">${t[1].replace(/^[\d–]+/,'<span class="num">$&</span>')}</b></li>`).join("")}</ul>
  <h2>${I.contact}</h2><div class="mk"><a class="bt pr" target="_blank" rel="noopener" href="${ps(I.waTop)}">${Yt("wa")}<span class="num">0797 033 330</span></a><a class="bt" href="tel:${Lu}">${Yt("phone")}<span>${I.call}</span></a><a class="bt" href="mailto:info@greenland.jo">${Yt("mail")}<span class="num">info@greenland.jo</span></a><a class="bt" target="_blank" rel="noopener" href="${Ky}">${Yt("pin")}<span>${I.loc}</span></a></div>
  <h2>${I.how}</h2><p>${I.howT}</p><p class="no">${I.off}</p>`,"about"),Sn(ve?"full":"mid"),tt.k>0&&tt.leave(900),fs(1300)}function Ec(){sn(!1),Ne.pl&&Ne.hide(),U.gid=-1;let i=U.list.filter(n=>Pt[n]&&Pt[n].st!=="S");U.pid=null,Rt.pick(null),U.v!=="list"&&(U.keep=U.res),U.res=i.length?i.map(n=>({id:n,s:1,tags:[]})):null;let t=n=>{let s=Pt[n],r=s.fr.filter(a=>a[3]);return[Cr(s)||I.R,s.a?`${Va(s)} ${I.jod}`:I.onReq,r.map(a=>I.D[a[2]]).join("<br>"),r.map(a=>a[3]+" "+I.m).join("<br>"),I.hrs(Math.round(s.sun[0])),I.min(s.wk<60?1:Math.max(2,Math.round(s.wk/78))),s.op+"%"]},e=i.map(t);Ir(`<div class="top2"><button class="bt sq" data-a="home" aria-label="${I.back}">${Yt("back","bk")}</button><h2>${I.listN(i.length)}</h2></div>${i.length?`<div class="cw"><table class="cmp"><thead><tr><th></th>${i.map(n=>`<th scope="col"><button class="num" data-a="plot" data-id="${n}">${n}</button></th>`).join("")}</tr></thead><tbody>${I.cmp.map((n,s)=>`<tr><th scope="row">${n}</th>${e.map(r=>`<td>${r[s]}</td>`).join("")}</tr>`).join("")}<tr><th></th>${i.map(n=>`<td><button data-a="unsave" data-id="${n}" aria-label="${I.del} ${n}">${Yt("trash")}</button></td>`).join("")}</tr></tbody></table></div><div class="ft"><a class="bt pr" target="_blank" rel="noopener" href="${ps(I.listM(i.map(n=>`- ${I.plot} ${n}${Pt[n].a?` (${Cr(Pt[n])})`:""}: ${$n(n)}`).join(`
`),""))}">${Yt("wa")}${I.listSend}</a></div><p class="no">${I.factNote}</p>`:`<p>${I.listE}</p>`}`,"list"),Sn("mid"),i.length&&ka(i),we()}var Hu=i=>`b=${i.f}.${Math.round(i.s*100)}.${i.r}.${i.c}.${i.p}.${i.t}`,o1=i=>{let t=(i||"").split(".").map(Number);return t.length===6&&t.every(e=>e>=0)?{f:bn(t[0],1,3),s:bn(t[1]/100,0,1),r:t[2]?1:0,c:bn(t[3],0,3),p:t[4]?1:0,t:t[5]?1:0}:null};function Ic(i,t){sn(!1),U.pid=i,t&&(U.o={...t}),Rt.pick(i);let e=(n,s,r)=>`<button data-a="opt" data-k="${n}" data-v="${s}" class="${U.o[n]==s?"on":""}">${r}</button>`;Ir(`<div class="peek"><div class="top2"><button class="bt sq" data-a="plot" data-id="${i}" aria-label="${I.back}">${Yt("back","bk")}</button><h2>${I.buildT}\u060C ${I.plot} <span class="num">${i}</span></h2></div>
  <div class="ct"><span class="l">${I.bFl}</span><div class="seg" id="oF">${[1,2,3].map(n=>e("f",n,n)).join("")}</div><label for="oS">${I.bSize}<b id="oV" style="display:block;color:var(--fg);font-weight:600"></b></label><input id="oS" type="range" min="0" max="100" value="${Math.round(U.o.s*100)}"></div><div class="sum" id="sum"></div></div>
  <div class="ct" style="margin-top:16px"><span class="l">${I.bRoof}</span><div class="seg" id="oR">${I.bRoofs.map((n,s)=>e("r",s,n)).join("")}</div><span class="l">${I.bStone}</span><div class="sw" id="oC">${pu.map((n,s)=>`<button data-a="opt" data-k="c" data-v="${s}" class="${U.o.c===s?"on":""}" aria-label="${I.stones[s]}" style="background:rgb(${n.map(r=>Math.round(255*Math.pow(r,1/2.2))).join(",")})"></button>`).join("")}</div><span class="l"></span><div style="display:flex;gap:8px"><button class="bt wd ${U.o.p?"on":""}" data-a="opt" data-k="p" data-v="x">${I.bPool}</button><button class="bt wd ${U.o.t?"on":""}" data-a="opt" data-k="t" data-v="x">${I.bTrees}</button></div></div>
  <div class="ft"><a class="bt pr" id="bW" target="_blank" rel="noopener">${Yt("wa")}${I.bSend}</a><div style="display:flex;gap:8px"><button class="bt wd" data-a="card" data-id="${i}">${Yt("photo")}${I.bShot}</button><button class="bt wd" data-a="stand" data-id="${i}">${Yt("eye")}${I.stand}</button></div></div><p class="no">${I.bNote}</p>`,"build"),at("oS").addEventListener("input",n=>{U.o.s=n.target.value/100,Pu()}),Pu(!0),U.home=!1,Sn("peek"),requestAnimationFrame(()=>{Vi(),tt.fly(Lr(i,{p:.5,h:9,k:ve?1.18:1.5,da:.55,f:32}),{ms:1500})})}function Pu(i){let t=U.pid,e=Pt[t],n=Ne.show(t,e,U.o);if(!n)return;i&&!U.still?(Ns=0,Ne.grow(0)):(Ns=null,Ne.grow(1)),at("sum").innerHTML=Nu(`<div><b class="num">${Rn(n.total)}</b><span>${I.bTotal}\u060C ${I.m2}</span></div><div><b class="num">${Rn(n.garden)}</b><span>${I.bGarden}\u060C ${I.m2}</span></div><div><b class="num">${n.cover}%</b><span>${I.bCover}</span></div>`),at("oV").textContent=Rn(n.A)+" "+I.m2;let s=Hu(U.o);at("bW").href=ps(I.bMsg(t,I.bFlN(U.o.f),Rn(n.total),$n(t,s)));try{history.replaceState(null,"",$n(t,s))}catch{}Be=!0,we()}function rm(i){let t=Pt[i];U.pid=i;let e=Ne.pl&&U.v==="build";U.from=U.v;let n=t.c[0],s=t.c[1],r=Math.atan2(-Math.cos(t.va*Math.PI/180),-Math.sin(t.va*Math.PI/180));if(e){let l=mu(t,U.o).fr,c=Math.min((l.F[3]||12)+1.5,15.5),f=Ne.pl.h,u=l.o[0]+f.cu*l.ux,h=l.o[1]+f.cu*l.uz,d=5,p=-1;for(let x of[5,-5,2.5,-2.5,7.5,-7.5]){let g=u-l.vx*c+l.ux*x,m=h-l.vz*c+l.uz*x,_=Math.atan2(u+l.vx*4-g,h+l.vz*4-m),b=9;for(let S=0;S<Rt.b.la.length;S++){let E=Rt.b.lx[2*S]/39.9-820-g,M=Rt.b.lx[2*S+1]/39.9-320-m;if(Math.hypot(E,M)<c+3){let y=Math.abs(Math.atan2(E,M)-_);y>Math.PI&&(y=2*Math.PI-y),b=Math.min(b,y)}}b>p+.12&&(p=b,d=x)}n=u-l.vx*c+l.ux*d,s=h-l.vz*c+l.uz*d,r=Math.atan2(n-(u+l.vx*4),s-(h+l.vz*4))}U.eye=e?0:1;let a=e?1.7:+I.eyeH[1];Rt.farM.visible=!0,tt.stand(n,s,a,r),e&&(tt.st.p=.1,tt.st.f=70);let o=typeof DeviceOrientationEvent<"u"&&Rc;at("stand").innerHTML=`<div class="tp"><div class="tt"><span>${I.standOn(i)}</span><span id="hd"></span></div><button class="bt" data-a="leave">${I.exit}</button></div><div class="bm"><span class="hn">${I.look}</span><div class="seg" id="eyes">${I.eye.map((l,c)=>`<button data-a="eye" data-i="${c}" class="${U.eye===c?"on":""}">${l}</button>`).join("")}</div>${o?`<button class="bt" data-a="gyro">${Yt("device")}${I.turnOn}</button>`:""}</div>`,bc=at("hd"),at("stand").hidden=!1,rn.classList.add("standing"),at("sunbar").classList.remove("off"),we()}var Ba=null;function l1(){let i=()=>{let e=null;Ba=n=>{if(n.alpha==null||!tt.st)return;e||(e={al:n.alpha,a:tt.st.a});let s=n.alpha-e.al;s=(s+540)%360-180,tt.st.a=e.a+s*Math.PI/180,tt.st.p=bn((n.beta-90)*Math.PI/180,-1.1,1),tt.apply(),Be=!0,we()},addEventListener("deviceorientation",Ba)},t=DeviceOrientationEvent;t.requestPermission?t.requestPermission().then(e=>e==="granted"&&i()).catch(()=>{}):i()}function am(){Ba&&(removeEventListener("deviceorientation",Ba),Ba=null),rn.classList.remove("standing"),at("stand").hidden=!0,bc=null,tt.leave(),Lc(),we()}async function om(i){let t=Pt[i],e=1080,n=1350,s=880,r=document.createElement("canvas");r.width=e,r.height=n;let a=r.getContext("2d"),o={...tt.s},l={...tt.in},c={...tt.ins},f=Rt.w,u=Rt.h,h=U.v==="build",d=se.uLab.value,p=tt.k;tt.in={l:0,r:0,t:0,b:0},tt.ins={...tt.in},tt.k=0,Rt.resize(e,s,1),Object.assign(tt.s,Lr(i,h?{p:.46,h:9,k:1.02,da:.55,f:32}:{p:.66,h:4,k:1.55})),tt.apply(),se.uLab.value=h?0:1,Rt.render(),a.drawImage(at("c"),0,0,e,s),se.uLab.value=d,tt.in=l,tt.ins=c,tt.k=p,Object.assign(tt.s,o),Rt.resize(f,u,hs),tt.apply(),Be=!0,we();let x=I===yn.ar,g=x?e-60:60,m=x?"right":"left",_=(C,A)=>`${A} ${C}px "Lexend Variable","Readex Pro Variable",sans-serif`;a.fillStyle="#fff",a.fillRect(0,s,e,n-s),a.fillStyle="#00874b",a.fillRect(0,s,e,10),a.direction=x?"rtl":"ltr",a.textAlign=m,a.textBaseline="alphabetic",a.fillStyle="#52675c",a.font=_(34,500),a.fillText(I.plot,g,s+66),a.fillStyle="#10261b",a.font=_(146,300),a.fillText(i,g+(x?6:-6),s+196),a.font=_(50,600),a.fillText(h&&Ne.pl?`${I.bFlN(U.o.f)}\u060C ${Rn(Ne.pl.total)} ${I.m2}`.replace("\u060C",x?"\u060C":","):Cr(t),g,s+268),a.font=_(38,500),a.fillText(I.from(Va(t)),g,s+324),a.font=_(34,600),a.fillText(x?"\u0648\u0627\u062A\u0633\u0627\u0628 \u20660797 033 330\u2069":"WhatsApp 0797 033 330",g,s+380),a.fillStyle="#52675c",a.font=_(22,400);{let C=e-120-300,A="",N=s+418;for(let P of(h?I.bNote.split(/[.]/)[0]+". ":"").concat(I.cardFoot).split(" "))A&&a.measureText(A+" "+P).width>C?(a.fillText(A,g,N),A=P,N+=30):A=A?A+" "+P:P;a.fillText(A,g,N)}let b=230,S=x?70:e-70-b;kp(a,$n(i,h?Hu(U.o):""),S,s+66,b),await new Promise(C=>{let A=new Image;A.onload=()=>{let N=document.createElement("canvas");N.width=240,N.height=112;let P=N.getContext("2d");P.drawImage(A,0,0,240,111),P.globalCompositeOperation="source-in",P.fillStyle="#00874b",P.fillRect(0,0,240,112),a.drawImage(N,S-5,s+334),C()},A.onerror=C,A.src="../logo-white.svg"});let E=r.toDataURL("image/jpeg",.9),M=await(await fetch(E)).blob(),v=new File([M],`greenland-${i}.jpg`,{type:"image/jpeg"}),y=navigator.canShare&&navigator.canShare({files:[v]})&&Rc;hm(`<div class="top2"><h2>${I.cardT}</h2><button class="bt sq" data-a="mx" aria-label="${I.close}">${Yt("x")}</button></div><img class="cd" src="${E}" alt="${I.cardT} ${i}"><div class="act">${y?`<button class="bt pr" id="cS">${Yt("send")}${I.cardShare}</button>`:""}<a class="bt ${y?"":"pr"}" download="greenland-${i}.jpg" href="${E}">${Yt("dl")}${I.cardGet}</a></div>`),y&&(at("cS").onclick=()=>navigator.share({files:[v],text:I.shareT(i)}).catch(()=>{}))}function lm(i){let t=navigator.userAgent,e=/iPhone|iPad|iPod/.test(t)||/Macintosh/.test(t)&&navigator.maxTouchPoints>1,n=/Android/.test(t),s=!!(i&&i.dataset),r="greenland.usdz#allowsContentScaling=1",a=`intent://arvr.google.com/scene-viewer/1.0?file=${encodeURIComponent(xc+"greenland.glb")}&mode=ar_preferred&title=GreenLand#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(xc)};end;`;if(s&&e){let l=document.createElement("a");l.rel="ar",l.href=r,l.append(document.createElement("img")),l.click();return}if(s&&n){location.href=a;return}let o=`<img src="ar.jpg" width="960" height="370" alt="${I.ar}" style="display:block;width:100%;height:auto">`;hm(`<div class="top2"><h2>${I.ar}</h2><button class="bt sq" data-a="mx" aria-label="${I.close}">${Yt("x")}</button></div>${e?`<a rel="ar" href="${r}" style="display:block;border:1.5px solid var(--ln)">${o}</a><p style="margin-top:12px">${I.arTap}</p>`:n?`${o}<div class="act"><a class="bt pr" href="${Jp(a)}">${Yt("ar")}${I.arGo}</a></div>`:`${o}<p style="margin-top:12px">${I.arQ}</p>${Au(xc+"?ar")}<p class="no" style="margin:0">${I.arI}</p>`}`)}var Fa=(i,t)=>new Promise(e=>{let n=0,s=t.tick;t.tick=r=>{n+=r*1e3,(n>=i||t.off)&&(t.tick=null,e())}}),cm=(i,t)=>new Promise(e=>tt.fly(i,{ms:t,then:e}));function yc(i){let t=at("cap");if(!i){t.hidden=!0;return}t.hidden=!1,t.innerHTML=`<p>${i}</p><br><button class="bt" data-a="stop">${Yt("stop")}${I.stop}</button>`,U.tv&&t.querySelector("button").remove()}async function Gu(i){let t=Je={off:!1};Ne.pl&&Ne.hide(),U.pid=null,Rt.pick(null),U.res=null,U.gid=-1,U.v="home",at("vSub").hidden=!0,at("vHome").hidden=!1,sn(!1),rn.classList.add("tour");let e={...tt.in};tt.in={l:0,r:0,t:0,b:0},U.live=!1,U.day=0;let n=I.cap,s=()=>!t.off,r=U.h,a={...tt.home},o=async(c,f,u,h,d,p)=>{s()&&(yc(c),h!=null&&wc(h,d),await cm(f,u),s()&&(tt.spin=!0,await Fa(p,t),tt.spin=!1))};we(),zn(6.9);let l=Mc(-520,-32,.42,.6,230);if(await o(n[0],{...a,D:a.D*.8,a:a.a-.5,p:.4},10,8.6,5200,5e3),await o(n[1],Mc(-330,30,-.55,.42,420),4200,10,3800,2200),await o(n[2],l,3200,11.5,3e3,3e3),s()&&(U.pid="225",U.v="villa",Rt.pick("225")),await o(n[3],Lr("225",{p:.5,h:9,k:2.1,da:.5}),3400,13,3e3,3e3),s()&&(U.pid=null,U.v="home",Rt.pick(null)),s()&&(U.res=Pr().map(c=>({id:c,s:1,tags:[]}))),await o(n[4],Mc(330,30,-.35,.62,820),3600,15,3200,3e3),U.res=null,s()){yc(n[5]);let c=Pt[408];Rt.farM.visible=!0,tt.stand(c.c[0],c.c[1],8.4,Math.atan2(-Math.cos(c.va*Math.PI/180),-Math.sin(c.va*Math.PI/180)),2600),wc(16.9,4200),await Fa(2700,t);let f=tt.st&&tt.st.a,u=0;for(;s()&&u<3600;)await Fa(33,t),u+=33,tt.st&&(tt.st.a=f+u/3600*.8,tt.apply(),Be=!0);tt.leave(2400),await Fa(700,t)}await o(n[6],{...a,D:a.D*.92,p:.7},3600,19.3,6200,4200),rn.classList.remove("tour"),yc(null),tt.in=e,tt.spin=!1,Je===t&&(Je=null),U.res=null,i||(U.live=!0,zn(Ga()),fs())}var Mc=(i,t,e,n,s)=>({x:i,z:t,a:e,p:n,D:s*(ve?1.5:1),f:30});function Vu(){if(!Je)return;Je.off=!0,tt.tw=null,Mn=null;let i=Je.tick;i&&i(0),tt.k>0&&tt.leave(600),Je=null,U.pid=null,U.v="home",Rt.pick(null),U.res=null,rn.classList.remove("tour"),yc(null),Tc(),zn(Ga()),fs()}async function c1(){rn.classList.add("tour","tv");let i=document.createElement("div");i.id="tv";let t=document.createElement("div");t.id="tvL",t.innerHTML='<i class="lg"></i>',document.body.append(i,t);let e=n=>{let s=Pt[n],r=s.fr.filter(a=>a[3]);i.innerHTML=Nu(`<div class="k"><div class="big num">${n}</div></div><div class="k gr"><p>${Cr(s)}\u060C ${I.from(Va(s))}</p><p class="m">${(us[n].corner?[I.fCornerV(r[0][3],r[1][3])]:r.map(a=>I.D[a[2]]+"\u060C "+I.street(a[3]))).join("\u060C ")}</p><p class="m">${I.wa} <span class="num">0797 033 330</span></p></div><div class="k q">${Au($n(n),"")}<span>${I.scan}</span></div>`),i.hidden=!1};for(;;){i.hidden=!0,await Gu(!0),rn.classList.add("tour"),tt.in={l:0,r:0,t:0,b:Rt.h*.24};let n=8;for(let s of Pr().sort((r,a)=>Pt[r].a-Pt[a].a)){if(!Pt[s]||Pt[s].st!=="A")continue;let r=Je={off:!1};U.pid=s,U.v="plot",Rt.pick(s),e(s),n=n>19.4?8:n+.55,wc(n,2600),await cm(Lr(s,{p:.72,k:1.5}),2800),tt.spin=!0,await Fa(6200,r),tt.spin=!1}U.pid=null,U.v="home",Rt.pick(null),Je=null}}function hm(i){at("modal").innerHTML=`<div class="bx1" role="dialog" aria-modal="true">${i}</div>`,at("modal").hidden=!1;let t=at("modal").querySelector("button");t&&t.focus()}function Gi(i){let t=at("toast");t.textContent=i,t.classList.add("on"),clearTimeout(Gi.t),Gi.t=setTimeout(()=>t.classList.remove("on"),2600)}function sn(i){U.hero=i,at("hero").classList.toggle("off",!i),Be=!0,tt&&Ou()}function Vi(){if(!ve){cs=0;return}let i=at("vSub").hidden?null:at("vSub").querySelector(".peek"),t=innerHeight,e=at("scroll").scrollTop,n=0;if(i)n=i.offsetHeight+24+16;else if(at("vSub").hidden){let s=at("vHome").querySelector(".cnt");n=s?s.offsetTop+s.offsetHeight+24-at("vHome").offsetTop+2:200}else n=t*.5;Wn={peek:Math.min(Math.round(n),t*.62),mid:Math.round(t*.6),full:t-64},Wn.mid<Wn.peek+60&&(Wn.mid=Math.min(Wn.full,Wn.peek+140)),um()}function um(){if(!ve)return;cs=Wn[ci]||200;let i=at("panel");i.dataset.s=ci,i.style.setProperty("--vis",cs+"px"),rn.style.setProperty("--pk",cs+"px"),tt.in={l:0,r:0,t:58,b:ci==="full"?Wn.mid:cs+(fm()?70:0)},Lc(),we()}function Sn(i){ci=i,i==="peek"&&(at("scroll").scrollTop=0),ve&&um()}var fm=()=>!ve||ci==="peek"&&["home","plot","build","villa","group"].includes(U.v);function Lc(){at("sunbar").classList.toggle("off",!(fm()||rn.classList.contains("standing")))}function Tc(i){let t=innerWidth,e=innerHeight;ve=t<900,at("panel").style.transform="",(i||!hs)&&(hs=Math.min(devicePixelRatio||1,ve?1.75:2)),Rt.resize(t,e,hs);let s=I.dir==="rtl"?"r":"l";tt.in={l:0,r:0,t:ve?58:20,b:ve?200:110},U.tv?tt.in={l:0,r:0,t:30,b:70}:ve||(tt.in[s]=410),ve?Vi():(rn.style.setProperty("--pk","0px"),Lc()),i&&(tt.ins={...tt.in});let r=tt.in;ve&&(tt.in={...r,b:ci==="peek"?r.b:Wn.peek+70}),tt.setHome(),tt.in=r,U.home&&!i&&!Bn&&(Object.assign(tt.s,tt.home),tt.apply()),Be=!0}function h1(){let i=at("grab"),t=at("panel"),e=0,n=0,s=!1,r=0,a=0,o=0,l=0,c=h=>{ve&&(h.currentTarget===t&&(ci!=="peek"||h.target.closest("input,select,.chips,#grab"))||(s=!0,r=0,e=a=h.clientY,n=cs,o=0,l=h.timeStamp))},f=h=>{if(!s)return;let d=e-h.clientY;if(r=Math.max(r,Math.abs(d)),r>6){t.classList.add("drag"),o=(a-h.clientY)/Math.max(1,h.timeStamp-l);let p=bn(n+d,120,Wn.full);t.style.setProperty("--vis",p+"px"),cs=p}a=h.clientY,l=h.timeStamp},u=h=>{if(!s)return;if(s=!1,t.classList.remove("drag"),r<=6){(h.currentTarget===i||h.target.closest("#grab"))&&Sn(ci==="peek"?"mid":ci==="mid"?"full":"peek");return}dm=performance.now();let d=["peek","mid","full"],p="peek",x=cs+o*170;for(let g of d)Math.abs(Wn[g]-x)<Math.abs(Wn[p]-x)&&(p=g);Sn(p)};i.addEventListener("pointerdown",h=>{i.setPointerCapture(h.pointerId),c(h)}),i.addEventListener("pointermove",f),i.addEventListener("pointerup",u),i.addEventListener("pointercancel",u),t.addEventListener("pointerdown",c),addEventListener("pointermove",h=>s&&f(h)),addEventListener("pointerup",h=>s&&u({currentTarget:t,target:h.target,timeStamp:h.timeStamp}))}var dm=0,pm=window.SpeechRecognition||window.webkitSpeechRecognition,li=null;function u1(){if(li){li.stop();return}try{li=new pm}catch{return}li.lang=I===yn.ar?"ar-JO":"en-US",li.interimResults=!0;let i=at("mic"),t=at("q");i.classList.add("rec"),t.placeholder=I.hear,li.onresult=e=>{let n=[...e.results].map(s=>s[0].transcript).join(" ");t.value=n,U.chip="",Pc(n,{noFly:!e.results[e.results.length-1].isFinal})},li.onend=()=>{li=null,i.classList.remove("rec"),t.placeholder=I.ask},li.onerror=e=>{/no-speech|aborted/.test(e.error||"")||Gi(I.micErr)};try{li.start()}catch{li.onend(),Gi(I.micErr)}}function Wu(i){I=yn[i],rn.lang=i,rn.dir=I.dir,za.set("lang",i),document.title=I.title,document.querySelectorAll("[data-t]").forEach(t=>t.textContent=I[t.dataset.t]),at("bLang").textContent=I.otherL,at("bLang").setAttribute("aria-label",I.other),at("bMenu").innerHTML=Yt("menu"),at("bMenu").setAttribute("aria-label",I.menu),at("bN").innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l5.6 17.2L12 16z" fill="currentColor"/><path d="M12 2.5L6.4 19.7 12 16z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',at("bN").setAttribute("aria-label",I.north2),at("bHome").innerHTML=Yt("fit"),at("bHome").setAttribute("aria-label",I.home),at("bList").innerHTML=Yt("heart"),at("bList").setAttribute("aria-label",I.list),at("c").setAttribute("aria-label",I.h1)}function f1(){let i=I===yn.ar?"en":"ar";Wu(i),nm(),Rt.compass(I===yn.ar?["\u0634","\u0642","\u062C","\u063A"]:["N","E","S","W"]),im(),Fu(),Tc();let t=U.v,e=U.pid,n=U.gid;t==="plot"?Ha(e,{noFly:!0}):t==="build"?Ic(e):t==="villa"?ds():t==="group"?zu(n):t==="about"?ku():t==="list"?Ec():(Vi(),fs(600))}var Ac={lang:f1,about:()=>U.v==="about"?Ar():ku(),home:Ar,villa:ds,plot:i=>Ha(i.dataset.id),group:i=>zu(+i.dataset.i),chip:i=>s1(i.dataset.c),qx:()=>{U.q="",U.chip="",at("q").value="",U.res=null,U.near=!1,U.crit=null,Hi(),fs()},mic:u1,fit:()=>{U.v!=="home"?Ar():fs()},north:()=>{tt.spin=!1;let i=34.4*Math.PI/180;if(tt.turning()){let t=tt.whole(i);tt.fly(t,{ms:1100})}else tt.fly({a:i},{ms:900,flat:!0})},list:Ec,share:i=>r1(i.dataset.id,U.v==="build"?Hu(U.o):""),save:i=>{let t=i.dataset.id,e=U.list.indexOf(t);e<0?U.list.push(t):U.list.splice(e,1),za.set("list",U.list.join(","));let n=e<0;i.classList.toggle("on",n),i.setAttribute("aria-pressed",n),i.setAttribute("aria-label",n?I.saved:I.save),at("bList").hidden=!U.list.length,n&&Gi(I.listN(U.list.length))},unsave:i=>{U.list=U.list.filter(t=>t!==i.dataset.id),za.set("list",U.list.join(",")),Ec()},stand:i=>rm(i.dataset.id),leave:am,eye:i=>{U.eye=+i.dataset.i,tt.st.te=+I.eyeH[U.eye],at("eyes").querySelectorAll("button").forEach((t,e)=>t.classList.toggle("on",e===U.eye)),we()},gyro:i=>{l1(),i.remove()},build:i=>Ic(i.dataset.id),opt:i=>{let t=i.dataset.k,e=i.dataset.v;e==="x"?(U.o[t]=U.o[t]?0:1,i.classList.toggle("on",!!U.o[t])):(U.o[t]=+e,i.parentNode.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n===i))),Pu(t==="f")},film:()=>{let i=Pt[U.pid],t=at("film");if(t.innerHTML){t.innerHTML="";return}t.innerHTML=`<video class="v" style="margin-top:12px" controls autoplay muted loop playsinline poster="../vid/${i.vid}.webp" src="../vid/${i.vid}.mp4"></video><p class="no" style="margin-top:6px">${I.filmNote}</p>`,ve&&Sn("mid"),setTimeout(()=>t.scrollIntoView({block:"nearest",behavior:U.still?"auto":"smooth"}),250)},season:i=>{U.season=+i.dataset.i;let t=Pt[U.pid];at("bars").innerHTML=Tu(t.lit[U.season?2:0]),i.parentNode.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n===i));let e=at("vSub").querySelector(".fig");e&&(e.innerHTML=Eu(t,I,U.season).svg)},day:i=>{U.day=+i.dataset.i,Fu(),zn(U.h),we()},card:i=>om(i.dataset.id),mx:()=>{at("modal").hidden=!0,at("modal").innerHTML=""},ar:lm,tour:()=>{Ar(),Gu()},stop:Vu,park:()=>{sn(!1),U.home=!1,tt.fly(Mc(-520,-32,.3,.66,250),{ms:1500}),Gi(I.park+(I===yn.ar?"\u060C ":", ")+I.parkS)}};document.addEventListener("click",i=>{if(performance.now()-dm<60){i.preventDefault();return}let t=i.target.closest("[data-a]");if(t){let e=Ac[t.dataset.a];e&&(t.tagName!=="A"&&i.preventDefault(),e(t))}else i.target===at("modal")&&Ac.mx()});addEventListener("keydown",i=>{i.key==="Escape"&&(at("modal").hidden?Je&&!U.tv?Vu():rn.classList.contains("standing")?am():U.v!=="home"&&Ar():Ac.mx())});function Ga(){let i=uu().h;return bn(i<4?21.4:i,On,ki)}var qp=(i,t)=>{let e=tt.hit(i,t);if(!e)return null;for(let n of Rt.tid){let s=Pt[n];if(s.st!=="S"&&Si(s.r,e[0],e[1]))return n}if(Si(Pt[225].r,e[0],e[1]))return"225";for(let n in Pt)if(Si(Pt[n].r,e[0],e[1]))return n;return e};function d1(i){let t=at("vHome").querySelector(".row.hi");if(t&&t.classList.remove("hi"),i){let e=at("vHome").querySelector(`.row[data-id="${i}"]`);e&&e.classList.add("hi")}}async function Iu(){let i=Oa.get("lang")||za.get("lang")||"ar";Wu(yn[i]?i:"ar"),at("ldT").textContent=I.load,U.list=(za.get("list")||"").split(",").filter(s=>/^\d{3}$/.test(s));let t=document.querySelector(".br b");t.style.width="18%";let e=fetch("../plots-status.json?"+Date.now(),{cache:"no-store"}).then(s=>s.ok?s.json():null).catch(()=>null);ze=await fetch("model.json"+Gp).then(s=>s.json()),Pt=ze.plots,t.style.width="34%",Yp(await e),us={};for(let s in Pt)us[s]=Ep(s,Pt[s],ze.groups);ve=innerWidth<900,U.tv&&rn.classList.add("tour","tv");let n=ve||navigator.deviceMemory&&navigator.deviceMemory<4;Rt=new lc(at("c"),{hi:!n}),await Promise.all([Rt.load("",ze,Gp),document.fonts.load('600 40px "Lexend Variable"'),document.fonts.load('500 40px "Readex Pro Variable"',"\u0634\u0645\u0627\u0644")]),t.style.width="82%",Ne=new fc(Rt),Du=Rt.tid.map(s=>[0,Pt[s].st==="A"?1:0,0,0]),tt=new hc(Rt,at("c"),{still:U.still,move:()=>{Be=!0,Ou()},wake:we,touch:()=>{Bn&&mm(),sn(!1),U.home=!1,at("sunbar").classList.remove("open"),ve&&ci!=="peek"&&!rn.classList.contains("standing")&&Sn("peek")},dbl:()=>{clearTimeout(Ru)},lock:()=>!!Je,stand:s=>{Rt.farM.visible=s>.02,se.uFogK.value=s,Rt.tableMesh.visible=Rt.compG.visible=s<.5,s===0&&Lc()},hover:(s,r,a)=>{if(a==="touch"||Je||tt.k>0||Bn)return;let o=performance.now();if(o-(Xp||0)<45)return;Xp=o;let l=qp(s,r),c=typeof l=="string"&&Pt[l].st!=="U"&&U.pid!==l?l:null;at("c").classList.toggle("hov",!!c||l==="225"),U.hov!==c&&(U.hov=c,d1(c),we())},tap:(s,r)=>{if(tt.k>0)return;clearTimeout(Ru);let a=qp(s,r);Ru=setTimeout(()=>{typeof a=="string"?a==="225"?ds():Pt[a].st!=="U"&&Ha(a):a&&((Rt.b?p1(a):null)?Gi(I.naT):ve&&U.v!=="home"&&U.v!=="build"&&Ar())},Rc?230:0)}}),im(),nm(),Rt.compass(I===yn.ar?["\u0634","\u0642","\u062C","\u063A"]:["N","E","S","W"]),jy(),h1(),at("bList").hidden=!U.list.length,Tc(!0),Object.assign(tt.s,tt.home),U.h=Ga(),Fu(),zn(U.h),tt.apply(),em(1),Rt.render(),t.style.width="100%",document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{Vi(),Be=!0,we()}),setTimeout(m1,120),addEventListener("resize",()=>{clearTimeout(Iu.r),Iu.r=setTimeout(()=>{Tc(),we()},120)}),document.addEventListener("visibilitychange",()=>{document.hidden||we()}),setInterval(async()=>{if(document.hidden)return;let s=await fetch("../plots-status.json?"+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.json():null).catch(()=>null);Yp(s)&&(U.v==="home"&&Hi(),we()),U.live&&!Mn&&!Je&&U.day===0&&zn(Ga())},6e4),at("c").addEventListener("webglcontextlost",s=>{s.preventDefault(),setTimeout(()=>location.reload(),400)}),window.GL={W:Rt,cam:tt,S:U,A:Ac,U:se,V:Ne,plotV:Ha,villaV:ds,groupV:zu,buildV:Ic,standV:rm,aboutV:ku,listV:Ec,ask:Pc,setSun:zn,runTour:Gu,stopTour:Vu,card:om,setSheet:Sn,frame:Cc,get P(){return Pt},get J(){return ze}}}var Ru=0,Xp=0,p1=i=>{let t=Rt.b,e=null;for(let n=0;n<t.gi.length;n+=3){let s=t.gi[n];if(t.gp[s]<0)continue;let r=[0,1,2].map(a=>[t.gx[2*t.gi[n+a]]/39.9-820,t.gx[2*t.gi[n+a]+1]/39.9-320]).flat();if(Si(r,i[0],i[1])){e=t.gp[s];break}}return e!==null};function Yp(i){if(!Array.isArray(i))return!1;let t=!1;for(let e of i){let n=Pt[e.plot_id];if(!n||e.plot_id==="225")continue;let s={Available:"A",Reserved:"R",Sold:"S"}[e.status];s&&n.st!==s&&(n.st=s,t=!0)}return t}function m1(){let i=Oa.get("plot"),t=o1(Yy.get("b")),e=Oa.get("q");if(at("load").classList.add("off"),setTimeout(()=>at("load").remove(),800),U.tv){sn(!1),se.uGrow.value=1,c1();return}if(i&&Pt[i]){Du.forEach((a,o)=>{a[0]=2,a[3]=.95}),sn(!1),i==="225"?ds():Pt[i].st==="A"&&t?Ic(i,t):sm(i),we();return}if(Oa.has("ar")&&lm(),e){sn(!1),at("q").value=e,Pc(e,{go:!0}),we();return}if(U.still){ve&&sn(!1),we();return}let n=U.h,s=tt.home,r=La(...Uu())[0]+.12;se.uGrow.value=0,Bn={t:0},Ai={t:0,d:2.9},U.h=r,zn(r),Object.assign(tt.s,{...s,a:s.a-.62,p:Math.min(1.2,s.p+.28),D:s.D*1.12}),tt.apply(),tt.fly(s,{ms:4200,flat:!0,then:()=>{tt.spin=!ve}}),wc(n,4200,()=>{mm(),ve&&setTimeout(()=>sn(!1),1300)}),we()}function mm(){Bn&&(Bn=null,Ai&&(Ai=null,se.uGrow.value=1,Rt.dirtyShadow=!0),Mn&&(Mn=null,zn(Ga())),we())}try{if(!document.createElement("canvas").getContext("webgl2"))throw 0;Iu().catch(t=>{console.error(t),Zp(I.err)})}catch{Wu("ar"),Zp(I.nogl)}function Zp(i){let t=at("load");t&&(t.innerHTML=`<div class="ld"><i class="lg"></i><p>${i}</p><p><a class="bt" href="">${I.retry}</a></p><p><a class="bt" href="../">${I.real}</a></p></div>`)}
